(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var state = null, dirty = false;
  var COLORS = [['bg','Background'],['surface','Kartu'],['fg','Teks'],['ink','Teks di tombol'],['line','Garis border'],['primary','Neon utama'],['secondary','Neon kedua'],['accent','Neon ketiga'],['shadowColor','Warna bayangan']];
  var get = function (o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  var set = function (o, p, v) { var k = p.split('.'), l = k.pop(); k.reduce(function (a, x) { return a[x]; }, o)[l] = v; };

  function api(path, opts) {
    opts = opts || {}; opts.headers = Object.assign({}, opts.headers);
    var t = PCDN.token(); if (t) opts.headers.Authorization = 'Bearer ' + t;
    return fetch(path, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401 && path !== '/api/login') { PCDN.setToken(''); showLogin(); }
        if (!r.ok) throw new Error(j.error || 'Error ' + r.status);
        return j;
      });
    });
  }
  function showLogin() { $('#loginView').hidden = false; $('#panel').hidden = true; $('#logout').hidden = true; $('#savebar').hidden = true; }
  function showPanel() { $('#loginView').hidden = true; $('#panel').hidden = false; $('#logout').hidden = false; }

  $('#loginBtn').onclick = login; $('#pw').onkeydown = function (e) { if (e.key === 'Enter') login(); };
  function login() {
    var b = $('#loginBtn'), er = $('#loginErr'); b.disabled = true; er.hidden = true;
    api('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: $('#pw').value }) })
      .then(function (j) { PCDN.setToken(j.token); $('#pw').value = ''; boot(); })
      .catch(function (e) { er.textContent = e.message; er.hidden = false; })
      .then(function () { b.disabled = false; });
  }
  $('#logout').onclick = function () { PCDN.setToken(''); showLogin(); };

  function boot() {
    api('/api/login').then(function () {
      showPanel();
      return fetch('/api/config?t=' + Date.now()).then(function (r) { return r.json(); });
    }).then(function (j) {
      state = PCDN.clone(j.config); renderAll(); setStatus(j.setup); tab('general'); loadFiles();
    }).catch(function () { showLogin(); });
  }

  function setStatus(s) {
    var e = $('#setupSt');
    e.textContent = s === 'ok' ? 'Terhubung ke GitHub' : s === 'missing-env' ? 'Env GH_TOKEN / GH_REPO belum diisi' : 'GitHub error, cek token & repo';
    e.className = 'sticker ' + (s === 'ok' ? 'status-ok' : 'status-bad');
  }

  function tab(n) {
    $$('.tab-btn').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === n); });
    $$('.pane').forEach(function (p) { p.classList.toggle('on', p.id === 'tab-' + n); });
  }
  $$('.tab-btn').forEach(function (b) { b.onclick = function () { tab(b.dataset.tab); }; });

  function markDirty() { dirty = true; $('#savebar').hidden = false; }
  function live() { PCDN.applyConfig(state); outs(); }
  function outs() { $$('[data-out]').forEach(function (o) { o.textContent = get(state, o.dataset.out) + (o.dataset.unit || ''); }); }

  function fill(except) {
    $$('[data-k]').forEach(function (n) {
      if (n === except) return;
      var v = get(state, n.dataset.k);
      if (n.type === 'checkbox') n.checked = !!v; else n.value = v == null ? '' : v;
    });
    outs();
  }

  function buildColors() {
    $('#colors').innerHTML = COLORS.map(function (c) {
      var k = 'theme.' + c[0];
      return '<div class="field"><label>' + c[1] + '</label><div class="color-row"><input type="color" data-k="' + k + '" aria-label="' + c[1] + '"><input class="input" type="text" data-k="' + k + '" data-hex="1" maxlength="7" aria-label="Hex ' + c[1] + '"></div></div>';
    }).join('');
  }
  function buildPresets() {
    $('#presets').innerHTML = Object.keys(PCDN.PRESETS).map(function (k) {
      var p = PCDN.PRESETS[k];
      return '<button class="preset" data-p="' + k + '" aria-pressed="false" type="button"><b>' + p.label + '</b><span class="sw-row">' +
        [p.bg, p.primary, p.secondary, p.accent].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span></button>';
    }).join('');
  }
  $('#presets').onclick = function (e) {
    var b = e.target.closest('[data-p]'); if (!b) return;
    Object.assign(state.theme, PCDN.PRESETS[b.dataset.p], { preset: b.dataset.p, label: undefined });
    delete state.theme.label; fill(); live(); markPreset(); markDirty();
  };
  function markPreset() { $$('.preset').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === state.theme.preset); }); }
  $('#resetTheme').onclick = function () {
    var p = Object.assign({}, PCDN.PRESETS.neon, { preset: 'neon' }); delete p.label;
    state.theme = p; fill(); live(); markPreset(); markDirty();
  };

  function onInput(e) {
    var n = e.target.closest('[data-k]'); if (!n) return;
    var v;
    if (n.type === 'checkbox') v = n.checked;
    else if (n.type === 'range') v = Number(n.value);
    else v = n.value;
    if (n.dataset.hex && !/^#[0-9a-f]{6}$/i.test(v)) return;
    set(state, n.dataset.k, v);
    if (/^theme\./.test(n.dataset.k) && n.dataset.k !== 'theme.preset') { state.theme.preset = 'custom'; markPreset(); }
    $$('[data-k="' + n.dataset.k + '"]').forEach(function (o) { if (o !== n && o.type !== 'checkbox') o.value = v; });
    live(); markDirty();
  }
  document.addEventListener('input', onInput); document.addEventListener('change', onInput);

  function renderContacts() {
    $('#contactRows').innerHTML = state.contacts.map(function (c, i) {
      return '<div class="crow"><input class="input" data-ci="' + i + '" data-f="label" placeholder="Label" value="' + PCDN.esc(c.label) + '" maxlength="40">' +
        '<input class="input" data-ci="' + i + '" data-f="url" placeholder="https://..." value="' + PCDN.esc(c.url) + '">' +
        '<button class="btn sm danger" data-del="' + i + '">Hapus</button></div>';
    }).join('') || '<p class="hint">Belum ada kontak.</p>';
  }
  $('#contactRows').addEventListener('input', function (e) {
    var n = e.target; if (n.dataset.ci == null) return;
    state.contacts[n.dataset.ci][n.dataset.f] = n.value; live(); markDirty();
  });
  $('#contactRows').addEventListener('click', function (e) {
    var b = e.target.closest('[data-del]'); if (!b) return;
    state.contacts.splice(Number(b.dataset.del), 1); renderContacts(); live(); markDirty();
  });
  $('#addContact').onclick = function () {
    if (state.contacts.length >= 8) return PCDN.toast('Maksimal 8 kontak', true);
    state.contacts.push({ label: 'Kontak baru', url: 'https://' }); renderContacts(); live(); markDirty();
  };

  function renderAll() { buildColors(); buildPresets(); fill(); renderContacts(); markPreset(); live(); }

  $('#saveBtn').onclick = function () {
    var b = $('#saveBtn'); b.disabled = true;
    api('/api/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(state) })
      .then(function (j) {
        state = PCDN.clone(j.config); try { localStorage.setItem('pcdn_cfg', JSON.stringify(state)); } catch (e) {}
        dirty = false; $('#savebar').hidden = true; renderAll(); PCDN.toast('Tersimpan!');
      }).catch(function (e) { PCDN.toast(e.message, true); })
      .then(function () { b.disabled = false; });
  };
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  $('#exp').onclick = function () {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    a.download = 'punggs-cdn-config.json'; a.click();
  };
  $('#imp').onchange = function (e) {
    var f = e.target.files[0]; if (!f) return;
    f.text().then(function (t) {
      var j = JSON.parse(t); state = Object.assign(PCDN.clone(state), j);
      state.theme = Object.assign({}, PCDN.clone(state.theme), j.theme || {});
      renderAll(); markDirty(); PCDN.toast('Diimpor. Klik Simpan buat nerapin.');
    }).catch(function () { PCDN.toast('File JSON tidak valid', true); });
    e.target.value = '';
  };

  // ===== files =====
  function loadFiles() {
    $('#fileList').innerHTML = '<p class="hint">Memuat...</p>';
    api('/api/files').then(function (j) {
      $('#fCount').textContent = j.files.length + ' file'; $('#fSize').textContent = PCDN.bytes(j.total);
      if (!j.files.length) { $('#fileList').innerHTML = '<p class="hint">Belum ada file. Upload dari halaman utama.</p>'; return; }
      $('#fileList').innerHTML = j.files.map(function (f) {
        var orig = f.name.replace(/^[a-z0-9]+-[a-f0-9]{6}-/, ''), e = (orig.split('.').pop() || '').toLowerCase();
        var img = /^(jpg|jpeg|png|gif|webp|avif|bmp|ico|svg)$/.test(e);
        return '<div class="file-row">' + (img ? '<img class="thumb" loading="lazy" alt="" src="' + f.url + '">' : '<div class="ftype">' + PCDN.esc(e.slice(0, 4)) + '</div>') +
          '<div class="meta"><b>' + PCDN.esc(orig) + '</b><small>' + PCDN.bytes(f.size) + ' • ' + new Date(f.time).toLocaleString('id-ID') + '</small></div>' +
          '<button class="btn sm" data-copy="' + f.url + '">Copy</button><a class="btn sm ghost" target="_blank" rel="noopener" href="' + f.url + '">Buka</a>' +
          '<button class="btn sm danger" data-rm="' + f.name + '">Hapus</button></div>';
      }).join('');
    }).catch(function (e) { $('#fileList').innerHTML = '<p class="err">' + PCDN.esc(e.message) + '</p>'; });
  }
  $('#fRefresh').onclick = loadFiles;
  $('#fileList').addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]'), d = e.target.closest('[data-rm]');
    if (c) PCDN.copy(location.origin + c.dataset.copy);
    if (d && confirm('Hapus file ini permanen? Link-nya bakal mati.')) {
      d.disabled = true;
      api('/api/files?name=' + encodeURIComponent(d.dataset.rm), { method: 'DELETE' })
        .then(function () { PCDN.toast('Terhapus'); loadFiles(); }).catch(function (er) { PCDN.toast(er.message, true); d.disabled = false; });
    }
  });

  // ===== logo =====
  $('#logoFile').onchange = function (e) {
    var f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (!/^image\//.test(f.type)) return PCDN.toast('Pilih file gambar', true);
    if (f.size > 3 * 1048576) return PCDN.toast('Logo maksimal 3 MB', true);
    fetch('/api/upload', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream', 'X-Filename': encodeURIComponent(f.name), Authorization: 'Bearer ' + PCDN.token() }, body: f })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error); state.logoUrl = j.url; fill(); live(); markDirty(); PCDN.toast('Logo terpasang. Klik Simpan.'); })
      .catch(function (er) { PCDN.toast(er.message, true); });
  };
  $('#logoClear').onclick = function () { state.logoUrl = ''; fill(); live(); markDirty(); };

  showLogin();
  if (PCDN.token()) boot();
})();
