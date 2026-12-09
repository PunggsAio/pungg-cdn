'use strict';
const gh = require('./_lib/gh');
const { isAdmin } = require('./_lib/auth');
const { NAME_RE } = require('./_lib/types');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!isAdmin(req)) return res.status(401).json({ ok: false, error: 'Belum login admin.' });
  try {
    if (req.method === 'GET') {
      const items = (await gh.list('uploads'))
        .filter((f) => f.type === 'file' && NAME_RE.test(f.name))
        .map((f) => ({
          name: f.name,
          size: f.size,
          time: parseInt(f.name.split('-')[0], 36) || 0,
          url: `/f/${f.name}`
        }))
        .sort((a, b) => b.time - a.time);
      const total = items.reduce((s, f) => s + f.size, 0);
      return res.status(200).json({ ok: true, files: items, total });
    }
    if (req.method === 'DELETE') {
      const name = String((req.query && req.query.name) || '');
      if (!NAME_RE.test(name)) return res.status(400).json({ ok: false, error: 'Nama file tidak valid.' });
      const ok = await gh.remove(`uploads/${name}`, `delete: ${name}`);
      return res.status(ok ? 200 : 404).json({ ok, error: ok ? undefined : 'File tidak ada.' });
    }
    res.setHeader('Allow', 'GET, DELETE');
    return res.status(405).json({ ok: false, error: 'Method tidak didukung.' });
  } catch (e) {
    return res.status(e.status || 500).json({ ok: false, error: e.message });
  }
};
