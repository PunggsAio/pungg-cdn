'use strict';
const crypto = require('crypto');
const gh = require('./_lib/gh');
const { getConfig } = require('./_lib/config');
const { isAdmin, apiKeyOk } = require('./_lib/auth');
const { MIME, HARD_MAX, extOf } = require('./_lib/types');

module.exports.config = { api: { bodyParser: false } };

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Filename, X-Api-Key, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
}
const bad = (res, code, error) => res.status(code).json({ ok: false, error });

async function readBody(req, max) {
  const b = req.body;
  if (Buffer.isBuffer(b)) return b.length > max ? null : b;
  const chunks = [];
  let n = 0;
  for await (const c of req) {
    n += c.length;
    if (n > max) return null;
    chunks.push(c);
  }
  return Buffer.concat(chunks);
}

function cleanName(raw) {
  let n = String(raw || 'file').split(/[\\/]/).pop();
  n = n.normalize('NFKD').replace(/[^\w.\-]+/g, '-').replace(/-+/g, '-').replace(/^[-.]+|[-.]+$/g, '');
  const ext = extOf(n);
  let base = ext ? n.slice(0, -(ext.length + 1)) : n;
  base = (base || 'file').slice(0, 50);
  return ext ? `${base}.${ext}` : base;
}

module.exports = async (req, res) => {
  cors(res);
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return bad(res, 405, 'Pakai method POST.');
  try {
    const { config } = await getConfig();
    const authed = isAdmin(req) || apiKeyOk(req);
    if (!config.publicUpload && !authed) return bad(res, 401, 'Upload dikunci admin. Login atau pakai x-api-key.');

    let original = req.headers['x-filename'] || (req.query && req.query.name) || 'file';
    try { original = decodeURIComponent(original); } catch (_) {}
    const safe = cleanName(original);
    const ext = extOf(safe);
    if (!MIME[ext]) return bad(res, 415, `Format .${ext || '?'} tidak didukung. Lihat /docs untuk daftar format.`);

    const limit = Math.min(Math.floor(config.maxMB * 1024 * 1024), HARD_MAX);
    const declared = Number(req.headers['content-length'] || 0);
    if (declared > limit) return bad(res, 413, `File kegedean. Maksimal ${config.maxMB} MB.`);
    const buf = await readBody(req, limit);
    if (!buf) return bad(res, 413, `File kegedean. Maksimal ${config.maxMB} MB.`);
    if (!buf.length) return bad(res, 400, 'File kosong.');

    const name = `${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}-${safe}`;
    await gh.put(`uploads/${name}`, buf, `upload: ${name}`, false);

    const origin = `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
    return res.status(200).json({
      ok: true, name, original: safe, size: buf.length, type: MIME[ext],
      url: `/f/${name}`, fullUrl: `${origin}/f/${name}`
    });
  } catch (e) {
    return bad(res, e.status || 500, e.message);
  }
};
