# EasyStep — project conventions

Website for a Polish carpentry business in the Kraków area: staircases, balustrades and
epoxy-resin tables. Image-heavy portfolio, no logged-in users, no cart, no
per-visitor content. Every visitor gets identical bytes, so every page is prerendered.

This repo is also the intended base for a reusable client-website template. Keep
anything genuinely generic free of EasyStep specifics.

## Phase: DEMO — production is untouched

`easystep.pl` currently serves the **old WordPress site** and its **business email**.
Nothing in this repo may affect either until the site is finished and the cutover is
deliberately scheduled.

- The demo lives at the `*.workers.dev` URL. That is the only place this code is served.
- `site: 'https://easystep.pl'` in `astro.config.mjs` is correct and intentional — it
  only feeds sitemap/canonical URL generation, not deployment.
- Do not change DNS, registrar, MX, or anything at cyberfolks. See
  `wordpress-to-astro-migration` when the cutover is actually scheduled.

## Stack (verified, not assumed)

Astro **7.1.6** · TypeScript strict · Tailwind CSS **v4** (`@tailwindcss/vite`, no
config file) · `@astrojs/sitemap` 3.7 · Node ≥ 22.12 · static output, no adapter, no SSR.

The `docs/` architecture review and build runbook were written against **Astro 6**.
Where they disagree with the installed version, the installed version wins. Verify Astro
APIs against <https://docs.astro.build> rather than recalling them — content collection
and image APIs have changed across recent majors.

## Hard rules, and what each one costs to break

- **Ship zero JavaScript unless a feature genuinely needs it.** Prefer plain HTML/CSS.
  A lightbox is ~60 lines of vanilla around `<dialog>`, not a React gallery library.
- **If something must be interactive, use `client:visible` or `client:idle` — never
  `client:load`.** 43% of sites fail the 200 ms INP threshold; we currently ship no JS
  and that lead is the cheapest one we have.
- **All images go through `astro:assets` (`<Image>` / `<Picture>`). Never a raw `<img>`.**
  A raw tag skips optimisation entirely and ships the master file.
- **Exactly ONE eager image per page** — the hero, with `loading="eager"` and
  `fetchpriority="high"`. Everything else is lazy. Multiple high-priority images compete
  for bandwidth and all of them arrive slower.
- **Every image needs real Polish alt text.** The content schema enforces ≥15 chars.
  Required under the European Accessibility Act, not just good manners.
- **Strip EXIF before committing any photo.** These are customers' homes; GPS
  coordinates must never enter the repo.
- **Site language is Polish** — `lang="pl"`, UI text, content, alt text, commit-message
  scope names in English is fine, but nothing user-facing is English.
- **File and route slugs are ASCII, lowercase, hyphenated.** No Polish diacritics in
  filenames or URLs. Diacritics belong in content, never in paths.

## Budgets — numbers, checkable

| Thing | Limit |
|---|---|
| Photo master in `src/assets/` | ≤ 2560 px long edge, ≤ 600 KB, JPEG q82 |
| LCP | ≤ 2000 ms (Google's March 2026 threshold) |
| CLS | ≤ 0.1 |
| Lighthouse performance / accessibility | ≥ 95 |
| Lighthouse SEO | 100 |
| Eager images per page | exactly 1 |

For context on why these are non-negotiable, the site being replaced serves **90 MB of
images on one gallery page**, with a single 19 MB PNG. See `astro-image-performance`.

## Ask before doing any of these

- Adding an npm dependency. Fewer deps = less maintenance. Justify it first.
- Adding **Google Fonts, an embedded Google Map, a YouTube embed**, or anything else
  that sets third-party cookies. Cookieless analytics is why this site needs no consent
  banner; one embed re-imposes it. Use self-hosted fonts and a static map image that
  links out.
- Anything touching DNS, MX, the registrar, or the live WordPress site.
- Deleting or overwriting photos in `src/assets/`.
- Switching hosting, framework, or output mode.

## Definition of done — run these, report real output

```bash
npx astro check && npm run build
```

Neither may error. If either fails, say so and paste the output — do not describe work
as finished, working, or verified without having run them. Once tests exist,
`npx playwright test` joins this list.

## Layout

```
src/content/projects/<slug>.md      one file per realisation (Markdown + frontmatter)
src/content.config.ts               Zod schemas — content validated at build time
src/assets/projects/<slug>/         photos for that project (masters, committed)
src/components/                     reusable .astro components
src/layouts/                        page shells
src/pages/                          file-based routing
src/styles/global.css               Tailwind entry
public/                             favicon, robots.txt, og-default.jpg — served as-is
docs/                               architecture review + build runbook (reference)
```

Photos live in `src/assets/projects/<slug>/`, **not** `assets/photos/`. The architecture
review says otherwise; the runbook is correct because Markdown image paths are relative
to the Markdown file.

Full-resolution originals are archival and belong in off-site backup, never in the repo.

## Business facts

- **Phone: `+48 782 335 370`** — the conversion event for this business is a phone call.
  It must be a `tel:` link, visible without scrolling, on every page. The old site has it
  as plain text, which is the single most costly mistake on it.
- Email: `schody@easystep.pl`
- Tagline: *Tworzymy marzenia z drewna*
- Categories: `schody-drewniane`, `schody-na-beton`, `schody-z-konstrukcja`,
  `balustrady`, `stoly-zywiczne`. The runbook's schema omits resin tables — it is wrong;
  they are a real product line with their own live gallery.
- **NIP and REGON are not yet known.** Polish law requires them in the footer, and they
  belong in the JSON-LD. Ask Paweł before building the footer or contact page rather
  than inventing or omitting them.
- NAP (name, address, phone) must be byte-identical across the visible page, the
  JSON-LD, and the Google Business Profile. "ul. Przykładowa 1" ≠ "Przykładowa 1".

## Old URLs → new (for the eventual redirect map)

Every current URL contains `/index.php/`. Measured live, 2026-08-05:

| Old | New |
|---|---|
| `/index.php/galeria/`, `/index.php/galeria-ogolna/` | `/realizacje/` |
| `/index.php/galeria-schodow-na-beton/` | `/realizacje/schody-na-beton/` |
| `/index.php/galeria-schodow-z-konstrukcja/` | `/realizacje/schody-z-konstrukcja/` |
| `/index.php/galeria-stolow/` | `/realizacje/stoly-zywiczne/` |
| `/index.php/kontakt/` | `/kontakt/` |
| `/index.php/o-firmie/` | `/o-nas/` |
| `/dd/`, `/index.php/elementskit-content/...megamenu-menuitem333/` | 410 — Elementor junk, currently indexed |

## Skills

Load these rather than re-deriving their contents:

- `astro-image-performance` — image pipeline, formats, galleries, Core Web Vitals
- `adding-a-project-entry` — adding a realisation end to end
- `polish-local-business-seo` — metadata, JSON-LD, RODO/NIP, accessibility
- `wordpress-to-astro-migration` — redirect map and cutover (gated; demo phase)

## Development

Start the dev server in background mode:

```
astro dev --background
```

Manage it with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Astro documentation: <https://docs.astro.build> — consult the routing, components,
content-collections and styling guides before working on those areas.
