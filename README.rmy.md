# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.5 · **Ankaltuno nevo:** 2026-11-22

**Status:** stabilo (2.0.1). Le AI-jakene providerea thaj o WebLLM na sas dikhle pe čačune servera ando kava kontrolo.

**Offline:** ek kotor. E aplikacia thaj o simplo lokalo motoro kerena buti offline pala e prvo avipe; le WebLLM-ine modelurya ginjon yekh data, thaj sa le avre AI providerea kamen retea.

Čhiba le interfejsoske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

AI-jakune amala kaj si len čači yaden, ginde lokalo ando brauzeri, ando yekh HTML file.

**Aplikacia živo:** https://chiuta.github.io/Constelar/

![Screenshot](screenshot.en.png)

## So si

Constelar si aplikacia (opcionalo PWA) kaj kerdes yekh vaj buteder AI "amalen" (familia, amal, romantiko, povest / roleplay), sakoneste si peskiri personalitate, kontekst thaj peskiri yad, vizualizime sar konstelacia. E datenge ačhon ando brauzeri; ništo na džal avri katar o aparato kana na alosares avrijakoro AI provideri vaj na zumaves kaj te ginjares WebLLM model. E aplikacia si kerdi baredenge thaj na ladžarel e manušikane relaciji vaj e terapia (nota ando aplikacia).

## Funkcii

- **Harta le linkenghi (2.0)**: ando tab Yad, o switch "Orbite / Harta le linkenghi" sikavel e yaden sar steluce thaj konstelacii pala le `#tagurya` ghindine ando tekst (p.e. "kamel #muzika"); ciutipe, filtrurya pala kategoria thaj konstelacia, **scene garade** (pala sako amal) thaj **eksport sar PNG-imaž**. Le tagurya bešen numa ando tekstos le yadesko, lokalo; le neve stringurya si ladine ando sa le 8 čhiba.
- Buteder amala: nav, sasto le relaciako, karakteristiki, kontekst / istoria, peskiro AI provideri vaj o globalo; yekh buton te kerel amal rendomno.
- Duj tabura sakone amalesko: **Chat** thaj **Yad**. E yad si trin kategorii: *Furmano*, *Evoluime*, *Arakhlo* (o palutno le opcionalo avtomatiko ekstraktioneja), sikade sar steluce save šaj atingeses vaš detalji.
- AI-jakene providerea ande Setingi: WebLLM (modelo kaj phirel ando tab pal WebGPU, ginjol yekh data, variantura 1B / 3B / 8B), Anthropic (Claude), OpenAI-compatible (presetura Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama), Pollinations (bi akaunto), o nativo Gemini Nano le Chrome-esko thaj yekh simplo lokalo motoro pala regule (na si neuronalo rjeca; ashtalo kadya ando chat).
- "Zumavipe le konekcijako", "Si AI" aduminipe pe konfigurabilo interval (minute; 0 = skidime), sunavipe mothodo le zhutimen (speechSynthesis).
- Lokalo ekstraktipe le faktenge katar le mesaže (kamavipe, daripe, manuša thaj džukle/dživa paše, buti, kher) ando 8 čhiba, sikade ando "Arakhlo".
- Rezumat le vakeribnaskoro ("Recap le vakeribnaskoro", kalkulime lokalo pala e frekvenca le lavengi) thaj eksport le vakeribnaskoro.
- Eksport / import le sa le datengo (⇩ / ⇧).
- Buton "Kopiisar mesaž" (⧉) pe sako mesaž; le skicurya ando mesaž-field garaven pe sako amal (thaj pal o reload).
- Resursurya vaš krizi dostupne katar o sidebar thaj dialogo bezpečnostako kana arakhen pe calte vakeribena.
- Meniu "Share" (linko, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- Interfejso ande 8 čhiba: English, Romanian, French, Italian, Spanish, Portuguese, German, Hungarian.

## Ghid le userutne

1. Putar e pagina thaj dab "+ Nevo amal" (vaj "+ Ker ke prvo amal").
2. Pherdes o nav, o sasto le relaciako, le karakteristiki thaj o kontekst; alos o AI provideri ("Sar ando Setingi (globalo)" vaj avro), pala kodoleste "Ker".
3. Ando tab **Chat** ghin o mesaž thaj dab "Bičhal" vaj `Enter` (`Shift+Enter` vaš nevo rindo).
4. Ando tab **Yad** thos yaden le "+" ande kategorii Furmano / Evoluime / Arakhlo.
5. Vaš čačo AI putar ⚙ (AI Setingi), alos o "Provider", ghin o API-ključi (thaj, te si nevoja, "Base URL" / "Model"), ushtav "Zumavipe le konekcijako", pala kodoleste "Garav". Vaš WebLLM dab "Ginj thaj ushtav o model".
6. Parudes e čhiba katar o buton 🌐 vaj katar o selektori "Čhiba" ando Setingi.
7. Garav e datenge le ⇩ (eksport) thaj irines le ⇧ (import).
8. `Esc` phandel le modale prozurya. ℹ putrel "Vaš Constelar" thaj le termenura/privatnost.

## Privatnost thaj reťa

- **Lokalo garavipe:** `localStorage`, ključi `constelar_state_v1` (amala, yada, vakeribena thaj setingi; bi API-ključi). O API-ključi ačhol ando `sessionStorage` dži kaj phandel pes kado tab, vaj garavel pes šifrime ando password vault kana ashtares les. Le skicurya le na bičhaldine mesažengo ushtaren `constelar_drafts_v1` thaj si našade kana bičhalen. E aplikacia zumavel `localStorage` thaj dikhavel kana nane. Bi cookies.
- **Hostura save kontaktuinen, numa pe ti buti:**
  - o alosardo AI provideri: `api.anthropic.com`, `api.openai.com` vaj avro Base URL (e `openrouter.ai` ando presetura), le mesaženeja thaj le ključeja bičhalde direktno katar o brauzeri;
  - `text.pollinations.ai`, te alosares Pollinations (e aplikacia puchel angleder yekh data) — Kado si o klasiko anonimo API le Pollinations: limitime pe IP, bi garancia vaš uptime; o neviphuro `gen.pollinations.ai` mangel ključi;
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (e bibliotek le modelosko `.wasm`, pinuime commit, verifikime katar SHA-256 SRI) thaj `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) vaš le greutatea le alosardone modelosko (bi pinuime hash), te kames WebLLM (e biblioteka `@mlc-ai/web-llm@0.2.84` korkori si ando `vendor/`);
  - le linkura kaj `iasp.info` (resursurya vaš krizi) thaj le butonura "Share" putaren numa pe klik.
- Bi analytics. E pagina si la CSP politika (meta), le `script-src` pala SHA-256 hash vaš peskiro script (bi `'unsafe-inline'`); `connect-src` mukel `https:` ke o URL le OpenAI-compatible provideresko si alosardo katar o userutno. Le nava le modelengo ando presetura (Groq, OpenRouter, Together, Mistral, etc.) parudon but data thaj na šaj sas te verifikinen pe 11.10.2026: parud o field "Model" te provideri phenel greša. Le defaultno provideresa "simplo lokalo motoro" vaj le modeluryenca dija ginde, le vakeribena na džan avri katar o aparato.
- Kana si servime pe HTTPS, `sw.js` (opcionalo) registrinel pes thaj garavel le "app shell"; na pipal le `localStorage`.

## Kaj si garavdi ti yad thaj sar te našares la

- Sa (amala, yada, vakeribena, setingi) si ando `localStorage` kale brauzereskoro, ključi `constelar_state_v1`; ništo na si garado pe server. Le yada si ando objekto `memories` sakone amalesko (trin lista: permanent, evolving, discovered).
- Našav yekh yad: o buton ✕ paše late. **Našav sa e yad yekhe amalesko:** o buton "Našav sa e yad kale amalesko" ando tab Yad (puchel pharuvipe; le vakeribena thaj le setingi ačhon). Našav sasto amal: o buton našavipesko ando sidebar. Našav sa: "Wipe" ando panel le datengo/backupesko, vaj čisti le datenge le sajtoske ando brauzeri.
- Eksportin (⇩) angleder te kames kopia; yad našardi na šaj te irines.

## Relacia e AI-Liber-eja

Constelar ek kotor pipal [AI-Liber](https://github.com/chiuta/AI-Liber): duj leske den te alosares AI provideri vaj lokalo model. Constelar thol amalen e permanento, dikhlo yadesa (orbite thaj harta le linkenghi); AI-Liber si generalo chat. Ništo na sas jekhetanime vaj ladino katar nijekh aplikacia.

## Phirdipe lokalo / offline

Ladin `index.html` (opcionalo ta `sw.js`, vaš instalipe sar aplikacia pe HTTPS server) thaj putar les ando brauzeri. Bi internet kerel buti o simplo lokalo motoro thaj le WebLLM modelurya kaj si ladine ando cache; le avrijakore providerea thaj o prvo WebLLM ladipe mangen internet.

## Licenca

MIT vaš o kodo thaj e struktura le aplikaciako — dikh o file `LICENSE`. Sa le biblioteki le trinto kaj si ando file ačhaven peskire licenci. O content kerdo katar o userutno ačhol leskoro.

## Audit

Audit: 2026-10-10 — verifikime Playwright thaj axe-core; o rendering le contentosko (mesaža, yada, rezumat) lel `escapeHtml` (zumado payload-eja `<img onerror>`); o eksport le datengo čhorel o API-ključi. Pravime: e opalutni linija pe tano ekran (o tab "Yad" geli avri katar o ekran). Round 2 (2026-10-11): o lav "100% lokalo" sas numa ando field "About" pe GitHub, na pe pagina; o tekst le paginako (meta description, "garado lokalo", setingi) si čačo: e datenge ačhon ando brauzeri, thaj o tekst džal kaj avrijakoro AI, kaj Pollinations vaj kaj `esm.run` CDN (WebLLM) numa te alosares kova provideri. Sasto tekst vaš "About" (te si thodo manualno pe GitHub): "AI amala le yadenca garade lokalo ando brauzeri; le mesaža džan kaj avrijakoro provideri numa te alosares les." Bi CSP thaj bi SRI pe WebLLM: o dinamiko `import()` katar `esm.run` na šaj te ladel atribut `integrity`, thaj `connect-src` kerdas te mukel sa hosturya alosarde katar o userutno (slobodo Base URL), so jekh phandipe CSP sas te ovel sa bari sar te nane khanči.

## Istoria / Changelog

- 2.0.1 — 2026-10-27: nevo buton "Našav sa e yad kale amalesko" ando tab Yad (pharuvipe, le vakeribena thaj le setingi ačhon); nota pe e ek kotor pipal e AI-Liber (aplikacia thaj README); "Kaj si garavdi ti yad" ando kotor privatnost; rindura Status / Offline. Detalji ando CHANGELOG.md.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: thovde le atingipeske thaj minimalo mero le teksteskoro
- 1.3.4 — 2026-10-22: Bezpečnost: o API-ključi na garavel pes ašči sar čisto tekst ando localStorage; ačhol ando sessionStorage (dži kaj phandel pes o tab), le ključurya garade katar purane versii si migrime thaj našade, yekh opcionalo checkbox “Dikh ando kava aparato” (le upozorenjaja) garavel les kana kames, thaj le eksportura na ačhaven les ni data.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600,000 iteracii, arakhipe pala clickjacking
- 1.3.2 — 2026-10-22: O pharuvipe le Pollinations, o pharuvipe le na bezpečno URL, o pharuvipe le import-overwrite thaj le alertura vaš glaso/import keren buti le dialogurenca thaj notice ando pagina, na window.confirm/alert; o field vaš ciutipe thaj o mesaž-box si akana le dostupne nava (ladine); yekh h1 pe pagina (e marka), o nav le amalesko thaj le titluri le likhe-stejtenge si h2; maj baro atingipe thaj tekst ≥ 12 px pe mobilo.

- 1.3.1 — 2026-10-22: **pravipe**: o titlu le paginako džal pala e alosardi čhib; le demo amala kaj ni si pipale (profil, yada) irinen pes ande nevi čhib kana parudel pes e čhib.
### 1.3.6 — 2026-10-22
- WebLLM na avel maj katar CDN: e biblioteka `@mlc-ai/web-llm@0.2.84` thaj o worker (`vendor/web-llm-worker.mjs`, čačo file ando than le blobosko save importil katar `esm.run`) si ando `vendor/`. Le biblioteki le modelengi (`.wasm`) avena katar pinuime commit `binary-mlc-llm-libs` thaj si verifikime katar SHA-256 SRI (na lel pes pe na-ekhetanipe, ladino mesažeja). O CSP lel avri `esm.run` thaj `cdn.jsdelivr.net` katar `script-src`.
- Nevo tekst (biblioteka na ladini, greša ando integritate) ando 8 čhiba. Thodo baripe: ~5.8 MB (WebLLM). Nevo `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Pravime: importipe le file le amalengo bi `settings` na resetil maj e čhib, o provideri thaj o model (le akanutne ačhon).
- O backup bi šifrimo (kit 1.1.0) na ačhol ni data le API-ključi; kodo šifrime parola-jasa ačhol les. Kana irines backup bi šifrimo, o ključi si thodo nevo.

### 1.1.0 — 2026-10-14
- Backup thaj nomipe le datengo (fff-kit).

### 1.0.0 — 2026-10-12
- E versia thaj e data le palutne ankaltunipeske si sikade ando aplikacia (prozuri "About", ando 7 čhiba).

### 11 oktobro 2026 (round 7)
- Pravime: vaš "so yaden pa mande?" o lokalo motoro akana citirinel numa čače faktura pal o userutno; o lav le sastiimaske le demo amalesko ando "Arakhlo" ("Akana vakerel pe o lokalo motoro...") sas markime sar hint (`hint`) thaj avri le recall-ano ghilavipe, le prompt bičhaldo kaj AI thaj le referencii le lokale motoreske (pal le datenge garade maj anglal, pachaniime pala lengo tekst). Zumado thaj verifikime ando brauzeri.
- Maj mištes: heuristiko ekstraktipe le faktengo, ando sa le 7 čhiba: "iubesc/I love/j'adore…", "mi-e frică de/I'm afraid of/j'ai peur de…", relacii thaj džuvdende pe nav ("my friend Maria"), thaj e phrasa kaj ačhol pes čhinel pe e prvo konjunkcia ("hiking and I'm afraid…" → "hiking"). O motoro ačhol heuristiko thaj limitime.

### 11 oktobro 2026 (round 6)
- Thodo: buton kopiisaripeskoro pe sako mesaž (ladino ando 7 čhiba), skicurya ačhade pala sako amal.
- Bezpečnost: CSP le `script-src` pala hash, na `'unsafe-inline'` (avrijakore resursurya na parudine: `esm.run`, `cdn.jsdelivr.net`).

### 11 oktobro 2026
- Pravime: o lokalo motoro pala regule akana del jevap pe puchipe pal o userutno ("Sar me vakerav?", "Cine sunt?", "Que sais-tu de moi ?", etc., ando sa le 7 čhiba) le "arakhle" faktenca katar e yad; bi fakture, phenel čačes kaj ništo na si yado.
- Pravime: le rezumaturya le faktengo (e konfirmacia “Mištes te džanes …” thaj le avtomatikones ekstraktime fakture) na si maj čhinde ando maškar le lavesko vaj pe apostrof (limit 30 → 80/60 karaktera, le irinipeja ko palutno sasto lav).
- Thodo: CSP politika (connect-src `'self'`, `https:` vaš le AI-jakene providerea konfigurabile katar o userutno thaj loopback HTTP vaš Ollama/LM Studio; scripturya numa katar `esm.run`/`cdn.jsdelivr.net` vaš WebLLM).
- Pravime: dostupnost: h1 titlu, modale prozurya le navenca, kontrast vaš o ciro le mesažesko; 0 axe-core violacii pe 1280 thaj 360 px.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Rezumat

Constelar si aplikacia ando yekh file vaš AI amala le lokale, dikhle yadenca (permanent / evolving / discovered). E datenge bešen ando localStorage (`constelar_state_v1`). AI-jakene providerea: WebLLM ando tab, Anthropic, OpenAI-compatible, Pollinations, Gemini Nano le Chrome-esko, vaj yekh simplo lokalo motoro pala regule. Avrijakore hosturya kontaktuinen pes numa kana alosares len (le API-ra le providerengo, le model-files katar Hugging Face/GitHub vaš WebLLM, Pollinations). UI ande 8 čhiba.
