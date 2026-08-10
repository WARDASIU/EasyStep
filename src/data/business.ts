/**
 * Verified business facts. Every field here is either sourced from the live
 * easystep.pl site (checked 2026-08-11) or supplied directly — nothing is
 * invented. `nip` and `regon` stay empty until confirmed: templates must treat
 * an empty string as "omit this field," not render a blank one, since Polish
 * NAP/legal consistency is worse broken than incomplete.
 */
export const business = {
	name: 'EasyStep',
	phone: '+48 782 335 370',
	phoneHref: '+48782335370',
	email: 'schody@easystep.pl',
	address: {
		streetAddress: 'Zawoja 2044',
		postalCode: '34-222',
		addressLocality: 'Zawoja',
		addressRegion: 'małopolskie',
		addressCountry: 'PL',
	},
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
	url: 'https://easystep.pl/',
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
