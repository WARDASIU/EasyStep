/**
 * Product categories. Order here is the order they appear across the site.
 *
 * Identifiers are English; every user-facing string is Polish. Category `slug`
 * doubles as the URL segment and as the folder-name prefix under
 * `src/assets/projects/`, which is how projects are matched to a category.
 */
/**
 * Categories split into two families. Staircases dominate the portfolio, so a
 * flat list of five buries the two non-staircase lines; grouping lets a visitor
 * looking for a resin table skip three staircase categories.
 *
 * The groups are presentation only — they get no URL of their own. "realizacje
 * schody" is not a search anyone performs, so an extra path segment would add a
 * click and a page with no intent behind it, while pushing the category pages
 * (which do carry intent) one level further from the hub.
 */
export type CategoryGroupId = 'stairs' | 'interiors';

export interface CategoryGroup {
	id: CategoryGroupId;
	/** Section heading, Polish. */
	name: string;
	/** One-line summary under the heading. */
	lead: string;
}

export const categoryGroups: CategoryGroup[] = [
	{
		id: 'stairs',
		name: 'Schody',
		lead: 'Drewniane, na konstrukcji betonowej i na stalowej — trzy sposoby na to samo piętro.',
	},
	{
		id: 'interiors',
		name: 'Balustrady i stoły',
		lead: 'Elementy drewniane do wnętrza oraz blaty łączone z żywicą epoksydową.',
	},
];

export interface Category {
	slug: string;
	group: CategoryGroupId;
	/**
	 * Project id whose cover represents this category on tiles. Without it the
	 * richest gallery wins, which picks on photo count rather than on how the
	 * photograph actually looks — that handed staircases a white-on-white shot.
	 */
	coverProject?: string;
	/** Full name, used as a page heading. */
	name: string;
	/** Compact name for nav, chips and breadcrumbs. */
	shortName: string;
	/** Document <title>. */
	title: string;
	/** Meta description. */
	metaDescription: string;
	/** One-line summary shown on tiles. */
	lead: string;
	/** Body copy, adapted from the text published on easystep.pl. */
	body: string[];
}

export const categories: Category[] = [
	{
		slug: 'schody-drewniane',
		group: 'stairs',
		coverProject: 'schody-drewniane-balustrada-galezie-led',
		name: 'Schody drewniane',
		shortName: 'Drewniane',
		title: 'Schody drewniane na wymiar — Zawoja, Małopolska i Śląsk | EasyStep',
		metaDescription:
			'Schody drewniane na wymiar: policzkowe, dywanowe i zabiegowe. Dąb, jesion, wenge. Pracownia stolarska w Zawoi — pomiar, projekt i montaż.',
		lead: 'Policzkowe, dywanowe, zabiegowe — z litego drewna, pod konkretną klatkę schodową.',
		body: [
			'W naszym zakresie znajdziesz różnorodne rozwiązania, takie jak schody półkowe, schody dywanowe oraz schody policzkowe. Dzięki nim stworzysz wnętrze, które spełni Twoje oczekiwania zarówno pod względem estetyki, jak i funkcjonalności.',
			'Schody dywanowe to połączenie miękkiego komfortu z solidną konstrukcją. Schody policzkowe z kolei pokazują pełnię rysunku drewna i sprawdzają się tam, gdzie konstrukcja ma pozostać widoczna.',
			'Pracujemy na dębie, jesionie, orzechu i wenge. Wykończenie dobieramy do wnętrza — od bieli i dębu bielonego po ciemne, mocne odcienie.',
		],
	},
	{
		slug: 'schody-na-beton',
		group: 'stairs',
		name: 'Schody na beton',
		shortName: 'Na beton',
		title: 'Schody na beton — obłożenie konstrukcji drewnem | EasyStep Zawoja',
		metaDescription:
			'Schody drewniane na konstrukcji betonowej. Obkładamy istniejący beton litym drewnem — trwałość betonu, ciepło drewna. Zawoja, Małopolska i Śląsk.',
		lead: 'Trwałość betonu połączona z ciepłem i naturalnym urokiem drewna.',
		body: [
			'Planując schody wewnętrzne, rozważ opcję schodów na beton. Ich połączenie z drewnem harmonizuje z nowoczesnym wnętrzem, zapewniając nie tylko trwałość, ale także bezpieczeństwo użytkowania.',
			'Ich surowa elegancja dodaje charakteru każdemu wnętrzu, a różnorodność dostępnych stylów i wykończeń pozwala dopasować je do Twoich preferencji. Obkładamy zarówno nowe konstrukcje, jak i istniejące schody betonowe.',
		],
	},
	{
		slug: 'schody-z-konstrukcja',
		group: 'stairs',
		coverProject: 'schody-z-konstrukcja-loft-dab-balustrada-pozioma',
		name: 'Schody z konstrukcją',
		shortName: 'Z konstrukcją',
		title: 'Schody na konstrukcji metalowej i drewnianej | EasyStep Zawoja',
		metaDescription:
			'Schody z metalową lub drewnianą konstrukcją — ażurowe biegi, minimalistyczny design, wytrzymałość. Pracownia stolarska EasyStep, Zawoja.',
		lead: 'Ażurowe biegi na stalowej konstrukcji — lekkie w odbiorze, mocne w budowie.',
		body: [
			'Schody z metalową lub drewnianą konstrukcją to eleganckie rozwiązanie, które nadaje wnętrzom charakteru i stylu. Ich solidna budowa zapewnia nie tylko funkcjonalność, ale także trwałość na lata.',
			'Sprawdzają się szczególnie w otwartych przestrzeniach i wnętrzach loftowych, gdzie schody mają być elementem aranżacji, a nie tylko sposobem wejścia na piętro.',
		],
	},
	{
		slug: 'balustrady',
		group: 'interiors',
		name: 'Balustrady i elementy drewniane',
		shortName: 'Balustrady',
		title: 'Balustrady, barierki i elementy drewniane | EasyStep Zawoja',
		metaDescription:
			'Balustrady i barierki drewniane dopasowane do schodów i wnętrza — lamele, tralki, szkło, stal. Pracownia stolarska w Zawoi.',
		lead: 'Elementy wykończenia, które dodają wnętrzom ciepła i naturalnego uroku.',
		body: [
			'Tworzymy praktyczne elementy wykończenia, które dodają wnętrzom ciepła i naturalnego uroku. Projektując je, uwzględniamy zarówno estetykę, jak i funkcjonalność, żeby powstało spójne rozwiązanie dla całego wnętrza.',
			'Balustrady wykonujemy z drewna, w połączeniu ze stalą, szkłem lub dębowymi lamelami — zawsze dopasowane do schodów, a nie doklejone do nich po fakcie.',
		],
	},
	{
		slug: 'stoly-zywiczne',
		group: 'interiors',
		coverProject: 'stoly-zywiczne-dab-zywica-niebieska',
		name: 'Stoły i stoliki z żywicą',
		shortName: 'Żywica',
		title: 'Stoły i stoliki z żywicy epoksydowej | EasyStep Zawoja',
		metaDescription:
			'Stoły i stoliki z żywicą epoksydową — lite drewno, ręcznie barwiona żywica, polerowane wykończenie. Pracownia EasyStep w Zawoi.',
		lead: 'Lite drewno i ręcznie barwiona żywica, polerowane na wysoki połysk.',
		body: [
			'Stoliki z żywicą przyciągają uwagę swoim niepowtarzalnym stylem i estetyką. Wykorzystując żywicę w projektowaniu, tworzymy nie tylko funkcjonalne elementy wyposażenia wnętrz, ale także prawdziwe dzieła sztuki.',
			'Proces tworzenia takiego blatu wymaga precyzji i cierpliwości — od doboru i wysuszenia deski, przez wylanie żywicy, po szlifowanie i polerowanie. Efektu nie da się powtórzyć dwa razy.',
		],
	},
];

export const findCategory = (slug: string): Category | undefined =>
	categories.find((category) => category.slug === slug);

export const categoriesInGroup = (id: CategoryGroupId): Category[] =>
	categories.filter((category) => category.group === id);

export const findGroup = (id: CategoryGroupId): CategoryGroup =>
	categoryGroups.find((group) => group.id === id)!;
