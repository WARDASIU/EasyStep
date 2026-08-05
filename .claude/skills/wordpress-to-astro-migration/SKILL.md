---
name: wordpress-to-astro-migration
description: Use when planning or executing a cutover from a live WordPress site to a static build - building a redirect map, moving DNS to a new provider, attaching a custom domain, or verifying a go-live without breaking business email
---

# WordPress to Astro migration

## GATE — read before acting

**Do not execute any step in this skill unless the user has explicitly said the cutover
is happening now.** While the new site is in demo phase it lives at its `*.workers.dev`
URL and the old WordPress site keeps serving customers. There is no deadline.

DNS, MX records, the registrar and the live site are all on the ask-before list. Reading
this skill to *plan* is fine. Changing a DNS record because a task seemed to imply it is
not.

## Overview

The migration is low-risk for one structural reason: **the record that controls the
website is not the record that controls email.** The site is an `A` record on the apex;
mail is `MX` → a separate hostname. Repoint the first, leave the second, and mail keeps
flowing throughout.

Core principle: **one risky change at a time, each verified independently.** Never two.

## The two-stage cutover

Splitting the migration into two events a week apart turns one big unverifiable risk
into two small verifiable ones.

| Stage | What changes | What proves it worked |
|---|---|---|
| 1. Move DNS only | Nameservers → Cloudflare. **A records still point at the old host.** | Old site still loads, mail still arrives, "send as" still works |
| 2. Flip the site | Attach the domain to the Worker | New site loads; email untouched because no mail record moved |

Stage 1 is the scary one, and it is reversible: restore the old nameservers.

Note: leaving DNS at the old registrar and just changing an `A` record **does not work**
with Cloudflare Workers — attaching a custom domain requires Cloudflare to manage the
zone. Documentation that suggests otherwise is out of date.

## The one mistake that breaks email

Cloudflare's import wizard pulls in existing records and defaults many `A` records to
**Proxied** (orange cloud). Proxying forwards HTTP. It does **not** forward SMTP, IMAP or
POP3.

If the mail hostname ends up orange-clouded, three things break at once: incoming mail
stops, any POP3 fetch fails, and outgoing "send as" fails — with confusing errors.

> **Rule:** the mail hostname must be **DNS only** (grey cloud). Same for `autodiscover`,
> `smtp`, `imap`, `pop`, `webmail`. Only the apex and `www` get proxied.

Check every record's proxy status after import, one by one, before changing nameservers.

## Before touching anything

1. **Export the full DNS zone** to a text file — name, type, value, TTL, priority, every
   record including unrecognised ones. This is what makes stage 1 reversible.
2. **Screenshot the mail client's account settings** — how the mailbox is fetched and
   which SMTP host sends. Two minutes, and it is the only recovery documentation there is.
3. **Inventory every live URL.** Crawl the site or read its sitemaps. This becomes the
   redirect map.
4. **Record the baseline** — PageSpeed on mobile, and Search Console clicks/impressions
   for the last three months.
5. **Back up photo originals twice, one copy off-site.** Everything else in a migration
   is recoverable. Photos of work installed in customers' homes are not.

## Redirect map

Every old URL must either still resolve or redirect to something sensible. Miss this and
Google quietly loses the site's history.

- Map old → new **before** cutover, not after.
- A page with no successor redirects to its nearest parent, not to the homepage — mass
  redirects to `/` are treated as soft 404s.
- Genuinely dead URLs (page-builder junk, stray landing pages that got indexed) should
  return **410 Gone**, not a redirect. Faster de-indexing, honest signal.
- WordPress sites with `/index.php/` in their paths need every one of those rewritten.
- Keep the map in version control; it is the artifact reviewers will ask about.

Implement as `public/_redirects` (Cloudflare) or equivalent host config, and cover the
`www` ↔ apex canonical direction while there.

## SPF, DKIM, DMARC

An SPF record containing the `a` mechanism authorises "whatever the apex `A` record
resolves to". After migration that becomes the CDN's shared anycast addresses — used by
millions of other sites. Not immediately breaking, but sloppy and needlessly broad.
Remove `a`, keep `mx` and the provider's `include:`.

Keep DMARC at `p=none` **during** the migration. A month after things are boring, move to
`p=quarantine` and add a `rua=` reporting address. Check whether the mail host offers
DKIM signing — a domain with DKIM plus a real DMARC policy is what keeps quotes out of
customers' spam folders.

## Verifying go-live

- Every URL in the redirect map resolves or redirects correctly — test the list, do not
  spot-check it
- Old site's top pages by traffic land somewhere sensible
- `www` and apex both work and agree on canonical
- HTTPS valid, HSTS present
- Sitemap submitted, `robots.txt` points at it
- **Send a test email in and out** — this is the check people skip
- Search Console: watch coverage and 404s daily for two weeks

## Common mistakes

| Mistake | Consequence |
|---|---|
| Moving DNS and flipping the site the same day | Two failures at once, impossible to attribute |
| Orange-clouding the mail hostname | Email dies silently |
| Redirecting everything to `/` | Treated as soft 404s; rankings lost |
| Migrating email in the same project | Its own weekend, its own risk, weeks later |
| Skipping the zone export | Nothing to roll back to |
| Transferring the registrar at the same time | A second moving part in a migration that should have one |

## Red flags — stop

- "I'll just change this one record to test" — export the zone first
- "Mail probably isn't affected" — verify which host the MX points at, don't assume
- "We can do the redirect map after launch" — crawlers will not wait
