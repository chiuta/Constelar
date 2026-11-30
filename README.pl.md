# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.5 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna (2.0.1). Dostawcy AI i WebLLM nie zostali sprawdzeni na prawdziwych serwerach w trakcie tego przeglądu.

**Offline:** częściowo. Aplikacja i prosty silnik lokalny działają offline po pierwszej wizycie; modele WebLLM są pobierane jednokrotnie, a każdy inny dostawca AI wymaga połączenia z siecią.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Towarzysze AI z prawdziwą pamięcią, przechowywaną lokalnie w przeglądarce, w jednym pliku HTML.

**Działająca aplikacja:** https://chiuta.github.io/Constelar/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Constelar to aplikacja (opcjonalnie PWA), w której tworzysz jednego lub więcej „towarzyszy” AI (rodzina, przyjaciel, związek romantyczny, opowieść / odgrywanie ról), każdego z własną osobowością, kontekstem i własną pamięcią przedstawioną jako konstelacja. Dane pozostają w przeglądarce; nic nie opuszcza urządzenia, chyba że wybierzesz zewnętrznego dostawcę AI lub pobierzesz model WebLLM. Aplikacja jest przeznaczona dla dorosłych i nie zastępuje relacji międzyludzkich ani terapii (uwaga w aplikacji).

## Funkcje

- **Mapa powiązań (2.0)**: na karcie Pamięć przełącznik „Orbity / Mapa powiązań” pokazuje wspomnienia jako gwiazdy i konstelacje według `#tagów` wpisanych w tekście (np. „uwielbia #muzykę”); wyszukiwanie, filtry według kategorii i konstelacji, **zapisane sceny** (dla każdego towarzysza) oraz **eksport do obrazu PNG**. Tagi istnieją tylko w tekście wspomnienia, lokalnie; nowe ciągi znaków są przetłumaczone na wszystkie 8 języków.
- Wielu towarzyszy: imię, rodzaj relacji, cechy, kontekst / historia, własny dostawca AI lub globalny; przycisk losowego generowania towarzysza.
- Dwie karty dla każdego towarzysza: **Czat** i **Pamięć**. Pamięć ma trzy kategorie: *Stała*, *Rozwijająca się*, *Odkryta* (ostatnia z opcjonalnym automatycznym wyodrębnianiem), wyświetlane jako gwiazdy, w które można stuknąć, aby zobaczyć szczegóły.
- Dostawcy AI w Ustawieniach: WebLLM (model uruchamiany w karcie przez WebGPU, pobierany jednokrotnie, warianty 1B / 3B / 8B), Anthropic (Claude), zgodni z OpenAI (ustawienia wstępne Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama), Pollinations (bez konta), natywny Gemini Nano w Chrome oraz prosty silnik lokalny oparty na regułach (to nie jest sieć neuronowa; w czacie jest tak oznaczony).
- „Test połączenia”, przypomnienie „To AI” w konfigurowalnym odstępie (minuty; 0 = wyłączone), czytanie odpowiedzi na głos (speechSynthesis).
- Lokalne wyodrębnianie faktów z wiadomości (preferencje, lęki, bliskie osoby i zwierzęta, zawód, miejsce zamieszkania) w 8 językach, wyświetlane w „Odkryta”.
- Podsumowanie rozmowy („Przegląd rozmowy”, obliczane lokalnie na podstawie częstości słów) i eksport rozmowy.
- Eksport / import wszystkich danych (⇩ / ⇧).
- Przycisk „Kopiuj wiadomość” (⧉) przy każdej wiadomości; szkice w polu wiadomości są zachowywane dla każdego towarzysza (także po ponownym załadowaniu).
- Zasoby kryzysowe dostępne z paska bocznego oraz okno dialogowe bezpieczeństwa po wykryciu niektórych wyrażeń.
- Menu „Udostępnij” (link, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- Interfejs w 8 językach: angielski, rumuński, francuski, włoski, hiszpański, portugalski, niemiecki, węgierski.

## Instrukcja użytkownika

1. Otwórz stronę i naciśnij „+ Nowy towarzysz” (lub „+ Stwórz swojego pierwszego towarzysza”).
2. Wpisz imię, rodzaj relacji, cechy i kontekst; wybierz dostawcę AI („Jak w Ustawieniach (globalny)” lub innego), następnie „Utwórz”.
3. Na karcie **Czat** napisz wiadomość i naciśnij „Wyślij” lub `Enter` (`Shift+Enter` dla nowej linii).
4. Na karcie **Pamięć** dodawaj wspomnienia przyciskiem „+” w kategoriach Stała / Rozwijająca się / Odkryta.
5. Aby używać prawdziwej AI, otwórz ⚙ (Ustawienia AI), wybierz „Dostawca”, wprowadź klucz API (oraz, w razie potrzeby, „Base URL” / „Model”), użyj „Test połączenia”, następnie „Zapisz”. Dla WebLLM naciśnij „Pobierz i uruchom model”.
6. Zmień język przyciskiem 🌐 lub z listy „Język” w Ustawieniach.
7. Zapisz dane przez ⇩ (eksport) i przywróć je przez ⇧ (import).
8. `Esc` zamyka okna modalne. ℹ otwiera „O Constelar” oraz warunki/prywatność.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage`, klucz `constelar_state_v1` (towarzysze, wspomnienia, rozmowy i ustawienia; bez klucza API). Klucz API pozostaje w `sessionStorage` do zamknięcia tej karty lub jest przechowywany zaszyfrowany w sejfie haseł, gdy go włączysz. Niewysłane szkice wiadomości używają `constelar_drafts_v1` i są usuwane po wysłaniu. Aplikacja testuje `localStorage` i ostrzega, jeśli jest niedostępny. Bez plików cookie.
- **Serwery, z którymi następuje kontakt, tylko na Twoje żądanie:**
  - wybrany dostawca AI: `api.anthropic.com`, `api.openai.com` lub inny Base URL (w tym `openrouter.ai` w ustawieniach wstępnych), przy czym wiadomości i klucz są wysyłane bezpośrednio z przeglądarki;
  - `text.pollinations.ai`, jeśli wybierzesz Pollinations (aplikacja jednokrotnie prosi o zgodę) — To klasyczne anonimowe API Pollinations: ograniczone według IP, bez gwarancji dostępności; nowsze `gen.pollinations.ai` wymaga klucza.
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (biblioteka modelu `.wasm`, przypięty commit, weryfikowana przez SHA-256 SRI) oraz `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) dla wag wybranego modelu (bez przypiętego hasha), jeśli używasz WebLLM (sama biblioteka `@mlc-ai/web-llm@0.2.84` znajduje się w `vendor/`);
  - linki do `iasp.info` (zasoby kryzysowe) i przyciski „Udostępnij” otwierają się tylko po kliknięciu.
- Bez analityki. Strona ma politykę CSP (meta), z `script-src` według hasha SHA-256 dla własnego skryptu (bez `'unsafe-inline'`); `connect-src` zezwala na `https:`, ponieważ URL dostawcy zgodnego z OpenAI wybiera użytkownik. Nazwy modeli w ustawieniach wstępnych (Groq, OpenRouter, Together, Mistral itd.) często się zmieniają i nie dało się ich zweryfikować dnia 11.10.2026: edytuj pole „Model”, jeśli dostawca odpowie błędem. Przy domyślnym dostawcy „prosty silnik lokalny” lub przy już pobranych modelach rozmowy nie opuszczają urządzenia.
- Gdy strona jest serwowana przez HTTPS, `sw.js` (opcjonalny) rejestruje się i zapisuje w pamięci podręcznej „powłokę aplikacji” (app shell); nie dotyka `localStorage`.

## Gdzie przechowywana jest Twoja pamięć i jak ją usunąć

- Wszystko (towarzysze, wspomnienia, rozmowy, ustawienia) znajduje się w `localStorage` tej przeglądarki, klucz `constelar_state_v1`; nic nie jest przechowywane na serwerze. Wspomnienia znajdują się w obiekcie `memories` każdego towarzysza (trzy listy: permanent, evolving, discovered).
- Usunięcie jednego wspomnienia: przycisk ✕ obok niego. **Usunięcie całej pamięci jednego towarzysza:** przycisk „Usuń całą pamięć tego towarzysza” na karcie Pamięć (prosi o potwierdzenie; rozmowy i ustawienia zostają). Usunięcie całego towarzysza: przycisk usuwania na pasku bocznym. Usunięcie wszystkiego: „Wipe” w panelu danych/kopii zapasowej lub wyczyszczenie danych witryny w przeglądarce.
- Jeśli chcesz mieć kopię, najpierw wyeksportuj (⇩); usuniętej pamięci nie można przywrócić.

## Związek z AI-Liber

Constelar częściowo pokrywa się z [AI-Liber](https://github.com/chiuta/AI-Liber): obie aplikacje pozwalają wybrać dostawcę AI lub model lokalny. Constelar dodaje towarzyszy z trwałą, widoczną pamięcią (orbity i mapa powiązań); AI-Liber to czat ogólnego przeznaczenia. Nic nie zostało scalone ani usunięte z żadnej z aplikacji.

## Uruchamianie lokalne / offline

Pobierz `index.html` (opcjonalnie także `sw.js`, do instalacji jako aplikacja na serwerze HTTPS) i otwórz go w przeglądarce. Bez internetu działają prosty silnik lokalny i modele WebLLM już pobrane do pamięci podręcznej; zewnętrzni dostawcy i pierwsze pobranie WebLLM wymagają internetu.

## Licencja

MIT dla kodu i struktury aplikacji — zobacz plik `LICENSE`. Wszelkie biblioteki stron trzecich zawarte w pliku zachowują własne licencje. Treści stworzone przez użytkownika pozostają jego własnością.

## Audyt

Audyt: 2026-10-10 — zweryfikowano przy użyciu Playwright i axe-core; renderowanie treści (wiadomości, wspomnienia, podsumowanie) używa `escapeHtml` (przetestowano z payloadem `<img onerror>`); eksport danych czyści klucz API. Naprawiono: górny pasek na wąskim ekranie (karta „Pamięć” wychodziła poza ekran). Runda 2 (2026-10-11): sformułowanie „100% lokalnie” pojawiało się tylko w polu „About” na GitHubie, nie na stronie; tekst strony (meta description, „przechowywane lokalnie”, ustawienia) jest dokładny: dane pozostają w przeglądarce, a tekst trafia do zewnętrznej AI, do Pollinations lub do CDN `esm.run` (WebLLM) tylko wtedy, gdy wybierzesz tego dostawcę. Poprawny tekst dla „About” (do ręcznego zastosowania na GitHubie): „Towarzysze AI z pamięcią przechowywaną lokalnie w przeglądarce; wiadomości trafiają do zewnętrznego dostawcy tylko wtedy, gdy go wybierzesz.” Brak CSP i brak SRI dla WebLLM: dynamiczny `import()` z `esm.run` nie może mieć atrybutu `integrity`, a `connect-src` musiałby zezwalać na dowolny host wybrany przez użytkownika (dowolny Base URL), więc użyteczna CSP byłaby tak szeroka, jak jej brak.

## Historia / Dziennik zmian

- 2.0.1 — 2026-10-27: nowy przycisk „Usuń całą pamięć tego towarzysza” na karcie Pamięć (potwierdzenie, rozmowy i ustawienia zostają); uwaga o częściowym pokrywaniu się z AI-Liber (aplikacja i README); „Gdzie przechowywana jest Twoja pamięć” w sekcji prywatności; wiersze Status / Offline. Szczegóły w CHANGELOG.md.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu
- 1.3.4 — 2026-10-22: Bezpieczeństwo: klucz API nie jest już zapisywany jawnym tekstem w localStorage; jest przechowywany w sessionStorage (do zamknięcia karty), klucze zapisane przez starsze wersje są migrowane i usuwane, opcjonalne pole „Zapamiętaj na tym urządzeniu” (z ostrzeżeniem) zachowuje go celowo, a eksporty nigdy go nie zawierają.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem
- 1.3.2 — 2026-10-22: Zgoda na Pollinations, potwierdzenie niezabezpieczonego URL, potwierdzenie nadpisania przy imporcie oraz alerty głosu/importu używają okien dialogowych i powiadomień na stronie zamiast window.confirm/alert; pole wyszukiwania i pole wiadomości mają teraz dostępne nazwy (przetłumaczone); jedno h1 na stronie (marka), imię towarzysza i tytuły pustych stanów to h2; większe obszary dotyku i tekst ≥ 12 px na urządzeniach mobilnych.

- 1.3.1 — 2026-10-22: **poprawka**: tytuł strony podąża za wybranym językiem; nietknięci towarzysze demo (profil, wspomnienia) są przepisywani na nowy język po zmianie języka.
### 1.3.6 — 2026-10-22
- WebLLM nie pochodzi już z CDN: biblioteka `@mlc-ai/web-llm@0.2.84` i worker (`vendor/web-llm-worker.mjs`, prawdziwy plik zamiast blobu importującego z `esm.run`) znajdują się w `vendor/`. Biblioteki modeli (`.wasm`) pochodzą z przypiętego commitu `binary-mlc-llm-libs` i są weryfikowane przez SHA-256 SRI (odrzucane przy niezgodności, z przetłumaczonym komunikatem). CSP usuwa `esm.run` i `cdn.jsdelivr.net` z `script-src`.
- Nowe teksty (biblioteka niezaładowana, błąd integralności) w 8 językach. Dodany rozmiar: ~5,8 MB (WebLLM). Nowy `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Naprawiono: import pliku towarzyszy bez `settings` nie resetuje już języka, dostawcy i modelu (bieżące zostają).
- Niezaszyfrowana kopia zapasowa (kit 1.1.0) nie zawiera już klucza API; zaszyfrowana hasłem go zachowuje. Przy przywracaniu niezaszyfrowanej kopii klucz wprowadza się ponownie.

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 1.0.0 — 2026-10-12
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (okno „O aplikacji”, w 7 językach).

### 11 października 2026 (runda 7)
- Naprawiono: na „co o mnie pamiętasz?” silnik lokalny cytuje teraz tylko prawdziwe fakty o użytkowniku; powitalna notatka towarzysza demo w „Odkryta” („Right now she's chatting through the instant local engine…”) została oznaczona jako wskazówka (`hint`) i wykluczona z odpowiedzi przywołującej, z promptu wysyłanego do AI oraz z odniesień silnika lokalnego (także dla wcześniej zapisanych danych, rozpoznawanych po tekście). Odtworzono i zweryfikowano w przeglądarce.
- Ulepszono: heurystyczne wyodrębnianie faktów, we wszystkich 7 językach: „iubesc/I love/j'adore…”, „mi-e frică de/I'm afraid of/j'ai peur de…”, nazwane relacje i zwierzęta („my friend Maria”), a zachowywana fraza jest ucinana na pierwszym spójniku („hiking and I'm afraid…” → „hiking”). Silnik pozostaje heurystyczny i ograniczony.

### 11 października 2026 (runda 6)
- Dodano: przycisk kopiowania przy każdej wiadomości (przetłumaczony na 7 języków), trwałe szkice dla każdego towarzysza.
- Bezpieczeństwo: CSP z `script-src` według hasha zamiast `'unsafe-inline'` (źródła zewnętrzne bez zmian: `esm.run`, `cdn.jsdelivr.net`).

### 11 października 2026
- Naprawiono: lokalny silnik oparty na regułach odpowiada teraz na pytania o użytkownika („What is my name?”, „Cine sunt?”, „Que sais-tu de moi ?” itd., we wszystkich 7 językach) „odkrytymi” faktami z pamięci; bez faktów wyraźnie mówi, że nic nie zapamiętał.
- Naprawiono: podsumowania faktów (potwierdzenie „Good to know …” i automatycznie wyodrębnione fakty) nie są już ucinane w połowie słowa ani przy apostrofie (limit 30 → 80/60 znaków, z powrotem do ostatniego całego słowa).
- Dodano: polityka CSP (connect-src `'self'`, `https:` dla konfigurowalnych przez użytkownika dostawców AI i loopback HTTP dla Ollama/LM Studio; skrypty tylko z `esm.run`/`cdn.jsdelivr.net` dla WebLLM).
- Naprawiono: dostępność: nagłówek h1, nazwane okna modalne, kontrast godziny wiadomości; 0 naruszeń axe-core przy 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie

Constelar to jednoplikowa aplikacja dla towarzyszy AI z lokalną, widoczną pamięcią (stała / rozwijająca się / odkryta). Dane znajdują się w localStorage (`constelar_state_v1`). Dostawcy AI: WebLLM w karcie, Anthropic, zgodni z OpenAI, Pollinations, Gemini Nano w Chrome lub prosty silnik lokalny oparty na regułach. Zewnętrzne hosty są kontaktowane tylko wtedy, gdy je wybierzesz (API dostawców, pliki modeli z Hugging Face/GitHub dla WebLLM, Pollinations). Interfejs w 8 językach.
