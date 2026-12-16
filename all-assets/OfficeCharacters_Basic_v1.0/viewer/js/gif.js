// Animated GIF encoder.
(function () {
// Small animated-GIF encoder (GIF89a, LZW, global palette), browser and Node. Pixel art rarely has more than 255
// colours; if it does, the rarest ones snap to the nearest kept colour. Alpha < 128 becomes the transparent index, or
// the given background colour. Integer upscale (nearest) so pixels stay square.

function palette(frames) {
  const count = new Map()
  for (const f of frames)
    for (let i = 0; i < f.length; i += 4) {
      if (f[i + 3] < 128) continue
      const k = (f[i] << 16) | (f[i + 1] << 8) | f[i + 2]
      count.set(k, (count.get(k) ?? 0) + 1)
    }
  const keys = [...count.keys()].sort((a, b) => count.get(b) - count.get(a)).slice(0, 255)
  const index = new Map(keys.map((k, i) => [k, i]))
  const rgb = keys.map((k) => [k >> 16, (k >> 8) & 255, k & 255])
  const lookup = (k) => {
    let i = index.get(k)
    if (i !== undefined) return i
    const r = k >> 16, g = (k >> 8) & 255, b = k & 255
    let best = 0, bd = Infinity
    rgb.forEach(([R, G, B], j) => {
      const d = (R - r) ** 2 + (G - g) ** 2 + (B - b) ** 2
      if (d < bd) (bd = d), (best = j)
    })
    index.set(k, best)
    return best
  }
  return { rgb, lookup }
}

function lzw(px, minCode, out) {
  const clear = 1 << minCode, eoi = clear + 1
  let size = minCode + 1, next = eoi + 1, dict = new Map()
  let cur = 0, nbits = 0
  const bytes = []
  const emit = (c) => {
    cur |= c << nbits
    nbits += size
    while (nbits >= 8) bytes.push(cur & 255), (cur >>>= 8), (nbits -= 8)
  }
  emit(clear)
  let prefix = px[0]
  for (let i = 1; i < px.length; i++) {
    const k = px[i]
    const key = (prefix << 8) | k
    const c = dict.get(key)
    if (c !== undefined) {
      prefix = c
      continue
    }
    emit(prefix)
    if (next === 4096) {
      emit(clear)
      next = eoi + 1
      size = minCode + 1
      dict = new Map()
    } else {
      if (next >= 1 << size) size++
      dict.set(key, next++)
    }
    prefix = k
  }
  emit(prefix)
  emit(eoi)
  if (nbits > 0) bytes.push(cur & 255)
  out.push(minCode)
  for (let i = 0; i < bytes.length; i += 255) {
    const n = Math.min(255, bytes.length - i)
    out.push(n)
    for (let j = 0; j < n; j++) out.push(bytes[i + j])
  }
  out.push(0)
}

/**
 * frames: RGBA arrays (w*h*4). opts: { delay: ms per frame, scale = 1, loop = true, background: [r,g,b] | null }
 * background null = transparent. Returns Uint8Array (the .gif file).
 */
function encodeGif(frames, w, h, { delay = 100, scale = 1, loop = true, background = null } = {}) {
  const { rgb, lookup } = palette(frames)
  if (background) rgb.push(background)
  const tIndex = rgb.length // transparent (or background) slot
  if (!background) rgb.push([0, 0, 0])
  let bits = 1
  while (1 << bits < rgb.length) bits++
  const minCode = Math.max(2, bits)
  const W = w * scale, H = h * scale
  const out = [...'GIF89a'].map((c) => c.charCodeAt(0))
  out.push(W & 255, W >> 8, H & 255, H >> 8, 0xf0 | (bits - 1), 0, 0)
  for (let i = 0; i < 1 << bits; i++) out.push(...(rgb[i] ?? [0, 0, 0]))
  if (loop) out.push(0x21, 0xff, 11, ...[...'NETSCAPE2.0'].map((c) => c.charCodeAt(0)), 3, 1, 0, 0, 0)
  const cs = Math.max(2, Math.round(delay / 10))
  const bgIndex = background ? tIndex - 1 : tIndex
  for (const f of frames) {
    // graphic control: disposal 2 (clear to background) so transparent frames do not pile up
    out.push(0x21, 0xf9, 4, background ? 0x08 : 0x09, cs & 255, cs >> 8, background ? 0 : bgIndex, 0)
    out.push(0x2c, 0, 0, 0, 0, W & 255, W >> 8, H & 255, H >> 8, 0)
    const px = new Uint8Array(W * H)
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = ((((y / scale) | 0) * w) + ((x / scale) | 0)) * 4
        px[y * W + x] = f[i + 3] < 128 ? bgIndex : lookup((f[i] << 16) | (f[i + 1] << 8) | f[i + 2])
      }
    lzw(px, minCode, out)
  }
  out.push(0x3b)
  return Uint8Array.from(out)
}

/** frames side by side (all 8 views in one GIF) */
function sideBySide(rows, w, h, gap = 0) {
  const W = rows.length * w + (rows.length - 1) * gap
  const out = new Uint8Array(W * h * 4)
  rows.forEach((f, k) => {
    for (let y = 0; y < h; y++) out.set(f.subarray(y * w * 4, (y + 1) * w * 4), (y * W + k * (w + gap)) * 4)
  })
  return { data: out, w: W, h }
}

window.GifEnc = { encodeGif, sideBySide }
})()
