# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.5 · **Zadnje ažuriranje:** 22. 11. 2026.

**Status:** stabilna (2.0.1). AI pružatelji i WebLLM nisu provjereni na stvarnim poslužiteljima u ovom pregledu.

**Izvan mreže:** djelomično. Aplikacija i jednostavni lokalni mehanizam rade izvan mreže nakon prvog posjeta; WebLLM modeli preuzimaju se jednom, a svaki drugi AI pružatelj zahtijeva mrežnu vezu.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

AI suputnici sa stvarnom memorijom, pohranjenom lokalno u pregledniku, u jednoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/Constelar/

![Snimka zaslona](screenshot.en.png)

## Što je to

Constelar je aplikacija (po želji PWA) u kojoj stvarate jednog ili više AI „suputnika” (obitelj, prijatelj, romantična veza, priča / igranje uloga), svakog s vlastitom osobnošću, kontekstom i vlastitom memorijom prikazanom kao zviježđe. Podaci ostaju u pregledniku; ništa ne napušta uređaj osim ako odaberete vanjskog AI pružatelja ili preuzmete WebLLM model. Aplikacija je namijenjena odraslima i ne zamjenjuje međuljudske odnose niti terapiju (napomena u aplikaciji).

## Značajke

- **Karta veza (2.0)**: u kartici Memorija prekidač „Orbite / Karta veza” prikazuje uspomene kao zvijezde i zviježđa prema `#oznakama` napisanim u tekstu (npr. „voli #glazbu”); pretraga, filtri po kategoriji i zviježđu, **spremljene scene** (po suputniku) i **izvoz u PNG sliku**. Oznake žive samo u tekstu uspomene, lokalno; novi nizovi prevedeni su na svih 8 jezika.
- Više suputnika: ime, vrsta odnosa, osobine, kontekst / pozadinska priča, vlastiti AI pružatelj ili globalni; gumb za nasumično generiranje suputnika.
- Dvije kartice za svakog suputnika: **Chat** i **Memorija**. Memorija ima tri kategorije: *Trajna*, *Promjenjiva*, *Otkrivena* (potonja s neobveznim automatskim izdvajanjem), prikazane kao zvijezde koje možete dodirnuti za pojedinosti.
- AI pružatelji u Postavkama: WebLLM (model pokrenut u kartici putem WebGPU-a, preuzima se jednom, varijante 1B / 3B / 8B), Anthropic (Claude), kompatibilni s OpenAI-jem (unaprijed postavljeni Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama), Pollinations (bez računa), Chromeov izvorni Gemini Nano i jednostavan lokalni mehanizam temeljen na pravilima (nije neuronska mreža; kao takav je označen u chatu).
- „Provjera veze”, podsjetnik „Ovo je AI” u podesivom intervalu (minute; 0 = isključeno), čitanje odgovora naglas (speechSynthesis).
- Lokalno izdvajanje činjenica iz poruka (sklonosti, strahovi, bliske osobe i životinje, zanimanje, dom) na 8 jezika, prikazanih u „Otkrivenoj”.
- Sažetak razgovora („Sažetak razgovora”, izračunan lokalno prema učestalosti riječi) i izvoz razgovora.
- Izvoz / uvoz svih podataka (⇩ / ⇧).
- Gumb „Kopiraj poruku” (⧉) na svakoj poruci; skice u polju za poruku čuvaju se po suputniku (i nakon ponovnog učitavanja).
- Resursi za krizne situacije dostupni iz bočne trake i sigurnosni dijalog kad se otkriju određeni izrazi.
- Izbornik „Podijeli” (poveznica, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- Sučelje na 8 jezika: engleski, rumunjski, francuski, talijanski, španjolski, portugalski, njemački, mađarski.

## Korisnički vodič

1. Otvorite stranicu i pritisnite „+ Novi suputnik” (ili „+ Stvorite svog prvog suputnika”).
2. Ispunite ime, vrstu odnosa, osobine i kontekst; odaberite AI pružatelja („Kao u Postavkama (globalno)” ili drugog), zatim „Stvori”.
3. U kartici **Chat** napišite poruku i pritisnite „Pošalji” ili `Enter` (`Shift+Enter` za novi redak).
4. U kartici **Memorija** dodajte uspomene pomoću „+” u kategorijama Trajna / Promjenjiva / Otkrivena.
5. Za pravi AI otvorite ⚙ (AI postavke), odaberite „Pružatelj”, unesite API ključ (i, po potrebi, „Base URL” / „Model”), upotrijebite „Provjera veze”, zatim „Spremi”. Za WebLLM pritisnite „Preuzmi i pokreni model”.
6. Promijenite jezik gumbom 🌐 ili izbornikom „Jezik” u Postavkama.
7. Spremite podatke pomoću ⇩ (izvoz) i vratite ih pomoću ⇧ (uvoz).
8. `Esc` zatvara modalne prozore. ℹ otvara „O aplikaciji Constelar” te uvjete/privatnost.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage`, ključ `constelar_state_v1` (suputnici, uspomene, razgovori i postavke; bez API ključa). API ključ ostaje u `sessionStorage` dok se ova kartica ne zatvori ili se pohranjuje šifriran u sefu za lozinke kada to uključite. Neposlane skice poruka koriste `constelar_drafts_v1` i brišu se nakon slanja. Aplikacija testira `localStorage` i upozorava ako nije dostupan. Bez kolačića.
- **Poslužitelji s kojima se komunicira, samo na vašu radnju:**
  - odabrani AI pružatelj: `api.anthropic.com`, `api.openai.com` ili drugi Base URL (uključujući `openrouter.ai` u unaprijed postavljenim opcijama), pri čemu se poruke i ključ šalju izravno iz preglednika;
  - `text.pollinations.ai`, ako odaberete Pollinations (aplikacija jednom traži pristanak) — Ovo je klasični anonimni API tvrtke Pollinations: ograničen po IP-u, bez jamstva dostupnosti; noviji `gen.pollinations.ai` zahtijeva ključ.
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (biblioteka modela `.wasm`, fiksirani commit, provjerena pomoću SHA-256 SRI) i `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) za težine odabranog modela (bez fiksiranog hasha), ako koristite WebLLM (sama biblioteka `@mlc-ai/web-llm@0.2.84` nalazi se u `vendor/`);
  - poveznice na `iasp.info` (resursi za krizne situacije) i gumbi „Podijeli” otvaraju se samo klikom.
- Bez analitike. Stranica ima CSP politiku (meta), sa `script-src` prema SHA-256 hashu za vlastitu skriptu (bez `'unsafe-inline'`); `connect-src` dopušta `https:` jer URL pružatelja kompatibilnog s OpenAI-jem bira korisnik. Nazivi modela u unaprijed postavljenim opcijama (Groq, OpenRouter, Together, Mistral itd.) često se mijenjaju i nisu se mogli provjeriti 11. 10. 2026.: uredite polje „Model” ako pružatelj odgovori pogreškom. S zadanim pružateljem „jednostavni lokalni mehanizam” ili s već preuzetim modelima razgovori ne napuštaju uređaj.
- Kada se poslužuje preko HTTPS-a, `sw.js` (neobvezno) se registrira i sprema u predmemoriju „ljusku aplikacije” (app shell); ne dira `localStorage`.

## Gdje se pohranjuje vaša memorija i kako je izbrisati

- Sve (suputnici, uspomene, razgovori, postavke) nalazi se u `localStorage` ovog preglednika, ključ `constelar_state_v1`; ništa se ne pohranjuje na poslužitelju. Uspomene su u objektu `memories` svakog suputnika (tri popisa: permanent, evolving, discovered).
- Brisanje jedne uspomene: gumb ✕ pokraj nje. **Brisanje cijele memorije jednog suputnika:** gumb „Izbriši svu memoriju ovog suputnika” u kartici Memorija (traži potvrdu; razgovori i postavke ostaju). Brisanje cijelog suputnika: gumb za brisanje u bočnoj traci. Brisanje svega: „Wipe” u ploči podataka/sigurnosne kopije ili brisanje podataka web-mjesta u pregledniku.
- Prvo izvezite (⇩) ako želite kopiju; izbrisana memorija ne može se vratiti.

## Veza s AI-Liberom

Constelar se djelomično preklapa s [AI-Liber](https://github.com/chiuta/AI-Liber): oba omogućuju odabir AI pružatelja ili lokalnog modela. Constelar dodaje suputnike s trajnom, vidljivom memorijom (orbite i karta veza); AI-Liber je opći chat. Ništa nije spojeno niti uklonjeno ni iz jedne aplikacije.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` (po želji i `sw.js`, za instalaciju kao aplikacije na HTTPS poslužitelju) i otvorite ga u pregledniku. Bez interneta rade jednostavni lokalni mehanizam i WebLLM modeli već preuzeti u predmemoriju; vanjski pružatelji i prvo preuzimanje WebLLM-a zahtijevaju internet.

## Licenca

MIT za kôd i strukturu aplikacije — pogledajte datoteku `LICENSE`. Sve biblioteke trećih strana uključene u datoteku zadržavaju vlastite licence. Sadržaj koji stvori korisnik ostaje njegov.

## Revizija

Revizija: 2026-10-10 — provjereno pomoću Playwrighta i axe-corea; prikaz sadržaja (poruke, uspomene, sažetak) koristi `escapeHtml` (testirano s payloadom `<img onerror>`); izvoz podataka briše API ključ. Ispravljeno: gornja traka na uskom zaslonu (kartica „Memorija” izlazila je izvan zaslona). 2. krug (2026-10-11): formulacija „100 % lokalno” pojavljivala se samo u polju „About” na GitHubu, a ne na stranici; tekst stranice (meta opis, „pohranjeno lokalno”, postavke) je točan: podaci ostaju u pregledniku, a tekst odlazi vanjskom AI-ju, Pollinationsu ili CDN-u `esm.run` (WebLLM) samo ako odaberete tog pružatelja. Ispravan tekst za „About” (primijeniti ručno na GitHubu): „AI suputnici s memorijom pohranjenom lokalno u pregledniku; poruke odlaze vanjskom pružatelju samo ako ga odaberete.” Bez CSP-a i bez SRI-ja na WebLLM-u: dinamički `import()` s `esm.run` ne može imati atribut `integrity`, a `connect-src` morao bi dopustiti bilo koji host koji korisnik odabere (slobodni Base URL), pa bi korisna CSP bila široka koliko i nepostojanje CSP-a.

## Povijest / Dnevnik promjena

- 2.0.1 — 2026-10-27: novi gumb „Izbriši svu memoriju ovog suputnika” u kartici Memorija (potvrda, razgovori i postavke ostaju); napomena o djelomičnom preklapanju s AI-Liberom (aplikacija i README); „Gdje se pohranjuje vaša memorija” u odjeljku o privatnosti; retci Status / Izvan mreže. Pojedinosti u CHANGELOG.md.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: površine za dodir i minimalna veličina teksta
- 1.3.4 — 2026-10-22: Sigurnost: API ključ se više ne sprema kao običan tekst u localStorage; čuva se u sessionStorage (do zatvaranja kartice), ključevi spremljeni starijim verzijama migriraju se i brišu, neobvezna kućica „Zapamti na ovom uređaju” (s upozorenjem) čuva ga namjerno, a izvozi ga nikada ne sadrže.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga
- 1.3.2 — 2026-10-22: Pristanak za Pollinations, potvrda nesigurnog URL-a, potvrda prepisivanja pri uvozu te upozorenja za glas/uvoz koriste dijaloge i obavijesti unutar stranice umjesto window.confirm/alert; polje za pretraživanje i okvir za poruke sada imaju pristupačne nazive (prevedene); jedan h1 na stranici (marka), ime suputnika i naslovi praznih stanja su h2; veće površine za dodir i tekst ≥ 12 px na mobitelu.

- 1.3.1 — 2026-10-22: **ispravak**: naslov stranice prati odabrani jezik; neizmijenjeni demo suputnici (profil, uspomene) prepisuju se na novom jeziku kad se jezik promijeni.
### 1.3.6 — 2026-10-22
- WebLLM više ne dolazi s CDN-a: biblioteka `@mlc-ai/web-llm@0.2.84` i worker (`vendor/web-llm-worker.mjs`, prava datoteka umjesto bloba koji uvozi s `esm.run`) nalaze se u `vendor/`. Biblioteke modela (`.wasm`) dolaze iz fiksiranog commita `binary-mlc-llm-libs` i provjeravaju se pomoću SHA-256 SRI (odbijanje pri nepodudaranju, s prevedenom porukom). CSP uklanja `esm.run` i `cdn.jsdelivr.net` iz `script-src`.
- Novi tekstovi (biblioteka nije učitana, neuspjela provjera cjelovitosti) na 8 jezika. Dodana veličina: ~5,8 MB (WebLLM). Novi `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Ispravljeno: uvoz datoteke suputnika bez `settings` više ne resetira jezik, pružatelja i model (trenutni ostaju).
- Nešifrirana sigurnosna kopija (kit 1.1.0) više ne sadrži API ključ; ona šifrirana lozinkom ga zadržava. Pri vraćanju nešifrirane sigurnosne kopije ključ se ponovno unosi.

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 1.0.0 — 2026-10-12
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (prozor „O aplikaciji”, na 7 jezika).

### 11. listopada 2026. (7. krug)
- Ispravljeno: na pitanje „što pamtiš o meni?” lokalni mehanizam sada citira samo stvarne činjenice o korisniku; uvodna napomena demo suputnika u „Otkrivenoj” („Right now she's chatting through the instant local engine…”) označena je kao nagovještaj (`hint`) i isključena iz odgovora na prisjećanje, iz upita poslanog AI-ju i iz referenci lokalnog mehanizma (uključujući za ranije spremljene podatke, prepoznate po tekstu). Reproducirano i provjereno u pregledniku.
- Poboljšano: heurističko izdvajanje činjenica, na svih 7 jezika: „iubesc/I love/j'adore…”, „mi-e frică de/I'm afraid of/j'ai peur de…”, imenovani odnosi i životinje („my friend Maria”), a zadržana fraza odsijeca se kod prvog veznika („hiking and I'm afraid…” → „hiking”). Mehanizam ostaje heuristički i ograničen.

### 11. listopada 2026. (6. krug)
- Dodano: gumb za kopiranje na svakoj poruci (preveden na 7 jezika), trajne skice po suputniku.
- Sigurnost: CSP sa `script-src` prema hashu umjesto `'unsafe-inline'` (vanjski izvori nepromijenjeni: `esm.run`, `cdn.jsdelivr.net`).

### 11. listopada 2026.
- Ispravljeno: lokalni mehanizam temeljen na pravilima sada odgovara na pitanja o korisniku („What is my name?”, „Cine sunt?”, „Que sais-tu de moi ?” itd., na svih 7 jezika) „otkrivenim” činjenicama iz memorije; bez činjenica izričito kaže da nema ništa zapamćeno.
- Ispravljeno: sažeci činjenica (potvrda „Good to know …” i automatski izdvojene činjenice) više se ne režu usred riječi ili kod apostrofa (ograničenje 30 → 80/60 znakova, s povratkom na zadnju cijelu riječ).
- Dodano: CSP politika (connect-src `'self'`, `https:` za AI pružatelje koje korisnik može konfigurirati i loopback HTTP za Ollama/LM Studio; skripte samo s `esm.run`/`cdn.jsdelivr.net` za WebLLM).
- Ispravljeno: pristupačnost: naslov h1, imenovani modalni prozori, kontrast vremena poruke; 0 povreda axe-corea pri 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak

Constelar je aplikacija u jednoj datoteci za AI suputnike s lokalnom, vidljivom memorijom (trajna / promjenjiva / otkrivena). Podaci se nalaze u localStorageu (`constelar_state_v1`). AI pružatelji: WebLLM u kartici, Anthropic, kompatibilni s OpenAI-jem, Pollinations, Chromeov Gemini Nano ili jednostavan lokalni mehanizam temeljen na pravilima. Vanjski hostovi kontaktiraju se samo kada ih odaberete (API-ji pružatelja, datoteke modela s Hugging Facea/GitHuba za WebLLM, Pollinations). Sučelje na 8 jezika.
