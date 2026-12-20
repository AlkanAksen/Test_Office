# CO8_G15 teslim paketi durumu

Bu dosya yereldeki **inceleme taslaklarını** listeler. `output/submission/` Git deposunda tutulmaz; teslim dosyaları ekipçe ayrıca paylaşılmalıdır. Taslaklar hazırmış gibi teslim edilmemelidir.

| Yönergedeki dosya | Bu projedeki çıktı | Durum |
|---|---|---|
| Material ZIP | `submission/CO8_G15_Material_DRAFT.zip` | Çalışan oyun kaynakları ve kullanılan assetler paketlendi; ham `all-assets/` dahil değil. Ekip içerik onayı bekliyor. |
| User guide PDF | `submission/CO8_G15_UserGuide_DRAFT.pdf` | Öğrenen/eğitmen yönergeleri, gerçek ekran görüntüleri ve mevcut taslak cevap anahtarı var. Ekip kaynak onayı bekliyor. |
| Demo video | `submission/CO8_G15_Demo_PREVIEW.mp4` | Yaklaşık 1:39, gerçek oyun ekranlarından kesit ve bilgisayar seslendirmesi. **Anlatımlı gerçek ekran kaydı yerine geçmez.** Çekim planı `docs/DEMO_CEKIM_PLANI.md`. |
| Design file PDF | `submission/CO8_G15_DesignFile_DRAFT.pdf` | Sekiz tasarım bileşeni, eşleştirme, test ve pilot şablonu var. Kaynak/uzman cevapları/kavram yanılgıları ekip onayı ve gerçek pilot sonuçları eksik. |
| Declarations PDF | `submission/CO8_G15_Declarations_DRAFT.pdf` | AI kullanımı ve Hayri Melih ALAN, Aksen ALKAN adları var. Her üyenin üstlendiği iki vaka ve gerçek katkı beyanı eksik. |

## Teslimden önce tamamlanması gerekenler

1. Her üyenin baştan sona üstlendiği en az iki vaka, kaynak kontrol tarihi ve onayı `docs/BEYAN_TASLAK.md` içinde yazılmalı.
2. TMMi/TAMAR eşleştirmeleri, uzman cevapları, sekiz soru ve en az üç kavram yanılgısı ekipçe doğrulanmalı; oyun metinleri ile PDF aynı hale getirilmeli.
3. Diğer co-group takımıyla en az üç kişilik gerçek pilot yapılmalı; anonim ön/son sonuçları, gözlem ve revizyonlar `docs/PILOT_KAYIT_SABLONU.md` dosyasına işlenmeli.
4. **En fazla beş dakikalık, anlaşılır sesli anlatımlı gerçek oynanış ekran kaydı** alınmalı. Yönerge anlatımın ekip üyelerinin kendi sesi olmasını ayrıca şart koşmuyor. Önizleme videosu ekran kaydı gereksinimini karşılamaz.
5. Taslak belgeler güncellendikten sonra yerelde tutulan `scripts/export_draft_pdfs.py CO8_G15` yeniden çalıştırılmalı; yeni PDF'ler yerel `submission/` klasörüne kopyalanmalı, ekipçe açılıp kontrol edilmeli ve `DRAFT` ibaresi yalnız tamamlandıklarında kaldırılmalı.
