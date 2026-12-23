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

const $ = id => document.getElementById(id);
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let gameStarted = false;
let hasActiveSession = false;
let isPaused = false;
let pausedAt = 0;

let dayIdx = 0;
let caseIdx = 0;
let opened = new Set();
let activeDocIdx = -1;
let isAnimatingAction = false;
let lastVerdictRight = false;
let remainingTime = GAME_CONFIG.resources.dailyWorkTime;
let scanCredits = GAME_CONFIG.resources.dailyScanCredits;
let totalScore = 0;
let dayStartScore = 0;
let selectedRouteDay = 0;

let activeTrayModalType = null;
let lastDispatchState = null;
let lastFeedbackState = null;
let lastDayEndReason = null;

// Runtime durum haritası: her senaryo için kalıcı durum
const caseState = {};
getDays('tr').forEach((d, di) => {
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

// Lokalizasyon yardımcıları
function currentDays() { return getDays(); }
function currentCardTypes() { return getCardTypes(); }
function verdictLabel(verdict) {
  return verdict === 'approve' ? t('verdictApprove') : t('verdictReturn');
}
function findLocalizedCase(id) {
  const days = currentDays();
  for (let di = 0; di < days.length; di++) {
    const found = days[di].cases.find(c => c.id === id);
    if (found) return { day: days[di], item: found };
  }
  return null;
}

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

function currentDay() { return currentDays()[dayIdx]; }
function currentCase() { return currentDay().cases[caseIdx]; }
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
  if (!isPaused) {
    const elapsed = now - personState.phaseStart;
    if (personState.phase === 'walkIn') {
      const ratio = Math.min(1, elapsed / 950);
      personState.offsetX = Math.round(145 * (1 - ratio));
      if (ratio >= 1) setPersonAnim(personState.person, 'idle');
    } else if (personState.phase === 'walkOut') {
      const ratio = Math.min(1, elapsed / 620);
      personState.offsetX = Math.round(-145 * ratio);
      if (ratio >= 1) {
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
  }
  requestAnimationFrame(animationLoop);
}

// =========================================================
// Oyun Ici Menu & Dil Yonetimi
// =========================================================
function updateStartScreenButtons() {
  const contBtn = $('continueGameButton');
  const beginLabel = $('beginGameLabel');
  const metaText = $('startMetaText');
  if (hasActiveSession) {
    contBtn.classList.remove('hidden');
    beginLabel.textContent = t('startNewBtn');
    metaText.innerHTML = t('startMetaContinueHtml');
  } else {
    contBtn.classList.add('hidden');
    beginLabel.textContent = t('startBeginBtn');
    metaText.innerHTML = t('startMetaHtml');
  }
}

function applyStaticTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = t('pageTitle');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    el.innerHTML = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  $('phoneButton').setAttribute('title', t('phoneButtonTitle', { cost: GAME_CONFIG.resources.coordinatorHintTimeCost }));
  $('scanButton').querySelector('small').textContent = t('scanCostSub', { cost: GAME_CONFIG.resources.scanTimeCost });
  updateStartScreenButtons();
}

function refreshRenderedViewOnLangSwitch() {
  const d = currentDay();
  const item = currentCase();
  const st = currentState();
  const cards = currentCards();

  const globalNum = dayIdx * 3 + caseIdx + 1;
  $('deskEyebrow').innerHTML = t('deskEyebrowHtml', { no: String(globalNum).padStart(2, '0') });
  $('queueLabel').textContent = t('queueLabel', { idx: caseIdx + 1, total: d.cases.length });
  $('personName').textContent = item.person.toUpperCase();
  $('caseUnitBadge').textContent = item.unitBadge;
  $('speakerRole').textContent = item.role;
  $('dialogue').textContent = item.dialogue;
  $('caseTitle').textContent = item.title;
  $('claimText').textContent = item.claim;
  $('phoneCostHint').textContent = st.hintUsed
    ? t('phoneCostOpened')
    : t('phoneCostHint', { cost: GAME_CONFIG.resources.coordinatorHintTimeCost });

  if (st.hintUsed) {
    $('deskHint').textContent = item.hint;
  }

  renderCardTabs(cards);
  if (activeDocIdx >= 0 && cards[activeDocIdx]) {
    renderOpenedCardContent(cards[activeDocIdx], activeDocIdx);
  } else {
    $('documentViewer').innerHTML = `<div class="empty-view"><img class="empty-icon" src="assets/office/paper_ream.png" alt=""><p>${t('emptyViewerText')}</p></div>`;
  }

  if (st.completed && st.verdict) {
    $('stampResultLabel').textContent = verdictLabel(st.verdict);
  }

  if (lastDispatchState) {
    $('dispatchStatus').textContent = t(lastDispatchState.key, lastDispatchState.vars);
  } else {
    $('dispatchStatus').textContent = '';
  }

  updateHUD();
  updateActionButtons();

  if (!$('feedbackOverlay').classList.contains('hidden') && lastFeedbackState) {
    renderFeedbackModal();
  }
  if (!$('dayEndOverlay').classList.contains('hidden') && lastDayEndReason) {
    showDayEndScreen(lastDayEndReason);
  }
  if (!$('trayOverlay').classList.contains('hidden') && activeTrayModalType) {
    openTrayModal(activeTrayModalType);
  }
  if (!$('routeOverlay').classList.contains('hidden')) {
    renderRouteMap();
  }
}

function changeLanguage(lang) {
  setLang(lang);
  applyStaticTranslations();
  refreshRenderedViewOnLangSwitch();
}

function resetReturnConfirmation() {
  $('confirmReturnBox').classList.add('hidden');
  $('pauseMainActions').classList.remove('hidden');
}

function openPauseMenu() {
  if (!gameStarted || isPaused || isAnimatingAction) return;
  isPaused = true;
  pausedAt = performance.now();
  resetReturnConfirmation();
  $('pauseMenuOverlay').classList.remove('hidden');
}

function closePauseMenu() {
  if (!isPaused) return;
  const pauseDuration = performance.now() - pausedAt;
  personState.phaseStart += pauseDuration;
  isPaused = false;
  resetReturnConfirmation();
  $('pauseMenuOverlay').classList.add('hidden');
}

function resetAllGameState() {
  dayIdx = 0;
  caseIdx = 0;
  opened = new Set();
  activeDocIdx = -1;
  isAnimatingAction = false;
  lastVerdictRight = false;
  remainingTime = GAME_CONFIG.resources.dailyWorkTime;
  scanCredits = GAME_CONFIG.resources.dailyScanCredits;
  totalScore = 0;
  dayStartScore = 0;
  selectedRouteDay = 0;
  archiveRecords = [];
  returnRecords = [];
  lastDispatchState = null;
  lastFeedbackState = null;
  lastDayEndReason = null;
  activeTrayModalType = null;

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
}

// =========================================================
// Kaynak, Zaman, Puan ve Bildirim (Toast) Yonetimi
// =========================================================
function setDispatchStatus(key, vars = {}) {
  if (!key) {
    lastDispatchState = null;
    $('dispatchStatus').textContent = '';
    return;
  }
  lastDispatchState = { key, vars };
  $('dispatchStatus').textContent = t(key, vars);
}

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
  const totalDays = currentDays().length;
  const totalTime = GAME_CONFIG.resources.dailyWorkTime;
  const pct = Math.max(0, Math.min(100, Math.round((remainingTime / totalTime) * 100)));

  $('dayLabel').textContent = t('hudDayFormat', {
    day: String(d.dayNum).padStart(2, '0'),
    total: String(totalDays).padStart(2, '0')
  });
  $('clockReadable').textContent = t('hudClockFormat', {
    date: d.dateLabel,
    time: formatClockFromRemaining()
  });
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

  $('scoreValue').textContent = `${totalScore} ${t('pointsUnit')}`;
  $('archiveSubLabel').innerHTML = t('archiveSubHtml', { count: archiveRecords.length });
  $('returnSubLabel').innerHTML = t('returnSubHtml', { count: returnRecords.length });

  const dayCases = d.cases;
  const doneCount = dayCases.filter(c => caseState[c.id].completed).length;
  $('completedCount').textContent = `${doneCount} / ${dayCases.length}`;
  $('progressFill').style.width = `${(doneCount / dayCases.length) * 100}%`;
  $('dayScopeHint').textContent = d.scopeHint;
  $('routeSubLabel').textContent = t('routeSubFormat', {
    scope: d.shortScope,
    done: doneCount,
    total: dayCases.length
  });
}

function showScoreToast(delta, detailKey) {
  const layer = $('scoreToastLayer');
  const el = document.createElement('div');
  const sign = delta >= 0 ? '+' : '';
  el.className = `score-toast ${delta >= 0 ? 'pos' : 'neg'}`;
  el.textContent = detailKey
    ? t('scoreToastWithDetail', { sign, delta, detail: t(detailKey) })
    : t('scoreToastSuffix', { sign, delta });
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1750);
}

function addScore(delta, detailKey) {
  totalScore += delta;
  currentState().pointsEarned += delta;
  updateHUD();
  showScoreToast(delta, detailKey);
}

function consumeTime(amount) {
  if (!gameStarted || isPaused || amount <= 0) return false;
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
    $('scanButton').querySelector('small').textContent = t('scanDoneSub');
  } else if (scanCredits <= 0) {
    $('scanButton').querySelector('small').textContent = t('scanNoCreditsSub');
  } else if (remainingTime < GAME_CONFIG.resources.scanTimeCost) {
    $('scanButton').querySelector('small').textContent = t('scanNoTimeSub');
  } else {
    $('scanButton').querySelector('small').textContent = t('scanCostSub', { cost: GAME_CONFIG.resources.scanTimeCost });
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
  activeDocIdx = -1;
  isAnimatingAction = false;
  lastVerdictRight = false;
  lastFeedbackState = null;
  setDispatchStatus(null);

  $('deskHint').textContent = '';
  $('deskHintBox').classList.add('hidden');
  $('noteDrawer').classList.add('hidden');
  $('noteButton').setAttribute('aria-expanded', 'false');
  $('stampResult').className = 'stamp-result hidden';
  $('stampAnim').classList.add('hidden');
  $('trayArchive').classList.remove('active');
  $('scanButton').classList.remove('active');
  $('trayReturn').classList.remove('active');
  $('documentViewer').classList.remove('has-doc');

  const globalNum = dayIdx * 3 + caseIdx + 1;
  $('deskEyebrow').innerHTML = t('deskEyebrowHtml', { no: String(globalNum).padStart(2, '0') });
  $('queueLabel').textContent = t('queueLabel', { idx: caseIdx + 1, total: d.cases.length });
  $('personName').textContent = item.person.toUpperCase();
  $('caseUnitBadge').textContent = item.unitBadge;
  $('speakerRole').textContent = item.role;
  $('dialogue').textContent = item.dialogue;
  $('caseTitle').textContent = item.title;
  $('claimText').textContent = item.claim;
  $('caseNoteInput').value = st.note || '';
  $('phoneCostHint').textContent = st.hintUsed
    ? t('phoneCostOpened')
    : t('phoneCostHint', { cost: GAME_CONFIG.resources.coordinatorHintTimeCost });

  if (st.hintUsed) {
    $('deskHint').textContent = item.hint;
    $('deskHintBox').classList.remove('hidden');
    drawClaraPortrait();
  }

  renderCardTabs(cards);
  $('documentViewer').innerHTML = `<div class="empty-view"><img class="empty-icon" src="assets/office/paper_ream.png" alt=""><p>${t('emptyViewerText')}</p></div>`;

  updateHUD();
  updateActionButtons();
  setPersonAnim(item.person, skipWalk ? 'idle' : 'walkIn');
}

function renderCardTabs(cards) {
  $('cardCountHint').textContent = t('cardCountHintDynamic', { count: cards.length });
  $('documentList').replaceChildren(...createCardTabs(cards, opened, activeDocIdx, openDocument));
}

function createCardTabs(cards, readCards, selected, onSelect) {
  const types = currentCardTypes();
  return cards.map((doc, n) => {
    const typeInfo = types[doc.type];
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
      nb.textContent = t('newEvidenceBadge');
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
    b.classList.toggle('read', readCards.has(n));
    b.classList.toggle('active', selected === n);
    if (onSelect) b.addEventListener('click', () => onSelect(n));
    return b;
  });
}

function openDocument(n) {
  if (isPaused) return;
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
  activeDocIdx = n;
  const typeInfo = currentCardTypes()[doc.type];
  document.querySelectorAll('.doc-tab').forEach((b, i) => {
    b.classList.toggle('active', i === n);
    b.classList.toggle('read', opened.has(i));
  });

  displayDocument($('documentViewer'), doc, typeInfo);
}

function displayDocument(view, doc, typeInfo = currentCardTypes()[doc.type]) {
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
  if (isPaused) return;
  const item = currentCase();
  const st = currentState();
  if (!gameStarted || isAnimatingAction || st.scanned || st.completed) return;
  if (opened.size < currentCards().length) return;
  if (scanCredits <= 0 || remainingTime < GAME_CONFIG.resources.scanTimeCost) return;

  isAnimatingAction = true;
  updateActionButtons();

  scanCredits -= 1;
  consumeTime(GAME_CONFIG.resources.scanTimeCost);
  $('scanButton').classList.add('active');
  setDispatchStatus('dispatchScanning');

  flyCardTo($('documentViewer'), $('scanButton'), t('flyScanLabel'), () => {
    setTimeout(() => {
      st.scanned = true;
      if (!st.scanScored) {
        st.scanScored = true;
        if (item.needsScan) {
          addScore(GAME_CONFIG.scoring.justifiedScan, 'reasonJustifiedScan');
        } else {
          addScore(GAME_CONFIG.scoring.unnecessaryScan, 'reasonUnnecessaryScan');
        }
      }

      const cards = currentCards();
      const newIdx = cards.length - 1;
      activeDocIdx = newIdx;
      opened.add(newIdx);
      renderCardTabs(cards);
      renderOpenedCardContent(cards[newIdx], newIdx);

      $('scanButton').classList.remove('active');
      setDispatchStatus('dispatchScanned', { title: cards[newIdx].title });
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
  $('stampResultLabel').textContent = verdictLabel(verdict);
  markEl.className = `stamp-result ${verdict} hidden`;

  if (reducedMotion) {
    markEl.classList.remove('hidden');
    done();
    return;
  }

  // Animasyonu karar yazısının görüneceği noktanın tam merkezine yerleştir.
  markEl.style.visibility = 'hidden';
  markEl.classList.remove('hidden');
  animEl.style.visibility = 'hidden';
  animEl.classList.remove('hidden');
  const markRect = markEl.getBoundingClientRect();
  const wrapRect = markEl.parentElement.getBoundingClientRect();
  animEl.style.left = `${markRect.left + markRect.width / 2 - wrapRect.left - animEl.offsetWidth / 2}px`;
  animEl.style.top = `${markRect.top + markRect.height / 2 - wrapRect.top - animEl.offsetHeight / 2}px`;
  animEl.classList.add('hidden');
  animEl.style.visibility = '';
  markEl.classList.add('hidden');
  markEl.style.visibility = '';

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
  if (item.needsScan && !st.scanned) {
    if (verdict === 'approve') {
      return { right: false, delta: GAME_CONFIG.scoring.incorrectApprove, reasonKey: 'reasonMissingScanApprove' };
    }
    if (item.finalCorrect === 'approve' && scanCredits > 0) {
      return { right: false, delta: GAME_CONFIG.scoring.incorrectReturn, reasonKey: 'reasonReturnBeforeScan' };
    }
    return { right: true, delta: GAME_CONFIG.scoring.correctReturn, reasonKey: 'reasonCorrectReturn' };
  }

  if (verdict === item.finalCorrect) {
    return {
      right: true,
      delta: verdict === 'approve' ? GAME_CONFIG.scoring.correctApprove : GAME_CONFIG.scoring.correctReturn,
      reasonKey: verdict === 'approve' ? 'reasonCorrectApprove' : 'reasonCorrectReturn'
    };
  }

  return {
    right: false,
    delta: verdict === 'approve' ? GAME_CONFIG.scoring.incorrectApprove : GAME_CONFIG.scoring.incorrectReturn,
    reasonKey: verdict === 'approve' ? 'reasonIncorrectApprove' : 'reasonIncorrectReturn'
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
    verdict,
    correct: verdict === item.finalCorrect,
    points: st.pointsEarned
  };

  if (verdict === 'approve') {
    if (!archiveRecords.some(r => r.id === item.id)) archiveRecords.push(record);
    setDispatchStatus('dispatchArchived');
  } else {
    if (!returnRecords.some(r => r.id === item.id)) returnRecords.push(record);
    setDispatchStatus('dispatchReturned');
  }

  flyCardTo($('documentViewer'), targetStation, verdictLabel(verdict), () => {
    updateHUD();
  });
}

function renderFeedbackModal() {
  if (!lastFeedbackState) return;
  const item = currentCase();
  const st = currentState();
  const { right, verdict, finalCorrect, needsScanPending } = lastFeedbackState;

  const modal = $('feedbackOverlay').querySelector('.feedback-modal');
  modal.classList.toggle('is-right', right);
  modal.classList.toggle('is-wrong', !right);

  $('feedbackKicker').textContent = right ? t('feedbackKickerRight') : t('feedbackKickerWrong');
  if (right) {
    $('feedbackTitle').textContent = t('feedbackTitleRight', {
      verdict: verdictLabel(verdict),
      station: verdict === 'approve' ? t('archiveTitle') : t('returnTrayTitle')
    });
  } else if (needsScanPending) {
    $('feedbackTitle').textContent = t('feedbackTitleNeedsScan');
  } else {
    $('feedbackTitle').textContent = t('feedbackTitleWrong', {
      yours: verdictLabel(verdict),
      expected: verdictLabel(finalCorrect)
    });
  }

  const userNote = (st.note || '').trim();
  $('feedbackNoteBox').classList.remove('hidden');
  $('feedbackNoteText').textContent = userNote || t('feedbackNoNote');

  $('feedbackText').textContent = item.explanation;
  $('feedbackBasis').textContent = item.basis;
  $('reviewAgainButton').classList.toggle('hidden', right || remainingTime <= 0);

  const isLastOfDay = caseIdx >= currentDay().cases.length - 1;
  $('nextButton').textContent = (remainingTime <= 0 || isLastOfDay)
    ? t('feedbackNextDayEnd')
    : t('feedbackNextCase');
}

function submit(verdict) {
  if (isPaused) return;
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
    addScore(evalRes.delta, evalRes.reasonKey);
  }

  if (evalRes.right) {
    setPersonAnim(item.person, 'waving');
  }

  playStampAnimation(verdict, () => {
    if (evalRes.right) {
      finalizeToStation(verdict, item, st);
    } else {
      setDispatchStatus('dispatchWrong');
    }

    isAnimatingAction = false;
    updateHUD();
    updateActionButtons();

    lastFeedbackState = {
      right: evalRes.right,
      verdict,
      finalCorrect: item.finalCorrect,
      needsScanPending: Boolean(item.needsScan && !st.scanned)
    };
    renderFeedbackModal();
    $('feedbackOverlay').classList.remove('hidden');
  });
}

function advanceAfterFeedback() {
  $('feedbackOverlay').classList.add('hidden');
  lastFeedbackState = null;
  const st = currentState();
  const item = currentCase();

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
  lastDayEndReason = reason;
  const d = currentDay();
  const days = currentDays();
  const dayDelta = totalScore - dayStartScore;
  const doneCount = d.cases.filter(c => caseState[c.id].completed).length;
  const isFinalDay = dayIdx >= days.length - 1;

  $('dayEndEyebrow').textContent = reason === 'timeOut'
    ? t('dayEndTimeOutEyebrow', { date: d.dateLabel })
    : t('dayEndDoneEyebrow', { date: d.dateLabel, day: String(d.dayNum).padStart(2, '0') });

  if (isFinalDay) {
    $('dayEndTitle').textContent = t('dayEndFinalTitle');
    $('dayEndText').textContent = t('dayEndFinalText', { summary: d.summary, score: totalScore });
    $('dayEndActionButton').innerHTML = `<span>${t('dayEndReplayBtn')}</span><span>↺</span>`;
  } else {
    $('dayEndTitle').textContent = reason === 'timeOut'
      ? t('dayEndTimeOutTitle', { day: d.dayNum })
      : t('dayEndCompletedTitle', { day: d.dayNum });
    $('dayEndText').textContent = t('dayEndNextDayText', {
      summary: d.summary,
      time: GAME_CONFIG.resources.dailyWorkTime,
      credits: GAME_CONFIG.resources.dailyScanCredits
    });
    $('dayEndActionButton').innerHTML = `<span>${t('dayEndNextDayBtn', { nextDay: String(d.dayNum + 1).padStart(2, '0') })}</span><span>→</span>`;
  }

  const pts = t('pointsUnit');
  $('dayEndStats').innerHTML = `
    <div class="day-stat-box"><small>${t('statTodayDoneLabel')}</small><strong>${t('statTodayDoneVal', { done: doneCount, total: d.cases.length })}</strong></div>
    <div class="day-stat-box"><small>${t('statDayDeltaLabel')}</small><strong>${dayDelta >= 0 ? '+' : ''}${dayDelta} ${pts}</strong></div>
    <div class="day-stat-box"><small>${t('statTotalScoreLabel')}</small><strong>${totalScore} ${pts}</strong></div>
  `;
  $('dayEndOverlay').classList.remove('hidden');
}

function handleDayEndAction() {
  $('dayEndOverlay').classList.add('hidden');
  lastDayEndReason = null;
  if (dayIdx < currentDays().length - 1) {
    dayIdx++;
    caseIdx = 0;
    remainingTime = GAME_CONFIG.resources.dailyWorkTime;
    scanCredits = GAME_CONFIG.resources.dailyScanCredits;
    dayStartScore = totalScore;
    renderCase(false);
    return;
  }
  if (pilotAssessmentActive) {
    gameStarted = false;
    showQuiz('post');
  } else {
    resetAllGameState();
    hasActiveSession = true;
    renderCase(false);
  }
}

// =========================================================
// Arsiv & Iade Tepsisi Inceleme Modali
// =========================================================
function openTrayModal(type) {
  activeTrayModalType = type;
  const isArchive = type === 'archive';
  const records = isArchive ? archiveRecords : returnRecords;
  $('trayModalEyebrow').textContent = isArchive ? t('trayArchiveEyebrow') : t('trayReturnEyebrow');
  $('trayModalTitle').textContent = isArchive
    ? t('trayArchiveTitle', { count: records.length })
    : t('trayReturnTitle', { count: records.length });

  const list = $('trayModalList');
  if (records.length === 0) {
    list.innerHTML = `<p style="margin:0;font-size:14px;color:#b8c4bc;">${t('trayEmpty')}</p>`;
  } else {
    list.replaceChildren(...records.map(r => {
      const loc = findLocalizedCase(r.id);
      const cTitle = loc ? loc.item.title : '';
      const cPerson = loc ? loc.item.person : '';
      const cUnit = loc ? loc.item.unitBadge : '';
      const cBasis = loc ? loc.item.basis : '';

      const card = document.createElement('div');
      card.className = 'tray-record';
      const top = document.createElement('div');
      top.className = 'tray-record-top';
      top.innerHTML = `<strong>${t('trayRecordHead', { day: r.dayNum, title: cTitle, person: cPerson })}</strong><span>${r.points >= 0 ? '+' : ''}${r.points} ${t('pointsUnit')}</span>`;
      const unit = document.createElement('p');
      unit.textContent = t('trayRecordVerdict', {
        unit: cUnit,
        verdict: verdictLabel(r.verdict),
        match: r.correct ? t('trayMatchYes') : t('trayMatchNo')
      });
      const basis = document.createElement('small');
      basis.textContent = cBasis;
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
  if (st.completed && st.verdict === 'approve') return { src: 'assets/map/v11/sign-done.png', text: t('statusArchived') };
  if (st.completed && st.verdict === 'return') return { src: 'assets/map/v11/sign-return.png', text: t('statusReturned') };
  if (c.id === currentCase().id) {
    return {
      src: 'assets/map/v11/sign-active.png',
      text: st.scanned ? t('statusScanning') : t('statusActive')
    };
  }
  return { src: null, text: t('statusPending') };
}

function renderRouteMap() {
  const days = currentDays();
  const graph = $('routeMapGraph');
  graph.replaceChildren();

  days.forEach((d, di) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `route-day-node${di === selectedRouteDay ? ' selected' : ''}`;

    const top = document.createElement('div');
    top.className = 'route-node-top';
    const done = d.cases.filter(c => caseState[c.id].completed).length;
    top.innerHTML = `<span>${t('routeNodeDay', { day: d.dayNum })}</span><span>${done}/${d.cases.length}</span>`;

    const scope = document.createElement('span');
    scope.className = 'route-node-scope';
    const topicPart = d.shortScope.includes('·') ? d.shortScope.split('·').slice(1).join('·').trim() : d.shortScope;
    scope.textContent = `${d.dateLabel} · ${topicPart}`;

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

    if (di < days.length - 1) {
      const conn = document.createElement('img');
      conn.className = 'route-connector';
      conn.src = 'assets/map/v11/dash-line.png';
      conn.alt = '';
      graph.appendChild(conn);
    }
  });

  const selDay = days[selectedRouteDay] || days[0];
  const detail = $('routeDayDetail');
  detail.replaceChildren();

  const heading = document.createElement('h3');
  heading.textContent = t('routeDetailTitle', { day: selDay.dayNum, date: selDay.dateLabel, hint: selDay.scopeHint });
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
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    changeLanguage(btn.getAttribute('data-lang'));
  });
});

function beginSimulation() {
  $('startScreen').classList.add('hidden');
  resetAllGameState();
  gameStarted = true;
  hasActiveSession = true;
  isPaused = false;
  updateStartScreenButtons();
  renderCase(false);
  officeGuide.firstGame();
}

$('beginGameButton').addEventListener('click', () => {
  clearPilotAssessment();
  beginSimulation();
});
$('pilotTestButton').addEventListener('click', () => startPilotAssessment());

$('continueGameButton').addEventListener('click', () => {
  if (!hasActiveSession) return;
  $('startScreen').classList.add('hidden');
  gameStarted = true;
  isPaused = false;
  personState.phaseStart = performance.now();
  updateHUD();
  updateActionButtons();
});

$('inGameMenuButton').addEventListener('click', openPauseMenu);
$('resumeGameButton').addEventListener('click', closePauseMenu);
$('returnMainMenuButton').addEventListener('click', () => {
  $('pauseMainActions').classList.add('hidden');
  $('confirmReturnBox').classList.remove('hidden');
});
$('confirmReturnCancel').addEventListener('click', resetReturnConfirmation);
$('confirmReturnYes').addEventListener('click', () => {
  closePauseMenu();
  gameStarted = false;
  hasActiveSession = true;
  updateStartScreenButtons();
  $('startScreen').classList.remove('hidden');
});

$('approveButton').addEventListener('click', () => submit('approve'));
$('returnButton').addEventListener('click', () => submit('return'));
$('scanButton').addEventListener('click', scanCurrentCase);

$('trayArchive').addEventListener('click', () => openTrayModal('archive'));
$('trayReturn').addEventListener('click', () => openTrayModal('return'));
$('closeTrayModal').addEventListener('click', () => {
  activeTrayModalType = null;
  $('trayOverlay').classList.add('hidden');
});

$('nextButton').addEventListener('click', advanceAfterFeedback);
$('reviewAgainButton').addEventListener('click', () => {
  lastFeedbackState = null;
  $('feedbackOverlay').classList.add('hidden');
});
$('dayEndActionButton').addEventListener('click', handleDayEndAction);

$('rulesButton').addEventListener('click', () => $('rulesOverlay').classList.remove('hidden'));
$('closeRules').addEventListener('click', () => $('rulesOverlay').classList.add('hidden'));

$('phoneButton').addEventListener('click', () => {
  if (isPaused) return;
  const st = currentState();
  if (!st.hintUsed && gameStarted) {
    st.hintUsed = true;
    $('phoneCostHint').textContent = t('phoneCostOpened');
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
  if (isPaused) return;
  toggleNote($('noteDrawer'), $('noteButton'), $('caseNoteInput'));
});

function toggleNote(drawer, button, input) {
  const open = drawer.classList.toggle('hidden') === false;
  button.setAttribute('aria-expanded', String(open));
  if (open) input.focus({preventScroll: true});
}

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
    if (!$('pauseMenuOverlay').classList.contains('hidden')) {
      closePauseMenu();
      return;
    }
    const hadSubOverlay =
      !$('routeOverlay').classList.contains('hidden') ||
      !$('rulesOverlay').classList.contains('hidden') ||
      !$('trayOverlay').classList.contains('hidden') ||
      !$('feedbackOverlay').classList.contains('hidden');

    $('routeOverlay').classList.add('hidden');
    $('rulesOverlay').classList.add('hidden');
    activeTrayModalType = null;
    $('trayOverlay').classList.add('hidden');
    if (!$('feedbackOverlay').classList.contains('hidden')) {
      lastFeedbackState = null;
      $('feedbackOverlay').classList.add('hidden');
    }

    if (!hadSubOverlay && gameStarted && $('startScreen').classList.contains('hidden') && $('dayEndOverlay').classList.contains('hidden')) {
      openPauseMenu();
    }
  }
});

// Baslangic ekrani altinda secili dili uygula ve kaynak tuketmeden ilk sahneyi hazirla
applyStaticTranslations();
renderCase(true);
requestAnimationFrame(animationLoop);
