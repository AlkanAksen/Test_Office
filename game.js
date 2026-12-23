const GAME_CONFIG = {
  resources: {
    dailyWorkTime: 100,
    dailyScanCredits: 2,
    openDocTimeCost: 3,
    reopenDocTimeCost: 0,
    coordinatorHintTimeCost: 6,
    scanTimeCost: 12,
    scanCreditCost: 1,
    decisionTimeCost: 8,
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
let isTransitioningCase = false;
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

function updateVisitorDocVisual(now) {
  const docEl = $('visitorDoc');
  const canvas = $('personCanvas');
  if (!docEl || !canvas) return;
  const cssScale = (canvas.clientWidth || canvas.width) / canvas.width;

  if (personState.phase === 'gone') {
    docEl.classList.add('is-hidden');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  if (reducedMotion || personState.phase === 'idle' || personState.phase === 'waving') {
    docEl.classList.remove('is-hidden');
    docEl.style.opacity = '1';
    docEl.style.transform = 'translate3d(-50%, 0px, 0) rotate(0deg)';
    return;
  }

  const elapsed = Math.max(0, now - personState.phaseStart);

  if (personState.phase === 'walkIn') {
    const ratio = Math.min(1, elapsed / 950);
    docEl.classList.remove('is-hidden');
    let dx, dy, rot;
    if (ratio < 0.76) {
      dx = Math.round((personState.offsetX - 10) * cssScale);
      const bob = Math.round(Math.sin(ratio * Math.PI * 6) * 1.5);
      dy = Math.round(-14 * cssScale) + bob;
      rot = -8;
    } else {
      const tPlace = (ratio - 0.76) / 0.24;
      dx = Math.round((personState.offsetX - 10) * (1 - tPlace) * cssScale);
      dy = Math.round(-14 * (1 - tPlace) * cssScale);
      rot = Math.round(-8 * (1 - tPlace) * 10) / 10;
    }
    docEl.style.opacity = ratio < 0.06 ? String(Math.min(1, ratio / 0.06)) : '1';
    docEl.style.transform = `translate3d(calc(-50% + ${dx}px), ${dy}px, 0) rotate(${rot}deg)`;
    return;
  }

  if (personState.phase === 'walkOut') {
    const ratio = Math.min(1, elapsed / 620);
    if (ratio >= 1) {
      docEl.classList.add('is-hidden');
      return;
    }
    docEl.classList.remove('is-hidden');
    const tPick = Math.min(1, ratio / 0.22);
    const bob = ratio > 0.22 ? Math.round(Math.sin(ratio * Math.PI * 5) * 1.5) : 0;
    const dx = Math.round((personState.offsetX - 10 * tPick) * cssScale);
    const dy = Math.round(-14 * tPick * cssScale) + bob;
    const rot = Math.round(-8 * tPick * 10) / 10;
    const fade = ratio > 0.86 ? Math.max(0, (1 - ratio) / 0.14) : 1;
    docEl.style.opacity = String(fade);
    docEl.style.transform = `translate3d(calc(-50% + ${dx}px), ${dy}px, 0) rotate(${rot}deg)`;
  }
}

function setPersonAnim(person, phase, onDone) {
  personState.person = person;
  personState.phaseStart = performance.now();
  personState.onDone = onDone || null;
  if (reducedMotion) {
    if (phase === 'walkOut') {
      personState.phase = 'gone';
      personState.anim = 'idle';
      personState.row = ROWS.S;
      personState.offsetX = 0;
      updateVisitorDocVisual(personState.phaseStart);
      if (onDone) onDone();
      return;
    }
    personState.phase = 'idle';
    personState.anim = 'idle';
    personState.row = ROWS.S;
    personState.offsetX = 0;
    updateVisitorDocVisual(personState.phaseStart);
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
  updateVisitorDocVisual(personState.phaseStart);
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
        personState.phase = 'gone';
        updateVisitorDocVisual(now);
        if (cb) cb();
      }
    } else if (personState.phase === 'waving' && elapsed >= 1100) {
      setPersonAnim(personState.person, 'idle');
    }

    if (personState.phase === 'gone') {
      updateVisitorDocVisual(now);
    } else {
      const meta = ANIM[personState.anim];
      const fIdx = reducedMotion ? 0 : Math.floor((now / 1000) * meta.fps) % meta.frames;
      drawFrameToCanvas($('personCanvas'), personState.person, personState.anim, personState.row, fIdx, personState.offsetX, 0.72);
      updateVisitorDocVisual(now);
    }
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

function globalCaseNumber(dIdx = dayIdx, cIdx = caseIdx) {
  const days = currentDays();
  let offset = 0;
  for (let i = 0; i < dIdx && i < days.length; i++) {
    offset += days[i].cases.length;
  }
  return offset + cIdx + 1;
}

function refreshRenderedViewOnLangSwitch() {
  const d = currentDay();
  const item = currentCase();
  const st = currentState();
  const cards = currentCards();

  const globalNum = globalCaseNumber();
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
  if (!gameStarted || isPaused || isAnimatingAction || isTransitioningCase) return;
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
  isTransitioningCase = false;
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

function areMandatoryCardsRead() {
  const mandatoryCount = currentCase().documents.length;
  for (let i = 0; i < mandatoryCount; i++) {
    if (!opened.has(i)) return false;
  }
  return true;
}

function isInteractionLocked() {
  return isAnimatingAction || isTransitioningCase || currentState().completed;
}

function canSubmitDecision() {
  const st = currentState();
  if (!gameStarted || isInteractionLocked() || !areMandatoryCardsRead()) return false;
  if (st.scanned) {
    const scanIdx = currentCards().length - 1;
    if (!opened.has(scanIdx) && remainingTime >= GAME_CONFIG.resources.openDocTimeCost) return false;
  }
  return true;
}

function updateActionButtons() {
  const cards = currentCards();
  const st = currentState();
  const mandatoryRead = areMandatoryCardsRead();
  const locked = isInteractionLocked();
  const canDecide = canSubmitDecision();

  $('approveButton').disabled = !canDecide;
  $('returnButton').disabled = !canDecide;

  const canScan = !locked && mandatoryRead && !st.scanned && scanCredits >= GAME_CONFIG.resources.scanCreditCost && remainingTime >= GAME_CONFIG.resources.scanTimeCost;
  $('scanButton').disabled = !canScan;
  if (st.scanned) {
    $('scanButton').querySelector('small').textContent = t('scanDoneSub');
  } else if (scanCredits < GAME_CONFIG.resources.scanCreditCost) {
    $('scanButton').querySelector('small').textContent = t('scanNoCreditsSub');
  } else if (remainingTime < GAME_CONFIG.resources.scanTimeCost) {
    $('scanButton').querySelector('small').textContent = t('scanNoTimeSub');
  } else {
    $('scanButton').querySelector('small').textContent = t('scanCostSub', { cost: GAME_CONFIG.resources.scanTimeCost });
  }

  const phoneBtn = $('phoneButton');
  if (st.hintUsed) {
    phoneBtn.disabled = false;
    $('phoneCostHint').textContent = t('phoneCostOpened');
  } else if (gameStarted && (locked || remainingTime < GAME_CONFIG.resources.coordinatorHintTimeCost)) {
    phoneBtn.disabled = true;
    $('phoneCostHint').textContent = t('scanNoTimeSub');
  } else {
    phoneBtn.disabled = false;
    $('phoneCostHint').textContent = t('phoneCostHint', { cost: GAME_CONFIG.resources.coordinatorHintTimeCost });
  }

  document.querySelectorAll('#documentList .doc-tab').forEach((b, i) => {
    const doc = cards[i];
    const blockOptional = Boolean(doc && doc.isNewScan && !opened.has(i) && gameStarted && remainingTime < GAME_CONFIG.resources.openDocTimeCost);
    b.disabled = blockOptional;
    b.title = blockOptional ? t('scanNoTimeSub') : '';
  });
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
  isTransitioningCase = false;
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

  const globalNum = globalCaseNumber();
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
    if (onSelect) {
      const blockOptional = Boolean(doc.isNewScan && !readCards.has(n) && gameStarted && remainingTime < GAME_CONFIG.resources.openDocTimeCost);
      b.disabled = blockOptional;
      if (blockOptional) b.title = t('scanNoTimeSub');
      b.addEventListener('click', () => onSelect(n));
    }
    return b;
  });
}

function openDocument(n) {
  if (isPaused || isAnimatingAction || isTransitioningCase) return;
  const cards = currentCards();
  const doc = cards[n];
  if (!doc) return;

  const isFirstOpen = !opened.has(n);
  if (isFirstOpen) {
    if (doc.isNewScan && gameStarted && remainingTime < GAME_CONFIG.resources.openDocTimeCost) {
      return;
    }
    opened.add(n);
    if (gameStarted && remainingTime > 0) {
      consumeTime(GAME_CONFIG.resources.openDocTimeCost);
    }
  } else if (gameStarted && GAME_CONFIG.resources.reopenDocTimeCost > 0) {
    consumeTime(GAME_CONFIG.resources.reopenDocTimeCost);
  }
  renderOpenedCardContent(doc, n);
  updateActionButtons();
}

function renderOpenedCardContent(doc, n) {
  activeDocIdx = n;
  const typeInfo = currentCardTypes()[doc.type];
  document.querySelectorAll('#documentList .doc-tab').forEach((b, i) => {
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
  if (!gameStarted || isInteractionLocked() || st.scanned) return;
  if (!areMandatoryCardsRead()) return;
  if (scanCredits < GAME_CONFIG.resources.scanCreditCost || remainingTime < GAME_CONFIG.resources.scanTimeCost) return;

  isAnimatingAction = true;
  updateActionButtons();

  scanCredits -= GAME_CONFIG.resources.scanCreditCost;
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
      renderCardTabs(cards);
      if (activeDocIdx >= 0 && cards[activeDocIdx]) {
        renderOpenedCardContent(cards[activeDocIdx], activeDocIdx);
      }

      $('scanButton').classList.remove('active');
      setDispatchStatus('dispatchScanned', { title: cards[newIdx].title });
      isAnimatingAction = false;
      updateHUD();
      updateActionButtons();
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

  const savedNote = typeof st.note === 'string' && st.note.trim().length > 0
    ? st.note.replace(/^\s+|\s+$/g, '')
    : '';

  const record = {
    id: item.id,
    dayNum: currentDay().dayNum,
    verdict,
    correct: verdict === item.finalCorrect,
    points: st.pointsEarned,
    note: savedNote
  };

  if (verdict === 'approve') {
    const existingIdx = archiveRecords.findIndex(r => r.id === item.id);
    if (existingIdx >= 0) archiveRecords[existingIdx] = record;
    else archiveRecords.push(record);
    setDispatchStatus('dispatchArchived');
  } else {
    const existingIdx = returnRecords.findIndex(r => r.id === item.id);
    if (existingIdx >= 0) returnRecords[existingIdx] = record;
    else returnRecords.push(record);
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
  $('reviewAgainButton').classList.toggle('hidden', right);

  const isLastOfDay = caseIdx >= currentDay().cases.length - 1;
  $('nextButton').textContent = (remainingTime <= 0 || isLastOfDay)
    ? t('feedbackNextDayEnd')
    : t('feedbackNextCase');
}

function submit(verdict) {
  if (isPaused || !canSubmitDecision()) return;
  const item = currentCase();
  const st = currentState();
  st.note = $('caseNoteInput').value;

  isAnimatingAction = true;
  updateActionButtons();

  if (!st.timeChargedForDecision) {
    st.timeChargedForDecision = true;
    if (remainingTime > 0) {
      consumeTime(GAME_CONFIG.resources.decisionTimeCost);
    }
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

  const finishDay = reason => {
    if (!reducedMotion) {
      setPersonAnim(item.person, 'walkOut', null);
    } else {
      personState.phase = 'gone';
      updateVisitorDocVisual(performance.now());
    }
    showDayEndScreen(reason);
  };

  if (caseIdx >= currentDay().cases.length - 1) {
    finishDay('completed');
    return;
  }

  if (remainingTime <= 0) {
    finishDay('timeOut');
    return;
  }

  if (!reducedMotion) {
    isTransitioningCase = true;
    updateActionButtons();
    setPersonAnim(item.person, 'walkOut', () => {
      isTransitioningCase = false;
      caseIdx++;
      renderCase(false);
    });
  } else {
    personState.phase = 'gone';
    updateVisitorDocVisual(performance.now());
    caseIdx++;
    renderCase(false);
  }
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
      const cDate = loc ? loc.day.dateLabel : '';

      const card = document.createElement('div');
      card.className = 'tray-record';
      const top = document.createElement('div');
      top.className = 'tray-record-top';
      const head = document.createElement('strong');
      head.textContent = t('trayRecordHead', { day: r.dayNum, title: cTitle, person: cPerson });
      const pts = document.createElement('span');
      pts.textContent = `${r.points >= 0 ? '+' : ''}${r.points} ${t('pointsUnit')}`;
      top.append(head, pts);

      const meta = document.createElement('div');
      meta.className = 'tray-record-meta';
      const empLine = document.createElement('span');
      empLine.textContent = t('trayMetaEmployee', { person: cPerson, unit: cUnit });
      const decLine = document.createElement('span');
      decLine.textContent = t('trayMetaDecision', {
        verdict: verdictLabel(r.verdict),
        match: r.correct ? t('trayMatchYes') : t('trayMatchNo'),
        date: cDate
      });
      meta.append(empLine, decLine);

      const basis = document.createElement('small');
      basis.textContent = cBasis;
      card.append(top, meta, basis);

      const noteText = typeof r.note === 'string' && r.note.trim().length > 0 ? r.note : '';
      if (noteText) {
        const noteBox = document.createElement('div');
        noteBox.className = 'tray-record-note';
        const noteTitle = document.createElement('strong');
        noteTitle.textContent = t('trayNoteHeading');
        const noteBody = document.createElement('p');
        noteBody.textContent = noteText;
        noteBox.append(noteTitle, noteBody);
        card.appendChild(noteBox);
      }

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
    if (isInteractionLocked() || remainingTime < GAME_CONFIG.resources.coordinatorHintTimeCost) {
      updateActionButtons();
      return;
    }
    st.hintUsed = true;
    consumeTime(GAME_CONFIG.resources.coordinatorHintTimeCost);
    $('deskHint').textContent = currentCase().hint;
    $('deskHintBox').classList.remove('hidden');
    drawClaraPortrait();
    updateActionButtons();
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
