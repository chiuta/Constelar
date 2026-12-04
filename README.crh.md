# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.5 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** muqayyet (2.0.1). Suniy zekâ saylayıcıları ve WebLLM bu teşkerüvde aqiqiy serverlerde tekşerilmedi.

**Oflayn:** qısmen. Cevap ve basit yerli motor ilk ziyaretten soñ oflayn işleyler; WebLLM modelleri bir kere yüklenir, diger bütün suniy zekâ saylayıcıları şebeke bağlantısını talap etter.

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Aqiqiy hafızalı, brauzerde yerli saqlanğan suniy zekâ yoldaşları, bir HTML dosyasında.

**Canlı ilova:** https://chiuta.github.io/Constelar/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Constelar — bir yaki daa çoq suniy zekâ "yoldaşını" (aile, dost, romantik, hikâye / rol oyunı) yaratqan ilovadır (ihtiyariy olaraq PWA). Er birinde öz şahsiyeti, bağlamı ve yıldızlar toplusı kibi tasvirlengen öz hafızası bar. Malümat brauzerde qala; sen haricî suniy zekâ saylayıcısını saylamasañ yaki WebLLM modelini yüklememesen, cihazdan hiç bir şey çıqmay. İlova büyüklerge mevcutlanğan ve insan munasebetlerini yaki terapiyanı almaştırmay (ilovadaki ihtar).

## İmkânlar

- **Bağlantı haritası (2.0)**: Hafıza sekmesinde "Orbitalar / Bağlantı haritası" almaştırıcısı hatıralarnı metinde yazılğan `#etiketlerge` köre yıldızlar ve yıldızlar toplusı olaraq köstere (meselâ "musiqini sever #musiqi"); qıdırma, kategoriya ve yıldızlar toplusı süzgüçleri, **saqlanğan sahnelar** (yoldaş başına) ve **PNG suret eksportı**. Etiketler yalñız hatıra metininde, yerli olaraq bulunalar; yañı satırlar 8 tilniñ episine tercime etilgen.
- Birqaç yoldaş: isim, munasebet türü, hasiyetler, bağlam / tarih, öz suniy zekâ saylayıcısı yaki umumiy olğan; tesadüfiy yoldaş yaratqan bir tüyme.
- Er yoldaş içün eki sekme: **Sohbet** ve **Hafıza**. Hafızanıñ üç kategoriyası bar: *Daimiy*, *Inkişaf etken*, *Keşf etilgen* (soñkisi ihtiyariy avtomatik çıqarma ile), tafsilât içün tuqunılabilgen yıldızlar olaraq köstere.
- Ayarlarda suniy zekâ saylayıcıları: WebLLM (WebGPU vasıtasıynen sekmede işleygen, bir kere yüklengen model, 1B / 3B / 8B variantları), Anthropic (Claude), OpenAI ile uyğun (Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama hazır ayarları), Pollinations (hesapsız), Chrome'nıñ yerleşik Gemini Nano'sı ve qaideler esasında basit yerli motor (neyron şebekesi degil; sohbette şöyle belgilengen).
- "Bağlantını tekşer", sazlanabilgen aralıqta (daqqa; 0 = öçük) "Bu — suniy zekâ" hatırlatması, cevaplarnıñ sesli oqulması (speechSynthesis).
- Mesajlardan faktlarnıñ yerli çıqarılması (tercihler, qorqular, yaqın insanlar ve areketler, meşğuliyet, ev) 8 tilde, "Keşf etilgen" bölümünde köstere.
- Sohbet hulâsası ("Sohbet hulâsası", söz sıklığına köre yerli esaplanğan) ve sohbetniñ eksportı.
- Bütün malümatnıñ eksportı / importı (⇩ / ⇧).
- Er mesajda "Mesajnı kopiyala" tüymesi (⧉); mesaj saasındaki taslaqlar yoldaş başına saqlana (yañıdan yüklengennen soñ da).
- Yan panelden ulaşılğan buhran resurslari ve belli ifadeler tapılğanda emniyet diyalogı.
- "Paylaş" menyusı (bağlantı, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- 8 tilde arayüz: İngilizce, Romençe, Fransızca, İtalyanca, İspanyolca, Portugalça, Almanca, Macarca.

## Qullanıcı rehberi

1. Saifeni aç ve "+ Yañı yoldaş" (yaki "+ İlk yoldaşıñnı yarat") tüymesine bas.
2. İsimni, munasebet türünü, hasiyetlerni ve bağlamnı toldur; suniy zekâ saylayıcısını seç ("Ayarlardaki kibi (umumiy)" yaki başqası), soñra "Yarat".
3. **Sohbet** sekmesinde mesajnı yaz ve "Yiber"ge yaki `Enter`ge bas (yañı satır içün `Shift+Enter`).
4. **Hafıza** sekmesinde Daimiy / Inkişaf etken / Keşf etilgen kategoriyalarına "+" ile hatıralar ekle.
5. Aqiqiy suniy zekâ içün ⚙ (Suniy zekâ ayarları) aç, "Saylayıcı"nı seç, API açqıçını kirset (kerek olsa "Esas URL" / "Model"), "Bağlantını tekşer"ni qullan, soñra "Saqla". WebLLM içün "Modelni yükle ve başla"ğa bas.
6. Tilni 🌐 tüymesinden yaki Ayarlardaki "Til" saylayıcısından deñiştir.
7. Malümatnı ⇩ (eksport) ile saqla ve ⇧ (import) ile tiklet.
8. `Esc` modal penceralerni yapa. ℹ "Constelar aqqında" ve şartlar/mahremiylikni aça.

## Mahremiylik ve şebeke

- **Yerli saqlama:** `localStorage`, açqıç `constelar_state_v1` (yoldaşlar, hatıralar, sohbetler ve ayarlar; API açqıçı yoq). API açqıçı bu sekme yapılğanğa qadar `sessionStorage`de qala yaki sen açqanda parol kasasında şifrelengen alda saqlana. Yiberilmegen mesaj taslaqları `constelar_drafts_v1` qullana ve yiberilgende sil. İlova `localStorage`ni tekşere ve ulaşılmasa haber bere. Cookie yoq.
- **Bağlanılğan hostlar, yalñız seniñ areketiñnen:**
  - saylanğan suniy zekâ saylayıcısı: `api.anthropic.com`, `api.openai.com` yaki diger Esas URL (hazır ayarlardaki `openrouter.ai` dahil), mesajlar ve açqıç doğrudan brauzerden yiberile;
  - `text.pollinations.ai`, eger Pollinationsni saylasañ (ilova bir kere razılıq soray) — Bu Pollinations'nıñ klassik anonim API'sidir: IP başına çeklengen, çalışma müddeti kafaleti yoq; yañı `gen.pollinations.ai` açqıç talap eter;
  - `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (model kitapçası `.wasm`, sabitlengen commit, SHA-256 SRI ile tasdıqlanğan) ve saylanğan modelniñ ağırlıqları içün `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) (sabitlengen hash yoq), eger WebLLM qullansañ (`@mlc-ai/web-llm@0.2.84` kitapçasınıñ özü `vendor/`de);
  - `iasp.info` bağlantıları (buhran resurslari) ve "Paylaş" tüymeleri yalñız basılğanda açıla.
- Analitika yoq. Saifede CSP siyaseti (meta) bar, öz skripti içün SHA-256 hash ile `script-src` (`'unsafe-inline'` yoq); OpenAI ile uyğun saylayıcınıñ URL'ini qullanıcı saylağanı içün `connect-src` `https:`ge izin bere. Hazır ayarlardaki model isimleri (Groq, OpenRouter, Together, Mistral ve ilâ.) çoq deñişe ve 11.10.2026 tarihinde tekşerilmedi: saylayıcı hata ile cevap berse, "Model" saasını tüzet. Başından saylanğan "basit yerli motor" saylayıcısı ile yaki endi yüklengen modeller ile sohbetler cihazdan çıqmay.
- HTTPS üzerinden hızmet etilgende `sw.js` (ihtiyariy) qayd ola ve "ilova qabuğını" keşte saqlay; `localStorage`ke tokunmay.

## Hafızañ nerede saqlana ve nasıl sil

- Ep şey (yoldaşlar, hatıralar, sohbetler, ayarlar) bu brauzerniñ `localStorage`indedir, açqıç `constelar_state_v1`; hiç bir şey serverde saqlanmay. Hatıralar er yoldaşnıñ `memories` obyektindedir (üç liste: permanent, evolving, discovered).
- Bir hatırany sil: yanındaki ✕ tüymesi. **Bir yoldaşnıñ bütün hafızasını sil:** Hafıza sekmesindeki "Bu yoldaşnıñ bütün hafızasını sil" tüymesi (tasdıq soray; sohbetler ve ayarlar qala). Bütün yoldaşnı sil: yan paneldeki sil tüymesi. Ep şeyni sil: malümat/yedek panelindeki "Wipe" yaki brauzerde sayt malümatını temizle.
- Kopiya isteseñ evel eksport et (⇩); silingen hafıza tiklenmey.

## AI-Liber ile alâqa

Constelar [AI-Liber](https://github.com/chiuta/AI-Liber) ile qısmen kesişe: ekisi de suniy zekâ saylayıcısını yaki yerli modelni saylamağa imkân bere. Constelar daimiy, körüngen hafızalı (orbitalar ve bağlantı haritası) yoldaşlar ekley; AI-Liber — umumiy sohbet. İki ilovanıñ da hiç biri birleştirilmedi yaki silinmedi.

## Yerli / oflayn işletüv

`index.html` dosyasını yükle (ihtiyariy olaraq HTTPS serverinde ilova kibi quruv içün `sw.js` de) ve brauzerde aç. İnternetsiz basit yerli motor ve keşke endi yüklengen WebLLM modelleri işley; haricî saylayıcılar ve ilk WebLLM yüklemesi internet talap etter.

## Lisenziya

İlovanıñ kodu ve strukturası içün MIT — `LICENSE` dosyasına baq. Dosyağa kirgizilgen üçünci taraf kitapçaları öz lisenziyalarını saqlay. Qullanıcı yaratqan mezmun qullanıcınıñ qala.

## Denetleme

Denetleme: 2026-10-10 — Playwright ve axe-core ile tasdıqlandı; mezmun kösterüvi (mesajlar, hatıralar, hulâsa) `escapeHtml` qullana (`<img onerror>` yükü ile tekşerildi); malümat eksportı API açqıçını boşata. Tüzetildi: dar ekranda üst çubuq ("Hafıza" sekmesi ekrandan çıqa edi). 2-nci devir (2026-10-11): "100% yerli" ibaresi yalñız GitHub'daki "About" saasında bulunğan edi, saifede degil; saife metni (meta tasvir, "yerli saqlanğan", ayarlar) doğrudır: malümat brauzerde qala, metin ise yalñız o saylayıcını saylasañ haricî suniy zekâge, Pollinations'qa yaki `esm.run` CDN'ine (WebLLM) bara. "About" içün doğru metin (GitHub'da qolnen tatbiq etilecek): "Brauzerde yerli saqlanğan hafızalı suniy zekâ yoldaşları; mesajlar yalñız sen saylasañ haricî saylayıcığa bara." WebLLM'de CSP ve SRI yoq: `esm.run` üzerinden dinamik `import()` `integrity` atributını taşıyamay ve `connect-src` qullanıcı saylağan er bir hostqa (serbest Esas URL) izin bermege mecbur olur edi; şuña köre faydalı CSP başından yoq olğanı kibi keñ olur edi.

## Tarih / Deñişiklikler jurnalı

- 2.0.1 — 2026-10-27: Hafıza sekmesinde yañı "Bu yoldaşnıñ bütün hafızasını sil" tüymesi (tasdıq; sohbetler ve ayarlar qala); AI-Liber ile qısmen kesişüv aqqında ihtar (ilova ve README); mahremiylik bölümünde "Hafızañ nerede saqlana"; Vaziyet / Oflayn satırları. Tafsilât CHANGELOG.md'de.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: tuqunuv hedefleri ve eñ az metin ölçüsi
- 1.3.4 — 2026-10-22: Emniyet: API açqıçı endi localStorage'de açıq metin olaraq saqlanmay; sessionStorage'de tutula (sekme yapılğanğa qadar), eski sürümlerde saqlanğan açqıçlar köçürile ve siline, ihtiyariy “Bu cihazda hatırla” işaretleme qutusı (ihtar ile) açqıçnı bilip-isteyip saqlay ve eksportlarda açqıç aslâ bulunmay.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 tekrar, clickjacking'ge qarşı qorçalav
- 1.3.2 — 2026-10-22: Pollinations razılığı, emniyetsiz URL tasdığı, importta üstüne yazuv tasdığı ve ses/import ihtarları window.confirm/alert yerine saife içi diyaloglar ve bildirimler qullana; qıdırma saası ve mesaj qutusı endi ulaşılabilir isimlerge saip (tercime etilgen); saifede bir h1 (marka), yoldaş ismi ve boş vaziyet serlevaları h2; telefonda büyükçe tuqunuv hedefleri ve ≥ 12 px metin.

- 1.3.1 — 2026-10-22: **tüzetme**: saife serlevası saylanğan tilni ketirir; tokunılmağan demo yoldaşlar (profil, hatıralar) til deñişkende yañı tilde yañıdan yazıla.
### 1.3.6 — 2026-10-22
- WebLLM endi CDN'den kelmey: `@mlc-ai/web-llm@0.2.84` kitapçası ve worker (`vendor/web-llm-worker.mjs`, `esm.run`den import etken blob yerine aqiqiy dosya) `vendor/`dedir. Model kitapçaları (`.wasm`) sabitlengen `binary-mlc-llm-libs` commit'inden kele ve SHA-256 SRI ile tasdıqlana (uyğunsızlıqta tercime etilgen haber ile ret etile). CSP `script-src`ten `esm.run` ve `cdn.jsdelivr.net`ni çıqara.
- Yañı metinler (kitapça yüklenmedi, bütünlik hatası) 8 tilde. Qoşulğan ölçü: ~5,8 MB (WebLLM). Yañı `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Tüzetildi: `settings`siz yoldaşlar dosyasını import etüv endi tilni, saylayıcını ve modelni sıfırlamay (cari olğanları qala).
- Şifrelenmegen yedek (kit 1.1.0) endi API açqıçını ihtiva etmey; parolnen şifrelengen onı saqlay. Şifrelenmegen yedek tiklengende açqıç yañıdan kirsetile.

### 1.1.0 — 2026-10-14
- Yedek ve malümat etiketleme (fff-kit).

### 1.0.0 — 2026-10-12
- Sürüm ve soñki yañartma tarihi ilovada köstere ("Aqqında" penceresi, 7 tilde).

### 11 Oktyabr 2026 (7-nci devir)
- Tüzetildi: "men aqqımda neni hatırlaysıñ?" soravında yerli motor endi yalñız qullanıcı aqqında aqiqiy faktlarnı keltire; "Keşf etilgen" bölümündeki demo yoldaşnıñ qarşılav notası ("Şimdi o tezden yerli motor vasıtasıynen sohbet eter…") işaret (`hint`) olaraq belgilendi ve hatırlav cevabından, suniy zekâge yiberilgen istemden ve yerli motornıñ añdırmalarından çıqarıldı (evelden saqlanğan malümat içün de, metininden tanılıp). Brauzerde tekrarlandı ve tasdıqlandı.
- Yahşılaştırıldı: evristik fakt çıqarma, 7 tilniñ episinde: "iubesc/I love/j'adore…", "mi-e frică de/I'm afraid of/j'ai peur de…", isimli munasebetler ve areketler ("my friend Maria") ve keltirilgen ibare ilk bağlayıcıda kesile ("hiking and I'm afraid…" → "hiking"). Motor evristik ve çeklengen qala.

### 11 Oktyabr 2026 (6-ncı devir)
- Qoşuldı: er mesajda kopiyalav tüymesi (7 tilge tercime etilgen), yoldaş başına devamlı taslaqlar.
- Emniyet: `'unsafe-inline'` yerine hash ile `script-src` olğan CSP (haricî menbalar deñişmedi: `esm.run`, `cdn.jsdelivr.net`).

### 11 Oktyabr 2026
- Tüzetildi: qaideler esasındaki yerli motor endi qullanıcı aqqındaki sorularğa ("Adım nedir?", "Cine sunt?", "Que sais-tu de moi ?" ve ilâ., 7 tilniñ episinde) hafızadaki "keşf etilgen" faktlar ile cevap bere; fakt olmasa, hiç bir şey hatırlamağanını açıq ayta.
- Tüzetildi: fakt hulâsaları (“Bilmege yahşı …” tasdığı ve avtomatik çıqarılğan faktlar) endi sözniñ ortasında yaki apostrofta kesilmey (sıñır 30 → 80/60 işaret, soñki bütün sözge qaytuv ile).
- Qoşuldı: CSP siyaseti (connect-src `'self'`, qullanıcı tarafından sazlanğan suniy zekâ saylayıcıları içün `https:` ve Ollama/LM Studio içün loopback HTTP; skriptler WebLLM içün yalñız `esm.run`/`cdn.jsdelivr.net`den).
- Tüzetildi: ulaşılabilirlik: h1 serlevası, isimli modal pencereler, mesaj saatı içün kontrast; 1280 ve 360 px'te 0 axe-core ihlâli.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alâqa: alexio@trom.tf

## Hulâsa

Constelar — yerli, körünüvli hafızalı (permanent / evolving / discovered) suniy zekâ yoldaşları içün bir dosyalı ilovadır. Malümat localStorage'de buluna (`constelar_state_v1`). Suniy zekâ saylayıcıları: sekmede WebLLM, Anthropic, OpenAI ile uyğun, Pollinations, Chrome'nıñ Gemini Nano'sı yaki qaideler esasında basit yerli motor. Haricî hostlarğa yalñız sen saylağanda bağlanıla (saylayıcı API'leri, WebLLM içün Hugging Face/GitHub model dosyaları, Pollinations). 8 tilde arayüz.
