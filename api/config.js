'use strict';
const { getConfig, saveConfig } = require('./_lib/config');
const { isAdmin } = require('./_lib/auth');

async function readJSON(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  let raw = typeof req.body === 'string' ? req.body : '';
  if (!raw) { const c = []; for await (const ch of req) c.push(ch); raw = Buffer.concat(c).toString('utf8'); }
  try { return JSON.parse(raw); } catch (_) { return null; }
}

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const fresh = !!(req.query && req.query.t);
      const { config, setup } = await getConfig(fresh);
      res.setHeader('Cache-Control', fresh ? 'no-store' : 's-maxage=10, stale-while-revalidate=60');
      return res.status(200).json({ config, setup });
    }
    if (req.method === 'POST') {
      if (!isAdmin(req)) return res.status(401).json({ ok: false, error: 'Belum login admin.' });
      const body = await readJSON(req);
      if (!body) return res.status(400).json({ ok: false, error: 'Body harus JSON.' });
      const config = await saveConfig(body);
      return res.status(200).json({ ok: true, config });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ ok: false, error: 'Method tidak didukung.' });
  } catch (e) {
    return res.status(e.status || 500).json({ ok: false, error: e.message });
  }
};
