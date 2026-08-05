---
name: astro-image-performance
description: Use when adding, resizing or embedding images in an Astro site, building a photo gallery or lightbox, or when LCP, CLS, Lighthouse scores or page weight are a concern
---

# Astro image performance

## Overview

On an image-heavy portfolio, image handling **is** the performance strategy — everything
else is rounding error. Astro's build runs `sharp` at build time and emits AVIF, WebP and
a fallback at multiple widths. The output is plain files: no image server, no
per-transform billing, no runtime failure mode.

Core principle: **one master file in, many optimised files out, exactly one of them
eager.**

## Why the budget is not negotiable

Measured on the WordPress site this replaces (2026-08-05), one gallery page:

```
rendered image payload: 94,384,431 bytes  (~90 MB)
largest single image:   19 MB   (a PNG photograph)
images over 9 MB:       6
.webp references:       0
```

Photographs stored as PNG, at full camera resolution, served uncompressed. That is the
failure this skill exists to prevent. An agent that reaches for a raw `<img>`, or commits
an unresized master, reproduces it.

## Quick reference

| Situation | Use |
|---|---|
| Hero / LCP image | `<Image>` with `loading="eager"` `fetchpriority="high"` |
| Everything else | `<Image>` or `<Picture>`, `loading="lazy"` `decoding="async"` |
| Gallery thumbnails | `<Picture formats={['avif','webp']} fallbackFormat="jpg">` |
| Image from Markdown frontmatter | `image()` in the Zod schema → pass the resolved object |
| Purely decorative image | still needs `alt=""` explicitly, never a missing attribute |
| Remote image | must declare dimensions; prefer downloading it into `src/assets/` |

Never a raw `<img>`. It skips optimisation and ships the master.

## Preparing masters before they enter the repo

1. **Resize to 2560 px on the long edge.** Do not enlarge smaller images.
2. **JPEG, quality 82.** Photographs are never PNG — PNG is for flat graphics and logos.
   A 2 MB PNG photo becomes a 300 KB JPEG with no visible difference.
3. **Strip metadata, especially GPS.** Portfolio photos are taken inside customers'
   homes. Their coordinates must not enter a git repository.
4. **Name in plain ASCII**, lowercase, hyphenated, descriptive. Not `IMG_4471.jpg`, not
   `Generated-Image-October-16.png`, no spaces, no diacritics.

Target: 300–600 KB per master. Anything above 1 MB is a bug — investigate before
committing rather than letting the build absorb it.

Astro generates every smaller size at build time, so 2560 px is the master, not what
visitors download.

## The one-eager-image rule

```astro
---
import { Image } from 'astro:assets';
import hero from '../assets/projects/dab-krakow/cover.jpg';
---
<Image src={hero} alt="Schody dębowe z balustradą ze stali nierdzewnej"
       loading="eager" fetchpriority="high" widths={[640, 1024, 1600]}
       sizes="(max-width: 1024px) 100vw, 1024px" />
```

Every other image on the page is lazy. Mark several as high priority and they compete
for bandwidth — all of them arrive slower and LCP gets worse, not better. This single
rule is most of the difference between clearing and missing the 2000 ms threshold.

Also preload the LCP image in `<head>`, and let Astro infer width/height from local
files — that inference is what keeps CLS at zero.

## Galleries and lightboxes

Use CSS grid, or `column-count` for a masonry look, with native lazy loading.

**Do not install a gallery or lightbox library.** A lightbox is roughly 60 lines of
vanilla JavaScript around the native `<dialog>` element. A React gallery component costs
more in shipped JavaScript than it returns in features, and on a site that otherwise
ships none it is the change that breaks the INP lead. If a component genuinely must be a
framework island, mount it `client:visible` so it loads only when the gallery scrolls
into view.

For staircases specifically: detail shots convert better than wide room shots — the edge
of a tread, a handrail termination, a joint, the grain of the finish. Before/after pairs
are cheap to add to a content schema and are worth the field.

## AVIF and build time

AVIF is 20–30% smaller than WebP and is the correct default, but it is slow to encode.
Three hundred photos × four widths × AVIF makes CI noticeably slower.

- Cache `node_modules/.astro` between CI runs. Astro caches processed assets there, so
  unchanged photos are not re-encoded. This is the single biggest build-time win and it
  is four lines of YAML. Without it a two-minute build becomes fifteen.
- Tune encoder effort down if builds still crawl — the last few percent of AVIF
  compression costs most of the time.
- If that is not enough, restrict AVIF to above-the-fold images and ship WebP for the
  long tail.

## Do not add an image CDN

At portfolio scale a build-time pipeline is strictly better: no per-transform cost, no
vendor, no runtime failure mode. Cloudflare Images bills per unique variant — five widths
× two formats is ten variants per photo, so a free tier disappears faster than it looks.
Raise it as an option only if the repo passes ~500 photos.

Related: "sharp does not work on Cloudflare" is true only for on-demand rendering. On a
prerendered site sharp runs in CI on Node and the host serves the resulting files.

## Common mistakes

| Mistake | Consequence |
|---|---|
| Raw `<img>` | Master file shipped unoptimised |
| Committing a 4000 px camera file | Slow builds, bloated repo, no benefit |
| PNG for a photograph | 5–10× the bytes for zero visible gain |
| Two or more eager images | LCP regresses; they compete for bandwidth |
| Missing alt, or `alt="zdjęcie"` | Fails accessibility audit and the content schema |
| Installing a lightbox library | Ships a framework to a site that had none |
| No `node_modules/.astro` cache in CI | Every build re-encodes every photo |

## Red flags — stop

- "I'll optimise the images later" — later is when there are 300 of them
- "It's only one raw `<img>`, it's a special case" — it is the hero, i.e. the LCP element
- "The library handles lazy loading for us" — so does the platform, for free
- "The photo is already small enough" — measure it, don't estimate it

## Verify

```bash
npx astro check && npm run build
```

Then check `dist/` for the emitted `.avif`/`.webp` variants, and confirm no single file
in `src/assets/` exceeds 1 MB. Lighthouse asserts LCP ≤ 2000 ms and performance ≥ 95 in
CI — a change that slows the site fails the build rather than shipping quietly.
