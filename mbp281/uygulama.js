/* MBP281 uygulama bölümü: sınav provaları (8 soru, tek şablon, 45-50 satır), hocanın çalışma dosyası gibi denemeler ve küçük çalışmalar.
   motor.js'e EKLENTI ile bağlanır. Kodu php.js çalıştırır, sina.js puanlar. */
(function () {
  'use strict';
  var L = window.GOREVLER || [], DN = window.DENEMELER || [], TOPICS = window.TOPICS || [], G = {}, KOD = 'mbp281-kod', BEST = 'mbp281-best';
  L.forEach(function (g) { G[g.id] = g; });
  var app, sayac = null, orn = [], bek = {}, bekT, onT;
  function M() { return window.Motor; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function konuAdi(id) { var t = TOPICS.filter(function (x) { return x.id === id; })[0]; return t ? t.title : id; }
  function sakli(k, v) { var o = M().oku(KOD); if (v === undefined) return k in bek ? bek[k] : o[k]; if (v === null) delete o[k]; else o[k] = v; M().yaz(KOD, o); }
  function sonraSakla(k, v) { bek[k] = v; clearTimeout(bekT); bekT = setTimeout(bosalt, 300); }
  function bosalt() { clearTimeout(bekT); var b = bek; bek = {}; for (var k in b) sakli(k, b[k]); }
  window.addEventListener('pagehide', bosalt);
  function cozuldu(id) { return M().oku(BEST)['g-' + id] === 100; }
  function kodKutu(k) { return '<div class="codeblock"><pre class="code">' + PHP.renkli(k) + '</pre></div>'; }

  function satirSay(k) { return String(k || '').split('\n').filter(function (x) { return x.trim(); }).length; }
  function soruSatir(s) { return s.alan.reduce(function (t, a) { return t + satirSay(a.coz); }, 0); }
  function cozSatir(d) { return d.sorular.reduce(function (t, s) { return t + soruSatir(s); }, 0); }
  function prova(d) { return /^sinav/.test(d.id); }
  function enler(l) { var a = Math.min.apply(null, l), b = Math.max.apply(null, l); return a === b ? '' + a : a + '–' + b; }

  /* ---------- Editör ---------- */
  function editor(kap, a) { // {kod, sakla, enaz, ad, degisti, dugme: html}
    var ilk = a.kod || '', kayitli = a.sakla ? sakli(a.sakla) : null;
    kap.innerHTML = '<div class="ide"><div class="ide-kod"><pre class="ide-no" aria-hidden="true"></pre><div class="ide-kay"><div class="ide-ic"><pre class="code" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" placeholder="Kodunu buraya yaz" aria-label="' + esc(a.ad || 'PHP kodu') + '. Tab girinti yapar, çıkmak için önce Esc’e bas."></textarea></div></div></div>' + (a.dugme ? '<div class="ide-alt">' + a.dugme + '</div>' : '') + '</div>';
    var ta = kap.querySelector('textarea'), pre = kap.querySelector('pre.code'), no = kap.querySelector('.ide-no'), cik = false;
    ta.value = kayitli == null ? ilk : kayitli;
    function ciz(hat) {
      var k = ta.value, n = Math.max(k.split('\n').length, a.enaz || 3), s = ''; pre.innerHTML = PHP.renkli(k) + '\n';
      for (var i = 1; i <= n; i++) s += (i === hat ? '<b>' + i + '</b>' : i) + '\n'; no.innerHTML = s; pre.style.minHeight = 'calc(' + n + ' * 1.65em + 28px)';
    }
    function degis() { ciz(); if (a.sakla) sonraSakla(a.sakla, ta.value === ilk ? null : ta.value); if (a.degisti) a.degisti(); }
    function yaz(m) { ta.focus(); if (!document.execCommand || !document.execCommand(m ? 'insertText' : 'delete', false, m)) { ta.setRangeText(m, ta.selectionStart, ta.selectionEnd, 'end'); degis(); } }
    ta.addEventListener('input', degis); ta.addEventListener('blur', function () { cik = false; });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (a.kos) a.kos(); return; }
      if (e.key === 'Escape') { cik = true; return; }
      var b = ta.selectionStart, sat = ta.value.slice(ta.value.lastIndexOf('\n', b - 1) + 1, b), g = /^[ \t]*/.exec(sat)[0];
      if (e.key === 'Tab' && !cik) {
        e.preventDefault(); if (!e.shiftKey) { yaz('    '); return; }
        var bas = b - sat.length, m = /^ {1,4}/.exec(ta.value.slice(bas)); if (m) { ta.setSelectionRange(bas, bas + m[0].length); yaz(''); var y = Math.max(bas, b - m[0].length); ta.setSelectionRange(y, y); }
      } else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); yaz('\n' + g + (/\{\s*$/.test(sat) ? '    ' : '')); }
      else if (e.key === '}' && sat && !sat.trim() && ta.selectionEnd === b && /    $/.test(sat)) { e.preventDefault(); ta.setSelectionRange(b - 4, b); yaz('}'); }
    });
    ciz();
    return { deger: function () { return ta.value; }, koy: function (k) { if (ta.value === k) return; ta.focus({ preventScroll: true }); ta.select(); yaz(k); if (ta.value !== k) { ta.value = k; degis(); } }, sil: function () { ta.value = ilk; degis(); }, isaret: ciz, odak: function () { ta.focus(); }, ilk: ilk };
  }

  /* ---------- Hata yazısı ---------- */
  function hataYaz(h, yer) {
    var tr = PHP.acikla(h.mesaj), php = !/^(yazim|sinir|bilinmiyor)$/.test(h.tur);
    return '<p class="uc-hata"><b>' + (h.tur === 'yazim' ? 'Yazım hatası' : h.tur === 'sinir' ? 'Durduruldu' : h.tur === 'bilinmiyor' ? 'Editör bunu bilmiyor' : 'PHP hatası') + (yer ? ' · ' + yer : '') + '</b>' + esc(tr || h.mesaj) + (php && tr ? '<code>' + esc(h.mesaj) + '</code>' : '') + '</p>';
  }
  function uyariYaz(l) { // aynı uyarı bir kez
    var g = {}; return l.filter(function (u) { var k = u.m; if (g[k]) return false; return (g[k] = 1); }).slice(0, 4).map(function (u) { return '<p class="uyari"><b>Uyarı' + (u.yer ? ' · ' + u.yer : '') + '</b> ' + esc(PHP.acikla(u.m) || u.m) + '<code>' + esc(u.m) + '</code></p>'; }).join('');
  }

  /* ---------- Küçük çalışma ve anlatım örnekleri ---------- */
  function cikti(r, bas, ilkDosya) { // bas: öğrencinin ilk satırından önceki satır sayısı
    var y = r.hata && r.hata.satir > bas ? (r.hata.satir - bas) + '. satır' : '';
    var h = '<span class="uc-ad">Çıktı</span><pre>' + (r.cikti ? esc(r.cikti) : '<i>Ekrana bir şey yazılmadı.</i>') + '</pre>';
    r.yazilan.forEach(function (f) { if (!ilkDosya || r.dosyalar[f] !== ilkDosya[f]) h += '<span class="uc-ad">' + esc(f) + ' (yeni hâli)</span><pre>' + esc(r.dosyalar[f]) + '</pre>'; });
    return h + (r.hata ? hataYaz(r.hata, y) : '') + uyariYaz(r.uyari.map(function (u) { return { m: u.m, yer: u.l > bas ? (u.l - bas) + '. satır' : '' }; }));
  }
  function ortam(t) {
    var h = t.on ? '<div class="hazir"><span>Hazır verilen</span>' + kodKutu(t.on) + '</div>' : '';
    if (t.get && Object.keys(t.get).length) h += '<p class="istek"><b>Adres</b> <code>sayfa.php?' + esc(Object.keys(t.get).map(function (k) { return k + '=' + t.get[k]; }).join('&')) + '</code></p>';
    if (t.post) h += '<p class="istek"><b>Gelen form (POST)</b> <code>' + esc(Object.keys(t.post).map(function (k) { return k + ' = "' + t.post[k] + '"'; }).join(', ')) + '</code></p>';
    for (var f in t.dosyalar || {}) h += '<div class="hazir"><span>' + esc(f) + '</span><pre class="dosya">' + esc(t.dosyalar[f]) + '</pre></div>';
    return h;
  }
  function gorevSonuc(g, r) {
    var iyi = r.filter(function (x) { return x.ok; }).length, ilk = r.findIndex(function (x) { return !x.ok; });
    return '<div class="snc ' + (iyi === r.length ? 'iyi' : '') + '"><b class="snc-bas">' + (iyi === r.length ? 'Bütün denemelerden geçti' : iyi + ' / ' + r.length + ' denemeden geçti') + '</b>' + r.map(function (x, i) {
      var t = g.testler[i], ad = t.son && !t.on ? t.son : t.on && t.on.length < 60 ? t.on.replace(/\n/g, ' ') : t.post ? 'Form: ' + JSON.stringify(t.post) : t.get ? 'Adres: ' + (JSON.stringify(t.get) === '{}' ? 'değer yok' : JSON.stringify(t.get)) : 'Deneme ' + (i + 1), bas = x.bas;
      return '<details' + (i === ilk ? ' open' : '') + '><summary><i class="' + (x.ok ? 'ok' : 'bad') + '">' + (x.ok ? '✓' : '✗') + '</i><span>' + esc(ad) + '</span></summary>' + (x.ok ? '' : '<p>' + (x.r.hata ? '' : esc(x.neden)) + '</p>') + '<div class="uc ic">' + cikti(x.r, bas, t.dosyalar) + '</div></details>';
    }).join('') + '</div>';
  }
  function calisma(kap, g, bitti) {
    var ed = editor(kap, { kod: g.basla || '', sakla: 'g-' + g.id, enaz: Math.max(6, (g.basla || '').split('\n').length), kos: kos, dugme: '<button type="button" class="btn" data-i="kontrol">Kontrol et</button><button type="button" class="btn ghost" data-i="kos">Çalıştır</button><span class="sp"></span><kbd>Ctrl + Enter</kbd><button type="button" class="ide-duz" data-i="sil">' + (g.basla ? 'İlk hâline döndür' : 'Temizle') + '</button>' }), son = document.createElement('div');
    son.setAttribute('aria-live', 'polite'); son.className = 'ide-son'; kap.querySelector('.ide').appendChild(son);
    function kos() { var t = g.testler[0], r = SINA.gorevKos(t, ed.deger()), b = 1 + (t.on ? t.on.split('\n').length : 0); ed.isaret(r.hata ? r.hata.satir - b : 0); son.innerHTML = '<div class="uc">' + cikti(r, b, t.dosyalar) + '</div>'; }
    kap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (!b) return;
      if (b.dataset.i === 'sil') { ed.koy(ed.ilk); son.innerHTML = ''; return; }
      if (!ed.deger().trim()) { son.innerHTML = '<p class="uyari">Önce kodunu yaz.</p>'; ed.odak(); return; }
      if (b.dataset.i === 'kos') return kos();
      var r = SINA.gorevSina(g, ed.deger()), h = r[0].r.hata; ed.isaret(h ? h.satir - r[0].bas : 0); son.innerHTML = gorevSonuc(g, r); if (r.every(function (x) { return x.ok; })) bitti();
    });
    return ed;
  }
  function yardim(kap, o) { // {ipucu, cozum: html, al}
    var n = 0; kap.innerHTML = '<div class="yrd"><button type="button" class="btn ghost" data-y="ip">İpucu</button><button type="button" class="btn ghost" data-y="coz">Çözümü göster</button></div><ol class="ipl" hidden></ol><div class="coz"></div>';
    kap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-y]'); if (!b) return;
      if (b.dataset.y === 'ip') { var l = kap.querySelector('.ipl'); l.hidden = false; l.insertAdjacentHTML('beforeend', '<li>' + M().fmt(o.ipucu[n++]) + '</li>'); b.textContent = n < o.ipucu.length ? 'Sıradaki ipucu (' + n + '/' + o.ipucu.length + ')' : 'İpuçları bitti'; b.disabled = n >= o.ipucu.length; }
      else if (b.dataset.y === 'coz') { var c = kap.querySelector('.coz'); if (c.innerHTML) { c.innerHTML = ''; b.textContent = 'Çözümü göster'; } else { c.innerHTML = o.cozum + '<button type="button" class="ide-duz" data-y="al">Çözümü editöre al</button>'; b.textContent = 'Çözümü gizle'; } }
      else o.al();
    });
  }
  function gorevSayfa(g) {
    var s = L[L.indexOf(g) + 1], t = g.testler[0], R = SINA.gorevKos(t, g.cozum), bek = R.cikti;
    app.innerHTML = '<div class="test-head genis"><a class="back" href="#test/konu-' + g.konu[0] + '">← Çalışmalar</a><div class="info">' + g.konu.map(function (k) { return '<a class="badge" href="#tekrar/' + k + '">' + esc(konuAdi(k)) + '</a>'; }).join('') + '<span class="badge best" id="czl"' + (cozuldu(g.id) ? '' : ' hidden') + '>Çözüldü</span></div></div>' +
      '<section class="card gorev"><div class="gorev-bas"><h1>' + esc(g.ad) + '</h1></div><div class="gorev-ic"><div class="gorev-m">' + g.metin.map(function (m) { return '<p>' + M().fmt(m) + '</p>'; }).join('') + ortam(t) + '</div><figure class="ornek-ek"><figcaption>' + (bek ? 'Beklenen çıktı' : 'Beklenen sonuç') + '</figcaption><pre>' + (bek ? esc(bek) : esc(R.yazilan.map(function (f) { return f + ':\n' + R.dosyalar[f]; }).join('\n'))) + '</pre></figure></div>' + (t.son ? '<p class="hint">Kodunun altına sınamak için şu satır eklenir: <code>' + esc(t.son) + '</code></p>' : '') + '<div class="gorev-ed"></div><div class="gorev-alt"></div></section>' +
      (s ? '<p class="siradaki"><a class="btn-link" href="#test/g-' + s.id + '">Sıradaki: ' + esc(s.ad) + ' →</a></p>' : '');
    var ed = calisma(app.querySelector('.gorev-ed'), g, function () { M().best('g-' + g.id, 100); document.getElementById('czl').hidden = false; });
    yardim(app.querySelector('.gorev-alt'), { ipucu: g.ipucu, cozum: kodKutu(g.cozum), al: function () { ed.koy(g.cozum); } });
  }

  /* ---------- ZIP (sıkıştırmasız) ---------- */
  var CRC = null;
  function crc(b) { if (!CRC) { CRC = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } } var r = -1; for (var i = 0; i < b.length; i++) r = CRC[(r ^ b[i]) & 255] ^ (r >>> 8); return (r ^ -1) >>> 0; }
  function zip(dosyalar) {
    var en = new TextEncoder(), par = [], mer = [], yer = 0, d = new Date(), z = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, g = d.getFullYear() - 1980 << 9 | d.getMonth() + 1 << 5 | d.getDate(), n = 0;
    function say(l) { var o = new Uint8Array(l.reduce(function (t, x) { return t + x[1]; }, 0)), i = 0; l.forEach(function (x) { for (var k = 0; k < x[1]; k++) o[i++] = x[0] / Math.pow(256, k) & 255; }); return o; }
    Object.keys(dosyalar).forEach(function (ad) {
      var a = en.encode(ad), v = en.encode(dosyalar[ad]), c = crc(v), ort = [[20, 2], [0x800, 2], [0, 2], [z, 2], [g, 2], [c, 4], [v.length, 4], [v.length, 4], [a.length, 2], [0, 2]], bas = say([[0x04034b50, 4]].concat(ort));
      par.push(bas, a, v); mer.push(say([[0x02014b50, 4], [20, 2]].concat(ort, [[0, 2], [0, 2], [0, 2], [0, 4], [yer, 4]])), a); yer += bas.length + a.length + v.length; n++;
    });
    var mb = mer.reduce(function (t, x) { return t + x.length; }, 0); return new Blob(par.concat(mer, [say([[0x06054b50, 4], [0, 2], [0, 2], [n, 2], [n, 2], [mb, 4], [yer, 4], [0, 2]])]), { type: 'application/zip' });
  }
  function indir(d, kod, ek) {
    var f = {}, k = {}; SINA.alanlar(d).forEach(function (a) { k[a.id] = kod ? kod[a.id] : a.basla || ''; }); f[d.klasor + '/index.php'] = SINA.birlestir(d, k).kaynak; f[d.klasor + '/' + d.json] = d.veri; if (d.css) f[d.klasor + '/style.css'] = d.css;
    var a = document.createElement('a'); a.href = URL.createObjectURL(zip(f)); a.download = 'mbp281-' + d.klasor + (ek || '') + '.zip'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
  }

  /* ---------- Deneme sayfası ---------- */
  function denemeSayfa(d) {
    var ed = {}, sinav = sakli('mod') === 'sinav', bitti = false, t0 = 0, dosya = d.veri, istek = null, sekme = 'sayfa';
    function alanK(a) { return '<div class="alan"><div class="alan-ad"><span>Alan ' + a.id + '</span></div><div class="alan-ed" data-alan="' + a.id + '"></div></div>'; }
    app.innerHTML = '<div class="den"><div class="test-head"><a class="back" href="#test">← Sınavlar</a><h1>' + esc(d.ad) + '</h1><div class="info">' + (d.hoca ? '<span class="badge exam">Hocanın çalışması</span>' : '') + '<span>8 soru · ' + cozSatir(d) + ' satır · 100 puan · 60 dakika</span></div></div><div id="result"></div>' +
      '<section class="card den-giris"><p>' + M().fmt(d.hikaye) + '</p><p class="hint">Bitince dene: ' + M().fmt(d.son) + '</p><div class="den-ust"><div class="mod" role="group" aria-label="Çalışma biçimi"><button type="button" data-mod="calis">Çalışarak</button><button type="button" data-mod="sinav">Sınav gibi</button></div><p id="modYaz"></p><button type="button" class="btn ghost" data-d="bos">XAMPP için boş dosyaları indir</button></div></section>' +
      '<div class="den-iz"><div class="den-sol">' + d.sorular.map(function (s) {
        return '<section class="card gorev soru" id="s-' + s.no + '"><div class="gorev-bas"><span class="n">' + s.no + '</span><h2>' + s.no + '. soru</h2><span class="puan">' + s.puan + ' puan</span></div><div class="gorev-m"><p>' + M().fmt(s.metin) + '</p></div>' + s.alan.map(alanK).join('') + '<div class="soru-son" aria-live="polite"></div><div class="soru-alt"><button type="button" class="btn" data-kontrol="' + s.no + '">Kontrol et</button><div class="gorev-alt"></div></div></section>';
      }).join('') + '</div><aside class="den-sag"><div class="onz"><div class="onz-bas" role="tablist"><button type="button" role="tab" data-s="sayfa">Sayfa</button><button type="button" role="tab" data-s="dosya">' + esc(d.json) + '</button><button type="button" role="tab" data-s="kod">index.php</button></div><div class="onz-ic"></div></div></aside></div>' +
      '<div class="progress sinav-alt"><span id="sbYaz"></span><span class="grow"></span><span class="sure" id="sbSure" title="Kalan süre"></span><button type="button" class="ide-duz" data-d="sil">Baştan başla</button><button type="button" class="btn" data-d="bitir">Bitir<span class="genis-y"> ve puanla</span></button></div></div>';
    var ic = app.querySelector('.onz-ic');
    function kodlar() { var o = {}; for (var k in ed) o[k] = ed[k].deger(); return o; }
    function satirim() { var k = kodlar(); return SINA.alanlar(d).reduce(function (t, a) { return t + (SINA.bosMu(a, k[a.id]) ? 0 : satirSay(k[a.id])); }, 0); }
    function yazildi() { var k = kodlar(), n = d.sorular.filter(function (s) { return !s.alan.every(function (a) { return SINA.bosMu(a, k[a.id]); }); }).length; document.getElementById('sbYaz').innerHTML = '<span>Yazılan: ' + n + ' / 8</span> <span>' + satirim() + ' / ' + cozSatir(d) + ' satır</span>'; }
    function kos(ist) { var o = SINA.istek(d, ist || {}), b = SINA.birlestir(d, kodlar()); o.dosyalar[d.json] = dosya; var r = PHP.calistir(b.kaynak, o); r.yer = b.yer; return r; }
    function yerYaz(r, l) { var y = SINA.nerede(r.yer, l); return y ? 'alan ' + y.alan + ', ' + y.satir + '. satır' : 'hazır kod, ' + l + '. satır'; }
    function sayfaKod(c) {
      var ek = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><style>' + d.css + '</style>'; c = c.replace(/<link rel="stylesheet" href="style\.css">/, ''); var y = /<head>/.test(c) ? /<head>/ : /<html[^>]*>/; return y.test(c) ? c.replace(y, function (m) { return m + ek; }) : ek + c;
    }
    function goster() { // sekme içeriği; istek varsa önce onu çalıştırır
      app.querySelectorAll('[data-s]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.s === sekme); });
      if (sekme === 'dosya') { ic.innerHTML = '<pre class="dosya">' + esc(dosya) + '</pre><div class="onz-alt"><button type="button" class="ide-duz" data-d="dosya">Dosyayı ilk hâline döndür</button></div>'; return; }
      if (sekme === 'kod') {
        var b = SINA.birlestir(d, kodlar()), sat = PHP.renkli(b.kaynak).split('\n'), i, h = '', ac = ''; // ac: önceki satırdan süren renk (çok satırlı metin ya da açıklama)
        for (i = 0; i < sat.length; i++) { sat[i] = ac + sat[i]; var et = sat[i].match(/<\/?span[^>]*>/g) || [], sonE = et[et.length - 1]; ac = sonE && sonE[1] !== '/' ? sonE : ''; if (ac) sat[i] += '</span>'; h += '<span class="' + (SINA.nerede(b.yer, i + 1) ? 'sn' : '') + '">' + (sat[i] || ' ') + '</span>'; } ic.innerHTML = '<pre class="code tam">' + h + '</pre><div class="onz-alt"><button type="button" class="ide-duz" data-d="kodlu">Kodumla ZIP indir</button></div>'; return;
      }
      var not = '', r = kos(istek), adr = 'localhost/' + d.klasor + '/';
      if (istek) {
        var v = istek.post || istek.get, q = Object.keys(v).map(function (k) { return k + '=' + v[k]; }).join('&');
        if (istek.post) not = 'POST ile gönderildi: <code>' + esc(q) + '</code>'; else adr += '?' + q;
        if (!r.hata && r.konum) { var degis = r.dosyalar[d.json] !== dosya; dosya = r.dosyalar[d.json]; not += degis ? ' · kaydedildi, sayfa yeniden açıldı.' : ' · sayfa yönlendi ama ' + esc(d.json) + ' değişmedi.'; r = kos(null); }
        else if (!r.hata && istek.post) not += ' · kayıt yapılmadı.';
        istek = null;
      }
      ic.innerHTML = '<div class="adres">' + esc(adr) + '</div>' + (not ? '<p class="onz-not">' + not + '</p>' : '') + (r.hata ? hataYaz(r.hata, yerYaz(r, r.hata.satir)) : '') + uyariYaz(r.uyari.map(function (u) { return { m: u.m, yer: yerYaz(r, u.l) }; })) + '<iframe title="Yazdığın sayfanın önizlemesi" sandbox="allow-same-origin allow-forms allow-scripts"></iframe>';
      var f = ic.querySelector('iframe'); if (r.hata && r.hata.tur === 'yazim') { f.remove(); return; }
      f.addEventListener('load', function () {
        var dc = f.contentDocument; if (!dc || !dc.body) return; f.style.height = Math.min(900, Math.max(260, dc.documentElement.scrollHeight + 4)) + 'px';
        dc.addEventListener('submit', function (e) { e.preventDefault(); var v = {}; new FormData(e.target).forEach(function (x, k) { v[k] = String(x); }); istek = e.target.method === 'post' ? { post: v } : { get: v }; goster(); });
        dc.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) e.preventDefault(); });
      });
      f.srcdoc = sayfaKod(r.cikti);
    }
    function degisti() { yazildi(); clearTimeout(onT); onT = setTimeout(goster, 450); }
    SINA.alanlar(d).forEach(function (a) { ed[a.id] = editor(app.querySelector('[data-alan="' + a.id + '"]'), { kod: a.basla || '', sakla: d.id + ':' + a.id, enaz: a.id[0] === '2' ? 2 : 4, ad: 'Alan ' + a.id, degisti: degisti }); });
    function kart(no) { return document.getElementById('s-' + no); }
    function sonuc(s, r) {
      var k = kart(s.no), kutu = k.querySelector('.soru-son'), iyi = r.l.filter(function (x) { return x.ok; }).length, ilk = r.l.findIndex(function (x) { return !x.ok; }), uy = [];
      k.classList.toggle('tam', r.ok); k.classList.toggle('eksik', !r.ok); s.alan.forEach(function (a) { ed[a.id].isaret(0); });
      if (r.bos) { kutu.innerHTML = '<p class="uyari">Bu soru boş.</p>'; return; }
      r.l.forEach(function (x) { x.uyari.forEach(function (u) { if (u.y && s.alan.some(function (a) { return a.id === u.y.alan; })) uy.push({ m: u.m, yer: 'alan ' + u.y.alan + ', ' + u.y.satir + '. satır' }); }); });
      kutu.innerHTML = '<div class="snc ' + (r.ok ? 'iyi' : '') + '"><b class="snc-bas">' + (r.ok ? 'Doğru: ' + s.puan + ' puan' : iyi + ' / ' + r.l.length + ' denemeden geçti') + '</b>' + (s.no === 3 && !ed['2a'].deger().trim() && !r.ok ? '<p class="hint">2a boş. Kontrol, döngü değişkenini <code>' + esc((/as\s+(\$\w+)/.exec(s_('2a').coz) || [])[1]) + '</code> sayıyor.</p>' : '') + r.l.map(function (x, i) {
        var kendi = x.yer && s.alan.some(function (a) { return a.id === x.yer.alan; }); if (kendi && i === ilk) ed[x.yer.alan].isaret(x.yer.satir);
        return '<details' + (i === ilk ? ' open' : '') + '><summary class="' + (x.ok ? 'sade' : '') + '"><i class="' + (x.ok ? 'ok' : 'bad') + '">' + (x.ok ? '✓' : '✗') + '</i><span>' + esc(x.ad) + '</span></summary>' + (x.ok ? '' : x.hata ? hataYaz(x.hata, kendi ? 'alan ' + x.yer.alan + ', ' + x.yer.satir + '. satır' : 'bu alandan sonra gelen kodda') : '<p>' + esc(x.neden) + '</p>') + '</details>';
      }).join('') + '</div>' + uyariYaz(uy);
    }
    function s_(id) { return SINA.alanlar(d).filter(function (a) { return a.id === id; })[0]; }
    function kontrol(s) { var r = SINA.soruSina(d, s.no, kodlar()); sonuc(s, r); return r; }
    function ac() { d.sorular.forEach(function (s) { yardim(kart(s.no).querySelector('.gorev-alt'), { ipucu: s.ipucu, cozum: s.alan.map(function (a) { return (s.alan.length > 1 ? '<p class="alan-ad"><span>Alan ' + a.id + '</span></p>' : '') + kodKutu(a.coz); }).join(''), al: function () { s.alan.forEach(function (a) { ed[a.id].koy(a.coz); }); } }); }); }
    ac();
    function modAyar() {
      app.querySelector('.den').classList.toggle('sinavda', sinav && !bitti); app.querySelectorAll('[data-mod]').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.mod === 'sinav') === sinav); });
      document.getElementById('modYaz').textContent = sinav ? 'Süre işliyor. İpucu, çözüm ve kontrol sonda açılır.' : 'Her soruyu tek tek kontrol et, ipucu al.'; clearInterval(sayac); var e = document.getElementById('sbSure'); e.textContent = '';
      if (!sinav || bitti) return; t0 = Date.now(); d.sorular.forEach(function (s) { kart(s.no).querySelector('.soru-son').innerHTML = ''; kart(s.no).classList.remove('tam', 'eksik'); });
      function yaz() { var x = 3600 - Math.floor((Date.now() - t0) / 1000), m = Math.abs(x); e.textContent = (x < 0 ? '+' : '') + ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); e.classList.toggle('gec', x < 0); } yaz(); sayac = setInterval(yaz, 1000);
    }
    modAyar(); yazildi(); goster();
    function bitir() {
      var k = kodlar(), bos = d.sorular.filter(function (s) { return s.alan.every(function (a) { return SINA.bosMu(a, k[a.id]); }); }).length; if (bos && !window.confirm(bos + ' soru boş. Yine de puanlansın mı?')) return;
      var sureli = sinav && !bitti, dk = Math.max(1, Math.round((Date.now() - t0) / 60000)), top = 0, sat = ''; bitti = true; bosalt();
      d.sorular.forEach(function (s) { var r = kontrol(s), p = r.ok ? s.puan : 0; top += p; kart(s.no).querySelector('.puan').textContent = p + ' / ' + s.puan + ' puan'; sat += '<div class="row"><a href="javascript:void 0" data-git="' + s.no + '">' + s.no + '. ' + esc(BASLIK[s.no]) + '</a><div class="bar"><span style="width:' + (r.ok ? 100 : 0) + '%"></span></div><span class="v">' + p + ' / ' + s.puan + '</span></div>'; });
      M().best(d.id, top); modAyar();
      document.getElementById('result').innerHTML = '<div class="result"><div class="score">' + top + ' <small>/ 100</small></div><p class="ozet">' + (sureli ? dk + ' dakika sürdü. ' : '') + 'Sen ' + satirim() + ' satır yazdın, örnek çözüm ' + cozSatir(d) + ' satır. Her soru ötekilerden bağımsız denendi; bir soru bütün denemelerden geçerse tam puan alır. Gerçek sınavda hoca kısmi puan verebilir.</p><div class="rows">' + sat + '</div><div class="actions"><a class="btn ghost" href="#test">Sınavlara dön</a></div></div>';
      window.scrollTo(0, 0);
    }
    app.querySelector('.den').addEventListener('click', function (e) {
      var b = e.target.closest('[data-kontrol]'); if (b) { kontrol(d.sorular[b.dataset.kontrol - 1]); return; }
      if ((b = e.target.closest('[data-git]'))) { kart(b.dataset.git).scrollIntoView({ behavior: 'smooth' }); return; }
      if ((b = e.target.closest('[data-s]'))) { sekme = b.dataset.s; goster(); return; }
      if ((b = e.target.closest('[data-mod]'))) { var y = b.dataset.mod === 'sinav'; if (y === sinav && !bitti) return; sinav = y; bitti = false; sakli('mod', y ? 'sinav' : null); document.getElementById('result').innerHTML = ''; modAyar(); return; }
      if (!(b = e.target.closest('[data-d]'))) return;
      switch (b.dataset.d) {
        case 'bos': indir(d, null, '-bos'); break; case 'kodlu': indir(d, kodlar()); break; case 'dosya': dosya = d.veri; goster(); break; case 'bitir': bitir(); break;
        case 'sil': if (window.confirm('Bu denemede yazdığın bütün kod silinsin mi?')) { for (var k in ed) ed[k].sil(); bosalt(); birak(); denemeSayfa(d); window.scrollTo(0, 0); }
      }
    });
  }
  var BASLIK = { 1: 'JSON oku', 2: 'foreach ile listele', 3: 'Durum seç', 4: 'Formu al', 5: 'Temizle, boşu yakala', 6: 'Doğrula', 7: 'İşlemi yap', 8: 'Fonksiyonla hesapla' };
  var FARK = { sinav0: 'Hazır başlangıç dosyasındaki 8 boşluk: oyun ekleme, etiket, en az 30 dakikalık oyunların ortalaması.', sinav1: 'Üç alanlı form. Kalan güne ekleme ve paketi değiştirme.', sinav2: 'Stoktan düşme. İstenen adet stokta yoksa hata.', sinav3: 'Vize ve finalden ortalama; iki notu birden güncelleme.', sinav4: 'Yeni kayıt ekleme, id üretme, tutarı hesaplama.', sinav5: 'Kodu kayıtla karşılaştırma, kaydı silme, ortalama.', sinav6: 'GET ile şehir ve kira aralığında arama.',
    deneme1: 'Hocanın gönderdiği çalışma. Önce bunu bitir.', deneme2: 'Hocanınkiyle aynı kalıp, başka sayılar. İlk tekrar için.', deneme3: '8. soruda toplam yerine ortalama; boş liste tuzağı.', deneme4: '7. soruda eldekinden çıkarma; eksiye düşmeme.', deneme5: 'Üç alanlı form; seçime göre ekleme ya da çıkarma.', deneme6: '7. soruda yeni kayıt ekleme ve yeni id üretme.', deneme7: '7. soruda kayıt silme; 4 haneli kod kontrolü.', deneme8: 'GET ile arama; şarta uyanları yeni diziye toplama.' };

  /* ---------- Liste ---------- */
  function listeSayfa(konu) {
    var b = M().oku(BEST), ck = L.filter(function (g) { return cozuldu(g.id); }).length, PR = DN.filter(prova), KD = DN.filter(function (d) { return !prova(d); });
    function kart(d) {
      return '<a class="test-card' + (d.hoca || d.ozel ? ' featured' : '') + '" href="#test/' + d.id + '"><div class="t">' + esc(d.ad) + '</div><div class="d">' + esc(FARK[d.id] || '') + '</div><div class="meta"><span class="badge exam">8 soru · ' + cozSatir(d) + ' satır</span>' + (d.id in b ? '<span class="badge best">En iyi: ' + b[d.id] + '/100</span>' : '') + '</div></a>';
    }
    var boy = PR[0].sorular.map(function (s, i) { return PR.map(function (d) { return soruSatir(d.sorular[i]); }); }), enb = Math.max.apply(null, boy.map(function (l) { return Math.max.apply(null, l); }));
    app.innerHTML = '<header class="kapak"><h1>Sınav ve Çalışma</h1><p class="lead">Finalde <strong>8 soru</strong> var, hepsi <strong>tek şablondan</strong>. Toplam yaklaşık <strong>45–50 satır</strong> PHP yazacaksın. Kodu burada yaz, sayfanın nasıl çalıştığını yanında gör.</p></header>' +
      '<section class="card bicim"><h2>45–50 satır hangi sorulara gidiyor?</h2><ol>' + PR[0].sorular.map(function (s, i) {
        return '<li><span class="n">' + s.no + '</span><b>' + esc(BASLIK[s.no]) + '</b><i style="--b:' + Math.round(Math.max.apply(null, boy[i]) / enb * 100) + '%"></i><span>' + enler(boy[i]) + ' satır</span><span>' + s.puan + ' puan</span></li>';
      }).join('') + '</ol><p class="hint">Satır sayıları aşağıdaki provaların çözümlerinden. Puanlar hocanın çalışma kâğıdından; finalin puan dağılımı açıklanmadı.</p><div class="actions"><a class="btn" href="#test/' + PR[0].id + '">İlk provayı başlat</a><a class="btn ghost" href="#test/kalip">Şablonun tamamını gör</a></div></section>' +
      '<div class="group-title">Sınav provaları</div><p class="lead">Finalin biçiminde: 8 soru, tek konu, ' + enler(PR.map(cozSatir)) + ' satır. “Sınav gibi” seçersen süre işler, ipucu kapanır.</p><div class="test-grid">' + PR.map(kart).join('') + '</div>' +
      '<div class="group-title">Hocanın çalışması ve kısa denemeler</div><p class="lead">Aynı şablon, daha kısa: ' + enler(KD.map(cozSatir)) + ' satır. Önce hocanınkini bitir. Boş dosyaları indirip sınavdaki gibi VS Code ve XAMPP ile de çözebilirsin.</p><div class="test-grid">' + KD.map(kart).join('') + '</div><div class="group-title" id="uyg">Küçük çalışmalar</div><p class="lead">' + ck + ' / ' + L.length + ' çözüldü. Denemede takıldığın sorunun konusundan başla.</p>' + TOPICS.map(function (t) {
        var x = L.filter(function (g) { return g.konu[0] === t.id; }); if (!x.length) return '';
        return '<h3 class="uyg-k" id="k-' + t.id + '">' + esc(t.title) + '</h3><ul class="uyg-l">' + x.map(function (g) { return '<li><a href="#test/g-' + g.id + '"' + (cozuldu(g.id) ? ' class="ck"' : '') + '><span>' + esc(g.ad) + '</span></a></li>'; }).join('') + '</ul>';
      }).join('');
    if (konu) setTimeout(function () { var h = document.getElementById('k-' + konu); if (h) h.scrollIntoView(); }, 60);
  }
  /* ---------- Şablonun tamamı: konuya göre değişen yerler işaretli ---------- */
  var SABIT = /^(\$(dosya|hata|durum|gonderildi|liste|i|id|toplam|adet|sayac|etiket|json|yeniId|kalanlar|sonuclar|ortalama|_SERVER|_POST|_GET)|'(|POST|REQUEST_METHOD|id)'|0)$/;
  function kalipKod(k) { return PHP.renkli(k).replace(/<span class="([tsn])">([^<]*)<\/span>/g, function (m, c, x) { return SABIT.test(x) ? m : '<span class="' + c + ' dg">' + x + '</span>'; }); }
  function kalipSayfa() {
    var l = DN.filter(function (d) { return prova(d) || d.hoca; });
    app.innerHTML = '<div class="test-head genis"><a class="back" href="#test">← Sınavlar</a><h1>Şablonun tamamı</h1></div><section class="card kalip"><p>8 sorunun çözümü alt alta. <span class="dg">İşaretli yerler</span> konuya göre değişir: dizi ve alan adları, sayılar, mesajlar. Konuyu değiştirip neyin aynı kaldığına bak: Kiralık Ev Arama dışında 1–5. sorular neredeyse hiç değişmez.</p><div class="mod" role="group" aria-label="Konu">' + l.map(function (d) { return '<button type="button" data-kal="' + d.id + '">' + esc(d.ad.replace(/^.* · /, '')) + '</button>'; }).join('') + '</div><div class="kal-l"></div></section>';
    function ciz(d) {
      app.querySelectorAll('[data-kal]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.kal === d.id); });
      app.querySelector('.kal-l').innerHTML = d.sorular.map(function (s) {
        return '<div class="gorev-bas"><span class="n">' + s.no + '</span><h2>' + esc(BASLIK[s.no]) + '</h2><span class="puan">' + soruSatir(s) + ' satır</span></div><div class="codeblock"><pre class="code">' + kalipKod(s.alan.map(function (a) { return a.coz; }).join('\n    // 3. soru buraya gelir\n')) + '</pre></div>';
      }).join('') + '<p class="siradaki"><b>Toplam ' + cozSatir(d) + ' satır.</b> <a class="btn-link" href="#test/' + d.id + '">Bu konuyu kendin yaz →</a></p>';
    }
    app.querySelector('.mod').addEventListener('click', function (e) { var b = e.target.closest('[data-kal]'); if (b) ciz(l.filter(function (d) { return d.id === b.dataset.kal; })[0]); });
    ciz(l[0]);
  }
  function birak() { bosalt(); clearInterval(sayac); clearTimeout(onT); sayac = null; }

  function ornekKos(o, kod) { var ham = /<\?/.test(o.kod); return { r: PHP.calistir((ham ? '' : '<?php\n') + kod, { dosyalar: o.dosyalar, post: o.post, get: o.get, method: o.post ? 'POST' : 'GET' }), bas: ham ? 0 : 1 }; }
  window.EKLENTI = {
    blok: function (b) {
      if (b.t !== 'kod') return ''; var i = orn.push(b) - 1, y = '';
      for (var f in b.yazilan || {}) y += '<span class="lbl">' + esc(f) + ' (yeni hâli)</span>' + esc(b.yazilan[f]) + '\n';
      return '<div class="codeblock kodk" data-kod="' + i + '">' + (b.cap || !b.kalip ? '<div class="kod-bas"><span>' + esc(b.cap || '') + '</span>' + (b.kalip ? '' : '<button type="button" data-ac="' + i + '">Çalıştır ve değiştir</button>') + '</div>' : '') + '<pre class="code">' + PHP.renkli(b.kod) + '</pre>' + (b.son || y ? '<div class="out">' + (b.son ? '<span class="lbl">Çıktı</span>' + esc(b.son.replace(/\n+$/, '')) + (y ? '\n' : '') : '') + y.replace(/\n$/, '') + '</div>' : '') + '</div>';
    },
    konuLink: function (t) { var n = L.filter(function (g) { return g.konu[0] === t.id; }).length; return n ? '<a class="btn-link" href="#test/konu-' + t.id + '">' + n + ' çalışma →</a>' : ''; },
    test: function (y, el) {
      app = el; if (!y) return listeSayfa(); if (y === 'kalip') return kalipSayfa(); var k = /^konu-(.+)$/.exec(y), g = /^g-(.+)$/.exec(y), d = DN.filter(function (x) { return x.id === y; })[0];
      if (k) return listeSayfa(k[1]); if (g && G[g[1]]) return gorevSayfa(G[g[1]]); if (d) denemeSayfa(d); else listeSayfa();
    },
    birak: birak,
    arama: function () {
      return [{ k: 'Şablon', t: 'Şablonun tamamı: 8 sorunun çözümü', s: 'Konuya göre değişen yerler işaretli.', h: '#test/kalip', w: -1 }].concat(DN.map(function (d) { return { k: prova(d) ? 'Sınav provası' : 'Deneme', t: d.ad, s: FARK[d.id] || '', h: '#test/' + d.id, w: -1 }; }), L.map(function (g) { return { k: 'Çalışma', t: g.ad, s: M().duz(g.metin.join(' ')), h: '#test/g-' + g.id }; }));
    }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ac]'); if (!b) return; var o = orn[+b.dataset.ac], k = b.closest('.kodk');
    k.classList.add('acik'); k.innerHTML = '<div class="kod-bas"><span>' + esc(o.cap || '') + '</span></div>' + (o.post || o.get || o.dosyalar ? '<div class="kod-ort">' + ortam({ post: o.post, get: o.get, dosyalar: o.dosyalar }) + '</div>' : '') + '<div class="yer"></div>';
    var ed = editor(k.querySelector('.yer'), { kod: o.kod, enaz: 4, kos: kos, dugme: '<button type="button" class="btn" data-i="kos">Çalıştır</button><span class="sp"></span><kbd>Ctrl + Enter</kbd><button type="button" class="ide-duz" data-i="sil">İlk hâline döndür</button>' }), son = document.createElement('div');
    son.className = 'uc'; son.setAttribute('aria-live', 'polite'); k.querySelector('.ide').appendChild(son);
    function kos() { var x = ornekKos(o, ed.deger()); ed.isaret(x.r.hata ? x.r.hata.satir - x.bas : 0); son.innerHTML = cikti(x.r, x.bas, o.dosyalar); }
    k.querySelector('.ide-alt').addEventListener('click', function (e2) { var c = e2.target.closest('[data-i]'); if (!c) return; if (c.dataset.i === 'sil') ed.koy(o.kod); kos(); }); kos();
  });
})();
