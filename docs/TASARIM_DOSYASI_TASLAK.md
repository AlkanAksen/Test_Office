# Test Office — tasarım dosyası çalışma taslağı

**Co-group / takım:** CO8_G15

> **Teslim belgesi değildir.** Köşeli parantezli alanlar ekip tarafından doldurulacak. TMMi/TAMAR eşleştirmesi, uzman cevapları ve kavram yanılgıları ekipçe kaynaklardan hazırlanıp doğrulanmalıdır. Pilot verisi gerçek katılımcılardan gelmelidir. Tamamlandıktan sonra co-group/takım koduyla PDF'ye dönüştürün.

## 1. Hedef öğrenen ve bağlam

Yazılım testi dersi almış, TMMi konusunda başlangıç düzeyinde yazılım mühendisliği öğrencisi veya yeni test mühendisi. Tek başına, kurulum gerektirmeden tarayıcıda oynar. **30–45 dakikalık hedef süre pilotla ölçülecek**; henüz doğrulanmadı.

## 2. Kapsam

K4: TMMi Seviye 3 Test Organization (3.1), Test Training Program (3.2), Test Process and Integration (3.3). K5: Non-functional Testing (3.4), Peer Reviews (3.5). K6: TAMAR değerlendirme planı, kanıt, derecelendirme, olgunluk seviyesi kararı ve değerlendirme bulgularına dayalı iyileştirme. Seviye 4–5 kapsam dışı. Co-group kapsam kaydı: **[form/tarih/ekip tarafından doldurulacak]**.

## 3. Ölçülebilir öğrenme kazanımları — ekip onayına sunulan taslak

| Kod | Oyundan sonra öğrenen ne yapabilir? | Düzey | Nasıl ölçülür? |
|---|---|---|---|
| O1 | K4 süreç iddiasını farklı belge türleriyle karşılaştırıp gerekçeli onay/iade kararı verir. | Analiz/değerlendirme | d1-c1, d1-c3, d2-c1; q1, q3, q4 |
| O2 | K5 akran incelemesi ve işlevsel olmayan test kanıtında eksik/çelişkili bulguyu değerlendirir. | Analiz/değerlendirme | d1-c2, d2-c2, d2-c3; q2, q5 |
| O3 | K6 değerlendirme kanıtı, hedef derecesi ve iyileştirme kaydına göre seviye/eylem kararını gerekçelendirir. | Uygulama/değerlendirme | d3-c1, d3-c2, d3-c3; q7, q8 |
| O4 | Eksik kanıtla doğrudan çelişen kanıtı ayırıp tarama kredisini gerekçeli kullanır. | Uygulama | Tarama kararı olan dosyalar; q6; oyun kayıtları/oyuncu notu |

**Önemli:** Oyundaki O1–O4 kodları öğrenme kazanımıdır; dersin K1–K6 ünite kodlarıyla karıştırılmamalıdır. `quiz.js` aynı kodları kullanır.

## 4. Alignment table

| Kazanım | Kaynak kapsamı | Vaka ve kanıt | Aktif görev | Geri bildirim | Ön/son test | Pilot ölçütü |
|---|---|---|---|---|---|---|
| O1 | K4, 3.1/3.2/3.3; kesin hedef/pratik/sayfa: **[ekip]** | d1-c1, d1-c3, d2-c1 | Kartları okuyup tarama ve damga seçimi | Vaka açıklaması ve kaynak dayanağı | q1, q3, q4 | O1 sorularında ön/son doğru sayısı; karar gerekçesi |
| O2 | K5, 3.4/3.5; kesin hedef/pratik/sayfa: **[ekip]** | d1-c2, d2-c2, d2-c3 | Çelişkiyi saptayıp tarama/damga seçimi | Vaka açıklaması ve kaynak dayanağı | q2, q5 | O2 sorularında ön/son doğru sayısı; karar gerekçesi |
| O3 | K6, TAMAR; yöntem bölümü/sayfa: **[ekip]** | d3-c1, d3-c2, d3-c3 | Kanıt, derece, seviye ve plan kararları | Vaka açıklaması ve kaynak dayanağı | q7, q8 | O3 sorularında ön/son doğru sayısı; karar gerekçesi |
| O4 | K4–K6 kanıt değerlendirme; kesin kaynaklar: **[ekip]** | Özellikle d1-c1, d1-c2, d2-c2, d3-c1 | Tarama kredisini kullanma veya kullanmama | Gerekli/gereksiz tarama puanı ve vaka açıklaması | q6; **[ekip: ikinci ölçüm maddesi gerekebilir]** | Gereksiz tarama sayısı ve gözlem notu |

## 5. Kaynak denetimi ve önerilen eşleştirme — ekip onayı bekliyor

Kaynaklar: `TMMi-Framework-model-V2.0 (1).pdf` (TMMi v2.0), `TMMi-Assessment-Method-Application-Requirements-R1.3.pdf` (TAMAR yöntem belgesi) ve `SENG 440 – From Test Process Assessment to Continuous Improvement (vSon) (1).pdf` (ders slaytları). Aşağıdaki sayılar PDF üzerinde yazan sayfa numarasıdır. **R1.3, TAMAR yöntem belgesinin sürümüdür; TMMi v2.0 süreç modeliyle karıştırılmamalıdır.** Bu, AI destekli kaynak bulma denetimidir; nihai alan/hedef/pratik ataması ile uzman kararının kabulü ekipçe yapılmalıdır.

| Vaka | Kaynakta bulunan ilgili bölüm | Oyun kararının denetim notu | Ekip onayı |
|---|---|---|---|
| d1-c1 | TMMi 3.2, G2/P2.2–P2.3, s. 86 | Katılım kaydı ile iş üzerindeki etki ayrımı kaynakta var. Tarama sonrası iade, kurgusal kayıtlarla tutarlı görünüyor. | **[üye/tarih]** |
| d1-c2 | TMMi 3.5, G2/P2.1–P2.3, s. 104–106 | İnceleme ve sorun çözümü/doğrulama ayrımı kaynakta var. Açık/doğrulanmamış kayıtlar iade kararını destekliyor. | **[üye/tarih]** |
| d1-c3 | TMMi 3.1, G1/P1.1–P1.3, s. 74–75; G2/P2.1–P2.3, s. 74–77; G3/P3.1–P3.2, s. 74, 77 | Organizasyon, roller ve kariyer uygulaması için üç kart olumlu kanıt sunuyor. Kurum geneli iddiasına örneklem yeterliliğini ekip tartışmalı. | **[üye/tarih]** |
| d2-c1 | TMMi 3.3 **Test Process and Integration**, G2/P2.1–P2.2, s. 88, 91; G3/P3.1–P3.3, s. 88, 91–93 | Yazılı modelin iki ekipte uygulanmaması yayılım/uyum iddiasına karşı kanıt. Eski “Test Lifecycle and Integration” adı düzeltildi. | **[üye/tarih]** |
| d2-c2 | TMMi 3.4, G2/P2.2–P2.3, s. 97–98; G5/P5.1, s. 101 | Ölçülebilir çıkış kriterleri ile gerçek koşum sonuçlarını karşılaştırmak için ek kayıt gerekli. Tarama sonrası onay kurgusal SLA değerleriyle tutarlı. | **[üye/tarih]** |
| d2-c3 | TMMi 3.5, G1/P1.1, s. 103–104; G2/P2.1–P2.3, s. 104–106; ayrıca 3.4 G2/P2.2, s. 97–98 | İnceleme hazırlığı ve güvenlik kapsamı ilgili; ancak “45 sayfa 12 dakikada” tek başına resmi eşik değildir. Kararı asıl destekleyen eksik hazırlık ve kaçan kritik kapsamdır. | **[üye/tarih]** |
| d3-c1 | TAMAR R1.3, 2.2.3.5.1, s. 8; 3.3.1, s. 13 | **Formal** değerlendirmede görüşme ve belge kanıtı gerekir. Oyun formal değerlendirme varsayıyor; bu varsayım açık tutulmalı. | **[üye/tarih]** |
| d3-c2 | TAMAR R1.3, 3.4.2.3–3.4.2.4, s. 14; 3.4.3.4–3.4.3.5, s. 15; Ek 2, s. 28–29 | P hedef, süreç alanını P'ye ve Seviye 3 kararını aşağı çeker. Alt seviyelerin de sağlanması gerekir; oyunda bunların tam puan tablosu verilmemiş. P bulgusu iade için tek başına yeterli. | **[üye/tarih]** |
| d3-c3 | TAMAR R1.3, 3.5.2.3–3.5.2.7, s. 16; ders slaytları s. 19–21, 24 | TAMAR değerlendirme raporunun kanıt ve bulgularını düzenler. **Bütçe/öncelik/pilot çıkış ölçütü TAMAR'ın doğrudan zorunlu maddesi değildir**; bu oyun kararı dersin değerlendirmeden iyileştirmeye geçiş içeriğine dayanır. | **[üye/tarih]** |

Tarih tutarlılığı: oyun günleri 25–27 Kasım olarak düzeltildi; senaryo belgelerinin son tarihi 24 Kasım. Böylece gelecekte düzenlenmiş belgeyi inceleme çelişkisi giderildi. `i18n.js` içindeki Türkçe/İngilizce dayanaklar bu kaynak işaretçilerine göre güncellendi.

**Ünite başına iki hedef kontrolü:** K4 **[hedef 1, hedef 2, görevler]**; K5 **[hedef 1, hedef 2, görevler]**; K6 **[hedef 1, hedef 2, görevler]**. Süreç alanı sayısı, hedef sayısının yerine geçmez.

## 6. Vaka, kanıt ve görev mekaniği

Kurgusal bağlam: bir yazılım şirketinin test organizasyonu. Dokuz vaka üç güne dağıtılır. Her vakada 2–3 başlangıç kartı, isteğe bağlı tarayıcı kartı, karar damgası ve açıklamalı geri bildirim vardır. Oyuncu her gün sınırlı mesai ve tarama kredisi yönetir. Kartlar toplantı kaydı, sorun takibi ve test kanıtı türlerindedir. `i18n.js` içindeki her vaka için belge kimliği, kaynak, özgünlük ve uzman cevabı ekipçe doğrulanmalıdır.

| Gün | Karar noktaları | Öğrenme görevi |
|---|---|---|
| 1 | d1-c1, d1-c2, d1-c3 | Eğitim etkisi, sorun kapatma, organizasyon uygulaması |
| 2 | d2-c1, d2-c2, d2-c3 | Yaşam döngüsü, SLA kanıtı, güvenlik incelemesi |
| 3 | d3-c1, d3-c2, d3-c3 | TAMAR kanıt, derece/seviye, iyileştirme |

## 7. Geri bildirim ve kavram yanılgıları — ekip tarafından yazılacak

Her vaka sonrası açıklama mevcut. Ancak yanlış seçime özel gerekçe ve **en az üç kasıtlı kavram yanılgısı** ekipçe aşağıda açıkça belgelenmeli; oyundaki ilgili görev ve geri bildirim metniyle eşleştirilmelidir.

| Kod | Oyunda gözlenen tetikleyici | Ekipçe tanımlanan yanılgı | Neden yanlış? Kaynak/hedef/pratik/sayfa | Oyunda düzelten geri bildirim |
|---|---|---|---|---|
| M1 | d1-c1: katılım kaydı ile sahadaki etki | **[ekip]** | **[ekip]** | **[ekip]** |
| M2 | d1-c2: “çözüldü” ile doğrulanmış kapanış | **[ekip]** | **[ekip]** | **[ekip]** |
| M3 | d3-c2: derece tablosu ile seviye kararı | **[ekip]** | **[ekip]** | **[ekip]** |

## 8. Ölçme ve pilotlama

Sekiz sorunun metni, seçenekleri, taslak anahtarı ve kazanım kodu `quiz.js` içindedir. Aynı maddeler ön ve son testte kullanılır; ön testte anahtar gösterilmez, son testte kişi bazında puan değişimi ve anahtar gösterilir. **Nihai anahtarı ekip doğruladıktan sonra buraya ekleyin.** Gerçek pilot ve anonim sonuçlar için [PILOT_KAYIT_SABLONU.md](PILOT_KAYIT_SABLONU.md) dosyasını kullanın.

Teslim öncesi: PDF'ye dönüştürün; PDF içinde soru metinleri ve cevap anahtarı, kaynak sayfaları, misconception tablosu, anonim pilot ölçümleri ve yapılan değişiklikler bulunsun.
