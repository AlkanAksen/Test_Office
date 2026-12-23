const officeGuide = (() => {
  const key = 'testVeznesi_guideSeen';
  let seen = false;
  try { seen = localStorage.getItem(key) === '1'; } catch { /* session only */ }

  const steps = [
    ['Welcome'], ['Day', '#dayLabel'], ['Route', '#routeButton'],
    ['Time', '.hud-time-group'], ['Score', '#scorePill'], ['Credits', '#hudScanPill'],
    ['Person', '.window-panel'], ['Cards', '#documentList'],
    ['Doc', '.doc-tab', 'Read', '#documentViewer'],
    ['Note', '#noteButton', 'Write', '#noteDrawer'],
    ['Phone', '#phoneButton'], ['Scanner', '#scanButton'],
    ['Scan', '#scanButton', 'Result', '#documentViewer'],
    ['Archive', '#trayArchive'], ['Return', '#trayReturn'], ['Decision', '.stamps'],
    ['Progress', '.progress-card'], ['Ready']
  ];

  function start() {
    const menu = !gameStarted;
    if (!menu) openPauseMenu();
    const dialog = document.createElement('dialog');
    dialog.className = 'guide';
    dialog.setAttribute('aria-labelledby', 'guideTitle');
    dialog.innerHTML = `
      <div class="guide-stage"></div>
      <div class="guide-light"></div>
      <section class="guide-ticket">
        <header><b></b><button class="guide-language"></button><button class="guide-skip"></button></header>
        <div aria-live="polite"><h2 id="guideTitle"></h2><p></p></div>
        <footer><button class="guide-back"></button><button class="guide-next"></button></footer>
      </section>`;
    document.body.append(dialog);
    dialog.showModal();
    const find = selector => dialog.querySelector(selector);
    const stage = find('.guide-stage');
    const ticket = find('section');
    const light = find('.guide-light');
    const next = find('.guide-next');
    let index = 0, done = false, scanning = false, timeout, target;
    const observer = new ResizeObserver(position);
    const viewport = window.visualViewport;

    function position() {
      const w = viewport?.width || innerWidth;
      const h = viewport?.height || innerHeight;
      dialog.style.cssText = `width:${w}px;height:${h}px;left:${viewport?.offsetLeft || 0}px;top:${viewport?.offsetTop || 0}px`;
      stage.style.transform = '';
      ticket.style.maxHeight = (h - 20) + 'px';
      const width = ticket.offsetWidth;
      let x = (w - width) / 2, y = (h - ticket.offsetHeight) / 2;
      light.hidden = !target?.offsetWidth;
      if (!light.hidden) {
        const rect = target.getBoundingClientRect();
        const origin = dialog.getBoundingClientRect();
        const beside = w > rect.width + width + 56;
        if (!beside) ticket.style.maxHeight = Math.max(110, h * .56) + 'px';
        const height = ticket.offsetHeight;
        const space = beside ? h - 32 : h - height - 48;
        const scale = Math.min(1, (w - 26) / rect.width, Math.max(1, space) / rect.height);
        const tw = rect.width * scale, th = rect.height * scale;
        const left = rect.left - origin.left, top = rect.top - origin.top;
        const clamp = (v, max) => Math.max(12, Math.min(v, max - 12));
        let tx = clamp(left, w - tw), ty = clamp(top, h - th);
        if (beside) {
          const right = left + rect.width / 2 < w / 2;
          tx = right ? Math.min(tx, w - tw - width - 36) : Math.max(tx, width + 36);
          x = right ? tx + tw + 24 : tx - width - 24;
          y = clamp(ty + (th - height) / 2, h - height);
        } else {
          const below = top + rect.height / 2 < h / 2;
          ty = below ? Math.min(ty, h - th - height - 36) : Math.max(ty, height + 36);
          y = below ? ty + th + 24 : ty - height - 24;
        }
        stage.style.transform = `translate(${tx-left*scale}px,${ty-top*scale}px) scale(${scale})`;
        light.style.cssText = `left:${tx-5}px;top:${ty-5}px;width:${tw+10}px;height:${th+10}px`;
      }
      ticket.style.left = x + 'px';
      ticket.style.top = y + 'px';
    }

    function render() {
      const [name, selector, result, openedTarget] = steps[index];
      const sample = t('guideSample');
      // cloneNode copies the layout without gameplay listeners. Keep IDs unique.
      const shell = document.querySelector('.shell').cloneNode(true);
      const input = shell.querySelector('textarea');
      input.value = stage.querySelector('textarea')?.value || '';
      const get = id => shell.querySelector('#' + id);
      get('caseTitle').textContent = sample[0].title;
      get('caseUnitBadge').textContent = sample[0].kind;
      get('claimText').textContent = t('guideClaim');
      get('dialogue').textContent = t('guideDialogue');
      get('speakerRole').textContent = t('guideRole');
      get('phoneCostHint').textContent = t('phoneCostHint', {cost: GAME_CONFIG.resources.coordinatorHintTimeCost});
      get('noteDrawer').classList.add('hidden');
      get('noteButton').setAttribute('aria-expanded', 'false');
      get('deskHintBox').classList.add('hidden');
      get('stampResult').classList.add('hidden');
      get('documentList').replaceChildren(...createCardTabs(sample.slice(0,2), new Set(), -1));
      get('cardCountHint').textContent = t('cardCountHintDynamic', {count:2});
      const viewer = get('documentViewer');
      viewer.classList.remove('has-doc');
      const empty = document.createElement('div');
      empty.className = 'empty-view';
      empty.textContent = t('emptyViewerText');
      viewer.replaceChildren(empty);
      if (done && name === 'Doc') displayDocument(viewer, sample[0]);
      if (done && name === 'Scan') displayDocument(viewer, sample[2]);
      if (done && name === 'Note') toggleNote(get('noteDrawer'), get('noteButton'), input);
      get('scanButton').querySelector('small').textContent = t('scanCostSub', {cost:GAME_CONFIG.resources.scanTimeCost});
      const vDoc = get('visitorDoc');
      if (vDoc) {
        vDoc.classList.remove('is-hidden');
        vDoc.style.opacity = '1';
        vDoc.style.transform = 'translate3d(-50%, 0, 0)';
      }
      shell.querySelectorAll('.stamp').forEach(button => button.disabled = false);
      drawFrameToCanvas(get('personCanvas'), currentCase().person, 'idle', ROWS.S, 0, 0);
      target = selector && shell.querySelector(done ? openedTarget : selector);
      shell.querySelectorAll('[id]').forEach(el => el.id = 'guide-' + el.id);
      shell.querySelector('label[for="caseNoteInput"]').htmlFor = input.id;
      stage.replaceChildren(shell);
      const required = Boolean(result && !done && target?.offsetWidth);
      shell.querySelectorAll('button,textarea').forEach(el => {
        el.inert = !(required && el === target && !scanning || done && name === 'Note' && el === input);
      });
      if (required && !scanning) {
        target.classList.add('guide-action');
        target.onclick = () => {
          if (name === 'Scan') {
            scanning = true;
            timeout = setTimeout(() => { scanning = false; done = true; render(); }, 1100);
          } else done = true;
          render();
        };
      }
      if (scanning) target.classList.add('guide-scanning');
      const [title, body] = t('guide' + (scanning ? 'Busy' : done ? result : name));
      ticket.querySelector('h2').textContent = (done ? '✓ ' : '') + title;
      ticket.querySelector('p').textContent = body;
      ticket.querySelector('b').textContent = (index + 1) + ' / ' + steps.length;
      find('.guide-language').textContent = getLang() === 'tr' ? 'EN' : 'TR';
      find('.guide-skip').textContent = t('guideSkip');
      find('.guide-back').textContent = t('guideBack');
      find('.guide-back').disabled = index === 0;
      next.textContent = t(index < steps.length - 1 ? 'guideNext' : menu ? 'guideMenu' : 'guidePlay');
      next.disabled = required;
      ticket.scrollTop = 0;
      observer.disconnect();
      observer.observe(ticket);
      if (target) observer.observe(target);
      position();
      let focus = next;
      if (required) focus = scanning ? find('.guide-skip') : target;
      if (done && name === 'Note') focus = input;
      focus.focus({preventScroll:true});
    }

    function move(delta) {
      clearTimeout(timeout);
      index += delta;
      scanning = done = false;
      stage.replaceChildren();
      render();
    }

    function finish() {
      clearTimeout(timeout);
      observer.disconnect();
      window.removeEventListener('resize', position);
      viewport?.removeEventListener('resize', position);
      viewport?.removeEventListener('scroll', position);
      dialog.close();
      dialog.remove();
      seen = true;
      try { localStorage.setItem(key, '1'); } catch { /* session only */ }
      if (!menu) closePauseMenu();
    }

    dialog.onkeydown = e => e.stopPropagation();
    dialog.oncancel = e => { e.preventDefault(); finish(); };
    find('.guide-skip').onclick = finish;
    find('.guide-language').onclick = () => {
      changeLanguage(getLang() === 'tr' ? 'en' : 'tr');
      render();
    };
    find('.guide-back').onclick = () => move(-1);
    next.onclick = () => index === steps.length - 1 ? finish() : move(1);
    window.addEventListener('resize', position);
    viewport?.addEventListener('resize', position);
    viewport?.addEventListener('scroll', position);
    render();
  }

  document.querySelectorAll('[data-guide]').forEach(button => button.onclick = start);
  return {firstGame() { if (!seen) start(); }};
})();
