---
name: adding-a-project-entry
description: Use when adding a new portfolio project, realisation, case study or its photos to an Astro content collection, or when a content schema needs a new field or the build fails on frontmatter validation
---

# Adding a project entry

## Overview

A portfolio entry is a Markdown file plus a folder of photos, validated against a Zod
schema at build time. Adding one is: prepare photos → write the Markdown → run the
checker → commit. No CMS, no database, no admin panel.

Core principle: **the schema is a contract test for content.** A missing alt text or a
typo'd filename fails the build instead of shipping broken. Treat a schema error as a
caught bug, not an obstacle to route around.

## The schema is the specification

```ts
// src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().min(50).max(300),
      date: z.coerce.date(),
      location: z.string(),
      category: z.enum([
        'schody-drewniane', 'schody-na-beton', 'schody-z-konstrukcja',
        'balustrady', 'stoly-zywiczne',
      ]),
      material: z.string(),
      cover: image(),
      coverAlt: z.string().min(15),
      gallery: z.array(z.object({ src: image(), alt: z.string().min(15) })).default([]),
      featured: z.boolean().default(false),
    }),
});

export const collections = { projects };
```

`image()` means the file must actually exist — a typo in a filename fails the build.
`.min(15)` on alt text means "zdjęcie" will not pass.

Verify the current API against <https://docs.astro.build> before editing this file;
content-collection APIs have changed across recent Astro majors and recalled syntax is
frequently a version behind.

## Steps

1. **Pick the photos.** One hero plus three to six details. For staircases, detail shots
   — tread edge, handrail termination, a joint, the grain — convert better than wide room
   shots.

2. **Prepare the masters.** 2560 px long edge, JPEG q82, EXIF/GPS stripped, ASCII
   hyphenated filenames. Full procedure and the reasons: `astro-image-performance`.

3. **Create the folder**, named with the slug that will become the URL:
   ```
   src/assets/projects/dab-krakow/
       cover.jpg
       detal-stopnia.jpg
       balustrada.jpg
   ```
   Slugs are lowercase ASCII, hyphenated, no Polish diacritics — `dab-krakow`, never
   `dąb-kraków`. The filename becomes the web address.

4. **Write the Markdown** at `src/content/projects/<slug>.md`:

   ```markdown
   ---
   title: "Schody dębowe policzkowe — dom jednorodzinny"
   description: "Schody policzkowe z litego dębu z balustradą ze stali nierdzewnej.
     Stopnie olejowane na kolor naturalny, montaż na konstrukcji betonowej."
   date: 2025-09-15
   location: "Kraków"
   category: "schody-drewniane"
   material: "Dąb lity, olej naturalny"
   cover: "../../assets/projects/dab-krakow/cover.jpg"
   coverAlt: "Schody dębowe z balustradą ze stali nierdzewnej w jasnym salonie"
   gallery:
     - src: "../../assets/projects/dab-krakow/detal-stopnia.jpg"
       alt: "Zbliżenie na krawędź stopnia dębowego i połączenie z policzkiem"
   featured: false
   ---

   Realizacja obejmowała wykonanie i montaż schodów policzkowych z litego dębu.
   Wykończenie olejem naturalnym podkreśla rysunek słojów i pozostaje odnawialne.
   ```

   The `../../` climbs from `src/content/projects/` back to `src/`, then down into
   `assets/`. It looks awkward once and then stops mattering.

5. **Verify**, and read the output:
   ```bash
   npx astro check && npm run build
   ```

6. **Commit** the Markdown and the photos together. They are one change.

## Writing the copy

All content is Polish — title, description, body, alt text. Diacritics belong here (they
are banned only from filenames and slugs).

Descriptions are 50–300 characters and describe **material, technique, and what made the
job interesting**. This is the text Google reads and the text a customer uses to judge
whether the maker understands the craft. "Piękne schody" tells them nothing.

Alt text describes what is in the frame for someone who cannot see it — not a caption,
not keyword stuffing. "Zbliżenie na krawędź stopnia dębowego" is alt text; "schody
Kraków schody drewniane" is spam.

## Common mistakes

| Mistake | What happens |
|---|---|
| Polish diacritics in the filename or slug | Broken URLs, encoding bugs across hosts |
| Weakening the schema to make an error go away | The bug ships instead of being fixed |
| Alt text padded to 15 chars with keywords | Passes the schema, fails the purpose |
| `description` under 50 chars | Build fails — write a real one |
| Adding photos without the Markdown, or vice versa | Half-broken entry in the repo |
| Committing camera originals | Repo bloat; see `astro-image-performance` |
| Adding a sixth category ad hoc | Update the enum deliberately, it is the contract |

## Red flags — stop

- "I'll relax the schema just for this entry" — the schema is the only content test there is
- "Alt text can be filled in later" — later never arrives, and it is a legal requirement
- "Fifteen more projects would look more impressive" — visitors judge by the weakest
  photo they see, not the average. Eight to fifteen strong entries beat forty mixed ones.

## Verify

`npx astro check` reports the exact file and field for any violation. Zero errors, then
a clean `npm run build`, then the new entry appears at `/realizacje/<slug>/` with no
extra routing work — that is the payoff of the collection.
