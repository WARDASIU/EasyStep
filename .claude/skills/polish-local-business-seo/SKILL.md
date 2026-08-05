---
name: polish-local-business-seo
description: Use when writing page metadata, canonical tags, structured data or JSON-LD, building a contact or about page, adding analytics, or handling RODO/GDPR, cookie banners, NIP/REGON or accessibility requirements on a Polish business site
---

# Polish local-business SEO and compliance

## Overview

Leaving WordPress means inheriting everything Yoast or All in One SEO was doing
invisibly. Rebuild it deliberately, once, as components — then it reuses across every
future client site.

Core principle: **for a local trade business, the Google Business Profile is plausibly
worth more traffic than the entire website.** Do that first; it is free and takes an
evening. Everything below is the second-most valuable thing.

## Quick reference

| Need | Implementation |
|---|---|
| Per-page metadata | A typed `<SEO>` component: title, description, canonical, OG, Twitter |
| Sitemap | `@astrojs/sitemap`, already installed — needs `site` set in config |
| robots.txt | Static file in `public/`, pointing at the sitemap |
| Local business schema | JSON-LD `HomeAndConstructionBusiness` on the contact page |
| Gallery items | JSON-LD `ImageObject` |
| Nested pages | JSON-LD `BreadcrumbList` |
| Analytics | Cookieless only — Cloudflare Web Analytics or Umami |
| Fonts | Self-hosted, subset to Latin Extended |

## NAP consistency

Name, Address and Phone must be **byte-identical** in three places: the visible page
text, the JSON-LD, and the Google Business Profile. Not "similar" — identical.
`ul. Przykładowa 1` and `Przykładowa 1` count as different, and the discrepancy
measurably damages local ranking.

The phone number is the conversion event for a trade business. It must be a `tel:` link,
visible without scrolling, on every page. Design the page backwards from that.

## Structured data

```astro
---
const schema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "EasyStep",
  telephone: "+48782335370",
  email: "schody@easystep.pl",
  url: "https://easystep.pl",
  address: { "@type": "PostalAddress", addressCountry: "PL" /* street, city, postal */ },
  areaServed: { "@type": "AdministrativeArea", name: "małopolskie" },
  openingHoursSpecification: [/* ... */],
};
---
<script type="application/ld+json" set:html={JSON.stringify(schema)} />
```

Fill address, opening hours and geo coordinates from real data — **ask rather than
invent them.** Fabricated business details in structured data are worse than absent ones.

2026 data attributes a 20–30% CTR lift to clean local schema, and AI-generated search
answers increasingly synthesise structured data directly.

## Polish legal requirements

- **Business identification data** — company name, address, **NIP**, and REGON/KRS where
  applicable, in the footer and in the JSON-LD. This is a legal requirement, not an
  option. If the numbers are not known, ask for them; do not ship the footer without them
  and do not make them up.
- **RODO/GDPR privacy policy** — required, and it must cover the contact form: what is
  collected, why, retention period, and legal basis.
- **Cookie banner** — with cookieless analytics and no third-party embeds you very likely
  **do not need one**. Privacy-first analytics that set no cookies generally fall outside
  the consent requirement. This is a real quality-of-life win, and it is fragile:

  > An embedded Google Map, a YouTube video, or a Google Fonts link re-introduces
  > third-party requests and puts the banner back. Use a **static map image that links
  > out** to Google Maps, facade-load any video, and self-host fonts.

  The site being replaced loads both Google Fonts and an embedded map. Do not carry
  those across.

- **Accessibility** — the European Accessibility Act is in force; target WCAG 2.2 AA.
  Real alt text, 4.5:1 contrast, visible focus states, semantic headings, keyboard-
  operable lightbox. Making alt text a required schema field means the build enforces it
  rather than relying on memory.

## Fonts

Self-host with Astro's Fonts API, `font-display: swap`, subset to **Latin Extended** —
Polish needs ą ć ę ł ń ó ś ź ż and a Latin-only subset silently drops them to fallback
glyphs. Never link a font CDN: a second DNS lookup, a second TLS handshake, and a GDPR
question that does not need answering.

## Language

`lang="pl"` on `<html>`. All UI text, content and alt text in Polish. If German or
Scandinavian export markets ever matter — a real market for Polish stairs — Astro has
i18n routing built in and `hreflang` gets added at that point, not before.

## Common mistakes

| Mistake | Consequence |
|---|---|
| Inventing NIP, address or opening hours | Fabricated business data; ask instead |
| Adding GA4 "because it's standard" | Inherits a cookie banner and a data-transfer analysis |
| Embedding a Google Map | Re-imposes the consent banner the architecture avoided |
| Phone as plain text | The primary conversion action stops working on mobile |
| NAP differing between page and schema | Measurable local-ranking damage |
| Forgetting the branded 404 | Trivial to fix, universally forgotten |
| Skipping security headers | CSP, HSTS, X-Content-Type-Options are free on a static site |

## Red flags — stop

- "I'll put a placeholder address in the schema for now" — placeholders get shipped
- "One little Maps embed is fine" — it is the difference between banner and no banner
- "Alt text is an SEO field" — it is an accessibility requirement that also helps SEO
