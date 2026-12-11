# Design RFCs (RFC)

Design specifications and taxonomy/data contracts for Awesome RSI, managed with [ArtificialSpectrum (`artspec`)](https://github.com/Prism-Shadow/artspec) and rendered at `/rfcs/`.

## Authoring with Agent Skills

**Always use the bundled [`artspec-rfcs`](../.agents/skills/artspec-rfcs/SKILL.md) skill** (`.agents/skills/artspec-rfcs/SKILL.md`, symlinked at `.claude/skills/artspec-rfcs/`) when drafting, revising, or reviewing RFCs.

```sh
npx --prefix site artspec check-rfcs --base origin/main
```

## Conventions

1. Name pairs `RFC-NNNN-<slug>.md` and `RFC-NNNN-<slug>.zh.md`, starting from [TEMPLATE.md](TEMPLATE.md).
2. Keep the header timeless (`Feature Name`, `Start Date`); never write PR links or `Rev` lines by hand.
3. Record invariant concepts and contracts — not rollout plans, full interface dumps, or GitHub code permalinks (`/blob/`, `/tree/`, `/commit/`).
4. Include optional `## Invariants` / `## 不变量` immediately before `## Changes` / `## 变更记录` when permanent properties apply.
5. Close every RFC with SemVer `## Changes` / `## 变更记录` starting at `### v1.0.0`, adding **at most one** new SemVer entry per RFC per PR (update it in place during review).
6. Include a checked `- [x] I have written/updated this RFC in accordance with artspec-rfcs.` box in the PR description.
7. Remember implementation does not have to wait for an open RFC PR to merge — pause before merging to ensure the design is ready to stabilize.
