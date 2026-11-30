# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.5 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná (2.0.1). Poskytovatelia AI a WebLLM neboli v tejto kontrole overení na skutočných serveroch.

**Offline:** čiastočne. Aplikácia a jednoduchý lokálny nástroj fungujú offline po prvej návšteve; modely WebLLM sa sťahujú raz a všetci ostatní poskytovatelia AI vyžadujú sieťové pripojenie.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

AI spoločníci so skutočnou pamäťou, uloženou lokálne v prehliadači, v jedinom HTML súbore.

**Živá aplikácia:** https://chiuta.github.io/Constelar/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Constelar je aplikácia (voliteľne PWA), v ktorej vytvoríte jedného alebo viacerých AI „spoločníkov“ (rodina, priateľ, romantický, príbeh / hranie rolí), každého s vlastnou osobnosťou, kontextom a vlastnou pamäťou znázornenou ako súhvezdie. Údaje zostávajú v prehliadači; nič neopustí zariadenie, ak si nevyberiete externého poskytovateľa AI alebo si nestiahnete model WebLLM. Aplikácia je určená pre dospelých a nenahrádza ľudské vzťahy ani terapiu (poznámka v aplikácii).

## Funkcie

- **Mapa prepojení (2.0)**: na karte Pamäť prepínač „Dráhy / Mapa prepojení“ zobrazí spomienky ako hviezdy a súhvezdia podľa `#značiek` napísaných v texte (napr. „miluje #hudbu“); vyhľadávanie, filtre podľa kategórie a súhvezdia, **uložené scény** (pre každého spoločníka) a **export obrázka do PNG**. Značky existujú iba v texte spomienky, lokálne; nové reťazce sú preložené do všetkých 8 jazykov.
- Viacerí spoločníci: meno, typ vzťahu, vlastnosti, kontext / príbeh, vlastný poskytovateľ AI alebo globálny; tlačidlo na náhodné vygenerovanie spoločníka.
- Dve karty pre každého spoločníka: **Chat** a **Pamäť**. Pamäť má tri kategórie: *Trvalá*, *Vyvíjajúca sa*, *Objavená* (posledná s voliteľným automatickým získavaním), zobrazené ako hviezdy, na ktoré môžete klepnúť pre podrobnosti.
- Poskytovatelia AI v Nastaveniach: WebLLM (model spúšťaný na karte cez WebGPU, sťahuje sa raz, varianty 1B / 3B / 8B), Anthropic (Claude), kompatibilní s OpenAI (predvoľby Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama), Pollinations (bez účtu), natívny Gemini Nano v Chrome a jednoduchý lokálny nástroj založený na pravidlách (nie neurónová sieť; v chate je tak označený).
- „Otestovať pripojenie“, pripomienka „Toto je AI“ v nastaviteľnom intervale (minúty; 0 = vypnuté), čítanie odpovedí nahlas (speechSynthesis).
- Lokálne získavanie faktov zo správ (preferencie, obavy, blízke osoby a zvieratá, povolanie, domov) v 8 jazykoch, zobrazené v časti „Objavená“.
- Zhrnutie konverzácie („Zhrnutie konverzácie“, vypočítané lokálne podľa frekvencie slov) a export konverzácie.
- Export / import všetkých údajov (⇩ / ⇧).
- Tlačidlo „Kopírovať správu“ (⧉) pri každej správe; koncepty v poli správy sa uchovávajú pre každého spoločníka (aj po opätovnom načítaní).
- Zdroje pomoci v kríze dostupné z bočného panela a bezpečnostné dialógové okno, keď sa zistia určité výrazy.
- Ponuka „Zdieľať“ (odkaz, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- Rozhranie v 8 jazykoch: angličtina, rumunčina, francúzština, taliančina, španielčina, portugalčina, nemčina, maďarčina.

## Používateľská príručka

1. Otvorte stránku a stlačte „+ Nový spoločník“ (alebo „+ Vytvorte svojho prvého spoločníka“).
2. Vyplňte meno, typ vzťahu, vlastnosti a kontext; vyberte poskytovateľa AI („Rovnaký ako v Nastaveniach (globálny)“ alebo iného), potom „Vytvoriť“.
3. Na karte **Chat** napíšte správu a stlačte „Odoslať“ alebo `Enter` (`Shift+Enter` pre nový riadok).
4. Na karte **Pamäť** pridávajte spomienky tlačidlom „+“ v kategóriách Trvalá / Vyvíjajúca sa / Objavená.
5. Pre skutočnú AI otvorte ⚙ (Nastavenia AI), vyberte „Poskytovateľa“, zadajte kľúč API (a v prípade potreby „Základnú URL“ / „Model“), použite „Otestovať pripojenie“, potom „Uložiť“. Pre WebLLM stlačte „Stiahnuť a spustiť model“.
6. Jazyk zmeníte tlačidlom 🌐 alebo výberom „Jazyk“ v Nastaveniach.
7. Údaje uložíte tlačidlom ⇩ (export) a obnovíte tlačidlom ⇧ (import).
8. `Esc` zatvára modálne okná. ℹ otvára „O aplikácii Constelar“ a podmienky/ochranu súkromia.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage`, kľúč `constelar_state_v1` (spoločníci, spomienky, konverzácie a nastavenia; bez kľúča API). Kľúč API zostáva v `sessionStorage`, kým sa táto karta nezatvorí, alebo sa ukladá zašifrovaný v správcovi hesiel, ak ho zapnete. Neodoslané koncepty správ používajú `constelar_drafts_v1` a po odoslaní sa vymažú. Aplikácia testuje `localStorage` a upozorní, ak je nedostupný. Žiadne cookies.
- **Kontaktované hostiteľské servery, iba na vašu akciu:**
  - vybraný poskytovateľ AI: `api.anthropic.com`, `api.openai.com` alebo iná základná URL (vrátane `openrouter.ai` v predvoľbách), pričom správy a kľúč sa odosielajú priamo z prehliadača;
  - `text.pollinations.ai`, ak si vyberiete Pollinations (aplikácia raz požiada o súhlas) — ide o klasické anonymné API služby Pollinations: obmedzené podľa IP, bez záruky dostupnosti; novšie `gen.pollinations.ai` vyžaduje kľúč;
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (knižnica modelu `.wasm`, pripnutý commit, overený pomocou SHA-256 SRI) a `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) pre váhy vybraného modelu (bez pripnutého hashu), ak používate WebLLM (samotná knižnica `@mlc-ai/web-llm@0.2.84` je vo `vendor/`);
  - odkazy na `iasp.info` (zdroje pomoci v kríze) a tlačidlá „Zdieľať“ sa otvoria iba po kliknutí.
- Žiadna analytika. Stránka má politiku CSP (meta) s `script-src` podľa hashu SHA-256 pre vlastný skript (bez `'unsafe-inline'`); `connect-src` povoľuje `https:`, pretože URL poskytovateľa kompatibilného s OpenAI si volí používateľ. Názvy modelov v predvoľbách (Groq, OpenRouter, Together, Mistral atď.) sa často menia a nebolo ich možné overiť 11.10.2026: ak poskytovateľ odpovie chybou, upravte pole „Model“. S predvoleným poskytovateľom „jednoduchý lokálny nástroj“ alebo s už stiahnutými modelmi konverzácie neopúšťajú zariadenie.
- Pri poskytovaní cez HTTPS sa `sw.js` (voliteľný) zaregistruje a uloží do vyrovnávacej pamäte „shell aplikácie“; nedotýka sa `localStorage`.

## Kde je uložená vaša pamäť a ako ju vymazať

- Všetko (spoločníci, spomienky, konverzácie, nastavenia) je v `localStorage` tohto prehliadača, kľúč `constelar_state_v1`; nič sa neukladá na server. Spomienky sú v objekte `memories` každého spoločníka (tri zoznamy: permanent, evolving, discovered).
- Vymazať jednu spomienku: tlačidlo ✕ vedľa nej. **Vymazať celú pamäť jedného spoločníka:** tlačidlo „Vymazať celú pamäť tohto spoločníka“ na karte Pamäť (žiada o potvrdenie; konverzácie a nastavenia zostanú). Vymazať celého spoločníka: tlačidlo na vymazanie v bočnom paneli. Vymazať všetko: „Wipe“ v paneli údajov/zálohy alebo vymazať údaje stránky v prehliadači.
- Ak chcete kópiu, najprv exportujte (⇩); vymazanú pamäť nemožno obnoviť.

## Vzťah k AI-Liber

Constelar sa čiastočne prekrýva s [AI-Liber](https://github.com/chiuta/AI-Liber): obe umožňujú vybrať poskytovateľa AI alebo lokálny model. Constelar pridáva spoločníkov s trvalou, viditeľnou pamäťou (dráhy a mapa prepojení); AI-Liber je všeobecný chat. Nič nebolo zlúčené ani odstránené v žiadnej z aplikácií.

## Lokálne spustenie / offline

Stiahnite si `index.html` (voliteľne aj `sw.js`, na inštaláciu ako aplikácie na serveri HTTPS) a otvorte ho v prehliadači. Bez internetu fungujú jednoduchý lokálny nástroj a modely WebLLM už stiahnuté do vyrovnávacej pamäte; externí poskytovatelia a prvé stiahnutie WebLLM vyžadujú internet.

## Licencia

MIT pre kód a štruktúru aplikácie — pozrite súbor `LICENSE`. Všetky knižnice tretích strán zahrnuté v súbore si ponechávajú vlastné licencie. Obsah vytvorený používateľom zostáva jeho.

## Audit

Audit: 2026-10-10 — overené pomocou Playwright a axe-core; vykresľovanie obsahu (správy, spomienky, zhrnutie) používa `escapeHtml` (testované s dátami `<img onerror>`); export údajov vymaže kľúč API. Opravené: horný panel na úzkej obrazovke (karta „Pamäť“ vypadávala mimo obrazovky). Kolo 2 (2026-10-11): formulácia „100 % lokálne“ sa objavovala iba v poli „About“ na GitHube, nie na stránke; text stránky (meta description, „uložené lokálne“, nastavenia) je presný: údaje zostávajú v prehliadači a text ide externej AI, do Pollinations alebo na CDN `esm.run` (WebLLM) iba ak si vyberiete daného poskytovateľa. Správny text pre „About“ (aplikovať ručne na GitHube): „AI spoločníci s pamäťou uloženou lokálne v prehliadači; správy idú externému poskytovateľovi iba ak si ho vyberiete.“ Žiadne CSP ani SRI pre WebLLM: dynamický `import()` z `esm.run` nemôže niesť atribút `integrity` a `connect-src` by musel povoliť ľubovoľného hostiteľa zvoleného používateľom (voľná základná URL), takže užitočné CSP by bolo také široké, ako keby žiadne nebolo.

## História / Zoznam zmien

- 2.0.1 — 2026-10-27: nové tlačidlo „Vymazať celú pamäť tohto spoločníka“ na karte Pamäť (potvrdenie, konverzácie a nastavenia zostanú); poznámka o čiastočnom prekrývaní s AI-Liber (aplikácia a README); „Kde je uložená vaša pamäť“ v časti o súkromí; riadky Stav / Offline. Podrobnosti v CHANGELOG.md.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu
- 1.3.4 — 2026-10-22: Bezpečnosť: kľúč API sa už neukladá do localStorage ako čistý text; uchováva sa v sessionStorage (do zatvorenia karty), kľúče uložené staršími verziami sa migrujú a mažú, voliteľné políčko „Zapamätať na tomto zariadení“ (s upozornením) ho uchová zámerne a exporty ho nikdy neobsahujú.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.3.2 — 2026-10-22: Súhlas s Pollinations, potvrdenie nezabezpečenej URL, potvrdenie prepísania pri importe a upozornenia na hlas/import používajú dialógy a oznámenia na stránke namiesto window.confirm/alert; pole vyhľadávania a pole správy majú teraz prístupné názvy (preložené); jediný h1 na stránke (značka), meno spoločníka a nadpisy prázdnych stavov sú h2; väčšie dotykové plochy a text ≥ 12 px na mobile.

- 1.3.1 — 2026-10-22: **oprava**: názov stránky sleduje zvolený jazyk; nedotknutí demo spoločníci (profil, spomienky) sa pri zmene jazyka prepíšu v novom jazyku.
### 1.3.6 — 2026-10-22
- WebLLM už nepochádza z CDN: knižnica `@mlc-ai/web-llm@0.2.84` a worker (`vendor/web-llm-worker.mjs`, skutočný súbor namiesto blobu importujúceho z `esm.run`) sú vo `vendor/`. Knižnice modelov (`.wasm`) pochádzajú z pripnutého commitu `binary-mlc-llm-libs` a sú overené pomocou SHA-256 SRI (pri nezhode sa odmietnu s preloženou správou). CSP odstraňuje `esm.run` a `cdn.jsdelivr.net` zo `script-src`.
- Nové texty (knižnica nenačítaná, zlyhanie integrity) v 8 jazykoch. Pridaná veľkosť: ~5,8 MB (WebLLM). Nový `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Opravené: import súboru spoločníkov bez `settings` už neresetuje jazyk, poskytovateľa a model (aktuálne zostanú).
- Nezašifrovaná záloha (kit 1.1.0) už neobsahuje kľúč API; záloha zašifrovaná heslom ho zachováva. Pri obnove nezašifrovanej zálohy sa kľúč zadáva znova.

### 1.1.0 — 2026-10-14
- Zálohovanie a označovanie údajov (fff-kit).

### 1.0.0 — 2026-10-12
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (okno „O aplikácii“, v 7 jazykoch).

### 11. október 2026 (kolo 7)
- Opravené: na otázku „čo si o mne pamätáš?“ lokálny nástroj teraz cituje iba skutočné fakty o používateľovi; uvítacia poznámka demo spoločníka v časti „Objavená“ („Práve teraz chatuje cez okamžitý lokálny nástroj…“) bola označená ako nápoveda (`hint`) a vylúčená z odpovede na spomínanie, z promptu odosielaného AI a z odkazov lokálneho nástroja (aj pre skôr uložené údaje, rozpoznané podľa ich textu). Reprodukované a overené v prehliadači.
- Vylepšené: heuristické získavanie faktov, vo všetkých 7 jazykoch: „iubesc/I love/j'adore…“, „mi-e frică de/I'm afraid of/j'ai peur de…“, pomenované vzťahy a zvieratá („my friend Maria“) a zachovaná fráza sa odrezáva pri prvej spojke („hiking and I'm afraid…“ → „hiking“). Nástroj zostáva heuristický a obmedzený.

### 11. október 2026 (kolo 6)
- Pridané: tlačidlo kopírovania pri každej správe (preložené do 7 jazykov), trvalé koncepty pre každého spoločníka.
- Bezpečnosť: CSP so `script-src` podľa hashu namiesto `'unsafe-inline'` (externé zdroje nezmenené: `esm.run`, `cdn.jsdelivr.net`).

### 11. október 2026
- Opravené: lokálny nástroj založený na pravidlách teraz odpovedá na otázky o používateľovi („Ako sa volám?“, „Cine sunt?“, „Que sais-tu de moi ?“ atď., vo všetkých 7 jazykoch) „objavenými“ faktmi z pamäte; bez faktov výslovne povie, že nemá nič zapamätané.
- Opravené: zhrnutia faktov (potvrdenie „Dobré vedieť …“ a automaticky získané fakty) sa už neodrezávajú v polovici slova ani pri apostrofe (limit 30 → 80/60 znakov, s návratom k poslednému celému slovu).
- Pridané: politika CSP (connect-src `'self'`, `https:` pre poskytovateľov AI konfigurovateľných používateľom a loopback HTTP pre Ollama/LM Studio; skripty iba z `esm.run`/`cdn.jsdelivr.net` pre WebLLM).
- Opravené: prístupnosť: nadpis h1, pomenované modálne okná, kontrast času správy; 0 porušení axe-core pri 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie

Constelar je aplikácia v jedinom súbore pre AI spoločníkov s lokálnou, viditeľnou pamäťou (permanent / evolving / discovered). Údaje sú v localStorage (`constelar_state_v1`). Poskytovatelia AI: WebLLM na karte, Anthropic, kompatibilní s OpenAI, Pollinations, Gemini Nano v Chrome alebo jednoduchý lokálny nástroj založený na pravidlách. Externí hostitelia sa kontaktujú iba vtedy, keď ich vyberiete (API poskytovateľov, súbory modelov z Hugging Face/GitHub pre WebLLM, Pollinations). Rozhranie v 8 jazykoch.
