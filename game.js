const GAME_CONFIG = {
  resources: {
    dailyWorkTime: 100,
    dailyScanCredits: 3,
    openDocTimeCost: 3,
    coordinatorHintTimeCost: 4,
    scanTimeCost: 14,
    decisionTimeCost: 10,
    dayStartMinutes: 8 * 60,
    dayEndMinutes: 17 * 60
  },
  scoring: {
    correctApprove: 10,
    correctReturn: 10,
    justifiedScan: 5,
    unnecessaryScan: -3,
    incorrectApprove: -15,
    incorrectReturn: -10
  }
};

const CARD_TYPES = {
  meeting: {
    label: 'İNCELEME TOPLANTI KAYDI',
    shortLabel: 'Toplantı Kaydı',
    icon: 'assets/office/clipboard.png',
    className: 'card-meeting'
  },
  tracking: {
    label: 'SORUN TAKİP LİSTESİ',
    shortLabel: 'Sorun Takip',
    icon: 'assets/office/sticky_notes.png',
    className: 'card-tracking'
  },
  evidence: {
    label: 'TEST KANITI VE SONUÇ KAYDI',
    shortLabel: 'Test Kanıtı',
    icon: 'assets/office/ring_binder.png',
    className: 'card-evidence'
  }
};

const DAYS = [
  {
    dayNum: 1,
    dateLabel: '12 KASIM',
    shortScope: 'Gün 1 · K4 / K5',
    scopeHint: 'Gün 1 odak: Test Eğitimi (K4), Akran İncelemesi (K5) ve Test Organizasyonu (K4).',
    summary: 'Gün 1’de K4 Eğitim Programı, K5 Akran İncelemesi ve K4 Test Organizasyonu dosyaları incelendi.',
    cases: [
      {
        id: 'd1-c1',
        person: 'Maya',
        role: 'EĞİTİM SORUMLUSU',
        unitBadge: 'K4 · 3.2 TEST EĞİTİMİ',
        title: 'Eğitim dosyası',
        claim: '“Yeni test tasarım eğitimimiz etkili oldu; ekip tüm projelerde yeni tekniği uygulayabilir.”',
        dialogue: '“Katılım listesini ve eğitim kapanış notlarını getirdim. Dosyayı onaylar mısınız?”',
        hint: 'Koordinatör Clara: “Katılım ve teorik sınav notu tek başına sahada uygulama kanıtı mı? Tarayıcıdan gerçek görev/hata raporu çıktısını kontrol etmeyi düşün.”',
        documents: [
          {
            type: 'meeting',
            title: 'Eğitim katılım ve oturum kaydı',
            kind: 'İK & EĞİTİM · 12 KASIM',
            body: '12 test uzmanından 12’si 3 saatlik test tasarım ve hata raporlama eğitimine katıldı. Eğitim sonu teorik bilgi sınavı ortalaması 78/100 olarak kaydedildi.',
            foot: 'İmza: Eğitim Koordinatörü'
          },
          {
            type: 'tracking',
            title: 'Eğitim aksiyon takip listesi',
            kind: 'TAKİP LİSTESİ · 15 KASIM',
            body: 'Madde 1: Sunum materyali paylaşıldı (Kapalı). Madde 2: Eğitim sonrası ilk sprint çıktılarının sahada incelenmesi (Beklemede — çıktı kaydı eklenmedi).',
            foot: 'Durum: Sahadaki etkililik doğrulaması henüz dosyada yok'
          }
        ],
        needsScan: true,
        scanDocument: {
          type: 'evidence',
          title: 'Sprint 14 hata raporu & tasarım gözlemi',
          kind: 'TARAMA KANITI · TEST KANITI',
          body: 'Eğitim sonrası açılan 12 hata kaydının 7’sinde yeniden üretme adımları eksik; test senaryolarında sınır değer analizi henüz uygulanmamış. Ekip koçluk almadan yeni tekniği kullanamıyor.',
          foot: 'Kaynak: Kalite İzleme Deposu · Sprint 14'
        },
        finalCorrect: 'return',
        explanation: 'İlk iki kart yalnızca eğitimin verildiğini gösteriyor; sahadaki etkililik için Tarayıcı ile Test Kanıtı çekildiğinde yeni tekniğin henüz uygulanmadığı ortaya çıkıyor. Eksik kanıtı tarayıp dosyayı iade etmek gerekir.',
        basis: 'TMMi v2.0, 3.2 Test Training Program, G2 / P2.2–P2.3, s. 86: eğitim kayıtları tutulur ve eğitimin iş üzerindeki etkililiği değerlendirilir.'
      },
      {
        id: 'd1-c2',
        person: 'Victor',
        role: 'İNCELEME KOORDİNATÖRÜ',
        unitBadge: 'K5 · 3.5 AKRAN İNCELEMESİ',
        title: 'Gereksinim incelemesi',
        claim: '“Ödeme akışı gereksinim incelemesini kapattık; tespit edilen bütün sorunlar çözüldü.”',
        dialogue: '“Toplantı yapıldı ve üç sorun listelendi. İnceleme dosyasının kapanmasını istiyorum.”',
        hint: 'Koordinatör Clara: “Mevcut kartlarda zaten açık ve doğrulanmamış maddeler görünüyor. Yeni taramaya gerek var mı, eldeki kanıt zaten çelişiyor mu?”',
        documents: [
          {
            type: 'meeting',
            title: 'Akran inceleme toplantı kaydı',
            kind: 'TOPLANTI TUTANAĞI · 18 KASIM',
            body: 'Ödeme akışı gereksinimleri testçi, analist ve ürün sahibi tarafından incelendi. Üç belirsiz kabul kriteri tespit edilip sorun listesine işlendi.',
            foot: 'Katılımcılar: Testçi · İş Analisti · Ürün Sahibi'
          },
          {
            type: 'tracking',
            title: 'İnceleme sorun takip listesi',
            kind: 'TAKİP LİSTESİ · 21 KASIM',
            body: 'Sorun #1: Çözüldü ve doğrulandı. Sorun #2: AÇIK — ürün sahibinden yanıt bekleniyor. Sorun #3: “Çözüldü” işaretli ancak doğrulama kanıtı ve revizyon numarası yok.',
            foot: 'Liste özeti: 1 açık · 1 doğrulanmamış bulgu'
          }
        ],
        needsScan: false,
        scanDocument: {
          type: 'evidence',
          title: 'Depo revizyon karşılaştırması',
          kind: 'TARAMA KANITI · TEST KANITI',
          body: 'Gereksinim belgesinin son sürümünde Sorun #2 ve #3’e karşılık gelen paragrafların hâlâ değiştirilmediği görülüyor. İlk iki kart bu çelişkiyi zaten kanıtlıyordu.',
          foot: 'Not: Mevcut kayıtlar karar için zaten yeterliydi'
        },
        finalCorrect: 'return',
        explanation: 'İnceleme yapılmış olsa da Sorun Takip Listesi “bütün sorunlar çözüldü” iddiasıyla doğrudan çelişiyor (1 açık, 1 doğrulanmamış madde var). Gereksiz tarama yapmadan dosyayı iade etmek gerekir.',
        basis: 'TMMi v2.0, 3.5 Peer Reviews, G2 / P2.1–P2.3, s. 105–106: inceleme sonuçları kaydedilir ve bulunan sorunların çözümleri doğrulanarak kapatılır.'
      },
      {
        id: 'd1-c3',
        person: 'Rosa',
        role: 'TEST YÖNETİMİ LİDERİ',
        unitBadge: 'K4 · 3.1 TEST ORGANİZASYONU',
        title: 'Test organizasyonu dosyası',
        claim: '“Test ekibinin bağımsız raporlama hattı ve rol sorumlulukları tüm birimlerde uygulanıyor.”',
        dialogue: '“Üç belgeyi de getirdim. Test organizasyon yapımızı onay için sunuyorum.”',
        hint: 'Koordinatör Clara: “Üç kart da masada mevcut. Yetki devri, rol ayrımı ve gerçek sürüm onay kayıtları tutarlıysa kararını doğrudan verebilirsin.”',
        documents: [
          {
            type: 'meeting',
            title: 'Organizasyon & rol uyum toplantısı',
            kind: 'YÖNETİŞİM KAYDI · 10 KASIM',
            body: 'KıyıPay Test Grubu’nun doğrudan Kalite Direktörlüğü’ne bağlı bağımsız raporlama hattı onaylandı. Test Mimarı, Test Uzmanı ve Otomasyon Mühendisi rolleri tanımlandı.',
            foot: 'Onay: Mühendislik ve Kalite Direktörleri'
          },
          {
            type: 'tracking',
            title: 'Rol çakışması & görev takip listesi',
            kind: 'TAKİP LİSTESİ · 14 KASIM',
            body: 'Eski çakışma #1 (Geliştiricinin kendi koduna tek başına onay vermesi): Kapatıldı ve doğrulandı. Rol matrisi tüm ekip portallarında yayınlandı.',
            foot: 'Açık organizasyon bulgusu: 0'
          },
          {
            type: 'evidence',
            title: 'Sürüm bağımsız test onay kanıtı',
            kind: 'TEST KANITI · 19 KASIM',
            body: 'Son iki ana sürümde (v3.8 ve v3.9) çıkış kararı bağımsız test lideri imzasıyla verildi. Test uzmanlarının kariyer yolu ve performans değerlendirme kriterleri uygulanıyor.',
            foot: 'Doğrulama: Sürüm Denetim Logu v3.8–v3.9'
          }
        ],
        needsScan: false,
        scanDocument: {
          type: 'evidence',
          title: 'Ek organizasyon şeması kopyası',
          kind: 'TARAMA KANITI · TEST KANITI',
          body: 'Organizasyon şemasının ikinci kopyası mevcut kanıtlarla birebir aynı bağımsız raporlama yapısını gösteriyor; ek bir bulgu yok.',
          foot: 'Not: Mevcut üç kart zaten tam kanıt sunuyordu'
        },
        finalCorrect: 'approve',
        explanation: 'Üç kart da bağımsız test organizasyonunu, net rol/sorumluluk tanımlarını ve bunun son iki sürümde fiilen uygulandığını tutarlı biçimde kanıtlıyor. Dosya ek tarama gerektirmeden onaylanmalıdır.',
        basis: 'TMMi v2.0, 3.1 Test Organization (G1–G2): bağımsız test fonksiyonu, tanımlı test rolleri/kariyer yapısı ve projelerde fiili uygulama kanıtı.'
      }
    ]
  },
  {
    dayNum: 2,
    dateLabel: '13 KASIM',
    shortScope: 'Gün 2 · K4 / K5',
    scopeHint: 'Gün 2 odak: Test Yaşam Döngüsü Entegrasyonu (K4), İşlevsel Olmayan Test (K5) ve İnceleme Kalitesi (K5).',
    summary: 'Gün 2’de K4 Yaşam Döngüsü Entegrasyonu, K5 İşlevsel Olmayan Testler ve İnceleme Etkililiği incelendi.',
    cases: [
      {
        id: 'd2-c1',
        person: 'Jade',
        role: 'SÜREÇ MÜHENDİSİ',
        unitBadge: 'K4 · 3.3 YAŞAM DÖNGÜSÜ',
        title: 'SDLC test entegrasyonu',
        claim: '“Standart test yaşam döngümüz tüm ekiplerde geliştirme aşamalarına tam entegre çalışıyor.”',
        dialogue: '“Üç kartı da hazırladım. Sürecin kurum genelinde oturduğunu düşünüyoruz.”',
        hint: 'Koordinatör Clara: “Politika belgesi ile ekiplerin gerçek sprint kayıtları ve hata kaçış oranları birbirini doğruluyor mu?”',
        documents: [
          {
            type: 'meeting',
            title: 'SDLC süreç uyum toplantı kaydı',
            kind: 'TOPLANTI TUTANAĞI · 11 KASIM',
            body: 'Kurumsal ana yaşam döngüsü dokümanı her sprintte analizle paralel test tasarımı ve erken statik doğrulama öngörüyor.',
            foot: 'Kapsam: Mobil Bankacılık · POS · Çekirdek Ödeme'
          },
          {
            type: 'tracking',
            title: 'Ekip entegrasyon takip listesi',
            kind: 'TAKİP LİSTESİ · 16 KASIM',
            body: 'Mobil Bankacılık: Uyumlu. POS ve Çekirdek Ödeme ekipleri: AÇIK — Test faaliyetleri hâlâ kodlama bittikten sonraki son 2 güne sıkıştırılıyor.',
            foot: 'Durum: 3 ekipten 2’sinde süreç tutarsız'
          },
          {
            type: 'evidence',
            title: 'Geç faz hata yakalama raporu',
            kind: 'TEST KANITI · 18 KASIM',
            body: 'POS ve Çekirdek Ödeme ekiplerinde tasarım/mimari kaynaklı hataların %68’i ancak geç sistem testi fazında yakalanıyor; erken test kapıları atlanıyor.',
            foot: 'Kaynak: Çeyrek Dönem Hata Kaçış Analizi'
          }
        ],
        needsScan: false,
        scanDocument: {
          type: 'tracking',
          title: 'Ekip sprint takvim özeti',
          kind: 'TARAMA KANITI · SORUN TAKİP',
          body: 'POS ve Çekirdek Ödeme sprint takvimleri, takip listesinde belirtildiği gibi testin son 2 güne bırakıldığını tekrar doğruluyor.',
          foot: 'Not: Çelişki mevcut 3 kartta zaten açıktı'
        },
        finalCorrect: 'return',
        explanation: 'Yazılı SDLC politikası tüm ekiplerde erken test entegrasyonunu zorunlu kılsa da, takip listesi ve hata kaçış kanıtı 2 ekibin testi sona sıkıştırdığını gösteriyor. Süreç tutarlılığı sağlanmadığından dosya iade edilmelidir.',
        basis: 'TMMi v2.0, 3.3 Test Lifecycle and Integration: standart test yaşam döngüsü yalnızca dokümante edilmemeli, tüm ekiplerde SDLC ile tutarlı biçimde bütünleştirilmelidir.'
      },
      {
        id: 'd2-c2',
        person: 'Sam',
        role: 'PERFORMANS TEST MÜHENDİSİ',
        unitBadge: 'K5 · 3.4 İŞLEVSEL OLMAYAN TEST',
        title: 'Yük & dayanıklılık dosyası',
        claim: '“Ödeme geçidi performans ve dayanıklılık hedeflerini sağladı; canlı geçişe hazır.”',
        dialogue: '“Risk planı ile iyileştirme takip kaydını getirdim. Onay bekliyoruz.”',
        hint: 'Koordinatör Clara: “Hedef SLA’lar belirlenmiş ve düzeltme kapanmış görünüyor ama gerçek yük testi ölçüm raporu masada yok. Tarayıcıdan test kanıtını iste!”',
        documents: [
          {
            type: 'meeting',
            title: 'İşlevsel olmayan risk toplantı kaydı',
            kind: 'TOPLANTI TUTANAĞI · 13 KASIM',
            body: 'Ödeme geçidi için hedef SLA belirlendi: 500 istek/sn altında p95 yanıt süresi <= 250 ms, hata oranı < %0.1 ve 60 dk boyunca bellek sızıntısı olmaması.',
            foot: 'Katılımcılar: Performans Testçisi · Mimari Lideri'
          },
          {
            type: 'tracking',
            title: 'Darboğaz sorun takip listesi',
            kind: 'TAKİP LİSTESİ · 17 KASIM',
            body: 'Sorun #1 (Veritabanı bağlantı havuzu tıkanması): Geliştirici tarafından düzeltildi ve test ortamına alındı. Doğrulama koşumu sonuç dosyası henüz eklenmedi.',
            foot: 'Not: Güncel yük koşumu kanıtı bekleniyor'
          }
        ],
        needsScan: true,
        scanDocument: {
          type: 'evidence',
          title: '60 dk 500 RPS yük & dayanıklılık raporu',
          kind: 'TARAMA KANITI · TEST KANITI',
          body: 'Düzeltme sonrası 60 dakikalık 500 RPS koşumunda p95 yanıt süresi 180 ms (hedef <= 250 ms), hata oranı %0.02 (hedef < %0.1) ölçüldü; bellek grafiği 60 dk sabit kaldı.',
          foot: 'Araç: Yük Testi Koşum Logu #LT-402'
        },
        finalCorrect: 'approve',
        explanation: 'İlk kartlar yalnızca hedefleri ve kod düzeltmesini içeriyordu; SLA’nın sağlandığını doğrulamak için Tarayıcı ile gerçek yük testi koşum kanıtı çekilmeliydi. Tarama sonucu tüm metriklerin hedefi karşıladığını kanıtladığı için onay doğru karardır.',
        basis: 'TMMi v2.0, 3.4 Non-functional Testing: işlevsel olmayan kalite riskleri tanımlanır, testler tasarlanır ve ölçülebilir SLA kriterlerine göre koşularak doğrulanır.'
      },
      {
        id: 'd2-c3',
        person: 'Otto',
        role: 'GÜVENLİK & İNCELEME LİDERİ',
        unitBadge: 'K5 · 3.5 & 3.4 GÜVENLİK İNCELEMESİ',
        title: 'Güvenlik test spesifikasyonu',
        claim: '“45 sayfalık güvenlik test spesifikasyonunu inceledik; ek incelemeye gerek yok.”',
        dialogue: '“Toplantı kaydını ve sonraki güvenlik testi çıktısını bırakıyorum.”',
        hint: 'Koordinatör Clara: “12 dakikalık bir toplantıda 45 sayfa kontrol listesi olmadan taranmış. Güvenlik test kanıtı kaç kritik açık bulmuş, dikkatle bak.”',
        documents: [
          {
            type: 'meeting',
            title: 'Spesifikasyon inceleme kaydı',
            kind: 'TOPLANTI TUTANAĞI · 15 KASIM',
            body: '45 sayfalık API güvenlik test spesifikasyonu ön hazırlık yapılmadan ve kontrol listesi kullanılmadan 12 dakikalık tek toplantıda “uygun” denilerek geçildi.',
            foot: 'Hazırlık süresi: 0 dk · Kontrol listesi: Yok'
          },
          {
            type: 'evidence',
            title: 'Ön sürüm güvenlik test bulguları',
            kind: 'TEST KANITI · 20 KASIM',
            body: 'Sürüm öncesi dinamik güvenlik taramasında spesifikasyonda tamamen unutulmuş 4 kritik açık bulundu: token yenileme sınırı, hız kısıtlama (rate-limit) ve yetki kontrolü eksik.',
            foot: 'Kaynak: Güvenlik Test Laboratuvarı #SEC-19'
          }
        ],
        needsScan: false,
        scanDocument: {
          type: 'tracking',
          title: 'İnceleme metrik takip kaydı',
          kind: 'TARAMA KANITI · SORUN TAKİP',
          body: 'İnceleme kaydında hiçbir okuma hızı veya bulgu yoğunluğu metriği tutulmadığı doğrulandı; toplantının yüzeysel olduğu zaten önceki iki kartta açıktı.',
          foot: 'Not: Mevcut kartlar iade için yeterliydi'
        },
        finalCorrect: 'return',
        explanation: 'Hazırlık süresi ve kontrol listesi olmadan 45 sayfanın 12 dakikada geçilmesi etkili bir akran incelemesi değildir; güvenlik test kanıtı da bu yüzden 4 kritik boşluğun gözden kaçtığını doğruluyor. Dosya iade edilmelidir.',
        basis: 'TMMi v2.0, 3.5 Peer Reviews & 3.4 Non-functional Testing: etkili inceleme ön hazırlık, rol dağılımı ve kontrol listesi gerektirir; işlevsel olmayan güvenlik açıkları sistematik kapsanmalıdır.'
      }
    ]
  },
  {
    dayNum: 3,
    dateLabel: '14 KASIM',
    shortScope: 'Gün 3 · K6 TAMAR',
    scopeHint: 'Gün 3 odak: TAMAR Değerlendirme Planlama, Kanıt Doğrulama, Derecelendirme, Seviye Kararı ve İyileştirme (K6).',
    summary: 'Gün 3’te K6 TAMAR planlama, kanıt çapraz doğrulama, olgunluk seviyesi kararı ve iyileştirme önerileri tamamlandı.',
    cases: [
      {
        id: 'd3-c1',
        person: 'Nina',
        role: 'TAMAR BAŞ DEĞERLENDİRİCİ',
        unitBadge: 'K6 · TAMAR PLANLAMA & KANIT',
        title: 'TAMAR kanıt paketi',
        claim: '“Seviye 3 değerlendirme kapsamındaki proje kanıtlarımız TAMAR kurallarına göre doğrulandı.”',
        dialogue: '“Değerlendirme planı ile belge listesini getirdim. Paketi onaylar mısınız?”',
        hint: 'Koordinatör Clara: “TAMAR’da yalnızca yazılı belge toplamak yetmez; kanıtların ilgili rollerle yapılan görüşmelerle desteklenmesi gerekir. Tarayıcıda görüşme matrisi var mı bak!”',
        documents: [
          {
            type: 'meeting',
            title: 'TAMAR değerlendirme planı',
            kind: 'TOPLANTI & PLAN · 14 KASIM',
            body: 'Kapsam: TMMi Seviye 3 süreç alanları (3.1–3.5). Örneklem: 3 kritik ödeme projesi. Değerlendirme ekibi bağımsız 2 sertifikalı değerlendiriciden oluşuyor.',
            foot: 'TAMAR Plan Referansı: PLN-2026-03'
          },
          {
            type: 'tracking',
            title: 'Belge kanıtı kontrol listesi',
            kind: 'TAKİP LİSTESİ · 18 KASIM',
            body: '3 örneklem proje için politika, eğitim ve inceleme belgeleri toplandı. Sözlü görüşme doğrulama kayıtları ana dosyaya henüz eklenmedi.',
            foot: 'Durum: Belge tam · Görüşme çapraz kanıtı eksik'
          }
        ],
        needsScan: true,
        scanDocument: {
          type: 'evidence',
          title: 'TAMAR görüşme & çapraz doğrulama matrisi',
          kind: 'TARAMA KANITI · TEST KANITI',
          body: '3 projeden 9 çalışanla (testçi, geliştirici, test lideri) yapılan gizli görüşmelerde belge kanıtları bağımsız ifadelerle doğrulandı; tüm süreç alanları için ikili kanıt (belge + görüşme) sağlandı.',
          foot: 'TAMAR Kanıt Matrisi: COR-301'
        },
        finalCorrect: 'approve',
        explanation: 'TAMAR değerlendirmesinde yalnız yazılı belge kanıtı yeterli değildir; görüşmelerle çapraz doğrulama aranır. Tarayıcıdan görüşme doğrulama matrisi çıkarıldığında ikili kanıt şartı sağlandığı için onay doğru karardır.',
        basis: 'TAMAR Değerlendirme Yöntemi (Planlama & Kanıt): geçerli kanıt hem doküman hem de bağımsız görüşmelerle desteklenerek örneklem projeler arasında doğrulanmalıdır.'
      },
      {
        id: 'd3-c2',
        person: 'Victor',
        role: 'DEĞERLENDİRME SPONSORU',
        unitBadge: 'K6 · TAMAR DERECE & SEVİYE',
        title: 'Seviye 3 olgunluk kararı',
        claim: '“Beş süreç alanından dördü güçlü; kuruma TMMi Seviye 3 olgunluk sertifikası verebiliriz.”',
        dialogue: '“Yönetim özeti ve hedef derecelendirme tablosu burada. Seviye 3 kararını onaylayın.”',
        hint: 'Koordinatör Clara: “TAMAR’da Seviye 3 kararı ortalama puanla mı verilir, yoksa kapsamdaki bütün hedeflerin belirli bir dereceyi sağlaması mı şarttır?”',
        documents: [
          {
            type: 'meeting',
            title: 'Yönetim kurulu seviye önerisi',
            kind: 'TOPLANTI TUTANAĞI · 19 KASIM',
            body: 'Yönetim özeti, 3.1, 3.2, 3.4 ve 3.5 alanlarının güçlü olduğunu belirterek “genel ortalama yüksek” gerekçesiyle TMMi Seviye 3 ilanı talep ediyor.',
            foot: 'Talep: Seviye 3 Onayı'
          },
          {
            type: 'tracking',
            title: 'TAMAR hedef derecelendirme tablosu',
            kind: 'TAKİP LİSTESİ · 20 KASIM',
            body: '3.1 Test Organization: Fully Achieved (F). 3.2 Test Training: Largely Achieved (L). 3.4 Non-functional: Largely Achieved (L). 3.5 Peer Reviews: Fully Achieved (F). 3.3 Test Lifecycle & Integration Hedef 2: PARTIALLY ACHIEVED (P).',
            foot: 'Kritik bulgu: 3.3 alanında Partially Achieved (P) hedef var'
          },
          {
            type: 'evidence',
            title: 'Derecelendirme denetim notu',
            kind: 'TEST KANITI · 21 KASIM',
            body: '3.3 Hedef 2 için 3 projenin 2’sinde yaşam döngüsü entegrasyon kanıtı zayıf kaldığından TAMAR kuralı gereği derece P (Partially Achieved) olarak kesinleşti.',
            foot: 'Denetçi: Baş Değerlendirici Notu'
          }
        ],
        needsScan: false,
        scanDocument: {
          type: 'evidence',
          title: 'TAMAR seviye eşiği kural özeti',
          kind: 'TARAMA KANITI · TEST KANITI',
          body: 'TAMAR kuralı bir hedef P (Partially Achieved) iken üst olgunluk seviyesinin verilemeyeceğini teyit ediyor; tablo bunu zaten gösteriyordu.',
          foot: 'Not: Mevcut 3 kart iade kararı için yeterliydi'
        },
        finalCorrect: 'return',
        explanation: 'TAMAR’da olgunluk seviyesi ortalama ile verilmez; seviyedeki tüm süreç alanlarının tüm hedefleri en az Largely Achieved (L) veya Fully Achieved (F) olmalıdır. 3.3 alanında Partially Achieved (P) hedef varken Seviye 3 verilemez.',
        basis: 'TAMAR Derecelendirme & Olgunluk Seviyesi Kararı: bir olgunluk seviyesine ulaşmak için kapsamdaki bütün süreç alanları ve hedefler L veya F olarak derecelendirilmelidir.'
      },
      {
        id: 'd3-c3',
        person: 'Theo',
        role: 'SÜREÇ İYİLEŞTİRME LİDERİ',
        unitBadge: 'K6 · TAMAR İYİLEŞTİRME PLANI',
        title: 'İyileştirme yol haritası',
        claim: '“Zayıf bulunan 3.3 ve 3.2 alanları için uygulanabilir iyileştirme planımız hazır.”',
        dialogue: '“İyileştirme çalıştayı kaydı ile aksiyon listesini getirdim. Onay bekliyoruz.”',
        hint: 'Koordinatör Clara: “Aksiyonlar listelenmiş ama bütçe, önceliklendirme ve pilot çıkış kriterleri bu kartlarda yok. Tarayıcıdan fizibilite ve pilot kanıtını kontrol et!”',
        documents: [
          {
            type: 'meeting',
            title: 'TAMAR bulgu değerlendirme çalıştayı',
            kind: 'TOPLANTI TUTANAĞI · 22 KASIM',
            body: '3.3 yaşam döngüsü entegrasyonu ve 3.2 eğitim etkililiği zayıf alanlar olarak seçildi. Kök nedenler ekiplerle analiz edildi.',
            foot: 'Katılımcılar: Süreç Ekibi · Proje Liderleri'
          },
          {
            type: 'tracking',
            title: 'İyileştirme aksiyon tablosu',
            kind: 'TAKİP LİSTESİ · 24 KASIM',
            body: 'Aksiyon A: Erken test kapısı kontrol listesi (Sorumlu: Jade). Aksiyon B: Uygulamalı test tasarım koçluğu (Sorumlu: Maya). Bütçe onayı ve pilot başarı ölçütü henüz dosyada yok.',
            foot: 'Durum: Kaynak ve pilot ölçütü kanıtı eksik'
          }
        ],
        needsScan: true,
        scanDocument: {
          type: 'evidence',
          title: 'Önceliklendirme, bütçe & pilot doğrulama kaydı',
          kind: 'TARAMA KANITI · TEST KANITI',
          body: 'Risk etkisine göre 1. öncelik POS/Çekirdek Ödeme olarak belirlendi; çeyrek dönemlik 160 adam-saat efor bütçesi onaylandı ve pilot çıkış ölçütü (geç hata kaçışının <%30’a inmesi) tanımlandı.',
          foot: 'Onay: PMO & Kalite Direktörlüğü · IMP-09'
        },
        finalCorrect: 'approve',
        explanation: 'İyileştirme planının onaylanabilmesi için zayıf TAMAR bulgularına bağlanması yanında öncelik, kaynak/bütçe ve ölçülebilir pilot doğrulama kriterinin kanıtlanması gerekir. Tarayıcıdan bu kanıt sağlandığı için onay doğru karardır.',
        basis: 'TAMAR İyileştirme Önerileri: iyileştirme planı değerlendirme bulgularına dayanmalı, risk/etkiye göre önceliklendirilmeli, kaynaklandırılmalı ve ölçülebilir başarı ölçütü içermelidir.'
      }
    ]
  }
];

const ANIM = {
  idle: { frames: 4, fps: 6 },
  walk: { frames: 8, fps: 10 },
  waving: { frames: 6, fps: 10 },
  still: { frames: 1, fps: 1 }
};
const ROWS = { S: 0, SW: 1, W: 2, NW: 3, N: 4, NE: 5, E: 6, SE: 7 };
const FRAME_W = 168;
const FRAME_H = 248;
const CROP = {
  Maya: { x: 32, y: 68, w: 103, h: 141 },
  Victor: { x: 36, y: 76, w: 93, h: 135 },
  Clara: { x: 40, y: 72, w: 85, h: 139 },
  Rosa: { x: 41, y: 65, w: 79, h: 145 },
  Jade: { x: 41, y: 74, w: 82, h: 139 },
  Sam: { x: 35, y: 65, w: 88, h: 148 },
  Otto: { x: 35, y: 74, w: 88, h: 139 },
  Nina: { x: 41, y: 77, w: 88, h: 136 },
  Theo: { x: 35, y: 71, w: 88, h: 142 }
};

const labels = { approve: 'UYGUN', return: 'İADE ET' };
const $ = id => document.getElementById(id);
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let gameStarted = false;
let dayIdx = 0;
let caseIdx = 0;
let opened = new Set();
let isAnimatingAction = false;
let lastVerdictRight = false;
let remainingTime = GAME_CONFIG.resources.dailyWorkTime;
let scanCredits = GAME_CONFIG.resources.dailyScanCredits;
let totalScore = 0;
let dayStartScore = 0;
let selectedRouteDay = 0;

// Runtime durum haritası: her senaryo için kalıcı durum
const caseState = {};
DAYS.forEach((d, di) => {
  d.cases.forEach((c, ci) => {
    caseState[c.id] = {
      dayIdx: di,
      caseIdx: ci,
      note: '',
      scanned: false,
      scanScored: false,
      hintUsed: false,
      decisionScored: false,
      timeChargedForDecision: false,
      completed: false,
      verdict: null, // 'approve' | 'return'
      pointsEarned: 0
    };
  });
});

let archiveRecords = [];
let returnRecords = [];

// Sprite önbelleği
const sprites = {};
function loadSprite(person, anim) {
  const key = `${person}:${anim}`;
  if (!sprites[key]) {
    const img = new Image();
    img.src = `assets/characters/${person}/${anim}.png`;
    sprites[key] = img;
  }
  return sprites[key];
}

['Maya', 'Victor', 'Rosa', 'Jade', 'Sam', 'Otto', 'Nina', 'Theo'].forEach(p => {
  ['idle', 'walk', 'waving'].forEach(a => loadSprite(p, a));
});
const claraImg = loadSprite('Clara', 'still');
claraImg.addEventListener('load', drawClaraPortrait);

const personState = {
  person: 'Maya',
  anim: 'idle',
  row: ROWS.S,
  phase: 'idle',
  phaseStart: 0,
  offsetX: 0,
  onDone: null
};

function currentDay() { return DAYS[dayIdx]; }
function currentCase() { return DAYS[dayIdx].cases[caseIdx]; }
function currentState() { return caseState[currentCase().id]; }
function currentCards() {
  const c = currentCase();
  const st = currentState();
  if (st.scanned && c.scanDocument) {
    return [...c.documents, { ...c.scanDocument, isNewScan: true }];
  }
  return c.documents;
}

function drawFrameToCanvas(canvas, person, anim, row, frameIdx, offsetX, scaleMaxRatio = 0.92) {
  const img = loadSprite(person, anim);
  if (!img.complete || img.naturalWidth === 0) return;
  const ctx = canvas.getContext('2d');
  const crop = CROP[person];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingEnabled = false;
  const scale = Math.min((canvas.width * scaleMaxRatio) / crop.w, (canvas.height * 0.95) / crop.h);
  const dw = Math.round(crop.w * scale);
  const dh = Math.round(crop.h * scale);
  const dx = Math.round((canvas.width - dw) / 2 + offsetX);
  const dy = canvas.height - dh;
  const sx = frameIdx * FRAME_W + crop.x;
  const sy = row * FRAME_H + crop.y;
  ctx.drawImage(img, sx, sy, crop.w, crop.h, dx, dy, dw, dh);
}

function drawClaraPortrait() {
  const c = $('claraPortrait');
  if (c && claraImg.complete && claraImg.naturalWidth > 0) {
    drawFrameToCanvas(c, 'Clara', 'still', ROWS.S, 0, 0, 0.95);
  }
}

function setPersonAnim(person, phase, onDone) {
  personState.person = person;
  personState.phaseStart = performance.now();
  personState.onDone = onDone || null;
  if (reducedMotion) {
    personState.phase = 'idle';
    personState.anim = 'idle';
    personState.row = ROWS.S;
    personState.offsetX = 0;
    if (onDone && phase === 'walkOut') onDone();
    return;
  }
  personState.phase = phase;
  if (phase === 'walkIn') {
    personState.anim = 'walk';
    personState.row = ROWS.W;
    personState.offsetX = 145;
  } else if (phase === 'walkOut') {
    personState.anim = 'walk';
    personState.row = ROWS.W;
    personState.offsetX = 0;
  } else if (phase === 'waving') {
    personState.anim = 'waving';
    personState.row = ROWS.S;
    personState.offsetX = 0;
  } else {
    personState.anim = 'idle';
    personState.row = ROWS.S;
    personState.offsetX = 0;
  }
}

function animationLoop(now) {
  const elapsed = now - personState.phaseStart;
  if (personState.phase === 'walkIn') {
    const t = Math.min(1, elapsed / 950);
    personState.offsetX = Math.round(145 * (1 - t));
    if (t >= 1) setPersonAnim(personState.person, 'idle');
  } else if (personState.phase === 'walkOut') {
    const t = Math.min(1, elapsed / 620);
    personState.offsetX = Math.round(-145 * t);
    if (t >= 1) {
      const cb = personState.onDone;
      personState.onDone = null;
      if (cb) cb();
    }
  } else if (personState.phase === 'waving' && elapsed >= 1100) {
    setPersonAnim(personState.person, 'idle');
  }

  const meta = ANIM[personState.anim];
  const fIdx = reducedMotion ? 0 : Math.floor((now / 1000) * meta.fps) % meta.frames;
  drawFrameToCanvas($('personCanvas'), personState.person, personState.anim, personState.row, fIdx, personState.offsetX, 0.72);
  requestAnimationFrame(animationLoop);
}

// =========================================================
// Kaynak, Zaman, Puan ve Bildirim (Toast) Yonetimi
// =========================================================
function formatClockFromRemaining() {
  const total = GAME_CONFIG.resources.dailyWorkTime;
  const ratioUsed = Math.max(0, Math.min(1, (total - remainingTime) / total));
  const mins = Math.round(
    GAME_CONFIG.resources.dayStartMinutes +
    ratioUsed * (GAME_CONFIG.resources.dayEndMinutes - GAME_CONFIG.resources.dayStartMinutes)
  );
  const hh = String(Math.floor(mins / 60)).padStart(2, '0');
  const mm = String(mins % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function updateHUD() {
  const d = currentDay();
  const totalTime = GAME_CONFIG.resources.dailyWorkTime;
  const pct = Math.max(0, Math.min(100, Math.round((remainingTime / totalTime) * 100)));

  $('dayLabel').textContent = `GÜN ${String(d.dayNum).padStart(2, '0')} / ${String(DAYS.length).padStart(2, '0')}`;
  $('clockReadable').textContent = `${d.dateLabel} · ${formatClockFromRemaining()}`;
  $('timeValue').textContent = `${remainingTime} / ${totalTime}`;

  const bar = $('timeBarFill');
  bar.style.width = `${pct}%`;
  bar.classList.toggle('mid', pct <= 50 && pct > 25);
  bar.classList.toggle('low', pct <= 25);

  const cycle = $('dayCycleIcon');
  if (remainingTime <= 0) cycle.src = 'assets/paper/day-full-night.png';
  else if (pct > 65) cycle.src = 'assets/paper/day-full-dawn.png';
  else if (pct > 30) cycle.src = 'assets/paper/day-full-day.png';
  else cycle.src = 'assets/paper/day-full-noon.png';

  $('scanCreditsValue').textContent = `${scanCredits} / ${GAME_CONFIG.resources.dailyScanCredits}`;
  const pips = [];
  for (let i = 0; i < GAME_CONFIG.resources.dailyScanCredits; i++) {
    const pip = document.createElement('span');
    pip.className = `credit-pip${i < scanCredits ? '' : ' used'}`;
    pips.push(pip);
  }
  $('creditPips').replaceChildren(...pips);

  $('scoreValue').textContent = `${totalScore} Puan`;
  $('archiveCount').textContent = String(archiveRecords.length);
  $('returnCount').textContent = String(returnRecords.length);
  $('scannerStatusText').textContent = scanCredits > 0 ? `Hazır · ${scanCredits} kredi` : 'Kredi tükendi';

  // Gün ilerleme çubuğu
  const dayCases = d.cases;
  const doneCount = dayCases.filter(c => caseState[c.id].completed).length;
  $('completedCount').textContent = `${doneCount} / ${dayCases.length}`;
  $('progressFill').style.width = `${(doneCount / dayCases.length) * 100}%`;
  $('dayScopeHint').textContent = d.scopeHint;
  $('routeSubLabel').textContent = `${d.shortScope} (${doneCount}/${dayCases.length})`;
}

function showScoreToast(delta, detailText) {
  const layer = $('scoreToastLayer');
  const el = document.createElement('div');
  const sign = delta >= 0 ? '+' : '';
  el.className = `score-toast ${delta >= 0 ? 'pos' : 'neg'}`;
  el.textContent = detailText ? `${sign}${delta} Puan · ${detailText}` : `${sign}${delta} Puan`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1750);
}

function addScore(delta, detailText) {
  totalScore += delta;
  currentState().pointsEarned += delta;
  updateHUD();
  showScoreToast(delta, detailText);
}

function consumeTime(amount) {
  if (!gameStarted || amount <= 0) return false;
  remainingTime = Math.max(0, remainingTime - amount);
  updateHUD();
  return remainingTime === 0;
}

function updateActionButtons() {
  const cards = currentCards();
  const st = currentState();
  const allRead = opened.size === cards.length;
  const timeOver = remainingTime <= 0;
  const locked = isAnimatingAction || st.completed || timeOver;

  $('approveButton').disabled = locked || !allRead;
  $('returnButton').disabled = locked || !allRead;

  const canScan = !locked && allRead && !st.scanned && scanCredits > 0 && remainingTime >= GAME_CONFIG.resources.scanTimeCost;
  $('scanButton').disabled = !canScan;
  if (st.scanned) {
    $('scanButton').querySelector('small').textContent = 'Bu dosya tarandı';
  } else if (scanCredits <= 0) {
    $('scanButton').querySelector('small').textContent = 'Kredi kalmadı';
  } else if (remainingTime < GAME_CONFIG.resources.scanTimeCost) {
    $('scanButton').querySelector('small').textContent = 'Süre yetersiz';
  } else {
    $('scanButton').querySelector('small').textContent = `1 Kredi · -${GAME_CONFIG.resources.scanTimeCost} Süre`;
  }
}

// =========================================================
// Fiziksel Kart Hareketi (Arsiv / Tarayici / Iade Tepsisi)
// =========================================================
function flyCardTo(sourceEl, targetEl, label, onDone) {
  if (reducedMotion || !sourceEl || !targetEl) {
    if (onDone) onDone();
    return;
  }
  const sRect = sourceEl.getBoundingClientRect();
  const tRect = targetEl.getBoundingClientRect();
  const ghost = document.createElement('div');
  ghost.className = 'flying-card';
  ghost.textContent = label;
  ghost.style.left = `${Math.round(sRect.left + sRect.width * 0.25)}px`;
  ghost.style.top = `${Math.round(sRect.top + sRect.height * 0.3)}px`;
  document.body.appendChild(ghost);

  const gRect = ghost.getBoundingClientRect();
  const dx = (tRect.left + tRect.width / 2) - (gRect.left + gRect.width / 2);
  const dy = (tRect.top + tRect.height / 2) - (gRect.top + gRect.height / 2);

  requestAnimationFrame(() => {
    ghost.style.transform = `translate(${Math.round(dx)}px, ${Math.round(dy)}px) scale(0.45)`;
    ghost.style.opacity = '0.25';
  });

  setTimeout(() => {
    ghost.remove();
    if (onDone) onDone();
  }, 490);
}

// =========================================================
// Sahne ve Bilgi Kartlari Render
// =========================================================
function renderCase(skipWalk = false) {
  const d = currentDay();
  const item = currentCase();
  const st = currentState();
  const cards = currentCards();

  opened = new Set();
  isAnimatingAction = false;
  lastVerdictRight = false;

  $('deskHint').textContent = '';
  $('deskHintBox').classList.add('hidden');
  $('noteDrawer').classList.add('hidden');
  $('noteButton').setAttribute('aria-expanded', 'false');
  $('stampResult').className = 'stamp-result hidden';
  $('stampAnim').classList.add('hidden');
  $('trayArchive').classList.remove('active');
  $('trayScanner').classList.remove('active');
  $('trayReturn').classList.remove('active');
  $('dispatchStatus').textContent = '';
  $('documentViewer').classList.remove('has-doc');

  const globalNum = dayIdx * 3 + caseIdx + 1;
  $('queueLabel').textContent = `DOSYA ${caseIdx + 1} / ${d.cases.length}`;
  $('fileNo').textContent = String(globalNum).padStart(2, '0');
  $('personName').textContent = item.person.toUpperCase();
  $('caseUnitBadge').textContent = item.unitBadge;
  $('speakerRole').textContent = item.role;
  $('dialogue').textContent = item.dialogue;
  $('caseTitle').textContent = item.title;
  $('claimText').textContent = item.claim;
  $('caseNoteInput').value = st.note || '';
  $('phoneCostHint').textContent = st.hintUsed ? 'Ücretsiz (açıldı)' : `-${GAME_CONFIG.resources.coordinatorHintTimeCost} mesai · İpucu`;

  if (st.hintUsed) {
    $('deskHint').textContent = item.hint;
    $('deskHintBox').classList.remove('hidden');
    drawClaraPortrait();
  }

  renderCardTabs(cards);
  $('documentViewer').innerHTML = '<div class="empty-view"><img class="empty-icon" src="assets/office/paper_ream.png" alt=""><p>Bir kart seçerek incelemeye başla.</p></div>';

  updateHUD();
  updateActionButtons();
  setPersonAnim(item.person, skipWalk ? 'idle' : 'walkIn');
}

function renderCardTabs(cards) {
  $('cardCountHint').textContent = `${cards.length} kart · İncelemek için aç`;
  $('documentList').replaceChildren(...cards.map((doc, n) => {
    const typeInfo = CARD_TYPES[doc.type];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `doc-tab ${typeInfo.className}`;

    const copy = document.createElement('div');
    copy.className = 'doc-tab-copy';

    const pill = document.createElement('span');
    pill.className = 'doc-type-pill';
    pill.textContent = typeInfo.shortLabel;
    copy.appendChild(pill);

    if (doc.isNewScan) {
      const nb = document.createElement('span');
      nb.className = 'doc-new-badge';
      nb.textContent = 'YENİ KANIT';
      copy.appendChild(nb);
    }

    const title = document.createElement('strong');
    title.textContent = doc.title;
    const kind = document.createElement('small');
    kind.textContent = doc.kind;
    copy.append(title, kind);

    const img = document.createElement('img');
    img.className = 'doc-icon-img';
    img.src = typeInfo.icon;
    img.alt = '';

    b.append(copy, img);
    b.classList.toggle('read', opened.has(n));
    b.addEventListener('click', () => openDocument(n));
    return b;
  }));
}

function openDocument(n) {
  const cards = currentCards();
  const doc = cards[n];
  if (!doc) return;

  const isFirstOpen = !opened.has(n);
  opened.add(n);
  if (isFirstOpen && gameStarted) {
    const out = consumeTime(GAME_CONFIG.resources.openDocTimeCost);
    if (out) {
      renderOpenedCardContent(doc, n);
      updateActionButtons();
      showDayEndScreen('timeOut');
      return;
    }
  }
  renderOpenedCardContent(doc, n);
  updateActionButtons();
}

function renderOpenedCardContent(doc, n) {
  const typeInfo = CARD_TYPES[doc.type];
  document.querySelectorAll('.doc-tab').forEach((b, i) => {
    b.classList.toggle('active', i === n);
    b.classList.toggle('read', opened.has(i));
  });

  const view = $('documentViewer');
  view.classList.add('has-doc');
  view.replaceChildren();

  const headerRow = document.createElement('div');
  headerRow.className = 'viewer-header-row';
  const typePill = document.createElement('span');
  typePill.className = `viewer-type-pill ${typeInfo.className}`;
  typePill.textContent = typeInfo.label;
  const meta = document.createElement('span');
  meta.className = 'viewer-meta';
  meta.textContent = doc.kind;
  headerRow.append(typePill, meta);

  const title = document.createElement('h3');
  title.textContent = doc.title;
  const body = document.createElement('p');
  body.textContent = doc.body;
  const foot = document.createElement('div');
  foot.className = 'signature';
  foot.textContent = doc.foot;

  view.append(headerRow, title, body, foot);
}

// =========================================================
// Tarayici Akisi (Ek Kanit Talebi)
// =========================================================
function scanCurrentCase() {
  const item = currentCase();
  const st = currentState();
  if (!gameStarted || isAnimatingAction || st.scanned || st.completed) return;
  if (opened.size < currentCards().length) return;
  if (scanCredits <= 0 || remainingTime < GAME_CONFIG.resources.scanTimeCost) return;

  isAnimatingAction = true;
  updateActionButtons();

  scanCredits -= 1;
  consumeTime(GAME_CONFIG.resources.scanTimeCost);
  $('trayScanner').classList.add('active');
  $('dispatchStatus').textContent = 'Dosya Tarayıcı’ya gönderiliyor — ek kanıt taranıyor...';

  flyCardTo($('documentViewer'), $('trayScanner'), 'TARAMA', () => {
    setTimeout(() => {
      st.scanned = true;
      if (!st.scanScored) {
        st.scanScored = true;
        if (item.needsScan) {
          addScore(GAME_CONFIG.scoring.justifiedScan, 'Yerinde Tarama');
        } else {
          addScore(GAME_CONFIG.scoring.unnecessaryScan, 'Gereksiz Tarama');
        }
      }

      const cards = currentCards();
      const newIdx = cards.length - 1;
      renderCardTabs(cards);
      opened.add(newIdx);
      renderOpenedCardContent(cards[newIdx], newIdx);

      $('trayScanner').classList.remove('active');
      $('dispatchStatus').textContent = `Tarama tamamlandı: "${cards[newIdx].title}" masaya döndü.`;
      isAnimatingAction = false;
      updateHUD();
      updateActionButtons();

      if (remainingTime <= 0) {
        showDayEndScreen('timeOut');
      }
    }, reducedMotion ? 40 : 420);
  });
}

// =========================================================
// Damgalama, Karar Degerlendirme, Arsiv & Iade Tepsisi
// =========================================================
function playStampAnimation(verdict, done) {
  const animEl = $('stampAnim');
  const markEl = $('stampResult');
  $('stampResultLabel').textContent = labels[verdict];
  markEl.className = `stamp-result ${verdict} hidden`;

  if (reducedMotion) {
    markEl.classList.remove('hidden');
    done();
    return;
  }

  let frame = 1;
  animEl.src = 'assets/paper/stamped/1.png';
  animEl.classList.remove('hidden');
  const timer = setInterval(() => {
    frame++;
    if (frame <= 20) {
      animEl.src = `assets/paper/stamped/${frame}.png`;
    } else {
      clearInterval(timer);
      animEl.classList.add('hidden');
      markEl.classList.remove('hidden');
      done();
    }
  }, 36);
}

function evaluateVerdict(verdict, item, st) {
  // Kritik kanıt taranmadan verilen karar kontrolü
  if (item.needsScan && !st.scanned) {
    if (verdict === 'approve') {
      return { right: false, delta: GAME_CONFIG.scoring.incorrectApprove, reasonTag: 'Eksik Kanıtla Onay' };
    }
    if (item.finalCorrect === 'approve' && scanCredits > 0) {
      return { right: false, delta: GAME_CONFIG.scoring.incorrectReturn, reasonTag: 'Tarama Öncesi İade' };
    }
    return { right: true, delta: GAME_CONFIG.scoring.correctReturn, reasonTag: 'Doğru İade' };
  }

  if (verdict === item.finalCorrect) {
    return {
      right: true,
      delta: verdict === 'approve' ? GAME_CONFIG.scoring.correctApprove : GAME_CONFIG.scoring.correctReturn,
      reasonTag: verdict === 'approve' ? 'Doğru Onay' : 'Doğru İade'
    };
  }

  return {
    right: false,
    delta: verdict === 'approve' ? GAME_CONFIG.scoring.incorrectApprove : GAME_CONFIG.scoring.incorrectReturn,
    reasonTag: verdict === 'approve' ? 'Hatalı Onay' : 'Hatalı İade'
  };
}

function finalizeToStation(verdict, item, st) {
  st.completed = true;
  st.verdict = verdict;
  const targetStation = verdict === 'approve' ? $('trayArchive') : $('trayReturn');
  targetStation.classList.add('active');

  const record = {
    id: item.id,
    dayNum: currentDay().dayNum,
    title: item.title,
    person: item.person,
    unitBadge: item.unitBadge,
    verdict,
    correct: verdict === item.finalCorrect,
    points: st.pointsEarned,
    basis: item.basis
  };

  if (verdict === 'approve') {
    if (!archiveRecords.some(r => r.id === item.id)) archiveRecords.push(record);
    $('dispatchStatus').textContent = 'Dosya Arşiv klasörüne kaldırıldı.';
  } else {
    if (!returnRecords.some(r => r.id === item.id)) returnRecords.push(record);
    $('dispatchStatus').textContent = 'Dosya düzeltme için İade Tepsisi’ne bırakıldı.';
  }

  flyCardTo($('documentViewer'), targetStation, labels[verdict], () => {
    updateHUD();
  });
}

function submit(verdict) {
  const item = currentCase();
  const st = currentState();
  if (!gameStarted || isAnimatingAction || st.completed) return;
  if (opened.size !== currentCards().length) return;

  isAnimatingAction = true;
  updateActionButtons();

  if (!st.timeChargedForDecision) {
    st.timeChargedForDecision = true;
    consumeTime(GAME_CONFIG.resources.decisionTimeCost);
  }

  const evalRes = evaluateVerdict(verdict, item, st);
  lastVerdictRight = evalRes.right;

  if (!st.decisionScored) {
    st.decisionScored = true;
    addScore(evalRes.delta, evalRes.reasonTag);
  }

  if (evalRes.right) {
    setPersonAnim(item.person, 'waving');
  }

  playStampAnimation(verdict, () => {
    if (evalRes.right) {
      finalizeToStation(verdict, item, st);
    } else {
      $('dispatchStatus').textContent = 'Karar hatalı — dosyayı tekrar inceleyebilir veya devam edebilirsin.';
    }

    isAnimatingAction = false;
    updateHUD();
    updateActionButtons();

    const modal = $('feedbackOverlay').querySelector('.feedback-modal');
    modal.classList.toggle('is-right', evalRes.right);
    modal.classList.toggle('is-wrong', !evalRes.right);

    $('feedbackKicker').textContent = evalRes.right ? 'DOĞRU KARAR' : 'BU DOSYAYI YENİDEN DÜŞÜN';
    if (evalRes.right) {
      $('feedbackTitle').textContent = `${labels[verdict]} kararı yerinde (${verdict === 'approve' ? 'Arşiv' : 'İade Tepsisi'}).`;
    } else if (item.needsScan && !st.scanned) {
      $('feedbackTitle').textContent = `Eksik kanıt var! Önce Tarayıcı ile ek kanıt almalısın.`;
    } else {
      $('feedbackTitle').textContent = `Sen ${labels[verdict]} dedin. Uzman kararı: ${labels[item.finalCorrect]}.`;
    }

    const userNote = (st.note || '').trim();
    $('feedbackNoteBox').classList.remove('hidden');
    $('feedbackNoteText').textContent = userNote || 'Bu dosya için not alınmadı.';

    $('feedbackText').textContent = item.explanation;
    $('feedbackBasis').textContent = item.basis;
    $('reviewAgainButton').classList.toggle('hidden', evalRes.right || remainingTime <= 0);

    const isLastOfDay = caseIdx >= currentDay().cases.length - 1;
    $('nextButton').textContent = (remainingTime <= 0 || isLastOfDay) ? 'Gün sonunu gör →' : 'Sıradaki çalışan →';
    $('feedbackOverlay').classList.remove('hidden');
  });
}

function advanceAfterFeedback() {
  $('feedbackOverlay').classList.add('hidden');
  const st = currentState();
  const item = currentCase();

  // Yanlış kararda "Sıradaki çalışan" seçildiyse dosyayı mevcut uzman/oyuncu durumuna göre kaydet
  if (!st.completed) {
    const fallbackVerdict = lastVerdictRight ? item.finalCorrect : (item.finalCorrect === 'approve' ? 'return' : 'approve');
    finalizeToStation(fallbackVerdict, item, st);
  }

  if (remainingTime <= 0) {
    showDayEndScreen('timeOut');
    return;
  }

  if (caseIdx < currentDay().cases.length - 1) {
    if (lastVerdictRight && !reducedMotion) {
      setPersonAnim(item.person, 'walkOut', () => {
        caseIdx++;
        renderCase(false);
      });
    } else {
      caseIdx++;
      renderCase(false);
    }
    return;
  }

  showDayEndScreen('completed');
}

// =========================================================
// Gun Sonu & Yeniden Baslatma
// =========================================================
function showDayEndScreen(reason) {
  const d = currentDay();
  const dayDelta = totalScore - dayStartScore;
  const doneCount = d.cases.filter(c => caseState[c.id].completed).length;
  const isFinalDay = dayIdx >= DAYS.length - 1;

  $('dayEndEyebrow').textContent = reason === 'timeOut'
    ? `${d.dateLabel} · MESAİ SÜRESİ DOLDU`
    : `${d.dateLabel} · GÜN ${String(d.dayNum).padStart(2, '0')} TAMAMLANDI`;

  if (isFinalDay) {
    $('dayEndTitle').textContent = '3 Günlük TMMi & TAMAR Veznesi Tamamlandı!';
    $('dayEndText').textContent = `${d.summary} Tüm K4, K5 ve K6 dosyalarını tamamladın. Toplam skorun: ${totalScore} Puan.`;
    $('dayEndActionButton').innerHTML = '<span>Simülasyonu Yeniden Oyna</span><span>↺</span>';
  } else {
    $('dayEndTitle').textContent = reason === 'timeOut'
      ? `Gün ${d.dayNum} mesaisi sona erdi.`
      : `Gün ${d.dayNum} başarıyla tamamlandı.`;
    $('dayEndText').textContent = `${d.summary} Sıradaki günde mesai süresi (${GAME_CONFIG.resources.dailyWorkTime}) ve tarama kredisi (${GAME_CONFIG.resources.dailyScanCredits}) yenilenecek.`;
    $('dayEndActionButton').innerHTML = `<span>Gün ${String(d.dayNum + 1).padStart(2, '0')}’e Geç</span><span>→</span>`;
  }

  $('dayEndStats').innerHTML = `
    <div class="day-stat-box"><small>BUGÜN TAMAMLANAN</small><strong>${doneCount} / ${d.cases.length} Dosya</strong></div>
    <div class="day-stat-box"><small>GÜN PUAN DEĞİŞİMİ</small><strong>${dayDelta >= 0 ? '+' : ''}${dayDelta} Puan</strong></div>
    <div class="day-stat-box"><small>TOPLAM PUAN</small><strong>${totalScore} Puan</strong></div>
  `;
  $('dayEndOverlay').classList.remove('hidden');
}

function handleDayEndAction() {
  $('dayEndOverlay').classList.add('hidden');
  if (dayIdx < DAYS.length - 1) {
    dayIdx++;
    caseIdx = 0;
    remainingTime = GAME_CONFIG.resources.dailyWorkTime;
    scanCredits = GAME_CONFIG.resources.dailyScanCredits;
    dayStartScore = totalScore;
    renderCase(false);
    return;
  }

  // Tüm oyunu sıfırla
  dayIdx = 0;
  caseIdx = 0;
  remainingTime = GAME_CONFIG.resources.dailyWorkTime;
  scanCredits = GAME_CONFIG.resources.dailyScanCredits;
  totalScore = 0;
  dayStartScore = 0;
  archiveRecords = [];
  returnRecords = [];
  Object.keys(caseState).forEach(id => {
    Object.assign(caseState[id], {
      note: '',
      scanned: false,
      scanScored: false,
      hintUsed: false,
      decisionScored: false,
      timeChargedForDecision: false,
      completed: false,
      verdict: null,
      pointsEarned: 0
    });
  });
  renderCase(false);
}

// =========================================================
// Arsiv & Iade Tepsisi Inceleme Modali
// =========================================================
function openTrayModal(type) {
  const isArchive = type === 'archive';
  const records = isArchive ? archiveRecords : returnRecords;
  $('trayModalEyebrow').textContent = isArchive ? 'ONAYLANAN DOSYALAR' : 'DÜZELTME / İADE DOSYALARI';
  $('trayModalTitle').textContent = isArchive
    ? `Arşiv (${records.length})`
    : `İade Tepsisi (${records.length})`;

  const list = $('trayModalList');
  if (records.length === 0) {
    list.innerHTML = `<p style="margin:0;font-size:14px;color:#b8c4bc;">Henüz bu istasyonda dosya bulunmuyor.</p>`;
  } else {
    list.replaceChildren(...records.map(r => {
      const card = document.createElement('div');
      card.className = 'tray-record';
      const top = document.createElement('div');
      top.className = 'tray-record-top';
      top.innerHTML = `<strong>Gün ${r.dayNum} · ${r.title} (${r.person})</strong><span>${r.points >= 0 ? '+' : ''}${r.points} Puan</span>`;
      const unit = document.createElement('p');
      unit.textContent = `${r.unitBadge} · Karar: ${labels[r.verdict]} (${r.correct ? 'Uzmanla Uyumlu' : 'Farklı Karar'})`;
      const basis = document.createElement('small');
      basis.textContent = r.basis;
      card.append(top, unit, basis);
      return card;
    }));
  }
  $('trayOverlay').classList.remove('hidden');
}

// =========================================================
// Yeniden Tasarlanan Pixel Map v1.1 Dosya Rotasi
// =========================================================
let scrollAnimTimer = null;
function playScrollUnroll() {
  const bg = $('routeScrollBg');
  if (reducedMotion) {
    bg.src = 'assets/map/v11/scroll-open/7.png';
    return;
  }
  if (scrollAnimTimer) clearInterval(scrollAnimTimer);
  let f = 0;
  bg.src = 'assets/map/v11/scroll-open/0.png';
  scrollAnimTimer = setInterval(() => {
    f++;
    if (f <= 7) {
      bg.src = `assets/map/v11/scroll-open/${f}.png`;
    } else {
      clearInterval(scrollAnimTimer);
      scrollAnimTimer = null;
    }
  }, 42);
}

function getPinIconForCase(c) {
  const st = caseState[c.id];
  if (st.completed && st.verdict === 'approve') return { src: 'assets/map/v11/sign-done.png', text: 'Arşivlendi' };
  if (st.completed && st.verdict === 'return') return { src: 'assets/map/v11/sign-return.png', text: 'İade Edildi' };
  if (c.id === currentCase().id) return { src: 'assets/map/v11/sign-active.png', text: st.scanned ? 'Tarandı · İnceleniyor' : 'Aktif Dosya' };
  return { src: null, text: 'Bekliyor' };
}

function renderRouteMap() {
  const graph = $('routeMapGraph');
  graph.replaceChildren();

  DAYS.forEach((d, di) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `route-day-node${di === selectedRouteDay ? ' selected' : ''}`;

    const top = document.createElement('div');
    top.className = 'route-node-top';
    const done = d.cases.filter(c => caseState[c.id].completed).length;
    top.innerHTML = `<span>GÜN 0${d.dayNum}</span><span>${done}/${d.cases.length}</span>`;

    const scope = document.createElement('span');
    scope.className = 'route-node-scope';
    scope.textContent = `${d.dateLabel} · ${d.shortScope.replace(/^Gün \d+ · /, '')}`;

    const pins = document.createElement('div');
    pins.className = 'route-node-pins';
    d.cases.forEach(c => {
      const p = getPinIconForCase(c);
      const dot = document.createElement('span');
      dot.className = 'route-pin-dot';
      dot.title = `${c.title}: ${p.text}`;
      if (p.src) {
        const img = document.createElement('img');
        img.src = p.src;
        img.alt = p.text;
        dot.appendChild(img);
      } else {
        const em = document.createElement('span');
        em.className = 'route-pin-empty';
        dot.appendChild(em);
      }
      pins.appendChild(dot);
    });

    node.append(top, scope, pins);
    node.addEventListener('click', () => {
      selectedRouteDay = di;
      renderRouteMap();
    });
    graph.appendChild(node);

    if (di < DAYS.length - 1) {
      const conn = document.createElement('img');
      conn.className = 'route-connector';
      conn.src = 'assets/map/v11/dash-line.png';
      conn.alt = '';
      graph.appendChild(conn);
    }
  });

  // Seçili gün ayrıntısı
  const selDay = DAYS[selectedRouteDay];
  const detail = $('routeDayDetail');
  detail.replaceChildren();

  const heading = document.createElement('h3');
  heading.textContent = `Gün 0${selDay.dayNum} (${selDay.dateLabel}) — ${selDay.scopeHint}`;
  const list = document.createElement('div');
  list.className = 'route-case-list';

  selDay.cases.forEach((c, idx) => {
    const p = getPinIconForCase(c);
    const card = document.createElement('div');
    card.className = 'route-case-item';
    card.innerHTML = `<strong>${idx + 1}. ${c.title}</strong><small>${c.person} · ${c.unitBadge}</small>`;
    const status = document.createElement('div');
    status.className = 'route-case-status';
    if (p.src) {
      const icon = document.createElement('img');
      icon.src = p.src;
      icon.alt = '';
      status.appendChild(icon);
    }
    const txt = document.createElement('span');
    txt.textContent = p.text;
    status.appendChild(txt);
    card.appendChild(status);
    list.appendChild(card);
  });

  detail.append(heading, list);
}

// =========================================================
// Olay Baglantilari
// =========================================================
$('beginGameButton').addEventListener('click', () => {
  $('startScreen').classList.add('hidden');
  gameStarted = true;
  renderCase(false);
});

$('approveButton').addEventListener('click', () => submit('approve'));
$('returnButton').addEventListener('click', () => submit('return'));
$('scanButton').addEventListener('click', scanCurrentCase);
$('trayScanner').addEventListener('click', scanCurrentCase);

$('trayArchive').addEventListener('click', () => openTrayModal('archive'));
$('trayReturn').addEventListener('click', () => openTrayModal('return'));
$('closeTrayModal').addEventListener('click', () => $('trayOverlay').classList.add('hidden'));

$('nextButton').addEventListener('click', advanceAfterFeedback);
$('reviewAgainButton').addEventListener('click', () => $('feedbackOverlay').classList.add('hidden'));
$('dayEndActionButton').addEventListener('click', handleDayEndAction);

$('rulesButton').addEventListener('click', () => $('rulesOverlay').classList.remove('hidden'));
$('closeRules').addEventListener('click', () => $('rulesOverlay').classList.add('hidden'));

$('phoneButton').addEventListener('click', () => {
  const st = currentState();
  if (!st.hintUsed && gameStarted) {
    st.hintUsed = true;
    $('phoneCostHint').textContent = 'Ücretsiz (açıldı)';
    const out = consumeTime(GAME_CONFIG.resources.coordinatorHintTimeCost);
    $('deskHint').textContent = currentCase().hint;
    $('deskHintBox').classList.remove('hidden');
    drawClaraPortrait();
    if (out) showDayEndScreen('timeOut');
    return;
  }
  $('deskHint').textContent = currentCase().hint;
  $('deskHintBox').classList.remove('hidden');
  drawClaraPortrait();
});

$('noteButton').addEventListener('click', () => {
  const drawer = $('noteDrawer');
  const open = drawer.classList.toggle('hidden') === false;
  $('noteButton').setAttribute('aria-expanded', String(open));
  if (open) $('caseNoteInput').focus();
});

$('caseNoteInput').addEventListener('input', e => {
  currentState().note = e.target.value;
});

$('routeButton').addEventListener('click', () => {
  selectedRouteDay = dayIdx;
  renderRouteMap();
  $('routeOverlay').classList.remove('hidden');
  playScrollUnroll();
});
$('closeRoute').addEventListener('click', () => $('routeOverlay').classList.add('hidden'));

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    $('routeOverlay').classList.add('hidden');
    $('rulesOverlay').classList.add('hidden');
    $('trayOverlay').classList.add('hidden');
    if (!$('feedbackOverlay').classList.contains('hidden')) {
      $('feedbackOverlay').classList.add('hidden');
    }
  }
});

// Baslangic ekrani altinda kaynak tuketmeden ilk sahneyi hazirla
renderCase(true);
requestAnimationFrame(animationLoop);
