/**
 * EasyStep contact-form handler.
 *
 * A static site cannot send mail on its own, so the /kontakt form POSTs JSON
 * here. This Worker verifies a Cloudflare Turnstile token, drops obvious bots
 * with a honeypot, then hands the message to Resend, which emails it to
 * schody@easystep.pl. Roughly forty lines and it costs nothing at this volume.
 *
 * Secrets are never in this file — set them once with:
 *   npx wrangler secret put RESEND_API_KEY
 *   npx wrangler secret put TURNSTILE_SECRET
 * See worker/README.md.
 */

// Where the browser is allowed to call this from. During the demo the site is
// served from *.workers.dev, in production from easystep.pl — override with an
// ALLOWED_ORIGIN var (wrangler.jsonc "vars" or the dashboard) rather than
// editing this default.
const DEFAULT_ORIGIN = 'https://easystep.pl';

const corsHeaders = (origin) => ({
	'Access-Control-Allow-Origin': origin,
	'Access-Control-Allow-Methods': 'POST, OPTIONS',
	'Access-Control-Allow-Headers': 'Content-Type',
	Vary: 'Origin',
});

const json = (body, status, cors) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { ...cors, 'Content-Type': 'application/json' },
	});

export default {
	async fetch(request, env) {
		const origin = env.ALLOWED_ORIGIN || DEFAULT_ORIGIN;
		const cors = corsHeaders(origin);

		if (request.method === 'OPTIONS') {
			return new Response(null, { headers: cors });
		}
		if (request.method !== 'POST') {
			return json({ ok: false, error: 'method' }, 405, cors);
		}

		let data;
		try {
			data = await request.json();
		} catch {
			return json({ ok: false, error: 'malformed' }, 400, cors);
		}

		// Honeypot: bots fill hidden fields, humans never see them. Return a
		// success so the bot has no signal to retry.
		if (data.company) return json({ ok: true }, 200, cors);

		if (!data.name || !data.email || !data.message) {
			return json({ ok: false, error: 'missing' }, 400, cors);
		}

		// Verify the Turnstile token — Cloudflare's near-invisible spam check.
		const verify = await fetch(
			'https://challenges.cloudflare.com/turnstile/v0/siteverify',
			{
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					secret: env.TURNSTILE_SECRET,
					response: data.token,
				}),
			},
		);
		const outcome = await verify.json();
		if (!outcome.success) return json({ ok: false, error: 'captcha' }, 400, cors);

		// Hand the message to Resend. `reply_to` is the detail that makes this
		// pleasant: hitting Reply in Gmail writes to the customer, not to us.
		const sent = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${env.RESEND_API_KEY}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				from: 'Formularz EasyStep <formularz@send.easystep.pl>',
				to: ['schody@easystep.pl'],
				reply_to: data.email,
				subject: `Nowe zapytanie ze strony — ${data.name}`,
				text: [
					`Imię i nazwisko: ${data.name}`,
					`E-mail: ${data.email}`,
					`Telefon: ${data.phone || '-'}`,
					'',
					data.message,
				].join('\n'),
			}),
		});

		if (!sent.ok) return json({ ok: false, error: 'send' }, 500, cors);
		return json({ ok: true }, 200, cors);
	},
};
