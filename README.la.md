# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.5 · **Ultimo renovatum:** 2026-11-22

**Status:** stabilis (2.0.1). Praebitores intellegentiae artificialis et WebLLM in hac recognitione non sunt probati contra servientes veros.

**Sine retis nexu:** ex parte. Applicatio et simplex motor localis post primam visitationem sine retis nexu operantur; exemplaria WebLLM semel deferuntur, et quivis alius praebitor intellegentiae artificialis nexum retis requirit.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Comites intellegentiae artificialis cum vera memoria, localiter in navigatro servata, in uno HTML file.

**Applicatio viva:** https://chiuta.github.io/Constelar/

![Imago tabulae](screenshot.en.png)

## Quid sit

Constelar est applicatio (optione PWA) in qua unum vel plures «comites» intellegentiae artificialis creas (familiaris, amicus, amatorius, fabula / partium ludus), quemque cum sua indole, contextu et memoria propria, quae ut sidus repraesentatur. Data in navigatro manent; nihil e machinamento exit, nisi praebitorem intellegentiae artificialis externum eligis aut exemplar WebLLM defers. Applicatio adultis destinata est neque necessitudines humanas neque therapiam substituit (nota in applicatione).

## Functiones

- **Tabula nexuum (2.0)**: in pagina Memory, commutator «Orbits / Link map» memorias ut stellas et sidera secundum `#tags` in textu scripta ostendit (e.g. «loves #music»); inquisitio, colatoria per categoriam et sidus, **scaenae servatae** (per comitem) et **exportatio ut imago PNG**. Notae in solo textu memoriae exstant, localiter; nova verba in omnes 8 linguas translata sunt.
- Plures comites: nomen, genus necessitudinis, indoles, contextus / historia, praebitor intellegentiae artificialis proprius aut universalis; bulla ad comitem fortuito generandum.
- Duae paginae pro quoque comite: **Chat** et **Memory**. Memoria tres categorias habet: *Permanent*, *Evolving*, *Discovered* (haec cum extractione automatica optionali), ut stellae ostensae, quas tangere potes ad singula videnda.
- Praebitores intellegentiae artificialis in Settings: WebLLM (exemplar in pagina per WebGPU currens, semel delatum, variantes 1B / 3B / 8B), Anthropic (Claude), cum OpenAI compatibilis (praeconfigurationes Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama), Pollinations (sine ratione), Gemini Nano nativum Chrome et simplex motor localis regulis nixus (non rete neuronale; ita in colloquio notatur).
- «Test connection», admonitio «It's AI» ad intervallum configurabile (minuta; 0 = exstinctum), responsorum lectio voce alta (speechSynthesis).
- Extractio localis factorum ex nuntiis (praeferentiae, timores, personae et animalia propinqua, professio, domicilium) in 8 linguis, in «Discovered» ostensorum.
- Summarium colloquii («Conversation recap», localiter ex frequentia verborum computatum) et exportatio colloquii.
- Exportatio / importatio omnium datorum (⇩ / ⇧).
- Bulla «Copy message» (⧉) in quoque nuntio; exempla incohata in campo nuntii per comitem servantur (etiam post renovationem paginae).
- Subsidia in discrimine ex latere accessibilia et dialogus securitatis cum quaedam locutiones deprehenduntur.
- Index «Share» (nexus, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- Interfacies in 8 linguis: Anglica, Romanica, Francogallica, Italica, Hispanica, Lusitana, Germanica, Hungarica.

## Manuale usoris

1. Paginam aperi et preme «+ New companion» (aut «+ Create your first companion»).
2. Nomen, genus necessitudinis, indolem et contextum imple; praebitorem intellegentiae artificialis elige («Same as Settings (global)» aut alium), deinde «Create».
3. In pagina **Chat** nuntium scribe et preme «Send» aut `Enter` (`Shift+Enter` ad novam lineam).
4. In pagina **Memory** memorias adde per «+» in categoriis Permanent / Evolving / Discovered.
5. Ad veram intellegentiam artificialem aperi ⚙ (AI Settings), elige «Provider», clavem API insere (et, si opus est, «Base URL» / «Model»), utere «Test connection», deinde «Save». Pro WebLLM preme «Download and start the model».
6. Linguam muta bulla 🌐 aut selectore «Language» in Settings.
7. Data serva per ⇩ (exportatio) et restitue per ⇧ (importatio).
8. `Esc` fenestras modales claudit. ℹ aperit «About Constelar» et condiciones/secretum.

## Secretum et rete

- **Repositorium locale:** `localStorage`, clavis `constelar_state_v1` (comites, memoriae, colloquia et configurationes; sine clave API). Clavis API in `sessionStorage` manet donec haec pagina claudatur, aut cryptata in armario tesserarum servatur cum eum activas. Exempla nuntiorum non missorum `constelar_drafts_v1` utuntur et missa delentur. Applicatio `localStorage` probat et monet si non praesto est. Nullae crustulae.
- **Hospites contacti, solum ex tua actione:**
  - praebitor intellegentiae artificialis electus: `api.anthropic.com`, `api.openai.com` aut alius Base URL (inclusis `openrouter.ai` in praeconfigurationibus), cum nuntiis et clave directe e navigatro missis;
  - `text.pollinations.ai`, si Pollinations eligis (applicatio semel consensum petit) — Haec est API classica anonyma Pollinations: per IP limitata, sine garantia praesentiae; novior `gen.pollinations.ai` clavem requirit.
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (bibliotheca exemplaris `.wasm`, commit fixus, per SHA-256 SRI verificata) et `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) pro ponderibus exemplaris electi (sine hash fixo), si WebLLM uteris (ipsa bibliotheca `@mlc-ai/web-llm@0.2.84` in `vendor/` est);
  - nexus ad `iasp.info` (subsidia in discrimine) et bullae «Share» solo clic aperiuntur.
- Nulla analytica. Pagina politicam CSP (meta) habet, cum `script-src` per hash SHA-256 pro suo scripto (sine `'unsafe-inline'`); `connect-src` `https:` permittit quia URL praebitoris cum OpenAI compatibilis ab usore eligitur. Nomina exemplarium in praeconfigurationibus (Groq, OpenRouter, Together, Mistral, etc.) saepe mutantur nec die 11.10.2026 verificari potuerunt: campum «Model» muta si praebitor errore respondet. Cum praebitore praestituto «simplex motor localis» aut cum exemplaribus iam delatis, colloquia machinamentum non relinquunt.
- Cum per HTTPS praebetur, `sw.js` (optionale) se registrat et «app shell» in cache servat; `localStorage` non tangit.

## Ubi memoria tua servetur et quomodo deleatur

- Omnia (comites, memoriae, colloquia, configurationes) in `localStorage` huius navigatri sunt, clavis `constelar_state_v1`; nihil in serviente servatur. Memoriae in obiecto `memories` cuiusque comitis sunt (tres indices: permanent, evolving, discovered).
- Unam memoriam dele: bulla ✕ iuxta eam. **Omnem memoriam unius comitis dele:** bulla «Delete all memory of this companion» in pagina Memory (confirmationem petit; colloquia et configurationes manent). Totum comitem dele: bulla deletionis in latere. Omnia dele: «Wipe» in tabula datorum/exemplarium tutelae, aut data situs in navigatro purga.
- Prius exporta (⇩) si exemplar vis; memoria deleta restitui non potest.

## Necessitudo cum AI-Liber

Constelar ex parte cum [AI-Liber](https://github.com/chiuta/AI-Liber) congruit: ambo praebitorem intellegentiae artificialis aut exemplar locale eligere sinunt. Constelar comites addit cum memoria perpetua et visibili (orbitae et tabula nexuum); AI-Liber est colloquium generale. Nihil ex neutra applicatione coniunctum aut remotum est.

## Localiter / sine retis nexu currere

`index.html` defer (optione etiam `sw.js`, ad installandum ut applicationem in serviente HTTPS) et in navigatro aperi. Sine interrete simplex motor localis et exemplaria WebLLM iam in cache delata operantur; praebitores externi et prima WebLLM delatio interrete egent.

## Licentia

MIT pro codice et structura applicationis — vide fasciculum `LICENSE`. Quaelibet bibliotheca tertiarum partium in fasciculo inclusa suas licentias servat. Contentum ab usore creatum eius manet.

## Auditio

Auditio: 2026-10-10 — cum Playwright et axe-core verificata; repraesentatio contenti (nuntii, memoriae, summarium) `escapeHtml` utitur (cum onere `<img onerror>` probata); exportatio datorum clavem API delet. Correctum: fascia superior in angusto velo (pagina «Memory» extra velum exibat). Orbis 2 (2026-10-11): locutio «100% local» solum in campo «About» in GitHub apparebat, non in pagina; textus paginae (meta description, «stored locally», configurationes) accuratus est: data in navigatro manent, et textus ad intellegentiam artificialem externam, ad Pollinations aut ad CDN `esm.run` (WebLLM) tantum it si illum praebitorem eligis. Nulla CSP nulla SRI pro WebLLM: `import()` dynamicum ex `esm.run` attributum `integrity` ferre non potest, et `connect-src` quemvis hospitem ab usore electum (Base URL liber) permittere deberet, itaque CSP utilis tam lata esset quam nulla. Textus correctus pro «About» (manu in GitHub applicandus): «AI companions with memory stored locally in the browser; messages go to an external provider only if you choose it.»

## Historia / Changelog

- 2.0.1 — 2026-10-27: nova bulla «Delete all memory of this companion» in pagina Memory (confirmatio, colloquia et configurationes manent); nota de partiali congruentia cum AI-Liber (applicatio et README); «Where your memory is stored» in sectione secreti; lineae Status / Offline. Singula in CHANGELOG.md.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: scopi tactus et magnitudo textus minima
- 1.3.4 — 2026-10-22: Securitas: clavis API non amplius ut textus planus in localStorage servatur; in sessionStorage tenetur (donec pagina claudatur), claves a versionibus antiquioribus servatae migrantur et delentur, cella optionalis «Remember on this device» (cum monito) eam consulto tenet, et exportationes numquam eam continent.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum 600,000 iterationibus, tutela contra clickjacking
- 1.3.2 — 2026-10-22: Consensus pro Pollinations, confirmatio URL non tutae, confirmatio superscriptionis in importatione et admonitiones vocis/importationis dialogis et notificationibus in pagina utuntur loco window.confirm/alert; campus inquisitionis et arca nuntii nunc nomina accessibilia habent (translata); unum h1 in pagina (signum), nomen comitis et tituli status vacui sunt h2; scopi tactus maiores et textus ≥ 12 px in telephono mobili.

- 1.3.1 — 2026-10-22: **emendatio**: titulus paginae linguam electam sequitur; comites demonstrationis intacti (profilum, memoriae) in nova lingua rescribuntur cum lingua mutatur.
### 1.3.6 — 2026-10-22
- WebLLM non amplius ex CDN venit: bibliotheca `@mlc-ai/web-llm@0.2.84` et worker (`vendor/web-llm-worker.mjs`, fasciculus verus loco blob ex `esm.run` importantis) in `vendor/` sunt. Bibliothecae exemplarium (`.wasm`) ex commit fixo `binary-mlc-llm-libs` veniunt et per SHA-256 SRI verificantur (repudiantur si non congruunt, cum nuntio translato). CSP `esm.run` et `cdn.jsdelivr.net` e `script-src` removet.
- Novi textus (bibliotheca non onerata, defectus integritatis) in 8 linguis. Magnitudo addita: ~5.8 MB (WebLLM). Novum `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Correctum: importatio fasciculi comitum sine `settings` linguam, praebitorem et exemplar non amplius restituit (praesentia manent).
- Exemplar tutelae non cryptatum (kit 1.1.0) clavem API non amplius continet; cryptatum tessera eam servat. Cum exemplar non cryptatum restituitur, clavis denuo inseritur.

### 1.1.0 — 2026-10-14
- Exemplar tutelae et notatio datorum (fff-kit).

### 1.0.0 — 2026-10-12
- Versio et dies ultimae renovationis in applicatione ostenduntur (fenestra «About», in 7 linguis).

### 11 Octobris 2026 (orbis 7)
- Correctum: pro «what do you remember about me?» motor localis nunc solum facta vera de usore citat; nota salutationis comitis demonstrationis in «Discovered» («Right now she's chatting through the instant local engine…») ut indicium (`hint`) notata est et a responso memoriae, a prompto ad intellegentiam artificialem misso et a referentiis motoris localis exclusa (etiam pro datis antea servatis, ex textu suo cognitis). In navigatro reproductum et verificatum.
- Emendatum: extractio heuristica factorum, in omnibus 7 linguis: «iubesc/I love/j'adore…», «mi-e frică de/I'm afraid of/j'ai peur de…», necessitudines et animalia nominata («my friend Maria»), et locutio retenta ad primam coniunctionem abscinditur («hiking and I'm afraid…» → «hiking»). Motor heuristicus et limitatus manet.

### 11 Octobris 2026 (orbis 6)
- Additum: bulla copiandi in quoque nuntio (in 7 linguas translata), exempla incohata perpetua per comitem.
- Securitas: CSP cum `script-src` per hash loco `'unsafe-inline'` (fontes externi immutati: `esm.run`, `cdn.jsdelivr.net`).

### 11 Octobris 2026
- Correctum: motor localis regulis nixus nunc quaestionibus de usore respondet («What is my name?», «Cine sunt?», «Que sais-tu de moi ?», etc., in omnibus 7 linguis) factis «discovered» ex memoria; sine factis explicite dicit se nihil memoria tenere.
- Correctum: summaria factorum (confirmatio «Good to know …» et facta automatice extracta) non amplius in medio verbo aut ad apostrophum abscinduntur (limes 30 → 80/60 signa, cum recursu ad ultimum verbum integrum).
- Additum: politica CSP (connect-src `'self'`, `https:` pro praebitoribus intellegentiae artificialis ab usore configurabilibus et HTTP loopback pro Ollama/LM Studio; scripta solum ex `esm.run`/`cdn.jsdelivr.net` pro WebLLM).
- Correctum: accessibilitas: titulus h1, fenestrae modales nominatae, contrastus pro tempore nuntii; 0 violationes axe-core ad 1280 et 360 px.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf

## Summarium

Constelar est applicatio unius fasciculi pro comitibus intellegentiae artificialis cum memoria locali et visibili (permanent / evolving / discovered). Data in localStorage sunt (`constelar_state_v1`). Praebitores intellegentiae artificialis: WebLLM in pagina, Anthropic, cum OpenAI compatibilis, Pollinations, Gemini Nano Chrome, aut simplex motor localis regulis nixus. Hospites externi solum contactantur cum eos eligis (API praebitorum, fasciculi exemplarium Hugging Face/GitHub pro WebLLM, Pollinations). Interfacies in 8 linguis.
