'use strict';
const crypto = require('crypto');
const gh = require('./_lib/gh');
const { getConfig } = require('./_lib/config');
const { isAdmin, apiKeyOk, sign, verify } = require('./_lib/auth');
const { MIME, CHUNK, MAX_TOTAL, extOf } = require('./_lib/types');

module.exports.config = { api: { bodyParser: false } };

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Filename, X-Size, X-Upload-Token, X-Api-Key, Authorization');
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
const makeName = (safe) => `${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}-${safe}`;
const origin = (req) => `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
const result = (req, name, original, size, ext) => ({
  ok: true, name, original, size, type: MIME[ext], url: `/f/${name}`, fullUrl: `${origin(req)}/f/${name}`
});
function upToken(req) {
  const p = verify(req.headers['x-upload-token'] || '');
  return p && p.u === 'up' ? p : null;
}

async function part(req, res) {
  const p = upToken(req);
  if (!p) return bad(res, 401, 'Token upload tidak valid atau kadaluarsa.');
  const i = parseInt((req.query && req.query.i) || '', 10);
  if (!(i >= 0 && i < p.total)) return bad(res, 400, 'Nomor bagian salah.');
  const expected = i < p.total - 1 ? CHUNK : p.size - CHUNK * (p.total - 1);
  const buf = await readBody(req, CHUNK);
  if (!buf || buf.length !== expected) return bad(res, 400, `Ukuran bagian ${i} harus ${expected} byte.`);
  await gh.put(`uploads/${p.name}/p${String(i).padStart(4, '0')}`, buf, `part: ${p.name} ${i + 1}/${p.total}`, true);
  return res.status(200).json({ ok: true, i });
}

async function done(req, res) {
  const p = upToken(req);
  if (!p) return bad(res, 401, 'Token upload tidak valid atau kadaluarsa.');
  const parts = (await gh.list(`uploads/${p.name}`)).filter((f) => f.type === 'file');
  const sum = parts.reduce((s, f) => s + f.size, 0);
  if (parts.length !== p.total || sum !== p.size) {
    return bad(res, 400, `Bagian belum lengkap (${parts.length}/${p.total}). Ulangi upload.`);
  }
  return res.status(200).json(result(req, p.name, p.orig, p.size, p.ext));
}

module.exports = async (req, res) => {
  cors(res);
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return bad(res, 405, 'Pakai method POST.');
  try {
    const action = (req.query && req.query.action) || 'single';
    if (action === 'part') return await part(req, res);
    if (action === 'done') return await done(req, res);

    const { config } = await getConfig();
    const authed = isAdmin(req) || apiKeyOk(req);
    if (!config.publicUpload && !authed) return bad(res, 401, 'Upload dikunci admin. Login atau pakai x-api-key.');

    let original = req.headers['x-filename'] || (req.query && req.query.name) || 'file';
    try { original = decodeURIComponent(original); } catch (_) {}
    const safe = cleanName(original);
    const ext = extOf(safe);
    if (!MIME[ext]) return bad(res, 415, `Format .${ext || '?'} tidak didukung.`);
    const limit = Math.min(Math.floor(config.maxMB * 1024 * 1024), MAX_TOTAL);

    if (action === 'init') {
      const size = Number(req.headers['x-size']);
      if (!Number.isFinite(size) || size <= 0) return bad(res, 400, 'Header X-Size wajib diisi.');
      if (size > limit) return bad(res, 413, `File kegedean. Maksimal ${config.maxMB} MB.`);
      const total = Math.ceil(size / CHUNK);
      const name = makeName(safe);
      const token = sign({ u: 'up', name, orig: safe, ext, size, total, exp: Date.now() + 3600 * 1000 });
      return res.status(200).json({ ok: true, name, total, chunk: CHUNK, token });
    }

    if (action !== 'single') return bad(res, 400, 'Action tidak dikenal.');
    const single = Math.min(limit, CHUNK);
    if (Number(req.headers['content-length'] || 0) > single) {
      return bad(res, 413, `Upload langsung maksimal ${Math.round(single / 1048576)} MB. File lebih besar harus bertahap (lihat /docs).`);
    }
    const buf = await readBody(req, single);
    if (!buf) return bad(res, 413, `Upload langsung maksimal ${Math.round(single / 1048576)} MB.`);
    if (!buf.length) return bad(res, 400, 'File kosong.');
    const name = makeName(safe);
    await gh.put(`uploads/${name}`, buf, `upload: ${name}`, false);
    return res.status(200).json(result(req, name, safe, buf.length, ext));
  } catch (e) {
    return bad(res, e.status || 500, e.message);
  }
};
