# EasyStep — agent instructions

All project conventions live in [CLAUDE.md](./CLAUDE.md). Read that file.

It is the single source of truth for this repo: stack, hard rules and their costs,
performance budgets, the ask-before list, the definition of done, business facts, and
the old→new URL map. This file exists only so agents that look for `AGENTS.md` find
their way there — do not duplicate content here, it will drift.

Detailed procedures live in `.claude/skills/`:

| Skill | Load it when |
|---|---|
| `astro-image-performance` | touching images, building a gallery, chasing LCP |
| `adding-a-project-entry` | adding a realisation or its photos |
| `polish-local-business-seo` | metadata, JSON-LD, contact page, legal copy |
| `wordpress-to-astro-migration` | redirect map or DNS cutover (gated — read the gate) |
