# Contributing to Awesome RSI

Thanks for contributing papers, taxonomy updates, site improvements, or design proposals to Awesome RSI!

## Agent Skills

This repository ships [ArtificialSpectrum (`artspec`)](https://github.com/Prism-Shadow/artspec) agent skills under [`.agents/skills/`](.agents/skills/) (symlinked at `.claude/skills/`):

- **[`artspec-rfcs`](.agents/skills/artspec-rfcs/SKILL.md)** — **use whenever drafting, revising, or checking design RFCs** under `rfcs/` (taxonomy contracts, schema invariants, site/citation-graph design).
- **[`artspec-changelog`](.agents/skills/artspec-changelog/SKILL.md)** — **use whenever authoring zero-conflict changelog entries** under `changelog/unreleased/`.

## Design RFCs

1. Read [`.agents/skills/artspec-rfcs/SKILL.md`](.agents/skills/artspec-rfcs/SKILL.md) and [`rfcs/README.md`](rfcs/README.md).
2. Add paired `rfcs/RFC-NNNN-<slug>.md` and `rfcs/RFC-NNNN-<slug>.zh.md` files (starting from [`rfcs/TEMPLATE.md`](rfcs/TEMPLATE.md)).
3. Keep headers immutable (`Feature Name`, `Start Date` only), focus on invariant design rather than plans or code links, add **at most one** new SemVer entry per RFC per PR under `## Changes` / `## 变更记录`, and check `- [x] I have written/updated this RFC in accordance with artspec-rfcs.` in the PR description.
4. Validate locally before requesting review:

```sh
npx --prefix site artspec check-rfcs --base origin/main
```

## Site Development & Tests

```sh
node --test scripts/*.test.mjs
cd site && npm ci && npm run build
```
