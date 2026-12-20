# Test Office — kullanım kılavuzu (taslak)

**Durum:** Gerçek oyun ekran görüntüleri eklendi; kaynak/uzman cevabı ve pilot onayı bekleniyor. Bu kılavuzun PDF çıktısı da aynı nedenle taslaktır.

**Co-group / takım:** CO8_G15

## Öğrenen için

### 1. Açılış

Material ZIP dosyasını çıkarın. `index.html` dosyasını Chrome, Edge veya Firefox ile açın. Kurulum, hesap ya da internet gerekmez. Başlangıç ekranında Türkçe/English seçilebilir. **Oyuna Başla** doğrudan oyunu açar. Eğitmen/pilot uygulaması için **Ön/son testli pilot** seçeneğini kullanın; bu modda önce sekiz soruluk ön test açılır ve cevaplar oyun öncesinde gösterilmez.

**Ekran görüntüsü 1: Başlangıç**

![Test Office başlangıç ekranı](screenshots/start.png)

### 2. Her dosyayı inceleme

Her gün üç çalışan sırayla gelir. İddiayı okuyun. Masadaki 2–3 belge kartının her birini açın. Belgelerdeki tarih, ölçüm, açık/kapanmış sorun ve uygulama kanıtını karşılaştırın. Tüm başlangıç kartları okunmadan karar düğmeleri açılmaz.

**Ekran görüntüsü 2: Vezne ve belge kartları**

![Çalışan, iddia ve belge kartları](screenshots/booth.png)

### 3. Ek kanıt ve karar

Kanıt gerçekten eksikse karar alanındaki **Ek Kanıt Tara** düğmesini kullanın. Her gün üç tarama kredisi vardır; bir tarama 14 mesai birimi harcar. Gereksiz tarama puan kaybettirir. Koordinatörü aramak ipucu verir ve ilk kullanımda 4 mesai birimi harcar. İnceleme notu yazabilirsiniz. Karar için **Uygun** veya **İade** damgasını seçin. Her karar 10 mesai birimi harcar; açıklamalı geri bildirim açılır. Yanlış kararda dosyaya yeniden bakabilirsiniz.

**Ekran görüntüsü 3: Ek kanıt taraması ve karar geri bildirimi**

![Ek kanıt taraması](screenshots/scanner.png)

![Karar geri bildirimi](screenshots/feedback.png)

### 4. Gün sonu ve son test

Gün sonu ekranında puan ve tamamlanan dosyaları görün. Sonraki gün mesai ve tarama kredileri yenilenir. Normal oyunda üçüncü günün ardından tekrar oynanır. **Ön/son testli pilot** modunda üçüncü gün bitince aynı sekiz soruluk son test açılır; sonuç ekranında ön/son doğru sayısı, değişim ve cevap anahtarı görünür.

**Ekran görüntüsü 4: Son test sonucu**

![Ön ve son test sonucu](screenshots/results.png)

### 5. Erişim ve sorun giderme

Dil başlangıçta veya oyun menüsünde değiştirilebilir. Sayfa kapanırsa ilerleme tarayıcıya kalıcı kaydedilmez; yalnız dil tercihi saklanır. Kaynak ZIP içindeki `assets/`, `i18n.js`, `game.js`, `quiz.js` ve `style.css` dosyaları `index.html` ile aynı dizin yapısında kalmalıdır. Görseller gelmiyorsa ZIP'in tamamen çıkarıldığını kontrol edin.

## Eğitmen için

Hedef öğrenen: yazılım testi altyapısı olan, TMMi'ye yeni başlayan kişi. Hedef oyun süresi 30–45 dakikadır; pilotla doğrulanmalıdır. İçerik K4, K5, K6 birimlerine dağılmış dokuz aktif vaka ve sekiz soruluk ön/son test içerir. Kazanım eşleştirmesi ve kaynaklar tasarım dosyası taslağındadır.

### Oyundaki mevcut uzman kararları — ekip kaynak onayı bekliyor

| Vaka | Ek tarama gerekli mi? | Mevcut oyun kararı | Kazanım |
|---|---|---|---|
| d1-c1 | Evet | İade | O1/O4 |
| d1-c2 | Hayır | İade | O2/O4 |
| d1-c3 | Hayır | Uygun | O1 |
| d2-c1 | Hayır | İade | O1 |
| d2-c2 | Evet | Uygun | O2/O4 |
| d2-c3 | Hayır | İade | O2/O4 |
| d3-c1 | Evet | Uygun | O3/O4 |
| d3-c2 | Hayır | İade | O3 |
| d3-c3 | Evet | Uygun | O3/O4 |

### Ön/son test mevcut taslak cevap anahtarı

| Soru | Kazanım | Mevcut anahtar | Kaynak kapsamı |
|---|---|---|---|
| q1 | O1 | B | K4 3.2 |
| q2 | O2 | C | K5 3.5 |
| q3 | O1 | A | K4 3.1 |
| q4 | O1 | C | K4 3.3 |
| q5 | O2 | B | K5 3.4 |
| q6 | O4 | A | K5 3.4/3.5 |
| q7 | O3 | C | K6 TAMAR kanıt |
| q8 | O3 | B | K6 TAMAR derece |

Bu anahtar `quiz.js` içindeki mevcut taslakla eşleşir. Soru metinleri ve uzman cevapları ekipçe TMMi v2.0/TAMAR kaynaklarına göre doğrulanmalıdır. Pilot sırasında katılımcılara yardım edilmeden ön/son puanlar, oyun süresi ve gözlemler anonim kodla kaydedilmelidir.

## Teslim öncesi kontrol

- [x] Güncel oyun ekran görüntüleri eklendi (Chrome'da yerel çalıştırma).
- [ ] TMMi/TAMAR eşleştirmesi, soru ve vaka uzman cevapları ekipçe onaylandı.
- [ ] 30–45 dakika hedefi pilotla değerlendirildi.
- [ ] PDF üzerinde co-group/takım kodu ve sürüm bilgisi var.
