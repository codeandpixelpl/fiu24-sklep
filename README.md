# FIU24 Farmacja i Uroda: prototyp sklepu internetowego

Klikalny prototyp sklepu w HTML, CSS i JavaScript, bez serwera i bazy danych.
Koszyk, ulubione i zamówienie działają w przeglądarce (localStorage). Płatność to atrapa.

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
