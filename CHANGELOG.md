# Jurnal de modificări

## 2.3.3 — 2026-12-27

- Siguranță: detectorul de criză normalizează textul și acoperă formulări uzuale; starea coruptă nu mai e suprascrisă
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.3.2 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.3.1 — 2026-12-26

- Nucleul AI comun (fff-ai) nu mai folosește generatoare asincrone și `for await` (sintaxă ES2018), deci pagina se încadrează din nou în pragul de compatibilitate ES2017 (înainte, scriptul comun nu putea fi citit în browserele vechi, de ex. Chrome 55 sau Firefox 52). Răspunsul curge la fel, bucată cu bucată, iar anularea și erorile se tratează identic.
- Actualizare sigură: dacă pagina nu se descarcă la instalarea versiunii noi, instalarea eșuează și rămân versiunea veche și cache-ul ei (înainte, bara „versiune nouă” apărea oricum, iar „Actualizează” fără conexiune lăsa pagina de eroare a browserului).

## 2.3.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.2.7 — 2026-12-13

- Securitate: cheia API pleacă doar spre destinația pentru care a fost introdusă (un fișier importat nu mai poate schimba destinația); SEO: canonical, Open Graph, JSON-LD, robots.txt, sitemap.xml.

## 2.2.6 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.2.3 — 2026-11-19

- Cu stocarea blocată în browser (cookie-uri și date de site interzise, WebView fără stocare), aplicația pornește acum fără eroare: kitul 1.8.1 pune în loc o stocare în memorie, valabilă până la închiderea paginii (verificat cu `localStorage` care aruncă `SecurityError`; constatat de bateria adversarială din 19 noiembrie 2026)

## 2.2.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.2.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.2.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.1.11 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.1.4 — 2026-11-03

Etapa 9: versiunea API Anthropic (anthropic-version 2026-10-21, verificată în documentația oficială la 2026-11-03) și modelele vin dintr-un singur loc, nucleul AI comun (FFF.ai); temperature/top_p/top_k nu se mai trimit niciodată (eliminate în 2026-10-21); modele retrase înlocuite.

## 2.1.3 — 2026-11-03

Accesibilitate: meniul „Trimite către…” / „Primește…” stă într-un reper ARIA (regula axe «region»); secțiunea seifului folosește h2. Cod comun din hub.

## 2.1.2 — 2026-11-03

Plic FFF (.fff.json) v1: butonul „Trimite către…” (aplicații, fișier, clipboard, cod QR, alte file) și „Primește…”. Cod comun din hub: tools/fff-envelope.js (injectat, nu copiat de mână). Conversația activă se trimite ca text/markdown; se primește în caseta de scris.

## 2.1.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.1.1 — 2026-11-02

### Surse actualizate (runda 2, verificat la 2026-11-02)
- README (8 limbi): Pollinations precizat — API-ul clasic anonim e limitat pe IP și fără garanție de disponibilitate; noul gen.pollinations.ai cere cheie (verificat în APIDOCS.md al proiectului).
- Eticheta Pollinations („gratuit, fără cont și fără cheie”) completată în toate cele 8 limbi cu „cereri limitate”: accesul anonim există, dar este limitat (documentația Pollinations din iulie 2026; noua documentație folosește `gen.pollinations.ai` cu chei `pk_`/`sk_`). Punctul final `text.pollinations.ai` rămâne neschimbat; starea lui pe termen lung nu a putut fi confirmată din sursa oficială.

## 2.1.0 — 2026-10-31

### Securitate
- **Seif opțional cu parolă pentru cheia API „ținută minte”** (KeyVault 1.0.0: AES-256-GCM + PBKDF2-SHA256, 600 000 de iterații, sare aleatoare; aceeași componentă ca în ARENA, AI-Liber și Nexus, copiată identic). Cu seiful activ, cheia nu mai ajunge în clar nici în `localStorage`, nici în `sessionStorage`; la deschidere se cere parola. Fără seif, comportamentul rămâne cel de până acum (inclusiv avertismentul „necriptat”).
- Componenta rămâne **neauditată de un terț**; protecția nu ajută împotriva unui script rău intenționat care rulează pe aceeași origine cât seiful e deblocat.
- Copia de rezervă necriptată nu include blobul seifului.
- Test nou: `tests/keyvault-ui.test.mjs` (16 verificări: activare, absența cheii în clar, deblocare cu parolă greșită/corectă, salvare cu seiful deblocat, dezactivare). Testele existente `api-key-storage`, `memory-clear`, `a11y-touch` trec; `link-map` pică la fel și pe codul anterior (eroare de harness la `addInitScript`).
- `fff.config.json` declară cheile de stocare (inclusiv `constelar_apikey_vault`); `sw.js`: cache v7 → v8.

## 2.0.1 — 2026-10-27

Recenzie 2026-10-27.

### Adăugat
- Buton „Șterge toată memoria acestui companion” în fila Memorie (8 limbi), cu confirmare; conversațiile și setările rămân. Nu exista până acum (doar ștergerea unei singure amintiri sau a întregului companion).
- Notă în Setări AI (8 limbi) și în README despre suprapunerea parțială cu AI-Liber, cu legătură către AI-Liber (se deschide doar la clic).
- Secțiune în README: unde se păstrează memoria (`localStorage`, `constelar_state_v1`) și cum se șterge.
- `tests/memory-clear.test.mjs`; linii „Stare” și „Offline” în README și metadate.

### Modificat
- Versiune 2.0.1; cache-ul service worker-ului `v6` → `v7`; hash-urile CSP ale scripturilor inline recalculate.

### Neschimbat
- Nimic șters; fără dependențe noi.

Istoricul anterior (până la 2.0.0, 2026-10-26) este în secțiunea „Istoric / Changelog” din README.md.
