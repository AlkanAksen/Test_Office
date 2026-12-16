# Prompt Kayıtları (AI Kullanım Beyanı İçin)

Bu dosya, SENG 440 proje yönergesindeki **Declarations (AI use declaration)** gereksinimi için tutulan kronolojik prompt ve yapay zekâ kullanım kaydıdır. Yönerge gereği hangi aracın, nerede ve ne amaçla kullanıldığı burada belgelenir; TMMi eşleştirmesi, kanıtlar, uzman cevapları ve kavram yanılgılarının ekip tarafından doğrulanıp sahiplenilmesi gerekir.

---

## Kayıt #1
- **Tarih:** Bilinmiyor (16.12.2026 öncesi)
- **Araç / Model:** ChatGPT · GPT-6 Sol
- **Prompt (aynen):**
  > şimdi oyunda sen bir testing veznedarısın ve sana stakeholderlar şirket çalışanları tek tek incelemen için dokümanlar getiriyor sabah saat 8 de veznenin başına geçiyorsun her gün 2 doküman incelemen oluyor bunları inceleyip yolluyorsun
- **AI Özeti:** İlk oynanabilir HTML prototipi (`index.html`, `style.css`, `game.js`, `README.md`) hazırlandı. Gün 1 kapsamında K4 eğitim ve K5 akran incelemesi dosyaları, `UYGUN` / `EK KANIT` / `İADE ET` damgaları ve TMMi v2.0 dayanaklı geri bildirim akışı eklendi.

---

## Ara Promptlar (#2 – …)
- *Ara promptlar (#2…): kullanıcı tarafından eklenecek — bu oturumda mevcut değil.*

---

## Kayıt #N (Önceki Oturumun Son Promptu)
- **Tarih:** 16.12.2026 (yaklaşık 21:40 civarı)
- **Araç / Model:** ChatGPT · GPT-6 Astra
- **Prompt (aynen):**
  > OfficeCharacters_Basic_v1.0.1
  > diğer assetleri kullanmamışsın assetlerin hepsi burada var hepsini uygun olacak şekilde kullan
- **AI Özeti:** Klasördeki ofis eşyaları, Paper UI ve Pixel Map paketleri incelendi; `assets/` klasörüne ilk örnek varlıklar kopyalandı, `index.html`, `game.js` ve `style.css` içine ilk masa araçları (telefon, lamba, dosya rotası) yerleştirilmeye başlandı ancak bağlam yoğunlaştırma sırasında kesintiye uğradı.

---

## Kayıt #N+1
- **Tarih:** 16.12.2026 22:03
- **Araç / Model:** Antigravity · Claude Opus 5.5
- **Prompt (aynen):**
  > kaldığı yerden devam et
- **AI Özeti:** Mevcut konuşmada önceki oturum geçmişi bulunamadığı için depo durumu ve eksik teslim bileşenleri özetlenip kullanıcıdan yönerge ve kalınan nokta hakkında netleştirme istendi.

---

## Kayıt #N+2
- **Tarih:** 16.12.2026 22:07
- **Araç / Model:** Antigravity · Claude Opus 5.5
- **Prompt (aynen):**
  > ilk promt: şimdi oyunda sen bir testing veznedarısın ve sana stakeholderlar şirket çalışanları tek tek incelemen için dokümanlar getiriyor sabah saat 8 de veznenin başına geçiyorsun her gün 2 doküman incelemen oluyor bunları inceleyip yolluyorsun
  > En son promt: İlk oynanabilir HTML prototipini hazırladım: [Test Veznesi’ni aç](C:/Users/swind/Documents/ChatGPT/440proj/index.html). Dosyayı tarayıcıda açman yeterli.
  >
  > Saat 08.00’de vezne açılıyor. Meru karakterleriyle iki çalışan sırayla geliyor; her dosyada iki belgeyi inceleyip Uygun, Ek Kanıt veya İade Et damgası seçiyorsun. Kararın ardından TMMi dayanağıyla birlikte gerekçeli geri bildirim gösteriliyor.
  >
  > İlk gün K4 eğitim ve K5 akran incelemesi örneklerini içeriyor. K6 ve kalan görevler henüz eklenmedi; bu başlangıç prototipi. Masaüstü ve dar ekran düzenini kontrol ettim, iki dosyalık akış tamamlanıyor ve tarayıcı hatası oluşmuyor.
  > Test Veznesi — İlk GünWeb sitesiAçAç
  > 4 dosya düzenlendi+162-0Değişiklikleri görüntüleGeri AlDeğişiklikleri görüntüle
  > README.mdREADME.md+7-0
  > game.jsgame.js+106-0
  > index.htmlindex.html+48-0
  > 1 dosya daha göster
  >
  > GPT-6 Sol olan model GPT-6 Astra olarak değiştirildi.
  > OfficeCharacters_Basic_v1.0.1
  > diğer assetleri kullanmamışsın assetlerin hepsi burada var hepsini uygun olacak şekilde kullan
  > 2m 10s çalıştı
  > Klasördeki ofis eşyalarını, kâğıt arayüzünü ve harita setini de inceleyip sahneye uygun yerlerde kullanacağım.
  > Komutlar çalıştırdı
  > 4 görsel görüntülendi
  > Dört paketi de kullanacak düzeni netleştirdim: ofis eşyaları vezne ortamına ve masa araçlarına, Paper UI belge yüzeylerine, Pixel Map ise günleri gösteren etkileşimli dosya rotasına giriyor.
  > Paketleri ürün deneyimine yerleştirme
  > Düzenlendi style.css+2-0
  > Paketleri ürün deneyimine yerleştirme
  > Bağlam yoğunlaştırma kesintiye uğradı
  >
  > ara promtlarda var bundan sonrası için promt içeriklerini de kayıt tut
- **Eklenen Dosya:** SENG 440 – TMMi Learning Material Project yönerge PDF'i (13 sayfa).
- **AI Özeti:** `PROMPTS.md`, `AGENTS.md` ve `docs/YONERGE_OZET.md` oluşturuldu. 4 asset paketi `assets/` altına (`characters`, `office`, `paper`, `map`) düzenlendi; karakter yürüyüş/bekleme/el sallama animasyonları, 20 kare damga animasyonu, kitap görünümlü kural defteri, piksel saat, lamba ampul/titreşimi, sayfa çevirmeli dosya rotası, ilerleme çubuğu ve inceleme notu aracı eklendi. Tarayıcıda (`http://` ve `file://`, masaüstü ve mobil) doğrulandı.
