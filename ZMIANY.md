# Santhome Studio — zmiany z 29 grudnia 2026

Prace wykonano lokalnie w projekcie React i Vite. Treści w Sanity, uprawnienia CORS i publiczna strona pozostały bez zmian. Wersja produkcyjna znajduje się w katalogu `dist`.

## Wygląd i obsługa

- Zachowano logo, główne teksty, opisy zespołu i opinie. Wprowadzono tło w kolorze kości słoniowej, ciemniejszą terakotę i lokalne fonty Cormorant Garamond oraz Manrope.
- Dwie wygenerowane w ImageGen wizualizacje domu i salonu zastąpiły zewnętrzne zdjęcia banera. W katalogu `src/assets` znajdują się warianty WebP na telefon i komputer. Są to ilustracje banera, osobne od realizacji pracowni.
- Baner ma łagodne przenikanie zdjęć, delikatne zbliżenie, strzałki i gest przesunięcia. Baner i opinie zmieniają się na życzenie. Strona uwzględnia ustawienie ograniczenia ruchu w systemie.
- Poprawiono układ na wąskich ekranach, kontrast, widoczność fokusu, obsługę klawiaturą i zamykanie menu klawiszem Escape. Dodano skrót do treści i ustawiono język polski w HTML.
- Zewnętrzne zastępcze obrazki zespołu zastąpiono inicjałami. Usunięto puste odnośniki do mediów społecznościowych, polityki prywatności i regulaminu, które prowadziły wyłącznie do `#`.
- Usunięto nieużywane już pakiety Bootstrap i React Bootstrap oraz dodatkowy arkusz Bootstrap z CDN. Style znajdują się w `src/index.css` i `src/App.css`.

## Portfolio i Sanity

- Kategorie w menu oraz w portfolio prowadzą do tych samych filtrów. Domyślnie widać wszystkie opublikowane projekty w kolejności alfabetycznej. Lista pokazuje do dziewięciu pozycji na stronę.
- Adres URL przechowuje filtr i numer strony. Przycisk powrotu ze szczegółów przywraca wybrany widok. Wejście bezpośrednio przez adres projektu daje powrót do wszystkich prac.
- Dodano komunikaty dla ładowania, błędu i pustej listy oraz ponowienie zapytania. Nieistniejący projekt ma osobny widok 404.
- Klient pobiera wyłącznie potrzebne pola opublikowanych projektów, bez tokena. Identyfikator projektu jest sprawdzany i przekazywany jako parametr GROQ. Zapytania są anulowane po opuszczeniu widoku.
- Miniatury mają warianty dostosowane do rozmiaru ekranu i są wczytywane w miarę przewijania. Błędne zdjęcie nie blokuje galerii. Pełny opis jest dostępny w szczegółach.

## Formularz, prywatność i bezpieczeństwo

- Zachowano dotychczasowe konto FormSubmit, CAPTCHA i pole antyspamowe. Dodano limity długości, kontrolę pustych wpisów, blokadę kolejnego kliknięcia podczas wysyłania oraz informację o przekazaniu danych do FormSubmit. Po wysłaniu formularz kieruje do sekcji kontaktu w bieżącej domenie.
- Mapa Google ładuje się po kliknięciu. Baner, logo i fonty są serwowane lokalnie.
- Zaktualizowano zależności wskazane w audycie npm. W `.gitignore` uwzględniono pliki środowiskowe. Nie należy dodawać sekretów do kodu przeglądarki ani zmiennych `VITE_*`.
- W `public/.htaccess` dodano Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy i Permissions-Policy. Podgląd produkcyjny Vite korzysta z tych samych ustawień. Na Apache potrzebna jest obsługa `.htaccess`, `mod_rewrite` i `mod_headers`. Inny hosting wymaga ustawienia nagłówków i obsługi tras SPA w swojej konfiguracji.

## Wyniki kontroli

| Sprawdzenie | Wynik |
| --- | --- |
| `npm run lint` | Bez błędów. Przed zmianami występowało 14 błędów. |
| `npm test` | 5 z 5 testów zaliczonych. Obejmują stronicowanie, kategorie, adresy powrotu, nieprawidłowe identyfikatory i referencje obrazów. |
| `npm run build` | Kompilacja zakończona pomyślnie. |
| `npm audit` | Po aktualizacji 0 zgłoszonych podatności. Przed zmianami było 5. |
| Sanity | Odczyt czterech projektów, szczegółów, brakującego projektu i odpowiedzi serwera zdjęć. Bez zapisu do bazy. |
| Przeglądarka | Sprawdzono komputer i szerokości mobilne od 320 do 412 px, menu, zmianę slajdu i opinii, filtry, widok „Serce domu”, powrót, pustą kategorię, błąd pobierania, blokadę pustego formularza i ładowanie mapy na żądanie. |
| Nagłówki | Potwierdzono odpowiedź HTTP podglądu produkcyjnego. Nie sprawdzano konfiguracji aktywnego hostingu. |

## Uruchomienie lokalne

W katalogu `santhome_studio` uruchom `npm run dev` i otwórz [localhost:5173](http://localhost:5173/). Na nowej kopii zainstaluj zależności przez `npm ci`. Aby sprawdzić wersję produkcyjną, zatrzymaj serwer deweloperski, wykonaj `npm run build`, a następnie `npm run preview`. Oba tryby korzystają z portu 5173. Potwierdzono zgodę Sanity na adresy `http://localhost:5173` i `https://santhomestudio.pl`. Adres testowy `http://127.0.0.1:4174` otrzymał odmowę CORS.

## Przed publikacją

1. Potwierdź odbiorcę FormSubmit w `src/components/AppContact.jsx`. Ustawiono tam dotychczasowy adres Gmail, a na stronie widnieje `biuro@santhomestudio.pl`. Adres w akcji formularza jest publiczny. Nie wysyłano próbnej wiadomości ani nie potwierdzono aktywacji skrzynki i przekierowania po wysyłce.
2. Zweryfikuj dane zespołu, opinie, telefony, przykładowy adres w Warszawie oraz lokalizację na mapie. Współrzędne osadzonej mapy nie odpowiadają adresowi w stopce. Uzupełnij docelowe linki do profili i dokumentów.
3. W Sanity widoczne są „Serce domu” i trzy wpisy testowe w kategorii „Wnętrze”. Pozostałe kategorie są puste. O publikacji wpisów decydujesz w Sanity Studio.
4. Przy wdrożeniu pod własną domeną sprawdź konfigurację hostingu, w tym odświeżanie adresów `/project/…` i nagłówki HTTP.

## Aktualizacja po publikacji na GitHub Pages

GitHub Pages udostępnia stronę w katalogu [santhome_studio](https://zimson13.github.io/santhome_studio/). Wcześniejsza kompilacja odwoływała się do skryptu, arkusza stylów i ikony w katalogu głównym domeny. Zwracały tam 404, więc przeglądarka nie uruchamiała Reacta. Poprawiono też pisownię nazwy repozytorium w polu `homepage`.

- `npm run deploy` automatycznie wykonuje `npm run build:pages` i publikuje zawartość `dist-pages` na gałęzi `gh-pages`. Ścieżka bazowa pochodzi z pola `homepage` w `package.json`. Samo wysłanie kodu na `main` nie uruchamia tego skryptu.
- Aby obejrzeć tę wersję lokalnie, zatrzymaj poprzedni serwer na porcie 5173, uruchom `npm run build:pages` oraz `npm run preview:pages` i otwórz [podgląd Pages](http://localhost:5173/santhome_studio/).
- Dla GitHub Pages trasy projektów mają postać `/santhome_studio/#/project/…`. Odświeżenie otwiera plik główny aplikacji. Logo, ikona i powrót z formularza korzystają z właściwego katalogu. GitHub Pages nie korzysta z apache'owego pliku `.htaccess`.
- `npm run build` nadal przygotowuje `dist` dla głównego katalogu własnej domeny z adresami `/project/…`.

## Zespół i kontakt — dwie osoby

- Usunięto Annę Nowak ze wspólnej listy w `src/team.js`. W obu sekcjach pozostają Weronika Filus i Piotr Wiśniewski.
- W sekcji „Poznaj nasz zespół” profile zajmują dwie równe kolumny. Do 640 px wyświetlają się jeden pod drugim.
- Karty Weroniki i Piotra w sekcji „Kontakt” są obok siebie nad „Napisz do nas” i formularzem. Na ekranach do 640 px karty układają się jedna pod drugą. Do 960 px formularz znajduje się pod danymi biura. Dane kontaktowe i ustawienia formularza pozostały bez zmian.
- Sprawdzono lokalny układ w Edge na dwunastu szerokościach od 320 do 1440 px, w tym po obu stronach progów 640 i 960 px. Kompilacja GitHub Pages, lint i pięć testów projektu zakończyły się powodzeniem.
