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

// Where the browser is allowed to call this from. The site is served from
// *.workers.dev during the demo and from easystep.pl after cutover, so this
// echoes back whichever of the known origins actually made the request rather
// than naming one. That way the cutover needs no change here — a config flip
// that has to be remembered at go-live is a config flip that gets forgotten.
const DEFAULT_ORIGIN = 'https://easystep.pl';

/**
 * Turnstile hardening, per developers.cloudflare.com/turnstile. A `success`
 * token is necessary but not sufficient: it only proves *someone* solved *a*
 * challenge for this account. Checking `action` stops a token minted on some
 * other widget being replayed here, and checking `hostname` stops an attacker
 * embedding our sitekey on their own page to farm valid tokens.
 */
const ACTION = 'contact';

const ALLOWED_HOSTNAMES = [
	'easystep.pl',
	'www.easystep.pl',
	// Demo deployments, still live while the domain serves WordPress.
	'easystep.wardasiu.workers.dev',
	'test-branch-easystep.wardasiu.workers.dev',
];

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
		const requested = request.headers.get('Origin');
		const allowed = ALLOWED_HOSTNAMES.map((host) => `https://${host}`);
		const origin = allowed.includes(requested) ? requested : DEFAULT_ORIGIN;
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
		//
		// Field name must match the input in Contact.astro, and must stay out
		// of the browser's autofill vocabulary — see the comment there. When
		// this was `company`, Chrome autofilled it for real visitors and their
		// enquiries were silently dropped behind a success message.
		if (data.ref_code) {
			console.log('rejected: honeypot');
			return json({ ok: true }, 200, cors);
		}

		if (!data.name || !data.email || !data.message) {
			console.log('rejected: missing fields');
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
					remoteip: request.headers.get('CF-Connecting-IP'),
				}),
			},
		);
		const outcome = await verify.json();

		// All three must hold — see ALLOWED_HOSTNAMES above for why `success`
		// alone is not enough.
		const verified =
			outcome.success &&
			outcome.action === ACTION &&
			ALLOWED_HOSTNAMES.includes(outcome.hostname);

		if (!verified) {
			// Which of the three checks failed is the whole diagnosis, and none
			// of it is sensitive — no token, no secret, no visitor data.
			console.log(
				'rejected: turnstile',
				JSON.stringify({
					success: outcome.success,
					action: outcome.action,
					hostname: outcome.hostname,
					errors: outcome['error-codes'],
				}),
			);
			return json({ ok: false, error: 'captcha' }, 400, cors);
		}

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
				// Name first. A phone inbox truncates the subject after roughly
				// thirty characters, so leading with the fixed prefix made every
				// enquiry look identical in the list and hid the one piece of
				// information worth scanning for.
				subject: `${data.name} — nowe zapytanie ze strony`,
				text: [
					`Imię i nazwisko: ${data.name}`,
					`E-mail: ${data.email}`,
					`Telefon: ${data.phone || '-'}`,
					'',
					data.message,
				].join('\n'),
			}),
		});

		if (!sent.ok) {
			// Resend's rejection reason (unverified domain, bad key, blocked
			// recipient) is the whole diagnosis and is otherwise invisible —
			// the visitor just sees a generic failure. Log it for `wrangler
			// tail`; never return it, since it can echo request details back
			// to whoever is probing the endpoint.
			console.error('resend rejected', sent.status, await sent.text());
			return json({ ok: false, error: 'send' }, 500, cors);
		}

		// Log the message id on the way out. If a visitor says they wrote and
		// nothing arrived, this is what distinguishes "Resend never got it"
		// from "Resend accepted it and delivery failed downstream" — two very
		// different problems that look identical from the inbox.
		console.log('resend accepted', JSON.stringify(await sent.json()));
		return json({ ok: true }, 200, cors);
	},
};
