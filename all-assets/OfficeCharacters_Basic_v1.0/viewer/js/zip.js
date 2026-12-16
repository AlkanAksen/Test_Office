// Minimal ZIP writer (stored entries; PNG/GIF are already compressed). zip.add(path, Uint8Array|string); zip.blob()
(function () {
  const enc = new TextEncoder()
  function ZipWriter() {
    const files = []
    return {
      add(path, data) { files.push({ path, data: typeof data === 'string' ? enc.encode(data) : data }) },
      get count() { return files.length },
      blob() {
        const parts = [], central = []
        let offset = 0
        const now = new Date()
        const dtime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)
        const ddate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()
        for (const f of files) {
          const name = enc.encode(f.path), crc = (PNGX.crc32(f.data) ^ 0xffffffff) >>> 0
          const h = new Uint8Array(30 + name.length), dv = new DataView(h.buffer)
          dv.setUint32(0, 0x04034b50, true); dv.setUint16(4, 20, true); dv.setUint16(6, 0x0800, true)
          dv.setUint16(10, dtime, true); dv.setUint16(12, ddate, true); dv.setUint32(14, crc, true)
          dv.setUint32(18, f.data.length, true); dv.setUint32(22, f.data.length, true); dv.setUint16(26, name.length, true)
          h.set(name, 30)
          const c = new Uint8Array(46 + name.length), cv = new DataView(c.buffer)
          cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true); cv.setUint16(8, 0x0800, true)
          cv.setUint16(12, dtime, true); cv.setUint16(14, ddate, true); cv.setUint32(16, crc, true)
          cv.setUint32(20, f.data.length, true); cv.setUint32(24, f.data.length, true); cv.setUint16(28, name.length, true)
          cv.setUint32(42, offset, true); c.set(name, 46)
          parts.push(h, f.data); central.push(c)
          offset += h.length + f.data.length
        }
        let size = 0
        for (const c of central) size += c.length
        const e = new Uint8Array(22), ev = new DataView(e.buffer)
        ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true)
        ev.setUint32(12, size, true); ev.setUint32(16, offset, true)
        return new Blob([...parts, ...central, e], { type: 'application/zip' })
      },
    }
  }
  window.ZipWriter = ZipWriter
})()
