import type { ImageMetadata } from 'astro';
import { categories } from './categories';

/**
 * Projects are discovered from the filesystem rather than hand-listed: every
 * folder under `src/assets/projects/` is one realisation, `cover.jpg` is its
 * hero and the remaining files are its gallery. Adding a project is therefore
 * dropping in a folder and adding one entry to `PROJECT_DETAILS` below.
 *
 * The folder name starts with a category slug, which is how a project is
 * matched to its category. See `src/assets/projects/README.md` for the naming
 * convention and the per-file caveats.
 */

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
	'../assets/projects/*/*.{jpg,jpeg,png}',
	{ eager: true },
);

interface ProjectDetail {
	/** Display title, Polish. */
	title: string;
	/**
	 * Base alt-text phrase describing what is in frame. Gallery images append
	 * their view label to this, so keep it a noun phrase, not a sentence.
	 */
	alt: string;
	/**
	 * Set for folders showing an installation in progress rather than a finished
	 * result. Excluded from galleries — they suit the "how we work" story.
	 */
	workInProgress?: boolean;
	/**
	 * Source resolution is below master standard, so this must not be used as a
	 * full-bleed hero. It can still carry its own page and appear in grids.
	 */
	lowResolution?: boolean;
	/**
	 * Product photography rather than an installation in a customer's home.
	 * Copy and alt text must not imply a real interior — see the README.
	 */
	productShot?: boolean;
	/**
	 * The cover is a real slab composited into a generated room. Gallery files
	 * declare this themselves with a `wiz-` filename prefix; the cover is always
	 * called `cover.jpg`, so it needs this flag instead.
	 *
	 * Anything marked here is labelled "Wizualizacja" in the UI. The furniture is
	 * real and was made in the workshop — the room around it was not, and a
	 * customer must be able to tell the difference at a glance.
	 */
	coverIsVisualisation?: boolean;
}

/** Gallery files whose stem starts with this are staged in a generated room. */
const VISUALISATION_PREFIX = 'wiz-';

const PROJECT_DETAILS: Record<string, ProjectDetail> = {
	// — schody drewniane —
	'schody-drewniane-balustrada-galezie-led': {
		title: 'Balustrada-gałęzie z oświetleniem LED',
		alt: 'Drewniane schody z balustradą o motywie gałęzi i podświetleniem LED',
	},
	'schody-drewniane-balustrada-zygzak': {
		title: 'Balustrada o wzorze zygzaka',
		alt: 'Drewniane schody z balustradą o geometrycznym wzorze zygzaka',
	},
	'schody-drewniane-biale-balustrada-kuta': {
		title: 'Białe schody z kutą balustradą',
		alt: 'Białe schody drewniane z czarną, kutą balustradą',
	},
	'schody-drewniane-bielone-prety-biale': {
		title: 'Dąb bielony z białymi prętami',
		alt: 'Schody z bielonego dębu z białymi prętami balustrady',
	},
	'schody-drewniane-ciemne-prety-czarne': {
		title: 'Ciemne drewno z czarnymi prętami',
		alt: 'Ciemne schody drewniane z czarnymi prętami stalowymi',
	},
	'schody-drewniane-ciemny-dab-tralki-biale': {
		title: 'Ciemny dąb z białymi tralkami',
		alt: 'Schody z ciemnego dębu z białymi toczonymi tralkami',
	},
	'schody-drewniane-ciemny-orzech-balustrada-stal': {
		title: 'Ciemny orzech z balustradą stalową',
		alt: 'Schody z ciemnego orzecha z balustradą ze stali',
	},
	'schody-drewniane-dab-balustrada-geometryczna': {
		title: 'Dąb z balustradą geometryczną',
		alt: 'Schody dębowe z balustradą o geometrycznym układzie prętów',
	},
	'schody-drewniane-dab-balustrada-szklana': {
		title: 'Dąb z balustradą szklaną',
		alt: 'Schody dębowe z balustradą ze szkła hartowanego',
	},
	'schody-drewniane-dab-bielony-balustrada-szklana-led': {
		title: 'Dąb bielony, szkło i LED',
		alt: 'Schody z bielonego dębu z balustradą szklaną i oświetleniem LED',
	},
	'schody-drewniane-dab-oswietlenie-led': {
		title: 'Dąb z oświetleniem LED',
		alt: 'Schody dębowe z oświetleniem LED wbudowanym w ścianę',
	},
	'schody-drewniane-dab-prety-czarne': {
		title: 'Dąb z czarnymi prętami',
		alt: 'Schody dębowe z czarnymi prętami balustrady',
	},
	'schody-drewniane-dab-prety-szare': {
		title: 'Dąb z szarymi prętami',
		alt: 'Schody dębowe z szarymi prętami balustrady',
	},
	'schody-drewniane-dab-slupek-grafitowy': {
		title: 'Dąb ze słupkiem grafitowym',
		alt: 'Schody dębowe z grafitowym słupkiem balustrady',
	},
	'schody-drewniane-dab-tralki-toczone': {
		title: 'Dąb z toczonymi tralkami',
		alt: 'Schody dębowe z klasycznymi, toczonymi tralkami',
	},
	'schody-drewniane-wenge-azurowe-balustrada-stalowa': {
		title: 'Ażurowe wenge z balustradą stalową',
		alt: 'Ażurowe schody z drewna wenge z balustradą stalową',
	},
	'schody-drewniane-prety-poziome-parkiet': {
		title: 'Pręty poziome nad parkietem',
		alt: 'Drewniane schody z balustradą z poziomych prętów nad podłogą z parkietu',
	},
	'schody-drewniane-biale-tralki-led': {
		title: 'Konsolowe stopnie z LED i białymi tralkami',
		alt: 'Konsolowe dębowe stopnie z białymi okrągłymi tralkami i podświetleniem LED',
	},
	'schody-drewniane-czarne-stopnice-lesny-mural': {
		title: 'Czarne podstopnice na tle leśnej tapety',
		alt: 'Drewniane schody z czarnymi podstopnicami i prętami na tle tapety z motywem lasu',
	},
	'schody-drewniane-ciemna-rama-szklana': {
		title: 'Ciemna rama ze szklaną balustradą',
		alt: 'Ciemne drewniane schody z balustradą szklaną w ciemnej drewnianej ramie',
	},
	'schody-drewniane-jasny-dab-zygzak-szklo': {
		title: 'Jasny dąb na wsporniku zygzak',
		alt: 'Konsolowe stopnie z jasnego dębu na czarnym stalowym wsporniku zygzak, ze szklaną balustradą',
	},
	'schody-drewniane-jasny-dab-szklo-budowa': {
		title: 'Jasny dąb ze szklaną balustradą',
		alt: 'Kręcone schody z jasnego dębu ze szklaną balustradą w drewnianej ramie',
	},
	'schody-drewniane-biale-linki-stalowe': {
		title: 'Balustrada z linek stalowych',
		alt: 'Konsolowe białe schody z minimalistyczną balustradą z cienkich linek stalowych',
	},
	'schody-drewniane-czarne-prety-led': {
		title: 'Czarne pręty poziome z podświetleniem LED',
		alt: 'Schody z czarną balustradą z poziomych prętów, dębową poręczą i podświetleniem LED pod stopniami',
	},
	'schody-drewniane-biale-tralki-frezowane': {
		title: 'Białe frezowane tralki',
		alt: 'Schody z białą balustradą z frezowanych tralek i dębową poręczą',
	},
	'schody-drewniane-wenge-balustrada-ciemna': {
		title: 'Wenge z ciemną balustradą',
		alt: 'Schody z drewna wenge z ciemną balustradą',
	},

	// — schody na beton —
	'schody-na-beton-czeresnia-balustrada-biala': {
		title: 'Czereśnia z białą balustradą',
		alt: 'Schody na betonie obłożone czereśnią, z białą balustradą',
	},
	'schody-na-beton-dab-balustrada-pozioma': {
		title: 'Dąb z poziomą balustradą',
		alt: 'Dębowe stopnie na betonie z poziomą balustradą stalową',
	},
	'schody-na-beton-dab-balustrada-szklana': {
		title: 'Dąb z balustradą szklaną',
		alt: 'Dębowe stopnie na konstrukcji betonowej z balustradą szklaną',
	},
	'schody-na-beton-dab-prety-stalowe': {
		title: 'Dąb ze stalowymi prętami',
		alt: 'Dębowe stopnie na betonie z balustradą ze stalowych prętów',
	},
	'schody-na-beton-dab-szary-balustrada-szklana': {
		title: 'Szary dąb z balustradą szklaną',
		alt: 'Stopnie z szarego dębu na betonie z balustradą szklaną',
	},
	'schody-na-beton-dab-tralki-biale-niebieska-sciana': {
		title: 'Dąb z białymi tralkami',
		alt: 'Dębowe stopnie na betonie z białymi tralkami balustrady',
	},
	'schody-na-beton-mahon-balustrada-biala': {
		title: 'Mahoń z białą balustradą',
		alt: 'Schody na betonie obłożone mahoniem, z białą balustradą',
	},
	'schody-na-beton-montaz-balustrady': {
		title: 'Montaż balustrady',
		alt: 'Montaż balustrady na schodach betonowych w trakcie realizacji',
		workInProgress: true,
	},
	'schody-na-beton-zygzak-czarna-balustrada': {
		title: 'Betonowe schody z balustradą zygzak',
		alt: 'Schody na betonie z dębowymi stopniami i czarną balustradą z płyty w kształcie zygzaka',
	},

	// — schody z konstrukcją —
	'schody-z-konstrukcja-ciemny-dab-led': {
		title: 'Ciemny dąb na konstrukcji, z LED',
		alt: 'Stopnie z ciemnego dębu na konstrukcji, z oświetleniem LED',
	},
	'schody-z-konstrukcja-dab-balustrada-drewniana': {
		title: 'Dąb z balustradą drewnianą',
		alt: 'Dębowe stopnie na konstrukcji z drewnianą balustradą',
	},
	'schody-z-konstrukcja-dab-balustrada-szklana': {
		title: 'Dąb z balustradą szklaną',
		alt: 'Dębowe stopnie na konstrukcji z balustradą szklaną',
	},
	'schody-z-konstrukcja-jesion-czarna-konstrukcja': {
		title: 'Jesion na czarnej konstrukcji',
		alt: 'Jesionowe stopnie na czarnej konstrukcji stalowej',
		lowResolution: true,
	},
	'schody-z-konstrukcja-loft-dab-balustrada-pozioma': {
		title: 'Loft — dąb z poziomą balustradą',
		alt: 'Dębowe stopnie na czarnej konstrukcji w dwukondygnacyjnym salonie',
	},
	'schody-z-konstrukcja-montaz': {
		title: 'Montaż konstrukcji',
		alt: 'Montaż stalowej konstrukcji schodów w trakcie realizacji',
		workInProgress: true,
	},
	'schody-z-konstrukcja-wenge-loft': {
		title: 'Wenge w aranżacji loftowej',
		alt: 'Schody z drewna wenge na konstrukcji w loftowym wnętrzu',
	},
	'schody-z-konstrukcja-jesion-prety-krzyz': {
		title: 'Jesion z krzyżowym stężeniem balustrady',
		alt: 'Jesionowe stopnie azurowe na konstrukcji, z balustradą z prętów poziomych i krzyżowym stężeniem',
	},
	'schody-z-konstrukcja-lamele-szklo': {
		title: 'Dębowe lamele i szklana balustrada',
		alt: 'Schody na konstrukcji ze ścianką z pionowych dębowych lameli i szklaną balustradą',
	},

	// — balustrady —
	'balustrady-lamele-debowe': {
		title: 'Balustrada z dębowych lameli',
		alt: 'Balustrada zbudowana z pionowych dębowych lameli',
	},

	// — stoły żywiczne —
	'stoly-zywiczne-dab-zywica-niebieska': {
		title: 'Blat dębowy z niebieską żywicą',
		alt: 'Blat z litego dębu z niebieską żywicą epoksydową',
		productShot: true,
		coverIsVisualisation: true,
	},
	'stoly-zywiczne-dab-zywica-zielona': {
		title: 'Blat dębowy z zieloną żywicą',
		alt: 'Blat z litego dębu z zieloną żywicą epoksydową w sękach',
		productShot: true,
		coverIsVisualisation: true,
	},
	'stoly-zywiczne-dab-zywica-przezroczysta': {
		title: 'Blat dębowy z przezroczystą żywicą',
		alt: 'Blat z litego dębu z bezbarwną żywicą epoksydową',
		productShot: true,
		coverIsVisualisation: true,
	},
	'stoly-zywiczne-dab-zywica-grafitowa': {
		title: 'Blat dębowy z grafitową żywicą',
		alt: 'Blat z litego dębu z ciemną, grafitową żywicą epoksydową pośrodku',
		productShot: true,
		coverIsVisualisation: true,
	},
	'stoly-zywiczne-stol-jadalniany': {
		title: 'Stół jadalniany z żywicą',
		alt: 'Jadalniany blat z litego drewna z żywicą epoksydową',
		productShot: true,
		coverIsVisualisation: true,
	},
	'stoly-zywiczne-stol-jadalniany-dab-czarne-nogi': {
		title: 'Stół jadalniany z litego dębu',
		alt: 'Stół jadalniany z litego dębu na czarnych metalowych nogach w jadalni',
	},
};

/** Filename stem -> Polish phrase describing the view, appended to the base alt. */
const VIEW_LABELS: Record<string, string> = {
	'balustrada-biala': 'biała balustrada',
	'balustrada-detal': 'detal balustrady',
	'balustrada-kuta': 'kuta balustrada',
	'balustrada-pozioma-detal': 'detal poziomej balustrady',
	'balustrada-spocznika': 'balustrada spocznika',
	'balustrada-stalowa': 'balustrada stalowa',
	'balustrada-szklana-detal': 'detal balustrady szklanej',
	'bieg-azurowy': 'ażurowy bieg schodów',
	'bieg-gorny': 'górny bieg schodów',
	'bieg-prety-stalowe': 'bieg schodów ze stalowymi prętami',
	'bieg-sciana-ceglana': 'bieg schodów przy ceglanej ścianie',
	'bieg-schodow': 'bieg schodów',
	'bieg-w-gore': 'widok w górę biegu',
	'bieg-w-gore-led': 'widok w górę biegu z oświetleniem LED',
	'bieg-w-gore-prety': 'widok w górę biegu wzdłuż prętów',
	'bieg-widok-boczny': 'bieg schodów z boku',
	'bieg-widok-z-gory': 'bieg schodów z góry',
	'bieg-z-holu': 'bieg schodów widziany z holu',
	'bieg-z-korytarza': 'bieg schodów widziany z korytarza',
	'klatka-swietlik': 'klatka schodowa ze świetlikiem',
	'klatka-widok-z-gory': 'klatka schodowa z góry',
	'konstrukcja-detal': 'detal konstrukcji',
	'lamele-widok-przez': 'widok przez dębowe lamele',
	'led-sciana-detal': 'detal oświetlenia LED w ścianie',
	'otwor-klatki': 'otwór klatki schodowej',
	'prety-biale-detal': 'detal białych prętów',
	'prety-detal': 'detal prętów balustrady',
	'spocznik-okno': 'spocznik przy oknie',
	'spocznik-widok-z-gory': 'spocznik z góry',
	'stopnica-detal': 'detal stopnicy',
	'stopnie-detal': 'detal stopni',
	'tralki-detal': 'detal tralek',
	'tralki-swietlik': 'tralki w świetle świetlika',
	'ujecie-boczne': 'ujęcie boczne',
	'ujecie-pionowe': 'ujęcie pionowe',
	'wersja-wieksza': 'większy wariant blatu',
	'widok-boczny': 'widok boczny',
	'widok-na-parter': 'widok na parter',
	'widok-na-salon': 'widok na salon',
	'widok-przez-prety': 'widok przez pręty balustrady',
	'widok-z-dolu-balustrada': 'balustrada widziana z dołu',
	'widok-z-gory': 'widok z góry',
	'widok-z-gory-led': 'widok z góry z oświetleniem LED',
	'wnetrze-antresola': 'antresola we wnętrzu',
	'wnetrze-widok': 'widok wnętrza',
	'zabiegi-bielone-detal': 'detal bielonych stopni zabiegowych',
	'zabiegi-detal': 'detal stopni zabiegowych',
	'zabiegi-oswietlone': 'podświetlone stopnie zabiegowe',
	'zabiegi-szklo-led': 'stopnie zabiegowe, szkło i LED',
	'zabiegi-widok-z-gory': 'stopnie zabiegowe z góry',

	// — stoły żywiczne —
	'zywica-detal': 'detal wypełnienia żywicą',
	'wiz-blat-z-wypustem': 'wizualizacja, blat z wypustem',
	'wiz-mniejszy-wariant': 'wizualizacja mniejszego wariantu',
	'wiz-nogi-typu-l': 'wizualizacja, nogi w kształcie L',
	'wiz-nogi-w-ksztalcie-x': 'wizualizacja, nogi w kształcie X',
	'wiz-salon': 'wizualizacja aranżacji w salonie',
	'wiz-salon-alt': 'wizualizacja, inne ujęcie salonu',
	'wiz-salon-wieksza-wersja': 'wizualizacja większego wariantu',
	'wiz-ujecie-pionowe': 'wizualizacja, ujęcie pionowe',
	'wiz-zywica-przy-krawedzi': 'wizualizacja, żywica przy krawędzi',
};

export interface ProjectImage {
	src: ImageMetadata;
	alt: string;
	/** Real product, generated surroundings. Must be labelled wherever it is shown. */
	isVisualisation: boolean;
}

export interface Project {
	/** Full folder name, e.g. `schody-drewniane-dab-prety-czarne`. */
	id: string;
	/** Folder name with the category prefix removed — the URL segment. */
	slug: string;
	categorySlug: string;
	title: string;
	cover: ProjectImage;
	gallery: ProjectImage[];
	workInProgress: boolean;
	lowResolution: boolean;
	productShot: boolean;
	/** Total photo count, cover included. */
	photoCount: number;
	href: string;
}

const humanise = (stem: string) => stem.replace(/-/g, ' ');

function buildProjects(): Project[] {
	const folders = new Map<string, { cover?: ImageMetadata; gallery: [string, ImageMetadata][] }>();

	for (const [path, module] of Object.entries(imageModules)) {
		const match = path.match(/\/projects\/([^/]+)\/([^/]+)\.(?:jpg|jpeg|png)$/);
		if (!match) continue;
		const [, folder, stem] = match;

		if (!folders.has(folder)) folders.set(folder, { gallery: [] });
		const entry = folders.get(folder)!;

		if (stem === 'cover') entry.cover = module.default;
		else entry.gallery.push([stem, module.default]);
	}

	const projects: Project[] = [];

	for (const [id, entry] of folders) {
		const details = PROJECT_DETAILS[id];
		if (!details) {
			throw new Error(
				`No PROJECT_DETAILS entry for "${id}". Add a title and alt text before the folder ships.`,
			);
		}
		if (!entry.cover) {
			throw new Error(`Project "${id}" has no cover.jpg.`);
		}

		const category = categories.find((c) => id.startsWith(`${c.slug}-`));
		if (!category) {
			throw new Error(
				`Could not resolve a category for project "${id}" — the folder name must start with a category slug.`,
			);
		}

		const slug = id.slice(category.slug.length + 1);

		projects.push({
			id,
			slug,
			categorySlug: category.slug,
			title: details.title,
			cover: {
				src: entry.cover,
				alt: details.alt,
				isVisualisation: details.coverIsVisualisation ?? false,
			},
			gallery: entry.gallery
				.sort((a, b) => a[0].localeCompare(b[0], 'pl'))
				.map(([stem, src]) => ({
					src,
					alt: `${details.alt} — ${VIEW_LABELS[stem] ?? humanise(stem)}`,
					isVisualisation: stem.startsWith(VISUALISATION_PREFIX),
				})),
			workInProgress: details.workInProgress ?? false,
			lowResolution: details.lowResolution ?? false,
			productShot: details.productShot ?? false,
			photoCount: entry.gallery.length + 1,
			href: `/realizacje/${category.slug}/${slug}/`,
		});
	}

	return projects.sort((a, b) => b.photoCount - a.photoCount || a.id.localeCompare(b.id, 'pl'));
}

const allProjects = buildProjects();

/** Finished work, richest galleries first. Installation shots are excluded. */
export const projects = allProjects.filter((project) => !project.workInProgress);

/** Installation-in-progress folders, for the "how we work" story. */
export const inProgressProjects = allProjects.filter((project) => project.workInProgress);

export const projectsByCategory = (categorySlug: string): Project[] =>
	projects.filter((project) => project.categorySlug === categorySlug);

/**
 * Tile image for a category: its strongest project, skipping anything flagged
 * as too low-resolution to be shown large.
 */
export const categoryCover = (categorySlug: string): Project | undefined => {
	const inCategory = projectsByCategory(categorySlug);
	const preferredId = categories.find((category) => category.slug === categorySlug)?.coverProject;
	const preferred = preferredId
		? inCategory.find((project) => project.id === preferredId)
		: undefined;

	return preferred ?? inCategory.find((project) => !project.lowResolution) ?? inCategory[0];
};

/**
 * Hand-picked order for the "Wybrane realizacje" grid on the homepage.
 * Deliberately excludes the white-painted staircase — its pale palette reads
 * as a jarring outlier against the warm-wood photography around it.
 */
const FEATURED_IDS = [
	'schody-z-konstrukcja-loft-dab-balustrada-pozioma',
	'schody-drewniane-balustrada-galezie-led',
	'schody-drewniane-dab-bielony-balustrada-szklana-led',
	'schody-drewniane-wenge-azurowe-balustrada-stalowa',
	'schody-na-beton-dab-prety-stalowe',
	'stoly-zywiczne-dab-zywica-niebieska',
];

export const featuredProjects: Project[] = FEATURED_IDS.map((id) =>
	projects.find((project) => project.id === id),
).filter((project): project is Project => project !== undefined);

/**
 * The cinematic hero crossfade — a separate, shorter list so it can differ
 * from the grid below it (same reasoning: no white staircase here either,
 * and it leads with the resin table now that its cover photo is genuinely
 * gallery-quality rather than folding it in as the last, easy-to-miss slide).
 */
const HERO_IDS = [
	'schody-z-konstrukcja-loft-dab-balustrada-pozioma',
	'stoly-zywiczne-dab-zywica-niebieska',
	'schody-drewniane-balustrada-galezie-led',
	'schody-drewniane-dab-bielony-balustrada-szklana-led',
	'schody-na-beton-dab-prety-stalowe',
];

export const heroProjects: Project[] = HERO_IDS.map((id) =>
	projects.find((project) => project.id === id),
).filter((project): project is Project => project !== undefined);
