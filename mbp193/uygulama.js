/* MBP193 uygulama bölümü: kod editörü, konsol, görev ve sınav sayfaları. motor.js'e EKLENTI ile bağlanır; kodu cs.js çalıştırır. */
(function () {
  'use strict';
  var L = window.GOREVLER || [], SN = window.SINAVLAR || [], TOPICS = window.TOPICS || [], G = {}, KOD = 'mbp193-kod', SEEN = 'mbp193-gorulen', BEST = 'mbp193-best';
  L.forEach(function (g) { G[g.id] = g; });
  var app, sayac = null, orn = [], bek = {}, bekT;
  function M() { return window.Motor; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function konuAdi(id) { var t = TOPICS.filter(function (x) { return x.id === id; })[0]; return t ? t.title : id; }
  function sakli(k, v) { var o = M().oku(KOD); if (v === undefined) return o[k]; if (v === null) delete o[k]; else o[k] = v; M().yaz(KOD, o); }
  function sonraSakla(k, v) { bek[k] = v; clearTimeout(bekT); bekT = setTimeout(bosalt, 300); }
  function bosalt() { clearTimeout(bekT); for (var k in bek) sakli(k, bek[k]); bek = {}; }
  window.addEventListener('pagehide', bosalt);
  function cozuldu(id) { return M().oku(BEST)['g-' + id] === 100; }
  function ekran(par) { return par.map(function (x) { return x[0] ? '<b class="gi">' + esc(x[1]) + '</b>' : esc(x[1]); }).join('').replace(/\n+$/, ''); }

  /* ---------- Editör + konsol ---------- */
  function editor(kap, a) { // a: {kod, bos, sakla, testler, basla}
    var ilk = a.kod || '', kayitli = a.sakla ? sakli(a.sakla) : null;
    kap.innerHTML = '<div class="ide"><div class="ide-kod"><pre class="ide-no" aria-hidden="true"></pre><div class="ide-kay"><div class="ide-ic"><pre class="code" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" placeholder="Kodunu buraya yaz, Main gerekmez" aria-label="C# kodu. Tab girinti yapar, çıkmak için önce Esc’e bas."></textarea></div></div></div>' +
      '<div class="ide-alt"><button type="button" class="btn" data-i="kos">Çalıştır</button>' + (a.testler ? '<button type="button" class="btn ghost" data-i="kontrol">Kontrol et</button>' : '') + '<span class="sp"></span><kbd>Ctrl + Enter</kbd><button type="button" class="ide-duz" data-i="sil">' + (ilk ? 'İlk hâline döndür' : 'Kodu temizle') + '</button></div>' +
      '<div class="uc" hidden></div><div class="ide-son" aria-live="polite"></div></div>';
    var ta = kap.querySelector('textarea'), pre = kap.querySelector('pre.code'), no = kap.querySelector('.ide-no'), uc = kap.querySelector('.uc'), son = kap.querySelector('.ide-son'), cik = false, kos = null;
    ta.value = kayitli == null ? ilk : kayitli;
    function ciz(hat) {
      var k = ta.value, n = Math.max(k.split('\n').length, a.enaz || 10), s = ''; pre.innerHTML = CS.renkli(k) + '\n';
      for (var i = 1; i <= n; i++) s += (i === hat ? '<b>' + i + '</b>' : i) + '\n'; no.innerHTML = s; pre.style.minHeight = 'calc(' + n + ' * 1.65em + 28px)';
    }
    function sakla() { if (a.sakla) sonraSakla(a.sakla, ta.value === ilk ? null : ta.value); }
    function yaz(m) { ta.focus(); if (!document.execCommand || !document.execCommand('insertText', false, m)) { ta.setRangeText(m, ta.selectionStart, ta.selectionEnd, 'end'); degis(); } }
    function degis() { ciz(); sakla(); if (a.degisti) a.degisti(); }
    ta.addEventListener('input', degis);
    ta.addEventListener('blur', function () { cik = false; });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); calistir(); return; }
      if (e.key === 'Escape') { cik = true; return; }
      var b = ta.selectionStart, sat = ta.value.slice(ta.value.lastIndexOf('\n', b - 1) + 1, b), g = /^[ \t]*/.exec(sat)[0];
      if (e.key === 'Tab' && !cik) {
        e.preventDefault(); if (!e.shiftKey) { yaz('    '); return; }
        var bas = b - sat.length, m = /^ {1,4}/.exec(ta.value.slice(bas)); if (m) { ta.setSelectionRange(bas, bas + m[0].length); yaz(''); if (ta.value.slice(bas, bas + m[0].length) === m[0]) { ta.setRangeText('', bas, bas + m[0].length, 'end'); degis(); } var y = Math.max(bas, b - m[0].length); ta.setSelectionRange(y, y); }
      } else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); yaz('\n' + g + (/\{\s*$/.test(sat) ? '    ' : '')); }
      else if (e.key === '}' && sat && !sat.trim() && ta.selectionEnd === b && /    $/.test(sat)) { e.preventDefault(); ta.setSelectionRange(b - 4, b); yaz('}'); }
    });
    function calistir() { son.innerHTML = ''; kos = { girdi: [], tohum: Math.random() * 1e9 | 0 }; if (!ta.value.trim()) { uc.hidden = true; son.innerHTML = '<p class="uyari">Önce kodunu yaz.</p>'; ta.focus(); return; } adim(true); }
    function adim(odak) {
      var r = CS.calistir(ta.value, kos); uc.hidden = false; ciz(r.hata ? r.hata.satir : 0);
      uc.innerHTML = '<span class="uc-ad">Konsol</span><pre>' + r.parca.map(function (x) { return x.g ? '<b class="gi">' + esc(x.s) + '</b>' : esc(x.s); }).join('') + (r.durum === 'girdi' ? '<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Programa değer gir, Enter’a bas">' : '') + '</pre>' +
        (r.durum === 'bitti' ? '<p class="uc-bit">Program bitti' + (r.bekleme ? ' · Thread.Sleep beklemesi atlandı (' + String(r.bekleme / 1000).replace('.', ',') + ' sn)' : '') + '</p>' : r.durum === 'girdi' ? '<p class="uc-bit">Değeri yaz, Enter’a bas.</p>' : hataYaz(r.hata));
      var g = uc.querySelector('input'); if (g && odak) g.focus({ preventScroll: true });
      if (odak) { var k = uc.getBoundingClientRect(); if (k.bottom > innerHeight - 90) uc.scrollIntoView({ block: 'nearest' }); }
    }
    function hataYaz(h) { return '<p class="uc-hata"><b>' + (h.tur === 'derleme' ? 'Kod derlenmedi' : 'Program çöktü') + (h.satir ? ' · satır ' + h.satir : '') + '</b>' + esc(h.mesaj) + '</p>'; }
    uc.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); kos.girdi.push(e.target.value); adim(true); } });
    uc.addEventListener('click', function (e) { var g = uc.querySelector('input'); if (g && !String(getSelection())) g.focus({ preventScroll: true }); });
    function kontrol() {
      if (!ta.value.trim()) { son.innerHTML = '<p class="uyari">Önce kodunu yaz.</p>'; ta.focus(); return null; }
      var r = CS.sina(ta.value, a.testler), d = r[0].r.hata; uc.hidden = true; ciz(d && d.tur === 'derleme' ? d.satir : 0); son.innerHTML = sonucHtml(r, a.testler, hataYaz); if (a.sonuc) a.sonuc(r); return r;
    }
    kap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (!b) return;
      if (b.dataset.i === 'kos') calistir(); else if (b.dataset.i === 'kontrol') kontrol();
      else if (ta.value !== ilk) { ta.focus(); ta.select(); yaz(ilk); if (ta.value !== ilk) { ta.value = ilk; degis(); } uc.hidden = true; son.innerHTML = ''; }
    });
    ciz(); if (a.basla) calistir();
    return { deger: function () { return ta.value; }, koy: function (k) { ta.focus(); ta.select(); yaz(k); if (ta.value !== k) { ta.value = k; degis(); } }, kontrol: kontrol, testAc: function (t) { a.testler = t; } };
  }
  function sonucHtml(r, testler, hataYaz) {
    var d = r[0].r.hata, iyi = r.filter(function (x) { return x.ok; }).length;
    if (d && d.tur === 'derleme') return hataYaz(d);
    return '<div class="snc ' + (iyi === r.length ? 'iyi' : '') + '"><b class="snc-bas">' + (iyi === r.length ? 'Bütün denemelerden geçti' : iyi + ' / ' + r.length + ' denemeden geçti') + '</b>' + r.map(function (x, i) {
      var t = testler[i], gir = (t.g.length ? 'Girilen: ' + t.g.join(', ') : 'Giriş yok') + (t.r ? ' · Üretilen rastgele: ' + t.r.join(', ') : '');
      return '<details' + (x.ok || i !== r.findIndex(function (y) { return !y.ok; }) ? '' : ' open') + '><summary><i class="' + (x.ok ? 'ok' : 'bad') + '">' + (x.ok ? '✓' : '✗') + '</i><span>' + esc(gir) + '</span></summary>' + (x.ok ? '' : '<p>' + esc(x.neden) + '</p>') +
        '<pre>' + (x.r.parca.length ? ekran(x.r.parca.map(function (p) { return [p.g, p.s]; })) : '<i>Ekrana bir şey yazılmadı.</i>') + '</pre></details>';
    }).join('') + '</div>';
  }

  /* ---------- Görev kartı ---------- */
  function metin(g) {
    return g.metin.map(function (m) { return '<p>' + M().fmt(m) + '</p>'; }).join('');
  }
  function gorevKart(g, no) {
    return '<section class="card gorev" id="g-' + g.id + '"><div class="gorev-bas">' + (no ? '<span class="n">' + no + '</span>' : '') + (no ? '<h2>' + esc(g.ad) + '</h2>' : '<h1>' + esc(g.ad) + '</h1>') + '<span class="puan">' + g.puan + ' puan</span></div>' +
      '<div class="gorev-ic"><div class="gorev-m">' + metin(g) + '</div><figure class="ornek-ek"><figcaption>Örnek çalışma</figcaption><pre>' + ekran(g.ornek) + '</pre></figure></div><div class="gorev-ed"></div><div class="gorev-alt"></div></section>';
  }
  function yardim(kap, g, ed) { // ipucu ve çözüm
    var n = 0; kap.innerHTML = '<div class="yrd"><button type="button" class="btn ghost" data-y="ip">İpucu</button><button type="button" class="btn ghost" data-y="coz">Çözümü göster</button></div><ol class="ipl" hidden></ol><div class="coz"></div>';
    kap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-y]'); if (!b) return;
      if (b.dataset.y === 'ip') { var l = kap.querySelector('.ipl'); l.hidden = false; l.insertAdjacentHTML('beforeend', '<li>' + M().fmt(g.ipucu[n++]) + '</li>'); b.textContent = n < g.ipucu.length ? 'Sıradaki ipucu (' + n + '/' + g.ipucu.length + ')' : 'İpuçları bitti'; b.disabled = n >= g.ipucu.length; }
      else if (b.dataset.y === 'coz') { var c = kap.querySelector('.coz'); if (c.innerHTML) { c.innerHTML = ''; b.textContent = 'Çözümü göster'; } else { c.innerHTML = cozum(g, !!ed); b.textContent = 'Çözümü gizle'; } }
      else if (b.dataset.y === 'al' && ed) { ed.koy(g.cozum); kap.parentNode.querySelector('.gorev-ed').scrollIntoView({ block: 'nearest' }); }
    });
  }
  function cozum(g, al) { return '<div class="codeblock"><pre class="code">' + CS.renkli(g.cozum) + '</pre></div>' + (al ? '<button type="button" class="ide-duz" data-y="al">Çözümü editöre al ve çalıştır</button>' : ''); }

  /* ---------- Sayfalar ---------- */
  function uygSayfa(g) {
    var ayni = L.filter(function (x) { return x.konu[0] === g.konu[0]; }), i = ayni.indexOf(g), s = ayni[i + 1] || L[L.indexOf(ayni[ayni.length - 1]) + 1];
    app.innerHTML = '<div class="test-head genis"><a class="back" href="#test/konu-' + g.konu[0] + '">← Uygulamalar</a><div class="info">' + g.konu.map(function (k) { return '<a class="badge" href="#tekrar/' + k + '">' + esc(konuAdi(k)) + '</a>'; }).join('') + (g.slayt ? '<span class="badge exam">Slayttaki örnek</span>' : '') + '<span class="badge best" id="czl"' + (cozuldu(g.id) ? '' : ' hidden') + '>Çözüldü</span></div></div>' + gorevKart(g) +
      (g.slayt ? '<p class="kaynak">Kaynak: ' + esc(g.slayt) + '</p>' : '') + (s ? '<p class="siradaki"><a class="btn-link" href="#test/g-' + s.id + '">Sıradaki: ' + esc(s.ad) + ' →</a></p>' : '');
    var k = document.getElementById('g-' + g.id), ed = editor(k.querySelector('.gorev-ed'), { sakla: g.id, testler: g.testler, sonuc: function (r) { if (r.every(function (x) { return x.ok; })) { M().best('g-' + g.id, 100); document.getElementById('czl').hidden = false; } } });
    yardim(k.querySelector('.gorev-alt'), g, ed);
  }

  function rastgele() {
    var s = M().oku(SEEN); function sec(l) { return l.map(function (g) { return [(s[g.id] || 0) + Math.random() * .9, g]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }
    var a = sec(L.filter(function (g) { return g.puan === 20; }))[0], k = sec(L.filter(function (g) { return g.puan === 40; })), b = k[0], c = k.filter(function (g) { return g !== b && g.konu[0] !== b.konu[0]; })[0];
    return { id: 'rastgele', ad: 'Rastgele sınav', l: [a.id, b.id, c.id], yeni: 1 };
  }
  function sinavSayfa(sn) {
    var gl = sn.l.map(function (x) { return G[x]; }), s = M().oku(SEEN), ed = [], t0 = Date.now(), bitti = false;
    gl.forEach(function (g) { s[g.id] = (s[g.id] || 0) + 1; if (sn.yeni) sakli('s:' + sn.id + ':' + g.id, null); }); M().yaz(SEEN, s);
    app.innerHTML = '<div class="test-head genis"><a class="back" href="#test">← Sınavlar</a><h1>' + esc(sn.ad) + '</h1><div class="info"><span class="badge exam">Sınav modu</span><span>3 uygulama · 20 + 40 + 40 puan · çözümler sonda açılır</span></div></div><div id="result"></div>' + gl.map(function (g, i) { return gorevKart(g, i + 1); }).join('') +
      '<div class="progress sinav-alt"><span id="sbYaz"></span><span class="grow"></span><span class="sure" id="sbSure" title="Geçen süre">00:00</span><button type="button" class="btn" id="sbBit">Sınavı bitir</button></div>';
    function yazildi() { var n = ed.filter(function (e) { return e && e.deger().trim(); }).length; document.getElementById('sbYaz').textContent = 'Yazılan: ' + n + ' / ' + gl.length; }
    gl.forEach(function (g, i) { ed[i] = editor(document.getElementById('g-' + g.id).querySelector('.gorev-ed'), { sakla: 's:' + sn.id + ':' + g.id, degisti: yazildi, enaz: 8 }); }); yazildi();
    sayac = setInterval(function () { var x = Math.floor((Date.now() - t0) / 1000), e = document.getElementById('sbSure'); if (e) e.textContent = ('0' + Math.floor(x / 60)).slice(-2) + ':' + ('0' + x % 60).slice(-2); }, 1000);
    document.getElementById('sbBit').addEventListener('click', function () {
      if (bitti) return; var bos = ed.filter(function (e) { return !e.deger().trim(); }).length;
      if (bos && !window.confirm(bos + ' uygulama boş. Yine de bitirilsin mi?')) return;
      bitti = true; clearInterval(sayac); bosalt(); var toplam = 0, sat = '';
      gl.forEach(function (g, i) {
        var kart = document.getElementById('g-' + g.id), r = ed[i].deger().trim() ? CS.sina(ed[i].deger(), g.testler) : null, ok = r ? r.filter(function (x) { return x.ok; }).length : 0, p = Math.round(g.puan * ok / g.testler.length);
        toplam += p; sat += '<div class="row"><a href="javascript:void 0" data-git="' + g.id + '">' + (i + 1) + '. ' + esc(g.ad) + '</a><div class="bar"><span style="width:' + Math.round(100 * p / g.puan) + '%"></span></div><span class="v">' + p + ' / ' + g.puan + '</span></div>';
        if (p === g.puan) M().best('g-' + g.id, 100);
        kart.querySelector('.puan').textContent = p + ' / ' + g.puan + ' puan'; kart.classList.add(p === g.puan ? 'tam' : 'eksik');
        var kod = ed[i].deger(), kap = kart.querySelector('.gorev-ed'), yeni = kap.cloneNode(false); kap.replaceWith(yeni);
        ed[i] = editor(yeni, { sakla: 's:' + sn.id + ':' + g.id, testler: g.testler, enaz: 8 }); if (kod.trim()) ed[i].kontrol();
        yardim(kart.querySelector('.gorev-alt'), g, ed[i]);
      });
      M().best(sn.id, toplam); document.querySelector('.sinav-alt').remove();
      document.getElementById('result').innerHTML = '<div class="result"><div class="score">' + toplam + ' <small>/ 100</small></div><p class="ozet">Her uygulama birkaç farklı girişle denendi; puan geçen denemelere göre bölündü. Gerçek sınavda hoca çalışmayan koda da kısmi puan verebilir.</p><div class="rows">' + sat + '</div>' +
        '<div class="actions"><button type="button" class="btn" data-yeni="' + sn.id + '">' + (sn.yeni ? 'Yeni sınav üret' : 'Baştan çöz') + '</button><a class="btn ghost" href="#test">Sınavlara dön</a></div></div>';
      window.scrollTo(0, 0);
    });
    app.querySelector('#result').addEventListener('click', function (e) {
      var g = e.target.closest('[data-git]'); if (g) { document.getElementById('g-' + g.dataset.git).scrollIntoView({ behavior: 'smooth' }); return; }
      if (e.target.closest('[data-yeni]')) { birak(); if (sn.yeni) sinavSayfa(rastgele()); else { sn.l.forEach(function (x) { sakli('s:' + sn.id + ':' + x, null); }); sinavSayfa(sn); } window.scrollTo(0, 0); }
    });
  }

  var suz = 'hepsi';
  function listeSayfa(konu) {
    var b = M().oku(BEST), ck = L.filter(function (g) { return cozuldu(g.id); }).length;
    function kart(s, i) {
      return '<a class="test-card' + (i ? '' : ' featured') + '" href="#test/' + s.id + '"><div class="t">' + esc(s.ad) + '</div><ol class="sn-l">' + s.l.map(function (x) { return '<li>' + esc(G[x].ad) + '<i>' + G[x].puan + '</i></li>'; }).join('') + '</ol><div class="meta"><span class="badge exam">3 uygulama · 100 puan</span>' + (s.id in b ? '<span class="badge best">En iyi: ' + b[s.id] + '/100</span>' : '') + '</div></a>';
    }
    app.innerHTML = '<header class="kapak"><h1>Sınav ve Uygulama</h1><p class="lead">Kodu burada yaz, burada çalıştır. <strong>' + SN.length + ' deneme</strong> ve <strong>' + L.length + ' uygulama</strong>; her biri birkaç farklı girişle denenir.</p></header>' +
      '<div class="group-title">Denemeler</div><p class="lead">Her denemede 20, 40 ve 40 puanlık üç küçük program var. İpucu ve çözümler sınav bitince açılır.</p><div class="test-grid">' +
      '<a class="test-card rast" href="#test/rastgele"><div class="t">Rastgele sınav</div><div class="d">Havuzdan her açılışta yeni üç uygulama seçilir, az gördüklerin önce gelir.</div><div class="meta"><span class="badge exam">3 uygulama · 100 puan</span>' + ('rastgele' in b ? '<span class="badge best">En iyi: ' + b.rastgele + '/100</span>' : '') + '</div></a>' + SN.filter(function (s) { return !s.slayt; }).map(kart).join('') + '</div>' +
      '<div class="group-title">Slayt denemeleri</div><p class="lead">Yalnız hocanın sunumlarındaki örneklerden kuruldu. Sınavda benzerinin çıkma ihtimali en yüksek olanlar.</p><div class="test-grid">' + SN.filter(function (s) { return s.slayt; }).map(function (s) { return kart(s, 1); }).join('') + '</div>' +
      '<div class="group-title" id="uyg">Tek tek uygulamalar</div><p class="lead">' + ck + ' / ' + L.length + ' çözüldü. İpucu, çözüm ve otomatik kontrol her zaman açık.</p>' +
      '<div class="suz" role="group" aria-label="Uygulamaları süz">' + [['hepsi', 'Hepsi'], ['slayt', 'Slayttakiler'], ['20', '20 puanlık'], ['40', '40 puanlık'], ['kalan', 'Çözmediklerim']].map(function (x) { return '<button type="button" data-suz="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><div id="uygL"></div>';
    uygListe(); app.querySelector('.suz').addEventListener('click', function (e) { var d = e.target.closest('[data-suz]'); if (d) { suz = d.dataset.suz; uygListe(); } });
    if (konu) setTimeout(function () { var h = document.getElementById('k-' + konu); if (h) h.scrollIntoView(); }, 60);
  }
  function uygListe() {
    app.querySelectorAll('[data-suz]').forEach(function (d) { d.setAttribute('aria-pressed', d.dataset.suz === suz); });
    var l = L.filter(function (g) { return suz === 'hepsi' || (suz === 'slayt' ? g.slayt : suz === 'kalan' ? !cozuldu(g.id) : g.puan === +suz); });
    document.getElementById('uygL').innerHTML = TOPICS.map(function (t) {
      var x = l.filter(function (g) { return g.konu[0] === t.id; }); if (!x.length) return '';
      return '<h3 class="uyg-k" id="k-' + t.id + '">' + esc(t.title) + '</h3><ul class="uyg-l">' + x.map(function (g) { return '<li><a href="#test/g-' + g.id + '"' + (cozuldu(g.id) ? ' class="ck"' : '') + '><span>' + esc(g.ad) + '</span>' + (g.slayt ? '<i class="sl">slayt</i>' : '') + '<i>' + g.puan + '</i></a></li>'; }).join('') + '</ul>';
    }).join('') || '<p class="empty">Bu süzgeçte uygulama kalmadı.</p>';
  }
  function birak() { bosalt(); clearInterval(sayac); sayac = null; }

  window.EKLENTI = {
    blok: function (b) {
      if (b.t !== 'kod') return ''; var i = orn.push(b) - 1;
      return '<div class="codeblock kodk" data-kod="' + i + '">' + (b.cap || !b.kalip ? '<div class="kod-bas"><span>' + esc(b.cap || '') + '</span>' + (b.kalip ? '' : '<button type="button" data-ac="' + i + '">Çalıştır ve değiştir</button>') + '</div>' : '') + '<pre class="code">' + CS.renkli(b.kod) + '</pre>' + (b.son ? '<div class="out"><span class="lbl">Ekran</span>' + ekran(b.son) + '</div>' : '') + '</div>';
    },
    konuLink: function (t) { var n = L.filter(function (g) { return g.konu[0] === t.id; }).length; return n ? '<a class="btn-link" href="#test/konu-' + t.id + '">' + n + ' uygulama →</a>' : ''; },
    test: function (y, el) {
      app = el; if (!y) return listeSayfa(); var k = /^konu-(.+)$/.exec(y), g = /^g-(.+)$/.exec(y);
      if (k) return listeSayfa(k[1]); if (g && G[g[1]]) return uygSayfa(G[g[1]]); if (y === 'rastgele') return sinavSayfa(rastgele());
      var s = SN.filter(function (x) { return x.id === y; })[0]; if (s) sinavSayfa(s); else listeSayfa();
    },
    birak: birak,
    arama: function () {
      return SN.map(function (s) { return { k: 'Sınav', t: s.ad, s: s.l.map(function (x) { return G[x].ad; }).join(' · '), h: '#test/' + s.id, w: -1 }; }).concat(L.map(function (g) { return { k: 'Uygulama', t: g.ad, s: M().duz(g.metin.join(' ')), h: '#test/g-' + g.id }; }));
    }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ac]'); if (!b) return; var o = orn[+b.dataset.ac], k = b.closest('.kodk');
    k.classList.add('acik'); k.innerHTML = '<div class="kod-bas"><span>' + esc(o.cap || '') + '</span></div><div></div>'; editor(k.lastChild, { kod: o.kod, enaz: 4, basla: true });
  });
})();
