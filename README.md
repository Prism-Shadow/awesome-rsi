<div align="center">

<a href="https://prism-shadow.github.io/awesome-rsi/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/logo-dark.svg">
    <img src="assets/readme/logo.svg" alt="Awesome RSI — Recursive Self-Improvement" width="520">
  </picture>
</a>

<a href="https://prism-shadow.github.io/awesome-rsi/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/website-entry-dark.svg">
    <img src="assets/readme/website-entry.svg" alt="Find your next RSI paper — Explore the Awesome RSI website" width="100%">
  </picture>
</a>

</div>

## Our survey

**[From Existing Methods to New Research Ideas: Two Perspectives on Recursive Self-Improvement](https://arxiv.org/pdf/2610.14625)**

<a href="assets/readme/survey-overview.png">
  <img src="assets/readme/survey-overview.png" alt="Survey overview: a tree connects agent resources, the RSI taxonomy, feedback-driven improvement, and insights from traditional deep learning." width="100%">
</a>

A nine-dimension taxonomy of RSI methods and insights from traditional deep learning to inspire new research.

---

<p align="center"><strong>Watch the walkthrough</strong> · 1 min</p>

https://github.com/user-attachments/assets/70f488af-925c-4b93-ba03-5c84711b8dbf

## Start here

Awesome RSI collects **benchmarks, methods, and systems for Recursive Self-Improvement**. We follow the loop: an agent performs tasks, learns from trajectories and feedback, updates its own state, and uses that updated state in later work. That state can be model parameters, harness code, context, memory, or skills.

<!-- BEGIN GENERATED COUNTS -->

**177 method papers · 34 benchmark papers · 4 systems**

<!-- END GENERATED COUNTS -->

| Looking for… | Start with… |
| :--- | :--- |
| An introduction to RSI | [Understanding RSI](https://prism-shadow.github.io/awesome-rsi/blog/understanding-rsi/) — an illustrated guide, available in English and Chinese. |
| A method to build on | [Methods & Systems](https://prism-shadow.github.io/awesome-rsi/methods/) — filter by artifacts, topology, feedback, and more. |
| A way to measure improvement | [Benchmarks](https://prism-shadow.github.io/awesome-rsi/benchmarks/) — compare artifacts and online, offline, or hybrid protocols. |
| Connections between papers | [Citation graphs](https://prism-shadow.github.io/awesome-rsi/graph/) — switch between methods and benchmarks, search for a node, zoom, and pan. |

## Paper map

Each list in this README is organized along **one dimension**: **RSI artifact** for methods and systems, and **RSI mode** for benchmarks. For more ways to explore the collection, visit the [Awesome RSI website](https://prism-shadow.github.io/awesome-rsi/), where you can compare additional dimensions and combine filters to find work that matches your interests.

**What does the agent improve?** The tree below follows the RSI artifact dimension.

<a href="assets/readme/paper-map.svg">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/paper-map-dark.svg">
    <img src="assets/readme/paper-map.svg" alt="Left-to-right paper tree: RSI artifact splits into Parametric and Non-parametric. Parametric covers model parameters; Non-parametric covers Harness code, Context, Memory, Skill, and Other artifacts. Each branch shows example papers. Open the full-size map for a closer look." width="100%">
  </picture>
</a>

[Model parameters](#model-parameters) · [Harness code](#harness-code) · [Context](#context) · [Memory](#memory) · [Skill](#skill) · [Other artifacts](#other-artifacts) · [Benchmarks](#benchmarks)

The tree shows examples from the collection. The lists below use the website's existing labels; a work can appear under multiple artifacts. Inclusion covers both explicit self-modification and experience-driven improvement during long-running tasks.

<!-- BEGIN GENERATED CATALOG -->

## Methods & Systems

[Compare all dimensions on the website →](https://prism-shadow.github.io/awesome-rsi/methods/)

Grouped by RSI artifact and ordered by first publication or project release date, newest first. Conference labels reflect the venue recorded in the collection; projects link to their repositories.

### Model parameters

The student's model parameters are updated to improve task performance. This includes a teacher using student performance feedback to refine successive training rounds, even when each round restarts from the initial model, as well as the updated student continuing to learn from later tasks.

| Paper or project | Publication |
| :--- | :--- |
| [Gated Recursive Self-Improvement for Robot Policies: From Self-Practice to Program Adaptation](https://arxiv.org/abs/2611.36868) | arXiv preprint |
| [VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](https://arxiv.org/abs/2611.38151) | arXiv preprint |
| [RoboEvo²: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution](https://arxiv.org/abs/2611.34675) | arXiv preprint |
| [AeroRSI: Recursive Self-Improvement for Aerial Vision-Language Navigation](https://arxiv.org/abs/2611.24077) | arXiv preprint |
| [HandRSI: Recursive Self-Improvement for Hand Pose Estimation](https://arxiv.org/abs/2611.22164) | arXiv preprint |
| [SkillDuet: Co-Evolving Models and Skills through Response Feedback](https://arxiv.org/abs/2611.12109) | arXiv preprint |
| [ECG-RSI: Recursive Self-Improvement through Targeted Electrocardiogram Waveform Evolution](https://arxiv.org/abs/2610.17718) | arXiv preprint |
| [EmbodiRSI: Recursive Self-Improvement for Data-Efficient Robot Adaptation](https://arxiv.org/abs/2609.38905) | arXiv preprint |
| [ReSAIL: Mitigating Collapse in Iterative Agent Self-Distillation](https://arxiv.org/abs/2609.39306) | arXiv preprint |
| [Gödel Forest: Balancing Search Depth and Breadth for Data-Centric Recursive Self-Improvement](https://arxiv.org/abs/2609.36675) | arXiv preprint |
| [Recursive Self-Improvement via On-Policy Distillation for Reasoning](https://arxiv.org/abs/2609.30652) | arXiv preprint |
| [TISD: On-Policy Self-Distillation with Trajectory Intervention](https://arxiv.org/abs/2609.30878) | arXiv preprint |
| [Experience Funnel: A State-Policy Alternating Loop for Self-Evolving Agents](https://arxiv.org/abs/2609.08919) | arXiv preprint |
| [NeoHorse-1: Towards Recursive Self-Improvement via Agentic Post-Training with Routing Harness](https://arxiv.org/abs/2609.08183) | arXiv preprint |
| [RISE: Recursive Improvement via Self-Extrapolating Policy Distillation](https://arxiv.org/abs/2609.05295) | arXiv preprint |
| [Reef: Continual Learning Infrastructure for Self-Improving Agents](https://github.com/Human-Agent-Society/reef) | Project · v0.0.2 |
| [EnvHarness: Awakening Static Worlds for Agent Learning](https://arxiv.org/abs/2608.19880) | arXiv preprint |
| [HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry](https://arxiv.org/abs/2606.14249) | arXiv preprint |
| [ExpGraph: Model-Agnostic Experience Learning with Graph-Structured Memory for LLM Agents](https://arxiv.org/abs/2605.30712) | arXiv preprint |
| [Continual Harness: Online Adaptation for Self-Improving Foundation Agents](https://arxiv.org/abs/2605.09998) | arXiv preprint |
| [G-Zero: Self-Play for Open-Ended Generation from Zero Data](https://arxiv.org/abs/2605.09959) | arXiv preprint |
| [P²O: Joint Policy and Prompt Optimization](https://arxiv.org/abs/2603.21877) | arXiv preprint |
| [MM-Zero: Self-Evolving Multi-Model Vision Language Models From Zero Data](https://arxiv.org/abs/2603.09206) | EMNLP 2026 |
| [TTCS: Test-Time Curriculum Synthesis for Self-Evolving](https://arxiv.org/abs/2601.22628) | arXiv preprint |
| [Guided Self-Evolving LLMs with Minimal Human Supervision](https://arxiv.org/abs/2512.02472) | arXiv preprint |
| [VisPlay: Self-Evolving Vision-Language Models from Images](https://arxiv.org/abs/2511.15661) | CVPR 2026 |
| [R-Zero: Self-Evolving Reasoning LLM from Zero Data](https://arxiv.org/abs/2508.05004) | ICLR 2026 |
| [Self-Adapting Language Models](https://arxiv.org/abs/2506.10943) | NeurIPS 2025 |

### Harness code

Executable agent, harness, control-flow, self-improvement, or tool code is modified.

| Paper or project | Publication |
| :--- | :--- |
| [SEAMS: Harness Self-Evolution with Adaptive Modification Scope](https://arxiv.org/abs/2612.44407) | arXiv preprint |
| [CLS-RSI: Complementary Learning Systems for Recursive Self-Improving Agents](https://arxiv.org/abs/2612.35114) | arXiv preprint |
| [NavRSI: Navigating Multi-Objective Recursive Self-Improvement of Agent Harnesses](https://arxiv.org/abs/2612.25663) | arXiv preprint |
| [ExperienceCompiler: Grounding Agent Experience in Verified Instances](https://arxiv.org/abs/2612.22033) | arXiv preprint |
| [Better at Tasks, Better at Self-Improvement? Controlling Collateral Regressions in Recursive Self-Improvement via Error Books](https://arxiv.org/abs/2612.16674) | arXiv preprint |
| [NovaHarness: Recursive Self-Improvement of Financial Agent Harnesses](https://arxiv.org/abs/2612.07186) | arXiv preprint |
| [EvoSkill3D: Benchmarking Skill-Centric Recursive Self-Improvement in 3D Coding Agents](https://arxiv.org/abs/2611.38648) | arXiv preprint |
| [CytoCoScientist: Within-Task Recursive Self-Improvement for Autonomous Biological Research](https://arxiv.org/abs/2611.37495) | arXiv preprint |
| [VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](https://arxiv.org/abs/2611.38151) | arXiv preprint |
| [RoboEvo²: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution](https://arxiv.org/abs/2611.34675) | arXiv preprint |
| [TransHarness: From Benchmark Overfitting to Transferable Harness Evolution](https://arxiv.org/abs/2611.33757) | arXiv preprint |
| [EvoTER: Evolving Embodied Agents via Tool-Use Experience and Reflection](https://arxiv.org/abs/2611.27797) | arXiv preprint |
| [RemoteEvolver: Expanding Earth Observation Capabilities through Agent Harness Evolution](https://arxiv.org/abs/2611.27110) | arXiv preprint |
| [SkillBridge: Cost-Aware Diagnosis and Repair of Cross-OS Compatibility Defects in Agent Skills](https://arxiv.org/abs/2611.26256) | arXiv preprint |
| [HandRSI: Recursive Self-Improvement for Hand Pose Estimation](https://arxiv.org/abs/2611.22164) | arXiv preprint |
| [Evaluation-Free Recursive Self-Improvement for Coding Agents](https://arxiv.org/abs/2611.21056) | arXiv preprint |
| [Self-Improvement Memory Enables Continual Recursive Self-Improvement](https://arxiv.org/abs/2611.18856) | arXiv preprint |
| [MULTILOOP: Evolving Multi-Agent Harnesses for Complex Information-Seeking Tasks](https://arxiv.org/abs/2611.15754) | arXiv preprint |
| [Program-Aided Patchable Skill Evolution](https://arxiv.org/abs/2611.14019) | arXiv preprint |
| [RoboACE: Adversarial Co-Evolution for Robot Self-Improvement](https://arxiv.org/abs/2611.13034) | arXiv preprint |
| [ReSkill: Selective Self-Improvement for Robot Manipulation](https://arxiv.org/abs/2611.10510) | arXiv preprint |
| [EnvOpt: Automated Optimization for Agent Environments](https://arxiv.org/abs/2611.07372) | arXiv preprint |
| [Meta²: Precomputing Reusable Knowledge for Online Harness Evolution in Long-Horizon Agents](https://arxiv.org/abs/2611.05139) | arXiv preprint |
| [EvoGroup: A Self-Evolving Harness for Group Agents in Shared Contexts](https://arxiv.org/abs/2611.03868) | arXiv preprint |
| [ParetoSaddler: Pareto-Guided Optimization of Agent Harnesses for Quality and Cost](https://arxiv.org/abs/2611.02079) | arXiv preprint |
| [Exo: An Architecture for Self-Improving Systems at Runtime](https://arxiv.org/abs/2611.00463) | arXiv preprint |
| [TinyAstral: Transferring Self-Evolving Harnesses to Tiny Generalist Manipulation Agents](https://arxiv.org/abs/2610.41216) | arXiv preprint |
| [Compile Away Uncertainty: Self-Evolving Agent Skills via Programmatic Compilation](https://arxiv.org/abs/2610.39508) | arXiv preprint |
| [ReSight: Task-Driven Self-Improving Memory for Embodied Agents](https://arxiv.org/abs/2610.33487) | arXiv preprint |
| [HarnessPro: Recursive Harness Self-Improvement with Pareto Optimization for Performance-Cost Trade-offs](https://arxiv.org/abs/2610.26770) | arXiv preprint |
| [SkillNEO: Non-Elitist Evolutionary Optimization of Agent Skills](https://arxiv.org/abs/2610.20926) | arXiv preprint |
| [VideoHarness-SRSI: Structured Recursive Self-Improvement for Video Understanding Harness](https://arxiv.org/abs/2610.19424) | arXiv preprint |
| [Trace-to-Architecture: Capability Bottleneck Diagnosis for Harness Revision](https://arxiv.org/abs/2610.16725) | arXiv preprint |
| [Harmony Harness: Multi-Objective Self-Evolution of Agent Harnesses](https://arxiv.org/abs/2610.15150) | arXiv preprint |
| [Harness²: Recursive Agent Harnessing for an Open World](https://arxiv.org/abs/2610.14224) | arXiv preprint |
| [RoboRSI: Stable, efficient, and reusable robot self-evolution in complex real-world environments](https://arxiv.org/abs/2610.12424) | arXiv preprint |
| [MESH-Harness: Self-Improving Agent Harnesses via Bandit-Guided Compositional Evolution](https://arxiv.org/abs/2610.05300) | arXiv preprint |
| [VERSE: Verified Self-Evolving Optimizer for Agent Harnesses](https://arxiv.org/abs/2610.02616) | arXiv preprint |
| [Learning from Research: Toward Lifelong Agent Harness Evolution](https://arxiv.org/abs/2609.40169) | arXiv preprint |
| [MoMHa: Multi-Objective Optimization of LLM Harnesses over Accuracy, Safety, and Tokens](https://arxiv.org/abs/2609.30967) | NeurIPS 2026 |
| [SkillEvoReg: Regularizing Agent Skill Evolution Against Overfitting](https://arxiv.org/abs/2609.30861) | arXiv preprint |
| [HarnessPAI: An Evolving Harness for Physical AI](https://arxiv.org/abs/2609.29166) | arXiv preprint |
| [Grow the Harness, Not the Context: From Strategy-Free Scaffolds to Reusable Specialist Agents](https://arxiv.org/abs/2609.26760) | arXiv preprint |
| [Harness as a Language: A Minimalist Agent Framework With Maximal Expressivity](https://arxiv.org/abs/2609.26891) | arXiv preprint |
| [Recursive self-improvement of AI research agents](https://arxiv.org/abs/2609.26457) | arXiv preprint |
| [Harness-Zero: Harness Distillation via Agent-as-Harness](https://arxiv.org/abs/2609.24974) | arXiv preprint |
| [RRSI: Regularized Recursive Self-Improvement of Agent Harnesses](https://arxiv.org/abs/2609.24972) | arXiv preprint |
| [Self Improvement via Fast Tree-search](https://arxiv.org/abs/2609.19526) | arXiv preprint |
| [SoL-Pi: Recursively Scaling Auto-Research Loops for Efficient Agent Harness](https://arxiv.org/abs/2609.20519) | arXiv preprint |
| [EvoOntology: A Self-Evolving Ontology Layer for Data Agents](https://arxiv.org/abs/2609.15779) | arXiv preprint |
| [ModularRSI: Modular and Generalizable Recursive Harness Self-Improvement](https://arxiv.org/abs/2609.14857) | arXiv preprint |
| [Dream-RSI: Recursive Self-Improvement through Evolving Worlds](https://arxiv.org/abs/2609.14858) | arXiv preprint |
| [Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents](https://arxiv.org/abs/2609.11677) | arXiv preprint |
| [Code-to-Harness: Distilling Black-Box Optimizers from Self-Play](https://arxiv.org/abs/2609.09468) | arXiv preprint |
| [SimSkill: A Self-Evolving LLM Agent for Skill and Knowledge Accumulation in Traffic Simulation](https://arxiv.org/abs/2609.03753) | arXiv preprint |
| [Reef: Continual Learning Infrastructure for Self-Improving Agents](https://github.com/Human-Agent-Society/reef) | Project · v0.0.2 |
| [HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution](https://arxiv.org/abs/2609.00829) | arXiv preprint |
| [VideoHarness-RSI: Recursive Harness Self-Improvement for Long-Video Understanding with Frozen Vision-Language Models](https://arxiv.org/abs/2608.24302) | arXiv preprint |
| [Proteus: A Harness-Agnostic Self-Evolution Framework for AI Agents](https://github.com/proteus-evolve/Proteus) | Project · v0.3.0 |
| [ForeDreamer: A Self-Evolving Dual-Agent Memory Architecture for Future Event Prediction](https://arxiv.org/abs/2608.20920) | Findings of EMNLP 2026 |
| [Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution](https://arxiv.org/abs/2608.07645) | arXiv preprint |
| [EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement](https://arxiv.org/abs/2608.04968) | arXiv preprint |
| [DarwinX: Evolving Agent Harnesses Through Natural Selection](https://arxiv.org/abs/2608.07545) | arXiv preprint |
| [HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution](https://arxiv.org/abs/2607.13683) | arXiv preprint |
| [The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators](https://arxiv.org/abs/2606.26294) | arXiv preprint |
| [HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry](https://arxiv.org/abs/2606.14249) | arXiv preprint |
| [Self-Harness: Harnesses That Improve Themselves](https://arxiv.org/abs/2606.09498) | arXiv preprint |
| [From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws](https://arxiv.org/abs/2606.06324) | arXiv preprint |
| [OpenSkill: Open-World Self-Evolution for LLM Agents](https://arxiv.org/abs/2606.06741) | arXiv preprint |
| [SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems](https://arxiv.org/abs/2606.01314) | arXiv preprint |
| [PANDO: Efficient Multimodal AI Agents via Online Skill Distillation](https://arxiv.org/abs/2605.24785) | arXiv preprint |
| [DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations](https://arxiv.org/abs/2605.24539) | arXiv preprint |
| [MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems](https://arxiv.org/abs/2605.22794) | arXiv preprint |
| [Continual Harness: Online Adaptation for Self-Improving Foundation Agents](https://arxiv.org/abs/2605.09998) | arXiv preprint |
| [LLMs Improving LLMs: Agentic Discovery for Test-Time Scaling](https://arxiv.org/abs/2605.08083) | arXiv preprint |
| [Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses](https://arxiv.org/abs/2604.25850) | arXiv preprint |
| [Escher-Loop: Mutual Evolution by Closed-Loop Self-Referential Optimization](https://arxiv.org/abs/2604.23472) | arXiv preprint |
| [Mem²Evolve: Towards Self-Evolving Agents via Co-Evolutionary Capability Expansion and Experience Distillation](https://arxiv.org/abs/2604.10923) | ACL 2026 |
| [Meta-Harness: End-to-End Optimization of Model Harnesses](https://arxiv.org/abs/2603.28052) | arXiv preprint |
| [Hyperagents](https://arxiv.org/abs/2603.19461) | arXiv preprint |
| [Group-Evolving Agents: Open-Ended Self-Improvement via Experience Sharing](https://arxiv.org/abs/2602.04837) | arXiv preprint |
| [Meta Context Engineering via Agentic Skill Evolution](https://arxiv.org/abs/2601.21557) | ICML 2026 |
| [Huxley-Gödel Machine: Human-Level Coding Agent Development by an Approximation of the Optimal Self-Improving Machine](https://arxiv.org/abs/2510.21614) | ICLR 2026 Oral |
| [Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954) | ICLR 2026 |
| [Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement](https://arxiv.org/abs/2410.04444) | ACL 2025 |

### Context

Prompts or working context are updated. Observations, feedback, and experience can accumulate or be reorganized during a continuous run to guide later actions or tasks.

| Paper or project | Publication |
| :--- | :--- |
| [TeamEvolver: Shared Agent Skill Evolution with Task Replay](https://github.com/leoriczhang/TeamEvolver) | Project · cabac0f |
| [SEAMS: Harness Self-Evolution with Adaptive Modification Scope](https://arxiv.org/abs/2612.44407) | arXiv preprint |
| [CLS-RSI: Complementary Learning Systems for Recursive Self-Improving Agents](https://arxiv.org/abs/2612.35114) | arXiv preprint |
| [History-Aware and Scope-Constrained Skill Evolution for Coding Agents](https://arxiv.org/abs/2612.28888) | ICLR 2027 |
| [NavRSI: Navigating Multi-Objective Recursive Self-Improvement of Agent Harnesses](https://arxiv.org/abs/2612.25663) | arXiv preprint |
| [RoVeRSI: Rolling-Verified Recursive Self-Improvement from Noisy Feedback in Batched Data Streams](https://arxiv.org/abs/2612.25282) | arXiv preprint |
| [ExperienceCompiler: Grounding Agent Experience in Verified Instances](https://arxiv.org/abs/2612.22033) | arXiv preprint |
| [Token-Efficient Agent Skill Evolution via Adaptive Experience Selection and Empirical Convergence](https://arxiv.org/abs/2612.20695) | arXiv preprint |
| [HarnessKG: Evolving Hypergraph Memory for LLM Context Engineering](https://arxiv.org/abs/2612.19018) | arXiv preprint |
| [Better at Tasks, Better at Self-Improvement? Controlling Collateral Regressions in Recursive Self-Improvement via Error Books](https://arxiv.org/abs/2612.16674) | arXiv preprint |
| [NovaHarness: Recursive Self-Improvement of Financial Agent Harnesses](https://arxiv.org/abs/2612.07186) | arXiv preprint |
| [RecurNav: A Vision-Language Navigation Harness with Recursively Evolving Spatio-temporal Memory](https://arxiv.org/abs/2611.39306) | arXiv preprint |
| [EvoSkill3D: Benchmarking Skill-Centric Recursive Self-Improvement in 3D Coding Agents](https://arxiv.org/abs/2611.38648) | arXiv preprint |
| [CytoCoScientist: Within-Task Recursive Self-Improvement for Autonomous Biological Research](https://arxiv.org/abs/2611.37495) | arXiv preprint |
| [VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](https://arxiv.org/abs/2611.38151) | arXiv preprint |
| [RoboEvo²: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution](https://arxiv.org/abs/2611.34675) | arXiv preprint |
| [TransHarness: From Benchmark Overfitting to Transferable Harness Evolution](https://arxiv.org/abs/2611.33757) | arXiv preprint |
| [RIO: Recursively Self-Improving Cloud Operations Agent via Evolving Its Ontology](https://www.alphaxiv.org/abs/2611.rio-cloud-operations-ontology-evolution) | alphaXiv preprint |
| [Embodied-Harness: Towards Recursive Self-Improvement for Robotic Manipulation](https://arxiv.org/abs/2611.27689) | arXiv preprint |
| [EvoTER: Evolving Embodied Agents via Tool-Use Experience and Reflection](https://arxiv.org/abs/2611.27797) | arXiv preprint |
| [RemoteEvolver: Expanding Earth Observation Capabilities through Agent Harness Evolution](https://arxiv.org/abs/2611.27110) | arXiv preprint |
| [SIR-Agent: Skill-Augmented Image Restoration Agent with Recursive Self-Improvement](https://arxiv.org/abs/2611.27285) | arXiv preprint |
| [Evolve Where It Matters: Coverage-Guided Self-Evolution of Agent Skills](https://arxiv.org/abs/2611.25429) | arXiv preprint |
| [SkillBridge: Cost-Aware Diagnosis and Repair of Cross-OS Compatibility Defects in Agent Skills](https://arxiv.org/abs/2611.26256) | arXiv preprint |
| [EvoDisco: Strategy Discovery for Evolving Agent Memory](https://arxiv.org/abs/2611.22102) | arXiv preprint |
| [Evaluation-Free Recursive Self-Improvement for Coding Agents](https://arxiv.org/abs/2611.21056) | arXiv preprint |
| [MetaAct: Self-Evolving Executable Action Constraints for Embodied Language Agents](https://arxiv.org/abs/2611.20655) | arXiv preprint |
| [Self-Improvement Memory Enables Continual Recursive Self-Improvement](https://arxiv.org/abs/2611.18856) | arXiv preprint |
| [MULTILOOP: Evolving Multi-Agent Harnesses for Complex Information-Seeking Tasks](https://arxiv.org/abs/2611.15754) | arXiv preprint |
| [Verify by Doing: Co-Evolving Agent Execution and Evaluation without External Feedback](https://arxiv.org/abs/2611.15276) | arXiv preprint |
| [When Should Agents Remember? Falsification-Gated Self-Evolution for LLM Agents](https://arxiv.org/abs/2611.14326) | arXiv preprint |
| [RoboACE: Adversarial Co-Evolution for Robot Self-Improvement](https://arxiv.org/abs/2611.13034) | arXiv preprint |
| [Teaching the Harness: Student-Aware Skill Transfer for LLM Agents](https://arxiv.org/abs/2611.13144) | arXiv preprint |
| [EnvOpt: Automated Optimization for Agent Environments](https://arxiv.org/abs/2611.07372) | arXiv preprint |
| [Meta²: Precomputing Reusable Knowledge for Online Harness Evolution in Long-Horizon Agents](https://arxiv.org/abs/2611.05139) | arXiv preprint |
| [EvoGroup: A Self-Evolving Harness for Group Agents in Shared Contexts](https://arxiv.org/abs/2611.03868) | arXiv preprint |
| [ParetoSaddler: Pareto-Guided Optimization of Agent Harnesses for Quality and Cost](https://arxiv.org/abs/2611.02079) | arXiv preprint |
| [Exo: An Architecture for Self-Improving Systems at Runtime](https://arxiv.org/abs/2611.00463) | arXiv preprint |
| [TinyAstral: Transferring Self-Evolving Harnesses to Tiny Generalist Manipulation Agents](https://arxiv.org/abs/2610.41216) | arXiv preprint |
| [Compile Away Uncertainty: Self-Evolving Agent Skills via Programmatic Compilation](https://arxiv.org/abs/2610.39508) | arXiv preprint |
| [ReSight: Task-Driven Self-Improving Memory for Embodied Agents](https://arxiv.org/abs/2610.33487) | arXiv preprint |
| [HarnessMM: Recursive Self-Improvement for Harness Token Efficiency](https://arxiv.org/abs/2610.32813) | arXiv preprint |
| [From VLM Planners to Robotic Agents: Self-Evolving Harnesses for History-Dependent Manipulation](https://arxiv.org/abs/2610.29560) | arXiv preprint |
| [HarnessPro: Recursive Harness Self-Improvement with Pareto Optimization for Performance-Cost Trade-offs](https://arxiv.org/abs/2610.26770) | arXiv preprint |
| [Selm: Self-Evolving Library Management for Multi-Skill Agent Optimization](https://arxiv.org/abs/2610.24630) | arXiv preprint |
| [SkillNEO: Non-Elitist Evolutionary Optimization of Agent Skills](https://arxiv.org/abs/2610.20926) | arXiv preprint |
| [Trace-to-Architecture: Capability Bottleneck Diagnosis for Harness Revision](https://arxiv.org/abs/2610.16725) | arXiv preprint |
| [SpecForge: Recursive Self-Improvement for Coding Agents via Behavioral Specifications](https://arxiv.org/abs/2610.15708) | NeurIPS 2026 |
| [Harmony Harness: Multi-Objective Self-Evolution of Agent Harnesses](https://arxiv.org/abs/2610.15150) | arXiv preprint |
| [Harness²: Recursive Agent Harnessing for an Open World](https://arxiv.org/abs/2610.14224) | arXiv preprint |
| [EvoAlloc: A Self-Evolving Resource Allocation Agent for Efficient Program Evolution](https://arxiv.org/abs/2610.12086) | arXiv preprint |
| [EvoBelief: Falsifiable World Models for Self-Improving LLM Agents](https://arxiv.org/abs/2610.12789) | arXiv preprint |
| [RoboRSI: Stable, efficient, and reusable robot self-evolution in complex real-world environments](https://arxiv.org/abs/2610.12424) | arXiv preprint |
| [Learning from Revision Consequences: Hindsight Meta-Experience Distillation for Self-Improving Agents](https://arxiv.org/abs/2610.07979) | arXiv preprint |
| [EviSkill: Grounding Skill Evolution in Replayable Evidence](https://arxiv.org/abs/2610.05030) | arXiv preprint |
| [MESH-Harness: Self-Improving Agent Harnesses via Bandit-Guided Compositional Evolution](https://arxiv.org/abs/2610.05300) | arXiv preprint |
| [VERSE: Verified Self-Evolving Optimizer for Agent Harnesses](https://arxiv.org/abs/2610.02616) | arXiv preprint |
| [Learning from Research: Toward Lifelong Agent Harness Evolution](https://arxiv.org/abs/2609.40169) | arXiv preprint |
| [NavHarness: Towards Lifelong Embodied Navigation](https://arxiv.org/abs/2609.34276) | arXiv preprint |
| [MoMHa: Multi-Objective Optimization of LLM Harnesses over Accuracy, Safety, and Tokens](https://arxiv.org/abs/2609.30967) | NeurIPS 2026 |
| [SkillEvoReg: Regularizing Agent Skill Evolution Against Overfitting](https://arxiv.org/abs/2609.30861) | arXiv preprint |
| [SkillRefine: Cross-Source Skill Induction and Execution Validation for LLM Agents in Refinery Planning Software](https://arxiv.org/abs/2609.30674) | arXiv preprint |
| [A Wrong Turn Does Not Ruin the Journey: Deviation-Guided Skill Self-Evolution for LLM Agents](https://arxiv.org/abs/2609.29154) | arXiv preprint |
| [HarnessPAI: An Evolving Harness for Physical AI](https://arxiv.org/abs/2609.29166) | arXiv preprint |
| [SEEK: Skill-Routed Evaluation with Evolvable Knowledge for Industrial Search](https://arxiv.org/abs/2609.29803) | arXiv preprint |
| [Grow the Harness, Not the Context: From Strategy-Free Scaffolds to Reusable Specialist Agents](https://arxiv.org/abs/2609.26760) | arXiv preprint |
| [Harness as a Language: A Minimalist Agent Framework With Maximal Expressivity](https://arxiv.org/abs/2609.26891) | arXiv preprint |
| [Recursive self-improvement of AI research agents](https://arxiv.org/abs/2609.26457) | arXiv preprint |
| [Harness-Zero: Harness Distillation via Agent-as-Harness](https://arxiv.org/abs/2609.24974) | arXiv preprint |
| [RRSI: Regularized Recursive Self-Improvement of Agent Harnesses](https://arxiv.org/abs/2609.24972) | arXiv preprint |
| [TTSE: A Two-Track Online Self-Evolution Framework](https://arxiv.org/abs/2609.24289) | arXiv preprint |
| [Designer-RSI: Evolving Procedural Memory from User Traffic for Agentic Graphic Design](https://arxiv.org/abs/2609.22086) | arXiv preprint |
| [Self Improvement via Fast Tree-search](https://arxiv.org/abs/2609.19526) | arXiv preprint |
| [SkillAA: Attribution-Guided Skill-Graph Updating with Targeted Validation and Rollback](https://arxiv.org/abs/2609.20455) | arXiv preprint |
| [SoL-Pi: Recursively Scaling Auto-Research Loops for Efficient Agent Harness](https://arxiv.org/abs/2609.20519) | arXiv preprint |
| [EvolveTrade: Experience-Driven Policy Refinement for Self-Evolving LLM Trading Agents](https://arxiv.org/abs/2609.17632) | arXiv preprint |
| [Reflect, Revise, Reuse: Training-Free Skill Evolution for GUI Agents](https://arxiv.org/abs/2609.17653) | arXiv preprint |
| [AlgoEvo: Self-Evolving Agentic Search for Automated Algorithm Discovery](https://arxiv.org/abs/2609.15820) | arXiv preprint |
| [AnchorGUI: Asymmetric Memory for Dual-Scale Learning in GUI Navigation](https://arxiv.org/abs/2609.15457) | ECCV 2026 |
| [EvoOntology: A Self-Evolving Ontology Layer for Data Agents](https://arxiv.org/abs/2609.15779) | arXiv preprint |
| [ModularRSI: Modular and Generalizable Recursive Harness Self-Improvement](https://arxiv.org/abs/2609.14857) | arXiv preprint |
| [RSIAgent: Autonomous Exploration for Recursive Self-improvement in New Environments](https://arxiv.org/abs/2609.15364) | arXiv preprint |
| [Dream-RSI: Recursive Self-Improvement through Evolving Worlds](https://arxiv.org/abs/2609.14858) | arXiv preprint |
| [COBRA-Skills: Contextual Bandit-Guided Evolution for Agent Skill Optimization](https://arxiv.org/abs/2609.11682) | arXiv preprint |
| [Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents](https://arxiv.org/abs/2609.11677) | arXiv preprint |
| [Code-to-Harness: Distilling Black-Box Optimizers from Self-Play](https://arxiv.org/abs/2609.09468) | arXiv preprint |
| [Experience Funnel: A State-Policy Alternating Loop for Self-Evolving Agents](https://arxiv.org/abs/2609.08919) | arXiv preprint |
| [Procedural Graphs: Self-Evolving Execution Structures for LLM Agents](https://arxiv.org/abs/2609.09153) | arXiv preprint |
| [SkillAdam: Stable and Efficient Skill Evolution for Agents](https://arxiv.org/abs/2609.08944) | arXiv preprint |
| [SimSkill: A Self-Evolving LLM Agent for Skill and Knowledge Accumulation in Traffic Simulation](https://arxiv.org/abs/2609.03753) | arXiv preprint |
| [CHIME: Credit-Aware Hierarchical Memory Evolution for Long-Horizon Agentic Planning](https://arxiv.org/abs/2609.02074) | arXiv preprint |
| [Reef: Continual Learning Infrastructure for Self-Improving Agents](https://github.com/Human-Agent-Society/reef) | Project · v0.0.2 |
| [SkillGLoW: Procedural-Family Skill Consolidation for Self-Improving Agents on Long-Horizon Task Streams](https://arxiv.org/abs/2609.02217) | arXiv preprint |
| [Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement](https://arxiv.org/abs/2609.01481) | arXiv preprint |
| [HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution](https://arxiv.org/abs/2609.00829) | arXiv preprint |
| [PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents](https://arxiv.org/abs/2608.26530) | arXiv preprint |
| [WikiSkill: Compiling Agent Experience into Persistent Knowledge for Skill Evolution](https://arxiv.org/abs/2608.27454) | arXiv preprint |
| [Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses](https://arxiv.org/abs/2608.24876) | arXiv preprint |
| [MediSkill-Evo: Process-Constrained Self-Evolution for Evidence-Grounded Clinical Interaction](https://arxiv.org/abs/2608.23397) | arXiv preprint |
| [Prime Agent: A Self-Improving RLM Harness](https://arxiv.org/abs/2608.23552) | arXiv preprint |
| [Proteus: A Harness-Agnostic Self-Evolution Framework for AI Agents](https://github.com/proteus-evolve/Proteus) | Project · v0.3.0 |
| [TRACE: A Self-Evolving Skill Bank for Consistent, Limit-Aware LLM Agents](https://arxiv.org/abs/2608.22793) | arXiv preprint |
| [ForeDreamer: A Self-Evolving Dual-Agent Memory Architecture for Future Event Prediction](https://arxiv.org/abs/2608.20920) | Findings of EMNLP 2026 |
| [EnvHarness: Awakening Static Worlds for Agent Learning](https://arxiv.org/abs/2608.19880) | arXiv preprint |
| [HyperSkill: Self-Evolving LLM Agents via Hypergraph-Structured Skill Memory](https://arxiv.org/abs/2608.16114) | arXiv preprint |
| [Evo-Harness: Context-to-Harness Skill Compilation for Self-Evolving Agents](https://arxiv.org/abs/2608.15071) | arXiv preprint |
| [DIVE: Unlocking Self-Improvement in Frozen Language Models Through Diversity-Driven Skill Evolution](https://arxiv.org/abs/2608.12486) | arXiv preprint |
| [Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution](https://arxiv.org/abs/2608.07645) | arXiv preprint |
| [SkillHEX: Improving Agent Skills via Hypothesis-Driven Autonomous Exploration and Exploitation](https://arxiv.org/abs/2608.05628) | arXiv preprint |
| [EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement](https://arxiv.org/abs/2608.04968) | arXiv preprint |
| [DarwinX: Evolving Agent Harnesses Through Natural Selection](https://arxiv.org/abs/2608.07545) | arXiv preprint |
| [Knowledge-Centric Self-Improvement](https://arxiv.org/abs/2607.19592) | arXiv preprint |
| [Recursive Harness Self-Improvement](https://arxiv.org/abs/2607.15524) | arXiv preprint |
| [HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution](https://arxiv.org/abs/2607.13683) | arXiv preprint |
| [SAGEAgent: A Self-Evolving Agent for Cost-Aware Modality Acquisition in Multimodal Survival Prediction](https://arxiv.org/abs/2607.09521) | arXiv preprint |
| [The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators](https://arxiv.org/abs/2606.26294) | arXiv preprint |
| [When Rules Learn: A Self-Evolving Agent for Legal Case Retrieval](https://arxiv.org/abs/2606.17220) | ACL 2026 |
| [HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry](https://arxiv.org/abs/2606.14249) | arXiv preprint |
| [Self-Harness: Harnesses That Improve Themselves](https://arxiv.org/abs/2606.09498) | arXiv preprint |
| [From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws](https://arxiv.org/abs/2606.06324) | arXiv preprint |
| [OpenSkill: Open-World Self-Evolution for LLM Agents](https://arxiv.org/abs/2606.06741) | arXiv preprint |
| [SePO: Self-Evolving Prompt Agent for System Prompt Optimization](https://arxiv.org/abs/2606.04465) | arXiv preprint |
| [SkillRevise: Improving LLM-Authored Agent Skills via Trace-Conditioned Skill Revision](https://arxiv.org/abs/2606.01139) | Findings of EMNLP 2026 |
| [ExpGraph: Model-Agnostic Experience Learning with Graph-Structured Memory for LLM Agents](https://arxiv.org/abs/2605.30712) | arXiv preprint |
| [PANDO: Efficient Multimodal AI Agents via Online Skill Distillation](https://arxiv.org/abs/2605.24785) | arXiv preprint |
| [DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations](https://arxiv.org/abs/2605.24539) | arXiv preprint |
| [Continual Harness: Online Adaptation for Self-Improving Foundation Agents](https://arxiv.org/abs/2605.09998) | arXiv preprint |
| [LLMs Improving LLMs: Agentic Discovery for Test-Time Scaling](https://arxiv.org/abs/2605.08083) | arXiv preprint |
| [Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses](https://arxiv.org/abs/2604.25850) | arXiv preprint |
| [Mem²Evolve: Towards Self-Evolving Agents via Co-Evolutionary Capability Expansion and Experience Distillation](https://arxiv.org/abs/2604.10923) | ACL 2026 |
| [Meta-Harness: End-to-End Optimization of Model Harnesses](https://arxiv.org/abs/2603.28052) | arXiv preprint |
| [P²O: Joint Policy and Prompt Optimization](https://arxiv.org/abs/2603.21877) | arXiv preprint |
| [Hyperagents](https://arxiv.org/abs/2603.19461) | arXiv preprint |
| [Group-Evolving Agents: Open-Ended Self-Improvement via Experience Sharing](https://arxiv.org/abs/2602.04837) | arXiv preprint |
| [Meta Context Engineering via Agentic Skill Evolution](https://arxiv.org/abs/2601.21557) | ICML 2026 |
| [Huxley-Gödel Machine: Human-Level Coding Agent Development by an Approximation of the Optimal Self-Improving Machine](https://arxiv.org/abs/2510.21614) | ICLR 2026 Oral |
| [Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models](https://arxiv.org/abs/2510.04618) | ICLR 2026 |
| [ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory](https://arxiv.org/abs/2509.25140) | ICLR 2026 |
| [Memp: Exploring Agent Procedural Memory](https://arxiv.org/abs/2508.06433) | Findings of ACL 2026 |
| [GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning](https://arxiv.org/abs/2507.19457) | ICLR 2026 Oral |
| [Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954) | ICLR 2026 |
| [Dynamic Cheatsheet: Test-Time Learning with Adaptive Memory](https://arxiv.org/abs/2504.07952) | EACL 2026 |
| [Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement](https://arxiv.org/abs/2410.04444) | ACL 2025 |
| [Cradle: Empowering Foundation Agents Towards General Computer Control](https://arxiv.org/abs/2403.03186) | ICML 2025 |

### Memory

Information or experience is stored, updated, and retrieved across steps, trajectories, or tasks.

| Paper or project | Publication |
| :--- | :--- |
| [TeamEvolver: Shared Agent Skill Evolution with Task Replay](https://github.com/leoriczhang/TeamEvolver) | Project · cabac0f |
| [SEAMS: Harness Self-Evolution with Adaptive Modification Scope](https://arxiv.org/abs/2612.44407) | arXiv preprint |
| [CLS-RSI: Complementary Learning Systems for Recursive Self-Improving Agents](https://arxiv.org/abs/2612.35114) | arXiv preprint |
| [History-Aware and Scope-Constrained Skill Evolution for Coding Agents](https://arxiv.org/abs/2612.28888) | ICLR 2027 |
| [RoVeRSI: Rolling-Verified Recursive Self-Improvement from Noisy Feedback in Batched Data Streams](https://arxiv.org/abs/2612.25282) | arXiv preprint |
| [ExperienceCompiler: Grounding Agent Experience in Verified Instances](https://arxiv.org/abs/2612.22033) | arXiv preprint |
| [HarnessKG: Evolving Hypergraph Memory for LLM Context Engineering](https://arxiv.org/abs/2612.19018) | arXiv preprint |
| [NovaHarness: Recursive Self-Improvement of Financial Agent Harnesses](https://arxiv.org/abs/2612.07186) | arXiv preprint |
| [RecurNav: A Vision-Language Navigation Harness with Recursively Evolving Spatio-temporal Memory](https://arxiv.org/abs/2611.39306) | arXiv preprint |
| [EvoSkill3D: Benchmarking Skill-Centric Recursive Self-Improvement in 3D Coding Agents](https://arxiv.org/abs/2611.38648) | arXiv preprint |
| [CytoCoScientist: Within-Task Recursive Self-Improvement for Autonomous Biological Research](https://arxiv.org/abs/2611.37495) | arXiv preprint |
| [RoboEvo²: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution](https://arxiv.org/abs/2611.34675) | arXiv preprint |
| [RIO: Recursively Self-Improving Cloud Operations Agent via Evolving Its Ontology](https://www.alphaxiv.org/abs/2611.rio-cloud-operations-ontology-evolution) | alphaXiv preprint |
| [Embodied-Harness: Towards Recursive Self-Improvement for Robotic Manipulation](https://arxiv.org/abs/2611.27689) | arXiv preprint |
| [RemoteEvolver: Expanding Earth Observation Capabilities through Agent Harness Evolution](https://arxiv.org/abs/2611.27110) | arXiv preprint |
| [EvoDisco: Strategy Discovery for Evolving Agent Memory](https://arxiv.org/abs/2611.22102) | arXiv preprint |
| [MetaAct: Self-Evolving Executable Action Constraints for Embodied Language Agents](https://arxiv.org/abs/2611.20655) | arXiv preprint |
| [Self-Improvement Memory Enables Continual Recursive Self-Improvement](https://arxiv.org/abs/2611.18856) | arXiv preprint |
| [Verify by Doing: Co-Evolving Agent Execution and Evaluation without External Feedback](https://arxiv.org/abs/2611.15276) | arXiv preprint |
| [When Should Agents Remember? Falsification-Gated Self-Evolution for LLM Agents](https://arxiv.org/abs/2611.14326) | arXiv preprint |
| [RoboACE: Adversarial Co-Evolution for Robot Self-Improvement](https://arxiv.org/abs/2611.13034) | arXiv preprint |
| [Teaching the Harness: Student-Aware Skill Transfer for LLM Agents](https://arxiv.org/abs/2611.13144) | arXiv preprint |
| [EnvOpt: Automated Optimization for Agent Environments](https://arxiv.org/abs/2611.07372) | arXiv preprint |
| [EvoGroup: A Self-Evolving Harness for Group Agents in Shared Contexts](https://arxiv.org/abs/2611.03868) | arXiv preprint |
| [Exo: An Architecture for Self-Improving Systems at Runtime](https://arxiv.org/abs/2611.00463) | arXiv preprint |
| [TinyAstral: Transferring Self-Evolving Harnesses to Tiny Generalist Manipulation Agents](https://arxiv.org/abs/2610.41216) | arXiv preprint |
| [Compile Away Uncertainty: Self-Evolving Agent Skills via Programmatic Compilation](https://arxiv.org/abs/2610.39508) | arXiv preprint |
| [ReSight: Task-Driven Self-Improving Memory for Embodied Agents](https://arxiv.org/abs/2610.33487) | arXiv preprint |
| [Selm: Self-Evolving Library Management for Multi-Skill Agent Optimization](https://arxiv.org/abs/2610.24630) | arXiv preprint |
| [Trace-to-Architecture: Capability Bottleneck Diagnosis for Harness Revision](https://arxiv.org/abs/2610.16725) | arXiv preprint |
| [Harness²: Recursive Agent Harnessing for an Open World](https://arxiv.org/abs/2610.14224) | arXiv preprint |
| [EvoAlloc: A Self-Evolving Resource Allocation Agent for Efficient Program Evolution](https://arxiv.org/abs/2610.12086) | arXiv preprint |
| [EvoBelief: Falsifiable World Models for Self-Improving LLM Agents](https://arxiv.org/abs/2610.12789) | arXiv preprint |
| [RoboRSI: Stable, efficient, and reusable robot self-evolution in complex real-world environments](https://arxiv.org/abs/2610.12424) | arXiv preprint |
| [Learning from Revision Consequences: Hindsight Meta-Experience Distillation for Self-Improving Agents](https://arxiv.org/abs/2610.07979) | arXiv preprint |
| [EviSkill: Grounding Skill Evolution in Replayable Evidence](https://arxiv.org/abs/2610.05030) | arXiv preprint |
| [Learning from Research: Toward Lifelong Agent Harness Evolution](https://arxiv.org/abs/2609.40169) | arXiv preprint |
| [NavHarness: Towards Lifelong Embodied Navigation](https://arxiv.org/abs/2609.34276) | arXiv preprint |
| [SkillRefine: Cross-Source Skill Induction and Execution Validation for LLM Agents in Refinery Planning Software](https://arxiv.org/abs/2609.30674) | arXiv preprint |
| [HarnessPAI: An Evolving Harness for Physical AI](https://arxiv.org/abs/2609.29166) | arXiv preprint |
| [Harness as a Language: A Minimalist Agent Framework With Maximal Expressivity](https://arxiv.org/abs/2609.26891) | arXiv preprint |
| [Recursive self-improvement of AI research agents](https://arxiv.org/abs/2609.26457) | arXiv preprint |
| [Harness-Zero: Harness Distillation via Agent-as-Harness](https://arxiv.org/abs/2609.24974) | arXiv preprint |
| [RRSI: Regularized Recursive Self-Improvement of Agent Harnesses](https://arxiv.org/abs/2609.24972) | arXiv preprint |
| [TTSE: A Two-Track Online Self-Evolution Framework](https://arxiv.org/abs/2609.24289) | arXiv preprint |
| [Designer-RSI: Evolving Procedural Memory from User Traffic for Agentic Graphic Design](https://arxiv.org/abs/2609.22086) | arXiv preprint |
| [SkillAA: Attribution-Guided Skill-Graph Updating with Targeted Validation and Rollback](https://arxiv.org/abs/2609.20455) | arXiv preprint |
| [Reflect, Revise, Reuse: Training-Free Skill Evolution for GUI Agents](https://arxiv.org/abs/2609.17653) | arXiv preprint |
| [AlgoEvo: Self-Evolving Agentic Search for Automated Algorithm Discovery](https://arxiv.org/abs/2609.15820) | arXiv preprint |
| [AnchorGUI: Asymmetric Memory for Dual-Scale Learning in GUI Navigation](https://arxiv.org/abs/2609.15457) | ECCV 2026 |
| [EvoOntology: A Self-Evolving Ontology Layer for Data Agents](https://arxiv.org/abs/2609.15779) | arXiv preprint |
| [ModularRSI: Modular and Generalizable Recursive Harness Self-Improvement](https://arxiv.org/abs/2609.14857) | arXiv preprint |
| [ReMe: A Local-First, Self-Evolving Personal Knowledge Base for AI Agents](https://github.com/agentscope-ai/ReMe) | Project · v0.4.1.12 |
| [RSIAgent: Autonomous Exploration for Recursive Self-improvement in New Environments](https://arxiv.org/abs/2609.15364) | arXiv preprint |
| [Dream-RSI: Recursive Self-Improvement through Evolving Worlds](https://arxiv.org/abs/2609.14858) | arXiv preprint |
| [Experience Funnel: A State-Policy Alternating Loop for Self-Evolving Agents](https://arxiv.org/abs/2609.08919) | arXiv preprint |
| [Procedural Graphs: Self-Evolving Execution Structures for LLM Agents](https://arxiv.org/abs/2609.09153) | arXiv preprint |
| [SkillAdam: Stable and Efficient Skill Evolution for Agents](https://arxiv.org/abs/2609.08944) | arXiv preprint |
| [SimSkill: A Self-Evolving LLM Agent for Skill and Knowledge Accumulation in Traffic Simulation](https://arxiv.org/abs/2609.03753) | arXiv preprint |
| [CHIME: Credit-Aware Hierarchical Memory Evolution for Long-Horizon Agentic Planning](https://arxiv.org/abs/2609.02074) | arXiv preprint |
| [SkillGLoW: Procedural-Family Skill Consolidation for Self-Improving Agents on Long-Horizon Task Streams](https://arxiv.org/abs/2609.02217) | arXiv preprint |
| [Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement](https://arxiv.org/abs/2609.01481) | arXiv preprint |
| [PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents](https://arxiv.org/abs/2608.26530) | arXiv preprint |
| [WikiSkill: Compiling Agent Experience into Persistent Knowledge for Skill Evolution](https://arxiv.org/abs/2608.27454) | arXiv preprint |
| [Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses](https://arxiv.org/abs/2608.24876) | arXiv preprint |
| [MediSkill-Evo: Process-Constrained Self-Evolution for Evidence-Grounded Clinical Interaction](https://arxiv.org/abs/2608.23397) | arXiv preprint |
| [Prime Agent: A Self-Improving RLM Harness](https://arxiv.org/abs/2608.23552) | arXiv preprint |
| [Proteus: A Harness-Agnostic Self-Evolution Framework for AI Agents](https://github.com/proteus-evolve/Proteus) | Project · v0.3.0 |
| [ForeDreamer: A Self-Evolving Dual-Agent Memory Architecture for Future Event Prediction](https://arxiv.org/abs/2608.20920) | Findings of EMNLP 2026 |
| [EnvHarness: Awakening Static Worlds for Agent Learning](https://arxiv.org/abs/2608.19880) | arXiv preprint |
| [AutoSR: Automatic Symbolic Regression by Searching Research States](https://arxiv.org/abs/2608.16876) | arXiv preprint |
| [HyperSkill: Self-Evolving LLM Agents via Hypergraph-Structured Skill Memory](https://arxiv.org/abs/2608.16114) | arXiv preprint |
| [AgonAlpha: Autonomous Alpha Discovery via Prompt Economy and Scalable Agentic Search](https://arxiv.org/abs/2608.11250) | arXiv preprint |
| [Knowledge-Centric Self-Improvement](https://arxiv.org/abs/2607.19592) | arXiv preprint |
| [SAGEAgent: A Self-Evolving Agent for Cost-Aware Modality Acquisition in Multimodal Survival Prediction](https://arxiv.org/abs/2607.09521) | arXiv preprint |
| [ISM: Self-Improving Strategy Memory for Continual Mathematical Reasoning](https://arxiv.org/abs/2606.31191) | ICML 2026 AI for Math Workshop |
| [HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry](https://arxiv.org/abs/2606.14249) | arXiv preprint |
| [Self-Harness: Harnesses That Improve Themselves](https://arxiv.org/abs/2606.09498) | arXiv preprint |
| [From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws](https://arxiv.org/abs/2606.06324) | arXiv preprint |
| [SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems](https://arxiv.org/abs/2606.01314) | arXiv preprint |
| [ExpGraph: Model-Agnostic Experience Learning with Graph-Structured Memory for LLM Agents](https://arxiv.org/abs/2605.30712) | arXiv preprint |
| [Learning from Repair Experience: Self-Evolving Agents for Automated Vulnerability Repair](https://arxiv.org/abs/2605.30105) | ICSE 2027 |
| [PANDO: Efficient Multimodal AI Agents via Online Skill Distillation](https://arxiv.org/abs/2605.24785) | arXiv preprint |
| [Continual Harness: Online Adaptation for Self-Improving Foundation Agents](https://arxiv.org/abs/2605.09998) | arXiv preprint |
| [LLMs Improving LLMs: Agentic Discovery for Test-Time Scaling](https://arxiv.org/abs/2605.08083) | arXiv preprint |
| [Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses](https://arxiv.org/abs/2604.25850) | arXiv preprint |
| [HeLa-Mem: Hebbian Learning and Associative Memory for LLM Agents](https://arxiv.org/abs/2604.16839) | ACL 2026 |
| [Mem²Evolve: Towards Self-Evolving Agents via Co-Evolutionary Capability Expansion and Experience Distillation](https://arxiv.org/abs/2604.10923) | ACL 2026 |
| [Meta-Harness: End-to-End Optimization of Model Harnesses](https://arxiv.org/abs/2603.28052) | arXiv preprint |
| [Hyperagents](https://arxiv.org/abs/2603.19461) | arXiv preprint |
| [Meta Context Engineering via Agentic Skill Evolution](https://arxiv.org/abs/2601.21557) | ICML 2026 |
| [Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models](https://arxiv.org/abs/2510.04618) | ICLR 2026 |
| [ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory](https://arxiv.org/abs/2509.25140) | ICLR 2026 |
| [Memp: Exploring Agent Procedural Memory](https://arxiv.org/abs/2508.06433) | Findings of ACL 2026 |
| [Dynamic Cheatsheet: Test-Time Learning with Adaptive Memory](https://arxiv.org/abs/2504.07952) | EACL 2026 |
| [A-MEM: Agentic Memory for LLM Agents](https://arxiv.org/abs/2502.12110) | NeurIPS 2025 |
| [Agent Workflow Memory](https://arxiv.org/abs/2409.07429) | ICML 2025 |
| [Cradle: Empowering Foundation Agents Towards General Computer Control](https://arxiv.org/abs/2403.03186) | ICML 2025 |

### Skill

Reusable strategies, procedures, workflows, or skill resources are created and revised.

| Paper or project | Publication |
| :--- | :--- |
| [TeamEvolver: Shared Agent Skill Evolution with Task Replay](https://github.com/leoriczhang/TeamEvolver) | Project · cabac0f |
| [SEAMS: Harness Self-Evolution with Adaptive Modification Scope](https://arxiv.org/abs/2612.44407) | arXiv preprint |
| [CLS-RSI: Complementary Learning Systems for Recursive Self-Improving Agents](https://arxiv.org/abs/2612.35114) | arXiv preprint |
| [History-Aware and Scope-Constrained Skill Evolution for Coding Agents](https://arxiv.org/abs/2612.28888) | ICLR 2027 |
| [RoVeRSI: Rolling-Verified Recursive Self-Improvement from Noisy Feedback in Batched Data Streams](https://arxiv.org/abs/2612.25282) | arXiv preprint |
| [ExperienceCompiler: Grounding Agent Experience in Verified Instances](https://arxiv.org/abs/2612.22033) | arXiv preprint |
| [Token-Efficient Agent Skill Evolution via Adaptive Experience Selection and Empirical Convergence](https://arxiv.org/abs/2612.20695) | arXiv preprint |
| [NovaHarness: Recursive Self-Improvement of Financial Agent Harnesses](https://arxiv.org/abs/2612.07186) | arXiv preprint |
| [RecurNav: A Vision-Language Navigation Harness with Recursively Evolving Spatio-temporal Memory](https://arxiv.org/abs/2611.39306) | arXiv preprint |
| [EvoSkill3D: Benchmarking Skill-Centric Recursive Self-Improvement in 3D Coding Agents](https://arxiv.org/abs/2611.38648) | arXiv preprint |
| [CytoCoScientist: Within-Task Recursive Self-Improvement for Autonomous Biological Research](https://arxiv.org/abs/2611.37495) | arXiv preprint |
| [VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](https://arxiv.org/abs/2611.38151) | arXiv preprint |
| [RoboEvo²: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution](https://arxiv.org/abs/2611.34675) | arXiv preprint |
| [TransHarness: From Benchmark Overfitting to Transferable Harness Evolution](https://arxiv.org/abs/2611.33757) | arXiv preprint |
| [EvoTER: Evolving Embodied Agents via Tool-Use Experience and Reflection](https://arxiv.org/abs/2611.27797) | arXiv preprint |
| [RemoteEvolver: Expanding Earth Observation Capabilities through Agent Harness Evolution](https://arxiv.org/abs/2611.27110) | arXiv preprint |
| [SIR-Agent: Skill-Augmented Image Restoration Agent with Recursive Self-Improvement](https://arxiv.org/abs/2611.27285) | arXiv preprint |
| [Evolve Where It Matters: Coverage-Guided Self-Evolution of Agent Skills](https://arxiv.org/abs/2611.25429) | arXiv preprint |
| [SkillBridge: Cost-Aware Diagnosis and Repair of Cross-OS Compatibility Defects in Agent Skills](https://arxiv.org/abs/2611.26256) | arXiv preprint |
| [EvoDisco: Strategy Discovery for Evolving Agent Memory](https://arxiv.org/abs/2611.22102) | arXiv preprint |
| [MetaAct: Self-Evolving Executable Action Constraints for Embodied Language Agents](https://arxiv.org/abs/2611.20655) | arXiv preprint |
| [MULTILOOP: Evolving Multi-Agent Harnesses for Complex Information-Seeking Tasks](https://arxiv.org/abs/2611.15754) | arXiv preprint |
| [Verify by Doing: Co-Evolving Agent Execution and Evaluation without External Feedback](https://arxiv.org/abs/2611.15276) | arXiv preprint |
| [Program-Aided Patchable Skill Evolution](https://arxiv.org/abs/2611.14019) | arXiv preprint |
| [When Should Agents Remember? Falsification-Gated Self-Evolution for LLM Agents](https://arxiv.org/abs/2611.14326) | arXiv preprint |
| [RoboACE: Adversarial Co-Evolution for Robot Self-Improvement](https://arxiv.org/abs/2611.13034) | arXiv preprint |
| [SkillDuet: Co-Evolving Models and Skills through Response Feedback](https://arxiv.org/abs/2611.12109) | arXiv preprint |
| [Teaching the Harness: Student-Aware Skill Transfer for LLM Agents](https://arxiv.org/abs/2611.13144) | arXiv preprint |
| [ReSkill: Selective Self-Improvement for Robot Manipulation](https://arxiv.org/abs/2611.10510) | arXiv preprint |
| [EnvOpt: Automated Optimization for Agent Environments](https://arxiv.org/abs/2611.07372) | arXiv preprint |
| [EvoGuard: Mitigating Degradation in Online Skill Evolution](https://arxiv.org/abs/2611.06444) | arXiv preprint |
| [Meta²: Precomputing Reusable Knowledge for Online Harness Evolution in Long-Horizon Agents](https://arxiv.org/abs/2611.05139) | arXiv preprint |
| [EvoGroup: A Self-Evolving Harness for Group Agents in Shared Contexts](https://arxiv.org/abs/2611.03868) | arXiv preprint |
| [ParetoSaddler: Pareto-Guided Optimization of Agent Harnesses for Quality and Cost](https://arxiv.org/abs/2611.02079) | arXiv preprint |
| [Exo: An Architecture for Self-Improving Systems at Runtime](https://arxiv.org/abs/2611.00463) | arXiv preprint |
| [Compile Away Uncertainty: Self-Evolving Agent Skills via Programmatic Compilation](https://arxiv.org/abs/2610.39508) | arXiv preprint |
| [Skill∞: Recursive Self-Improvement for Agent Skill Optimization](https://arxiv.org/abs/2610.35434) | arXiv preprint |
| [ReSight: Task-Driven Self-Improving Memory for Embodied Agents](https://arxiv.org/abs/2610.33487) | arXiv preprint |
| [HarnessMM: Recursive Self-Improvement for Harness Token Efficiency](https://arxiv.org/abs/2610.32813) | arXiv preprint |
| [From VLM Planners to Robotic Agents: Self-Evolving Harnesses for History-Dependent Manipulation](https://arxiv.org/abs/2610.29560) | arXiv preprint |
| [HarnessPro: Recursive Harness Self-Improvement with Pareto Optimization for Performance-Cost Trade-offs](https://arxiv.org/abs/2610.26770) | arXiv preprint |
| [Selm: Self-Evolving Library Management for Multi-Skill Agent Optimization](https://arxiv.org/abs/2610.24630) | arXiv preprint |
| [SkillNEO: Non-Elitist Evolutionary Optimization of Agent Skills](https://arxiv.org/abs/2610.20926) | arXiv preprint |
| [Trace-to-Architecture: Capability Bottleneck Diagnosis for Harness Revision](https://arxiv.org/abs/2610.16725) | arXiv preprint |
| [Harmony Harness: Multi-Objective Self-Evolution of Agent Harnesses](https://arxiv.org/abs/2610.15150) | arXiv preprint |
| [Harness²: Recursive Agent Harnessing for an Open World](https://arxiv.org/abs/2610.14224) | arXiv preprint |
| [EvoAlloc: A Self-Evolving Resource Allocation Agent for Efficient Program Evolution](https://arxiv.org/abs/2610.12086) | arXiv preprint |
| [RoboRSI: Stable, efficient, and reusable robot self-evolution in complex real-world environments](https://arxiv.org/abs/2610.12424) | arXiv preprint |
| [Learning from Revision Consequences: Hindsight Meta-Experience Distillation for Self-Improving Agents](https://arxiv.org/abs/2610.07979) | arXiv preprint |
| [EviSkill: Grounding Skill Evolution in Replayable Evidence](https://arxiv.org/abs/2610.05030) | arXiv preprint |
| [Learning from Research: Toward Lifelong Agent Harness Evolution](https://arxiv.org/abs/2609.40169) | arXiv preprint |
| [NavHarness: Towards Lifelong Embodied Navigation](https://arxiv.org/abs/2609.34276) | arXiv preprint |
| [SkillEvoReg: Regularizing Agent Skill Evolution Against Overfitting](https://arxiv.org/abs/2609.30861) | arXiv preprint |
| [SkillRefine: Cross-Source Skill Induction and Execution Validation for LLM Agents in Refinery Planning Software](https://arxiv.org/abs/2609.30674) | arXiv preprint |
| [A Wrong Turn Does Not Ruin the Journey: Deviation-Guided Skill Self-Evolution for LLM Agents](https://arxiv.org/abs/2609.29154) | arXiv preprint |
| [HarnessPAI: An Evolving Harness for Physical AI](https://arxiv.org/abs/2609.29166) | arXiv preprint |
| [SEEK: Skill-Routed Evaluation with Evolvable Knowledge for Industrial Search](https://arxiv.org/abs/2609.29803) | arXiv preprint |
| [Harness as a Language: A Minimalist Agent Framework With Maximal Expressivity](https://arxiv.org/abs/2609.26891) | arXiv preprint |
| [Harness-Zero: Harness Distillation via Agent-as-Harness](https://arxiv.org/abs/2609.24974) | arXiv preprint |
| [RRSI: Regularized Recursive Self-Improvement of Agent Harnesses](https://arxiv.org/abs/2609.24972) | arXiv preprint |
| [TTSE: A Two-Track Online Self-Evolution Framework](https://arxiv.org/abs/2609.24289) | arXiv preprint |
| [Designer-RSI: Evolving Procedural Memory from User Traffic for Agentic Graphic Design](https://arxiv.org/abs/2609.22086) | arXiv preprint |
| [SkillAA: Attribution-Guided Skill-Graph Updating with Targeted Validation and Rollback](https://arxiv.org/abs/2609.20455) | arXiv preprint |
| [EvolveTrade: Experience-Driven Policy Refinement for Self-Evolving LLM Trading Agents](https://arxiv.org/abs/2609.17632) | arXiv preprint |
| [Reflect, Revise, Reuse: Training-Free Skill Evolution for GUI Agents](https://arxiv.org/abs/2609.17653) | arXiv preprint |
| [AlgoEvo: Self-Evolving Agentic Search for Automated Algorithm Discovery](https://arxiv.org/abs/2609.15820) | arXiv preprint |
| [AnchorGUI: Asymmetric Memory for Dual-Scale Learning in GUI Navigation](https://arxiv.org/abs/2609.15457) | ECCV 2026 |
| [ReMe: A Local-First, Self-Evolving Personal Knowledge Base for AI Agents](https://github.com/agentscope-ai/ReMe) | Project · v0.4.1.12 |
| [RSIAgent: Autonomous Exploration for Recursive Self-improvement in New Environments](https://arxiv.org/abs/2609.15364) | arXiv preprint |
| [COBRA-Skills: Contextual Bandit-Guided Evolution for Agent Skill Optimization](https://arxiv.org/abs/2609.11682) | arXiv preprint |
| [Code-to-Harness: Distilling Black-Box Optimizers from Self-Play](https://arxiv.org/abs/2609.09468) | arXiv preprint |
| [Experience Funnel: A State-Policy Alternating Loop for Self-Evolving Agents](https://arxiv.org/abs/2609.08919) | arXiv preprint |
| [Procedural Graphs: Self-Evolving Execution Structures for LLM Agents](https://arxiv.org/abs/2609.09153) | arXiv preprint |
| [SkillAdam: Stable and Efficient Skill Evolution for Agents](https://arxiv.org/abs/2609.08944) | arXiv preprint |
| [SimSkill: A Self-Evolving LLM Agent for Skill and Knowledge Accumulation in Traffic Simulation](https://arxiv.org/abs/2609.03753) | arXiv preprint |
| [Reef: Continual Learning Infrastructure for Self-Improving Agents](https://github.com/Human-Agent-Society/reef) | Project · v0.0.2 |
| [SkillGLoW: Procedural-Family Skill Consolidation for Self-Improving Agents on Long-Horizon Task Streams](https://arxiv.org/abs/2609.02217) | arXiv preprint |
| [HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution](https://arxiv.org/abs/2609.00829) | arXiv preprint |
| [PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents](https://arxiv.org/abs/2608.26530) | arXiv preprint |
| [WikiSkill: Compiling Agent Experience into Persistent Knowledge for Skill Evolution](https://arxiv.org/abs/2608.27454) | arXiv preprint |
| [Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses](https://arxiv.org/abs/2608.24876) | arXiv preprint |
| [MediSkill-Evo: Process-Constrained Self-Evolution for Evidence-Grounded Clinical Interaction](https://arxiv.org/abs/2608.23397) | arXiv preprint |
| [Prime Agent: A Self-Improving RLM Harness](https://arxiv.org/abs/2608.23552) | arXiv preprint |
| [Proteus: A Harness-Agnostic Self-Evolution Framework for AI Agents](https://github.com/proteus-evolve/Proteus) | Project · v0.3.0 |
| [TRACE: A Self-Evolving Skill Bank for Consistent, Limit-Aware LLM Agents](https://arxiv.org/abs/2608.22793) | arXiv preprint |
| [ForeDreamer: A Self-Evolving Dual-Agent Memory Architecture for Future Event Prediction](https://arxiv.org/abs/2608.20920) | Findings of EMNLP 2026 |
| [EnvHarness: Awakening Static Worlds for Agent Learning](https://arxiv.org/abs/2608.19880) | arXiv preprint |
| [HyperSkill: Self-Evolving LLM Agents via Hypergraph-Structured Skill Memory](https://arxiv.org/abs/2608.16114) | arXiv preprint |
| [Evo-Harness: Context-to-Harness Skill Compilation for Self-Evolving Agents](https://arxiv.org/abs/2608.15071) | arXiv preprint |
| [DIVE: Unlocking Self-Improvement in Frozen Language Models Through Diversity-Driven Skill Evolution](https://arxiv.org/abs/2608.12486) | arXiv preprint |
| [SkillHEX: Improving Agent Skills via Hypothesis-Driven Autonomous Exploration and Exploitation](https://arxiv.org/abs/2608.05628) | arXiv preprint |
| [DarwinX: Evolving Agent Harnesses Through Natural Selection](https://arxiv.org/abs/2608.07545) | arXiv preprint |
| [SKILL-KD: Contrastive Skill Distillation for LLM Agents](https://arxiv.org/abs/2607.28048) | arXiv preprint |
| [SAGEAgent: A Self-Evolving Agent for Cost-Aware Modality Acquisition in Multimodal Survival Prediction](https://arxiv.org/abs/2607.09521) | arXiv preprint |
| [ISM: Self-Improving Strategy Memory for Continual Mathematical Reasoning](https://arxiv.org/abs/2606.31191) | ICML 2026 AI for Math Workshop |
| [When Rules Learn: A Self-Evolving Agent for Legal Case Retrieval](https://arxiv.org/abs/2606.17220) | ACL 2026 |
| [OpenSkill: Open-World Self-Evolution for LLM Agents](https://arxiv.org/abs/2606.06741) | arXiv preprint |
| [SkillRevise: Improving LLM-Authored Agent Skills via Trace-Conditioned Skill Revision](https://arxiv.org/abs/2606.01139) | Findings of EMNLP 2026 |
| [SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems](https://arxiv.org/abs/2606.01314) | arXiv preprint |
| [ExpGraph: Model-Agnostic Experience Learning with Graph-Structured Memory for LLM Agents](https://arxiv.org/abs/2605.30712) | arXiv preprint |
| [PANDO: Efficient Multimodal AI Agents via Online Skill Distillation](https://arxiv.org/abs/2605.24785) | arXiv preprint |
| [Continual Harness: Online Adaptation for Self-Improving Foundation Agents](https://arxiv.org/abs/2605.09998) | arXiv preprint |
| [Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses](https://arxiv.org/abs/2604.25850) | arXiv preprint |
| [Mem²Evolve: Towards Self-Evolving Agents via Co-Evolutionary Capability Expansion and Experience Distillation](https://arxiv.org/abs/2604.10923) | ACL 2026 |
| [Meta Context Engineering via Agentic Skill Evolution](https://arxiv.org/abs/2601.21557) | ICML 2026 |
| [Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models](https://arxiv.org/abs/2510.04618) | ICLR 2026 |
| [Memp: Exploring Agent Procedural Memory](https://arxiv.org/abs/2508.06433) | Findings of ACL 2026 |
| [Dynamic Cheatsheet: Test-Time Learning with Adaptive Memory](https://arxiv.org/abs/2504.07952) | EACL 2026 |
| [Agent Workflow Memory](https://arxiv.org/abs/2409.07429) | ICML 2025 |
| [Cradle: Empowering Foundation Agents Towards General Computer Control](https://arxiv.org/abs/2403.03186) | ICML 2025 |

### Other artifacts

Other artifacts evolve, such as data strategies, experiment configurations, or task solutions.

| Paper or project | Publication |
| :--- | :--- |
| [EnvOpt: Automated Optimization for Agent Environments](https://arxiv.org/abs/2611.07372) | arXiv preprint |
| [Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement](https://arxiv.org/abs/2609.01481) | arXiv preprint |
| [EnvHarness: Awakening Static Worlds for Agent Learning](https://arxiv.org/abs/2608.19880) | arXiv preprint |
| [AutoSR: Automatic Symbolic Regression by Searching Research States](https://arxiv.org/abs/2608.16876) | arXiv preprint |
| [AgonAlpha: Autonomous Alpha Discovery via Prompt Economy and Scalable Agentic Search](https://arxiv.org/abs/2608.11250) | arXiv preprint |

## Benchmarks

[Compare benchmark dimensions on the website →](https://prism-shadow.github.io/awesome-rsi/benchmarks/)

Grouped by RSI mode, newest first. Benchmarks that support multiple protocols appear in each relevant group. Artifact labels describe what evolves in the evaluated workflow.

<a href="assets/readme/benchmark-map.svg">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/benchmark-map-dark.svg">
    <img src="assets/readme/benchmark-map.svg" alt="Left-to-right benchmark tree: RSI mode branches into Online, Offline, and Offline to Online, with representative benchmarks for each protocol. Open the full-size map for a closer look." width="100%">
  </picture>
</a>

[Online](#online) · [Offline](#offline) · [Offline → Online](#offline-to-online)

### Online

Experience accumulates during the task stream or repeated interaction, and later work can use it.

| Benchmark paper | Year | RSI artifact |
| :--- | :--- | :--- |
| [RSIBench-Infra: Can Agents Optimize Their Own Training and Inference Infrastructure at Production Scale?](https://arxiv.org/abs/2611.24395) | 2026 | Harness code · Other artifacts |
| [RSIGym: A Flexible Environment for Recursive Self-Improvement](https://arxiv.org/abs/2610.10310) | 2026 | Model parameters · Harness code · Context · Other artifacts |
| [Agent Plasticity: Measuring Self-Improvement Through Experience](https://arxiv.org/abs/2610.08902) | 2026 | Harness code · Context · Memory · Skill |
| [Aspire: Can Models Self-Evolve from Vague Goals?](https://arxiv.org/abs/2608.31111) | 2026 | Model parameters · Harness code · Context · Memory |
| [FinEvo-Bench: A Longitudinal Benchmark for Self-Evolving Agents in Professional Financial Workflows](https://arxiv.org/abs/2608.06144) | 2026 | Memory · Skill |
| [ContinualSkillBench: Can LLM Agents Truly Evolve Their Capabilities?](https://arxiv.org/abs/2608.03874) | 2026 | Context · Skill |
| [PAST-Bench: Benchmarking the Foundations of Recursive Self-Improvement in Personal Agents](https://arxiv.org/abs/2608.04003) | 2026 | Memory · Skill |
| [PATH-Bench: Path-Dependent Evaluation of Lifelong Agents](https://arxiv.org/abs/2608.01149) | 2026 | Context · Memory · Skill |
| [AgentStream: How Well Do Self-Evolving LLM Agents Perform Under Streaming Tasks?](https://arxiv.org/abs/2608.00155) | 2026 | Context · Memory · Skill |
| [RSIBench-Data: Benchmarking Data-Centric Research for Recursive Self-Improvement](https://arxiv.org/abs/2607.25886) | 2026 | Context · Other artifacts |
| [EdgeBench: Unveiling Scaling Laws of Learning from Real-World Environments](https://arxiv.org/abs/2607.05155) | 2026 | Context · Other artifacts |
| [Continual Learning Bench: Evaluating Frontier AI Systems in Real-World Stateful Environments](https://arxiv.org/abs/2606.05661) | 2026 | Context · Memory · Other artifacts |
| [AutoLab: Can Frontier Models Solve Long-Horizon Auto Research and Engineering Tasks?](https://arxiv.org/abs/2606.05080) | 2026 | Context · Other artifacts |
| [Can Generalist Agents Automate Data Curation?](https://arxiv.org/abs/2606.04261) | 2026 | Context · Other artifacts |
| [EvoMemBench: Benchmarking Agent Memory from a Self-Evolving Perspective](https://arxiv.org/abs/2605.18421) | 2026 | Context · Memory |
| [MLS-Bench: A Holistic and Rigorous Assessment of AI Systems on Building Better AI](https://arxiv.org/abs/2605.08678) | 2026 | Context · Other artifacts |
| [SkillLearnBench: Benchmarking Continual Learning Methods for Agent Skill Generation on Real-World Tasks](https://arxiv.org/abs/2604.20087) | 2026 | Skill |
| [SkillFlow: Benchmarking Lifelong Skill Discovery and Evolution for Autonomous Agents](https://arxiv.org/abs/2604.17308) | 2026 | Context · Skill |
| [Agent² RL-Bench: Can LLM Agents Engineer Agentic RL Post-Training?](https://arxiv.org/abs/2604.10547) | 2026 | Context · Other artifacts |
| [PostTrainBench: Can LLM Agents Automate LLM Post-Training?](https://arxiv.org/abs/2603.08640) | 2026 | Context · Other artifacts |
| [Evo-Memory: Benchmarking LLM Agent Test-time Learning with Self-Evolving Memory](https://arxiv.org/abs/2511.20857) | 2025 | Context · Memory |
| [Building Self-Evolving Agents via Experience-Driven Lifelong Learning: A Framework and Benchmark](https://arxiv.org/abs/2508.19005) | 2025 | Context · Memory · Skill |
| [LifelongAgentBench: Evaluating LLM Agents as Lifelong Learners](https://arxiv.org/abs/2505.11942) | 2025 | Context · Memory |

### Offline

Evolution precedes a separate held-out evaluation.

| Benchmark paper | Year | RSI artifact |
| :--- | :--- | :--- |
| [Agent Plasticity: Measuring Self-Improvement Through Experience](https://arxiv.org/abs/2610.08902) | 2026 | Harness code · Context · Memory · Skill |
| [HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?](https://arxiv.org/abs/2609.01437) | 2026 | Harness code · Context |
| [Aspire: Can Models Self-Evolve from Vague Goals?](https://arxiv.org/abs/2608.31111) | 2026 | Model parameters · Harness code · Context · Memory |
| [S3Gym: Can LLMs Turn Self-Testing and Self-Judging into Self-Improvement?](https://arxiv.org/abs/2608.31100) | 2026 | Model parameters · Context · Memory |
| [Evo-Bench: Can Language Models Improve Agent Harness?](https://arxiv.org/abs/2608.09096) | 2026 | Harness code · Context |
| [HarnessOpt-Bench: Evaluating LLMs at Harness Optimization](https://arxiv.org/abs/2608.06301) | 2026 | Harness code · Context |
| [GDPevo: Evaluating Agent Self-Evolution on Real Business Tasks](https://arxiv.org/abs/2608.03764) | 2026 | Skill |
| [EvoAgentBench: Benchmarking Agent Self-Evolution via Ability Transfer](https://arxiv.org/abs/2607.05202) | 2026 | Skill |
| [SEAGym: An Evaluation Environment for Self-Evolving LLM Agents](https://arxiv.org/abs/2606.17546) | 2026 | Harness code · Context · Memory · Skill |
| [The Meta-Agent Challenge: Are Current Agents Capable of Autonomous Agent Development?](https://arxiv.org/abs/2606.04455) | 2026 | Harness code · Context |
| [SkillFlow: Benchmarking Lifelong Skill Discovery and Evolution for Autonomous Agents](https://arxiv.org/abs/2604.17308) | 2026 | Context · Skill |
| [VeRO: A Harness for Agents to Optimize Agents](https://arxiv.org/abs/2602.22480) | 2026 | Harness code · Context |
| [MemoryBench: A Benchmark for Memory and Continual Learning in LLM Systems](https://arxiv.org/abs/2510.17281) | 2025 | Memory |
| [Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions](https://arxiv.org/abs/2507.05257) | 2025 | Context · Memory |

### Offline to online

An artifact is built offline and continues to evolve during online use.

| Benchmark paper | Year | RSI artifact |
| :--- | :--- | :--- |
| [SkillFlow: Benchmarking Lifelong Skill Discovery and Evolution for Autonomous Agents](https://arxiv.org/abs/2604.17308) | 2026 | Context · Skill |

<!-- END GENERATED CATALOG -->

## Use the explorer

1. **Choose a collection:** Benchmark papers or Methods & Systems.
2. **Narrow the question:** select multiple tags within a row, then combine dimensions across rows. For example, look for methods that update **Skill**, run **Online**, and use **Environment** feedback.
3. **Read and compare:** search titles, sort by recency or citations, and expand abstracts and taxonomy profiles.
4. **Follow the connections:** open Citation graph, choose methods or benchmarks, and search for a paper. Drag and zoom to explore its neighborhood.

The site supports **English and Chinese**, with the language switch in the upper-right corner.

## Citation

If you find this collection useful, please cite our survey:

```bibtex
@misc{zhou2026existingmethodsnewresearch,
  title         = {From Existing Methods to New Research Ideas: Two Perspectives on Recursive Self-Improvement},
  author        = {Leijun Zhou and Yanke Yu and Zhihao Liu and Qu Xiang and Tiancheng Hu and Yiru Dong and Yihan Wu and Yangxi Xiang and Xuejun Wu and Xi Chen and Buyue Qian and Yaowei Zheng and Junhao Hu},
  year          = {2026},
  eprint        = {2610.14625},
  archivePrefix = {arXiv},
  primaryClass  = {cs.AI},
  url           = {https://arxiv.org/abs/2610.14625},
}
```

## WeChat Group

Scan the QR code to join the Awesome RSI discussion group.

<p align="center">
  <a href="https://github.com/Prism-Shadow/penguin-harness-community/blob/main/assets/wechat/rsi.jpg">
    <img src="https://raw.githubusercontent.com/Prism-Shadow/penguin-harness-community/main/assets/wechat/rsi.jpg" alt="Awesome RSI WeChat group QR code" width="420">
  </a>
</p>

[Back to top ↑](#)
