# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.5 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm (2.0.1). Ofruesit e IA-së dhe WebLLM nuk u kontrolluan me serverë realë në këtë rishikim.

**Offline:** pjesërisht. Aplikacioni dhe motori i thjeshtë lokal punojnë offline pas vizitës së parë; modelet WebLLM shkarkohen vetëm një herë, ndërsa çdo ofrues tjetër i IA-së kërkon lidhje me rrjetin.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Shokë IA me kujtesë të vërtetë, të ruajtur lokalisht në shfletues, në një skedar të vetëm HTML.

**Aplikacioni live:** https://chiuta.github.io/Constelar/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Constelar është një aplikacion (opsionalisht PWA) në të cilin krijoni një ose më shumë "shokë" IA (familjarë, miq, romantikë, histori / lojë rolesh), secili me personalitetin, kontekstin dhe kujtesën e vet, të vizualizuar si yjësi. Të dhënat qëndrojnë në shfletues; asgjë nuk largohet nga pajisja, përveç nëse zgjidhni një ofrues të jashtëm të IA-së ose shkarkoni një model WebLLM. Aplikacioni është projektuar për të rritur dhe nuk zëvendëson marrëdhëniet njerëzore apo terapinë (shënim në aplikacion).

## Veçoritë

- **Harta e lidhjeve (2.0)**: në skedën Memory, çelësi "Orbits / Link map" i shfaq kujtimet si yje dhe yjësi sipas `#tags` të shkruara në tekst (p.sh. "loves #music"); kërkim, filtra sipas kategorisë dhe yjësisë, **skena të ruajtura** (për çdo shok) dhe **eksport si imazh PNG**. Etiketat ekzistojnë vetëm në tekstin e kujtesës, lokalisht; vargjet e reja janë përkthyer në të 8 gjuhët.
- Shokë të shumtë: emri, lloji i marrëdhënies, tiparet, konteksti / historia e tij, ofrues IA i vetin ose ai global; një buton për të gjeneruar rastësisht një shok.
- Dy skeda për çdo shok: **Chat** dhe **Memory**. Kujtesa ka tri kategori: *Permanent*, *Evolving*, *Discovered* (kjo e fundit me nxjerrje automatike opsionale), të shfaqura si yje mbi të cilët mund të prekni për detaje.
- Ofruesit e IA-së te Settings: WebLLM (një model që xhiron në skedë përmes WebGPU, shkarkohet një herë, variante 1B / 3B / 8B), Anthropic (Claude), i përputhshëm me OpenAI (paravendosje Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama), Pollinations (pa llogari), Gemini Nano i integruar në Chrome dhe një motor i thjeshtë lokal me rregulla (nuk është rrjet nervor; etiketohet si i tillë në bisedë).
- "Test connection", kujtesa "It's AI" në një interval të konfigurueshëm (minuta; 0 = çaktivizuar), leximi me zë i përgjigjeve (speechSynthesis).
- Nxjerrje lokale e fakteve nga mesazhet (preferenca, frikëra, persona dhe kafshë të afërta, profesioni, vendbanimi) në 8 gjuhët, të shfaqura te "Discovered".
- Përmbledhja e bisedës ("Conversation recap", llogaritur lokalisht sipas frekuencës së fjalëve) dhe eksporti i një bisede.
- Eksport / import i të gjitha të dhënave (⇩ / ⇧).
- Butoni "Copy message" (⧉) te çdo mesazh; skicat në fushën e mesazhit ruhen për çdo shok (edhe pas rifreskimit).
- Burime krize të arritshme nga shiriti anësor dhe një dialog sigurie kur zbulohen shprehje të caktuara.
- Menuja "Share" (lidhje, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- Ndërfaqe në 8 gjuhë: anglisht, rumanisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht, hungarisht.

## Udhëzues për përdoruesin

1. Hapni faqen dhe shtypni "+ New companion" (ose "+ Create your first companion").
2. Plotësoni emrin, llojin e marrëdhënies, tiparet dhe kontekstin; zgjidhni ofruesin e IA-së ("Same as Settings (global)" ose një tjetër), pastaj "Create".
3. Në skedën **Chat** shkruani mesazhin dhe shtypni "Send" ose `Enter` (`Shift+Enter` për rresht të ri).
4. Në skedën **Memory** shtoni kujtime me "+" në kategoritë Permanent / Evolving / Discovered.
5. Për një IA të vërtetë, hapni ⚙ (AI Settings), zgjidhni "Provider", futni çelësin API (dhe, nëse nevojitet, "Base URL" / "Model"), përdorni "Test connection", pastaj "Save". Për WebLLM shtypni "Download and start the model".
6. Ndryshoni gjuhën nga butoni 🌐 ose nga zgjedhësi "Language" te Settings.
7. Ruani të dhënat me ⇩ (eksport) dhe rikthejini me ⇧ (import).
8. `Esc` mbyll dritaret modale. ℹ hap "About Constelar" dhe kushtet/privatësinë.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage`, çelësi `constelar_state_v1` (shokë, kujtime, biseda dhe cilësime; pa çelës API). Çelësi API qëndron në `sessionStorage` deri sa mbyllet kjo skedë, ose ruhet i enkriptuar në kasafortën e fjalëkalimeve kur e aktivizoni. Skicat e mesazheve të padërguara përdorin `constelar_drafts_v1` dhe fshihen kur dërgohen. Aplikacioni teston `localStorage` dhe paralajmëron nëse nuk është i disponueshëm. Pa cookie.
- **Hostet e kontaktuar, vetëm me veprimin tuaj:**
  - ofruesi i zgjedhur i IA-së: `api.anthropic.com`, `api.openai.com` ose një Base URL tjetër (përfshirë `openrouter.ai` te paravendosjet), me mesazhet dhe çelësin e dërguar drejtpërdrejt nga shfletuesi;
  - `text.pollinations.ai`, nëse zgjidhni Pollinations (aplikacioni kërkon pëlqim një herë) — Ky është API-ja klasike anonime e Pollinations: e kufizuar për IP, pa garanci disponueshmërie; `gen.pollinations.ai` më i ri kërkon çelës.
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (biblioteka e modelit `.wasm`, commit i fiksuar, e verifikuar me SHA-256 SRI) dhe `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) për peshat e modelit të zgjedhur (pa hash të fiksuar), nëse përdorni WebLLM (vetë biblioteka `@mlc-ai/web-llm@0.2.84` është në `vendor/`);
  - lidhjet te `iasp.info` (burime krize) dhe butonat "Share" hapen vetëm me klikim.
- Pa analitikë. Faqja ka politikë CSP (meta), me `script-src` sipas hash-it SHA-256 për skriptin e vet (pa `'unsafe-inline'`); `connect-src` lejon `https:` sepse URL-ja e ofruesit të përputhshëm me OpenAI zgjidhet nga përdoruesi. Emrat e modeleve te paravendosjet (Groq, OpenRouter, Together, Mistral etj.) ndryshojnë shpesh dhe nuk mund të verifikoheshin më 11.10.2026: ndryshoni fushën "Model" nëse një ofrues përgjigjet me gabim. Me ofruesin e parazgjedhur "motor i thjeshtë lokal" ose me modele të shkarkuara tashmë, bisedat nuk largohen nga pajisja.
- Kur shërbehet me HTTPS, `sw.js` (opsional) regjistrohet dhe ruan në cache "app shell"; nuk i prek `localStorage`.

## Ku ruhet kujtesa juaj dhe si ta fshini

- Gjithçka (shokë, kujtime, biseda, cilësime) është në `localStorage` të këtij shfletuesi, çelësi `constelar_state_v1`; asgjë nuk ruhet në server. Kujtimet janë në objektin `memories` të çdo shoku (tri lista: permanent, evolving, discovered).
- Fshini një kujtim: butoni ✕ pranë tij. **Fshini gjithë kujtesën e një shoku:** butoni "Delete all memory of this companion" në skedën Memory (kërkon konfirmim; bisedat dhe cilësimet mbeten). Fshini një shok të tërë: butoni i fshirjes në shiritin anësor. Fshini gjithçka: "Wipe" në panelin e të dhënave/kopjeve rezervë, ose pastroni të dhënat e faqes në shfletues.
- Eksportoni (⇩) më parë nëse doni një kopje; kujtesa e fshirë nuk mund të rikthehet.

## Marrëdhënia me AI-Liber

Constelar përputhitet pjesërisht me [AI-Liber](https://github.com/chiuta/AI-Liber): të dy ju lejojnë të zgjidhni një ofrues IA ose një model lokal. Constelar shton shokë me kujtesë të qëndrueshme e të dukshme (orbita dhe hartë lidhjesh); AI-Liber është një bisedë e përgjithshme. Asgjë nuk u bashkua dhe asgjë nuk u hoq nga asnjëri aplikacion.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` (opsionalisht edhe `sw.js`, për instalim si aplikacion në një server HTTPS) dhe hapeni në shfletues. Pa internet punojnë motori i thjeshtë lokal dhe modelet WebLLM të shkarkuara tashmë në cache; ofruesit e jashtëm dhe shkarkimi i parë i WebLLM kërkojnë internet.

## Licenca

MIT për kodin dhe strukturën e aplikacionit — shihni skedarin `LICENSE`. Çdo bibliotekë e palëve të treta e përfshirë në skedar ruan licencat e veta. Përmbajtja e krijuar nga përdoruesi mbetet e tij.

## Auditimi

Auditim: 2026-10-10 — verifikuar me Playwright dhe axe-core; paraqitja e përmbajtjes (mesazhe, kujtime, përmbledhje) përdor `escapeHtml` (testuar me një payload `<img onerror>`); eksporti i të dhënave e fsheh çelësin API. Rregulluar: shiriti i sipërm në ekran të ngushtë (skeda "Memory" dilte jashtë ekranit). Raundi 2 (2026-10-11): formulimi "100% local" shfaqej vetëm në fushën "About" në GitHub, jo në faqe; teksti i faqes (meta description, "stored locally", cilësimet) është i saktë: të dhënat qëndrojnë në shfletues, dhe teksti shkon te një IA e jashtme, te Pollinations ose te CDN-ja `esm.run` (WebLLM) vetëm nëse zgjidhni atë ofrues. Pa CSP dhe pa SRI për WebLLM: `import()` dinamik nga `esm.run` nuk mund të mbajë atribut `integrity`, dhe `connect-src` do të duhej të lejonte çdo host të zgjedhur nga përdoruesi (Base URL i lirë), kështu që një CSP e dobishme do të ishte po aq e gjerë sa mungesa e saj. Teksti i saktë për "About" (për t'u zbatuar manualisht në GitHub): "AI companions with memory stored locally in the browser; messages go to an external provider only if you choose it."

## Historiku / Changelog

- 2.0.1 — 2026-10-27: buton i ri "Delete all memory of this companion" në skedën Memory (konfirmim, bisedat dhe cilësimet mbeten); shënim për mbivendosjen e pjesshme me AI-Liber (aplikacion dhe README); "Where your memory is stored" në seksionin e privatësisë; rreshtat Status / Offline. Detaje në CHANGELOG.md.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti
- 1.3.4 — 2026-10-22: Siguria: çelësi API nuk ruhet më si tekst i thjeshtë në localStorage; mbahet në sessionStorage (deri sa mbyllet skeda), çelësat e ruajtur nga versionet e vjetra migrohen dhe fshihen, një kuti opsionale "Remember on this device" (me paralajmërim) e mban qëllimisht, dhe eksportet nuk e përmbajnë kurrë.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600,000 iteracione, mbrojtje kundër clickjacking
- 1.3.2 — 2026-10-22: Pëlqimi për Pollinations, konfirmimi i URL-së së pasigurt, konfirmimi i mbishkrimit gjatë importit dhe njoftimet e zërit/importit përdorin dialogë dhe njoftime brenda faqes në vend të window.confirm/alert; fusha e kërkimit dhe kutia e mesazhit kanë tani emra të arritshëm (të përkthyer); një h1 e vetme në faqe (marka), emri i shokut dhe titujt e gjendjes boshe janë h2; objektiva prekjeje më të mëdhenj dhe tekst ≥ 12 px në celular.

- 1.3.1 — 2026-10-22: **rregullim**: titulli i faqes ndjek gjuhën e zgjedhur; shokët demo të paprekur (profili, kujtimet) rishkruhen në gjuhën e re kur ndryshon gjuha.
### 1.3.6 — 2026-10-22
- WebLLM nuk vjen më nga një CDN: biblioteka `@mlc-ai/web-llm@0.2.84` dhe worker-i (`vendor/web-llm-worker.mjs`, një skedar real në vend të një blob-i që importonte nga `esm.run`) janë në `vendor/`. Bibliotekat e modeleve (`.wasm`) vijnë nga një commit i fiksuar i `binary-mlc-llm-libs` dhe verifikohen me SHA-256 SRI (refuzohen në rast mospërputhjeje, me mesazh të përkthyer). CSP heq `esm.run` dhe `cdn.jsdelivr.net` nga `script-src`.
- Tekste të reja (biblioteka nuk u ngarkua, dështim integriteti) në 8 gjuhë. Madhësia e shtuar: ~5.8 MB (WebLLM). `NOTICE.md` e re.

### 1.2.0 — 2026-10-18
- Rregulluar: importimi i një skedari shokësh pa `settings` nuk e rivendos më gjuhën, ofruesin dhe modelin (ato aktuale mbeten).
- Kopja rezervë e pa enkriptuar (kit 1.1.0) nuk përmban më çelësin API; ajo e enkriptuar me fjalëkalim e ruan. Kur rikthehet një kopje rezervë e pa enkriptuar, çelësi futet sërish.

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 1.0.0 — 2026-10-12
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (dritarja "About", në 7 gjuhë).

### 11 tetor 2026 (raundi 7)
- Rregulluar: për "what do you remember about me?" motori lokal tani citon vetëm fakte reale për përdoruesin; shënimi i mirëseardhjes i shokut demo te "Discovered" ("Right now she's chatting through the instant local engine…") u shënua si sugjerim (`hint`) dhe u përjashtua nga përgjigjja e kujtimit, nga prompti i dërguar te IA dhe nga referencat e motorit lokal (përfshirë për të dhënat e ruajtura më parë, të njohura nga teksti i tyre). Riprodhuar dhe verifikuar në shfletues.
- Përmirësuar: nxjerrja heuristike e fakteve, në të 7 gjuhët: "iubesc/I love/j'adore…", "mi-e frică de/I'm afraid of/j'ai peur de…", marrëdhënie dhe kafshë të emërtuara ("my friend Maria"), dhe fraza e mbajtur pritet te lidhëza e parë ("hiking and I'm afraid…" → "hiking"). Motori mbetet heuristik dhe i kufizuar.

### 11 tetor 2026 (raundi 6)
- Shtuar: buton kopjimi te çdo mesazh (i përkthyer në 7 gjuhë), skica të qëndrueshme për çdo shok.
- Siguria: CSP me `script-src` sipas hash-it në vend të `'unsafe-inline'` (burimet e jashtme të pandryshuara: `esm.run`, `cdn.jsdelivr.net`).

### 11 tetor 2026
- Rregulluar: motori lokal me rregulla tani u përgjigjet pyetjeve për përdoruesin ("What is my name?", "Cine sunt?", "Que sais-tu de moi ?" etj., në të 7 gjuhët) me faktet "discovered" nga kujtesa; pa fakte, thotë shprehimisht se nuk ka asgjë të kujtuar.
- Rregulluar: përmbledhjet e fakteve (konfirmimi "Good to know …" dhe faktet e nxjerra automatikisht) nuk priten më në mes të fjalës ose te apostrofi (kufiri 30 → 80/60 karaktere, me kthim te fjala e plotë e fundit).
- Shtuar: politikë CSP (connect-src `'self'`, `https:` për ofruesit e IA-së të konfigurueshëm nga përdoruesi dhe HTTP loopback për Ollama/LM Studio; skripte vetëm nga `esm.run`/`cdn.jsdelivr.net` për WebLLM).
- Rregulluar: arritshmëria: titull h1, dritare modale me emra, kontrast për orën e mesazhit; 0 shkelje axe-core në 1280 dhe 360 px.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Përmbledhje

Constelar është një aplikacion me një skedar të vetëm për shokë IA me kujtesë lokale e të dukshme (permanent / evolving / discovered). Të dhënat ndodhen në localStorage (`constelar_state_v1`). Ofruesit e IA-së: WebLLM në skedë, Anthropic, i përputhshëm me OpenAI, Pollinations, Gemini Nano i Chrome, ose një motor i thjeshtë lokal me rregulla. Hostet e jashtëm kontaktohen vetëm kur i zgjidhni (API-të e ofruesve, skedarët e modeleve Hugging Face/GitHub për WebLLM, Pollinations). Ndërfaqe në 8 gjuhë.
