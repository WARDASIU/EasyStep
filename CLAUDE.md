# EasyStep — project conventions

Website for a Polish carpentry business: staircases, balustrades and epoxy-resin tables.
The workshop is in **Zawoja** (woj. małopolskie); work is installed across Małopolska
and Śląsk. Image-heavy portfolio, no logged-in users, no cart, no per-visitor content.
Every visitor gets identical bytes, so every page is prerendered.

Both documents in `docs/` and the v0 design draft assumed Kraków. That is **wrong** —
the live site says *"Nasza firma stolarska z Zawoi"*. Never reintroduce Kraków as the
business location; NAP inconsistency measurably damages local ranking.

This repo is also the intended base for a reusable client-website template. Keep
anything genuinely generic free of EasyStep specifics.

## Phase: LIVE — this repo serves easystep.pl (cut over 2026-08-11)

The WordPress site is gone. **`main` is production**: pushing to it rebuilds and deploys
to `easystep.pl` and `www.easystep.pl` within a couple of minutes, with no further
approval step. Treat every push as a release.

- Both hostnames are Worker custom domains on the `easystep` Worker and serve the same
  build; `<link rel="canonical">` points at the apex, so the apex is the indexed URL.
- The contact form is a **separate** Worker, `easystep-form`, in `worker/`. It does not
  deploy from git — it needs `npx wrangler deploy` run from that directory. Changing
  `worker/src/index.js` and only pushing changes nothing.
- Its secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET`) live in Cloudflare, set via
  `wrangler secret put` or the dashboard, and cannot be read back. Never in the repo.
- The `*.workers.dev` URLs still work and are the place to check a change before it
  reaches customers.

**Business email still runs on cyberfolks and is one DNS mistake away from breaking.**
`easystep.pl MX` → `mail.easystep.pl` → `195.78.67.56`. The `mail`, `pop`, `smtp` and
`autoconfig` records must stay **grey-clouded (DNS only)** — Cloudflare's proxy forwards
HTTP and silently drops IMAP/POP/SMTP, which took the mail client offline once already
during this migration. Do not cancel the cyberfolks plan; it is the mailbox.

SPF is `v=spf1 mx include:_spf.cyberfolks.pl -all`. The `a` mechanism was deliberately
removed at cutover: it would now authorise Cloudflare's shared anycast IPs, used by
millions of other sites, to send mail as this domain. Do not put it back.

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
- **At most ONE `fetchpriority="high"` image per page** — the LCP candidate, which also
  gets `loading="eager"`. Everything else is `loading="lazy"`. Multiple high-priority
  images compete for bandwidth and all of them arrive slower. Pages whose LCP is text
  (404, kontakt, o-nas) correctly have none.
  One deliberate `loading="eager"` exception exists, and it carries no `fetchpriority`,
  so it never competes with the page's one high-priority image: the site logo in
  `SiteNav` — ~2 KB; lazy-loading it makes it pop in on every navigation. Do not "fix"
  it back to lazy.
  `Hero`'s crossfade is the opposite case, and it is a real mobile bug we shipped once —
  don't repeat it. Only slide 1 is `eager`; slides 2–5 are `lazy` even though they sit in
  the same on-screen box from first paint (only their opacity changes). Marking all five
  eager forces the browser to fetch and decode five full-bleed photos at once on page
  load, which visibly janked/hung the page on mobile. Slides 2–5 aren't seen for several
  seconds each — there is no cost to letting the browser fetch them at its own pace.
- **Every image needs real Polish alt text.** The content schema enforces ≥15 chars.
  Required under the European Accessibility Act, not just good manners.
- **Strip EXIF before committing any photo.** These are customers' homes; GPS
  coordinates must never enter the repo.
- **Site language is Polish; code language is English.** Everything a visitor reads is
  Polish — `lang="pl"`, UI strings, content, alt text. Everything a developer reads is
  English: identifiers, props, types, CSS class names, `data-*` attributes, comments,
  commit messages and thrown error messages. No `const atuty`, no `data-zdjecie`.
  URL slugs and in-page anchors are the exception — they are addresses a visitor can
  see and share, so they stay Polish and ASCII (`/realizacje/schody-drewniane/`,
  `#balustrady-i-stoly`).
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
- Location: pracownia w **Zawoi**, woj. małopolskie. Service area: Małopolska i Śląsk.
- Tagline: *Tworzymy marzenia z drewna*
- Existing external profiles: **Fixly** and **Oferteo** (the live site links to both).
- Categories: `schody-drewniane`, `schody-na-beton`, `schody-z-konstrukcja`,
  `balustrady`, `stoly-zywiczne`. The runbook's schema omits resin tables — it is wrong;
  they are a real product line with their own live gallery.
- **NIP and REGON are not yet known.** Polish law requires them in the footer, and they
  belong in the JSON-LD. Ask Paweł before building the footer or contact page rather
  than inventing or omitting them.
- NAP (name, address, phone) must be byte-identical across the visible page, the
  JSON-LD, and the Google Business Profile. "ul. Przykładowa 1" ≠ "Przykładowa 1".

## Site structure

Multi-page, not a one-pager: each product category needs its own URL, `<title>` and H1
to rank for its own search intent, and the redirect map below needs real targets to
point at.

```
/                                  strona główna
/realizacje/                       hub — kategorie w dwóch grupach
/realizacje/<category>/            5 kategorii, z src/data/categories.ts
/realizacje/<category>/<project>/  1 strona na realizację, z src/data/projects.ts
/o-nas/
/kontakt/                          formularz + JSON-LD HomeAndConstructionBusiness
/404
```

Categories are split into two **groups** (`stairs`, `interiors`) declared in
`categories.ts`. Staircases dominate the portfolio, so a flat list of five buries the
resin tables. The groups are **presentation only and get no URL** — "realizacje schody"
is not a query anyone types, so an extra path segment would add a click and push the
category pages (which do carry search intent) further from the hub. The hub renders one
section per group with a jump nav; category pages cross-link siblings first.

Projects are discovered from the filesystem: each folder under
`src/assets/projects/<category-slug>-<project-slug>/` is one realisation, `cover.jpg` is
its hero, and every folder needs an entry in `PROJECT_DETAILS` or the build fails.

There is deliberately **no separate `/oferta/`**. A service page and a gallery page per
category would compete for the same phrase; each category page does both jobs instead —
explanatory text for Google, photographs for the visitor.

## Old URLs → new

Every current URL contains `/index.php/`. Measured live, 2026-08-05. Implemented in
`public/_redirects`, live and verified on easystep.pl since the 2026-08-11 cutover. These
carry the old site's search history; deleting a rule drops whatever ranking that URL had.

| Old | New |
|---|---|
| `/index.php/galeria/`, `/index.php/galeria-ogolna/` | `/realizacje/` |
| `/index.php/galeria-schodow-na-beton/` | `/realizacje/schody-na-beton/` |
| `/index.php/galeria-schodow-z-konstrukcja/` | `/realizacje/schody-z-konstrukcja/` |
| `/index.php/galeria-stolow/` | `/realizacje/stoly-zywiczne/` |
| `/index.php/kontakt/` | `/kontakt/` |
| `/index.php/o-firmie/` | `/o-nas/` |
| `/dd/`, `/index.php/elementskit-content/...megamenu-menuitem333/` | 404 — Elementor junk, currently indexed. Cloudflare `_redirects` cannot emit 410; a Worker route would be needed for that |

## Skills

Load these rather than re-deriving their contents:

- `astro-image-performance` — image pipeline, formats, galleries, Core Web Vitals
- `adding-a-project-entry` — adding a realisation end to end
- `polish-local-business-seo` — metadata, JSON-LD, RODO/NIP, accessibility
- `wordpress-to-astro-migration` — redirect map and cutover (executed 2026-08-11;
  reference only, but its DNS warnings still apply — email lives in this zone)

## Development

Start the dev server in background mode:

```
astro dev --background
```

Manage it with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Astro documentation: <https://docs.astro.build> — consult the routing, components,
content-collections and styling guides before working on those areas.
