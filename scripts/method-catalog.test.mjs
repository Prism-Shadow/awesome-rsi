import test from 'node:test';
import assert from 'node:assert/strict';
import { methods } from '../site/src/data/methods.js';
import { methodAbstracts } from '../site/src/data/methodAbstracts.js';
import { methodInstitutions } from '../site/src/data/methodInstitutions.js';
import { methodFilterDimensions, methodTaxonomy } from '../site/src/data/methodTaxonomy.js';
import { localizeMethodDimensions, localizeMethodValue } from '../site/src/data/methodTaxonomyZh.js';
import { methodCitationEdges } from '../site/src/data/methodCitationGraph.js';

test('every method has unique identity and complete card metadata', () => {
  assert.equal(new Set(methods.map(({ id }) => id)).size, methods.length);
  for (const method of methods) {
    for (const key of ['title', 'nickname', 'summary', 'summaryZh', 'published', 'venue', 'status']) {
      assert.ok(method[key]?.trim(), `${method.id}: missing ${key}`);
    }
    assert.ok(method.authors.length > 0, method.id);
    assert.ok(method.authorCount >= method.authors.length, method.id);
    assert.ok(methodAbstracts[method.id]?.trim(), `${method.id}: missing abstract`);
    assert.ok(methodInstitutions[method.id]?.length, `${method.id}: missing institutions`);
    assert.ok(!Number.isNaN(Date.parse(method.published)), method.id);
    assert.equal(new URL(method.arxiv || method.pdf).protocol, 'https:');
  }
});

test('method profiles use complete, valid taxonomy values and include parent labels', () => {
  for (const { id } of methods) {
    for (const dimension of methodFilterDimensions) {
      const values = methodTaxonomy[id]?.[dimension.id];
      assert.ok(values?.length, `${id}: missing ${dimension.id}`);
      assert.equal(new Set(values).size, values.length, `${id}: duplicate ${dimension.id}`);
      for (const value of values) {
        const option = dimension.options.find((candidate) => candidate.value === value);
        assert.ok(option, `${id}: invalid ${dimension.id}=${value}`);
        if (option.parent) assert.ok(values.includes(option.parent), `${id}: missing ${option.parent}`);
      }
    }
  }
});

test('method citation edges reference existing methods without duplicates or self-links', () => {
  const ids = new Set(methods.map(({ id }) => id));
  const seen = new Set();
  for (const edge of methodCitationEdges) {
    const key = `${edge.source}->${edge.target}`;
    assert.ok(ids.has(edge.source) && ids.has(edge.target), key);
    assert.notEqual(edge.source, edge.target, key);
    assert.ok(!seen.has(key), `duplicate ${key}`);
    assert.ok(edge.verifiedBy, `missing provenance for ${key}`);
    seen.add(key);
  }
});

test('LLM-generated tests is a localized feedback source, not a feedback format', () => {
  const source = methodFilterDimensions.find(({ id }) => id === 'source');
  assert.ok(source.options.some(({ value }) => value === 'LLM-generated tests'));
  const feedback = methodFilterDimensions.find(({ id }) => id === 'feedback');
  assert.ok(!feedback.options.some(({ value }) => value === 'LLM-generated tests'));

  const sourceZh = localizeMethodDimensions(methodFilterDimensions, 'zh').find(({ id }) => id === 'source');
  assert.equal(sourceZh.options.find(({ value }) => value === 'LLM-generated tests').label, 'LLM 生成测试');
  assert.equal(sourceZh.help.items.find(({ term }) => term === 'LLM 生成测试').description,
    '由 LLM 生成可执行测试，用实际运行结果为进化提供反馈。');
  assert.equal(localizeMethodValue('source', 'LLM-generated tests', 'zh'), 'LLM 生成测试');
});

test('generated-test feedback is backed by execution and applied to verified papers', () => {
  for (const { id } of methods) {
    const profile = methodTaxonomy[id];
    if (profile.source.includes('LLM-generated tests')) {
      assert.ok(profile.source.includes('Executable verifier'), `${id}: generated tests must be executed`);
    }
  }
  // HarnessPro, OpenSkill, SkillHEX, HGM, Mem²Evolve, and SkillSmith explicitly execute generated tests.
  for (const id of ['2610.26770', '2606.06741', '2608.05628', '2510.21614', '2604.10923', '2606.01314']) {
    assert.ok(methodTaxonomy[id].source.includes('LLM-generated tests'), id);
  }
  // Live environment experiments and running provided benchmark tests alone do not qualify.
  for (const id of ['2610.12789', '2610.02616']) {
    assert.ok(!methodTaxonomy[id].source.includes('LLM-generated tests'), id);
  }
  // OpenSkill uses tests to refine in place, but exports the last version even if its budget expires before passing.
  assert.deepEqual(methodTaxonomy['2606.06741'].selection, ['No validation']);
});

test('the six new method papers have original abstracts and are represented in the citation graph', () => {
  for (const id of ['2610.26770', '2610.12789', '2610.12424', '2610.12086', '2610.02616', '2609.09468']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
  }
});

test('Harness² and Skill∞ have original abstracts and are represented in the citation graph', () => {
  for (const id of ['2610.14224', '2610.35434']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
  }
});

test('SKILL-KD has its original abstract and is represented in the citation graph', () => {
  assert.ok(methods.some((method) => method.id === '2607.28048'));
  assert.ok(!methodAbstracts['2607.28048'].startsWith('Abstract summary:'));
  assert.ok(methodCitationEdges.some(({ source }) => source === '2607.28048'));
  // §3.2: each student failure triggers an update that is committed before the next instance.
  assert.deepEqual(methodTaxonomy['2607.28048'].frequency, ['Event']);
});

test('EvoRepair has its original abstract and is represented in the citation graph', () => {
  assert.ok(methods.some((method) => method.id === '2605.30105'));
  assert.ok(!methodAbstracts['2605.30105'].startsWith('Abstract summary:'));
  assert.ok(methodCitationEdges.some(({ source }) => source === '2605.30105'));
  // §§III-C2 and IV-D: repairs run the benchmark's own PoC and unit-test scripts.
  assert.ok(methodTaxonomy['2605.30105'].source.includes('Benchmark'));
});

test('VideoHarness-SRSI and VideoHarness-RSI have original abstracts and are linked in the citation graph', () => {
  for (const id of ['2610.19424', '2608.24302']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
  }
  // SRSI names VideoHarness-RSI as its closest, concurrent work.
  assert.ok(methodCitationEdges.some(({ source, target }) => source === '2610.19424' && target === '2608.24302'));
});

test('AutoSR has its original abstract and labels its per-problem research states', () => {
  assert.ok(!methodAbstracts['2608.16876'].startsWith('Abstract summary:'));
  assert.ok(!/\\textbf|--/.test(methodAbstracts['2608.16876']));
  // §3.2: children see only their ancestors' records, and every cycle adds one state.
  assert.deepEqual(methodTaxonomy['2608.16876'].topology, ['Tree']);
  assert.deepEqual(methodTaxonomy['2608.16876'].frequency, ['Trajectory']);
});

test('T2A, EvoGroup, and Exo have cleaned original abstracts and are linked in the citation graph', () => {
  for (const id of ['2610.16725', '2611.03868', '2611.00463']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|--/.test(methodAbstracts[id]), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
  }
  // T2A cites Dream-RSI by the arXiv number the catalog now uses as its id.
  assert.ok(methodCitationEdges.some(({ source, target }) => source === '2610.16725' && target === '2609.14858'));
  // Exo's running agent edits its own executor; T2A's development agent and EvoGroup's evolve agent edit another agent's harness.
  assert.deepEqual(methodTaxonomy['2611.00463'].updater, ['Self']);
  assert.deepEqual(methodTaxonomy['2610.16725'].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy['2611.03868'].updater, ['Teacher']);
});

test('Dream-RSI is listed under its arXiv number with its arXiv abstract and bibliography', () => {
  const dream = methods.find(({ nickname }) => nickname === 'Dream-RSI');
  assert.equal(dream.id, '2609.14858');
  assert.equal(dream.arxiv, 'https://arxiv.org/abs/2609.14858');
  assert.ok(!/\\/.test(methodAbstracts['2609.14858']));
  // The arXiv version also cites G-Zero, EnvHarness, MM-Zero, AutoTTS, and R-Zero.
  for (const target of ['2605.09959', '2608.19880', '2603.09206', '2605.08083', '2508.05004']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === '2609.14858' && edge.target === target), target);
  }
});

test('SpecForge has its original abstract and labels its generated-test search', () => {
  assert.ok(!methodAbstracts['2610.15708'].startsWith('Abstract summary:'));
  for (const target of ['2507.19457', '2510.04618', '2505.22954']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === '2610.15708' && edge.target === target), target);
  }
  // Appendix J: search runs on LLM-generated tests that are executed against the reference code.
  assert.ok(methodTaxonomy['2610.15708'].source.includes('LLM-generated tests'));
  // Each child revises one entity of one parent state.
  assert.deepEqual(methodTaxonomy['2610.15708'].topology, ['Tree']);
});

test('the seven Feishu-listed papers have cleaned original abstracts and are linked in the citation graph', () => {
  for (const id of ['2610.15150', '2610.20926', '2610.24630', '2610.32813', '2610.39508', '2611.02079', '2611.05139']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id].replace(/\$\d/g, '')), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
  }
  // Meta²'s offline Meta-Skill is read only by the evolver, so only the task agent's within-run harness edits are labeled.
  assert.deepEqual(methodTaxonomy['2611.05139'].mode, ['Online']);
  // SkillNEO develops skills on the same SkillsBench instances and verifiers it is evaluated on.
  assert.ok(methodTaxonomy['2610.20926'].source.includes('Benchmark'));
  // Harmony Harness keeps general and benchmark-specific scopes, and each child has a single parent.
  assert.deepEqual(methodTaxonomy['2610.15150'].scope, ['General', 'Specialized']);
  assert.deepEqual(methodTaxonomy['2610.15150'].topology, ['Tree']);
});

test('EvoGuard and EnvOpt have original abstracts and are linked in the citation graph', () => {
  for (const id of ['2611.06444', '2611.07372']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
  }
  // EvoGuard's selector reads only the two skill texts, so acceptance is a check of the artifact, not a score.
  assert.deepEqual(methodTaxonomy['2611.06444'].selection, ['Artifact validation']);
  // EnvOpt also restructures the environment's own files, e.g. converting .xlsx files to text.
  assert.ok(methodTaxonomy['2611.07372'].artifact.includes('Other artifact'));
  // EnvOpt builds on Meta-Harness.
  assert.ok(methodCitationEdges.some(({ source, target }) => source === '2611.07372' && target === '2603.28052'));
});

test('SkillDuet and PASE have original abstracts and are linked in the citation graph', () => {
  for (const id of ['2611.12109', '2611.14019']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
  }
  // SkillDuet co-evolves model parameters and external skills.
  assert.deepEqual(methodTaxonomy['2611.12109'].artifact, ['Parametric', 'Non-parametric', 'Skill']);
  // PASE links each natural-language skill with an executable program and gates updates on validation accuracy.
  assert.deepEqual(methodTaxonomy['2611.14019'].artifact, ['Non-parametric', 'Harness code', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.14019'].selection, ['Benchmark score']);
});

test('SAT and FGSE have cleaned original abstracts and are linked in the citation graph', () => {
  for (const id of ['2611.13144', '2611.14326']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
    assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Context', 'Memory', 'Skill'], id);
    assert.deepEqual(methodTaxonomy[id].updater, ['Teacher'], id);
  }
  // SAT admits candidate skills on matched development-task verifier utility; FGSE gates hypotheses on joint transfer gain, falsification risk, and regression damage.
  assert.deepEqual(methodTaxonomy['2611.13144'].selection, ['Benchmark score']);
  assert.deepEqual(methodTaxonomy['2611.14326'].selection, ['Combined metrics']);
});

test('AgonAlpha has its cleaned original abstract and labels its research-artifact tree search', () => {
  assert.ok(methods.some((method) => method.id === '2608.11250'));
  assert.ok(!methodAbstracts['2608.11250'].startsWith('Abstract summary:'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts['2608.11250']));
  assert.deepEqual(methodTaxonomy['2608.11250'].artifact, ['Non-parametric', 'Memory', 'Other artifact']);
  assert.deepEqual(methodTaxonomy['2608.11250'].topology, ['Tree']);
  assert.deepEqual(methodTaxonomy['2608.11250'].frequency, ['Trajectory', 'Batch']);
});

test('VbD and ELITE have cleaned original abstracts and are linked in the citation graph', () => {
  for (const id of ['2611.15276', '2611.21056']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
    assert.deepEqual(methodTaxonomy[id].topology, ['Graph'], id);
  }
  // VbD co-evolves task-local Actor and Evaluator harnesses online and gates Actor updates on strict support for the proposal's own fresh output.
  assert.deepEqual(methodTaxonomy['2611.15276'].mode, ['Online']);
  assert.deepEqual(methodTaxonomy['2611.15276'].selection, ['Instance result']);
  // ELITE integrates mechanisms across same-parent exploratory children and gates acceptance on deterministic validity checks without downstream task evaluations.
  assert.deepEqual(methodTaxonomy['2611.21056'].selection, ['Artifact validation']);
  assert.deepEqual(methodTaxonomy['2611.21056'].updater, ['Joint']);
});

test('HandRSI and SIM have cleaned original abstracts and complete bibliography citation links', () => {
  for (const id of ['2611.22164', '2611.18856']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
  }
  // Both papers cite DGM and Meta-Harness in their bibliographies.
  for (const source of ['2611.22164', '2611.18856']) {
    for (const target of ['2505.22954', '2603.28052']) {
      assert.ok(methodCitationEdges.some((edge) => edge.source === source && edge.target === target), `${source}->${target}`);
    }
  }
});

test('MetaAct and EvoDisco have cleaned original abstracts and are linked in the citation graph', () => {
  for (const id of ['2611.20655', '2611.22102']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
    assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Context', 'Memory', 'Skill'], id);
    assert.deepEqual(methodTaxonomy[id].updater, ['Teacher'], id);
  }
  // MetaAct gates candidate constraint specifications on type-contract compilation and replay coverage/false-block criteria.
  assert.deepEqual(methodTaxonomy['2611.20655'].selection, ['Artifact validation', 'Combined metrics']);
  // EvoDisco retains transformed memory graphs regardless of immediate utility without rollback.
  assert.deepEqual(methodTaxonomy['2611.22102'].selection, ['No validation']);
  assert.deepEqual(methodTaxonomy['2611.22102'].mode, ['Online']);
});

test('MULTILOOP and SkillBridge have cleaned original abstracts and verified taxonomy labels', () => {
  for (const id of ['2611.15754', '2611.26256']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Harness code', 'Context', 'Skill'], id);
    assert.deepEqual(methodTaxonomy[id].updater, ['Teacher'], id);
  }
  assert.ok(methodCitationEdges.some(({ source }) => source === '2611.15754'));
  assert.deepEqual(methodTaxonomy['2611.15754'].topology, ['Graph']);
  assert.deepEqual(methodTaxonomy['2611.26256'].selection, ['Artifact validation', 'Instance result']);
});

test('Embodied-Harness and AeroRSI have cleaned original abstracts and label their recursive self-improvement mechanisms', () => {
  for (const id of ['2611.27689', '2611.24077']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
  }
  // Embodied-Harness: frozen Actor and Reflector, harness is textual guidance (Context, Memory), no code or weight updates.
  assert.deepEqual(methodTaxonomy['2611.27689'].artifact, ['Non-parametric', 'Context', 'Memory']);
  assert.deepEqual(methodTaxonomy['2611.27689'].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy['2611.27689'].mode, ['Online']);
  assert.deepEqual(methodTaxonomy['2611.27689'].selection, ['No validation']);
  assert.deepEqual(methodTaxonomy['2611.27689'].frequency, ['Trajectory']);
  assert.deepEqual(methodTaxonomy['2611.27689'].source, ['Benchmark', 'Environment', 'LLM feedback']);
  // AeroRSI: the policy judges its own repairs by flying on from them (Self), LoRA updates (Parametric).
  assert.deepEqual(methodTaxonomy['2611.24077'].artifact, ['Parametric']);
  assert.deepEqual(methodTaxonomy['2611.24077'].updater, ['Self']);
  assert.deepEqual(methodTaxonomy['2611.24077'].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy['2611.24077'].selection, ['No validation']);
  assert.deepEqual(methodTaxonomy['2611.24077'].frequency, ['Batch']);
  assert.deepEqual(methodTaxonomy['2611.24077'].source, ['Train/dev set', 'Environment', 'Executable verifier']);
});

test('EvoTER and SIR-Agent have cleaned original abstracts and are linked in the citation graph', () => {
  for (const id of ['2611.27797', '2611.27285']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.ok(methodCitationEdges.some(({ source }) => source === id), id);
    assert.deepEqual(methodTaxonomy[id].updater, ['Teacher'], id);
  }
  // EvoTER evolves observation-grounded skills with executable argument-computation scripts and gates updates on validation-set task success.
  assert.deepEqual(methodTaxonomy['2611.27797'].artifact, ['Non-parametric', 'Harness code', 'Context', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.27797'].selection, ['Benchmark score']);
  // SIR-Agent replaces compatible skills in place or branches new ones when historical replay shows regressions.
  assert.deepEqual(methodTaxonomy['2611.27285'].artifact, ['Non-parametric', 'Context', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.27285'].topology, ['Sequential', 'Tree']);
  assert.deepEqual(methodTaxonomy['2611.27285'].selection, ['Instance result', 'Benchmark score', 'Combined metrics']);
});

test('SkillPlumber and RemoteEvolver have cleaned original abstracts and verified taxonomy labels', () => {
  for (const id of ['2611.25429', '2611.27110']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.deepEqual(methodTaxonomy[id].updater, ['Teacher'], id);
  }
  // SkillPlumber revises a single active skill while reading all prior versions and coverage reports in H and retracting ineffective edits.
  assert.ok(methodCitationEdges.some(({ source }) => source === '2611.25429'));
  assert.deepEqual(methodTaxonomy['2611.25429'].artifact, ['Non-parametric', 'Context', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.25429'].topology, ['Sequential', 'Graph']);
  // RemoteEvolver expands callable tools mid-task on capability gaps and consolidates skills after each trajectory.
  assert.deepEqual(methodTaxonomy['2611.27110'].artifact, ['Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.27110'].frequency, ['Event', 'Trajectory']);
  assert.deepEqual(methodTaxonomy['2611.27110'].selection, ['Artifact validation', 'Instance result']);
});

test('RIO links to its alphaXiv page and has its original abstract and verified taxonomy labels', () => {
  const id = '2611.rio-cloud-operations-ontology-evolution';
  const rio = methods.find((method) => method.id === id);
  assert.ok(rio);
  assert.equal(rio.arxiv, null);
  assert.equal(rio.pdf, `https://www.alphaxiv.org/abs/${id}`);
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary:'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.ok(methodCitationEdges.some(({ source }) => source === id));
  // Each candidate item is admitted only after a fixed probe template fails to refute it against live sources.
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Context', 'Memory']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline', 'Offline → Online']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Artifact validation']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Event', 'Batch']);
});

test('an optimizer rewriting its own procedure is labeled only by its role toward the student', () => {
  // SePO, Hyperagents, Escher-Loop, Red Queen Gödel Machine, VERSE, HMED, Skill∞, VbD, SIR-Agent, SkillPlumber, ErrorBook-RSI, and ECG-RSI also revise their own optimizer, evaluator, or data generator.
  for (const id of ['2606.04465', '2603.19461', '2604.23472', '2606.26294', '2610.02616', '2610.07979', '2610.35434', '2611.15276', '2611.27285', '2611.25429', '2612.16674', '2610.17718']) {
    assert.deepEqual(methodTaxonomy[id].updater, ['Teacher'], id);
  }
  // HGM and ELITE reuse DGM's self-modification step: a separate diagnosis/hypothesis call directs the agent's edits to its own code.
  assert.deepEqual(methodTaxonomy['2510.21614'].updater, methodTaxonomy['2505.22954'].updater);
  assert.deepEqual(methodTaxonomy['2611.21056'].updater, methodTaxonomy['2505.22954'].updater);
});

test('ReSight and EmbodiRSI preserve their artifact and evaluation-protocol classifications', () => {
  assert.deepEqual(methodTaxonomy['2610.33487'].artifact, ['Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy['2610.33487'].mode, ['Online', 'Offline']);
  assert.deepEqual(methodTaxonomy['2609.38905'].artifact, ['Parametric']);
  assert.deepEqual(methodTaxonomy['2609.38905'].mode, ['Offline']);
  for (const id of ['2610.33487', '2609.38905']) {
    assert.deepEqual(methodTaxonomy[id].selection, ['No validation']);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  }
  for (const target of ['2507.19457', '2605.24539', '2606.14249', '2603.28052', '2604.25850', '2606.09498', '2505.22954', '2510.04618']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === '2610.33487' && edge.target === target));
  }
});

test('TransHarness has its cleaned original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2611.33757';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Harness code', 'Context', 'Skill']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Artifact validation', 'Combined metrics']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Batch']);
  for (const target of ['2505.22954', '2507.19457', '2603.28052', '2604.25850', '2606.09498', '2609.14857', '2609.24972', '2610.02616', '2611.05139']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('RecurNav, EvoSkill3D, and VideoRSI have cleaned original abstracts, verified taxonomy labels, and bibliography citation links', () => {
  for (const id of ['2611.39306', '2611.38648', '2611.38151']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
  }
  // RecurNav updates route memory within an attempt and distills/verifies lessons across attempts and rounds.
  assert.deepEqual(methodTaxonomy['2611.39306'].artifact, ['Non-parametric', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.39306'].selection, ['Artifact validation', 'Instance result']);
  assert.deepEqual(methodTaxonomy['2611.39306'].frequency, ['Step', 'Event', 'Trajectory', 'Batch']);
  for (const target of ['2608.24876', '2609.34276']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === '2611.39306' && edge.target === target), target);
  }
  // EvoSkill3D revises reconstructions per attempt and publishes validated Library-Tree-Graph skill bundles per batch.
  assert.deepEqual(methodTaxonomy['2611.38648'].artifact, ['Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.38648'].selection, ['Artifact validation']);
  assert.deepEqual(methodTaxonomy['2611.38648'].frequency, ['Trajectory', 'Batch']);
  // VideoRSI combines 4D-gated RS-SFT weight updates with verifier-gated harness evolution.
  assert.deepEqual(methodTaxonomy['2611.38151'].artifact, ['Parametric', 'Non-parametric', 'Harness code', 'Context', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.38151'].selection, ['Artifact validation', 'Instance result', 'Benchmark score', 'Combined metrics']);
  for (const target of ['2505.22954', '2507.19457']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === '2611.38151' && edge.target === target), target);
  }
});

test('RoboEvo² and Gated RSI have cleaned original abstracts, verified taxonomy labels, and bibliography citation links', () => {
  const citations = { '2611.34675': ['2609.38905'], '2611.36868': ['2603.28052', '2610.12424'] };
  for (const [id, targets] of Object.entries(citations)) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.deepEqual(methodTaxonomy[id].mode, ['Offline'], id);
    assert.deepEqual(methodTaxonomy[id].frequency, ['Batch'], id);
    for (const target of targets) {
      assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), `${id}->${target}`);
    }
  }
  // RoboEvo²'s coding agent edits executable skills, the routing rules in its instructions, and memory, and the verified repairs also train the policy.
  // Repairs made on separate copies of the parent harness are merged into one candidate, as ELITE's integrator merges sibling children.
  // Code+ICL shows the agent human-teleoperated LIBERO demonstrations, as DemoEvolve's human trajectories guide its coding proposer.
  assert.deepEqual(methodTaxonomy['2611.34675'].artifact, ['Parametric', 'Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.34675'].topology, ['Graph']);
  assert.deepEqual(methodTaxonomy['2611.34675'].selection, ['Artifact validation', 'Instance result', 'Benchmark score', 'Combined metrics']);
  assert.deepEqual(methodTaxonomy['2611.34675'].updater, ['Teacher']);
  assert.ok(methodTaxonomy['2611.34675'].source.includes('Human'));
  // Gated RSI's language model only rewrites the policy's training program, which counts as Parametric as for Gödel Forest; its fixed-program runs update the policy from its own attempts along one lineage.
  // The proposer's diagnosis is its own reasoning about the training program, not a judgment of the policy's attempts, so no LLM-as-a-judge label is recorded.
  assert.deepEqual(methodTaxonomy['2611.36868'].artifact, methodTaxonomy['2609.36675'].artifact);
  assert.deepEqual(methodTaxonomy['2611.36868'].topology, ['Sequential', 'Graph']);
  assert.deepEqual(methodTaxonomy['2611.36868'].selection, ['Artifact validation', 'Benchmark score']);
  assert.deepEqual(methodTaxonomy['2611.36868'].updater, ['Self', 'Teacher']);
  assert.deepEqual(methodTaxonomy['2611.36868'].feedback, ['Score', 'Binary', 'Non-binary', 'Non-score', 'Other']);
});

test('TinyAstral and SERA have cleaned original abstracts, verified taxonomy labels, and bibliography citation links', () => {
  const citations = { '2610.41216': ['2410.04444', '2505.22954', '2507.19457', '2609.29166', '2610.12424'], '2610.29560': ['2505.22954', '2507.19457'] };
  for (const [id, targets] of Object.entries(citations)) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.deepEqual(methodTaxonomy[id].mode, ['Offline'], id);
    assert.deepEqual(methodTaxonomy[id].updater, ['Teacher'], id);
    assert.deepEqual(methodTaxonomy[id].frequency, ['Batch'], id);
    for (const target of targets) {
      assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), `${id}->${target}`);
    }
  }
  // TinyAstral's master edits the harness of a frozen teacher; students distilled from frozen snapshots never feed back into the loop.
  // Its paired gate pairs a gain bound with a veto on regressions in untriggered pairs, as SIR-Agent pairs quality gain with a regression bound.
  assert.deepEqual(methodTaxonomy['2610.41216'].artifact, ['Non-parametric', 'Harness code', 'Context', 'Memory']);
  assert.deepEqual(methodTaxonomy['2610.41216'].selection, ['Artifact validation', 'Benchmark score', 'Combined metrics']);
  assert.deepEqual(methodTaxonomy['2610.41216'].scope, ['General', 'Specialized']);
  // SERA revises guidance, assessment criteria, and registered control rules per task; its runtime rejects unregistered code plugins.
  // Its runtime loads only registered components and real-robot corrections pass human review, alongside panel gains and a no-regression fallback.
  assert.deepEqual(methodTaxonomy['2610.29560'].artifact, ['Non-parametric', 'Context', 'Skill']);
  assert.deepEqual(methodTaxonomy['2610.29560'].selection, ['Artifact validation', 'Benchmark score', 'Combined metrics']);
  assert.ok(methodTaxonomy['2610.29560'].source.includes('Human'));
});

test('ReSkill and RoboACE have original abstracts, verified taxonomy labels, and bibliography citation links', () => {
  for (const id of ['2611.10510', '2611.13034']) {
    assert.ok(methods.some((method) => method.id === id), id);
    assert.ok(!methodAbstracts[id].startsWith('Abstract summary'), id);
    assert.ok(!/\\|\$|--/.test(methodAbstracts[id]), id);
    assert.deepEqual(methodTaxonomy[id].mode, ['Offline'], id);
    assert.deepEqual(methodTaxonomy[id].selection, ['Benchmark score', 'Combined metrics'], id);
    assert.deepEqual(methodTaxonomy[id].updater, ['Teacher'], id);
    assert.deepEqual(methodTaxonomy[id].frequency, ['Batch'], id);
  }
  // ReSkill's coding agents revise task-graph code and a shared skill library only during development; the frozen program calls no agent and trains no network.
  // Validated changes are transplanted across parallel candidates and tasks, and the reported RoboDojo results include the evaluations that selected versions.
  // Development agents diagnose failures themselves and never see model-selection records, and no separate LLM judges the program.
  assert.deepEqual(methodTaxonomy['2611.10510'].artifact, ['Non-parametric', 'Harness code', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.10510'].topology, ['Graph']);
  assert.deepEqual(methodTaxonomy['2611.10510'].scope, ['General', 'Specialized']);
  assert.deepEqual(methodTaxonomy['2611.10510'].source, ['Benchmark', 'Train/dev set', 'Environment', 'Executable verifier']);
  assert.deepEqual(methodTaxonomy['2611.10510'].feedback, ['Score', 'Binary', 'Non-binary', 'Non-score', 'Other']);
  // RoboACE's optimizers revise prompts, code skills, tools, and retrievable manuals around frozen models, and its Strategic Advisor reviews the longer revision history.
  // Curriculum-harness revisions are teacher-side, and development stays on LIBERO practice conditions that are disjoint from every evaluation panel.
  assert.deepEqual(methodTaxonomy['2611.13034'].artifact, ['Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy['2611.13034'].topology, ['Sequential', 'Graph']);
  assert.ok(!methodTaxonomy['2611.13034'].source.includes('Benchmark'));
  assert.ok(methodTaxonomy['2611.13034'].feedback.includes('LLM-as-a-judge'));
  for (const target of ['2610.12424', '2610.29560']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === '2611.13034' && edge.target === target), `2611.13034->${target}`);
  }
});

test('CytoCoScientist has its original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2611.37495';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Online']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Graph']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Artifact validation', 'Instance result', 'Benchmark score', 'Combined metrics']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Joint']);
  for (const target of ['2409.07429', '2502.12110', '2505.22954', '2506.10943', '2507.19457', '2509.25140', '2510.04618', '2603.28052', '2608.07645', '2608.15071', '2608.24876', '2611.15276']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('NovaHarness has its original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2612.07186';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Sequential', 'Graph']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Artifact validation', 'Benchmark score', 'Combined metrics']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  for (const target of ['2505.22954', '2507.19457', '2603.28052', '2606.09498', '2609.14857', '2610.26770']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('ErrorBook-RSI has its cleaned original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2612.16674';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Harness code', 'Context']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Sequential']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Combined metrics']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  for (const target of ['2409.07429', '2410.04444', '2505.22954', '2507.19457', '2509.25140', '2510.21614', '2603.19461', '2603.28052', '2609.24972']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('ExperienceCompiler has its original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2612.22033';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Sequential']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Artifact validation', 'Instance result']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Batch']);
  for (const target of ['2409.07429', '2505.22954', '2507.19457', '2508.06433', '2509.25140', '2510.04618', '2603.19461', '2603.28052', '2604.25850', '2607.19592', '2608.15071']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('ECG-RSI has its original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2610.17718';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Parametric']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Tree']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Benchmark score', 'Combined metrics']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Batch']);
  for (const target of ['2505.22954', '2511.15661', '2603.19461', '2608.23397', '2609.08183', '2609.14858', '2609.15779', '2609.19526', '2609.24972', '2609.26457', '2609.30652']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('Skill-SEC has its cleaned original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2612.20695';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Context', 'Skill']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Sequential']);
  assert.deepEqual(methodTaxonomy[id].selection, ['No validation']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Event']);
  for (const target of ['2409.07429', '2504.07952', '2507.19457', '2509.25140', '2510.04618']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('NavRSI has its cleaned original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2612.25663';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Harness code', 'Context']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Graph']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Artifact validation', 'Combined metrics']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy[id].source, ['Train/dev set', 'Environment', 'Executable verifier', 'LLM feedback']);
  assert.deepEqual(methodTaxonomy[id].feedback, ['Score', 'Binary', 'Non-binary', 'Non-score', 'Other']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Batch']);
  assert.deepEqual(methodTaxonomy[id].scope, ['Specialized']);
  for (const target of ['2603.28052', '2507.19457', '2504.07952', '2510.04618', '2609.30967', '2610.26770']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('HarnessKG has its original abstract, verified taxonomy labels, and bibliography citation links', () => {
  const id = '2612.19018';
  assert.ok(methods.some((method) => method.id === id));
  assert.ok(!methodAbstracts[id].startsWith('Abstract summary'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Context', 'Memory']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Online', 'Offline']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Sequential', 'Graph']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Benchmark score', 'Combined metrics', 'No validation']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Trajectory', 'Batch']);
  for (const target of ['2502.12110', '2504.07952', '2505.22954', '2507.19457', '2510.04618', '2601.21557', '2603.28052']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target), target);
  }
});

test('RoVeRSI has its original abstract, rolling verification profile, and verified bibliography links', () => {
  const id = '2612.25282';
  const method = methods.find((entry) => entry.id === id);
  assert.equal(method.nickname, 'RoVeRSI');
  assert.equal(method.authors.length, 10);
  assert.equal(method.published, '2026-12-15');
  assert.deepEqual(methodInstitutions[id], ['Microsoft']);
  assert.ok(methodAbstracts[id].startsWith('Recursive self-improvement (RSI) enables'));
  assert.ok(methodAbstracts[id].includes('RoVeRSI can evolve incrementally'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Online']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Graph']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Benchmark score']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy[id].source, ['Benchmark', 'Train/dev set', 'Environment', 'Executable verifier', 'LLM feedback']);
  assert.deepEqual(methodTaxonomy[id].feedback, ['Score', 'Binary', 'Non-binary', 'Non-score', 'Other']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Batch']);
  assert.deepEqual(methodTaxonomy[id].scope, ['Specialized']);
  for (const target of ['2505.22954', '2507.19457', '2509.25140', '2510.04618', '2603.28052', '2605.09998', '2607.13683', '2609.14858', '2609.24972', '2611.18856']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target && edge.verifiedBy === 'paper-pdf'), target);
  }
});

test('CLS-RSI records paired admission, periodic skill reviews and verified references', () => {
  const id = '2612.35114';
  const method = methods.find((entry) => entry.id === id);
  assert.equal(method.nickname, 'CLS-RSI');
  assert.equal(method.published, '2026-12-21');
  assert.deepEqual(method.authors, ['Ziyang Zhou', 'Fangzhou Xie', 'Ziqi Liu', 'Moayad Aloqaily', 'Kun Wang', 'Yang Liu']);
  assert.deepEqual(methodInstitutions[id], [
    'Nanyang Technological University', 'Huazhong University of Science and Technology',
    'Carnegie Mellon University', 'United Arab Emirates University',
  ]);
  assert.ok(methodAbstracts[id].startsWith('Recursive self-improving (RSI) agents learn'));
  assert.ok(methodAbstracts[id].includes('a slow sleep stage moves a skill into the always-on core'));
  assert.deepEqual(methodTaxonomy[id], {
    artifact: ['Non-parametric', 'Harness code', 'Context', 'Memory', 'Skill'],
    mode: ['Offline'],
    topology: ['Graph'],
    selection: ['Artifact validation', 'Benchmark score', 'Combined metrics'],
    updater: ['Teacher'],
    source: ['Train/dev set', 'Environment', 'Executable verifier'],
    feedback: ['Score', 'Binary', 'Non-binary', 'Non-score', 'Ground truth', 'Other'],
    frequency: ['Batch'],
    scope: ['General', 'Specialized'],
  });
  const references = methodCitationEdges.filter((edge) => edge.source === id && edge.verifiedBy === 'paper-pdf');
  for (const target of [
    '2505.22954', '2507.19457', '2509.25140', '2510.04618', '2603.28052', '2604.25850',
    '2606.09498', '2607.15524', '2608.07545', '2608.15071', '2609.14857', '2609.24972',
  ]) {
    assert.ok(references.some((edge) => edge.target === target), target);
  }
});

test('EvoGraph records its history-aware skill updates, publication and verified references', () => {
  const id = '2612.28888';
  const method = methods.find((entry) => entry.id === id);
  assert.equal(method.nickname, 'EvoGraph');
  assert.equal(method.authors.length, 6);
  assert.equal(method.published, '2026-12-17');
  assert.equal(method.venue, 'ICLR 2027');
  assert.equal(method.status, 'accepted');
  assert.deepEqual(methodInstitutions[id], ['Zhejiang University', 'Ant Group']);
  assert.ok(methodAbstracts[id].includes('EvoGraph maintains an Evolution History Graph (EHG)'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Non-parametric', 'Context', 'Memory', 'Skill']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline → Online']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Graph']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Artifact validation']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Teacher']);
  assert.deepEqual(methodTaxonomy[id].source, ['Benchmark', 'Train/dev set', 'Environment', 'Executable verifier']);
  assert.deepEqual(methodTaxonomy[id].feedback, ['Score', 'Binary', 'Non-score', 'Other']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Trajectory', 'Batch']);
  assert.deepEqual(methodTaxonomy[id].scope, ['General', 'Specialized']);
  for (const target of ['2409.07429', '2505.22954', '2509.25140', '2510.04618', '2510.21614']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target && edge.verifiedBy === 'paper-pdf'), target);
  }
});

test('Multivac-RSI records its Unified Loop and Gate platform, taxonomy, and verified references', () => {
  const id = '2612.39353';
  const method = methods.find((entry) => entry.id === id);
  assert.equal(method.nickname, 'Multivac-RSI');
  assert.equal(method.title, 'Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate');
  assert.equal(method.authors.length, 9);
  assert.equal(method.authorCount, 9);
  assert.equal(method.published, '2026-12-23');
  assert.equal(method.venue, 'arXiv preprint');
  assert.equal(method.status, 'preprint');
  assert.deepEqual(methodInstitutions[id], ['Shanghai Artificial Intelligence Laboratory', 'Shanghai Jiao Tong University', 'Fudan University']);
  assert.ok(methodAbstracts[id].startsWith('We present Multivac-RSI, a platform for general recursive self-improvement'));
  assert.ok(!/\\|\$|--/.test(methodAbstracts[id]));
  assert.deepEqual(methodTaxonomy[id].artifact, ['Parametric', 'Non-parametric', 'Harness code', 'Context', 'Other artifact']);
  assert.deepEqual(methodTaxonomy[id].mode, ['Offline']);
  assert.deepEqual(methodTaxonomy[id].topology, ['Sequential', 'Tree', 'Graph']);
  assert.deepEqual(methodTaxonomy[id].selection, ['Benchmark score', 'Combined metrics']);
  assert.deepEqual(methodTaxonomy[id].updater, ['Self', 'Teacher']);
  assert.deepEqual(methodTaxonomy[id].source, ['Benchmark', 'Train/dev set', 'Environment', 'Executable verifier']);
  assert.deepEqual(methodTaxonomy[id].feedback, ['Score', 'Binary', 'Non-binary', 'Non-score', 'Other']);
  assert.deepEqual(methodTaxonomy[id].frequency, ['Batch']);
  assert.deepEqual(methodTaxonomy[id].scope, ['Specialized']);
  for (const target of ['2507.19457', '2603.28052', '2510.21614', '2410.04444', '2505.22954', '2510.04618', '2506.10943', '2603.19461']) {
    assert.ok(methodCitationEdges.some((edge) => edge.source === id && edge.target === target && edge.verifiedBy === 'paper-pdf'), target);
  }
});
