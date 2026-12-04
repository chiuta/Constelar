# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.5 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila (2.0.1). Provizantoj de artefarita inteligenteco kaj WebLLM ne estis kontrolitaj kontraŭ realaj serviloj en ĉi tiu revizio.

**Eksterrete:** parte. La aplikaĵo kaj la simpla loka motoro funkcias eksterrete post la unua vizito; WebLLM-modeloj estas elŝutataj unufoje, kaj ĉiu alia provizanto de artefarita inteligenteco postulas retan konekton.

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kunuloj de artefarita inteligenteco kun vera memoro, loke konservita en la foliumilo, en unusola HTML-dosiero.

**Vivanta aplikaĵo:** https://chiuta.github.io/Constelar/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Constelar estas aplikaĵo (laŭvole PWA), en kiu vi kreas unu aŭ plurajn «kunulojn» de artefarita inteligenteco (familiano, amiko, amora, rakonto / rolludo), ĉiun kun propra personeco, kunteksto kaj propra memoro, bildigita kiel konstelacio. La datumoj restas en la foliumilo; nenio forlasas la aparaton, krom se vi elektas eksteran provizanton de artefarita inteligenteco aŭ elŝutas WebLLM-modelon. La aplikaĵo estas desegnita por plenkreskuloj kaj ne anstataŭas homajn rilatojn nek terapion (noto en la aplikaĵo).

## Funkcioj

- **Ligmapo (2.0)**: en la langeto Memory, la ŝaltilo «Orbits / Link map» montras la memorojn kiel stelojn kaj konstelaciojn laŭ `#tags` skribitaj en la teksto (ekz. «loves #music»); serĉo, filtriloj laŭ kategorio kaj konstelacio, **konservitaj scenoj** (po kunulo) kaj **eksportado kiel PNG-bildo**. Etikedoj ekzistas nur en la teksto de la memoro, loke; novaj ĉenoj estas tradukitaj en ĉiujn 8 lingvojn.
- Pluraj kunuloj: nomo, speco de rilato, trajtoj, kunteksto / fonrakonto, propra provizanto de artefarita inteligenteco aŭ la ĝenerala; butono por hazarde generi kunulon.
- Du langetoj por ĉiu kunulo: **Chat** kaj **Memory**. La memoro havas tri kategoriojn: *Permanent*, *Evolving*, *Discovered* (la lasta kun laŭvola aŭtomata ĉerpado), montritajn kiel stelojn, sur kiuj vi povas tuŝi por detaloj.
- Provizantoj de artefarita inteligenteco en Settings: WebLLM (modelo funkcianta en la langeto per WebGPU, elŝutata unufoje, variantoj 1B / 3B / 8B), Anthropic (Claude), OpenAI-kongrua (antaŭagordoj Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama), Pollinations (sen konto), la denaska Gemini Nano de Chrome kaj simpla loka regul-bazita motoro (ne neŭrala reto; markita kiel tia en la babilo).
- «Test connection», memorigilo «It's AI» laŭ agordebla intervalo (minutoj; 0 = malŝaltita), voĉlegado de la respondoj (speechSynthesis).
- Loka ĉerpado de faktoj el mesaĝoj (preferoj, timoj, proksimaj homoj kaj bestoj, okupo, hejmo) en la 8 lingvoj, montritaj en «Discovered».
- Resumo de la konversacio («Conversation recap», loke kalkulita laŭ vortofrekvenco) kaj eksportado de konversacio.
- Eksportado / importado de ĉiuj datumoj (⇩ / ⇧).
- Butono «Copy message» (⧉) ĉe ĉiu mesaĝo; malnetoj en la mesaĝa kampo estas konservataj po kunulo (kaj post reŝargo).
- Krizaj rimedoj atingeblaj el la flanka kolumno kaj sekureca dialogo kiam iuj esprimoj estas detektitaj.
- Menuo «Share» (ligilo, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- Interfaco en 8 lingvoj: angla, rumana, franca, itala, hispana, portugala, germana, hungara.

## Uzogvidilo

1. Malfermu la paĝon kaj premu «+ New companion» (aŭ «+ Create your first companion»).
2. Plenigu la nomon, specon de rilato, trajtojn kaj kuntekston; elektu la provizanton de artefarita inteligenteco («Same as Settings (global)» aŭ alian), poste «Create».
3. En la langeto **Chat** skribu la mesaĝon kaj premu «Send» aŭ `Enter` (`Shift+Enter` por nova linio).
4. En la langeto **Memory** aldonu memorojn per «+» en la kategorioj Permanent / Evolving / Discovered.
5. Por vera artefarita inteligenteco, malfermu ⚙ (AI Settings), elektu «Provider», enigu la API-ŝlosilon (kaj, se necese, «Base URL» / «Model»), uzu «Test connection», poste «Save». Por WebLLM premu «Download and start the model».
6. Ŝanĝu la lingvon per la butono 🌐 aŭ per la elektilo «Language» en Settings.
7. Konservu la datumojn per ⇩ (eksporto) kaj restarigu ilin per ⇧ (importo).
8. `Esc` fermas la modalajn fenestrojn. ℹ malfermas «About Constelar» kaj la kondiĉojn/privatecon.

## Privateco kaj reto

- **Loka konservado:** `localStorage`, ŝlosilo `constelar_state_v1` (kunuloj, memoroj, konversacioj kaj agordoj; sen API-ŝlosilo). La API-ŝlosilo restas en `sessionStorage` ĝis ĉi tiu langeto fermiĝas, aŭ estas konservata ĉifrita en la pasvortŝranko, kiam vi ŝaltas ĝin. Neelsenditaj malnetoj de mesaĝoj uzas `constelar_drafts_v1` kaj estas forigataj kiam senditaj. La aplikaĵo provas `localStorage` kaj avertas, se ĝi ne disponeblas. Neniuj kuketoj.
- **Kontaktitaj gastigantoj, nur laŭ via ago:**
  - la elektita provizanto de artefarita inteligenteco: `api.anthropic.com`, `api.openai.com` aŭ alia Base URL (inkluzive de `openrouter.ai` en la antaŭagordoj), kun la mesaĝoj kaj la ŝlosilo senditaj rekte el la foliumilo;
  - `text.pollinations.ai`, se vi elektas Pollinations (la aplikaĵo petas konsenton unufoje) — Ĉi tio estas la klasika anonima API de Pollinations: limigita laŭ IP, sen garantio de disponebleco; la pli nova `gen.pollinations.ai` postulas ŝlosilon.
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (la modela biblioteko `.wasm`, fiksita commit, kontrolita per SHA-256 SRI) kaj `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) por la pezoj de la elektita modelo (sen fiksita haketo), se vi uzas WebLLM (la biblioteko mem `@mlc-ai/web-llm@0.2.84` troviĝas en `vendor/`);
  - la ligiloj al `iasp.info` (krizaj rimedoj) kaj la butonoj «Share» malfermiĝas nur per klako.
- Neniu analizo. La paĝo havas CSP-politikon (meta), kun `script-src` per SHA-256-haketo por sia propra skripto (sen `'unsafe-inline'`); `connect-src` permesas `https:` ĉar la URL de la OpenAI-kongrua provizanto estas elektata de la uzanto. La nomoj de la modeloj en la antaŭagordoj (Groq, OpenRouter, Together, Mistral ktp.) ofte ŝanĝiĝas kaj ne povis esti kontrolitaj la 11.10.2026: redaktu la kampon «Model», se provizanto respondas per eraro. Kun la implicita provizanto «simpla loka motoro» aŭ kun jam elŝutitaj modeloj, la konversacioj ne forlasas la aparaton.
- Kiam servata per HTTPS, `sw.js` (laŭvola) registriĝas kaj kaŝmemoras la «app shell»; ĝi ne tuŝas `localStorage`.

## Kie via memoro estas konservata kaj kiel forigi ĝin

- Ĉio (kunuloj, memoroj, konversacioj, agordoj) troviĝas en `localStorage` de ĉi tiu foliumilo, ŝlosilo `constelar_state_v1`; nenio estas konservata sur servilo. La memoroj estas en la objekto `memories` de ĉiu kunulo (tri listoj: permanent, evolving, discovered).
- Forigi unu memoron: la butono ✕ apud ĝi. **Forigi la tutan memoron de unu kunulo:** la butono «Delete all memory of this companion» en la langeto Memory (petas konfirmon; konversacioj kaj agordoj restas). Forigi tutan kunulon: la forigbutono en la flanka kolumno. Forigi ĉion: «Wipe» en la panelo de datumoj/savkopioj, aŭ forviŝi la retejajn datumojn en la foliumilo.
- Eksportu (⇩) unue, se vi volas kopion; forigita memoro ne povas esti restarigita.

## Rilato kun AI-Liber

Constelar parte transkovras kun [AI-Liber](https://github.com/chiuta/AI-Liber): ambaŭ lasas vin elekti provizanton de artefarita inteligenteco aŭ lokan modelon. Constelar aldonas kunulojn kun daŭra, videbla memoro (orbitoj kaj ligmapo); AI-Liber estas ĝenerala babilejo. Nenio estis kunfandita nek forigita el ambaŭ aplikaĵoj.

## Lanĉo loke / eksterrete

Elŝutu `index.html` (laŭvole ankaŭ `sw.js`, por instali kiel aplikaĵon sur HTTPS-servilo) kaj malfermu ĝin en la foliumilo. Sen interreto funkcias la simpla loka motoro kaj la WebLLM-modeloj jam elŝutitaj en la kaŝmemoron; eksteraj provizantoj kaj la unua elŝuto de WebLLM postulas interreton.

## Licenco

MIT por la kodo kaj strukturo de la aplikaĵo — vidu la dosieron `LICENSE`. Ĉiuj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn. Enhavo kreita de la uzanto restas ties propra.

## Revizio

Revizio: 2026-10-10 — kontrolita per Playwright kaj axe-core; la bildigo de enhavo (mesaĝoj, memoroj, resumo) uzas `escapeHtml` (testita per `<img onerror>`-ŝarĝo); la eksportado de datumoj malplenigas la API-ŝlosilon. Riparita: la supra stango sur mallarĝa ekrano (la langeto «Memory» eliris el la ekrano). Raŭndo 2 (2026-10-11): la formulo «100% local» aperis nur en la kampo «About» en GitHub, ne sur la paĝo; la teksto de la paĝo (meta description, «stored locally», agordoj) estas ĝusta: la datumoj restas en la foliumilo, kaj la teksto iras al ekstera artefarita inteligenteco, al Pollinations aŭ al la CDN `esm.run` (WebLLM) nur se vi elektas tiun provizanton. Neniu CSP kaj neniu SRI por WebLLM: la dinamika `import()` el `esm.run` ne povas porti atributon `integrity`, kaj `connect-src` devus permesi ajnan gastiganton elektitan de la uzanto (libera Base URL), tial utila CSP estus same larĝa kiel nenia. Ĝusta teksto por «About» (apliki mane en GitHub): «AI companions with memory stored locally in the browser; messages go to an external provider only if you choose it.»

## Historio / Changelog

- 2.0.1 — 2026-10-27: nova butono «Delete all memory of this companion» en la langeto Memory (konfirmo, konversacioj kaj agordoj restas); noto pri la parta transkovro kun AI-Liber (aplikaĵo kaj README); «Where your memory is stored» en la privateca sekcio; linioj Status / Offline. Detaloj en CHANGELOG.md.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: tuŝcelgrandoj kaj minimuma teksta grandeco
- 1.3.4 — 2026-10-22: Sekureco: la API-ŝlosilo ne plu estas konservata kiel klara teksto en localStorage; ĝi estas tenata en sessionStorage (ĝis la langeto fermiĝas), ŝlosiloj konservitaj de pli malnovaj versioj estas migrataj kaj forigataj, laŭvola markobutono «Remember on this device» (kun averto) konservas ĝin intence, kaj eksportoj neniam enhavas ĝin.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600,000 iteracioj, protekto kontraŭ clickjacking
- 1.3.2 — 2026-10-22: La konsento pri Pollinations, la konfirmo de nesekura URL, la konfirmo de superskribo ĉe importo kaj la voĉaj/importaj avertoj uzas dialogojn kaj sciigojn en la paĝo anstataŭ window.confirm/alert; la serĉkampo kaj la mesaĝkesto nun havas alireblajn nomojn (tradukitajn); nur unu h1 sur la paĝo (la marko), la nomo de la kunulo kaj la titoloj de malplena stato estas h2; pli grandaj tuŝcelgrandoj kaj teksto ≥ 12 px sur poŝtelefono.

- 1.3.1 — 2026-10-22: **riparo**: la titolo de la paĝo sekvas la elektitan lingvon; netuŝitaj demonstraj kunuloj (profilo, memoroj) estas reskribataj en la nova lingvo kiam la lingvo ŝanĝiĝas.
### 1.3.6 — 2026-10-22
- WebLLM ne plu venas el CDN: la biblioteko `@mlc-ai/web-llm@0.2.84` kaj la laboranto (`vendor/web-llm-worker.mjs`, vera dosiero anstataŭ blob importanta el `esm.run`) troviĝas en `vendor/`. Modelaj bibliotekoj (`.wasm`) venas el fiksita commit de `binary-mlc-llm-libs` kaj estas kontrolataj per SHA-256 SRI (rifuzataj ĉe malakordo, kun tradukita mesaĝo). La CSP forigas `esm.run` kaj `cdn.jsdelivr.net` el `script-src`.
- Novaj tekstoj (biblioteko ne ŝargita, integreca malsukceso) en 8 lingvoj. Aldonita grandeco: ~5.8 MB (WebLLM). Nova `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Riparita: importi dosieron de kunuloj sen `settings` ne plu restarigas la lingvon, provizanton kaj modelon (la nunaj restas).
- La neĉifrita savkopio (kit 1.1.0) ne plu enhavas la API-ŝlosilon; la per pasvorto ĉifrita konservas ĝin. Restarigante neĉifritan savkopion, la ŝlosilo estas enigata denove.

### 1.1.0 — 2026-10-14
- Savkopio kaj etikedado de datumoj (fff-kit).

### 1.0.0 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (fenestro «About», en 7 lingvoj).

### 11 oktobro 2026 (raŭndo 7)
- Riparita: por «what do you remember about me?» la loka motoro nun citas nur realajn faktojn pri la uzanto; la bonvena noto de la demonstra kunulo en «Discovered» («Right now she's chatting through the instant local engine…») estis markita kiel antaŭsigno (`hint`) kaj ekskludita el la memorrespondo, el la prompto sendita al la artefarita inteligenteco kaj el la referencoj de la loka motoro (inkluzive por pli frue konservitaj datumoj, rekonitaj laŭ ilia teksto). Reproduktita kaj kontrolita en la foliumilo.
- Plibonigita: heŭristika ĉerpado de faktoj, en ĉiuj 7 lingvoj: «iubesc/I love/j'adore…», «mi-e frică de/I'm afraid of/j'ai peur de…», nomitaj rilatoj kaj bestoj («my friend Maria»), kaj la retenita frazo estas tranĉata ĉe la unua konjunkcio («hiking and I'm afraid…» → «hiking»). La motoro restas heŭristika kaj limigita.

### 11 oktobro 2026 (raŭndo 6)
- Aldonita: kopibutono ĉe ĉiu mesaĝo (tradukita en 7 lingvojn), daŭraj malnetoj po kunulo.
- Sekureco: CSP kun `script-src` per haketo anstataŭ `'unsafe-inline'` (eksteraj fontoj nekoncernitaj: `esm.run`, `cdn.jsdelivr.net`).

### 11 oktobro 2026
- Riparita: la regul-bazita loka motoro nun respondas al demandoj pri la uzanto («What is my name?», «Cine sunt?», «Que sais-tu de moi ?» ktp., en ĉiuj 7 lingvoj) per la «discovered»-faktoj el la memoro; sen faktoj, ĝi eksplicite diras, ke ĝi nenion memoras.
- Riparita: la resumoj de faktoj (la konfirmo «Good to know …» kaj la aŭtomate ĉerpitaj faktoj) ne plu estas tranĉataj meze de vorto aŭ ĉe apostrofo (limo 30 → 80/60 signoj, kun reveno al la lasta tuta vorto).
- Aldonita: CSP-politiko (connect-src `'self'`, `https:` por uzant-agordeblaj provizantoj de artefarita inteligenteco kaj loopback HTTP por Ollama/LM Studio; skriptoj nur el `esm.run`/`cdn.jsdelivr.net` por WebLLM).
- Riparita: alirebleco: titolo h1, nomitaj modalaj fenestroj, kontrasto por la mesaĝa horo; 0 malobservoj de axe-core ĉe 1280 kaj 360 px.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Resumo

Constelar estas unudosiera aplikaĵo por kunuloj de artefarita inteligenteco kun loka, videbla memoro (permanent / evolving / discovered). Datumoj troviĝas en localStorage (`constelar_state_v1`). Provizantoj de artefarita inteligenteco: WebLLM en la langeto, Anthropic, OpenAI-kongrua, Pollinations, Gemini Nano de Chrome, aŭ simpla loka regul-bazita motoro. Eksteraj gastigantoj estas kontaktataj nur kiam vi elektas ilin (API-oj de provizantoj, modeldosieroj de Hugging Face/GitHub por WebLLM, Pollinations). Interfaco en 8 lingvoj.
