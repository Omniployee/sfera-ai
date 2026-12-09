# Umiejętności człowieka a wyniki AI

Strona porównuje wyniki systemów AI w badaniach z wynikami najlepszych ludzi w różnych umiejętnościach. Każda liczba pochodzi z badania i ma źródło.

- `index.html`, `styl.css`, `app.js`: strona
- `dane.js`: **wszystkie dane** (umiejętności, wyniki, źródła). Tylko ten plik edytuje się przy dodawaniu wyników.
- `vendor/`: biblioteka three.js r128 (licencja MIT), dołączona lokalnie, żeby strona nie zależała od zewnętrznych serwerów
- `.github/ISSUE_TEMPLATE/`: formularz zgłoszeń dla odwiedzających

---

# Instrukcja: publikacja na GitHub Pages (za darmo)

Zajmie to ok. 15 minut. Potrzebny jest tylko komputer z przeglądarką.

## 1. Załóż konto GitHub

1. Wejdź na https://github.com/signup i załóż konto (e-mail, hasło, nazwa użytkownika).
2. **Nazwa użytkownika (login) będzie widoczna w adresie strony**, np. `https://twoj-login.github.io/sfera/`. Jeśli nie chcesz, żeby było tam Twoje nazwisko, wybierz neutralny login.
3. Potwierdź adres e-mail kodem, który przyjdzie w wiadomości.

## 2. Utwórz repozytorium (folder na stronę)

1. Po zalogowaniu kliknij **+** w prawym górnym rogu → **New repository**.
2. **Repository name**: `sfera` (albo inna nazwa; będzie częścią adresu).
3. Zaznacz **Public** (darmowe GitHub Pages wymaga repozytorium publicznego).
4. **Nie** zaznaczaj „Add a README file”. Kliknij **Create repository**.

## 3. Wgraj pliki strony

1. Rozpakuj `strona.zip` na swoim komputerze.
2. Na stronie pustego repozytorium kliknij link **uploading an existing file**.
3. Przeciągnij do okna przeglądarki **zawartość** rozpakowanego folderu: `index.html`, `styl.css`, `app.js`, `dane.js`, `README.md` i folder `vendor`.
4. Na dole kliknij **Commit changes**.

## 4. Dodaj formularz zgłoszeń

Folder `.github` jest ukryty w systemie, więc najprościej utworzyć go ręcznie:

1. W repozytorium kliknij **Add file** → **Create new file**.
2. W polu nazwy wpisz dokładnie: `.github/ISSUE_TEMPLATE/zgloszenie.yml` (ukośniki same utworzą foldery).
3. Otwórz plik `.github/ISSUE_TEMPLATE/zgloszenie.yml` z rozpakowanego folderu w Notatniku (na Macu: TextEdit), skopiuj całość i wklej.
4. Kliknij **Commit changes…** → **Commit changes**.
5. Powtórz dla pliku `.github/ISSUE_TEMPLATE/config.yml` (jedna linijka: `blank_issues_enabled: false`).

## 5. Włącz GitHub Pages

1. W repozytorium wejdź w **Settings** → w menu po lewej **Pages**.
2. **Source**: *Deploy from a branch*. **Branch**: `main`, folder `/ (root)` → **Save**.
3. Po 1–3 minutach na górze tej strony pojawi się adres, np. `https://twoj-login.github.io/sfera/`. To jest publiczny adres strony.

## 6. Włącz przycisk zgłoszeń na stronie

1. W repozytorium kliknij plik `dane.js` → ikona ołówka (**Edit**).
2. Znajdź linijkę `repo: "",` i wpisz swój login i nazwę repozytorium, np. `repo: "twoj-login/sfera",`
3. **Commit changes**. Po minucie na stronie, w sekcji „Zaproponuj umiejętność lub wynik”, pojawi się przycisk.

---

# Moderacja zgłoszeń

- Zgłoszenia trafiają do zakładki **Issues** w repozytorium. GitHub wysyła powiadomienie e-mailem.
- **Kolejka jest publiczna** (każdy widzi zgłoszenia na GitHubie), ale na stronie nic się nie pojawia, dopóki sam nie dopiszesz wyniku do `dane.js`.
- Dla każdego zgłoszenia:
  1. Otwórz link do źródła i sprawdź, czy liczby AI i ludzi są tam naprawdę oraz z kim porównano AI.
  2. Jeśli się zgadza: dopisz wynik do `dane.js` (albo poproś Claude o przygotowanie gotowego wpisu), a potem zamknij zgłoszenie przyciskiem **Close issue** z krótkim komentarzem.
  3. Jeśli się nie zgadza: zamknij jako **Close as not planned** i napisz krótko dlaczego.
- Strzałkę dostaje tylko wynik porównany z **najlepszymi ludźmi**. Pozostałe trafiają do szarej listy.

## Jak wygląda wpis w `dane.js`

Wynik ze strzałką (porównanie z najlepszymi):

```js
{ data: "2026-07", w: 1.00, rola: "najnowszy", status: "ok",
  ai: { pl: "opis wyniku AI", en: "AI result" },
  ludzie: { pl: "wynik najlepszych ludzi", en: "best humans' result" },
  obl: "42 ÷ 42 = 1,00", src: ["klucz_zrodla"] }
```

- `w` = wynik AI ÷ wynik najlepszych ludzi. Nowy najnowszy wynik dostaje `rola: "najnowszy"`, a poprzedni zmień na `rola: "wczesniej"`.
- Umiejętność bez porównania z najlepszymi ludźmi dostaje znak w sekcji `ZNAKI` na końcu pliku: `przedzial` (test w %, z granicami lo = wynik AI ÷ 100, hi = wynik AI ÷ wynik grupy), `poza`, `wewnatrz`, `powierzchnia` albo `szary`.
- Źródło dopisz w sekcji `ZRODLA` na górze pliku: `klucz: { t: "Tytuł", u: "https://..." }`.
- Zmień `dataDanych` w `KONFIG` na dzień aktualizacji.
