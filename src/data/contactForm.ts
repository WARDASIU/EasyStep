/**
 * Contact-form wiring — the one switch that turns enquiries on.
 *
 * While both values are empty, the form on /kontakt stays in its safe "call us"
 * state: nothing to submit to, so it says so plainly and points at the phone.
 * Fill both in (from Cloudflare, see `worker/README.md`) and the same form
 * renders live — Turnstile widget, honeypot and background submit included.
 * No code change, just this file. See runbook Part 9.
 *
 * Neither value is a secret. The Worker URL is a public endpoint and the
 * Turnstile *site* key is meant to sit in the HTML; the private Turnstile
 * secret and the Resend API key live only in the Worker (`wrangler secret put`).
 */
export const contactForm = {
	/**
	 * The deployed Worker's address — from `npx wrangler deploy` in `worker/`
	 * (runbook step 9.5). Looks like `https://easystep-form.<sub>.workers.dev`
	 * at first; swap for a custom route once the domain is on Cloudflare.
	 */
	workerUrl: 'https://easystep-form.wardasiu.workers.dev',
	/**
	 * Cloudflare Turnstile *site* key (public). Turnstile → Add widget, domain
	 * easystep.pl (runbook step 9.2). The matching secret goes in the Worker.
	 */
	turnstileSiteKey: '0x4AAAAAAEMhvm6I8ylFVTzn',
	/**
	 * Names this widget's surface so the Worker can reject a token minted for
	 * some other form. Must match ACTION in worker/src/index.js exactly.
	 */
	turnstileAction: 'contact',
} as const;

/** True only when the form has somewhere to submit to and a spam check to run. */
export const isContactFormLive =
	contactForm.workerUrl.length > 0 && contactForm.turnstileSiteKey.length > 0;
