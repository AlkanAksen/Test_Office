// Exact PNG decode / encode for 8-bit RGBA (and RGB) images, without a canvas (a canvas can alter colours through
// premultiplied alpha or colour management). Uses the browser's native zlib streams.
(function () {
  const CRC = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    CRC[n] = c >>> 0
  }
  function crc32(buf, start = 0, end = buf.length, crc = 0xffffffff) {
    for (let i = start; i < end; i++) crc = CRC[(crc ^ buf[i]) & 255] ^ (crc >>> 8)
    return crc
  }
  async function pipe(bytes, stream) {
    const out = await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()
    return new Uint8Array(out)
  }

  async function decodePNG(bytes) {
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    let p = 8, w = 0, h = 0, ct = 6
    const idat = []
    while (p < bytes.length) {
      const len = dv.getUint32(p), type = String.fromCharCode(...bytes.subarray(p + 4, p + 8))
      const data = bytes.subarray(p + 8, p + 8 + len)
      if (type === 'IHDR') {
        w = dv.getUint32(p + 8); h = dv.getUint32(p + 12); ct = bytes[p + 17]
        if (bytes[p + 16] !== 8 || bytes[p + 20] !== 0 || (ct !== 6 && ct !== 2)) throw new Error('unsupported PNG')
      } else if (type === 'IDAT') idat.push(data)
      else if (type === 'IEND') break
      p += 12 + len
    }
    let total = 0
    for (const d of idat) total += d.length
    const z = new Uint8Array(total)
    let o = 0
    for (const d of idat) { z.set(d, o); o += d.length }
    const raw = await pipe(z, new DecompressionStream('deflate'))
    const bpp = ct === 6 ? 4 : 3, stride = w * bpp
    const px = new Uint8Array(stride * h)
    for (let y = 0; y < h; y++) {
      const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, dst = y * stride
      for (let x = 0; x < stride; x++) {
        const a = x >= bpp ? px[dst + x - bpp] : 0
        const b = y ? px[dst - stride + x] : 0
        const c = x >= bpp && y ? px[dst - stride + x - bpp] : 0
        let v = raw[src + x]
        if (f === 1) v += a
        else if (f === 2) v += b
        else if (f === 3) v += (a + b) >> 1
        else if (f === 4) {
          const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c)
          v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c
        }
        px[dst + x] = v & 255
      }
    }
    if (bpp === 4) return { w, h, data: px }
    const rgba = new Uint8Array(w * h * 4)
    for (let i = 0, j = 0; i < px.length; i += 3, j += 4) { rgba[j] = px[i]; rgba[j + 1] = px[i + 1]; rgba[j + 2] = px[i + 2]; rgba[j + 3] = 255 }
    return { w, h, data: rgba }
  }

  async function encodePNG(rgba, w, h) {
    const stride = w * 4, raw = new Uint8Array((stride + 1) * h)
    for (let y = 0; y < h; y++) {           // filter: Sub (good for flat pixel art)
      const o = y * (stride + 1), s = y * stride
      raw[o] = 1
      for (let x = 0; x < stride; x++) raw[o + 1 + x] = (rgba[s + x] - (x >= 4 ? rgba[s + x - 4] : 0)) & 255
    }
    const z = await pipe(raw, new CompressionStream('deflate'))
    const chunks = []
    const chunk = (type, data) => {
      const b = new Uint8Array(12 + data.length), dv = new DataView(b.buffer)
      dv.setUint32(0, data.length)
      for (let i = 0; i < 4; i++) b[4 + i] = type.charCodeAt(i)
      b.set(data, 8)
      dv.setUint32(8 + data.length, (crc32(b, 4, 8 + data.length) ^ 0xffffffff) >>> 0)
      chunks.push(b)
    }
    const ih = new Uint8Array(13), dv = new DataView(ih.buffer)
    dv.setUint32(0, w); dv.setUint32(4, h); ih[8] = 8; ih[9] = 6
    chunk('IHDR', ih); chunk('IDAT', z); chunk('IEND', new Uint8Array(0))
    const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])
    return new Uint8Array(await new Blob([sig, ...chunks]).arrayBuffer())
  }

  const b64 = (s) => { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u }

  window.PNGX = { decodePNG, encodePNG, crc32, b64 }
})()
