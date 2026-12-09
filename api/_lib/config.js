'use strict';
const gh = require('./gh');

const DEFAULTS = {
  siteName: 'Punggs Cdn',
  logo: 'P',
  logoUrl: '',
  logoSize: 42,
  tagline: 'Upload file, copy link, kelar.',
  heroTitle: 'Upload apa aja. Dapet link CDN.',
  heroSub: 'Foto, video, dokumen, JSON sampai ZIP. Drop filenya, link permanen langsung jadi.',
  marquee: 'FOTO • VIDEO • DOKUMEN • JSON • ZIP • TANPA DAFTAR • LINK PERMANEN',
  uploadTitle: 'Drop file di sini',
  featuresTitle: 'Bisa upload apa aja?',
  stepsTitle: 'Cara pakainya',
  contactTitle: 'Butuh bantuan? Colek kami',
  contactSub: 'Ada kendala upload, mau request fitur, atau mau sewa CDN khusus? Hubungi lewat sini.',
  footer: 'Punggs Cdn. Dibangun di Vercel, disimpen di GitHub.',
  contacts: [
    { label: 'WhatsApp', url: 'https://wa.me/6282125774233' },
    { label: 'Telegram', url: 'https://t.me/CsPunggs' },
    { label: 'Channel WhatsApp', url: 'https://whatsapp.com/channel/0029Vb8lz9L4o7qSgV3Y1c2G' }
  ],
  maxMB: 100,
  publicUpload: true,
  layout: 'split',
  container: 1180,
  show: { marquee: true, features: true, steps: true, contacts: true, recent: true },
  theme: {
    preset: 'neon',
    bg: '#0c0714', surface: '#1a1028', fg: '#ffffff', ink: '#000000', line: '#ffffff',
    primary: '#c6ff00', secondary: '#ff3df2', accent: '#19e3ff', shadowColor: '#c6ff00',
    border: 4, shadow: 8, radius: 0,
    font: 'grotesk', pattern: 'grid', uppercase: true, glow: true, tilt: true, style: 'brutal'
  },
  customCss: ''
};

const HEX = /^#[0-9a-f]{6}$/i;
const str = (v, max, d) => (typeof v === 'string' ? v.slice(0, max) : d);
const num = (v, min, max, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d; };
const bool = (v, d) => (typeof v === 'boolean' ? v : d);
const pick = (v, list, d) => (list.includes(v) ? v : d);
const hex = (v, d) => (typeof v === 'string' && HEX.test(v) ? v.toLowerCase() : d);
const asset = (v) => { v = String(v || '').trim().slice(0, 400); return /^(https?:\/\/|\/f\/)/i.test(v) ? v : ''; };
const link = (v) => {
  v = String(v || '').trim().slice(0, 300);
  return /^(https?:\/\/|mailto:|tel:)/i.test(v) ? v : '';
};

function sanitize(i) {
  i = i && typeof i === 'object' ? i : {};
  const D = DEFAULTS, t = i.theme || {}, s = i.show || {};
  const out = {
    siteName: str(i.siteName, 40, D.siteName).trim() || D.siteName,
    logo: str(i.logo, 3, D.logo).trim() || D.logo,
    logoUrl: asset(i.logoUrl),
    logoSize: Math.round(num(i.logoSize, 28, 96, D.logoSize)),
    tagline: str(i.tagline, 120, D.tagline),
    heroTitle: str(i.heroTitle, 120, D.heroTitle),
    heroSub: str(i.heroSub, 300, D.heroSub),
    marquee: str(i.marquee, 200, D.marquee),
    uploadTitle: str(i.uploadTitle, 60, D.uploadTitle),
    featuresTitle: str(i.featuresTitle, 80, D.featuresTitle),
    stepsTitle: str(i.stepsTitle, 80, D.stepsTitle),
    contactTitle: str(i.contactTitle, 80, D.contactTitle),
    contactSub: str(i.contactSub, 300, D.contactSub),
    footer: str(i.footer, 200, D.footer),
    maxMB: num(i.maxMB, 1, 100, D.maxMB),
    publicUpload: bool(i.publicUpload, D.publicUpload),
    layout: pick(i.layout, ['split', 'center'], D.layout),
    container: Math.round(num(i.container, 900, 1500, D.container)),
    show: {},
    theme: {
      preset: str(t.preset, 20, D.theme.preset),
      border: Math.round(num(t.border, 0, 10, D.theme.border)),
      shadow: Math.round(num(t.shadow, 0, 20, D.theme.shadow)),
      radius: Math.round(num(t.radius, 0, 32, D.theme.radius)),
      font: pick(t.font, ['grotesk', 'mono', 'anton', 'system', 'inter', 'serif', 'pixel', 'rounded', 'orbitron'], D.theme.font),
      style: pick(t.style, ['brutal', 'soft', 'flat', 'glass', 'retro', 'outline'], D.theme.style),
      pattern: pick(t.pattern, ['grid', 'dots', 'stripes', 'aurora', 'checker', 'none'], D.theme.pattern),
      uppercase: bool(t.uppercase, D.theme.uppercase),
      glow: bool(t.glow, D.theme.glow),
      tilt: bool(t.tilt, D.theme.tilt)
    },
    customCss: str(i.customCss, 6000, '')
  };
  ['bg', 'surface', 'fg', 'ink', 'line', 'primary', 'secondary', 'accent', 'shadowColor']
    .forEach((k) => { out.theme[k] = hex(t[k], D.theme[k]); });
  Object.keys(D.show).forEach((k) => { out.show[k] = bool(s[k], D.show[k]); });
  if (Array.isArray(i.contacts)) {
    out.contacts = i.contacts.slice(0, 8)
      .map((c) => ({ label: str(c && c.label, 40, '').trim(), url: link(c && c.url) }))
      .filter((c) => c.label && c.url);
  } else {
    out.contacts = D.contacts.map((c) => Object.assign({}, c));
  }
  return out;
}

let cache = { t: 0, config: null, setup: 'ok' };
async function getConfig(force) {
  if (!force && cache.config && Date.now() - cache.t < 5000) return cache;
  let saved = null, setup = 'ok';
  try { saved = await gh.getJSON('data/config.json'); }
  catch (e) { setup = e.code === 'NO_ENV' ? 'missing-env' : 'github-error'; }
  cache = { t: Date.now(), config: sanitize(saved || {}), setup };
  return cache;
}
async function saveConfig(input) {
  const config = sanitize(input);
  await gh.put('data/config.json', Buffer.from(JSON.stringify(config, null, 2)), 'config: update dari dashboard admin', true);
  cache = { t: Date.now(), config, setup: 'ok' };
  return config;
}
module.exports = { DEFAULTS, sanitize, getConfig, saveConfig };
