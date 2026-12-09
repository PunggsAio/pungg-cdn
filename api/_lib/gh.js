'use strict';
// Storage = GitHub Contents API (repo data terpisah)
const API = 'https://api.github.com';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function conf() {
  const t = process.env.GH_TOKEN, r = process.env.GH_REPO;
  if (!t || !r) {
    const e = new Error('Storage belum disetting: isi env GH_TOKEN dan GH_REPO di Vercel.');
    e.status = 500; e.code = 'NO_ENV';
    throw e;
  }
  return { t, r, b: process.env.GH_BRANCH || 'main' };
}
const enc = (p) => p.split('/').map(encodeURIComponent).join('/');
const hdr = (c, accept) => ({
  Authorization: 'Bearer ' + c.t,
  'User-Agent': 'punggs-cdn',
  'X-GitHub-Api-Version': '2022-11-28',
  Accept: accept || 'application/vnd.github+json'
});
const url = (c, path) => `https://api.github.com/repos/${c.r}/contents/${enc(path)}`;

async function fail(r) {
  let m = '';
  try { m = (await r.json()).message; } catch (_) {}
  const c = { r: process.env.GH_REPO, b: process.env.GH_BRANCH || 'main' };
  let hint = '';
  if (r.status === 404) hint = ' | Cek: repo "' + c.r + '" ada? branch "' + c.b + '" ada? token punya Contents Read and write ke repo itu?';
  if (r.status === 401) hint = ' | Token salah/expired.';
  const e = new Error(`GitHub ${r.status}: ${m || r.statusText}${hint}`);
  e.status = 502; e.gh = r.status;
  return e;
}

async function meta(path) {
  const c = conf();
  const r = await fetch(`${url(c, path)}?ref=${encodeURIComponent(c.b)}`, { headers: hdr(c) });
  if (r.status === 404) return null;
  if (!r.ok) throw await fail(r);
  return r.json();
}

async function getJSON(path) {
  const m = await meta(path);
  if (!m || Array.isArray(m) || !m.content) return null;
  try { return JSON.parse(Buffer.from(m.content, 'base64').toString('utf8')); } catch (_) { return null; }
}

async function getRaw(path) {
  const c = conf();
  const r = await fetch(`${url(c, path)}?ref=${encodeURIComponent(c.b)}`, {
    headers: hdr(c, 'application/vnd.github.raw+json')
  });
  if (r.status === 404) return null;
  if (!r.ok) throw await fail(r);
  return Buffer.from(await r.arrayBuffer());
}

async function put(path, buf, message, overwrite) {
  const c = conf();
  for (let i = 0; i < 5; i++) {
    let sha;
    if (overwrite) { const m = await meta(path); sha = m && m.sha; }
    const r = await fetch(url(c, path), {
      method: 'PUT',
      headers: Object.assign({ 'Content-Type': 'application/json' }, hdr(c)),
      body: JSON.stringify({ message, content: buf.toString('base64'), branch: c.b, sha })
    });
    if (r.ok) return r.json();
    if ((r.status === 409 || r.status === 422) && i < 4) { await sleep(300 * (i + 1) + Math.random() * 300); continue; }
    throw await fail(r);
  }
}

async function list(dir) {
  const m = await meta(dir);
  return Array.isArray(m) ? m : [];
}

async function remove(path, message) {
  const c = conf();
  for (let i = 0; i < 5; i++) {
    const m = await meta(path);
    if (!m || Array.isArray(m)) return false;
    const r = await fetch(url(c, path), {
      method: 'DELETE',
      headers: Object.assign({ 'Content-Type': 'application/json' }, hdr(c)),
      body: JSON.stringify({ message, sha: m.sha, branch: c.b })
    });
    if (r.ok) return true;
    if ((r.status === 409 || r.status === 422) && i < 4) { await sleep(300 * (i + 1)); continue; }
    throw await fail(r);
  }
}

module.exports = { meta, getJSON, getRaw, put, list, remove };
