# Constelar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.5 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı (2.0.1). Yapay zekâ sağlayıcıları ve WebLLM bu incelemede gerçek sunucularda denenmedi.

**Çevrimdışı:** kısmen. Uygulama ve basit yerel motor ilk ziyaretten sonra çevrimdışı çalışır; WebLLM modelleri bir kez indirilir ve diğer tüm yapay zekâ sağlayıcıları ağ bağlantısı gerektirir.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gerçek belleğe sahip, tarayıcıda yerel olarak saklanan yapay zekâ arkadaşları, tek bir HTML dosyasında.

**Canlı uygulama:** https://chiuta.github.io/Constelar/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Constelar, bir veya daha fazla yapay zekâ "arkadaşı" (aile, dost, romantik, hikâye / rol yapma) oluşturduğunuz bir uygulamadır (isteğe bağlı olarak PWA). Her birinin kendi kişiliği, bağlamı ve bir takımyıldız olarak görselleştirilen kendine ait bir belleği vardır. Veriler tarayıcıda kalır; siz harici bir yapay zekâ sağlayıcısı seçmedikçe veya bir WebLLM modeli indirmedikçe hiçbir şey cihazdan çıkmaz. Uygulama yetişkinler için tasarlanmıştır ve insan ilişkilerinin ya da terapinin yerini tutmaz (uygulamadaki not).

## Özellikler

- **Bağlantı haritası (2.0)**: Bellek sekmesinde "Yörüngeler / Bağlantı haritası" anahtarı, anıları metne yazılan `#etiketlere` göre yıldızlar ve takımyıldızlar olarak gösterir (ör. "müziği sever #müzik"); arama, kategori ve takımyıldız filtreleri, **kayıtlı sahneler** (arkadaş başına) ve **PNG görüntü dışa aktarımı**. Etiketler yalnızca anı metninde, yerel olarak bulunur; yeni metinler 8 dilin hepsine çevrilmiştir.
- Birden çok arkadaş: ad, ilişki türü, özellikler, bağlam / geçmiş, kendi yapay zekâ sağlayıcısı veya genel olan; rastgele arkadaş oluşturan bir düğme.
- Her arkadaş için iki sekme: **Sohbet** ve **Bellek**. Belleğin üç kategorisi vardır: *Kalıcı*, *Gelişen*, *Keşfedilen* (sonuncusu isteğe bağlı otomatik çıkarımla), ayrıntılar için dokunabileceğiniz yıldızlar olarak gösterilir.
- Ayarlarda yapay zekâ sağlayıcıları: WebLLM (WebGPU üzerinden sekmede çalışan, bir kez indirilen model, 1B / 3B / 8B sürümleri), Anthropic (Claude), OpenAI uyumlu (Groq, OpenRouter, Together, Mistral, DeepSeek, xAI, Ollama ön ayarları), Pollinations (hesapsız), Chrome'un yerleşik Gemini Nano'su ve kurala dayalı basit bir yerel motor (sinir ağı değildir; sohbette bu şekilde etiketlenir).
- "Bağlantıyı sına", ayarlanabilir aralıkla (dakika; 0 = kapalı) "Bu bir yapay zekâ" hatırlatması, yanıtların sesli okunması (speechSynthesis).
- Mesajlardan olguların yerel olarak çıkarılması (tercihler, korkular, yakın kişiler ve hayvanlar, meslek, ev) 8 dilde, "Keşfedilen" bölümünde gösterilir.
- Sohbet özeti ("Sohbet özeti", sözcük sıklığına göre yerel olarak hesaplanır) ve bir sohbetin dışa aktarımı.
- Tüm verilerin dışa / içe aktarımı (⇩ / ⇧).
- Her mesajda "Mesajı kopyala" düğmesi (⧉); mesaj alanındaki taslaklar arkadaş başına saklanır (yeniden yüklemeden sonra da).
- Kenar çubuğundan erişilebilen kriz kaynakları ve belirli ifadeler algılandığında bir güvenlik iletişim kutusu.
- "Paylaş" menüsü (bağlantı, WhatsApp, X, Facebook, LinkedIn, Fediverse).
- 8 dilde arayüz: İngilizce, Rumence, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca, Macarca.

## Kullanım kılavuzu

1. Sayfayı açın ve "+ Yeni arkadaş" (veya "+ İlk arkadaşınızı oluşturun") düğmesine basın.
2. Adı, ilişki türünü, özellikleri ve bağlamı doldurun; yapay zekâ sağlayıcısını seçin ("Ayarlarla aynı (genel)" veya başka bir tane), ardından "Oluştur".
3. **Sohbet** sekmesinde mesajı yazın ve "Gönder"e ya da `Enter`'a basın (yeni satır için `Shift+Enter`).
4. **Bellek** sekmesinde Kalıcı / Gelişen / Keşfedilen kategorilerine "+" ile anılar ekleyin.
5. Gerçek bir yapay zekâ için ⚙ (Yapay zekâ ayarları) simgesini açın, "Sağlayıcı"yı seçin, API anahtarını girin (gerekirse "Temel URL" / "Model"), "Bağlantıyı sına"yı kullanın, ardından "Kaydet". WebLLM için "Modeli indir ve başlat"a basın.
6. Dili 🌐 düğmesinden veya Ayarlar'daki "Dil" seçicisinden değiştirin.
7. Verileri ⇩ (dışa aktar) ile kaydedin ve ⇧ (içe aktar) ile geri yükleyin.
8. `Esc` kipli pencereleri kapatır. ℹ "Constelar hakkında" ve kullanım koşulları/gizlilik bölümünü açar.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage`, anahtar `constelar_state_v1` (arkadaşlar, anılar, sohbetler ve ayarlar; API anahtarı yok). API anahtarı bu sekme kapanana kadar `sessionStorage` içinde kalır veya etkinleştirdiğinizde parola kasasında şifrelenmiş olarak saklanır. Gönderilmemiş mesaj taslakları `constelar_drafts_v1` kullanır ve gönderilince silinir. Uygulama `localStorage`'ı sınar ve kullanılamıyorsa uyarır. Çerez yok.
- **Bağlanılan sunucular, yalnızca sizin eyleminizle:**
  - seçilen yapay zekâ sağlayıcısı: `api.anthropic.com`, `api.openai.com` veya başka bir Temel URL (ön ayarlardaki `openrouter.ai` dahil); mesajlar ve anahtar doğrudan tarayıcıdan gönderilir;
  - Pollinations'ı seçerseniz `text.pollinations.ai` (uygulama bir kez onay ister) — Bu, Pollinations'ın klasik anonim API'sidir: IP başına sınırlıdır, çalışma süresi garantisi yoktur; daha yeni `gen.pollinations.ai` anahtar gerektirir;
  - WebLLM kullanırsanız `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40…/` (model kitaplığı `.wasm`, sabitlenmiş commit, SHA-256 SRI ile doğrulanır) ve seçilen modelin ağırlıkları için `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) (sabitlenmiş özet yok) (`@mlc-ai/web-llm@0.2.84` kitaplığının kendisi `vendor/` içindedir);
  - `iasp.info` bağlantıları (kriz kaynakları) ve "Paylaş" düğmeleri yalnızca tıklandığında açılır.
- Analitik yok. Sayfada bir CSP ilkesi (meta) vardır; kendi betiği için SHA-256 özetiyle `script-src` kullanılır (`'unsafe-inline'` yok); OpenAI uyumlu sağlayıcının URL'sini kullanıcı seçtiği için `connect-src` `https:` adreslerine izin verir. Ön ayarlardaki model adları (Groq, OpenRouter, Together, Mistral vb.) sık değişir ve 11.10.2026 tarihinde doğrulanamadı: bir sağlayıcı hata ile yanıt verirse "Model" alanını düzenleyin. Varsayılan "basit yerel motor" sağlayıcısıyla veya zaten indirilmiş modellerle sohbetler cihazdan çıkmaz.
- HTTPS üzerinden sunulduğunda `sw.js` (isteğe bağlı) kaydolur ve "uygulama kabuğunu" önbelleğe alır; `localStorage`'a dokunmaz.

## Belleğinizin nerede saklandığı ve nasıl silineceği

- Her şey (arkadaşlar, anılar, sohbetler, ayarlar) bu tarayıcının `localStorage` alanındadır, anahtar `constelar_state_v1`; hiçbir şey bir sunucuda saklanmaz. Anılar her arkadaşın `memories` nesnesindedir (üç liste: permanent, evolving, discovered).
- Bir anıyı silin: yanındaki ✕ düğmesi. **Bir arkadaşın tüm belleğini silin:** Bellek sekmesindeki "Bu arkadaşın tüm belleğini sil" düğmesi (onay ister; sohbetler ve ayarlar kalır). Bir arkadaşı tümüyle silin: kenar çubuğundaki sil düğmesi. Her şeyi silin: veri/yedek panelindeki "Wipe" veya tarayıcıda site verilerini temizleyin.
- Bir kopya istiyorsanız önce dışa aktarın (⇩); silinen bellek geri yüklenemez.

## AI-Liber ile ilişkisi

Constelar, [AI-Liber](https://github.com/chiuta/AI-Liber) ile kısmen örtüşür: ikisi de bir yapay zekâ sağlayıcısı veya yerel bir model seçmenize izin verir. Constelar, kalıcı ve görünür belleği (yörüngeler ve bağlantı haritası) olan arkadaşlar ekler; AI-Liber genel bir sohbettir. İki uygulamadan hiçbirine bir şey birleştirilmedi veya kaldırılmadı.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin (isteğe bağlı olarak, bir HTTPS sunucusunda uygulama olarak kurmak için `sw.js` de) ve tarayıcıda açın. İnternet olmadan basit yerel motor ve önbelleğe zaten indirilmiş WebLLM modelleri çalışır; harici sağlayıcılar ve ilk WebLLM indirmesi internet gerektirir.

## Lisans

Uygulamanın kodu ve yapısı için MIT — `LICENSE` dosyasına bakın. Dosyaya dahil edilen üçüncü taraf kitaplıklar kendi lisanslarını korur. Kullanıcının oluşturduğu içerik kullanıcıya aittir.

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile doğrulandı; içerik oluşturma (mesajlar, anılar, özet) `escapeHtml` kullanır (bir `<img onerror>` yüküyle sınandı); veri dışa aktarımı API anahtarını boşaltır. Düzeltilen: dar ekranda üst çubuk ("Bellek" sekmesi ekran dışına taşıyordu). 2. tur (2026-10-11): "%100 yerel" ifadesi yalnızca GitHub'daki "About" alanında geçiyordu, sayfada değil; sayfa metni (meta açıklaması, "yerel olarak saklanır", ayarlar) doğrudur: veriler tarayıcıda kalır ve metin yalnızca o sağlayıcıyı seçerseniz harici bir yapay zekâya, Pollinations'a veya `esm.run` CDN'ine (WebLLM) gider. "About" için doğru metin (GitHub'da elle uygulanacak): "Tarayıcıda yerel olarak saklanan belleğe sahip yapay zekâ arkadaşları; mesajlar yalnızca siz seçerseniz harici bir sağlayıcıya gider." WebLLM'de CSP ve SRI yok: `esm.run` üzerinden dinamik `import()` bir `integrity` özniteliği taşıyamaz ve `connect-src` kullanıcının seçtiği herhangi bir sunucuya (serbest Temel URL) izin vermek zorunda kalırdı; dolayısıyla yararlı bir CSP, hiç olmamasıyla aynı genişlikte olurdu.

## Geçmiş / Değişiklik günlüğü

- 2.0.1 — 2026-10-27: Bellek sekmesinde yeni "Bu arkadaşın tüm belleğini sil" düğmesi (onay; sohbetler ve ayarlar kalır); AI-Liber ile kısmi örtüşme notu (uygulama ve README); gizlilik bölümünde "Belleğinizin nerede saklandığı"; Durum / Çevrimdışı satırları. Ayrıntılar CHANGELOG.md içinde.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu
- 1.3.4 — 2026-10-22: Güvenlik: API anahtarı artık localStorage içinde düz metin olarak kaydedilmiyor; sessionStorage içinde tutuluyor (sekme kapanana kadar), eski sürümlerce kaydedilmiş anahtarlar taşınıp siliniyor, isteğe bağlı bir “Bu cihazda hatırla” onay kutusu (uyarıyla) anahtarı bilerek saklıyor ve dışa aktarımlar anahtarı asla içermiyor.
- 1.3.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığı (clickjacking) koruması
- 1.3.2 — 2026-10-22: Pollinations onayı, güvensiz URL onayı, içe aktarmada üzerine yazma onayı ve ses/içe aktarma uyarıları window.confirm/alert yerine sayfa içi iletişim kutuları ve bildirimler kullanıyor; arama alanı ve mesaj kutusu artık erişilebilir adlara sahip (çevrilmiş); sayfada tek bir h1 (marka), arkadaş adı ve boş durum başlıkları h2; mobilde daha büyük dokunma hedefleri ve ≥ 12 px metin.

- 1.3.1 — 2026-10-22: **düzeltme**: sayfa başlığı seçilen dili izliyor; dokunulmamış demo arkadaşlar (profil, anılar) dil değiştiğinde yeni dilde yeniden yazılıyor.
### 1.3.6 — 2026-10-22
- WebLLM artık bir CDN'den gelmiyor: `@mlc-ai/web-llm@0.2.84` kitaplığı ve çalışan (`vendor/web-llm-worker.mjs`, `esm.run` üzerinden içe aktaran bir blob yerine gerçek bir dosya) `vendor/` içinde. Model kitaplıkları (`.wasm`) sabitlenmiş bir `binary-mlc-llm-libs` commit'inden gelir ve SHA-256 SRI ile doğrulanır (uyuşmazlıkta çevrilmiş bir iletiyle reddedilir). CSP, `script-src` içinden `esm.run` ve `cdn.jsdelivr.net` adreslerini çıkarır.
- Yeni metinler (kitaplık yüklenmedi, bütünlük hatası) 8 dilde. Eklenen boyut: ~5,8 MB (WebLLM). Yeni `NOTICE.md`.

### 1.2.0 — 2026-10-18
- Düzeltildi: `settings` içermeyen bir arkadaş dosyasını içe aktarmak artık dili, sağlayıcıyı ve modeli sıfırlamıyor (mevcut olanlar kalıyor).
- Şifrelenmemiş yedek (kit 1.1.0) artık API anahtarını içermiyor; parolayla şifrelenmiş olan koruyor. Şifrelenmemiş bir yedek geri yüklenirken anahtar yeniden giriliyor.

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 1.0.0 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösteriliyor ("Hakkında" penceresi, 7 dilde).

### 11 Ekim 2026 (7. tur)
- Düzeltildi: "benim hakkımda ne hatırlıyorsun?" sorusunda yerel motor artık yalnızca kullanıcı hakkındaki gerçek olguları aktarıyor; "Keşfedilen" bölümündeki demo arkadaşın karşılama notu ("Şu anda anlık yerel motor üzerinden sohbet ediyor…") ipucu (`hint`) olarak işaretlendi ve hatırlama yanıtından, yapay zekâya gönderilen isteminden ve yerel motorun başvurularından hariç tutuldu (daha önce kaydedilen veriler için de, metninden tanınarak). Tarayıcıda yeniden üretildi ve doğrulandı.
- İyileştirildi: sezgisel olgu çıkarımı, 7 dilin hepsinde: "iubesc/I love/j'adore…", "mi-e frică de/I'm afraid of/j'ai peur de…", adlandırılmış ilişkiler ve hayvanlar ("my friend Maria") ve alıntılanan ifade ilk bağlaçta kesiliyor ("hiking and I'm afraid…" → "hiking"). Motor sezgisel ve sınırlı kalıyor.

### 11 Ekim 2026 (6. tur)
- Eklendi: her mesajda kopyalama düğmesi (7 dile çevrildi), arkadaş başına kalıcı taslaklar.
- Güvenlik: `'unsafe-inline'` yerine özet ile `script-src` kullanan CSP (harici kaynaklar değişmedi: `esm.run`, `cdn.jsdelivr.net`).

### 11 Ekim 2026
- Düzeltildi: kurala dayalı yerel motor artık kullanıcı hakkındaki soruları ("Adım ne?", "Cine sunt?", "Que sais-tu de moi ?" vb., 7 dilin hepsinde) bellekteki "keşfedilen" olgularla yanıtlıyor; olgu yoksa hiçbir şey hatırlamadığını açıkça söylüyor.
- Düzeltildi: olgu özetleri (“Bilmekte fayda var …” onayı ve otomatik çıkarılan olgular) artık sözcüğün ortasında veya kesme işaretinde kesilmiyor (sınır 30 → 80/60 karakter, son tam sözcüğe geri dönüşle).
- Eklendi: CSP ilkesi (connect-src `'self'`, kullanıcı tarafından yapılandırılabilen yapay zekâ sağlayıcıları için `https:` ve Ollama/LM Studio için geri döngü HTTP; betikler WebLLM için yalnızca `esm.run`/`cdn.jsdelivr.net` adreslerinden).
- Düzeltildi: erişilebilirlik: h1 başlığı, adlandırılmış kipli pencereler, mesaj saati için kontrast; 1280 ve 360 px'te 0 axe-core ihlali.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## Özet

Constelar, yerel ve görünür belleğe (permanent / evolving / discovered) sahip yapay zekâ arkadaşları için tek dosyalı bir uygulamadır. Veriler localStorage içinde bulunur (`constelar_state_v1`). Yapay zekâ sağlayıcıları: sekmede WebLLM, Anthropic, OpenAI uyumlu, Pollinations, Chrome'un Gemini Nano'su veya kurala dayalı basit bir yerel motor. Harici sunuculara yalnızca siz seçtiğinizde bağlanılır (sağlayıcı API'leri, WebLLM için Hugging Face/GitHub model dosyaları, Pollinations). 8 dilde arayüz.
