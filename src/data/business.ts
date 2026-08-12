/**
 * Verified business facts — the single source of truth for NAP.
 *
 * Every field here is either sourced from the live easystep.pl site or
 * supplied by the owner; nothing is invented. Templates must treat an empty
 * string as "omit this field" rather than render a blank one, since Polish
 * NAP/legal consistency is worse broken than incomplete.
 *
 * **Nothing in this object may be retyped anywhere else.** The phone number
 * was once pasted literally into eleven files; changing it then meant finding
 * twenty-nine occurrences, and missing one points a customer at a dead line.
 * It is also what stops this repo working as a template: every hardcoded
 * constant is a find-and-replace on the next client. Import from here.
 */
export const business = {
	name: 'EasyStep',
	tagline: 'Tworzymy marzenia z drewna',
	/** Canonical origin. No trailing path — callers append their own. */
	url: 'https://easystep.pl',
	/** Display form, with the spacing a human reads. */
	phone: '+48 782 335 370',
	/** Dial form for `tel:` — no spaces, or some dialers mangle it. */
	phoneHref: '+48782335370',
	email: 'schody@easystep.pl',
	address: {
		streetAddress: 'Zawoja 2044',
		postalCode: '34-222',
		addressLocality: 'Zawoja',
		addressRegion: 'małopolskie',
		addressCountry: 'PL',
	},
	/** Required in the footer by Polish law. Empty renders nothing, never a blank label. */
	nip: '5521029210',
	regon: '120049677',
	/**
	 * Real towns within reasonable driving distance of the Zawoja workshop
	 * (powiat suski and neighbours), named explicitly so a search for
	 * "schody + [town]" has a town name to match against — "Małopolska" alone
	 * doesn't do that.
	 */
	nearbyTowns: [
		'Sucha Beskidzka',
		'Maków Podhalański',
		'Jordanów',
		'Budzów',
		'Bystra-Sidzina',
		'Stryszawa',
	],
} as const;

/**
 * HomeAndConstructionBusiness JSON-LD, shared across pages so every page
 * asserts the same NAP facts rather than each hand-rolling its own copy.
 * `description` is the one thing worth varying per page (homepage vs. a
 * category page should not claim to be about the same thing).
 */
export const businessSchema = (description: string) => ({
	'@context': 'https://schema.org',
	'@type': 'HomeAndConstructionBusiness',
	name: business.name,
	description,
	url: `${business.url}/`,
	telephone: business.phoneHref,
	email: business.email,
	address: {
		'@type': 'PostalAddress',
		streetAddress: business.address.streetAddress,
		postalCode: business.address.postalCode,
		addressLocality: business.address.addressLocality,
		addressRegion: business.address.addressRegion,
		addressCountry: business.address.addressCountry,
	},
	areaServed: [
		{ '@type': 'AdministrativeArea', name: 'małopolskie' },
		{ '@type': 'AdministrativeArea', name: 'śląskie' },
		...business.nearbyTowns.map((name) => ({ '@type': 'City', name })),
	],
	knowsLanguage: 'pl',
	...(business.nip ? { taxID: business.nip } : {}),
});

/**
 * BreadcrumbList for a nested page. Project pages sit three levels deep and
 * already render a visible trail; this is the machine-readable half, and it is
 * what lets Google show `easystep.pl › Realizacje › Schody drewniane` in place
 * of a bare URL.
 *
 * Pass the trail without the current page's own entry omitted — the last item
 * should be the page itself, which is what Google expects.
 */
export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: trail.map((step, index) => ({
		'@type': 'ListItem',
		position: index + 1,
		name: step.name,
		item: `${business.url}${step.path}`,
	})),
});

/**
 * ImageObject list for a gallery. Project pages are the most image-rich thing
 * on the site and carried no structured data at all, so their photographs were
 * invisible to image search beyond alt text.
 *
 * `contentUrl` must be absolute — a relative path is silently ignored here,
 * unlike in markup.
 */
export const imageGallerySchema = (
	images: { src: string; alt: string }[],
	pagePath: string,
) => ({
	'@context': 'https://schema.org',
	'@type': 'ImageGallery',
	url: `${business.url}${pagePath}`,
	associatedMedia: images.map((image) => ({
		'@type': 'ImageObject',
		contentUrl: image.src.startsWith('http') ? image.src : `${business.url}${image.src}`,
		description: image.alt,
		creator: { '@type': 'Organization', name: business.name },
	})),
});
