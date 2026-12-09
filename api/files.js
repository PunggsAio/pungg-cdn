'use strict';
const gh = require('./_lib/gh');
const { isAdmin } = require('./_lib/auth');
const { NAME_RE } = require('./_lib/types');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!isAdmin(req)) return res.status(401).json({ ok: false, error: 'Belum login admin.' });
  try {
    if (req.method === 'GET') {
      const entries = (await gh.list('uploads')).filter((f) => NAME_RE.test(f.name));
      const items = await Promise.all(entries.map(async (f) => {
        let size = f.size;
        if (f.type === 'dir') {
          const parts = await gh.list(`uploads/${f.name}`);
          size = parts.reduce((s, p) => s + p.size, 0);
        }
        return { name: f.name, size, time: parseInt(f.name.split('-')[0], 36) || 0, url: `/f/${f.name}` };
      }));
      items.sort((a, b) => b.time - a.time);
      const total = items.reduce((s, f) => s + f.size, 0);
      return res.status(200).json({ ok: true, files: items, total });
    }
    if (req.method === 'DELETE') {
      const name = String((req.query && req.query.name) || '');
      if (!NAME_RE.test(name)) return res.status(400).json({ ok: false, error: 'Nama file tidak valid.' });
      const m = await gh.meta(`uploads/${name}`);
      if (!m) return res.status(404).json({ ok: false, error: 'File tidak ada.' });
      if (Array.isArray(m)) {
        for (const p of m) await gh.remove(`uploads/${name}/${p.name}`, `delete: ${name}/${p.name}`);
      } else {
        await gh.remove(`uploads/${name}`, `delete: ${name}`);
      }
      return res.status(200).json({ ok: true });
    }
    res.setHeader('Allow', 'GET, DELETE');
    return res.status(405).json({ ok: false, error: 'Method tidak didukung.' });
  } catch (e) {
    return res.status(e.status || 500).json({ ok: false, error: e.message });
  }
};
