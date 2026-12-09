'use strict';
const crypto = require('crypto');

const secret = () => process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || '';
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const safeEq = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));

function sign(payload) {
  const b = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const s = crypto.createHmac('sha256', secret()).update(b).digest('base64url');
  return b + '.' + s;
}
function verify(token) {
  if (!token || !secret() || token.indexOf('.') < 0) return null;
  const [b, s] = token.split('.');
  const good = crypto.createHmac('sha256', secret()).update(b).digest('base64url');
  if (!safeEq(s || '', good)) return null;
  try {
    const p = JSON.parse(Buffer.from(b, 'base64url').toString('utf8'));
    return p.exp > Date.now() ? p : null;
  } catch (_) { return null; }
}
function bearer(req) {
  const h = req.headers.authorization || '';
  return h.startsWith('Bearer ') ? h.slice(7) : '';
}
const isAdmin = (req) => { const p = verify(bearer(req)); return !!p && p.role === 'admin'; };
function apiKeyOk(req) {
  const k = process.env.UPLOAD_API_KEY;
  const got = req.headers['x-api-key'];
  return !!(k && got && safeEq(got, k));
}
function passwordOk(pw) {
  const p = process.env.ADMIN_PASSWORD;
  return !!(p && typeof pw === 'string' && safeEq(pw, p));
}
module.exports = { sign, verify, isAdmin, apiKeyOk, passwordOk };
