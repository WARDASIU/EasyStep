# Zdjęcia realizacji — stan i zasady użycia

Handoff note. Every photo here has been viewed and named by hand from what is actually
in the frame. Read the caveats before using anything — four files carry conditions.

## Skąd to jest

Masters prepared from Paweł's own phone photographs: resized to ≤2560 px long edge,
JPEG q82, **EXIF/GPS stripped** (these are customers' homes). Full provenance —
original filename → new name → what is in the frame → why anything was rejected — is in
[`docs/photo-map.csv`](../../../docs/photo-map.csv).

Reject reasons and the AI quarantine live outside the repo, in
`C:\Users\warda\Desktop\EasyStep\PO OBROBCE\_*`. Nothing was deleted.

## Konwencja

```
src/assets/projects/<slug>/
    cover.jpg          ← hero, dokładnie jeden na projekt, zawsze ta nazwa
    <co-widac>.jpg     ← galeria: polski opis, ASCII, myślniki
```

Slug zaczyna się od kategorii, więc `src/data/kategorie.ts` może filtrować prefiksem:
`schody-drewniane-*`, `schody-na-beton-*`, `schody-z-konstrukcja-*`, `balustrady-*`,
`stoly-zywiczne-*`.

Słownictwo nazw galerii: `stopnica-detal`, `balustrada-detal`, `zabiegi-detal`,
`bieg-w-gore`, `bieg-widok-z-gory`, `widok-przez-prety`, `spocznik-*`, `klatka-*`.

## Jak się do nich odwoływać

Nigdy URL-em. W Markdownie ścieżka względna od pliku `.md`, walidowana przez `image()`:

```yaml
cover: "../../assets/projects/schody-z-konstrukcja-loft-dab-balustrada-pozioma/cover.jpg"
coverAlt: "Debowe stopnie na czarnej konstrukcji w dwukondygnacyjnym salonie"
```

W komponencie `.astro` zwykły import + `<Image>` / `<Picture>` z `astro:assets`.
Nigdy `<img>` — pomija optymalizację i wysyła master.

**Dokładnie jedno zdjęcie na stronie jest eager** (`loading="eager"` + `fetchpriority="high"`).
Reszta `loading="lazy"`. Szczegóły: skill `astro-image-performance`.

## ⚠️ Pliki z zastrzeżeniami

**Retusz AI — cała klatka przerysowana, ~1 Mpx zamiast ~4,9 Mpx.** Nadają się do
galerii, nie na `cover`. Warto kiedyś zastąpić kadrem z oryginału:

| Plik | Co usunięto |
|---|---|
| `schody-drewniane-bielone-prety-biale/bieg-widok-z-gory.jpg` | kciuk fotografa |
| `schody-drewniane-dab-bielony-balustrada-szklana-led/zabiegi-szklo-led.jpg` | osoba w kadrze |
| `schody-na-beton-dab-balustrada-pozioma/bieg-widok-boczny.jpg` | kartony i narzędzia |
| `schody-drewniane-dab-prety-szare/bieg-w-gore-prety.jpg` | instalacja hydrauliczna |

**Stoły — tło jest wygenerowane przez AI.** Blaty są prawdziwe (praca Pawła), ale pokoje
nie. Traktować jako **zdjęcia produktowe**, nie realizacje u klienta — czyli nie pisać
w opisie ani alt-texcie, że stół stoi w czyimś salonie. Docelowo skadrować ciasno na
blacie; przy okazji zniknie znaczek AI z prawego dolnego rogu. Rozdzielczość 864–1184 px
jest poniżej standardu mastera.

**`schody-z-konstrukcja-jesion-czarna-konstrukcja`** — źródłem jest WhatsApp, 777 px
szerokości. Świetny materiał, ale za mały na hero pełnej szerokości. Warto poprosić
Pawła o oryginały.

**`schody-z-konstrukcja-montaz`, `schody-na-beton-montaz-balustrady`** — stan surowy,
montaż w toku. Lepiej pasują do sekcji „jak pracujemy" niż do galerii realizacji.

## ⛔ Czego NIE używać

W `PO OBROBCE\_AI-NIE-PUBLIKOWAC` zostało 8 plików (`chatgpt-*`, `generated-*`) —
w całości wygenerowane stoły, które nie istnieją. **Nie wolno ich wciągać do repo ani
publikować.** Zostały tam celowo, jako zapis decyzji.

## Inwentarz

| Projekt | Kategoria | Zdjęć | Galeria (poza cover.jpg) |
|---|---|---|---|
| `balustrady-lamele-debowe` | balustrady | 2 | lamele-widok-przez.jpg |
| `schody-drewniane-balustrada-galezie-led` | schody-drewniane | 5 | balustrada-detal.jpg, bieg-w-gore-led.jpg, widok-na-salon.jpg, widok-z-gory-led.jpg |
| `schody-drewniane-balustrada-zygzak` | schody-drewniane | 4 | balustrada-detal.jpg, bieg-widok-z-gory.jpg, widok-na-parter.jpg |
| `schody-drewniane-biale-balustrada-kuta` | schody-drewniane | 6 | balustrada-kuta.jpg, bieg-schodow.jpg, spocznik-okno.jpg, stopnica-detal.jpg, widok-z-dolu-balustrada.jpg |
| `schody-drewniane-bielone-prety-biale` | schody-drewniane | 5 | bieg-widok-z-gory.jpg ⚠️, prety-biale-detal.jpg, widok-przez-prety.jpg, zabiegi-bielone-detal.jpg |
| `schody-drewniane-ciemne-prety-czarne` | schody-drewniane | 5 | bieg-prety-stalowe.jpg, bieg-w-gore.jpg, widok-przez-prety.jpg, zabiegi-oswietlone.jpg |
| `schody-drewniane-ciemny-dab-tralki-biale` | schody-drewniane | 2 | balustrada-spocznika.jpg |
| `schody-drewniane-ciemny-orzech-balustrada-stal` | schody-drewniane | 3 | balustrada-stalowa.jpg, zabiegi-detal.jpg |
| `schody-drewniane-dab-balustrada-geometryczna` | schody-drewniane | 1 | — |
| `schody-drewniane-dab-balustrada-szklana` | schody-drewniane | 1 | — |
| `schody-drewniane-dab-bielony-balustrada-szklana-led` | schody-drewniane | 5 | balustrada-szklana-detal.jpg, bieg-z-holu.jpg, zabiegi-szklo-led.jpg ⚠️, zabiegi-widok-z-gory.jpg |
| `schody-drewniane-dab-oswietlenie-led` | schody-drewniane | 3 | led-sciana-detal.jpg, widok-z-gory-led.jpg |
| `schody-drewniane-dab-prety-czarne` | schody-drewniane | 3 | balustrada-spocznika.jpg, zabiegi-detal.jpg |
| `schody-drewniane-dab-prety-szare` | schody-drewniane | 3 | bieg-w-gore-prety.jpg ⚠️, widok-z-gory.jpg |
| `schody-drewniane-dab-slupek-grafitowy` | schody-drewniane | 1 | — |
| `schody-drewniane-dab-tralki-toczone` | schody-drewniane | 3 | bieg-w-gore.jpg, tralki-detal.jpg |
| `schody-drewniane-wenge-azurowe-balustrada-stalowa` | schody-drewniane | 3 | bieg-z-korytarza.jpg, otwor-klatki.jpg |
| `schody-drewniane-wenge-balustrada-ciemna` | schody-drewniane | 2 | balustrada-detal.jpg |
| `schody-na-beton-czeresnia-balustrada-biala` | schody-na-beton | 3 | balustrada-biala.jpg, tralki-swietlik.jpg |
| `schody-na-beton-dab-balustrada-pozioma` | schody-na-beton | 4 | balustrada-spocznika.jpg, bieg-sciana-ceglana.jpg, bieg-widok-boczny.jpg ⚠️ |
| `schody-na-beton-dab-balustrada-szklana` | schody-na-beton | 3 | bieg-widok-z-gory.jpg, zabiegi-widok-z-gory.jpg |
| `schody-na-beton-dab-prety-stalowe` | schody-na-beton | 4 | bieg-gorny.jpg, prety-detal.jpg, wnetrze-widok.jpg |
| `schody-na-beton-dab-szary-balustrada-szklana` | schody-na-beton | 2 | klatka-widok-z-gory.jpg |
| `schody-na-beton-dab-tralki-biale-niebieska-sciana` | schody-na-beton | 2 | klatka-swietlik.jpg |
| `schody-na-beton-mahon-balustrada-biala` | schody-na-beton | 2 | widok-z-gory.jpg |
| `schody-na-beton-montaz-balustrady` | schody-na-beton | 1 | — |
| `schody-z-konstrukcja-ciemny-dab-led` | schody-z-konstrukcja | 4 | bieg-widok-z-gory.jpg, stopnie-detal.jpg, zabiegi-widok-z-gory.jpg |
| `schody-z-konstrukcja-dab-balustrada-drewniana` | schody-z-konstrukcja | 1 | — |
| `schody-z-konstrukcja-dab-balustrada-szklana` | schody-z-konstrukcja | 1 | — |
| `schody-z-konstrukcja-jesion-czarna-konstrukcja` | schody-z-konstrukcja | 6 | balustrada-detal.jpg, bieg-azurowy.jpg, konstrukcja-detal.jpg, spocznik-widok-z-gory.jpg, widok-boczny.jpg |
| `schody-z-konstrukcja-loft-dab-balustrada-pozioma` | schody-z-konstrukcja | 3 | balustrada-pozioma-detal.jpg, wnetrze-antresola.jpg |
| `schody-z-konstrukcja-montaz` | schody-z-konstrukcja | 1 | — |
| `schody-z-konstrukcja-wenge-loft` | schody-z-konstrukcja | 1 | — |
| `stoly-zywiczne-dab-zywica-niebieska` | stoly-zywiczne | 4 | ujecie-boczne.jpg, ujecie-pionowe.jpg, wersja-wieksza.jpg |
| `stoly-zywiczne-stol-jadalniany` | stoly-zywiczne | 1 | — |
| `schody-na-beton-zygzak-czarna-balustrada` | schody-na-beton | 5 | balustrada-zygzak-detal.jpg, bieg-widok-boczny.jpg, spocznik-widok.jpg, zabiegi-widok.jpg |
| `schody-z-konstrukcja-jesion-prety-krzyz` | schody-z-konstrukcja | 7 | bieg-widok-z-dolu.jpg, stezenie-detal.jpg, bieg-widok-z-gory.jpg, balustrada-poziom-detal.jpg, slupek-narozny-detal.jpg, bieg-przy-oknie.jpg |
| `schody-drewniane-prety-poziome-parkiet` | schody-drewniane | 2 | balustrada-widok.jpg |
| `schody-drewniane-biale-tralki-led` | schody-drewniane | 20 | porecz-detal.jpg, led-detal.jpg, bieg-widok.jpg, tralki-detal.jpg, stopien-detal.jpg, bieg-pelny.jpg, wnetrze-widok.jpg, i in. |
| `schody-drewniane-czarne-stopnice-lesny-mural` | schody-drewniane | 10 | bieg-schodzacy.jpg, bieg-widok.jpg, zabiegi-detal.jpg, lampa-mural.jpg, mural-detal.jpg, i in. |
| `schody-drewniane-ciemna-rama-szklana` | schody-drewniane | 4 | bieg-widok.jpg, bieg-parter.jpg, balustrada-detal.jpg |
| `schody-drewniane-jasny-dab-zygzak-szklo` | schody-drewniane | 8 | zabiegi-widok.jpg, szafka-podswietlona.jpg, stopien-detal.jpg, wspornik-detal.jpg, i in. |
| `schody-z-konstrukcja-lamele-szklo` | schody-z-konstrukcja | 3 | bieg-widok.jpg, lamele-widok.jpg |
| `schody-drewniane-jasny-dab-szklo-budowa` | schody-drewniane | 7 | bieg-widok.jpg, zabiegi-widok.jpg, bieg-widok-2.jpg, i in. |
| `schody-drewniane-biale-linki-stalowe` | schody-drewniane | 2 | bieg-detal.jpg |
| `schody-drewniane-czarne-prety-led` | schody-drewniane | 9 | balustrada-detal.jpg, spocznik-okno.jpg, led-detal.jpg, i in. |
| `schody-drewniane-biale-tralki-frezowane` | schody-drewniane | 13 | narozny-slupek.jpg, slupek-detal.jpg, bieg-widok.jpg, bieg-pelny.jpg, i in. |
| `stoly-zywiczne-stol-jadalniany-dab-czarne-nogi` | stoly-zywiczne | 2 | widok-od-okna.jpg |

Ostatnie 13 wierszy to nowa partia z sierpnia 2026 (112 zdjęć od Pawła, 90 zaakceptowanych do
12 projektów realizacji, plus jeden dębowy stół jadalniany dodany jako osobna realizacja pod
`stoly-zywiczne`). Reszta odrzutów została odrzucona. Provenance jak zawsze w
`docs/photo-map.csv`.

**Historia `balustrady-detale-wnetrza` (usunięta).** Pierwotnie wrzuciłem tu 7 zdjęć drewnianych
elementów, które nie pasowały do żadnej kategorii wprost: ościeżnicę drzwiową, dwa parapety, dwie
wiszące półki narożne i stół jadalniany. Po przeglądzie użytkownik zdecydował zostawić tylko stół
— reszta (ościeżnica, parapety, półki) wróciła do `_ODRZUCONE` w CSV, a stół (lity dąb, **nie**
żywiczny) przeniesiony do `stoly-zywiczne-stol-jadalniany-dab-czarne-nogi` jako pełnoprawna
realizacja, nie galeria detali. Z pierwotnych odrzutów nadal **nie** użyto: 8 zdjęć elewacji domu
z bali (`dom-drewniany-*` — nie wiadomo, czy to w ogóle robota Pawła) i 3 zdjęcia surowych schodów
bez balustrady w trakcie budowy (`schody-surowe-*`).

## Które publikować

48 folderów to za dużo — runbook celuje w 8–15 realizacji. Wszystkie zdjęcia zostają
w repo, ale wpisy Markdown warto napisać najpierw dla tych, obejrzanych i ocenionych
pod kątem tego, co widać w kadrze:

**Najmocniejsze:** `schody-z-konstrukcja-loft-dab-balustrada-pozioma` ·
`schody-drewniane-balustrada-galezie-led` · `schody-drewniane-dab-bielony-balustrada-szklana-led` ·
`schody-z-konstrukcja-jesion-czarna-konstrukcja` · `schody-drewniane-czarne-stopnice-lesny-mural` ·
`schody-drewniane-biale-tralki-led` · `schody-drewniane-jasny-dab-zygzak-szklo`

**Dalej:** `schody-drewniane-biale-balustrada-kuta` · `schody-drewniane-balustrada-zygzak` ·
`schody-drewniane-ciemne-prety-czarne` · `schody-z-konstrukcja-ciemny-dab-led` ·
`schody-na-beton-dab-prety-stalowe` · `schody-drewniane-bielone-prety-biale` ·
`schody-drewniane-dab-oswietlenie-led` · `schody-drewniane-wenge-azurowe-balustrada-stalowa` ·
`schody-drewniane-czarne-prety-led` · `schody-drewniane-biale-tralki-frezowane` ·
`schody-na-beton-zygzak-czarna-balustrada` · `schody-z-konstrukcja-jesion-prety-krzyz`

Foldery z jednym lub dwoma zdjęciami nie udźwigną własnej strony realizacji — nadają się do
zbiorczej galerii kategorii.

## Czytelność białego tekstu na Hero

Pierwsze podejście — ręcznie wybierać ciemniejsze zdjęcia pod hero i trzymać ich kopie w
`src/assets/hero-candidates/` — porzucone. Niezawodne rozwiązanie jest w CSS, nie w doborze
zdjęć: `Hero.astro` ma teraz stały, płaski przyciemniający overlay na całym kadrze
(`bg-black/20`) plus mocniejszy gradient skupiony tam, gdzie faktycznie siedzi napis
(`from-black/85 via-black/25`). Działa identycznie dla każdego zdjęcia w karuzeli, więc
dobór zdjęć do `heroProjects` nie musi już uwzględniać jasności tła — liczy się tylko, czy
to dobra, reprezentatywna fotografia realizacji.
