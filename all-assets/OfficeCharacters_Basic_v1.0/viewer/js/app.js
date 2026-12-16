// Office Characters Viewer: browse the 36 ready-made characters, play every clip in 8 directions, compare colour
// variants or the whole cast, and export PNG / GIF / sprite sheets (any scale) / a whole character as a ZIP.
// Pixels come from the shipped 1x sheets (base64 in data/*.js); bigger scales are nearest-neighbour.
(function () {
  const CH = window.CV_INDEX.chars
  const W = 84, H = 124, DIRS = ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE']   // sheet rows, clockwise
  const PALS = ['a', 'b', 'c']
  const CLIP_ORDER = ['still', 'idle', 'walk', 'waving', 'drinking', 'idle_holding', 'walk_holding']
  const CLIP_NAME = { still: 'Still', idle: 'Idle', walk: 'Walk', waving: 'Waving', drinking: 'Drinking', idle_holding: 'Idle holding mug', walk_holding: 'Walk holding mug' }
  const SCALES = [1, 2, 3, 4, 6, 8]
  const BGS = ['#3a3e48', '#d9c9a3', '#6f9a5a', '#ffffff', 'checker']
  const $ = (id) => document.getElementById(id)
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); for (const k of kids) e.append(k); return e }
  const ICON = {
    play: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M80 40v176l144-88z"/></svg>',
    pause: '<svg viewBox="0 0 256 256" fill="currentColor"><rect x="56" y="40" width="48" height="176" rx="8"/><rect x="152" y="40" width="48" height="176" rx="8"/></svg>',
  }
  const chip = (label, on, onClick, sm = true) => { const b = el('button', { className: 'chip' + (sm ? ' sm' : '') + (on ? ' on' : ''), textContent: label }); b.onclick = onClick; return b }
  const dot = (hex, on, onClick, title) => { const b = el('button', { className: 'dot' + (on ? ' on' : ''), title }); b.style.background = '#' + hex; b.onclick = onClick; return b }

  // ------------------------------------------------------------------ data
  const CV = (window.CV = { waits: {}, got: {}, add(k, o) { this.got[k] = o; for (const f of this.waits[k] ?? []) f(o); delete this.waits[k] } })
  function loadScript(key, path) {
    if (CV.got[key]) return Promise.resolve(CV.got[key])
    return new Promise((res, rej) => {
      const first = !CV.waits[key]
      ;(CV.waits[key] ??= []).push(res)
      if (!first) return
      const s = el('script', { src: path })
      s.onload = () => s.remove()
      s.onerror = () => { delete CV.waits[key]; rej(new Error('Missing data file: ' + path)) }
      document.head.appendChild(s)
    })
  }
  const cache = new Map(), inflight = new Map()
  let cacheBytes = 0
  async function sheet(ci, p, clip) {                    // decoded 1x sheet {w, data}
    const k = `${CH[ci].name}_${p}/${clip}`
    let A = cache.get(k)
    if (A) { cache.delete(k); cache.set(k, A); return A }
    if (!inflight.has(k))
      inflight.set(k, (async () => {
        const b64 = clip === 'still' ? CH[ci].palettes[p].still : (await loadScript(`${CH[ci].name}_${p}`, `data/${CH[ci].name}_${p}.js`))[clip]
        if (!b64) throw new Error(`No ${clip} sheet for ${CH[ci].name} ${p}`)
        const img = await PNGX.decodePNG(PNGX.b64(b64))
        const a = { w: img.w, data: img.data }
        cache.set(k, a); cacheBytes += a.data.length; inflight.delete(k)
        while (cacheBytes > 250e6 && cache.size > 16) { const [ok, oa] = cache.entries().next().value; cache.delete(ok); cacheBytes -= oa.data.length }
        return a
      })())
    return inflight.get(k)
  }
  const clipOf = (c, clip) => (clip === 'still' || c.animations[clip] ? clip : c.animations[clip.replace('_holding', '')] ? clip.replace('_holding', '') : 'idle')
  const nFrames = (c, clip) => (clip === 'still' ? 1 : c.animations[clip].frames)
  const fpsOf = (c, clip) => (clip === 'still' ? 4 : c.animations[clip].fps)
  async function getFrame(ci, p, clip, f, view) {         // one 84x124 RGBA frame
    const c = CH[ci], cl = clipOf(c, clip), A = await sheet(ci, p, cl), out = new Uint8Array(W * H * 4)
    const fx = (f % nFrames(c, cl)) * W
    for (let y = 0; y < H; y++) { const s = ((view * H + y) * A.w + fx) * 4; out.set(A.data.subarray(s, s + W * 4), y * W * 4) }
    return out
  }

  // ------------------------------------------------------------------ state
  const S = { ci: 0, pal: 'a', mode: 'single', clip: 'idle', view: 0, t: 0, playing: true, speed: 1, bg: BGS[0], q: '',
    png: { scale: 4, transparent: true }, gif: { what: 'anim', scale: 4, transparent: false }, sheet: { scale: 2 },
    zip: { scales: new Set([1, 2]), all: false, gif: true } }
  const main = () => CH[S.ci]
  const mainClip = () => clipOf(main(), S.clip)
  const frameAt = (c, clip, t) => (clip === 'still' ? 0 : Math.floor((t * fpsOf(c, clip)) / 1000) % nFrames(c, clip))
  function tiles() {
    if (S.mode === 'colours') return { cols: 3, list: PALS.map((p) => ({ ci: S.ci, p })) }
    if (S.mode === 'cast') return { cols: 6, list: CH.map((_, ci) => ({ ci, p: S.pal })) }
    return { cols: 1, list: [{ ci: S.ci, p: S.pal }] }
  }
  // the whole stage as one image: tiles in a grid, each at its own frame of the clip
  // Single keeps the full 84x124 frame; the multi views crop every tile to the box all poses fit in, so they read bigger
  const CROP = { x: 17, y: 32, w: 50, h: 76 }, GAP = 8
  async function composite(clip, frameOf, view) {
    const { cols, list } = tiles(), multi = list.length > 1
    const cw = multi ? CROP.w : W, chh = multi ? CROP.h : H, cx = multi ? CROP.x : 0, cy = multi ? CROP.y : 0, gap = multi ? GAP : 0
    const rows = Math.ceil(list.length / cols), w = cols * cw + (cols - 1) * gap, h = rows * chh + (rows - 1) * gap, out = new Uint8Array(w * h * 4)
    for (let k = 0; k < list.length; k++) {
      const { ci, p } = list[k], fr = await getFrame(ci, p, clip, frameOf(CH[ci]), view)
      const ox = (k % cols) * (cw + gap), oy = Math.floor(k / cols) * (chh + gap)
      for (let y = 0; y < chh; y++) out.set(fr.subarray(((cy + y) * W + cx) * 4, ((cy + y) * W + cx + cw) * 4), ((oy + y) * w + ox) * 4)
    }
    return { data: out, w, h }
  }
  const nowFrame = (c) => frameAt(c, clipOf(c, S.clip), S.t)

  // ------------------------------------------------------------------ left: character list
  const thumbs = new Map()
  async function thumb(ci, p) {
    const k = ci + p
    if (thumbs.has(k)) return thumbs.get(k)
    const fr = await getFrame(ci, p, 'still', 0, 7)        // SE still, cropped to the drawn pixels
    let x0 = W, y0 = H, x1 = 0, y1 = 0
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (fr[(y * W + x) * 4 + 3] > 0) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
    const c = el('canvas', { width: x1 - x0 + 1, height: y1 - y0 + 1 })
    const full = new ImageData(new Uint8ClampedArray(fr.buffer), W, H)
    c.getContext('2d').putImageData(full, -x0, -y0)
    thumbs.set(k, c)
    return c
  }
  async function buildList() {
    const q = S.q.trim().toLowerCase()
    const lis = []
    for (let ci = 0; ci < CH.length; ci++) {
      const c = CH[ci]
      if (q && !(c.name + ' ' + c.role).toLowerCase().includes(q)) continue
      const cv = el('canvas', { width: 44, height: 44, className: 'pixelated' })
      const li = el('li', { className: ci === S.ci ? 'on' : '' }, cv, el('span', { className: 'cn' }, el('b', { textContent: c.name }), el('small', { textContent: c.role })))
      for (const p of PALS) li.append(dot(c.palettes[p].dot, ci === S.ci && p === S.pal, (ev) => { ev.stopPropagation(); pick(ci, p) }, `${c.name} – colour ${p.toUpperCase()}`))
      li.onclick = () => pick(ci, ci === S.ci ? S.pal : 'a')
      li.dataset.ci = ci
      lis.push(li)
      thumb(ci, ci === S.ci ? S.pal : 'a').then((t) => {
        const g = cv.getContext('2d'), s = Math.max(1, Math.floor(Math.min(44 / t.width, 44 / t.height)))
        g.imageSmoothingEnabled = false
        g.drawImage(t, Math.floor((44 - t.width * s) / 2), Math.floor((44 - t.height * s) / 2), t.width * s, t.height * s)
      })
    }
    $('list').replaceChildren(...lis)
    if (!lis.length) $('list').append(el('li', { style: 'cursor:default;color:var(--faint);padding:8px', textContent: 'No character matches.' }))
  }
  function pick(ci, p) {
    S.ci = ci; S.pal = p
    buildList(); buildClips(); buildFacts(); buildOptions(); render()
    $('list').querySelector('li.on')?.scrollIntoView({ block: 'nearest' })
  }

  // ------------------------------------------------------------------ controls
  function buildModes() {
    const m = [['single', 'Single'], ['colours', 'Colour variants'], ['cast', 'Whole cast']]
    $('modes').replaceChildren(...m.map(([k, l]) => chip(l, S.mode === k, () => { S.mode = k; buildModes(); buildClips(); buildOptions(); render() }, false)))
  }
  function buildClips() {
    const c = main(), have = CLIP_ORDER.filter((k) => k === 'still' || c.animations[k])
    const list = S.mode === 'cast' ? CLIP_ORDER : have
    if (!list.includes(S.clip)) S.clip = 'idle'
    $('clip').replaceChildren(...list.map((k) => el('option', { value: k, selected: k === S.clip,
      textContent: k === 'still' ? 'Still (base pose)' : c.animations[k] ? `${CLIP_NAME[k]} · ${c.animations[k].frames} frames · ${c.animations[k].fps} fps` : CLIP_NAME[k] })))
  }
  function buildSpeed() {
    $('speed').replaceChildren(...[[0.5, '½×'], [1, '1×'], [2, '2×']].map(([v, l]) => chip(l, S.speed === v, () => { S.speed = v; buildSpeed() })))
  }
  function setBg(c) {
    S.bg = c
    $('stage').classList.toggle('checker', c === 'checker')
    $('stage').style.background = c === 'checker' ? '' : c
    $('bgs').replaceChildren(...BGS.map((x) => { const b = el('button', { className: 'bgdot' + (x === 'checker' ? ' chk' : '') + (x === c ? ' on' : ''), title: x === 'checker' ? 'Transparent' : 'Background' }); if (x !== 'checker') b.style.background = x; b.onclick = () => setBg(x); return b }))
    buildOptions()
  }
  function bgLabel(on, set) {
    if (S.bg === 'checker') return [chip('transparent', true, () => {})]
    const cur = chip(S.bg === 'checker' ? 'stage (transparent)' : 'stage colour', !on, () => set(false))
    if (S.bg !== 'checker') cur.prepend(el('span', { style: `display:inline-block;width:8px;height:8px;border-radius:99px;margin-right:4px;vertical-align:middle;background:${S.bg}` }))
    return [cur, chip('transparent', on, () => set(true))]
  }
  function buildOptions() {
    const P = S.png, G = S.gif, Z = S.zip
    $('pScale').replaceChildren(...SCALES.map((k) => chip(k + '×', P.scale === k, () => { P.scale = k; buildOptions() })))
    $('pBg').replaceChildren(...bgLabel(P.transparent, (v) => { P.transparent = v; buildOptions() }))
    const still = mainClip() === 'still'
    if (still && G.what !== 'turn') G.what = 'turn'
    if (S.mode !== 'single' && G.what === 'all8') G.what = 'anim'
    const opts = [['anim', `Animation · ${DIRS[S.view]}`], ['all8', 'All 8 directions'], ['turn', 'Turn around']]
    $('gWhat').replaceChildren(...opts.map(([k, l]) => { const b = chip(l, G.what === k, () => { G.what = k; buildOptions() })
      if ((still && k !== 'turn') || (k === 'all8' && S.mode !== 'single')) { b.disabled = true; b.style.opacity = .4 }
      return b }))
    $('gScale').replaceChildren(...SCALES.map((k) => chip(k + '×', G.scale === k, () => { G.scale = k; buildOptions() })))
    $('gBg').replaceChildren(...bgLabel(G.transparent, (v) => { G.transparent = v; buildOptions() }))
    $('sScale').replaceChildren(...SCALES.map((k) => chip(k + '×', S.sheet.scale === k, () => { S.sheet.scale = k; buildOptions() })))
    $('zScales').replaceChildren(...SCALES.map((k) => chip(k + '×', Z.scales.has(k), () => { Z.scales.has(k) ? Z.scales.delete(k) : Z.scales.add(k); buildOptions() })))
    $('zPal').replaceChildren(chip('this one (' + S.pal.toUpperCase() + ')', !Z.all, () => { Z.all = false; buildOptions() }), chip('all 3', Z.all, () => { Z.all = true; buildOptions() }))
    $('zExtra').replaceChildren(chip('GIF previews', Z.gif, () => { Z.gif = !Z.gif; buildOptions() }))
    $('sheetBtn').textContent = `Download ${CLIP_NAME[mainClip()].toLowerCase()} sheet (.png + .json)`
    $('zipBtn').lastChild.textContent = ` Download ${main().name}.zip`
  }
  function buildFacts() {
    const c = main(), pretty = (v) => v.replace(/^[A-Za-z]+_/, '').replace(/([a-z])([A-Z])/g, '$1 $2')
    const rows = [['Role', c.role], ['Body', c.body === 'F' ? 'F (narrow)' : 'M (broad)'], ['Head', c.head], ['Expression', c.expression]]
    for (const [k, v] of Object.entries(c.parts)) if (!['body', 'head'].includes(k)) rows.push([k[0].toUpperCase() + k.slice(1), Array.isArray(v) ? v.map(pretty).join(', ') : pretty(v)])
    rows.push(['Frame', `${W} × ${H} px (1×)`], ['Clips', `${1 + Object.keys(c.animations).length}, 8 directions each`])
    $('facts').replaceChildren(...rows.flatMap(([k, v]) => [el('span', { textContent: k }), el('span', { textContent: v })]))
  }

  // ------------------------------------------------------------------ preview
  const view = $('view'), vctx = view.getContext('2d')
  const strip = DIRS.map((d, v) => {
    const c = el('canvas', { width: W, height: H, className: 'pixelated' })
    const b = el('button', { title: d }, c, el('span', { className: 'vn', textContent: d }))
    b.onclick = () => { S.view = v; buildOptions(); render() }
    $('strip').append(b)
    return { c, b }
  })
  const toImage = (rgba, w, h) => new ImageData(new Uint8ClampedArray(rgba.buffer, rgba.byteOffset, rgba.length), w, h)
  function fit() {
    const box = view.parentElement, cs = getComputedStyle(box)
    const bw = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), bh = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
    const s = Math.max(1, Math.floor(Math.min(bh / view.height, bw / view.width)))
    view.style.width = view.width * s + 'px'; view.style.height = view.height * s + 'px'
  }
  let busy = false, again = false, shown = ''
  async function render() {
    if (busy) { again = true; return }
    busy = true
    try {
      do {
        again = false
        const clip = S.clip, t = S.t, v = S.view
        const img = await composite(clip, (c) => frameAt(c, clipOf(c, clip), t), v)
        if (view.width !== img.w || view.height !== img.h) { view.width = img.w; view.height = img.h; fit() }
        vctx.putImageData(toImage(img.data, img.w, img.h), 0, 0)
        const c = main(), f = nowFrame(c)
        for (let k = 0; k < 8; k++) {
          const g = strip[k].c.getContext('2d')
          g.putImageData(toImage(await getFrame(S.ci, S.pal, clip, f, k), W, H), 0, 0)
          strip[k].b.classList.toggle('on', k === v)
        }
        $('dir').textContent = DIRS[v]
        const mc = mainClip()
        $('fcount').textContent = mc === 'still' ? '–' : `${f + 1}/${nFrames(c, mc)}`
        shown = `${S.ci}${S.pal}${S.mode}${clip}${v}${f}`
      } while (again)
      if ($('status').classList.contains('err')) { $('status').textContent = ''; $('status').classList.remove('err') }
    } catch (err) { status('err', err.message); console.error(err) } finally { busy = false }
  }
  let last = performance.now()
  function tick(now) {
    const dt = Math.min(100, now - last); last = now
    if (S.playing && mainClip() !== 'still') {
      S.t += dt * S.speed
      const key = `${S.ci}${S.pal}${S.mode}${S.clip}${S.view}${nowFrame(main())}`
      if (key !== shown) render()
    }
    requestAnimationFrame(tick)
  }
  function setPlaying(p) {
    S.playing = p
    $('play').innerHTML = p ? ICON.pause : ICON.play
    $('play').title = p ? 'Pause (space)' : 'Play (space)'
    $('step').hidden = p || mainClip() === 'still'
  }
  function status(kind, text) { $('status').textContent = text; $('status').classList.toggle('err', kind === 'err') }

  // ------------------------------------------------------------------ export helpers
  function upscale(src, w, h, s) {
    if (s === 1) return src
    const out = new Uint8Array(w * s * h * s * 4), u32 = new Uint32Array(out.buffer), s32 = new Uint32Array(src.buffer, src.byteOffset, w * h)
    for (let y = 0; y < h * s; y++) { const sy = ((y / s) | 0) * w, oy = y * w * s; for (let x = 0; x < w * s; x++) u32[oy + x] = s32[sy + ((x / s) | 0)] }
    return out
  }
  const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const bgFor = (transparent) => (transparent || S.bg === 'checker' ? null : rgbOf(S.bg))
  function flatten(data, bg) {                           // opaque copy on a background colour
    if (!bg) return data
    const out = new Uint8Array(data.length)
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) { out[i] = bg[0]; out[i + 1] = bg[1]; out[i + 2] = bg[2] } else { out[i] = data[i]; out[i + 1] = data[i + 1]; out[i + 2] = data[i + 2] }
      out[i + 3] = 255
    }
    return out
  }
  function download(bytes, name, type) {
    const a = el('a', { href: URL.createObjectURL(bytes instanceof Blob ? bytes : new Blob([bytes], { type })), download: name })
    document.body.append(a); a.click(); a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 60000)
  }
  function stageName() {
    const c = main(), clip = S.clip
    const who = S.mode === 'cast' ? `cast_${S.pal}` : S.mode === 'colours' ? `${c.name}_colours` : `${c.name}_${S.pal}`
    return `${who}_${clip}`
  }
  const countColours = (frames) => { const s = new Set(); for (const f of frames) for (let i = 0; i < f.length; i += 4) if (f[i + 3] >= 128) s.add((f[i] << 16) | (f[i + 1] << 8) | f[i + 2]); return s.size }

  async function stagePng() {
    const P = S.png, t = S.t, img = await composite(S.clip, (c) => frameAt(c, clipOf(c, S.clip), t), S.view)
    const data = flatten(upscale(img.data, img.w, img.h, P.scale), bgFor(P.transparent))
    const f = nowFrame(main())
    return { png: await PNGX.encodePNG(data, img.w * P.scale, img.h * P.scale), name: `${stageName()}_${DIRS[S.view]}${mainClip() === 'still' ? '' : '_f' + f}_x${P.scale}.png`, w: img.w * P.scale, h: img.h * P.scale }
  }
  async function exportPng(opts = {}) {
    const r = await stagePng()
    if (opts.returnBytes) return r.png
    download(r.png, r.name, 'image/png')
    status('', `${r.name} · ${r.w}×${r.h}`)
  }
  async function copyPng() {
    try {
      const r = await stagePng()
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': new Blob([r.png], { type: 'image/png' }) })])
      status('', `Copied ${r.w}×${r.h} PNG. Paste it in your editor.`)
    } catch (err) { status('err', 'This browser did not allow copying an image here: use Download PNG. (' + err.message + ')') }
  }

  async function exportGif(opts = {}) {
    const G = S.gif, btn = $('gifBtn')
    btn.disabled = true
    try {
      const out = []
      let w, h, delay, what = G.what
      if (what === 'turn') {
        for (let k = 0; k < 8; k++) { const im = await composite('still', () => 0, (S.view + k) % 8); out.push(im.data); w = im.w; h = im.h }
        delay = 250
      } else {
        const list = tiles().list, clip = S.clip
        const n = Math.max(...list.map(({ ci }) => nFrames(CH[ci], clipOf(CH[ci], clip))))
        for (let f = 0; f < n; f++) {
          if (what === 'all8') {
            const row = []
            for (let v = 0; v < 8; v++) row.push(await getFrame(S.ci, S.pal, clip, f, v))
            const s = GifEnc.sideBySide(row, W, H, 4); out.push(s.data); w = s.w; h = s.h
          } else { const im = await composite(clip, () => f, S.view); out.push(im.data); w = im.w; h = im.h }
        }
        delay = 1000 / fpsOf(main(), mainClip())
      }
      const nc = countColours(out)
      const gif = GifEnc.encodeGif(out, w, h, { delay, scale: G.scale, background: bgFor(G.transparent), loop: true })
      if (opts.returnBytes) return { gif, colours: nc }
      const name = `${stageName()}${what === 'turn' ? '_turn' : what === 'all8' ? '_8dirs' : '_' + DIRS[S.view]}_x${G.scale}.gif`
      download(gif, name, 'image/gif')
      status('', `${name} · ${w * G.scale}×${h * G.scale} · ${out.length} frames · ${(gif.length / 1024).toFixed(0)} KB` +
        (nc > 255 ? ` · GIFs hold 255 colours: ${nc - 255} rare colours were rounded to the nearest one (PNG keeps them all)` : ''))
    } catch (err) { status('err', 'GIF failed: ' + err.message); console.error(err) } finally { btn.disabled = false }
  }

  // sprite sheet + Aseprite JSON, same layout as characters/<Name>/<colour>/<scale>x/
  async function sheetFiles(ci, p, clip, scale) {
    const c = CH[ci], nf = nFrames(c, clip), fw = W * scale, fh = H * scale, sw = fw * nf, sh = fh * 8
    const A = await sheet(ci, p, clip)
    const big = upscale(A.data, A.w, H * 8, scale)
    const png = await PNGX.encodePNG(big, sw, sh)
    const list = [], tags = []
    DIRS.forEach((d, r) => {
      for (let f = 0; f < nf; f++)
        list.push({ filename: `${clip}_${d}_${f}`, frame: { x: f * fw, y: r * fh, w: fw, h: fh }, rotated: false, trimmed: false,
          spriteSourceSize: { x: 0, y: 0, w: fw, h: fh }, sourceSize: { w: fw, h: fh }, duration: clip === 'still' ? 1000 : Math.round(1000 / fpsOf(c, clip)) })
      tags.push({ name: d, from: r * nf, to: r * nf + nf - 1, direction: 'forward' })
    })
    const json = JSON.stringify({ frames: list, meta: { app: 'https://www.aseprite.org/', version: '1.3', image: clip + '.png', format: 'RGBA8888',
      size: { w: sw, h: sh }, scale: String(scale), frameTags: tags } }, null, 1) + '\n'
    return { png, json }
  }
  async function exportSheet() {
    const btn = $('sheetBtn'), clip = mainClip(), s = S.sheet.scale, c = main()
    btn.disabled = true
    try {
      const { png, json } = await sheetFiles(S.ci, S.pal, clip, s), dir = `${c.name}_${S.pal}_${clip}_${s}x`
      const zip = ZipWriter(); zip.add(`${dir}/${clip}.png`, png); zip.add(`${dir}/${clip}.json`, json)
      download(zip.blob(), dir + '.zip')
      status('', `${dir}.zip · ${W * s * nFrames(c, clip)}×${H * s * 8} sheet + JSON`)
    } catch (err) { status('err', 'Sheet failed: ' + err.message); console.error(err) } finally { btn.disabled = false }
  }
  function characterJson(c, p, scales) {
    return JSON.stringify({ name: c.name, role: c.role, palette: p, body: c.body, head: c.head, expression: c.expression, parts: c.parts,
      frame: c.frame, scales, rows: c.rows, animations: c.animations, default_clips: c.default_clips }, null, 1) + '\n'
  }
  async function exportZip(opts = {}) {
    const Z = S.zip, btn = $('zipBtn'), bar = $('bar'), c = main(), ci = S.ci
    const scales = [...Z.scales].sort((a, b) => a - b), pals = Z.all ? PALS : [S.pal]
    if (!scales.length) { status('err', 'Pick at least one scale.'); return }
    btn.disabled = true
    try {
      const zip = ZipWriter(), clips = ['still', ...Object.keys(c.animations)], total = pals.length * clips.length
      let done = 0
      for (const p of pals) {
        for (const clip of clips) {
          for (const s of scales) {
            const { png, json } = await sheetFiles(ci, p, clip, s)
            zip.add(`${c.name}/${p}/${s}x/${clip}.png`, png); zip.add(`${c.name}/${p}/${s}x/${clip}.json`, json)
          }
          if (Z.gif && clip !== 'still') {
            const fr = []; for (let f = 0; f < nFrames(c, clip); f++) fr.push(await getFrame(ci, p, clip, f, 0))
            zip.add(`${c.name}/${p}/gifs/${clip}_S.gif`, GifEnc.encodeGif(fr, W, H, { delay: 1000 / fpsOf(c, clip), scale: 2, loop: true }))
          }
          bar.style.width = (100 * ++done / total).toFixed(1) + '%'
          await new Promise(requestAnimationFrame)
        }
        zip.add(`${c.name}/${p}/character.json`, characterJson(c, p, scales))
      }
      if (opts.returnBlob) return zip.blob()
      download(zip.blob(), `${c.name}${Z.all ? '' : '_' + S.pal}.zip`)
      status('', `${c.name}${Z.all ? '' : '_' + S.pal}.zip · ${zip.count} files · scales ${scales.join(', ')}×`)
    } catch (err) { status('err', 'Export failed: ' + err.message); console.error(err) } finally { btn.disabled = false; setTimeout(() => (bar.style.width = '0'), 1500) }
  }

  // ------------------------------------------------------------------ wire up
  function turn(d) { S.view = (S.view + d + 8) % 8; buildOptions(); render() }
  function init() {
    $('search').oninput = () => { S.q = $('search').value; buildList() }
    $('rotL').onclick = () => turn(-1)
    $('rotR').onclick = () => turn(1)
    $('clip').onchange = () => { S.clip = $('clip').value; S.t = 0; setPlaying(S.playing); buildOptions(); render() }
    $('play').onclick = () => setPlaying(!S.playing)
    $('step').onclick = () => { S.t = (nowFrame(main()) + 1) * 1000 / fpsOf(main(), mainClip()) + 1; render() }
    $('pngBtn').onclick = () => exportPng()
    $('copyBtn').onclick = copyPng
    $('gifBtn').onclick = () => exportGif()
    $('sheetBtn').onclick = exportSheet
    $('zipBtn').onclick = () => exportZip()
    buildModes(); buildSpeed(); buildList(); buildClips(); buildFacts(); setBg(BGS[0]); setPlaying(true)
    render()
    window.addEventListener('resize', fit)
    window.addEventListener('keydown', (ev) => {
      if (ev.target.tagName === 'INPUT' || ev.target.tagName === 'SELECT') return
      const vis = [...$('list').querySelectorAll('li[data-ci]')].map((li) => +li.dataset.ci), i = vis.indexOf(S.ci)
      if (ev.key === 'ArrowLeft') turn(-1)
      else if (ev.key === 'ArrowRight') turn(1)
      else if (ev.key === 'ArrowUp' && vis.length) { ev.preventDefault(); pick(vis[(i - 1 + vis.length) % vis.length], S.pal) }
      else if (ev.key === 'ArrowDown' && vis.length) { ev.preventDefault(); pick(vis[(i + 1) % vis.length], S.pal) }
      else if (ev.key === ' ') { ev.preventDefault(); $('play').click() }
      else if (['1', '2', '3'].includes(ev.key)) pick(S.ci, PALS[+ev.key - 1])
    })
    window.__cv = { S, CH, getFrame, sheetFiles, characterJson, exportZip, exportGif, exportPng, render, pick, buildOptions, buildModes, buildClips }   // used by the automated tests
    requestAnimationFrame(tick)
  }
  init()
})()
