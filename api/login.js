'use strict';
const { sign, verify, passwordOk } = require('./_lib/auth');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') {
    const h = req.headers.authorization || '';
    const p = verify(h.startsWith('Bearer ') ? h.slice(7) : '');
    const ok = !!p && p.role === 'admin';
    return ok ? res.status(200).json({ ok: true }) : res.status(401).json({ ok: false });
  }
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method tidak didukung.' });
  if (!process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ ok: false, error: 'ADMIN_PASSWORD belum diisi di env Vercel.' });
  }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (_) { body = {}; } }
  await sleep(400); // pelan-in brute force
  if (!passwordOk(body && body.password)) {
    return res.status(401).json({ ok: false, error: 'Password salah.' });
  }
  const token = sign({ role: 'admin', exp: Date.now() + 12 * 3600 * 1000 });
  return res.status(200).json({ ok: true, token });
};
