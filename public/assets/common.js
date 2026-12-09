(function () {
  'use strict';
  function P(o) {
    return Object.assign({ style: 'brutal', border: 4, shadow: 8, radius: 0, font: 'grotesk', pattern: 'grid', uppercase: true, glow: false, tilt: false }, o);
  }
  var PRESETS = {
    neon:{label:'Neon Punch',bg:'#0c0714',surface:'#1a1028',fg:'#ffffff',ink:'#000000',line:'#ffffff',primary:'#c6ff00',secondary:'#ff3df2',accent:'#19e3ff',shadowColor:'#c6ff00',glow:true,tilt:true},
    pink:{label:'Hot Pink',bg:'#14000d',surface:'#26001a',fg:'#ffffff',ink:'#000000',line:'#ffffff',primary:'#ff2bd6',secondary:'#ffe600',accent:'#00f0ff',shadowColor:'#ffe600',font:'anton',pattern:'dots',glow:true,tilt:true},
    cyber:{label:'Cyber Cyan',bg:'#02111a',surface:'#06222f',fg:'#ffffff',ink:'#000000',line:'#00f0ff',primary:'#00f0ff',secondary:'#ffe600',accent:'#c6ff00',shadowColor:'#ff2bd6',shadow:10,glow:true},
    sunset:{label:'Sunset Riot',bg:'#1a0800',surface:'#2a1000',fg:'#ffffff',ink:'#000000',line:'#ffffff',primary:'#ff7a00',secondary:'#ff2b6b',accent:'#ffe600',shadowColor:'#ff2b6b',border:5,shadow:9,font:'anton',pattern:'stripes',tilt:true},
    terminal:{label:'Terminal',bg:'#000000',surface:'#041004',fg:'#b6ffb6',ink:'#000000',line:'#39ff14',primary:'#39ff14',secondary:'#ff2bd6',accent:'#00f0ff',shadowColor:'#39ff14',border:3,shadow:6,font:'mono',pattern:'none',uppercase:false,glow:true},
    mono:{label:'Mono Siang',bg:'#ffffff',surface:'#ffffff',fg:'#000000',ink:'#000000',line:'#000000',primary:'#ffe600',secondary:'#ff2bd6',accent:'#00e5ff',shadowColor:'#000000',pattern:'dots',tilt:true},
    pixel:{label:'Pixel Arcade',bg:'#1a1c2c',surface:'#333c57',fg:'#f4f4f4',ink:'#1a1c2c',line:'#f4f4f4',primary:'#ffcd75',secondary:'#ef7d57',accent:'#41a6f6',shadowColor:'#5d275d',shadow:6,font:'pixel',pattern:'checker'},
    glass:{label:'Glass Aurora',style:'glass',bg:'#0b1020',surface:'#1b2440',fg:'#f1f5ff',ink:'#0b1020',line:'#8da2ff',primary:'#7c9cff',secondary:'#c084fc',accent:'#5eead4',shadowColor:'#7c9cff',border:1,shadow:0,radius:20,font:'inter',pattern:'aurora',uppercase:false},
    ocean:{label:'Deep Ocean',style:'glass',bg:'#031926',surface:'#0a3347',fg:'#e6faff',ink:'#031926',line:'#38bdf8',primary:'#22d3ee',secondary:'#38bdf8',accent:'#a7f3d0',shadowColor:'#22d3ee',border:1,shadow:0,radius:16,font:'inter',pattern:'aurora',uppercase:false},
    soft:{label:'Soft Pastel',style:'soft',bg:'#fff4fa',surface:'#ffffff',fg:'#4a1d3d',ink:'#ffffff',line:'#f4c2dd',primary:'#ec4899',secondary:'#8b5cf6',accent:'#06b6d4',shadowColor:'#ec4899',border:2,shadow:0,radius:18,font:'rounded',pattern:'dots',uppercase:false},
    mint:{label:'Mint Clean',style:'soft',bg:'#ecfdf5',surface:'#ffffff',fg:'#064e3b',ink:'#ffffff',line:'#a7f3d0',primary:'#059669',secondary:'#d97706',accent:'#0891b2',shadowColor:'#059669',border:2,shadow:0,radius:16,font:'rounded',pattern:'none',uppercase:false},
    minimal:{label:'Minimal Putih',style:'flat',bg:'#fafafa',surface:'#ffffff',fg:'#111111',ink:'#ffffff',line:'#e4e4e7',primary:'#111111',secondary:'#6366f1',accent:'#0ea5e9',shadowColor:'#111111',border:1,shadow:0,radius:10,font:'inter',pattern:'none',uppercase:false},
    gold:{label:'Midnight Gold',style:'outline',bg:'#0a0a0a',surface:'#141414',fg:'#f5f0e6',ink:'#0a0a0a',line:'#3a3220',primary:'#d4af37',secondary:'#b8860b',accent:'#f5d76e',shadowColor:'#d4af37',border:1,shadow:0,radius:4,font:'serif',pattern:'none',uppercase:false},
    news:{label:'Koran Jadul',style:'flat',bg:'#f5f1e8',surface:'#fffdf7',fg:'#1a1a1a',ink:'#ffffff',line:'#1a1a1a',primary:'#b91c1c',secondary:'#1a1a1a',accent:'#0f766e',shadowColor:'#1a1a1a',border:2,shadow:0,font:'serif',pattern:'none',uppercase:false},
    retro:{label:'Retro 95',style:'retro',bg:'#008080',surface:'#c0c0c0',fg:'#000000',ink:'#ffffff',line:'#000000',primary:'#000080',secondary:'#800080',accent:'#008080',shadowColor:'#000000',border:2,shadow:0,font:'mono',pattern:'none',uppercase:false},
    orbit:{label:'Orbit',style:'outline',bg:'#05060f',surface:'#0b1030',fg:'#e8e9ff',ink:'#05060f',line:'#7c3aed',primary:'#a78bfa',secondary:'#22d3ee',accent:'#f472b6',shadowColor:'#7c3aed',border:2,shadow:0,radius:8,font:'orbitron',pattern:'grid',glow:true},
    dracula:{label:'Dracula',style:'soft',bg:'#282a36',surface:'#343746',fg:'#f8f8f2',ink:'#282a36',line:'#6272a4',primary:'#bd93f9',secondary:'#ff79c6',accent:'#50fa7b',shadowColor:'#bd93f9',border:2,shadow:0,radius:12,font:'mono',pattern:'none',uppercase:false}
  };
  Object.keys(PRESETS).forEach(function (k) { PRESETS[k] = P(PRESETS[k]); });

  var FONTS = {
    grotesk:{d:"'Archivo Black','Arial Black',sans-serif",b:"'Space Grotesk',system-ui,sans-serif"},
    anton:{d:"'Anton',Impact,sans-serif",b:"'Space Grotesk',system-ui,sans-serif"},
    mono:{d:"'Space Mono',ui-monospace,monospace",b:"'Space Mono',ui-monospace,monospace"},
    inter:{d:"'Inter',system-ui,sans-serif",b:"'Inter',system-ui,sans-serif"},
    serif:{d:"'Playfair Display',Georgia,serif",b:"'Inter',system-ui,sans-serif"},
    pixel:{d:"'Press Start 2P',monospace",b:"'Space Mono',ui-monospace,monospace"},
    rounded:{d:"'Nunito',system-ui,sans-serif",b:"'Nunito',system-ui,sans-serif"},
    orbitron:{d:"'Orbitron',system-ui,sans-serif",b:"'Inter',system-ui,sans-serif"},
    system:{d:"system-ui,sans-serif",b:"system-ui,sans-serif"}
  };
  var STYLES = ['brutal','soft','flat','glass','retro','outline'];
  var PATTERNS = ['grid','dots','stripes','aurora','checker','none'];
  var EXT = ['jpg','jpeg','png','gif','webp','avif','bmp','ico','svg','mp4','webm','mov','mkv','m4v','mp3','wav','ogg','m4a','flac','pdf','doc','docx','xls','xlsx','ppt','pptx','txt','md','csv','json','zip','rar','7z','tar','gz'];
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var baseTheme = clone(PRESETS.neon); delete baseTheme.label; baseTheme.preset = 'neon';
  var DEFAULT = {
    siteName:'Punggs Cdn',logo:'P',logoUrl:'',logoSize:42,tagline:'Upload file, copy link, kelar.',
    heroTitle:'Upload apa aja. Dapet link CDN.',
    heroSub:'Foto, video, dokumen, JSON sampai ZIP. Drop filenya, link permanen langsung jadi.',
    marquee:'FOTO • VIDEO • DOKUMEN • JSON • ZIP • TANPA DAFTAR • LINK PERMANEN',
    uploadTitle:'Drop file di sini',featuresTitle:'Bisa upload apa aja?',stepsTitle:'Cara pakainya',
    contactTitle:'Butuh bantuan? Colek kami',contactSub:'Ada kendala upload, mau request fitur, atau mau sewa CDN khusus? Hubungi lewat sini.',
    footer:'Punggs Cdn. Dibangun di Vercel, disimpen di GitHub.',
    contacts:[{label:'WhatsApp',url:'https://wa.me/6282125774233'},{label:'Telegram',url:'https://t.me/CsPunggs'},{label:'Channel WhatsApp',url:'https://whatsapp.com/channel/0029Vb8lz9L4o7qSgV3Y1c2G'}],
    maxMB:100,publicUpload:true,layout:'split',container:1180,
    show:{marquee:true,features:true,steps:true,contacts:true,recent:true},
    theme:baseTheme,customCss:''
  };
  var cfg = clone(DEFAULT), setup = 'ok';
  try {
    var c0 = JSON.parse(localStorage.getItem('pcdn_cfg') || 'null');
    if (c0 && c0.theme) { cfg = Object.assign(clone(DEFAULT), c0); cfg.theme = Object.assign(clone(baseTheme), c0.theme); }
  } catch (e) {}

  function applyTheme(t) {
    var r = document.documentElement, s = r.style, f = FONTS[t.font] || FONTS.grotesk;
    ['bg','surface','fg','ink','line','primary','secondary','accent'].forEach(function (k) { s.setProperty('--' + k, t[k]); });
    s.setProperty('--shadow-color', t.shadowColor);
    s.setProperty('--bw', t.border + 'px'); s.setProperty('--sh', t.shadow + 'px'); s.setProperty('--r', t.radius + 'px');
    s.setProperty('--fd', f.d); s.setProperty('--fb', f.b);
    r.classList.toggle('uc', !!t.uppercase); r.classList.toggle('glow', !!t.glow); r.classList.toggle('tilt', !!t.tilt);
    PATTERNS.forEach(function (p) { r.classList.toggle('pat-' + p, t.pattern === p); });
    STYLES.forEach(function (p) { r.classList.toggle('st-' + p, (t.style || 'brutal') === p); });
    Object.keys(FONTS).forEach(function (p) { r.classList.toggle('font-' + p, t.font === p); });
  }
  function el(s, root) { return (root || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }
  function icon(c) {
    var u = (c.url + ' ' + c.label).toLowerCase();
    if (/channel/.test(u)) return '📢'; if (/wa\.me|whatsapp/.test(u)) return '💬';
    if (/t\.me|telegram/.test(u)) return '✈️'; if (/mailto|mail/.test(u)) return '✉️';
    if (/instagram/.test(u)) return '📸'; if (/tiktok/.test(u)) return '🎵'; if (/youtube/.test(u)) return '▶️';
    if (/discord/.test(u)) return '🎮'; return '🔗';
  }
  function onReady(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  function applyConfig(c) {
    cfg = c; applyTheme(c.theme);
    var r = document.documentElement;
    r.style.setProperty('--container', c.container + 'px');
    r.style.setProperty('--logo', (c.logoSize || 42) + 'px');
    r.classList.toggle('layout-center', c.layout === 'center');
    r.style.setProperty('--code-fg', c.theme.accent);
    onReady(function () {
      document.title = c.siteName + (document.body.dataset.title ? ' | ' + document.body.dataset.title : ' | ' + c.tagline);
      document.querySelectorAll('[data-bind]').forEach(function (n) { var v = c[n.dataset.bind]; if (v != null) n.textContent = v; });
      document.querySelectorAll('[data-section]').forEach(function (n) { n.hidden = c.show && c.show[n.dataset.section] === false; });
      document.querySelectorAll('.brand-mark').forEach(function (n) {
        if (c.logoUrl) {
          if (n.dataset.src !== c.logoUrl) {
            n.dataset.src = c.logoUrl; n.classList.add('has-img');
            n.innerHTML = '<img alt="" src="' + esc(c.logoUrl) + '">';
            n.firstChild.onerror = function () { n.classList.remove('has-img'); n.dataset.src = ''; n.textContent = c.logo; };
          }
        } else { n.dataset.src = ''; n.classList.remove('has-img'); n.textContent = c.logo; }
      });
      var mq = el('#marquee-track');
      if (mq) mq.innerHTML = ('<span>' + esc(c.marquee) + '</span>').repeat(8);
      var cs = el('#contacts');
      if (cs) {
        var sh = ['var(--primary)', 'var(--secondary)', 'var(--accent)'];
        cs.innerHTML = c.contacts.map(function (k, i) {
          return '<a class="card contact tilt-card" style="--shadow-color:' + sh[i % 3] + '" target="_blank" rel="noopener" href="' + esc(k.url) + '"><strong>' + icon(k) + ' ' + esc(k.label) + '</strong><span>' + esc(k.url.replace(/^https?:\/\//, '')) + '</span></a>';
        }).join('');
      }
      var st = el('#custom-css');
      if (!st) { st = document.createElement('style'); st.id = 'custom-css'; document.head.appendChild(st); }
      st.textContent = c.customCss || '';
      var fav = el('link[rel=icon]');
      if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
      fav.href = c.logoUrl || ('data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="' + c.theme.primary + '"/><text x="32" y="46" font-size="40" font-weight="900" text-anchor="middle" font-family="Arial Black">' + esc(c.logo.charAt(0)) + '</text></svg>'));
      document.dispatchEvent(new CustomEvent('pcdn:config', { detail: c }));
    });
  }

  function toast(msg, bad) {
    var box = el('#toast');
    if (!box) { box = document.createElement('div'); box.id = 'toast'; document.body.appendChild(box); }
    var t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = msg;
    box.appendChild(t); setTimeout(function () { t.remove(); }, 2600);
  }
  function copy(text) {
    var done = function () { toast('Tersalin!'); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() {
      var a = document.createElement('textarea'); a.value = text; a.style.position = 'fixed'; a.style.opacity = '0';
      document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('Gagal copy', true); } a.remove();
    }
  }
  function bytes(n) { if (n < 1024) return n + ' B'; if (n < 1048576) return (n / 1024).toFixed(1) + ' KB'; return (n / 1048576).toFixed(2) + ' MB'; }

  applyConfig(cfg);
  var isAdminPage = /admin/.test(location.pathname);
  var ready = fetch('/api/config' + (isAdminPage ? '?t=' + Date.now() : '')).then(function (r) { return r.json(); }).then(function (j) {
    if (j && j.config) { setup = j.setup; try { localStorage.setItem('pcdn_cfg', JSON.stringify(j.config)); } catch (e) {} applyConfig(j.config); }
    return cfg;
  }).catch(function () { return cfg; });

  onReady(function () {
    document.querySelectorAll('[data-origin]').forEach(function (n) { n.textContent = location.origin; });
    document.querySelectorAll('pre').forEach(function (p) {
      var b = document.createElement('button'); b.className = 'copy'; b.type = 'button'; b.textContent = 'COPY';
      b.onclick = function () { copy(p.innerText.replace(/COPY\s*$/, '')); }; p.appendChild(b);
    });
  });

  window.PCDN = {
    PRESETS: PRESETS, FONTS: FONTS, EXT: EXT, ready: ready, config: function () { return cfg; }, setup: function () { return setup; },
    applyConfig: applyConfig, toast: toast, copy: copy, bytes: bytes, esc: esc, clone: clone,
    token: function () { try { return localStorage.getItem('pcdn_token') || ''; } catch (e) { return ''; } },
    setToken: function (t) { try { t ? localStorage.setItem('pcdn_token', t) : localStorage.removeItem('pcdn_token'); } catch (e) {} }
  };
})();
