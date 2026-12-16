const cases = [
  {
    person: 'Maya',
    role: 'EĞİTİM SORUMLUSU',
    title: 'Eğitim dosyası',
    claim: '“Yeni test eğitimimiz etkili oldu; ekibi göreve hazır sayabiliriz.”',
    dialogue: '“Katılım listesini ve sınav sonuçlarını getirdim. Dosyamı onaylar mısınız?”',
    hint: 'Koordinatör Clara: “Eğitime katılmak ile öğrendiklerini işinde uygulamak aynı iddia mı? Sonuç özetine tekrar bak.”',
    documents: [
      {
        title: 'Eğitim katılım listesi',
        kind: 'İK KAYDI · 12 KASIM',
        icon: 'assets/office/ring_binder.png',
        body: '12 test çalışanından 12’si üç saatlik eğitime katıldı. İçerik: test tasarımı, hata raporlama ve inceleme kuralları.',
        foot: 'İmza: Eğitim koordinatörü'
      },
      {
        title: 'Eğitim sonuç özeti',
        kind: 'DEĞERLENDİRME · 15 KASIM',
        icon: 'assets/office/paper_ream.png',
        body: 'Eğitim sonu bilgi sınavında ortalama puan 78/100. Katılımcıların gerçek işlerinde yeni yöntemi uygulayıp uygulamadığı henüz gözlemlenmedi.',
        foot: 'Not: Görev performansı değerlendirmesi planlanmadı'
      }
    ],
    correct: 'request',
    explanation: 'Katılım ve sınav kayıtları eğitimin verildiğini gösteriyor. Ancak “ekip göreve hazır” iddiası için eğitimin test görevlerindeki etkisi henüz değerlendirilmemiş. Bu yüzden ek kanıt istemek en iyi karar.',
    basis: 'TMMi v2.0, 3.2 Test Training Program, G2 / P2.2–P2.3, s. 86: eğitim kayıtları tutulur ve eğitimin etkililiği değerlendirilir.'
  },
  {
    person: 'Victor',
    role: 'İNCELEME KOORDİNATÖRÜ',
    title: 'Akran incelemesi dosyası',
    claim: '“Gereksinim incelemesini kapattık; bulunan bütün sorunlar çözüldü.”',
    dialogue: '“Toplantı yapıldı ve üç sorun bulundu. Dosyanın kapanmasını istiyorum.”',
    hint: 'Koordinatör Clara: “Kapanış talebi ile sorun listesindeki açık ve doğrulanmamış maddeleri karşılaştır.”',
    documents: [
      {
        title: 'İnceleme toplantı kaydı',
        kind: 'TOPLANTI TUTANAĞI · 18 KASIM',
        icon: 'assets/office/clipboard.png',
        body: 'Ödeme akışı gereksinimleri üç kişiyle incelendi. Üç belirsiz kabul kriteri tespit edildi ve sorun listesine yazıldı.',
        foot: 'Katılımcılar: testçi, analist, ürün sahibi'
      },
      {
        title: 'Sorun takip listesi',
        kind: 'TAKİP KAYDI · 21 KASIM',
        icon: 'assets/office/sticky_notes.png',
        body: 'Sorun 1: çözüldü ve doğrulandı. Sorun 2: açık; ürün sahibinden yanıt bekleniyor. Sorun 3: “çözüldü” olarak işaretli, fakat doğrulama kaydı yok.',
        foot: 'Liste durumu: 1 açık · 1 doğrulanmamış'
      }
    ],
    correct: 'return',
    explanation: 'İnceleme gerçekten yapılmış, fakat “bütün sorunlar çözüldü” iddiası kayıtlarla çelişiyor. Bir sorun açık, birinin çözümü de doğrulanmamış. Dosyayı kapanış için iade etmek gerekir.',
    basis: 'TMMi v2.0, 3.5 Peer Reviews, G2 / P2.1–P2.3, s. 105–106: inceleme sonuçları kaydedilir; bulunan sorunların çözümleri doğrulanır.'
  }
];

const ANIM = {
  idle: { frames: 4, fps: 6 },
  walk: { frames: 8, fps: 10 },
  waving: { frames: 6, fps: 10 },
  drinking: { frames: 8, fps: 8 },
  still: { frames: 1, fps: 1 }
};
const ROWS = { S: 0, SW: 1, W: 2, NW: 3, N: 4, NE: 5, E: 6, SE: 7 };
const FRAME_W = 168;
const FRAME_H = 248;
const CROP = {
  Maya: { x: 32, y: 68, w: 103, h: 141 },
  Victor: { x: 36, y: 76, w: 93, h: 135 },
  Clara: { x: 40, y: 72, w: 85, h: 139 },
  Hugo: { x: 36, y: 78, w: 93, h: 133 }
};

const labels = { approve: 'UYGUN', request: 'EK KANIT', return: 'İADE ET' };
const routeTexts = [
  'Bugün eğitim ve akran incelemesi kayıtlarını karşılaştırıyorsun.',
  'Planlanan içerik: organizasyon, süreç entegrasyonu ve işlevsel olmayan test dosyaları. Henüz oynanabilir değil.',
  'Planlanan içerik: toplanan kanıtlarla değerlendirme ve iyileştirme öncelikleri. Henüz oynanabilir değil.'
];

const $ = id => document.getElementById(id);
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let index = 0;
let opened = new Set();
let completed = 0;
let isStamping = false;
let lastVerdictRight = false;
const notes = cases.map(() => '');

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

// Preload all needed character sheets
['Maya', 'Victor'].forEach(p => ['idle', 'walk', 'waving'].forEach(a => loadSprite(p, a)));
loadSprite('Hugo', 'drinking');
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
  // Update foreground applicant
  const elapsed = now - personState.phaseStart;
  if (personState.phase === 'walkIn') {
    const t = Math.min(1, elapsed / 1100);
    personState.offsetX = Math.round(145 * (1 - t));
    if (t >= 1) setPersonAnim(personState.person, 'idle');
  } else if (personState.phase === 'walkOut') {
    const t = Math.min(1, elapsed / 700);
    personState.offsetX = Math.round(-145 * t);
    if (t >= 1) {
      const cb = personState.onDone;
      personState.onDone = null;
      if (cb) cb();
    }
  } else if (personState.phase === 'waving' && elapsed >= 1200) {
    setPersonAnim(personState.person, 'idle');
  }

  const meta = ANIM[personState.anim];
  const fIdx = reducedMotion ? 0 : Math.floor((now / 1000) * meta.fps) % meta.frames;
  drawFrameToCanvas($('personCanvas'), personState.person, personState.anim, personState.row, fIdx, personState.offsetX, 0.72);

  // Background Hugo drinking coffee
  const hugoFrame = reducedMotion ? 0 : Math.floor((now / 1000) * ANIM.drinking.fps) % ANIM.drinking.frames;
  drawFrameToCanvas($('hugoCanvas'), 'Hugo', 'drinking', ROWS.S, hugoFrame, 0, 0.9);

  // Queue figure (Victor waiting when Maya is at window)
  const queueCanvas = $('queueCanvas');
  if (index === 0) {
    queueCanvas.classList.remove('hidden');
    const qFrame = reducedMotion ? 0 : Math.floor((now / 1000) * ANIM.idle.fps) % ANIM.idle.frames;
    drawFrameToCanvas(queueCanvas, 'Victor', 'idle', ROWS.S, qFrame, 0, 0.9);
  } else {
    queueCanvas.classList.add('hidden');
  }

  requestAnimationFrame(animationLoop);
}

function setClock(hhmm) {
  const digits = hhmm.replace(':', '').split('');
  document.querySelectorAll('.clock-digit').forEach((img, i) => {
    img.src = `assets/map/digits/${digits[i]}.png`;
  });
  $('clockText').textContent = hhmm;
  $('clock').setAttribute('aria-label', `Saat ${hhmm}`);
  const cycle = $('dayCycleIcon');
  if (hhmm === '08:00') cycle.src = 'assets/paper/day-dawn.png';
  else if (hhmm === '08:20') cycle.src = 'assets/paper/day-day.png';
  else cycle.src = 'assets/paper/day-noon.png';
}

function updateProgress() {
  $('completedCount').textContent = `${completed} / ${cases.length}`;
  $('progressFill').style.width = `${(completed / cases.length) * 100}%`;
}

function renderCase(skipWalk = false) {
  const item = cases[index];
  opened = new Set();
  isStamping = false;
  lastVerdictRight = false;

  $('deskHint').textContent = '';
  $('deskHintBox').classList.add('hidden');
  $('stampResult').className = 'stamp-result hidden';
  $('stampAnim').classList.add('hidden');
  $('trayScanner').classList.remove('active');
  $('trayReturn').classList.remove('active');
  $('dispatchStatus').textContent = '';
  $('documentViewer').classList.remove('has-doc');

  $('queueLabel').textContent = `SIRA ${index + 1} / ${cases.length}`;
  $('fileNo').textContent = String(index + 1).padStart(2, '0');
  $('personName').textContent = item.person.toUpperCase();
  $('speakerRole').textContent = item.role;
  $('dialogue').textContent = item.dialogue;
  $('caseTitle').textContent = item.title;
  $('claimText').textContent = item.claim;
  $('caseNoteInput').value = notes[index] || '';
  setClock(index === 0 ? '08:00' : '08:20');

  $('documentList').replaceChildren(...item.documents.map((doc, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'doc-tab';
    const img = document.createElement('img');
    img.className = 'doc-icon-img';
    img.src = doc.icon;
    img.alt = '';
    const title = document.createElement('strong');
    title.textContent = doc.title;
    const kind = document.createElement('small');
    kind.textContent = doc.kind;
    b.append(img, title, kind);
    b.addEventListener('click', () => openDocument(n));
    return b;
  }));

  $('documentViewer').innerHTML = '<div class="empty-view"><img class="empty-icon" src="assets/office/paper_ream.png" alt=""><p>Bir belge seçerek incelemeye başla.</p></div>';
  document.querySelectorAll('.stamp').forEach(b => (b.disabled = true));
  setPersonAnim(item.person, skipWalk ? 'idle' : 'walkIn');
}

function openDocument(n) {
  const doc = cases[index].documents[n];
  opened.add(n);
  document.querySelectorAll('.doc-tab').forEach((b, i) => {
    b.classList.toggle('active', i === n);
    b.classList.toggle('read', opened.has(i));
  });
  const view = $('documentViewer');
  view.classList.add('has-doc');
  view.replaceChildren();
  const meta = document.createElement('div');
  meta.className = 'viewer-meta';
  meta.textContent = doc.kind;
  const title = document.createElement('h3');
  title.textContent = doc.title;
  const body = document.createElement('p');
  body.textContent = doc.body;
  const foot = document.createElement('div');
  foot.className = 'signature';
  foot.textContent = doc.foot;
  view.append(meta, title, body, foot);

  if (opened.size === cases[index].documents.length && !isStamping) {
    document.querySelectorAll('.stamp').forEach(b => (b.disabled = false));
  }
}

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
  }, 40);
}

function submit(verdict) {
  if (opened.size !== cases[index].documents.length || isStamping) return;
  isStamping = true;
  document.querySelectorAll('.stamp').forEach(b => (b.disabled = true));

  const item = cases[index];
  const right = verdict === item.correct;
  lastVerdictRight = right;

  if (verdict === 'return') {
    $('trayReturn').classList.add('active');
    $('trayScanner').classList.remove('active');
    $('dispatchStatus').textContent = 'Dosya iade tepsisine ayrıldı';
  } else {
    $('trayScanner').classList.add('active');
    $('trayReturn').classList.remove('active');
    $('dispatchStatus').textContent = 'Dosya tarayıcı kuyruğuna alındı';
  }

  if (right) {
    setPersonAnim(item.person, 'waving');
  }

  playStampAnimation(verdict, () => {
    isStamping = false;
    document.querySelectorAll('.stamp').forEach(b => (b.disabled = false));

    const modal = $('feedbackOverlay').querySelector('.feedback-modal');
    modal.classList.toggle('is-right', right);
    modal.classList.toggle('is-wrong', !right);

    $('feedbackKicker').textContent = right ? 'DOĞRU KARAR' : 'BU DOSYAYI YENİDEN DÜŞÜN';
    $('feedbackTitle').textContent = right
      ? `${labels[verdict]} damgası yerinde.`
      : `Sen ${labels[verdict]} dedin. Uzman kararı: ${labels[item.correct]}.`;

    const userNote = (notes[index] || '').trim();
    $('feedbackNoteBox').classList.remove('hidden');
    $('feedbackNoteText').textContent = userNote || 'Bu dosya için not alınmadı.';

    $('feedbackText').textContent = item.explanation;
    $('feedbackBasis').textContent = item.basis;
    $('reviewAgainButton').classList.toggle('hidden', right);
    $('nextButton').textContent = index < cases.length - 1 ? 'Sıradaki çalışan →' : 'Gün sonunu gör →';
    $('feedbackOverlay').classList.remove('hidden');

    if (!item.done) {
      item.done = true;
      completed++;
      updateProgress();
    }
  });
}

function showEndScreen() {
  setClock('09:00');
  $('intro').querySelector('.eyebrow').textContent = '09:00 · VARDİYA TAMAMLANDI';
  $('intro').querySelector('h2').textContent = 'İlk gün tamamlandı.';
  $('intro').querySelector('p').textContent = 'İki dosyayı inceledin. Tam oyunda K4, K5 ve K6 kapsamındaki ek günler, değerlendirme ve iyileştirme kararları yer alacak.';
  $('intro').querySelector('.intro-steps').style.display = 'none';
  $('startButton').innerHTML = 'İlk günü yeniden oyna <span>↺</span>';
  $('intro').classList.remove('hidden');
  $('startButton').onclick = () => {
    cases.forEach(c => delete c.done);
    for (let i = 0; i < notes.length; i++) notes[i] = '';
    index = 0;
    completed = 0;
    updateProgress();
    $('intro').classList.add('hidden');
    renderCase(false);
  };
}

function next() {
  $('feedbackOverlay').classList.add('hidden');
  if (index < cases.length - 1) {
    if (lastVerdictRight && !reducedMotion) {
      setPersonAnim(cases[index].person, 'walkOut', () => {
        index++;
        renderCase(false);
      });
    } else {
      index++;
      renderCase(false);
    }
    return;
  }
  showEndScreen();
}

// Event bindings
document.querySelectorAll('.stamp').forEach(b => b.addEventListener('click', () => submit(b.dataset.verdict)));

$('startButton').addEventListener('click', () => {
  $('intro').classList.add('hidden');
  renderCase(false);
}, { once: true });

$('nextButton').addEventListener('click', next);
$('reviewAgainButton').addEventListener('click', () => $('feedbackOverlay').classList.add('hidden'));

$('rulesButton').addEventListener('click', () => $('rulesOverlay').classList.remove('hidden'));
$('closeRules').addEventListener('click', () => $('rulesOverlay').classList.add('hidden'));

$('phoneButton').addEventListener('click', () => {
  $('deskHint').textContent = cases[index].hint;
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
  notes[index] = e.target.value;
});

$('lampButton').addEventListener('click', () => {
  const on = document.body.classList.toggle('reading-light');
  $('lampButton').setAttribute('aria-pressed', String(on));
  $('bulbState').src = on ? 'assets/map/bulb-on.png' : 'assets/map/bulb-off.png';
  if (on && !reducedMotion) {
    const fl = $('flickerOverlay');
    let f = 0;
    fl.src = 'assets/map/flicker/0.png';
    fl.classList.remove('hidden');
    const t = setInterval(() => {
      f++;
      if (f <= 7) fl.src = `assets/map/flicker/${f}.png`;
      else {
        clearInterval(t);
        fl.classList.add('hidden');
      }
    }, 35);
  }
});

let flipTimer = null;
function playPageFlip() {
  const flip = $('routePageFlip');
  if (reducedMotion) return;
  if (flipTimer) clearInterval(flipTimer);
  let f = 1;
  flip.src = 'assets/map/page-flip/1.png';
  flip.classList.remove('hidden');
  flipTimer = setInterval(() => {
    f++;
    if (f <= 11) flip.src = `assets/map/page-flip/${f}.png`;
    else {
      clearInterval(flipTimer);
      flipTimer = null;
      flip.classList.add('hidden');
    }
  }, 30);
}

$('routeButton').addEventListener('click', () => $('routeOverlay').classList.remove('hidden'));
$('closeRoute').addEventListener('click', () => $('routeOverlay').classList.add('hidden'));

document.querySelectorAll('.route-stop').forEach(b => b.addEventListener('click', () => {
  const idx = Number(b.dataset.route);
  document.querySelectorAll('.route-stop').forEach(x => x.classList.toggle('selected', x === b));
  document.querySelectorAll('.map-pin').forEach(p => p.classList.toggle('active', Number(p.dataset.route) === idx));
  playPageFlip();
  $('routeDescription').textContent = routeTexts[idx];
}));

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    $('routeOverlay').classList.add('hidden');
    $('rulesOverlay').classList.add('hidden');
    if (!$('feedbackOverlay').classList.contains('hidden')) {
      $('feedbackOverlay').classList.add('hidden');
    }
  }
});

// Initialize static idle state behind intro modal & start RAF loop
renderCase(true);
requestAnimationFrame(animationLoop);
