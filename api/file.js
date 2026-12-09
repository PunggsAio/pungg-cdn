'use strict';
const gh = require('./_lib/gh');
const { MIME, INLINE, NAME_RE, extOf } = require('./_lib/types');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).end('Method not allowed');
  const name = String((req.query && req.query.name) || '');
  if (!NAME_RE.test(name)) return res.status(400).end('Nama file tidak valid');
  try {
    const buf = await gh.getRaw(`uploads/${name}`);
    if (!buf) return res.status(404).end('File tidak ditemukan');

    const ext = extOf(name);
    const original = name.replace(/^[a-z0-9]+-[a-f0-9]{6}-/, '');
    const inline = INLINE.has(ext) && !(req.query && req.query.dl);
    res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
    res.setHeader('Content-Disposition', `${inline ? 'inline' : 'attachment'}; filename="${original}"`);
    res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    // file user dianggap tidak dipercaya: matikan script/embedding aktif
    if (ext !== 'pdf') {
      res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self' data:; media-src 'self'; style-src 'unsafe-inline'; sandbox");
    }
    res.setHeader('Accept-Ranges', 'bytes');

    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range && (range[1] || range[2])) {
      let start = range[1] ? parseInt(range[1], 10) : buf.length - parseInt(range[2], 10);
      let end = range[1] && range[2] ? parseInt(range[2], 10) : buf.length - 1;
      start = Math.max(0, start); end = Math.min(buf.length - 1, end);
      if (start > end) { res.setHeader('Content-Range', `bytes */${buf.length}`); return res.status(416).end(); }
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${buf.length}`);
      res.setHeader('Content-Length', end - start + 1);
      return req.method === 'HEAD' ? res.end() : res.end(buf.subarray(start, end + 1));
    }
    res.status(200);
    res.setHeader('Content-Length', buf.length);
    return req.method === 'HEAD' ? res.end() : res.end(buf);
  } catch (e) {
    return res.status(e.status || 500).end(e.message);
  }
};
