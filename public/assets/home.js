(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var drop = $('#drop'), input = $('#file'), queue = $('#queue');
  var busy = false, jobs = [];
  var MINE = 'pcdn_mine';

  function mine() { try { return JSON.parse(localStorage.getItem(MINE) || '[]'); } catch (e) { return []; } }
  function saveMine(a) { try { localStorage.setItem(MINE, JSON.stringify(a.slice(0, 30))); } catch (e) {} }
  function ext(n) { var m = /\.([a-z0-9]+)$/i.exec(n); return m ? m[1].toLowerCase() : ''; }
  function isImg(n) { return /^(jpg|jpeg|png|gif|webp|avif|bmp|ico|svg)$/.test(ext(n)); }

  function limits() {
    var c = PCDN.config(), locked = !c.publicUpload && !PCDN.token();
    $('#limits').textContent = 'Maks ' + c.maxMB + ' MB per file';
    $('#stMax').textContent = 'Maks ' + c.maxMB + ' MB';
    $('#lockNote').hidden = !locked;
    drop.style.opacity = locked ? .45 : 1; drop.style.pointerEvents = locked ? 'none' : '';
  }
  document.addEventListener('pcdn:config', limits);

  function add(files) {
    var c = PCDN.config();
    Array.prototype.forEach.call(files, function (f) {
      var e = ext(f.name), item = document.createElement('div'); item.className = 'q-item';
      item.innerHTML = '<div class="q-top"><span>' + PCDN.esc(f.name) + '</span><small>' + PCDN.bytes(f.size) + '</small></div><div class="bar"><i></i></div><div class="q-err" hidden></div>';
      queue.prepend(item);
      var err = null;
      if (PCDN.EXT.indexOf(e) < 0) err = 'Format .' + (e || '?') + ' belum didukung. Cek daftar format di Docs.';
      else if (f.size > c.maxMB * 1048576) err = 'Kegedean. Maksimal ' + c.maxMB + ' MB.';
      else if (!f.size) err = 'File kosong.';
      if (err) return fail(item, err);
      jobs.push({ f: f, item: item }); run();
    });
  }
  function fail(item, msg) {
    item.classList.add('fail'); var e = item.querySelector('.q-err'); e.hidden = false; e.textContent = msg;
    item.querySelector('.bar').hidden = true;
  }
  function run() {
    if (busy || !jobs.length) return;
    busy = true; var j = jobs.shift();
    send(j.f, j.item).then(function (r) { done(j, r); }, function (e) { fail(j.item, e.message); })
      .then(function () { busy = false; run(); });
  }
  var CHUNK = 3 * 1048576;
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function xhr(url, headers, body, onprog) {
    return new Promise(function (ok, no) {
      var x = new XMLHttpRequest(); x.open('POST', url);
      Object.keys(headers).forEach(function (k) { x.setRequestHeader(k, headers[k]); });
      if (onprog) x.upload.onprogress = function (e) { if (e.lengthComputable) onprog(e.loaded); };
      x.onload = function () {
        var j = {}; try { j = JSON.parse(x.responseText); } catch (e) {}
        if (x.status < 300 && j.ok) ok(j);
        else no(new Error(j.error || (x.status === 413 ? 'File kegedean untuk server.' : 'Gagal upload (' + x.status + ')')));
      };
      x.onerror = function () { no(new Error('Koneksi putus. Coba lagi.')); };
      x.send(body || null);
    });
  }
  function send(f, item) {
    var bar = item.querySelector('.bar>i'), lab = item.querySelector('small');
    var setp = function (n) { bar.style.width = Math.min(100, n / f.size * 100) + '%'; };
    var hd = { 'X-Filename': encodeURIComponent(f.name) }, t = PCDN.token();
    if (t) hd.Authorization = 'Bearer ' + t;
    if (f.size <= CHUNK) return xhr('/api/upload', Object.assign({ 'Content-Type': 'application/octet-stream' }, hd), f, setp);
    var base = PCDN.bytes(f.size);
    return xhr('/api/upload?action=init', Object.assign({ 'X-Size': String(f.size) }, hd), null).then(function (init) {
      var T = { 'X-Upload-Token': init.token, 'Content-Type': 'application/octet-stream' }, i = 0;
      function next() {
        if (i >= init.total) return xhr('/api/upload?action=done', T, null);
        lab.textContent = base + ' • bagian ' + (i + 1) + '/' + init.total;
        var off = i * init.chunk, blob = f.slice(off, Math.min(f.size, off + init.chunk)), tries = 0;
        function attempt() {
          return xhr('/api/upload?action=part&i=' + i, T, blob, function (l) { setp(off + l); }).catch(function (e) {
            if (++tries >= 3) throw e; return sleep(900 * tries).then(attempt);
          });
        }
        return attempt().then(function () { i++; setp(i * init.chunk); return next(); });
      }
      return next();
    });
  }
  function done(j, r) {
    var url = location.origin + r.url, item = j.item;
    var a = mine(); a.unshift({ name: r.original, url: r.url, size: r.size, t: Date.now() }); saveMine(a);
    item.querySelector('.bar').hidden = true;
    var head = item.querySelector('.q-top');
    if (isImg(r.name)) head.insertAdjacentHTML('beforebegin', '<div class="q-head"><img class="thumb" alt="" src="' + PCDN.esc(r.url) + '"></div>'), item.querySelector('.q-head').appendChild(head);
    item.insertAdjacentHTML('beforeend',
      '<div class="res-row"><input class="input" readonly value="' + PCDN.esc(url) + '" aria-label="Link CDN">' +
      '<button class="btn sm" data-c="' + PCDN.esc(url) + '">Copy link</button></div>' +
      '<div class="res-row"><button class="btn sm sec" data-c="![' + PCDN.esc(r.original) + '](' + PCDN.esc(url) + ')">Markdown</button>' +
      '<button class="btn sm acc" data-c="&lt;img src=&quot;' + PCDN.esc(url) + '&quot;&gt;">HTML</button>' +
      '<a class="btn sm ghost" target="_blank" rel="noopener" href="' + PCDN.esc(r.url) + '">Buka</a></div>');
    renderMine(); PCDN.toast('Upload sukses!');
  }
  function renderMine() {
    var a = mine(), box = $('#mine');
    $('#mineClear').hidden = !a.length;
    if (!a.length) { box.innerHTML = '<p class="hint">Belum ada. File yang kamu upload di browser ini bakal muncul di sini.</p>'; return; }
    box.innerHTML = a.map(function (f, i) {
      var u = location.origin + f.url;
      return '<div class="mine-row"><div class="meta"><b>' + PCDN.esc(f.name) + '</b><small>' + PCDN.bytes(f.size) + ' • ' + new Date(f.t).toLocaleString('id-ID') + '</small></div>' +
        '<button class="btn sm" data-c="' + PCDN.esc(u) + '">Copy</button><a class="btn sm ghost" target="_blank" rel="noopener" href="' + PCDN.esc(f.url) + '">Buka</a></div>';
    }).join('');
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]'); if (b) { e.preventDefault(); PCDN.copy(b.getAttribute('data-c').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')); }
  });
  $('#mineClear').onclick = function () { saveMine([]); renderMine(); };
  input.onchange = function () { add(input.files); input.value = ''; };
  drop.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } };
  ['dragenter', 'dragover'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
  drop.addEventListener('drop', function (e) { add(e.dataTransfer.files); });
  document.addEventListener('paste', function (e) {
    var f = e.clipboardData && e.clipboardData.files; if (f && f.length) add(f);
  });
  renderMine(); limits();
})();
