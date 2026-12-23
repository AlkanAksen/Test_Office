const LANG_STORAGE_KEY = 'testVeznesi_lang';

const UI_TEXT = {
  tr: {
    pageTitle: 'Test Office — TMMi Süreç İnceleme',
    langLabel: 'Dil',
    langTr: 'Türkçe',
    langEn: 'English',

    // Başlangıç ekranı
    startAria: 'Başlangıç ekranı',
    startTitle: 'TEST OFFICE',
    startSub: 'TMMi v2.0 (K4 · K5) ve TAMAR (K6) Etkileşimli Öğrenme Simülasyonu',
    startDescHtml:
      'Test süreç inceleme masasının başındasın. Üç iş günü boyunca farklı ekiplerden gelen çalışanların iddialarını ' +
      '<strong>Toplantı Kaydı</strong>, <strong>Sorun Takip Listesi</strong> ve <strong>Test Kanıtı</strong> kartlarıyla ' +
      'karşılaştır; eksik bilgi varsa tarayıcı kredini kullan ve kanıta dayalı kararlar ver.',
    mech1Title: '3 Kart Türü',
    mech1Desc: '2 veya 3 karttaki kanıtları karşılaştır, eksik bilgiyi fark et.',
    mech2Title: 'Kaynak Yönetimi',
    mech2Desc: 'Her gün 100 mesai süresi ve 2 tarama kredisiyle dengeli karar ver.',
    mech3Title: 'Ek Kanıt · Arşiv · İade',
    mech3Desc: "Eksik kanıtı tara; uygun dosyaları Arşiv'e, sorunluları İade Tepsisi'ne gönder.",
    mech4Title: 'Kanıt Temelli Puan',
    mech4Desc: 'Doğru karar ve yerinde tarama puan kazandırır; gereksiz tarama puan düşürür.',
    startMetaHtml: 'Kaynak tüketimi <b>Oyuna Başla</b> dedikten sonra başlar.',
    startMetaContinueHtml: 'Devam edebilir veya sıfırdan yeni oturum başlatabilirsin.',
    startBeginBtn: 'Oyuna Başla',
    startNewBtn: 'Yeni Oyun',
    startContinueBtn: 'Devam Et',
    startPilotBtn: 'Ön/son testli pilot',

    // Üst bar & HUD
    brandTitle: 'TEST OFFICE',
    brandSub: 'TMMi v2.0 & TAMAR İnceleme Masası',
    hudAria: 'Kaynak, zaman ve puan göstergeleri',
    dayCycleAlt: 'Günün saati',
    hudDayFormat: 'GÜN {day} / {total}',
    hudClockFormat: '{date} · {time}',
    hudTimeLabel: 'Mesai',
    hudScanTitle: 'Ek kanıt tarama kredisi',
    hudScanLabel: 'Tarama Kredisi',
    hudScoreLabel: 'Toplam Puan',
    pointsUnit: 'Puan',
    scoreToastSuffix: '{sign}{delta} Puan',
    scoreToastWithDetail: '{sign}{delta} Puan · {detail}',
    menuButtonText: 'Menü',
    menuButtonAria: 'Oyun içi menüyü aç',

    // Oyun içi menü & onay
    pauseTitle: 'Oyun İçi Menü',
    pauseSubtitle: 'Mesai zamanlayıcısı menü açıkken duraklatıldı.',
    pauseResumeBtn: 'Oyuna Devam Et',
    pauseLangLabel: 'Dil Seçimi',
    pauseReturnBtn: 'Ana Menüye Dön',
    confirmTitle: 'Ana menüye dönülsün mü?',
    confirmDesc: 'Tamamlanmamış mevcut oturumun ilerlemesi yeni bir oyun başlatırsan kaybolabilir. Yine de ana menüye dönmek istiyor musun?',
    confirmYesBtn: 'Onayla ve Dön',
    confirmCancelBtn: 'İptal',

    // Vezne penceresi
    windowAria: 'Vezne penceresi',
    incomingPerson: 'GELEN KİŞİ',
    queueLabel: 'DOSYA {idx} / {total}',
    counterBadgeHtml: 'VEZNE <b>04</b>',
    personCanvasAria: 'Gelen çalışan görseli',

    // Masa üstü & kartlar
    deskAria: 'İnceleme masası',
    deskEyebrowHtml: 'MASA ÜSTÜ / DOSYA <span id="fileNo">{no}</span>',
    rulesBtnText: 'Kural defteri',
    claimLabel: 'ÇALIŞANIN İDDİASI',
    cardsHeading: 'Getirilen bilgi kartları',
    cardCountHintInitial: 'İncelemek için kartları aç',
    cardCountHintDynamic: '{count} kart · İncelemek için aç',
    emptyViewerText: 'Bir kart seçerek incelemeye başla.',
    newEvidenceBadge: 'YENİ KANIT',

    // Masa araçları
    phoneButtonTitle: 'Koordinatörden ipucu al (-{cost} süre)',
    phoneLabel: 'Koordinatörü ara',
    phoneAlt: 'Masa telefonu',
    phoneCostHint: '-{cost} mesai · İpucu',
    phoneCostOpened: 'Ücretsiz (açıldı)',
    claraAria: 'Koordinatör Clara',
    noteButtonTitle: 'Dosya için inceleme notu al',
    noteLabel: 'İnceleme notu',
    noteSub: 'Kendi gerekçeni yaz',
    noteAlt: 'Yapışkan notlar',
    noteDrawerLabel: 'İddia / kanıt notun (isteğe bağlı — geri bildirimde görünür)',
    notePlaceholder: 'Örn: Toplantı yapılmış ama gerçek görev performansı kanıtı yok...',

    // Karar alanı & damgalar
    decisionTitle: 'Kararın nedir?',
    decisionDesc: "Tüm kartları incele. Kanıt eksikse Ek Kanıt Tara'yı kullan veya karar damgasını bas.",
    verdictApprove: 'UYGUN',
    verdictReturn: 'İADE ET',
    approveSub: "Arşiv'e gönder",
    scanTitle: 'EK KANIT TARA',
    scanCostSub: '1 Kredi · -{cost} Süre',
    scanDoneSub: 'Bu dosya tarandı',
    scanNoCreditsSub: 'Kredi kalmadı',
    scanNoTimeSub: 'Süre yetersiz',
    returnSub: "İade Tepsisi'ne",

    // İstasyonlar & bildirimler
    stationsAria: 'Dosya istasyonları',
    archiveTitle: 'Arşiv',
    archiveSubHtml: 'Onaylananlar: <b id="archiveCount">{count}</b>',
    returnTrayTitle: 'İade Tepsisi',
    returnSubHtml: 'İade edilenler: <b id="returnCount">{count}</b>',
    flyScanLabel: 'TARAMA',
    dispatchScanning: 'Ek kanıt taranıyor...',
    dispatchScanned: 'Tarama tamamlandı: "{title}" masaya geldi — okumak için kartı aç.',
    dispatchArchived: 'Dosya Arşiv klasörüne kaldırıldı.',
    dispatchReturned: 'Dosya düzeltme için İade Tepsisi’ne bırakıldı.',
    dispatchWrong: 'Karar hatalı — dosyayı tekrar inceleyebilir veya devam edebilirsin.',

    // Puan neden etiketleri
    reasonJustifiedScan: 'Yerinde Tarama',
    reasonUnnecessaryScan: 'Gereksiz Tarama',
    reasonMissingScanApprove: 'Eksik Kanıtla Onay',
    reasonReturnBeforeScan: 'Tarama Öncesi İade',
    reasonCorrectApprove: 'Doğru Onay',
    reasonCorrectReturn: 'Doğru İade',
    reasonIncorrectApprove: 'Hatalı Onay',
    reasonIncorrectReturn: 'Hatalı İade',

    // Yan panel & footer
    routeScrollAlt: 'Dosya rotası parşömen haritası',
    routeButtonLabel: 'DOSYA ROTASI ↗',
    routeSubFormat: '{scope} ({done}/{total})',
    missionEyebrow: 'GÖREV',
    missionTitle: 'İddia ≠ kanıt',
    missionDesc: 'Çalışanın iddiasını Toplantı Kaydı, Sorun Takip Listesi ve Test Kanıtı kartlarıyla karşılaştır. Gereksiz tarama kredi ve puan kaybettirir.',
    progressEyebrow: 'GÜN İLERLEMESİ',
    progressTodayLabel: 'Bugünkü dosya',
    sourceNote: 'TMMi Framework v2.0 (Seviye 3: K4, K5) ve TAMAR (K6) eğitim materyali. Kurulum gerektirmez.',
    footerLeft: 'TEST OFFICE · K4 / K5 / K6',
    footerRight: 'MERU STACK · OFFICE DESK KIT · HUMBLEPIXEL',

    // Geri bildirim modalı
    feedbackNoteLabel: 'Senin notun',
    feedbackNoNote: 'Bu dosya için not alınmadı.',
    feedbackBasisLabel: 'TMMi / TAMAR dayanağı',
    feedbackReviewAgain: 'Dosyaya tekrar bak',
    feedbackNextDayEnd: 'Gün sonunu gör →',
    feedbackNextCase: 'Sıradaki çalışan →',
    feedbackKickerRight: 'DOĞRU KARAR',
    feedbackKickerWrong: 'BU DOSYAYI YENİDEN DÜŞÜN',
    feedbackTitleRight: '{verdict} kararı yerinde ({station}).',
    feedbackTitleNeedsScan: 'Eksik kanıt var! Önce Tarayıcı ile ek kanıt almalısın.',
    feedbackTitleWrong: 'Sen {yours} dedin. Uzman kararı: {expected}.',

    // Gün sonu modalı
    dayEndTimeOutEyebrow: '{date} · MESAİ SÜRESİ DOLDU',
    dayEndDoneEyebrow: '{date} · GÜN {day} TAMAMLANDI',
    dayEndFinalTitle: '3 Günlük TMMi & TAMAR Veznesi Tamamlandı!',
    dayEndFinalText: '{summary} Tüm K4, K5 ve K6 dosyalarını tamamladın. Toplam skorun: {score} Puan.',
    dayEndReplayBtn: 'Simülasyonu Yeniden Oyna',
    dayEndTimeOutTitle: 'Gün {day} mesaisi sona erdi.',
    dayEndCompletedTitle: 'Gün {day} başarıyla tamamlandı.',
    dayEndNextDayText: '{summary} Sıradaki günde mesai süresi ({time}) ve tarama kredisi ({credits}) yenilenecek.',
    dayEndNextDayBtn: 'Gün {nextDay}’e Geç',
    statTodayDoneLabel: 'BUGÜN TAMAMLANAN',
    statTodayDoneVal: '{done} / {total} Dosya',
    statDayDeltaLabel: 'GÜN PUAN DEĞİŞİMİ',
    statTotalScoreLabel: 'TOPLAM PUAN',

    // Arşiv & İade Tepsisi modalı
    trayCloseBtn: 'Kapat ×',
    trayArchiveEyebrow: 'ONAYLANAN DOSYALAR',
    trayReturnEyebrow: 'DÜZELTME / İADE DOSYALARI',
    trayArchiveTitle: 'Arşiv ({count})',
    trayReturnTitle: 'İade Tepsisi ({count})',
    trayEmpty: 'Henüz bu istasyonda dosya bulunmuyor.',
    trayRecordHead: 'Gün {day} · {title}',
    trayRecordVerdict: '{unit} · Karar: {verdict} ({match})',
    trayMetaEmployee: 'Çalışan: {person} · Birim: {unit}',
    trayMetaDecision: 'Karar: {verdict} ({match}) · Tarih: {date}',
    trayNoteHeading: 'İnceleme Notu',
    trayMatchYes: 'Uzmanla Uyumlu',
    trayMatchNo: 'Farklı Karar',

    // Kural defteri modalı
    rulesEyebrow: 'VEZNE KURAL DEFTERİ',
    rulesTitle: 'Karar & Kaynak Rehberi',
    rulesItem1Html: "<b>Uygun (+10 / -15)</b> — Mevcut kartlar iddiayı eksiksiz destekliyorsa Arşiv'e yolla.",
    rulesItem2Html: "<b>Ek Kanıt Tara (+5 / -3)</b> — Kritik bilgi eksikse 1 kredi + 12 süre ile ek kart getir; yeni kartı ilk kez açmak 3 süre harcar.",
    rulesItem3Html: "<b>İade Et (+10 / -10)</b> — Kayıtlar iddiayla çelişiyor veya açık sorun gösteriyorsa İade Tepsisi'ne gönder.",
    rulesItem4Html: '<b>3 Kart Türü</b> — Toplantı Kaydı, Sorun Takip Listesi ve Test Kanıtı ve Sonuç Kaydı.',
    rulesItem5Html: '<b>Kaynak Dengesi</b> — Her gün 100 mesai süresi ve 2 tarama kredisi yenilenir. İlk kart okuma 3 (tekrar okuma 0), koordinatör ipucu 6, karar 8 süre harcar.',
    rulesSmall: 'Bu damgalar oyunun öğrenme kararlarıdır; resmi TAMAR derecelendirme ölçeği değildir.',
    rulesCloseBtn: 'Masaya dön',

    // Dosya Rotası modalı
    routeCloseAria: 'Rotayı kapat',
    routeEyebrow: '3 GÜNLÜK DOSYA ROTASI',
    routeTitle: 'K4 · K5 · K6 Süreç Haritası',
    routeNodeDay: 'GÜN 0{day}',
    routeDetailTitle: 'Gün 0{day} ({date}) — {hint}',
    statusArchived: 'Arşivlendi',
    statusReturned: 'İade Edildi',
    statusScanning: 'Tarandı · İnceleniyor',
    statusActive: 'Aktif Dosya',
    statusPending: 'Bekliyor'
  },

  en: {
    pageTitle: 'Test Office — TMMi Process Inspection',
    langLabel: 'Language',
    langTr: 'Türkçe',
    langEn: 'English',

    // Start screen
    startAria: 'Start screen',
    startTitle: 'TEST OFFICE',
    startSub: 'TMMi v2.0 (K4 · K5) & TAMAR (K6) Interactive Learning Simulation',
    startDescHtml:
      'You are at the software testing process inspection desk. Over three workdays, compare employee claims against ' +
      '<strong>Review Meeting Records</strong>, <strong>Issue Tracking Lists</strong>, and <strong>Test Evidence &amp; Results</strong> ' +
      'cards, spend scan credits wisely when key evidence is missing, and make evidence-based decisions.',
    mech1Title: '3 Card Types',
    mech1Desc: 'Cross-check 2 or 3 cards and spot missing or conflicting evidence.',
    mech2Title: 'Resource Balance',
    mech2Desc: 'Manage 100 work time units and 2 scan credits each day.',
    mech3Title: 'Scan Evidence · Archive · Return',
    mech3Desc: 'Scan missing evidence; send valid cases to Archive and flawed cases to Return Tray.',
    mech4Title: 'Evidence Scoring',
    mech4Desc: 'Accurate verdicts and justified scans gain points; unnecessary scans lose points.',
    startMetaHtml: 'Resource consumption starts only after clicking <b>Start Game</b>.',
    startMetaContinueHtml: 'You can continue your active session or start a fresh game.',
    startBeginBtn: 'Start Game',
    startNewBtn: 'Start New Game',
    startContinueBtn: 'Continue',
    startPilotBtn: 'Pilot with pre/post-test',

    // Topbar & HUD
    brandTitle: 'TEST OFFICE',
    brandSub: 'TMMi v2.0 & TAMAR Inspection Desk',
    hudAria: 'Resources, time, and score indicators',
    dayCycleAlt: 'Time of day',
    hudDayFormat: 'DAY {day} / {total}',
    hudClockFormat: '{date} · {time}',
    hudTimeLabel: 'Work Time',
    hudScanTitle: 'Additional evidence scan credits',
    hudScanLabel: 'Scan Credits',
    hudScoreLabel: 'Total Score',
    pointsUnit: 'Pts',
    scoreToastSuffix: '{sign}{delta} Pts',
    scoreToastWithDetail: '{sign}{delta} Pts · {detail}',
    menuButtonText: 'Menu',
    menuButtonAria: 'Open in-game menu',

    // In-game menu & confirmation
    pauseTitle: 'In-Game Menu',
    pauseSubtitle: 'Work timer is paused while this menu is open.',
    pauseResumeBtn: 'Resume Game',
    pauseLangLabel: 'Language Selection',
    pauseReturnBtn: 'Return to Main Menu',
    confirmTitle: 'Return to main menu?',
    confirmDesc: 'Your current session progress may be lost if you start a new game. Are you sure you want to return to the main menu?',
    confirmYesBtn: 'Confirm Return',
    confirmCancelBtn: 'Cancel',

    // Window panel
    windowAria: 'Inspection booth window',
    incomingPerson: 'VISITOR',
    queueLabel: 'CASE {idx} / {total}',
    counterBadgeHtml: 'BOOTH <b>04</b>',
    personCanvasAria: 'Incoming employee sprite',

    // Desk & cards
    deskAria: 'Inspection desk',
    deskEyebrowHtml: 'DESK / CASE FILE <span id="fileNo">{no}</span>',
    rulesBtnText: 'Rulebook',
    claimLabel: 'EMPLOYEE CLAIM',
    cardsHeading: 'Submitted case cards',
    cardCountHintInitial: 'Open cards to inspect',
    cardCountHintDynamic: '{count} cards · Open each to inspect',
    emptyViewerText: 'Select a card to begin inspection.',
    newEvidenceBadge: 'NEW EVIDENCE',

    // Desk tools
    phoneButtonTitle: 'Ask Coordinator for a hint (-{cost} time)',
    phoneLabel: 'Call Coordinator',
    phoneAlt: 'Desk telephone',
    phoneCostHint: '-{cost} time · Hint',
    phoneCostOpened: 'Free (opened)',
    claraAria: 'Coordinator Clara',
    noteButtonTitle: 'Write an inspection note for this case',
    noteLabel: 'Review Note',
    noteSub: 'Record your rationale',
    noteAlt: 'Sticky notes',
    noteDrawerLabel: 'Your claim / evidence note (optional — shown in feedback)',
    notePlaceholder: 'E.g., Meeting was held, but actual task performance evidence is missing...',

    // Decision & stamps
    decisionTitle: 'What is your verdict?',
    decisionDesc: 'Inspect all cards. Scan evidence if critical proof is missing, or apply a verdict stamp.',
    verdictApprove: 'APPROVE',
    verdictReturn: 'RETURN',
    approveSub: 'Send to Archive',
    scanTitle: 'SCAN EVIDENCE',
    scanCostSub: '1 Credit · -{cost} Time',
    scanDoneSub: 'Already scanned',
    scanNoCreditsSub: 'No credits left',
    scanNoTimeSub: 'Insufficient time',
    returnSub: 'Send to Return Tray',

    // Stations & dispatch
    stationsAria: 'Case processing stations',
    archiveTitle: 'Archive',
    archiveSubHtml: 'Approved: <b id="archiveCount">{count}</b>',
    returnTrayTitle: 'Return Tray',
    returnSubHtml: 'Returned: <b id="returnCount">{count}</b>',
    flyScanLabel: 'SCANNING',
    dispatchScanning: 'Scanning for additional evidence...',
    dispatchScanned: 'Scan complete: "{title}" arrived on your desk — open the card to inspect.',
    dispatchArchived: 'Case filed into Archive.',
    dispatchReturned: 'Case placed in Return Tray for corrective action.',
    dispatchWrong: 'Incorrect decision — you may review the case again or proceed.',

    // Scoring reason tags
    reasonJustifiedScan: 'Justified Scan',
    reasonUnnecessaryScan: 'Unnecessary Scan',
    reasonMissingScanApprove: 'Approved Missing Evidence',
    reasonReturnBeforeScan: 'Returned Before Scan',
    reasonCorrectApprove: 'Correct Approval',
    reasonCorrectReturn: 'Correct Return',
    reasonIncorrectApprove: 'Incorrect Approval',
    reasonIncorrectReturn: 'Incorrect Return',

    // Sidebar & footer
    routeScrollAlt: 'File route parchment map',
    routeButtonLabel: 'FILE ROUTE ↗',
    routeSubFormat: '{scope} ({done}/{total})',
    missionEyebrow: 'MISSION',
    missionTitle: 'Claim ≠ evidence',
    missionDesc: 'Compare employee claims against Review Meeting Records, Issue Tracking Lists, and Test Evidence. Unnecessary scans cost credits and points.',
    progressEyebrow: 'DAY PROGRESS',
    progressTodayLabel: "Today's cases",
    sourceNote: 'TMMi Framework v2.0 (Level 3: K4, K5) & TAMAR (K6) learning material. Runs directly in browser.',
    footerLeft: 'TEST OFFICE · K4 / K5 / K6',
    footerRight: 'MERU STACK · OFFICE DESK KIT · HUMBLEPIXEL',

    // Feedback modal
    feedbackNoteLabel: 'Your note',
    feedbackNoNote: 'No note recorded for this case.',
    feedbackBasisLabel: 'TMMi / TAMAR reference',
    feedbackReviewAgain: 'Review case again',
    feedbackNextDayEnd: 'View day summary →',
    feedbackNextCase: 'Next visitor →',
    feedbackKickerRight: 'CORRECT DECISION',
    feedbackKickerWrong: 'RETHINK THIS CASE',
    feedbackTitleRight: '{verdict} verdict is justified ({station}).',
    feedbackTitleNeedsScan: 'Critical evidence is missing! Request additional evidence via Scanner first.',
    feedbackTitleWrong: 'You chose {yours}. Expert verdict: {expected}.',

    // Day-end modal
    dayEndTimeOutEyebrow: '{date} · WORKDAY ENDED',
    dayEndDoneEyebrow: '{date} · DAY {day} COMPLETED',
    dayEndFinalTitle: '3-Day TMMi & TAMAR Simulation Completed!',
    dayEndFinalText: '{summary} You completed all K4, K5, and K6 cases. Final score: {score} Pts.',
    dayEndReplayBtn: 'Replay Simulation',
    dayEndTimeOutTitle: 'Day {day} work time has expired.',
    dayEndCompletedTitle: 'Day {day} completed successfully.',
    dayEndNextDayText: '{summary} Work time ({time}) and scan credits ({credits}) will refresh for the next day.',
    dayEndNextDayBtn: 'Proceed to Day {nextDay}',
    statTodayDoneLabel: 'COMPLETED TODAY',
    statTodayDoneVal: '{done} / {total} Cases',
    statDayDeltaLabel: 'DAY SCORE CHANGE',
    statTotalScoreLabel: 'TOTAL SCORE',

    // Archive & Return Tray modal
    trayCloseBtn: 'Close ×',
    trayArchiveEyebrow: 'APPROVED CASES',
    trayReturnEyebrow: 'RETURNED / CORRECTIVE CASES',
    trayArchiveTitle: 'Archive ({count})',
    trayReturnTitle: 'Return Tray ({count})',
    trayEmpty: 'No cases in this station yet.',
    trayRecordHead: 'Day {day} · {title}',
    trayRecordVerdict: '{unit} · Verdict: {verdict} ({match})',
    trayMetaEmployee: 'Employee: {person} · Unit: {unit}',
    trayMetaDecision: 'Decision: {verdict} ({match}) · Date: {date}',
    trayNoteHeading: 'Review Note',
    trayMatchYes: 'Aligned with Expert',
    trayMatchNo: 'Differs from Expert',

    // Rulebook modal
    rulesEyebrow: 'BOOTH RULEBOOK',
    rulesTitle: 'Decision & Resource Guide',
    rulesItem1Html: '<b>Approve (+10 / -15)</b> — Send to Archive when cards fully substantiate the claim.',
    rulesItem2Html: '<b>Scan Evidence (+5 / -3)</b> — Spend 1 credit + 12 time when key proof is missing; opening the retrieved card costs 3 time.',
    rulesItem3Html: '<b>Return (+10 / -10)</b> — Send to Return Tray when records contradict the claim or show unresolved flaws.',
    rulesItem4Html: '<b>3 Card Types</b> — Review Meeting Record, Issue Tracking List, and Test Evidence &amp; Results.',
    rulesItem5Html: '<b>Resource Balance</b> — 100 work time and 2 scan credits refresh daily. First card read costs 3 (rereads 0), hints cost 6, and verdicts cost 8 time.',
    rulesSmall: 'These stamps are simulation decisions, not the official TAMAR rating scale.',
    rulesCloseBtn: 'Back to desk',

    // File Route modal
    routeCloseAria: 'Close file route',
    routeEyebrow: '3-DAY FILE ROUTE',
    routeTitle: 'K4 · K5 · K6 Process Map',
    routeNodeDay: 'DAY 0{day}',
    routeDetailTitle: 'Day 0{day} ({date}) — {hint}',
    statusArchived: 'Archived',
    statusReturned: 'Returned',
    statusScanning: 'Scanned · Reviewing',
    statusActive: 'Active Case',
    statusPending: 'Pending'
  }
};

const CARD_TYPES_I18N = {
  tr: {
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
  },
  en: {
    meeting: {
      label: 'REVIEW MEETING RECORD',
      shortLabel: 'Meeting Record',
      icon: 'assets/office/clipboard.png',
      className: 'card-meeting'
    },
    tracking: {
      label: 'ISSUE TRACKING LIST',
      shortLabel: 'Issue Tracking',
      icon: 'assets/office/sticky_notes.png',
      className: 'card-tracking'
    },
    evidence: {
      label: 'TEST EVIDENCE & RESULTS',
      shortLabel: 'Test Evidence',
      icon: 'assets/office/ring_binder.png',
      className: 'card-evidence'
    }
  }
};

/**
 * Scenario Content Standard (K4 / K5 / K6 · TMMi v2.0 & TAMAR)
 * -------------------------------------------------------------
 * Every scenario added under DAYS_I18N.tr and DAYS_I18N.en must use the exact
 * same stable `id` and follow this structure:
 *   - id:           Stable unique ID across languages (e.g., 'd2-c4').
 *   - person:       Visitor key matching CROP and assets/characters/<Name>/.
 *   - role:         Employee role / title in uppercase.
 *   - unitBadge:    Explicit K4/K5/K6 topic badge (e.g., 'K5 · 3.5 PEER REVIEWS').
 *   - title:        Short case file heading.
 *   - claim:        Evaluable claim made by the employee.
 *   - dialogue:     Brief spoken line shown in the booth speech panel.
 *   - hint:         Coordinator Clara hint guiding reasoning without giving away the verdict.
 *   - documents:    2 or 3 initial cards ({ type: 'meeting'|'tracking'|'evidence', title, kind, body, foot }).
 *   - needsScan:    Boolean; true ONLY when a critical decision factor is absent from initial cards.
 *   - scanDocument: Single card returned by the Scanner when invoked.
 *   - finalCorrect: 'approve' | 'return' — aligned with objective evidence and reference standard.
 *   - explanation:  Educational rationale linking claim vs. evidence to the verdict.
 *   - basis:        Verifiable source reference (TMMi v2.0 Goal/Practice/page using G/P labels,
 *                   NEVER legacy R1.3 SG/SP labels; distinguish TAMAR R1.3 assessment rules from
 *                   TMMi v2.0 process areas and course lecture material; never invent page numbers).
 *
 * Parity rule: Keep TR and EN scenario facts, verdicts, and references synchronized.
 */
const DAYS_I18N = {
  // Türkçe senaryo metinleri birebir orijinal haliyle korunmuştur
  tr: [
    {
      dayNum: 1,
      dateLabel: '25 KASIM',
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
              body: 'Test grubunun doğrudan Kalite Direktörlüğü’ne bağlı bağımsız raporlama hattı onaylandı. Test Mimarı, Test Uzmanı ve Otomasyon Mühendisi rolleri tanımlandı.',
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
          basis: 'TMMi v2.0, 3.1 Test Organization, G1/P1.1–P1.3 (s. 74–75), G2/P2.1–P2.3 (s. 74–77), G3/P3.1–P3.2 (s. 74, 77): test organizasyonu, uzman rollerinin atanması ve kariyer yolları.'
        },
        {
          id: 'd1-c4',
          person: 'Theo',
          role: 'KIDEMLİ TEST ANALİSTİ',
          unitBadge: 'K5 · 3.5 AKRAN İNCELEMESİ',
          title: 'İade akışı test senaryosu incelemesi',
          claim: '“API iade akışı test senaryolarının akran incelemesini hazırlık ve kontrol listesiyle tamamladık; tüm bulgular doğrulanarak kapatıldı.”',
          dialogue: '“İnceleme tutanağı, bulgu takip tablosu ve çıkış doğrulama kaydını getirdim.”',
          hint: 'Koordinatör Clara: “Ön hazırlık yapılmış mı, kontrol listesi kullanılmış mı ve bulunan maddeler revizyonla doğrulanmış mı? Üç kart tutarlıysa taramaya gerek yok.”',
          documents: [
            {
              type: 'meeting',
              title: 'Test senaryosu akran inceleme tutanağı',
              kind: 'TOPLANTI TUTANAĞI · 19 KASIM',
              body: 'Moderatör, yazar ve 2 inceleyici API sınır değerleri ve hata kodları kontrol listesiyle 90 dk bireysel ön hazırlık yaptı. 4 eksik negatif/idempotency test senaryosu tespit edilip kaydedildi.',
              foot: 'Katılımcılar: Moderatör · Yazar · 2 Test İnceleyici'
            },
            {
              type: 'tracking',
              title: 'İnceleme bulgu ve doğrulama listesi',
              kind: 'TAKİP LİSTESİ · 22 KASIM',
              body: 'Bulgu #1–#4 (çift iade tokenı, zaman aşımı geri alımı, 0.01 sınır tutarı, kısmi iade kilidi) rev-48 test setine eklendi ve moderatör tarafından doğrulanarak kapatıldı.',
              foot: 'Açık bulgu: 0 · Doğrulanmamış: 0'
            },
            {
              type: 'evidence',
              title: 'İnceleme çıkış kriteri & kapsama kaydı',
              kind: 'TEST KANITI · 23 KASIM',
              body: 'Çıkış kontrol listesi onaylandı: hazırlık eforu ve bulgu yoğunluğu metrikleri kaydedildi; yüksek riskli iade kurallarının %100’ü rev-48’deki doğrulanmış test senaryolarına bağlandı.',
              foot: 'Doğrulama: Test Deposu · rev-48'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'evidence',
            title: 'Test deposu rev-48 fark özeti',
            kind: 'TARAMA KANITI · TEST KANITI',
            body: 'Depo fark kaydı, mevcut kartlarda zaten listelenip doğrulanan aynı 4 negatif test senaryosunu tekrarlıyor; ek bir sorun bulunmuyor.',
            foot: 'Not: Mevcut üç kart karar için tam kanıt sağlıyordu'
          },
          finalCorrect: 'approve',
          explanation: 'Ön hazırlık, kontrol listesi kullanımı, bulguların kaydı ve düzeltmelerin rev-48 üzerinde doğrulanarak kapatılması üç kartta tutarlı biçimde kanıtlanıyor. Gereksiz tarama yapmadan onaylanmalıdır.',
          basis: 'TMMi v2.0, 3.5 Peer Reviews, G1/P1.1 (s. 103–104): inceleme hazırlığı ve kriterleri; G2/P2.1–P2.3 (s. 104–106): incelemenin yürütülmesi, verilerin kaydı ve bulguların doğrulanarak kapatılması.'
        }
      ]
    },
    {
      dayNum: 2,
      dateLabel: '26 KASIM',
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
          basis: 'TMMi v2.0, 3.3 Test Process and Integration, G2/P2.1–P2.2 (s. 88, 91): bütünleşik yaşam döngüsü modeli; G3/P3.1–P3.3 (s. 88, 91–93): standart test sürecinin yayılımı, izlenmesi ve uygulama uyumu.'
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
          basis: 'TMMi v2.0, 3.4 Non-functional Testing, G2/P2.2–P2.3 (s. 97–98): test yaklaşımı ve çıkış kriterleri; G5/P5.1 (s. 101): koşumda gerçekleşen sonuçların beklenen sonuçlarla karşılaştırılması.'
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
          basis: 'TMMi v2.0, 3.5 Peer Reviews, G1/P1.1 (s. 103–104): inceleme prosedürü ve hazırlık; G2/P2.1–P2.3 (s. 104–106): incelemenin yürütülmesi ve sorunların ele alınması. Güvenlik test kapsamı ayrıca 3.4, G2/P2.2 (s. 97–98) ile ilişkilidir.'
        },
        {
          id: 'd2-c4',
          person: 'Rosa',
          role: 'SÜRÜM KALİTE LİDERİ',
          unitBadge: 'K5 · 3.4 İŞLEVSEL OLMAYAN TEST',
          title: 'Yük devretme ve kurtarma dosyası',
          claim: '“Veritabanı kümemiz yük devretme (failover) ve felaket kurtarma hedeflerini sağladı; kesintisiz canlı geçişe hazır.”',
          dialogue: '“Güvenilirlik çıkış kriterlerini ve hazırlık takip listesini getirdim. Onayınızı rica ediyorum.”',
          hint: 'Koordinatör Clara: “Hedef RTO ve sıfır veri kaybı kriteri yazılmış, tatbikat yapıldı deniyor ama gerçek koşum ölçüm raporu dosyada yok. Tarayıcıdan koşum kanıtını çek!”',
          documents: [
            {
              type: 'meeting',
              title: 'Güvenilirlik & kurtarma kriterleri tutanağı',
              kind: 'TOPLANTI TUTANAĞI · 14 KASIM',
              body: 'Ödeme veritabanı kümesi için ölçülebilir işlevsel olmayan çıkış kriterleri belirlendi: yük devretme kurtarma süresi RTO <= 30 sn, onaylı işlem kaybı RPO = 0 ve otomatik alarm < 10 sn.',
              foot: 'Katılımcılar: Altyapı Lideri · Sürüm Kalite Lideri'
            },
            {
              type: 'tracking',
              title: 'Yük devretme hazırlık takip listesi',
              kind: 'TAKİP LİSTESİ · 24 KASIM',
              body: 'Madde 1: Yedek replika test ortamında kuruldu (Kapalı). Madde 2: Ana düğüm kesme tatbikatı 24 Kasım’da çalıştırıldı (Ham süre ve işlem bütünlüğü raporu laboratuvar arşivinde, dosyaya eklenmedi).',
              foot: 'Not: Gerçek kurtarma ölçüm raporu bekleniyor'
            }
          ],
          needsScan: true,
          scanDocument: {
            type: 'evidence',
            title: '24 Kasım yük devretme koşum raporu',
            kind: 'TARAMA KANITI · TEST KANITI',
            body: 'Ana düğüm kesintisi eski kilit zaman aşımını tetikledi: gerçek kurtarma süresi 142 sn sürdü (hedef <= 30 sn) ve replika terfisinden önce 3 onaylı ödeme kaydı kayboldu (RPO = 0 ihlali).',
            foot: 'Araç: Kurtarma Test Logu #NF-219'
          },
          finalCorrect: 'return',
          explanation: 'İlk iki kart yalnızca çıkış kriterlerini ve testin çalıştırıldığını gösteriyor; Tarayıcı ile koşum kanıtı getirildiğinde kurtarma süresinin 142 sn sürdüğü (hedef <= 30 sn) ve 3 işlemin kaybolduğu ortaya çıkıyor. Eksik kanıt taranmalı ve dosya iade edilmelidir.',
          basis: 'TMMi v2.0, 3.4 Non-functional Testing, G2/P2.2–P2.3 (s. 97–98): işlevsel olmayan test yaklaşımı ve çıkış kriterleri; G5/P5.1 (s. 101): koşumda gerçekleşen sonuçların beklenen sonuçlarla karşılaştırılması.'
        }
      ]
    },
    {
      dayNum: 3,
      dateLabel: '27 KASIM',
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
          basis: 'TAMAR R1.3, 2.2.3.5.1 (s. 8), 3.3.1 (s. 13): formal değerlendirmede çalışan görüşmeleri ve belgeler zorunludur; kaynaklar birbirini desteklemeli ve örneklem yeterli olmalıdır.'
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
              body: '3.1 Test Organization: Fully Achieved (F). 3.2 Test Training: Largely Achieved (L). 3.4 Non-functional: Largely Achieved (L). 3.5 Peer Reviews: Fully Achieved (F). 3.3 Test Process and Integration Hedef 2: PARTIALLY ACHIEVED (P).',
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
          basis: 'TAMAR R1.3, 3.4.2.3–3.4.2.4 (s. 14), 3.4.3.4–3.4.3.5 (s. 15), Ek 2 (s. 28–29): bir P hedef, alan ve seviye derecesini aşağı çeker; Seviye 3 için kapsamdaki alanlar en az L olmalı ve alt seviyeler de sağlanmalıdır.'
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
          basis: 'TAMAR R1.3, 3.5.2.3–3.5.2.7 (s. 16): rapor kapsamı, nesnel kanıtı, dereceyi veya bulguları içerir. İyileştirme planında öncelik, kaynak ve ölçülebilir pilot ölçütü için ayrıca SENG 440 From Test Process Assessment to Continuous Improvement, s. 19–21, 24 kullanılır; bu koşullar TAMAR zorunluluğu değildir.'
        },
        {
          id: 'd3-c4',
          person: 'Otto',
          role: 'KALİTE GÜVENCE MÜDÜRÜ',
          unitBadge: 'K6 · TAMAR SEVİYE ÖNKOŞULU',
          title: 'Seviye 3 önkoşul doğrulama dosyası',
          claim: '“Seviye 3’teki beş süreç alanının tamamı L ve F derecesine ulaştı; kurumumuz artık resmi TMMi Seviye 3 sertifikasını alabilir.”',
          dialogue: '“Takip özeti, Seviye 2–3 tam derece tablosu ve baş değerlendirici notunu sunuyorum.”',
          hint: 'Koordinatör Clara: “TAMAR’a göre Seviye 3 alabilmek için yalnızca Seviye 3 alanlarının L/F olması yeter mi, yoksa Seviye 2 süreç alanlarının tamamının da sağlanmış olması şart mı?”',
          documents: [
            {
              type: 'meeting',
              title: 'Takip değerlendirmesi yönetim özeti',
              kind: 'TOPLANTI TUTANAĞI · 25 KASIM',
              body: '3.3 iyileştirmesinin ardından beş Seviye 3 süreç alanının tamamı (3.1–3.5) L veya F derecesine yükseldi. Yönetim, resmi TMMi Seviye 3 kararının ilanını talep ediyor.',
              foot: 'Talep: Seviye 3 Nihai Onayı'
            },
            {
              type: 'tracking',
              title: 'TAMAR Seviye 2 ve Seviye 3 derece tablosu',
              kind: 'TAKİP LİSTESİ · 25 KASIM',
              body: 'Seviye 3 (3.1–3.5): tüm hedefler L veya F. Seviye 2 (2.1–2.4, 2.6): L veya F; ancak 2.5 Test Environment Hedef 2: PARTIALLY ACHIEVED (P) — 2 örneklem projede ortam hazırlık doğrulaması eksik.',
              foot: 'Kritik bulgu: Seviye 2 (2.5) alanında Partially Achieved (P) hedef mevcut'
            },
            {
              type: 'evidence',
              title: 'Baş değerlendirici seviye eşiği denetim notu',
              kind: 'TEST KANITI · 26 KASIM',
              body: 'TAMAR kuralına göre TMMi olgunluk seviyeleri birikimlidir: kapsamdaki herhangi bir Seviye 2 hedefi N veya P iken Seviye 3 olgunluk kararı verilemez.',
              foot: 'Denetçi: Baş Değerlendirici Notu'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'evidence',
            title: 'TAMAR Ek 2 birikimli seviye kuralı özeti',
            kind: 'TARAMA KANITI · TEST KANITI',
            body: 'Ek 2 derece birleştirme kuralı, Seviye 3 verilebilmesi için alt olgunluk seviyesinin (Seviye 2) tamamen L/F olarak sağlanmasını şart koşar; bu durum zaten tablodan açıktı.',
            foot: 'Not: Mevcut üç kart iade kararı için zaten yeterliydi'
          },
          finalCorrect: 'return',
          explanation: 'TMMi ve TAMAR’da olgunluk seviyeleri birikimlidir: Seviye 3 verilebilmesi için yalnızca Seviye 3 alanlarının değil, alt seviyedeki (Seviye 2) tüm süreç alanlarının da en az L veya F olması gerekir. 2.5 Test Environment alanında P derecesi varken Seviye 3 onaylanamaz; dosya iade edilmelidir.',
          basis: 'TAMAR R1.3, 3.4.2.3–3.4.2.4 (s. 14), 3.4.3.4–3.4.3.5 (s. 15), Ek 2 (s. 28–29): Seviye 3 kararı için kapsamdaki Seviye 3 alanlarının yanı sıra alt olgunluk seviyesindeki (Seviye 2) tüm süreç alanlarının da en az L veya F olması zorunludur.'
        }
      ]
    }
  ],

  en: [
    {
      dayNum: 1,
      dateLabel: '25 NOVEMBER',
      shortScope: 'Day 1 · K4 / K5',
      scopeHint: 'Day 1 focus: Test Training Program (K4), Peer Reviews (K5), and Test Organization (K4).',
      summary: 'On Day 1, K4 Test Training Program, K5 Peer Reviews, and K4 Test Organization files were inspected.',
      cases: [
        {
          id: 'd1-c1',
          person: 'Maya',
          role: 'TRAINING LEAD',
          unitBadge: 'K4 · 3.2 TEST TRAINING PROGRAM',
          title: 'Training program dossier',
          claim: '“Our new test design training succeeded; the team can apply the technique across all projects.”',
          dialogue: '“I brought the attendance roster and training closure notes. Can you approve this file?”',
          hint: 'Coordinator Clara: “Do attendance and a theoretical quiz alone prove effectiveness on the job? Consider scanning for real sprint defect/test task outputs.”',
          documents: [
            {
              type: 'meeting',
              title: 'Training attendance & session record',
              kind: 'HR & TRAINING · 12 NOV',
              body: '12 of 12 test engineers completed the 3-hour test design and defect reporting course. The post-training theoretical quiz average was recorded at 78/100.',
              foot: 'Signed: Training Coordinator'
            },
            {
              type: 'tracking',
              title: 'Training action tracking list',
              kind: 'TRACKING LIST · 15 NOV',
              body: 'Item 1: Slide deck shared (Closed). Item 2: Review post-training first sprint outputs in practice (Pending — no deliverable log attached).',
              foot: 'Status: On-the-job effectiveness check missing from file'
            }
          ],
          needsScan: true,
          scanDocument: {
            type: 'evidence',
            title: 'Sprint 14 defect report & design observation',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: '7 of 12 defects logged after training lack reproduction steps; boundary value analysis is still missing in test cases. The team cannot apply the new technique without coaching.',
            foot: 'Source: QA Monitoring Repository · Sprint 14'
          },
          finalCorrect: 'return',
          explanation: 'The first two cards only show that training was delivered. Pulling Test Evidence via Scanner reveals the technique is not yet applied effectively in practice. Scan the missing evidence and return the file.',
          basis: 'TMMi v2.0, 3.2 Test Training Program, G2 / P2.2–P2.3, p. 86: training records are maintained and the effectiveness of training on the job is assessed.'
        },
        {
          id: 'd1-c2',
          person: 'Victor',
          role: 'REVIEW COORDINATOR',
          unitBadge: 'K5 · 3.5 PEER REVIEWS',
          title: 'Requirements peer review',
          claim: '“We closed the payment flow requirements review; all identified defects have been resolved.”',
          dialogue: '“The review meeting took place and three issues were logged. I request closure approval.”',
          hint: 'Coordinator Clara: “The submitted cards already show open and unverified items. Do you really need a scan when the existing evidence already contradicts the claim?”',
          documents: [
            {
              type: 'meeting',
              title: 'Peer review meeting record',
              kind: 'MEETING MINUTES · 18 NOV',
              body: 'Payment flow requirements were reviewed by tester, analyst, and product owner. Three ambiguous acceptance criteria were logged into the issue list.',
              foot: 'Attendees: Tester · Business Analyst · Product Owner'
            },
            {
              type: 'tracking',
              title: 'Review issue tracking list',
              kind: 'TRACKING LIST · 21 NOV',
              body: 'Issue #1: Resolved and verified. Issue #2: OPEN — awaiting product owner clarification. Issue #3: Marked "Resolved" but has no verification proof or revision ID.',
              foot: 'Summary: 1 open · 1 unverified finding'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'evidence',
            title: 'Repository revision comparison',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'The latest requirements baseline still shows unchanged paragraphs for Issues #2 and #3. The first two cards already proved this contradiction.',
            foot: 'Note: Existing records were already sufficient'
          },
          finalCorrect: 'return',
          explanation: 'Even though the review occurred, the Issue Tracking List directly contradicts the claim that all defects were resolved (1 open, 1 unverified). Return the dossier without wasting a scan.',
          basis: 'TMMi v2.0, 3.5 Peer Reviews, G2 / P2.1–P2.3, pp. 105–106: peer review results are recorded and corrective actions are tracked and verified to closure.'
        },
        {
          id: 'd1-c3',
          person: 'Rosa',
          role: 'TEST MANAGEMENT LEAD',
          unitBadge: 'K4 · 3.1 TEST ORGANIZATION',
          title: 'Test organization file',
          claim: '“Our test group has an independent reporting line and defined roles applied across all units.”',
          dialogue: '“I brought all three records. Submitting our test organization structure for approval.”',
          hint: 'Coordinator Clara: “All three cards are on the desk. If delegation, role separation, and release sign-off logs align consistently, you can decide right away.”',
          documents: [
            {
              type: 'meeting',
              title: 'Organization & role alignment meeting',
              kind: 'GOVERNANCE RECORD · 10 NOV',
              body: 'The test group’s independent reporting line directly under Quality Directorate was approved. Test Architect, Test Analyst, and Automation Engineer roles are defined.',
              foot: 'Approved by: Engineering & Quality Directors'
            },
            {
              type: 'tracking',
              title: 'Role conflict & duty tracking list',
              kind: 'TRACKING LIST · 14 NOV',
              body: 'Legacy conflict #1 (developer self-approving own code changes): Closed and verified. Role responsibility matrix published across all team portals.',
              foot: 'Open organization findings: 0'
            },
            {
              type: 'evidence',
              title: 'Independent release sign-off evidence',
              kind: 'TEST EVIDENCE · 19 NOV',
              body: 'Across the last two major releases (v3.8 and v3.9), go-live sign-off was issued independently by the Test Lead. Career paths and appraisal criteria for testers are active.',
              foot: 'Verified: Release Audit Log v3.8–v3.9'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'evidence',
            title: 'Duplicate org chart copy',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'A second copy of the organization chart reflects the exact same independent reporting structure already evidenced on the desk.',
            foot: 'Note: Three submitted cards already provided full proof'
          },
          finalCorrect: 'approve',
          explanation: 'All three cards consistently establish an independent test organization, clear role definitions, and actual execution across recent releases. Approve directly without an extra scan.',
          basis: 'TMMi v2.0, 3.1 Test Organization, G1/P1.1–P1.3 (pp. 74–75), G2/P2.1–P2.3 (pp. 74–77), G3/P3.1–P3.2 (pp. 74, 77): test organization, specialist roles and career paths.'
        },
        {
          id: 'd1-c4',
          person: 'Theo',
          role: 'SENIOR TEST ANALYST',
          unitBadge: 'K5 · 3.5 PEER REVIEWS',
          title: 'Refund flow test case review',
          claim: '“We completed the API refund test case peer review with preparation and a checklist; all logged defects are verified closed.”',
          dialogue: '“I brought the review minutes, defect tracking log, and exit verification record.”',
          hint: 'Coordinator Clara: “Was advance preparation done with a checklist, and were all logged findings verified against a revision? If all three cards align, no scan is needed.”',
          documents: [
            {
              type: 'meeting',
              title: 'Test case peer review minutes',
              kind: 'MEETING MINUTES · 19 NOV',
              body: 'Moderator, author, and 2 reviewers spent 90 min in individual preparation using the API boundary & error-code checklist. 4 missing negative/idempotency test cases were logged.',
              foot: 'Attendees: Moderator · Author · 2 Test Reviewers'
            },
            {
              type: 'tracking',
              title: 'Review finding & verification list',
              kind: 'TRACKING LIST · 22 NOV',
              body: 'Findings #1–#4 (duplicate refund token, timeout rollback, 0.01 boundary amount, partial refund lock) were added in test suite rev-48 and verified closed by the moderator.',
              foot: 'Open findings: 0 · Unverified: 0'
            },
            {
              type: 'evidence',
              title: 'Review exit criteria & coverage record',
              kind: 'TEST EVIDENCE · 23 NOV',
              body: 'Exit checklist passed: preparation effort and defect density metrics recorded; 100% of high-risk refund rules trace to verified test cases in rev-48.',
              foot: 'Verified: Test Repository · rev-48'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'evidence',
            title: 'Test repository rev-48 diff summary',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'Repository diff repeats the same 4 verified negative test cases already documented in the submitted cards; no additional issues found.',
            foot: 'Note: Three submitted cards already provided full proof'
          },
          finalCorrect: 'approve',
          explanation: 'Advance preparation, checklist usage, defect logging, and verified closure in rev-48 are consistently substantiated across all three cards. Approve directly without scanning.',
          basis: 'TMMi v2.0, 3.5 Peer Reviews, G1/P1.1 (pp. 103–104): review preparation and criteria; G2/P2.1–P2.3 (pp. 104–106): conducting reviews, recording data, and verifying issue closure.'
        }
      ]
    },
    {
      dayNum: 2,
      dateLabel: '26 NOVEMBER',
      shortScope: 'Day 2 · K4 / K5',
      scopeHint: 'Day 2 focus: Test Process and Integration (K4), Non-functional Testing (K5), and Review Effectiveness (K5).',
      summary: 'On Day 2, K4 Test Process and Integration, K5 Non-functional Testing, and Peer Review effectiveness were evaluated.',
      cases: [
        {
          id: 'd2-c1',
          person: 'Jade',
          role: 'PROCESS ENGINEER',
          unitBadge: 'K4 · 3.3 TEST LIFECYCLE',
          title: 'SDLC test integration',
          claim: '“Our standard test lifecycle is fully integrated with development stages across every team.”',
          dialogue: '“All three cards are prepared. We believe integration is established organization-wide.”',
          hint: 'Coordinator Clara: “Do actual team sprint tracking records and defect leakage metrics corroborate the written SDLC policy?”',
          documents: [
            {
              type: 'meeting',
              title: 'SDLC process alignment meeting record',
              kind: 'MEETING MINUTES · 11 NOV',
              body: 'The corporate lifecycle policy mandates parallel test design during analysis and early static verification in every sprint.',
              foot: 'Scope: Mobile Banking · POS · Core Payments'
            },
            {
              type: 'tracking',
              title: 'Team integration tracking list',
              kind: 'TRACKING LIST · 16 NOV',
              body: 'Mobile Banking: Compliant. POS and Core Payments teams: OPEN — testing activities are still compressed into the final 2 days after coding ends.',
              foot: 'Status: Inconsistent lifecycle in 2 of 3 teams'
            },
            {
              type: 'evidence',
              title: 'Late-phase defect capture report',
              kind: 'TEST EVIDENCE · 18 NOV',
              body: 'In POS and Core Payments, 68% of design/architecture defects are detected only during late system testing because early test gates are skipped.',
              foot: 'Source: Quarterly Defect Leakage Analysis'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'tracking',
            title: 'Team sprint schedule summary',
            kind: 'SCAN EVIDENCE · ISSUE TRACKING',
            body: 'POS and Core Payments sprint schedules confirm that testing remains squeezed into the last 2 days, matching what the existing cards already showed.',
            foot: 'Note: Conflict was already explicit in 3 cards'
          },
          finalCorrect: 'return',
          explanation: 'Although the written SDLC policy requires early test integration across all teams, the tracking list and defect leakage evidence show 2 teams still compress testing at the end. Return the file.',
          basis: 'TMMi v2.0, 3.3 Test Process and Integration, G2/P2.1–P2.2 (pp. 88, 91): integrated lifecycle model; G3/P3.1–P3.3 (pp. 88, 91–93): deployment, monitoring and evaluation of process adherence.'
        },
        {
          id: 'd2-c2',
          person: 'Sam',
          role: 'PERFORMANCE TEST ENGINEER',
          unitBadge: 'K5 · 3.4 NON-FUNCTIONAL TESTING',
          title: 'Load & endurance dossier',
          claim: '“The payment gateway met all performance and endurance targets and is ready for production.”',
          dialogue: '“I brought the risk plan and bottleneck fix tracking note. Awaiting your approval.”',
          hint: 'Coordinator Clara: “Target SLAs are defined and the fix appears closed, but actual load test measurements are missing from the desk. Scan for test execution evidence!”',
          documents: [
            {
              type: 'meeting',
              title: 'Non-functional risk meeting record',
              kind: 'MEETING MINUTES · 13 NOV',
              body: 'Target SLAs defined for the payment gateway: p95 latency <= 250 ms at 500 RPS, error rate < 0.1%, and zero memory leaks over a 60-minute soak.',
              foot: 'Attendees: Performance Engineer · Architecture Lead'
            },
            {
              type: 'tracking',
              title: 'Bottleneck issue tracking list',
              kind: 'TRACKING LIST · 17 NOV',
              body: 'Issue #1 (DB connection pool saturation): Patched by developer and deployed to test environment. Post-fix verification run log not yet attached.',
              foot: 'Note: Updated load test run evidence pending'
            }
          ],
          needsScan: true,
          scanDocument: {
            type: 'evidence',
            title: '60-min 500 RPS load & soak report',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'Post-fix 60-minute 500 RPS run recorded p95 latency at 180 ms (target <= 250 ms), error rate 0.02% (target < 0.1%), and flat memory profile throughout 60 min.',
            foot: 'Tool: Load Test Execution Log #LT-402'
          },
          finalCorrect: 'approve',
          explanation: 'The initial cards covered only SLA goals and code patching; verifying SLA compliance required retrieving the actual load test run via Scanner. Since all metrics pass the SLA, approval is correct.',
          basis: 'TMMi v2.0, 3.4 Non-functional Testing, G2/P2.2–P2.3 (pp. 97–98): approach and exit criteria; G5/P5.1 (p. 101): compare actual execution results with expected results.'
        },
        {
          id: 'd2-c3',
          person: 'Otto',
          role: 'SECURITY & REVIEW LEAD',
          unitBadge: 'K5 · 3.5 & 3.4 SECURITY REVIEW',
          title: 'Security test specification',
          claim: '“We reviewed the 45-page security test specification; no further review is needed.”',
          dialogue: '“Leaving the review record and the subsequent security test output here.”',
          hint: 'Coordinator Clara: “45 pages cleared in 12 minutes with zero checklists or prep time. Check how many critical flaws the security test evidence caught later.”',
          documents: [
            {
              type: 'meeting',
              title: 'Specification review record',
              kind: 'MEETING MINUTES · 15 NOV',
              body: 'The 45-page API security test specification was signed off as "satisfactory" in a single 12-minute meeting with no prior preparation or review checklist.',
              foot: 'Prep time: 0 min · Checklist: None'
            },
            {
              type: 'evidence',
              title: 'Pre-release security test findings',
              kind: 'TEST EVIDENCE · 20 NOV',
              body: 'Dynamic pre-release security testing uncovered 4 critical vulnerabilities omitted from the spec: missing token refresh caps, rate-limiting, and authorization checks.',
              foot: 'Source: Security Test Lab #SEC-19'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'tracking',
            title: 'Review metrics tracking log',
            kind: 'SCAN EVIDENCE · ISSUE TRACKING',
            body: 'Confirmed zero reading-rate or defect-density metrics were captured; superficiality of the review was already proven by the two desk cards.',
            foot: 'Note: Existing cards were sufficient to return'
          },
          finalCorrect: 'return',
          explanation: 'Skimming 45 pages in 12 minutes without preparation or a checklist is not an effective peer review, and the test evidence proves 4 critical security gaps escaped. Return the dossier directly.',
          basis: 'TMMi v2.0, 3.5 Peer Reviews, G1/P1.1 (pp. 103–104): review procedures and preparation; G2/P2.1–P2.3 (pp. 104–106): conduct reviews and address issues. Security test coverage also relates to 3.4, G2/P2.2 (pp. 97–98).'
        },
        {
          id: 'd2-c4',
          person: 'Rosa',
          role: 'RELEASE QUALITY LEAD',
          unitBadge: 'K5 · 3.4 NON-FUNCTIONAL TESTING',
          title: 'Failover & recovery test file',
          claim: '“Our database cluster met all failover and recovery targets and is ready for seamless production switchover.”',
          dialogue: '“I brought the reliability exit criteria record and readiness tracking list. Requesting sign-off.”',
          hint: 'Coordinator Clara: “Target RTO and zero-data-loss criteria are defined and a drill is marked run, but the actual execution measurements are missing. Scan for the test execution log!”',
          documents: [
            {
              type: 'meeting',
              title: 'Reliability & recovery criteria minutes',
              kind: 'MEETING MINUTES · 14 NOV',
              body: 'Measurable non-functional exit criteria defined for the payment DB cluster: switchover recovery time RTO <= 30 s, zero committed transaction loss (RPO = 0), and automated alert < 10 s.',
              foot: 'Attendees: Infrastructure Lead · Release Quality Lead'
            },
            {
              type: 'tracking',
              title: 'Failover readiness tracking list',
              kind: 'TRACKING LIST · 24 NOV',
              body: 'Item 1: Standby replica configured in staging (Closed). Item 2: Primary node-drop failover drill run on 24 Nov (raw timing & transaction integrity report stored in lab archive, not attached).',
              foot: 'Note: Actual recovery measurement report pending'
            }
          ],
          needsScan: true,
          scanDocument: {
            type: 'evidence',
            title: '24 Nov failover execution report',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'Primary node drop triggered stale lock timeout: actual failover recovery took 142 s (target <= 30 s) and 3 committed payment confirmations were lost before replica promotion (RPO = 0 violated).',
            foot: 'Tool: Failover Execution Log #NF-219'
          },
          finalCorrect: 'return',
          explanation: 'The initial cards only state exit criteria and that a test ran; retrieving the execution log via Scanner reveals switchover took 142 s (target <= 30 s) and lost 3 transactions. Scan the missing evidence and return the dossier.',
          basis: 'TMMi v2.0, 3.4 Non-functional Testing, G2/P2.2–P2.3 (pp. 97–98): non-functional approach and exit criteria; G5/P5.1 (p. 101): compare actual execution results with expected results.'
        }
      ]
    },
    {
      dayNum: 3,
      dateLabel: '27 NOVEMBER',
      shortScope: 'Day 3 · K6 TAMAR',
      scopeHint: 'Day 3 focus: TAMAR Assessment Planning, Evidence Corroboration, Rating, Maturity Level Decision, and Improvement Recommendation (K6).',
      summary: 'On Day 3, K6 TAMAR planning, dual-source evidence corroboration, maturity level decision, and improvement planning were completed.',
      cases: [
        {
          id: 'd3-c1',
          person: 'Nina',
          role: 'TAMAR LEAD ASSESSOR',
          unitBadge: 'K6 · TAMAR PLANNING & EVIDENCE',
          title: 'TAMAR evidence package',
          claim: '“Project evidence for our Level 3 assessment scope has been verified under TAMAR rules.”',
          dialogue: '“I brought the assessment plan and artifact checklist. Will you approve the package?”',
          hint: 'Coordinator Clara: “Under TAMAR, written artifacts alone are not enough; evidence must be corroborated with interviews across relevant roles. Check Scanner for an interview matrix!”',
          documents: [
            {
              type: 'meeting',
              title: 'TAMAR assessment plan',
              kind: 'MEETING & PLAN · 14 NOV',
              body: 'Scope: TMMi Level 3 process areas (3.1–3.5). Sample: 3 critical payment projects. Assessment team consists of 2 independent certified assessors.',
              foot: 'TAMAR Plan Ref: PLN-2026-03'
            },
            {
              type: 'tracking',
              title: 'Artifact evidence checklist',
              kind: 'TRACKING LIST · 18 NOV',
              body: 'Policies, training logs, and peer review records collected across 3 sample projects. Interview corroboration logs are not yet attached to the main package.',
              foot: 'Status: Artifacts complete · Interview corroboration missing'
            }
          ],
          needsScan: true,
          scanDocument: {
            type: 'evidence',
            title: 'TAMAR interview & corroboration matrix',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'Confidential interviews with 9 staff across 3 projects (testers, developers, test leads) independently confirmed all artifact claims; dual evidence (artifacts + interviews) satisfied.',
            foot: 'TAMAR Evidence Matrix: COR-301'
          },
          finalCorrect: 'approve',
          explanation: 'In TAMAR assessments, documentary evidence alone is insufficient without corroboration through interviews. Once Scanner supplies the interview corroboration matrix, dual-source evidence rules are met and approval is correct.',
          basis: 'TAMAR R1.3, 2.2.3.5.1 (p. 8), 3.3.1 (p. 13): formal assessments require staff interviews and documents, corroboration across sources, and sufficient sampling.'
        },
        {
          id: 'd3-c2',
          person: 'Victor',
          role: 'ASSESSMENT SPONSOR',
          unitBadge: 'K6 · TAMAR RATING & LEVEL DECISION',
          title: 'Maturity Level 3 decision',
          claim: '“Four of five process areas are strong; we can award TMMi Maturity Level 3 certification now.”',
          dialogue: '“Executive summary and goal rating table are here. Please approve Level 3 attainment.”',
          hint: 'Coordinator Clara: “Under TAMAR, is a Maturity Level decision based on an average score, or must every in-scope goal meet a minimum rating threshold?”',
          documents: [
            {
              type: 'meeting',
              title: 'Executive board level proposal',
              kind: 'MEETING MINUTES · 19 NOV',
              body: 'Executive summary notes strong scores in 3.1, 3.2, 3.4, and 3.5 and requests declaring TMMi Level 3 based on a "high overall average".',
              foot: 'Request: Level 3 Sign-off'
            },
            {
              type: 'tracking',
              title: 'TAMAR goal rating table',
              kind: 'TRACKING LIST · 20 NOV',
              body: '3.1 Test Organization: Fully Achieved (F). 3.2 Test Training: Largely Achieved (L). 3.4 Non-functional: Largely Achieved (L). 3.5 Peer Reviews: Fully Achieved (F). 3.3 Test Process and Integration Goal 2: PARTIALLY ACHIEVED (P).',
              foot: 'Critical finding: Area 3.3 contains a Partially Achieved (P) goal'
            },
            {
              type: 'evidence',
              title: 'Rating audit memo',
              kind: 'TEST EVIDENCE · 21 NOV',
              body: 'Because lifecycle integration evidence for 3.3 Goal 2 was weak in 2 of 3 sampled projects, TAMAR rating rules finalized its rating as P (Partially Achieved).',
              foot: 'Auditor: Lead Assessor Note'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'evidence',
            title: 'TAMAR level threshold rule extract',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'TAMAR rules explicitly prohibit granting a maturity level while any goal is rated P (Partially Achieved); the rating table already confirmed this.',
            foot: 'Note: Three cards were already sufficient to return'
          },
          finalCorrect: 'return',
          explanation: 'Under TAMAR, maturity level decisions never rely on averages: every goal across all process areas in scope must be rated at least Largely Achieved (L) or Fully Achieved (F). Level 3 cannot be granted with a P rating in 3.3.',
          basis: 'TAMAR R1.3, 3.4.2.3–3.4.2.4 (p. 14), 3.4.3.4–3.4.3.5 (p. 15), Annex 2 (pp. 28–29): a P goal lowers its process area and level rating; Level 3 needs all in-scope areas at least L, with lower levels also achieved.'
        },
        {
          id: 'd3-c3',
          person: 'Theo',
          role: 'PROCESS IMPROVEMENT LEAD',
          unitBadge: 'K6 · TAMAR IMPROVEMENT PLAN',
          title: 'Improvement roadmap',
          claim: '“Our actionable improvement roadmap for weak areas 3.3 and 3.2 is ready for execution.”',
          dialogue: '“I brought the improvement workshop record and action table. Waiting for approval.”',
          hint: 'Coordinator Clara: “Actions are listed, but prioritization, budget allocation, and pilot exit criteria are absent here. Check Scanner for feasibility and pilot evidence!”',
          documents: [
            {
              type: 'meeting',
              title: 'TAMAR finding analysis workshop',
              kind: 'MEETING MINUTES · 22 NOV',
              body: 'Weak areas 3.3 Test Process and Integration and 3.2 Training Effectiveness were selected. Root causes were analyzed jointly with project leads.',
              foot: 'Attendees: Process Team · Project Leads'
            },
            {
              type: 'tracking',
              title: 'Improvement action table',
              kind: 'TRACKING LIST · 24 NOV',
              body: 'Action A: Early test gate checklist (Owner: Jade). Action B: Hands-on test design coaching (Owner: Maya). Budget approval and pilot success metrics are not yet in the file.',
              foot: 'Status: Resource & pilot criteria evidence missing'
            }
          ],
          needsScan: true,
          scanDocument: {
            type: 'evidence',
            title: 'Prioritization, budget & pilot verification record',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'Based on risk impact, POS/Core Payments was set as Priority #1; a 160 person-hour quarterly budget was approved and a pilot exit criterion (late defect leakage < 30%) defined.',
            foot: 'Approved: PMO & Quality Directorate · IMP-09'
          },
          finalCorrect: 'approve',
          explanation: 'An improvement recommendation must link to assessment findings and be backed by prioritization, resources/budget, and measurable pilot success criteria. Scanner confirms all three, so approval is right.',
          basis: 'TAMAR R1.3, 3.5.2.3–3.5.2.7 (p. 16): report scope, objective evidence, rating or findings. Priorities, resources and measurable pilot criteria in the improvement plan come additionally from SENG 440 From Test Process Assessment to Continuous Improvement, pp. 19–21, 24; these are not TAMAR requirements.'
        },
        {
          id: 'd3-c4',
          person: 'Otto',
          role: 'QUALITY ASSURANCE MANAGER',
          unitBadge: 'K6 · TAMAR LEVEL PREREQUISITE',
          title: 'Level 3 prerequisite review file',
          claim: '“All five Level 3 process areas have now reached L or F ratings; our organization qualifies for official TMMi Maturity Level 3 certification.”',
          dialogue: '“Submitting the follow-up summary, full Level 2–3 rating table, and lead assessor memo.”',
          hint: 'Coordinator Clara: “Under TAMAR, is achieving L/F across Level 3 areas alone sufficient for Maturity Level 3, or must every Level 2 process area also be satisfied?”',
          documents: [
            {
              type: 'meeting',
              title: 'Follow-up assessment executive summary',
              kind: 'MEETING MINUTES · 25 NOV',
              body: 'Following remediation of 3.3, all five Level 3 process areas (3.1–3.5) are now rated L or F. Management requests official declaration of TMMi Maturity Level 3.',
              foot: 'Request: Final Level 3 Sign-off'
            },
            {
              type: 'tracking',
              title: 'TAMAR Level 2 and Level 3 rating table',
              kind: 'TRACKING LIST · 25 NOV',
              body: 'Level 3 (3.1–3.5): all goals L or F. Level 2 (2.1–2.4, 2.6): L or F; however 2.5 Test Environment Goal 2: PARTIALLY ACHIEVED (P) due to missing environment readiness verification in 2 sampled projects.',
              foot: 'Critical finding: Level 2 (2.5) contains a Partially Achieved (P) goal'
            },
            {
              type: 'evidence',
              title: 'Lead assessor level threshold audit memo',
              kind: 'TEST EVIDENCE · 26 NOV',
              body: 'Under TAMAR rules, TMMi maturity levels are cumulative: Maturity Level 3 cannot be granted while any Level 2 goal in scope remains rated N or P.',
              foot: 'Auditor: Lead Assessor Note'
            }
          ],
          needsScan: false,
          scanDocument: {
            type: 'evidence',
            title: 'TAMAR Annex 2 cumulative level rule extract',
            kind: 'SCAN EVIDENCE · TEST EVIDENCE',
            body: 'Annex 2 aggregation rules require lower maturity levels (Level 2) to be fully achieved (L or F) before Maturity Level 3 can be awarded; the rating table already confirmed this.',
            foot: 'Note: Three submitted cards were already sufficient to return'
          },
          finalCorrect: 'return',
          explanation: 'Maturity levels under TMMi and TAMAR are cumulative: awarding Maturity Level 3 requires every Level 2 process area as well as all Level 3 areas to be rated at least L or F. With a P rating in 2.5 Test Environment, Level 3 cannot be granted; return the file.',
          basis: 'TAMAR R1.3, 3.4.2.3–3.4.2.4 (p. 14), 3.4.3.4–3.4.3.5 (p. 15), Annex 2 (pp. 28–29): Maturity Level 3 attainment requires all lower-level (Level 2) as well as Level 3 process areas in scope to be rated at least L or F.'
        }
      ]
    }
  ]
};

function getLang() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'tr';
  } catch (e) {
    return 'tr';
  }
}

function setLang(lang) {
  const safe = lang === 'en' ? 'en' : 'tr';
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, safe);
  } catch (e) {
    // file:// veya korumalı ortamda sessizce devam et
  }
  return safe;
}

function t(key, vars = {}, lang = getLang()) {
  const dict = UI_TEXT[lang] || UI_TEXT.tr;
  let str = Object.prototype.hasOwnProperty.call(dict, key)
    ? dict[key]
    : (UI_TEXT.tr[key] !== undefined ? UI_TEXT.tr[key] : key);
  if (vars && typeof str === 'string') {
    Object.keys(vars).forEach(k => {
      str = str.replaceAll(`{${k}}`, String(vars[k]));
    });
  }
  return str;
}

function getCardTypes(lang = getLang()) {
  return CARD_TYPES_I18N[lang] || CARD_TYPES_I18N.tr;
}

function getDays(lang = getLang()) {
  return DAYS_I18N[lang] || DAYS_I18N.tr;
}

// Guide entries pair a heading with the instruction shown beside the desk.
Object.assign(UI_TEXT.tr, {
  guideReplay: "Guide'ı Tekrar Oyna", guideSkip: 'Rehberi atla', guideBack: 'Geri',
  guideNext: 'İleri', guidePlay: 'Oyuna Başla', guideMenu: 'Menüye dön',
  guideWelcome: ['Test Office’e hoş geldin', 'Test süreçlerini değerlendirirken çalışanların iddialarını belgelerle karşılaştır. Sorunları bul ve kanıta göre karar ver. Bu alıştırmada mesai ve kredi harcamazsın.'],
  guideDay: ['Üç iş günü', 'Her gün farklı bir konuyu ele alırsın. Bugünkü konumu buradan takip et.'],
  guideRoute: ['Dosya rotası', 'Tamamladığın her dosya seni ilerletir. Rotayı açarak günlerin konularını ve dosyaların durumunu görebilirsin.'],
  guideTime: ['Kalan mesai', 'Çubuk kalan çalışma süreni gösterir. Bir kartı ilk kez açmak 3, tekrar okumak 0, karar vermek 8 birim harcar. Günün dört dosyasına da zaman ayır.'],
  guideScore: ['Toplam puan', 'Doğru kararlar puan kazandırır, yanlış kararlar puan düşürebilir. Toplamın günler arasında korunur.'],
  guideCredits: ['Tarama kredileri', 'Günde iki kredin var. Her ek kanıt talebi bir kredi harcar. Önce elindeki belgelerin yeterli olup olmadığına bak.'],
  guidePerson: ['Gelen kişi', 'Her çalışan bir test süreciyle ilgili dosya getirir. Söylediklerini dinle ve hangi iddiayı doğrulaman gerektiğini belirle.'],
  guideCards: ['Bilgi kartları', 'Her dosyada iki ya da üç belge bulunur. İnceleme Toplantı Kaydı, Sorun Takip Listesi ve Test Kanıtı ve Sonuç Kaydı birbirini tamamlayabilir veya birbiriyle çelişebilir.'],
  guideDoc: ['Bir belge aç', 'İşaretli örnek karta tıkla. Bir bulgunun çözülmüş görünmesi, düzeltmenin doğrulandığı anlamına gelir mi?'],
  guideRead: ['Belge açıldı', 'Kaydı oku. Doğrulama sonucunu diğer kartlarda ara. Oyunda başka bir kart seçerek belgeyi değiştirebilirsin. İleri ile örneği kapat.'],
  guideNote: ['İnceleme notu', 'İnceleme notunu aç. Bulgularını ve kararının gerekçesini burada tutabilirsin.'],
  guideWrite: ['Not açıldı', 'İstersen kısa bir deneme notu yaz. Oyunda notun geri bildirimde görünür. İleri ile bu örneği kapatabilirsin. Deneme notu kaydedilmez.'],
  guidePhone: ['Koordinatörü ara', 'Clara dosyaya özel bir ipucu verir. İlk arama 6 birim mesai harcar. Aynı dosyada ipucuna tekrar bakmak ücretsizdir.'],
  guideScanner: ['Ek kanıt tara', 'Tüm kartları okuduktan sonra hâlâ eksik bilgi varsa tarama yap. Tarama 12 birim mesai ve 1 kredi harcar; gelen kartı diğer belgeler gibi açıp okuyabilirsin.'],
  guideScan: ['Deneme taraması', 'Düzeltmenin işe yarayıp yaramadığını öğrenmek için Ek Kanıt Tara’ya tıkla. Bu tarama ücretsizdir.'],
  guideBusy: ['Taranıyor…', 'Örnek test sonucu getiriliyor.'],
  guideResult: ['Ek kanıt geldi', 'Tekrar testi, “çözüldü” kaydıyla çelişiyor. Karar verirken bu farkı dikkate al. İleri ile örneği kapat.'],
  guideArchive: ['Arşiv', 'Uygun damgasıyla onaylanan dosyalar buraya aktarılır. Önceki onayları buradan inceleyebilirsin.'],
  guideReturn: ['İade tepsisi', 'İade edilen dosyalar bu tepside toplanır. Geri gönderilen kayıtları burada inceleyebilirsin.'],
  guideDecision: ['Karar damgaları', 'Tüm kartları oku. Kanıt iddiayı destekliyorsa Uygun, desteklemiyorsa İade Et damgasını seç. Bilgi eksikse önce tara. Doğru karar puan kazandırır, yanlış karar puan kaybettirebilir.'],
  guideProgress: ['Gün sonu', 'Her tamamlanan dosya çubuğu doldurur. Mesai biterse gün erken sona erer. Kredilerini dikkatli kullan. Puanın sonraki güne taşınır.'],
  guideReady: ['Başlamaya hazırsın!', 'Belgeleri dikkatle incele, kaynaklarını yönet ve kararlarını kanıtlara dayandır.'],
  guideClaim: '“Giriş ekranındaki parola uyarısı artık çalışıyor.”',
  guideDialogue: '“Düzeltme kaydını getirdim. Bulguyu kapatabilir miyiz?”',
  guideRole: 'TEST UZMANI',
  guideSample: [
    {type:'meeting', title:'Giriş ekranı incelemesi', kind:'ÖRNEK · 01', body:'Ekip, hatalı parola uyarısının görünmediğini bildirdi. Geliştirici düzeltmeyi tamamladığını söyledi.', foot:'İnceleme ekibi'},
    {type:'tracking', title:'Bulgu 17', kind:'ÖRNEK · 02', body:'Çözüldü. Tekrar testi bekleniyor.', foot:'Takip ekibi'},
    {type:'evidence', title:'Tekrar testi · 17', kind:'ÖRNEK · 03', body:'Başarısız. Yanlış parola girildiğinde uyarı hâlâ görünmüyor.', foot:'Test ekibi'}
  ]
});

Object.assign(UI_TEXT.en, {
  guideReplay: 'Replay Guide', guideSkip: 'Skip Tutorial', guideBack: 'Previous',
  guideNext: 'Next', guidePlay: 'Start Playing', guideMenu: 'Back to menu',
  guideWelcome: ['Welcome to Test Office', 'Evaluate software testing processes. Compare claims with documents, spot problems and decide what the evidence supports. Practice costs no time or credits.'],
  guideDay: ['Three working days', 'Each day introduces a different topic. Check your current day here.'],
  guideRoute: ['File Route', 'Every completed case moves you forward. Open the route to see each day’s topic and the status of its cases.'],
  guideTime: ['Remaining work time', 'The bar shows how much time remains. Opening a new card costs 3 units, rereading is free, and a decision costs 8. Pace yourself across all four daily cases.'],
  guideScore: ['Total score', 'Correct decisions earn points. Mistakes can cost you points. Your total carries over across all three days.'],
  guideCredits: ['Scan credits', 'You have two credits per day. Each request for more evidence costs one. Check whether you already have enough evidence first.'],
  guidePerson: ['Incoming cases', 'Each visitor brings a case about a software testing process. Listen to their account and identify the claim you need to verify.'],
  guideCards: ['Document cards', 'Cases start with two or three documents. Compare the Review Meeting Record, Issue Tracking List and Test Evidence & Results. They may fill gaps or contradict each other.'],
  guideDoc: ['Open a document', 'Click the highlighted sample card. If someone reports a fix, how can you tell whether it worked?'],
  guideRead: ['Document opened', 'Read the record and look for verification in other cards. Selecting another card replaces the open document. Choose Next to close this example.'],
  guideNote: ['Review Note', 'Open the Review Note to keep track of findings and the reasons for your decision.'],
  guideWrite: ['Note opened', 'Try typing a short note if you like. In the game your note appears in feedback. Next closes this example and discards your practice note.'],
  guidePhone: ['Call Coordinator', 'Clara gives a case-specific hint. The first call costs 6 time units. Reading the hint again for the same case is free.'],
  guideScanner: ['Scanner', 'After reading every card, scan if evidence is missing. Scanning costs 12 time units and 1 credit; open and read the retrieved card like any other document.'],
  guideScan: ['Practice scan', 'Click the scanner to find out whether the fix worked. This practice scan is free.'],
  guideBusy: ['Scanning…', 'Retrieving the sample test result.'],
  guideResult: ['Evidence received', 'The retest contradicts the reported fix. Consider that discrepancy when deciding. Choose Next to close the sample.'],
  guideArchive: ['Archive', 'Approved cases go here. Open the archive to review earlier approvals.'],
  guideReturn: ['Return tray', 'Returned cases go here. Open the tray to review files sent back.'],
  guideDecision: ['Decision stamps', 'Read every card. Approve if the evidence supports the claim or return it if it fails the criteria. Scan first if evidence is missing. Correct decisions earn points and mistakes can cost points.'],
  guideProgress: ['End of day', 'Each completed case fills this bar. Running out of time ends the day early. Spend credits carefully. Your score carries over to the next day.'],
  guideReady: ["You're ready to begin!", 'Examine the documents carefully, manage your resources, and make evidence-based decisions.'],
  guideClaim: '“The password warning on the login screen works now.”',
  guideDialogue: '“I brought the fix record. Can we close the issue?”',
  guideRole: 'TESTER',
  guideSample: [
    {type:'meeting', title:'Login review', kind:'SAMPLE · 01', body:'The team reported a missing warning for incorrect passwords. The developer said the fix was complete.', foot:'Review team'},
    {type:'tracking', title:'Issue 17', kind:'SAMPLE · 02', body:'Resolved. Retest pending.', foot:'Tracking team'},
    {type:'evidence', title:'Retest · 17', kind:'SAMPLE · 03', body:'Failed. Entering an incorrect password still produces no warning.', foot:'Test team'}
  ]
});
