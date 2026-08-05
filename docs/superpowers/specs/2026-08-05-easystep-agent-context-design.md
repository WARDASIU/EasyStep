# EasyStep — agent context design

**Date:** 2026-08-05
**Status:** approved, implemented
**Supersedes:** the 27-line `CLAUDE.md` proposed in Build Runbook §3.5

## Problem

The runbook's proposed `CLAUDE.md` describes a stack but does not encode decisions. Every
line is a fact; none is a procedure, a cost, or a check. Specific gaps found in review:

- No image weight budget — the single biggest failure mode of the current site
- No verification commands, so an agent has no definition of "done"
- No forbidden actions, so an agent may add a Maps iframe or Google Fonts and silently
  re-impose a cookie banner the architecture was designed to avoid
- No Polish-language rules (ASCII slugs, diacritic font subsets, Polish alt text)
- No SEO/JSON-LD/NAP rules, though all of that is inherited the day WordPress is dropped
- No redirect map, though every current URL contains `/index.php/`
- No EXIF/GPS rule, though the photos are of customers' homes
- Rules stated without their cost ("never `client:load`") invite override

Two factual defects: the two source documents disagree on where photos live
(review §06 `assets/photos/` vs runbook §5.3 `src/assets/projects/<slug>/`), and the
React-island rule nudges toward React for a lightbox that review §09 says should be
~60 lines of vanilla around `<dialog>`.

## Measured baseline (2026-08-05, live site)

| Measurement | Value |
|---|---|
| Rendered image payload, `/index.php/galeria-stolow/` | **94,384,431 bytes (~90 MB)** |
| Largest single image | `MOZLIWOSC-OBROCENIA-44x108-1.png`, 19 MB |
| Images 9–11 MB | 5 more |
| Format | PNG photographs; **zero** `.webp` references site-wide |
| `tel:` links site-wide | **0** — phone is plain text on every page |
| HTML `Cache-Control` | `no-cache, no-store, must-revalidate, max-age=0, private` |
| Third parties | Google Fonts + embedded Google Map (both force a cookie banner) |
| NIP / REGON displayed | none found |
| Stack | WordPress on LiteSpeed, Elementor + ElementsKit, All in One SEO 4.9.10 |

This baseline is the empirical justification for the image budget. It is quoted inside
the `astro-image-performance` skill so the rule arrives with its evidence.

## Decision

Layered context, generic skills:

**`CLAUDE.md`** (always in context, ~130 lines) carries what must apply on every turn —
identity, phase gate, stack with verified versions, hard rules *with their costs*,
numeric budgets, ask-before list, verification commands, repo layout, business facts,
and the redirect map. All EasyStep-specific facts live here, because this file is
per-project anyway.

**Four skills** in `.claude/skills/` carry the long procedures and load on demand. They
are written for "a Polish small-business Astro site" with no EasyStep hardcoding, so
they transfer to client project #2 unchanged (review §16's reuse goal, without
premature abstraction):

| Skill | Kind | Loads when |
|---|---|---|
| `astro-image-performance` | technique | any image work, gallery building, LCP/CWV problems |
| `adding-a-project-entry` | technique | adding a realisation, new photos, content schema work |
| `polish-local-business-seo` | reference | metadata, JSON-LD, contact page, RODO/NIP/legal copy |
| `wordpress-to-astro-migration` | technique | redirect maps, DNS cutover, go-live |

**Deliberately not a skill: CI gates.** Runbook Part 10 already walks that once,
linearly, and it is set-up-once-then-forget. The always-on half — the commands that
define "done" — lives in `CLAUDE.md` instead.

## Resolved contradictions

- Photos live at `src/assets/projects/<slug>/` (runbook §5.3). Review §06's
  `assets/photos/` is rejected: the runbook's relative paths from Markdown depend on it.
- Stack is **Astro 7.1.6**, not the Astro 6 both documents assume. Skills instruct
  agents to verify APIs against current docs rather than recall.
- The content schema enum in runbook §5.2 omits resin tables, which are a real product
  line with a live gallery page. Category list corrected to five.

## Phase gate

The project is in **demo phase**. The live WordPress site, its DNS, and its email are
untouched. `wordpress-to-astro-migration` opens with an explicit do-not-execute gate;
`CLAUDE.md` lists DNS and registrar changes under ask-before.

`site: 'https://easystep.pl'` is set now despite the domain not moving, because `site`
only feeds absolute-URL generation (sitemap, canonical, `Astro.site`) and has no effect
on deployment. Setting it correctly means the canonical tag points at the real domain,
so a crawler that finds the `*.workers.dev` demo dedupes to production rather than
indexing a duplicate.

## Testing note

The writing-skills Iron Law calls for subagent baseline scenarios before authoring.
That was not run here: the harness forbids spawning agents unless the user asks, and
these are reference/technique skills rather than discipline skills, for which the
skill's own checklist marks wording micro-tests N/A. The image rule has a real observed
baseline instead — the 90 MB gallery above is precisely the failure the skill prevents.
Subagent verification remains available as a follow-up.
