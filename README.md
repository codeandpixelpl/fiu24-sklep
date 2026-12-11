# FIU24 Farmacja i Uroda: prototyp sklepu internetowego

Klikalny prototyp sklepu w HTML, CSS i JavaScript, bez serwera i bazy danych.
Koszyk i zamówienie działają w przeglądarce (sessionStorage), a ulubione w localStorage. Płatność to atrapa.

## Podgląd lokalny

Z tego katalogu:

```bash
python3 -m http.server 8000
```

Potem w przeglądarce `http://localhost:8000/`.

## Mapa stron

| Plik | Strona |
|---|---|
| `index.html` | strona główna |
| `kategoria.html` | lista produktów: `?k=<kategoria>`, `?promo=1` (promocje), `?krotkie=1` (krótkie daty), `?q=<fraza>` (wyszukiwanie); bez parametru cała oferta |
| `produkt.html` | karta produktu |
| `koszyk.html` | koszyk |
| `zamowienie.html` | dane, dostawa i płatność |
| `platnosc.html` | atrapa płatności |
| `potwierdzenie.html` | potwierdzenie z numerem zamówienia |
| `ulubione.html` | ulubione |
| `konto.html` | atrapa konta |
| `o-nas.html`, `kontakt.html` | strony informacyjne |
| `program-lojalnosciowy.html` | program lojalnościowy (zasady przykładowe) |
| `regulamin.html`, `polityka-prywatnosci.html`, `zwroty.html` | strony prawne |

## Struktura

- `css/sklep.css`: sekcje stron
- `styleguide/`: tokeny (`tokens.css`), komponenty (`components.css`) i font Manrope ładowany lokalnie (`fonts.css`, `fonts/`)
- `js/produkty.js`: produkty z ofert Allegro sprzedawcy; `js/sklep.js`: nawigacja, koszyk, zamówienie
- `img/`: banery, sceny i ikony; `assets/`: zdjęcia produktów i formularz odstąpienia (PDF)

## Do wdrożenia

Przykładową kartę z opisem można obejrzeć pod `produkt.html?id=18740685206` (Tisane Classic, pomadka 4,3 g). Opis i parametry znajdują się w osobnej sekcji na pełną szerokość pod galerią i panelem zakupowym. Opis jest domyślnie rozwinięty i zawiera wprowadzenie, korzyści, wybrane składniki oraz sposób użycia. Własne opracowanie na podstawie [informacji producenta Farmapol](https://farmapol.pl/produkt/tisane-classic-pomadka-blister/), sprawdzonych 11.12.2026. Treść do akceptacji klienta; nie zastępuje pełnego składu INCI z opakowania. Dane znajdują się w polu `opis` wybranego produktu w `js/produkty.js`.

Teksty oznaczone na stronie jako brak treści czekają na klienta. Przede wszystkim:

- opisy ofert i stany magazynu (eksport od klienta),
- progi i wysokość rabatów ilościowych, próg darmowej dostawy, daty ważności w „Krótkich datach” (na stronie są przykłady),
- hasła banerów i reklam marek (nasze propozycje do potwierdzenia),
- asortyment i rodzaje produktów, w tym decyzja o lekach,
- konto klienta w pierwszej wersji sklepu (na razie atrapa),
- zasady programu lojalnościowego: punkty za złotówkę (na stronie 1 zł = 1 pkt), wartość punktów przy wymianie, ważność, regulamin programu.

Ceny dostawy, sposoby płatności i zamówienie działają jako prototyp. Bramkę płatności i wysyłkę zamówień podłącza wdrożenie.

## Prywatność (RODO)

Strona nie ładuje zasobów z zewnętrznych serwerów i nie śledzi odwiedzających. Font jest lokalny.
Strony płatności i potwierdzenia mają `noindex` celowo: to kroki zamówienia, nie treść do wyszukiwarki.
Treść polityki prywatności, regulaminu i klauzul przy formularzach (zamówienie, newsletter, konto) zatwierdza klient jako administrator danych.


## Wyszukiwarka i koszyk — 8.12.2026

- Podpowiedzi od 2 znaków: zdjęcie, nazwa, cena i link do wszystkich wyników. Obsługa strzałek, Enter, Escape, Tab i kliknięcia poza panelem. Dopasowanie wielu słów w dowolnej kolejności, bez rozróżniania polskich znaków i wielkości liter, wspólne z listą wyników.
- Dodawanie: spinner → potwierdzenie, animowana ikona koszyka i blokada ponownych kliknięć oraz przejścia do koszyka/zamówienia przez 850 ms. Zapis następuje od razu; interfejs odblokowuje się także po błędzie zapisu. Animacje respektują ograniczenie ruchu w systemie.
- Koszyk pokazuje rabaty za kolejne sztuki z dokładnym kosztem zwiększenia ilości, produkty uzupełniające i produkt pozwalający uzyskać darmową dostawę (gdy taka pojedyncza propozycja istnieje). Propozycje i kwoty odświeżają się po zmianie zawartości. Rekomendacje obejmują kosmetyki, higienę, chemię gospodarczą oraz dom i ogród.
- Pusty koszyk pozostaje pusty, bez automatycznych pozycji demonstracyjnych. Próg 99 zł i rabaty 5% / 10% pozostają przykładami do potwierdzenia z klientem.

### Test przeglądarkowy

Wymagany Node.js i lokalna instalacja `playwright` (lub `playwright-core` z zainstalowaną przeglądarką Chromium). Skrypt nie dodaje zależności do prototypu. Uruchom serwer z katalogu repozytorium:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

W drugim terminalu, z katalogu repozytorium:

```bash
PLAYWRIGHT_MODULE=/bezwzgledna/sciezka/do/node_modules/playwright node tests/store-smoke.cjs
```

Opcjonalne zmienne: `BASE_URL` (domyślnie `http://127.0.0.1:8765`), `CHROMIUM_PATH` (plik wykonywalny przeglądarki), `SCREENSHOT_DIR` (istniejący katalog na zrzuty). Test sprawdza autocomplete, klawiaturę, wielokrotne kliknięcia, rabaty, dostawę, rekomendacje, pusty koszyk, zachowanie sesji, zamówienie, widoki 320/390 px i ograniczenie ruchu.
