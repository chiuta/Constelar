# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.5 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní (2.0.1). Poskytovatelé AI a WebLLM nebyli při této revizi ověřeni na skutečných serverech.

**Offline:** částečně. Aplikace a jednoduchý lokální engine fungují offline po první návštěvě; modely WebLLM se stahují jednou a každý jiný poskytovatel AI vyžaduje připojení k síti.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

AI společníci se skutečnou pamětí, uloženou lokálně v prohlížeči, v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/Constelar/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Constelar je aplikace (volitelně PWA), ve které vytváříte jednoho či více AI „společníků“ (rodina, přítel, romantický vztah, příběh / hraní rolí), každého s vlastní osobností, kontextem a vlastní pamětí zobrazenou jako souhvězdí. Data zůstávají v prohlížeči; nic neopustí zařízení, pokud nezvolíte externího poskytovatele AI nebo nestáhnete model WebLLM. Aplikace je určena dospělým a nenahrazuje lidské vztahy ani terapii (upozornění v aplikaci).

## Funkce

- **Mapa vazeb (2.0)**: na kartě Paměť přepínač „Orbity / Mapa vazeb“ zobrazuje vzpomínky jako hvězdy a souhvězdí podle `#značek` napsaných v textu (např. „miluje #hudbu“); vyhledávání, filtry podle kategorie a souhvězdí, **uložené scény** (pro každého společníka) a **export do obrázku PNG**. Značky žijí pouze v textu vzpomínky, lokálně; nové řetězce jsou přeloženy do všech 8 jazyků.
- Více společníků: jméno, typ vztahu, rysy, kontext / pozadí příběhu, vlastní poskytovatel AI nebo globální; tlačítko pro náhodné vygenerování společníka.
- Dvě karty pro každého společníka: **Chat** a **Paměť**. Paměť má tři kategorie: *Trvalá*, *Vyvíjející se*, *Objevená* (poslední s volitelným automatickým získáváním), zobrazené jako hvězdy, na které můžete klepnout pro podrobnosti.
- Poskytovatelé AI v Nastavení: WebLLM (model běžící v kartě přes WebGPU, stahovaný jednou, varianty 1B / 3B / 8B), Anthropic (Claude), kompatibilní s OpenAI (předvolby Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama), Pollinations (bez účtu), nativní Gemini Nano v Chrome a jednoduchý lokální engine založený na pravidlech (není to neuronová síť; v chatu je tak označen).
- „Test připojení“, připomínka „Je to AI“ v nastavitelném intervalu (minuty; 0 = vypnuto), čtení odpovědí nahlas (speechSynthesis).
- Lokální získávání faktů ze zpráv (preference, obavy, blízcí lidé a zvířata, povolání, bydliště) v 8 jazycích, zobrazovaných v „Objevená“.
- Shrnutí konverzace („Přehled konverzace“, počítaný lokálně podle frekvence slov) a export konverzace.
- Export / import všech dat (⇩ / ⇧).
- Tlačítko „Kopírovat zprávu“ (⧉) u každé zprávy; koncepty v poli zprávy se uchovávají pro každého společníka (i po opětovném načtení).
- Krizové zdroje dostupné z postranního panelu a bezpečnostní dialog při zjištění určitých výrazů.
- Nabídka „Sdílet“ (odkaz, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- Rozhraní v 8 jazycích: angličtina, rumunština, francouzština, italština, španělština, portugalština, němčina, maďarština.

## Uživatelská příručka

1. Otevřete stránku a stiskněte „+ Nový společník“ (nebo „+ Vytvořte svého prvního společníka“).
2. Vyplňte jméno, typ vztahu, rysy a kontext; vyberte poskytovatele AI („Stejný jako v Nastavení (globální)“ nebo jiný), poté „Vytvořit“.
3. Na kartě **Chat** napište zprávu a stiskněte „Odeslat“ nebo `Enter` (`Shift+Enter` pro nový řádek).
4. Na kartě **Paměť** přidávejte vzpomínky tlačítkem „+“ v kategoriích Trvalá / Vyvíjející se / Objevená.
5. Pro skutečnou AI otevřete ⚙ (Nastavení AI), vyberte „Poskytovatel“, zadejte klíč API (a případně „Base URL“ / „Model“), použijte „Test připojení“ a poté „Uložit“. Pro WebLLM stiskněte „Stáhnout a spustit model“.
6. Jazyk změníte tlačítkem 🌐 nebo výběrem „Jazyk“ v Nastavení.
7. Data uložíte pomocí ⇩ (export) a obnovíte pomocí ⇧ (import).
8. `Esc` zavírá modální okna. ℹ otevře „O aplikaci Constelar“ a podmínky/soukromí.

## Soukromí a síť

- **Lokální úložiště:** `localStorage`, klíč `constelar_state_v1` (společníci, vzpomínky, konverzace a nastavení; bez klíče API). Klíč API zůstává v `sessionStorage`, dokud se tato karta nezavře, nebo je uložen zašifrovaný v trezoru hesel, když jej zapnete. Neodeslané koncepty zpráv používají `constelar_drafts_v1` a po odeslání se mažou. Aplikace testuje `localStorage` a upozorní, pokud není dostupné. Žádné cookies.
- **Kontaktované servery, pouze na vaši akci:**
  - zvolený poskytovatel AI: `api.anthropic.com`, `api.openai.com` nebo jiná Base URL (včetně `openrouter.ai` v předvolbách), přičemž zprávy a klíč se odesílají přímo z prohlížeče;
  - `text.pollinations.ai`, pokud zvolíte Pollinations (aplikace jednou požádá o souhlas) — Toto je klasické anonymní API Pollinations: omezené podle IP, bez záruky dostupnosti; novější `gen.pollinations.ai` vyžaduje klíč.
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (knihovna modelu `.wasm`, připnutý commit, ověřená pomocí SHA-256 SRI) a `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) pro váhy zvoleného modelu (bez připnutého hashe), pokud používáte WebLLM (samotná knihovna `@mlc-ai/web-llm@0.2.84` je ve `vendor/`);
  - odkazy na `iasp.info` (krizové zdroje) a tlačítka „Sdílet“ se otevírají pouze kliknutím.
- Žádná analytika. Stránka má politiku CSP (meta) s `script-src` podle hashe SHA-256 pro vlastní skript (bez `'unsafe-inline'`); `connect-src` povoluje `https:`, protože URL poskytovatele kompatibilního s OpenAI volí uživatel. Názvy modelů v předvolbách (Groq, OpenRouter, Together, Mistral atd.) se často mění a nebylo možné je ověřit dne 11. 10. 2026: upravte pole „Model“, pokud poskytovatel odpoví chybou. S výchozím poskytovatelem „jednoduchý lokální engine“ nebo s již staženými modely konverzace zařízení neopouštějí.
- Při poskytování přes HTTPS se `sw.js` (volitelný) zaregistruje a uloží do mezipaměti „skořápku aplikace“ (app shell); `localStorage` se nedotýká.

## Kde je uložena vaše paměť a jak ji smazat

- Vše (společníci, vzpomínky, konverzace, nastavení) je v `localStorage` tohoto prohlížeče, klíč `constelar_state_v1`; nic není uloženo na serveru. Vzpomínky jsou v objektu `memories` každého společníka (tři seznamy: permanent, evolving, discovered).
- Smazání jedné vzpomínky: tlačítko ✕ vedle ní. **Smazání veškeré paměti jednoho společníka:** tlačítko „Smazat veškerou paměť tohoto společníka“ na kartě Paměť (žádá o potvrzení; konverzace a nastavení zůstanou). Smazání celého společníka: tlačítko pro smazání v postranním panelu. Smazání všeho: „Wipe“ v panelu dat/zálohy nebo vymazání dat webu v prohlížeči.
- Chcete-li kopii, nejprve exportujte (⇩); smazanou paměť nelze obnovit.

## Vztah k AI-Liber

Constelar se částečně překrývá s [AI-Liber](https://github.com/chiuta/AI-Liber): obě umožňují vybrat poskytovatele AI nebo lokální model. Constelar přidává společníky s trvalou, viditelnou pamětí (orbity a mapa vazeb); AI-Liber je obecný chat. Nic nebylo sloučeno ani odstraněno z žádné z aplikací.

## Spuštění lokálně / offline

Stáhněte `index.html` (volitelně také `sw.js`, pro instalaci jako aplikace na serveru HTTPS) a otevřete jej v prohlížeči. Bez internetu fungují jednoduchý lokální engine a modely WebLLM již stažené do mezipaměti; externí poskytovatelé a první stažení WebLLM vyžadují internet.

## Licence

MIT pro kód a strukturu aplikace — viz soubor `LICENSE`. Případné knihovny třetích stran zahrnuté v souboru si ponechávají vlastní licence. Obsah vytvořený uživatelem zůstává jeho.

## Audit

Audit: 2026-10-10 — ověřeno pomocí Playwright a axe-core; vykreslování obsahu (zprávy, vzpomínky, shrnutí) používá `escapeHtml` (testováno s payloadem `<img onerror>`); export dat vyprázdní klíč API. Opraveno: horní lišta na úzké obrazovce (karta „Paměť“ vypadla z obrazovky). 2. kolo (2026-10-11): formulace „100% lokální“ se objevovala pouze v poli „About“ na GitHubu, nikoli na stránce; text stránky (meta description, „uloženo lokálně“, nastavení) je přesný: data zůstávají v prohlížeči a text jde k externí AI, k Pollinations nebo na CDN `esm.run` (WebLLM) pouze tehdy, pokud zvolíte daného poskytovatele. Správný text pro „About“ (k ručnímu použití na GitHubu): „AI společníci s pamětí uloženou lokálně v prohlížeči; zprávy jdou externímu poskytovateli pouze tehdy, pokud jej zvolíte.“ Žádná CSP a žádné SRI u WebLLM: dynamický `import()` z `esm.run` nemůže nést atribut `integrity` a `connect-src` by musel povolit jakýkoli hostitel zvolený uživatelem (volná Base URL), takže užitečná CSP by byla stejně široká, jako kdyby žádná nebyla.

## Historie / Seznam změn

- 2.0.1 — 2026-10-27: nové tlačítko „Smazat veškerou paměť tohoto společníka“ na kartě Paměť (potvrzení, konverzace a nastavení zůstanou); poznámka o částečném překrytí s AI-Liber (aplikace a README); „Kde je uložena vaše paměť“ v části o soukromí; řádky Stav / Offline. Podrobnosti v CHANGELOG.md.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimální velikost textu
- 1.3.4 — 2026-10-22: Zabezpečení: klíč API se již neukládá jako prostý text do localStorage; uchovává se v sessionStorage (do zavření karty), klíče uložené staršími verzemi se migrují a mažou, volitelné políčko „Pamatovat na tomto zařízení“ (s varováním) jej uchová záměrně a exporty jej nikdy neobsahují.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu
- 1.3.2 — 2026-10-22: Souhlas s Pollinations, potvrzení nezabezpečené URL, potvrzení přepsání při importu a upozornění na hlas/import používají dialogy a oznámení na stránce místo window.confirm/alert; pole vyhledávání a pole zprávy mají nyní přístupné názvy (přeložené); jediné h1 na stránce (značka), jméno společníka a nadpisy prázdných stavů jsou h2; větší dotykové plochy a text ≥ 12 px na mobilu.

- 1.3.1 — 2026-10-22: **oprava**: titulek stránky sleduje zvolený jazyk; nedotčení demo společníci (profil, vzpomínky) se při změně jazyka přepíší do nového jazyka.
### 1.3.6 — 2026-10-22
- WebLLM již nepochází z CDN: knihovna `@mlc-ai/web-llm@0.2.84` a worker (`vendor/web-llm-worker.mjs`, skutečný soubor místo blobu importujícího z `esm.run`) jsou ve `vendor/`. Knihovny modelů (`.wasm`) pocházejí z připnutého commitu `binary-mlc-llm-libs` a ověřují se pomocí SHA-256 SRI (při neshodě odmítnuty, s přeloženou zprávou). CSP odebírá `esm.run` a `cdn.jsdelivr.net` ze `script-src`.
- Nové texty (knihovna nenačtena, selhání integrity) v 8 jazycích. Přidaná velikost: ~5,8 MB (WebLLM). Nový `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Opraveno: import souboru společníků bez `settings` již neresetuje jazyk, poskytovatele a model (stávající zůstanou).
- Nešifrovaná záloha (kit 1.1.0) již neobsahuje klíč API; záloha šifrovaná heslem jej uchovává. Při obnově nešifrované zálohy se klíč zadává znovu.

### 1.1.0 — 2026-10-14
- Záloha a označení dat (fff-kit).

### 1.0.0 — 2026-10-12
- Verze a datum poslední aktualizace se zobrazují v aplikaci (okno „O aplikaci“, v 7 jazycích).

### 11. října 2026 (kolo 7)
- Opraveno: na „co o mně víš?“ nyní lokální engine cituje pouze skutečná fakta o uživateli; uvítací poznámka demo společníka v „Objevená“ („Right now she's chatting through the instant local engine…“) byla označena jako nápověda (`hint`) a vyloučena z odpovědi na vybavení, z promptu odesílaného AI a z odkazů lokálního enginu (včetně dříve uložených dat, rozpoznaných podle jejich textu). Reprodukováno a ověřeno v prohlížeči.
- Vylepšeno: heuristické získávání faktů, ve všech 7 jazycích: „iubesc/I love/j'adore…“, „mi-e frică de/I'm afraid of/j'ai peur de…“, pojmenované vztahy a zvířata („my friend Maria“) a zachovaná fráze se ořízne u prvního spojení („hiking and I'm afraid…“ → „hiking“). Engine zůstává heuristický a omezený.

### 11. října 2026 (kolo 6)
- Přidáno: tlačítko kopírování u každé zprávy (přeloženo do 7 jazyků), trvalé koncepty pro každého společníka.
- Zabezpečení: CSP se `script-src` podle hashe místo `'unsafe-inline'` (externí zdroje beze změny: `esm.run`, `cdn.jsdelivr.net`).

### 11. října 2026
- Opraveno: lokální engine založený na pravidlech nyní odpovídá na otázky o uživateli („What is my name?“, „Cine sunt?“, „Que sais-tu de moi ?“ atd., ve všech 7 jazycích) „objevenými“ fakty z paměti; bez faktů výslovně říká, že si nic nepamatuje.
- Opraveno: shrnutí faktů (potvrzení „Good to know …“ a automaticky získaná fakta) se již neořezávají uprostřed slova nebo u apostrofu (limit 30 → 80/60 znaků, s návratem k poslednímu celému slovu).
- Přidáno: politika CSP (connect-src `'self'`, `https:` pro uživatelem konfigurovatelné poskytovatele AI a loopback HTTP pro Ollama/LM Studio; skripty pouze z `esm.run`/`cdn.jsdelivr.net` pro WebLLM).
- Opraveno: přístupnost: nadpis h1, pojmenovaná modální okna, kontrast času zprávy; 0 porušení axe-core při 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Shrnutí

Constelar je aplikace v jediném souboru pro AI společníky s lokální, viditelnou pamětí (trvalá / vyvíjející se / objevená). Data žijí v localStorage (`constelar_state_v1`). Poskytovatelé AI: WebLLM v kartě, Anthropic, kompatibilní s OpenAI, Pollinations, Gemini Nano v Chrome nebo jednoduchý lokální engine založený na pravidlech. Externí hostitelé jsou kontaktováni pouze tehdy, když je zvolíte (API poskytovatelů, soubory modelů z Hugging Face/GitHub pro WebLLM, Pollinations). Rozhraní v 8 jazycích.
