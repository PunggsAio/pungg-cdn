'use strict';
const gh = require('./_lib/gh');
const { MIME, INLINE, NAME_RE, extOf } = require('./_lib/types');

async function streamParts(res, parts, start, end) {
  const need = parts.filter((p) => p.off <= end && p.off + p.size > start);
  const WIN = 3, jobs = new Map();
  const fetchPart = (i) => {
    if (i < need.length && !jobs.has(i)) {
      jobs.set(i, need[i].buf ? Promise.resolve(need[i].buf) : gh.getRaw(need[i].path).catch(() => null));
    }
  };
  for (let i = 0; i < Math.min(WIN, need.length); i++) fetchPart(i);
  for (let i = 0; i < need.length; i++) {
    fetchPart(i + WIN);
    const buf = await jobs.get(i);
    jobs.delete(i);
    if (!buf) throw new Error('Bagian file hilang di storage');
    const p = need[i];
    const s = Math.max(start, p.off) - p.off;
    const e = Math.min(end, p.off + p.size - 1) - p.off;
    if (!res.write(buf.subarray(s, e + 1))) await new Promise((r) => res.once('drain', r));
  }
  res.end();
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).end('Method not allowed');
  const name = String((req.query && req.query.name) || '');
  if (!NAME_RE.test(name)) return res.status(400).end('Nama file tidak valid');
  try {
    const m = await gh.meta(`uploads/${name}`);
    if (!m) return res.status(404).end('File tidak ditemukan');

    let parts, total;
    if (Array.isArray(m)) {
      let off = 0;
      parts = m.filter((p) => p.type === 'file').sort((a, b) => (a.name < b.name ? -1 : 1))
        .map((p) => { const o = { path: `uploads/${name}/${p.name}`, size: p.size, off }; off += p.size; return o; });
      total = off;
    } else {
      total = m.size;
      parts = [{ path: `uploads/${name}`, size: m.size, off: 0, buf: m.content && m.encoding === 'base64' ? Buffer.from(m.content, 'base64') : null }];
    }
    if (!total) return res.status(404).end('File kosong');

    const ext = extOf(name);
    const original = name.replace(/^[a-z0-9]+-[a-f0-9]{6}-/, '');
    const inline = INLINE.has(ext) && !(req.query && req.query.dl);
    res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
    res.setHeader('Content-Disposition', `${inline ? 'inline' : 'attachment'}; filename="${original}"`);
    res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (ext !== 'pdf') {
      res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self' data:; media-src 'self'; style-src 'unsafe-inline'; sandbox");
    }
    res.setHeader('Accept-Ranges', 'bytes');

    let start = 0, end = total - 1, status = 200;
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range && (range[1] || range[2])) {
      start = range[1] ? parseInt(range[1], 10) : total - parseInt(range[2], 10);
      end = range[1] && range[2] ? parseInt(range[2], 10) : total - 1;
      start = Math.max(0, start); end = Math.min(total - 1, end);
      if (start > end) { res.setHeader('Content-Range', `bytes */${total}`); return res.status(416).end(); }
      status = 206;
      res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
    }
    res.status(status);
    res.setHeader('Content-Length', end - start + 1);
    if (req.method === 'HEAD') return res.end();
    return await streamParts(res, parts, start, end);
  } catch (e) {
    if (res.headersSent) return res.destroy();
    return res.status(e.status || 500).end(e.message);
  }
};
