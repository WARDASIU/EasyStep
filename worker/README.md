# easystep-form — contact-form Worker

Receives the `/kontakt` form as JSON, checks a Turnstile token, drops bots with a
honeypot, and emails the message to `schody@easystep.pl` via Resend. Deploys
separately from the website — it is its own Worker so the two never interfere.

This is runbook **Part 9**. Nothing here is live until the DNS records exist
(runbook Part 11), so expect the form itself to stay in its "call us" state until
then — that is fine, not a bug.

## One-time setup

1. **Resend** (runbook 9.1) — create an account, add the domain and **use the
   subdomain `send.easystep.pl`, not the bare domain**. Copy the API key. The DNS
   records Resend gives you get added later, in Part 11, once DNS is on Cloudflare.
2. **Turnstile** (runbook 9.2) — Cloudflare dashboard → Turnstile → Add widget,
   domain `easystep.pl`. You get a **site key** (public) and a **secret key**
   (private).

## Deploy

```bash
cd worker
npm install
npx wrangler secret put RESEND_API_KEY     # paste the Resend key
npx wrangler secret put TURNSTILE_SECRET    # paste the Turnstile secret
npx wrangler deploy
```

`wrangler deploy` prints a URL like `https://easystep-form.<sub>.workers.dev`.

## Wire it to the site

Open `src/data/contactForm.ts` in the website and fill in **both**:

```ts
workerUrl: 'https://easystep-form.<sub>.workers.dev',
turnstileSiteKey: '0x...',   // the Turnstile SITE key, not the secret
```

That is the whole switch — the form goes live the next build. Leaving either blank
keeps it in the safe phone-only state.

## Where secrets live — the Cloudflare equivalent of `.env`

There are two places, and neither is ever committed:

| | File / command | Used by | In git? |
|---|---|---|---|
| **Production** | `npx wrangler secret put NAME` | the deployed Worker | no — stored encrypted by Cloudflare |
| **Local dev** | `worker/.dev.vars` | `npx wrangler dev` only | no — gitignored |

`.dev.vars` is literally a `.env` file by another name — same `KEY=value` lines,
read automatically by `wrangler dev`:

```
RESEND_API_KEY=re_...
TURNSTILE_SECRET=0x...
```

It is in `.gitignore`. Never put these values in `wrangler.jsonc` `vars` — that
file *is* committed, and `vars` is for non-secret config only (like
`ALLOWED_ORIGIN`).

Once set with `wrangler secret put`, a secret cannot be read back out of
Cloudflare — only overwritten. That is deliberate. Keep your own copy in a
password manager, not in the repo.

## Notes

- **Secrets never live in code.** `RESEND_API_KEY` and `TURNSTILE_SECRET` are set
  with `wrangler secret put` and stored by Cloudflare.
- **CORS** needs no configuration. The Worker echoes back whichever of
  `ALLOWED_HOSTNAMES` (in `src/index.js`) made the request, so the demo
  `*.workers.dev` origins and `easystep.pl` both work and the cutover requires
  no change here. Adding a new hostname means editing that array and
  redeploying — it is also the Turnstile hostname allowlist.
- **Reply-to** is the customer's address, so replying in Gmail writes to them.
