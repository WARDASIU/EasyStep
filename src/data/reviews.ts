/**
 * Customer reviews and the third-party profiles they come from.
 *
 * Everything here was read from the live public profiles — nothing is written,
 * edited or summarised in-house. Reviewer names are the initials the platform
 * itself displays; do not expand them, and do not add surnames, towns or photos.
 *
 * Deliberately NO Review / AggregateRating JSON-LD anywhere on the site. Google's
 * structured-data policy forbids a business marking up reviews it collected from
 * another site as its own, and doing it risks a manual action. The reviews are
 * shown as ordinary visible text with a link to the source, which is both allowed
 * and what the EU rules on consumer reviews expect — the reader can verify them.
 *
 * `year` is derived from the relative timestamps the profile shows ("3 years
 * ago"), so it is approximate. It orders the list and is not displayed.
 */

export interface ReviewPlatform {
	id: 'oferteo' | 'fixly' | 'google';
	name: string;
	url: string;
	/** Shown on the badge. Omit where the number is not publicly verifiable. */
	rating?: string;
	/**
	 * Exact count as last verified — kept private (see `displayCount`). Real
	 * review counts only grow, so publishing the precise number just means it
	 * reads as stale the day after the next review lands. "15+" stays true for
	 * months; "15 opinii" is wrong within a week.
	 */
	reviewCount?: number;
	/** One line of context under the platform name. */
	note: string;
}

/** Rounds down to a "N+" the site can keep showing without going stale. */
const roundedFloor = (n: number) => (n < 10 ? Math.floor(n / 5) * 5 : Math.floor(n / 10) * 10);
export const displayCount = (n: number) => `${roundedFloor(n)}+`;

export interface Review {
	/** Name exactly as the source platform displays it — first name only on Fixly. */
	author: string;
	platform: ReviewPlatform['id'];
	year: number;
	/** Fixly shows a town per review; Oferteo does not. */
	place?: string;
	body: string;
	/** Shown in the shorter homepage selection. */
	featured?: boolean;
}

export const platforms: ReviewPlatform[] = [
	{
		id: 'oferteo',
		name: 'Oferteo',
		url: 'https://www.oferteo.pl/uslugi-stolarskie-easystep/firma/4210011',
		rating: '5,0',
		reviewCount: 15,
		note: '19 współprac, 6 lat w serwisie',
	},
	{
		id: 'fixly',
		name: 'Fixly',
		url: 'https://fixly.pl/profil/UC1ZzeXM',
		rating: '5,0',
		reviewCount: 27,
		note: 'Profil: Norbert Szczurek, EasyStep',
	},
	{
		// No rating/reviewCount: Google blocks automated reading of its own
		// reviews behind a CAPTCHA, and routing around that is off the table.
		// This is a real, working search link — just not a scraped one. Swap in
		// verified numbers the moment someone pastes them in from the listing
		// itself, or once the Business Profile API is wired up (see the
		// reviewMediaItems note the maintainers discussed — that API even
		// returns customer-uploaded photos, not just text).
		id: 'google',
		name: 'Google',
		url: 'https://www.google.com/maps/search/?api=1&query=EasyStep+Zawoja',
		note: 'Zobacz naszą wizytówkę i zostaw opinię',
	},
];

/**
 * A Google Business Profile badge belongs here once we have the real listing
 * URL — Google blocks automated review retrieval behind a CAPTCHA, and working
 * around bot-detection is off the table, so these are not fetched. Ask for the
 * maps.app.goo.gl / g.page link and add a platform entry + a few reviews below.
 */

export const reviews: Review[] = [
	{
		// Near-identical wording to Kamil's Fixly review below — almost certainly
		// the same customer, posted on both platforms. Both are genuine listings,
		// kept as separate verified entries; only one is featured to avoid the
		// homepage reading as padded.
		author: 'K.',
		platform: 'oferteo',
		year: 2026,
		body: 'Z pełnym przekonaniem polecam współpracę z Panem Norbertem i jego ekipą. Wykonali u nas schody dywanowe ze szklaną balustradą i jesteśmy bardzo zadowoleni zarówno z przebiegu realizacji, jak i efektu. Od pierwszego kontaktu mogliśmy liczyć na profesjonalne podejście, fachowe doradztwo oraz świetną komunikację. Schody zostały wykonane z dużą starannością i dbałością o detale. Montaż przebiegł sprawnie, terminowo i bez żadnych problemów.',
	},
	{
		author: 'S.',
		platform: 'oferteo',
		year: 2025,
		featured: true,
		body: 'Nasze schody są naprawdę wizytówką naszego domu. Piękne, dopracowane w każdym szczególe, z zastosowaniem takich rozwiązań, aby były stabilne i trwałe. Świetny kontakt z Panem Norbertem, który doradził w każdej kwestii sprawił, że nasze schody są dokładnie takie o jakich marzyliśmy!',
	},
	{
		author: 'M. S.',
		platform: 'oferteo',
		year: 2022,
		featured: true,
		body: 'Rodzinna firma, tata i syn, tata ma złote ręce i widać, że drewno go kocha, syn ma super pomysły i dba o szczegóły. Bardzo polecam. Schody, podest i zabudowa antresoli wyglądają świetnie, wszystko dopracowane i dostosowane do naszych potrzeb.',
	},
	{
		author: 'M. D.',
		platform: 'oferteo',
		year: 2023,
		featured: true,
		body: 'Kontakt i współpraca na najwyższym poziomie. Szybki termin realizacji, rzetelny i uczciwy Pan Norbert wytłumaczy każdy etap od A do Z i podsunie pomysł. Ma człowiek fach w ręku i dużo wyobraźni jak wszystko połączyć w całość.',
	},
	{
		author: 'W. K.',
		platform: 'oferteo',
		year: 2023,
		featured: true,
		body: 'Bardzo polecam tę firmę. Doskonały kontakt z Usługodawcą, dokładne przeanalizowanie zamówienia, omówienie i pokazanie kolorów, próbek, katalogów. Propozycje różnych rozwiązań, sam montaż wykonany bardzo solidnie i sprawnie. Wszystko czyściutko i schludnie, cena konkurencyjna.',
	},
	{
		author: 'M. L.',
		platform: 'oferteo',
		year: 2022,
		body: 'Bardzo solidny człowiek. Instalował bardzo nietypowe schody i robota wykonana fachowo, solidnie, w miarę niedrogo, terminowo i szybko! Czyżby mityczny trójkąt fachowca jednak istniał?!',
	},
	{
		author: 'Kamil',
		platform: 'fixly',
		year: 2026,
		place: 'Czeladź',
		featured: true,
		body: 'Polecam współpracę z Panem Norbertem i jego ekipą. Wykonali u nas schody dywanowe ze szklaną balustradą. Całość została zrealizowana terminowo, bardzo starannie i z dużą dbałością o detale. Panowie byli otwarci na nasze sugestie i wszelkie zmiany w trakcie realizacji. Montaż przebiegł sprawnie i profesjonalnie, a kontakt z Panem Norbertem od początku do końca był wzorowy. Efekt końcowy w pełni spełnił nasze oczekiwania. Zdecydowanie polecam!',
	},
	{
		author: 'Kuba',
		platform: 'fixly',
		year: 2023,
		place: 'Olkusz',
		featured: true,
		body: 'Jesteśmy bardzo zadowoleni z wykonania schodów przez Pana Norberta. Solidna praca, wysoka jakość materiałów i precyzja wykonania sprawiły, że schody nie tylko spełniają nasze oczekiwania, ale również dodają uroku całemu pomieszczeniu. Dodatkowo Pan Norbert był otwarty na różne pomysły/propozycje z naszej strony, a i sam zaproponował ciekawe rozwiązania. Polecamy z czystym sumieniem!',
	},
	{
		author: 'Klaudia',
		platform: 'fixly',
		year: 2023,
		place: 'Ornontowice',
		body: 'Bardzo serdecznie polecam! Pełen profesjonalizm. Schody dywanowe ze szklaną balustradą wykonane bardzo staranie i terminowo.',
	},
	{
		author: 'S. B.',
		platform: 'oferteo',
		year: 2023,
		body: 'Porządne wykonanie elementów drewnianych, szybki i schludny montaż, pełen profesjonalizm począwszy od pomiarów, pomoc w projekcie i montaż. Jesteśmy bardzo zadowoleni z jakości i wyglądu wykonanych elementów.',
	},
	{
		author: 'D. K.',
		platform: 'oferteo',
		year: 2023,
		body: 'Świetny kontakt z Panem Norbertem, fachowe doradztwo oraz szybka realizacja zamówienia! Efekt końcowy przeszedł nasze oczekiwania.',
	},
	{
		author: 'P. L.',
		platform: 'oferteo',
		year: 2021,
		body: 'Polecam z całego serca! Świetna komunikacja, umiejętność dostosowania się do kupującego i jego życzeń. Wysoka jakość usług, dbałość o detale, bardzo dobre wykonanie belki, podestu, stopni i lamelowej balustrady oraz zabudowy antresoli. Dobór kolorów na próbkach, konsultacje na każdym etapie prac.',
	},
	{
		author: 'M. N.',
		platform: 'oferteo',
		year: 2023,
		body: 'Bardzo dobry kontakt i profesjonalne wykonanie schodów, wspaniały efekt. Polecam!',
	},
	{
		author: 'B. T.',
		platform: 'oferteo',
		year: 2023,
		body: 'Polecam, schody wykonane pięknie. Szybki i profesjonalny montaż.',
	},
	{
		author: 'H. D.',
		platform: 'oferteo',
		year: 2022,
		body: 'Super robota, schody eleganckie, cenowo konkurencyjnie.',
	},
	{
		author: 'K. K.',
		platform: 'oferteo',
		year: 2020,
		body: 'Z czystym sumieniem polecam, firma z pełnym zaangażowaniem realizuje wszystkie ustalenia z klientem. Wysoka jakość drewna. Cena adekwatna do wykonanej pracy.',
	},
	{
		author: 'J. R.',
		platform: 'oferteo',
		year: 2020,
		body: 'Szybki kontakt, sympatyczni Panowie, konkurencyjna cena i solidne wykonanie. Jesteśmy zadowoleni, jak najbardziej polecam.',
	},
	{
		author: 'P. Z.',
		platform: 'oferteo',
		year: 2020,
		body: 'Komunikatywność, całodobowa dostępność, szybki czas realizacji oraz praca wykonana bez żadnych zarzutów. Polecam.',
	},
];

export const findPlatform = (id: Review['platform']): ReviewPlatform | undefined =>
	platforms.find((platform) => platform.id === id);

export const featuredReviews = reviews.filter((review) => review.featured);

/** Total across every profile — exact, for arithmetic. Display via `displayCount`. */
export const totalReviewCount = platforms.reduce(
	(total, platform) => total + (platform.reviewCount ?? 0),
	0,
);
