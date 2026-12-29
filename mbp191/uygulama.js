/* MBP191 uygulama bölümü: HTML + CSS editörü, canlı önizleme, ölçülü şablon, sınav ve parça çalışması sayfaları.
   motor.js'e EKLENTI ile bağlanır. Şablonları sablon.js üretir, yazılan sayfayı denetle.js ölçer. */
(function () {
  'use strict';
  var L = window.GOREVLER || [], GRUP = window.GRUPLAR || [], S = window.Sablon, DN = window.Denetle, TOPICS = window.TOPICS || [], G = {}, KOD = 'mbp191-kod', BEST = 'mbp191-best';
  L.forEach(function (g) { G[g.id] = g; });
  var app, sayac = null, orn = [], bek = {}, bekT, sayfaBit = [];
  function M() { return window.Motor; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function konuAdi(id) { var t = TOPICS.filter(function (x) { return x.id === id; })[0]; return t ? t.title : id; }
  function sakli(k, v) { var o = M().oku(KOD); if (v === undefined) return o[k]; if (v === null) delete o[k]; else o[k] = v; M().yaz(KOD, o); }
  function sonraSakla(k, v) { bek[k] = v; clearTimeout(bekT); bekT = setTimeout(bosalt, 300); }
  function bosalt() { clearTimeout(bekT); for (var k in bek) sakli(k, bek[k]); bek = {}; }
  window.addEventListener('pagehide', bosalt);
  function cozuldu(id) { return M().oku(BEST)['g-' + id] === 100; }

  /* ---------- Renklendirme ---------- */
  function sp(c, s) { return '<span class="' + c + '">' + esc(s) + '</span>'; }
  function renkCss(k) {
    var ic = 0; // süslü parantez derinliği: içeride özellik: değer, dışarıda seçici
    return k.replace(/(\/\*[\s\S]*?(?:\*\/|$))|("[^"\n]*"?|'[^'\n]*'?)|(@[\w-]+)|([{}])|(#[0-9a-fA-F]{3,8}\b(?=[^{]*[;}\n]))|(-?\d*\.?\d+(?:px|%|em|rem|vh|vw|deg|s|ms|fr)?\b%?)|([\w-]+)(\s*:(?!:))|([.#]?[\w-]+)|([\s\S])/g, function (m, c, s, at, p, rk, n, oz, iki, ke, di) {
      if (c) return sp('c', c); if (s) return sp('s', s); if (at) return sp('cn', at); if (p) { ic += p === '{' ? 1 : -1; return p; }
      if (rk) return ic > 0 ? sp('n', rk) : sp('k', rk); if (n) return sp('n', n); if (oz) return (ic > 0 && !/^(a|li|div|p|h\d|nav|img|tr|td)$/.test(oz) ? sp('v', oz) : sp('k', oz)) + esc(iki);
      if (ke) return ic > 0 && !/^[.#]/.test(ke) ? esc(ke) : sp('k', ke); return esc(di);
    });
  }
  function renkHtml(k) {
    return k.replace(/(<!--[\s\S]*?(?:-->|$))|(<style[^>]*>)([\s\S]*?)(<\/style>|$)|(<!doctype[^>]*>?)|(<\/?[a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)(>?)|([^<]+|<)/gi, function (m, c, s1, ic, s2, dt, et, nit, son, duz) {
      if (c) return sp('c', c); if (dt) return sp('c', dt); if (s1) return renkHtml(s1) + renkCss(ic) + (s2 ? sp('k', s2) : '');
      if (et) return sp('k', et) + nit.replace(/([\w-]+)(\s*=\s*)("[^"]*"?|'[^']*'?|[^\s"'>]+)|([\w-]+)|([\s\S])/g, function (_, a, e, d, t, x) { return a ? sp('an', a) + esc(e) + sp('s', d) : t ? sp('an', t) : esc(x); }) + (son ? sp('k', son) : '');
      return esc(duz);
    });
  }
  function renkli(k, dil) { return dil === 'css' ? renkCss(k) : renkHtml(k); }

  /* ---------- Editör: index.html + main.css ---------- */
  var BOS = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
  var ISKELET = '<!DOCTYPE html>\n<html lang="tr">\n<head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title></title>\n    <link rel="stylesheet" href="main.css">\n</head>\n<body>\n\n</body>\n</html>';
  function editor(kap, a) { // a: {html, css, sakla, ac: 'css', tek: 'css', degisti}
    var ilk = { html: a.html || '', css: a.css || '' }, k = a.sakla && sakli(a.sakla) || {}, v = { html: k.h == null ? ilk.html : k.h, css: k.c == null ? ilk.css : k.c }, dil = a.ac || (a.tek || 'html'), cik = false;
    var adlar = a.tek ? [a.tek] : ['html', 'css'];
    kap.innerHTML = '<div class="ide"><div class="ide-dosya" role="group" aria-label="Dosyalar">' + adlar.map(function (d) { return '<button type="button" data-d="' + d + '">' + (d === 'css' ? 'main.css' : 'index.html') + '</button>'; }).join('') + '<span class="sp"></span><button type="button" class="ide-duz" data-i="sil">' + (ilk.html || ilk.css ? 'İlk hâli' : 'Temizle') + '</button></div>' +
      '<div class="ide-kod"><pre class="ide-no" aria-hidden="true"></pre><div class="ide-kay"><div class="ide-ic"><pre class="code" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div></div></div></div>';
    var ta = kap.querySelector('textarea'), pre = kap.querySelector('pre.code'), no = kap.querySelector('.ide-no');
    function ciz() {
      var n = Math.max(ta.value.split('\n').length, a.enaz || 14), s = ''; pre.innerHTML = renkli(ta.value, dil) + '\n';
      for (var i = 1; i <= n; i++) s += i + '\n'; no.textContent = s; pre.style.minHeight = 'calc(' + n + ' * 1.6em + 28px)';
    }
    function ac(d) {
      dil = d; ta.value = v[d]; ta.placeholder = d === 'css' ? 'CSS kodunu buraya yaz' : 'HTML kodunu buraya yaz. İpucu: ! yazıp Tab’a basınca iskelet gelir.'; ta.setAttribute('aria-label', (d === 'css' ? 'main.css' : 'index.html') + ' kodu. Tab girinti yapar, çıkmak için önce Esc’e bas.');
      kap.querySelectorAll('[data-d]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.d === d); }); ciz();
    }
    function degis() { v[dil] = ta.value; ciz(); if (a.sakla) sonraSakla(a.sakla, v.html === ilk.html && v.css === ilk.css ? null : { h: v.html, c: v.css }); if (a.degisti) a.degisti(); }
    function yaz(m, geri) { ta.focus(); if (!document.execCommand || !document.execCommand('insertText', false, m)) { ta.setRangeText(m, ta.selectionStart, ta.selectionEnd, 'end'); degis(); } if (geri) { var y = ta.selectionStart - geri; ta.setSelectionRange(y, y); } }
    ta.addEventListener('input', degis);
    ta.addEventListener('blur', function () { cik = false; });
    ta.addEventListener('keydown', function (e) {
      if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey && e.key !== '{' && e.key !== '}') return; if (e.key === 'Escape') { cik = true; return; }
      var b = ta.selectionStart, bos = b === ta.selectionEnd, t = ta.value, sat = t.slice(t.lastIndexOf('\n', b - 1) + 1, b), g = /^[ \t]*/.exec(sat)[0], m;
      if (e.key === 'Tab' && !cik) {
        e.preventDefault(); if (dil === 'html' && sat.trim() === '!' && !e.shiftKey) { ta.setSelectionRange(b - 1, b); yaz(ISKELET); return; }
        if (!e.shiftKey) { yaz('    '); return; }
        var bas = b - sat.length; m = /^ {1,4}/.exec(t.slice(bas)); if (m) { ta.setRangeText('', bas, bas + m[0].length, 'preserve'); degis(); }
      } else if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); var ac1 = /\{\s*$/.test(sat) || dil === 'html' && (m = /<([a-z][\w-]*)[^<>]*>\s*$/i.exec(sat)) && !BOS.test(m[1]), kapa = ac1 && (t[b] === '}' || t.substr(b, 2) === '</');
        yaz('\n' + g + (ac1 ? '    ' : '') + (kapa ? '\n' + g : ''), kapa ? g.length + 1 : 0);
      } else if (e.key === '{' && bos && dil === 'css') { e.preventDefault(); yaz('{}', 1); }
      else if (e.key === '}' && bos && t[b] === '}') { e.preventDefault(); ta.setSelectionRange(b + 1, b + 1); }
      else if (e.key === '>' && bos && dil === 'html' && (m = /<([a-z][\w-]*)(?:\s[^<>]*)?$/i.exec(t.slice(0, b))) && !BOS.test(m[1]) && !/\/$/.test(m[0])) { e.preventDefault(); yaz('></' + m[1] + '>', m[1].length + 3); }
    });
    kap.addEventListener('click', function (e) {
      var d = e.target.closest('[data-d]'); if (d) { ac(d.dataset.d); return; }
      if (e.target.closest('[data-i=sil]') && (v.html !== ilk.html || v.css !== ilk.css) && window.confirm('Yazdıkların silinsin mi?')) koy(ilk.html, ilk.css);
    });
    function koy(h, c) { v = { html: h, css: c }; ta.value = v[dil]; degis(); }
    ac(dil); return { deger: function () { return v; }, koy: koy, ac: ac };
  }

  /* ---------- Önizleme ---------- */
  function boy(d, css) { return /\d\s*vh/.test(css || '') ? 800 : Math.max(d.body ? Math.ceil(d.documentElement.getBoundingClientRect().height) : 0, d.body ? d.body.scrollHeight : 0, 40); }
  function cizgiler(d, ol, W, T, MR) { // şablondaki ölçüler, 1200 px'lik sayfa koordinatında
    var H = d.body.scrollHeight, s = '', KR = '#d8473d', MV = '#1f93a5', YE = '#23262e';
    function R(e) { return e.getBoundingClientRect(); }
    function ok(x1, y1, x2, y2, r) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + r + '" stroke-width="3" marker-start="url(#ok-' + r.slice(1) + ')" marker-end="url(#ok-' + r.slice(1) + ')"/>'; }
    function et(x, y, t, r) { var w = t.length * 14.5 + 22; return '<g><rect x="' + (x - w / 2) + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="9" fill="' + r + '"/><text x="' + x + '" y="' + (y + 9) + '" text-anchor="middle">' + esc(t) + '</text></g>'; }
    function kesik(r, c) { return '<rect x="' + r.left + '" y="' + r.top + '" width="' + r.width + '" height="' + r.height + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-dasharray="10 8"/>'; }
    ol.forEach(function (o) {
      var l = d.querySelectorAll(o.s), e = l[o.i || 0]; if (!e) return; var r = R(e), c = o.r === 2 ? MV : o.r === 3 ? YE : KR, m = (r.top + r.bottom) / 2, n = Math.round;
      if (o.t === 'h') { var sag = o.yer === 'sag', x = o.yer ? (sag ? W + 26 : -26) : r.left - 22; s += ok(x, r.top + 3, x, r.bottom - 3, c) + et(x + (sag ? 62 : -62), m, n(r.height) + 'px', c); }
      else if (o.t === 'w' && o.yer === 'ust') s += ok(3, -24, W - 3, -24, c) + et(W / 2, -24, W + 'px', c);
      else if (o.t === 'w') s += kesik(r, c) + ok(r.left + 4, r.top - 24, r.right - 4, r.top - 24, c) + et((r.left + r.right) / 2, r.top - 24, n(r.width) + 'px', c);
      else if (o.t === 'pad') { var p = parseFloat(d.defaultView.getComputedStyle(e).paddingTop); s += '<rect x="2" y="' + r.top + '" width="' + (W - 4) + '" height="' + p + '" fill="none" stroke="' + MV + '" stroke-width="3" stroke-dasharray="10 8"/>' + ok(60, r.top + 3, 60, r.top + p - 3, YE) + '<text x="84" y="' + (r.top + p / 2 + 9) + '" class="koyu">' + o.y + '</text>'; }
      else if (o.t === 'wh') s += kesik(r, c) + ok(r.left - 20, r.top + 3, r.left - 20, r.bottom - 3, c) + et(r.left - 130, m, n(r.width) + ' × ' + n(r.height) + 'px', c);
      else if (o.t === 'ara') { var b = R(l[(o.i || 0) + 1]), y = r.bottom + 34, or = (r.right + b.left) / 2; s += '<path d="M' + r.right + ' ' + (y - 64) + 'V' + (y + 4) + 'M' + b.left + ' ' + (y - 64) + 'V' + (y + 4) + '" stroke="' + KR + '" stroke-width="3"/>' + et(or, y, n(b.left - r.right) + 'px', KR); }
      else if (o.t === 'pay') { var ps = d.defaultView.getComputedStyle(e); s += '<rect x="' + (r.left + parseFloat(ps.paddingLeft)) + '" y="' + (r.top + parseFloat(ps.paddingTop)) + '" width="' + (r.width - parseFloat(ps.paddingLeft) * 2) + '" height="' + (r.height - parseFloat(ps.paddingTop) * 2) + '" fill="none" stroke="' + MV + '" stroke-width="3" stroke-dasharray="10 8"/>' + et(r.left + r.width / 2, r.bottom + 26, 'padding ' + n(parseFloat(ps.paddingTop)) + 'px', MV); }
    });
    return '<svg class="olcu" viewBox="' + -MR + ' ' + -T + ' ' + (W + 2 * MR) + ' ' + (H + T + 60) + '" width="' + (W + 2 * MR) + '" height="' + (H + T + 60) + '" fill="none" aria-hidden="true"><defs>' + [KR, MV, YE].map(function (c) { return '<marker id="ok-' + c.slice(1) + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1l8 4-8 4" stroke="' + c + '" stroke-width="2"/></marker>'; }).join('') + '</defs>' + s + '</svg>';
  }
  function vitrin(kap, a) { // a: {html, css, tema, resim, olcu, en, telefon: şablonun telefon hâli gösterilsin mi, kod()}
    var W = a.en || 1200, mod = 'sablon', gen = 'd', olc = !!(a.olcu && a.olcu.length), hazir = false, on = 0, T = olc ? 64 : 20, MR = olc ? 150 : 20;
    kap.innerHTML = '<div class="vit"><div class="vit-ust"><div class="seg" role="group" aria-label="Görünüm"><button type="button" data-m="sablon">Şablon</button><button type="button" data-m="benim">Sayfam</button><button type="button" data-m="ust">Üst üste</button></div>' +
      '<div class="seg" role="group" aria-label="Ekran"><button type="button" data-g="d">Bilgisayar</button><button type="button" data-g="m">Telefon</button></div>' + (olc ? '<label class="olc"><input type="checkbox" checked> Ölçüler</label>' : '') + '</div>' +
      '<div class="vit-alan" tabindex="0" aria-label="Önizleme"><div class="vit-sahne"><div class="vit-ic"></div></div><p class="vit-not" hidden></p></div></div>';
    var alan = kap.querySelector('.vit-alan'), sahne = kap.querySelector('.vit-sahne'), ic = kap.querySelector('.vit-ic'), not = kap.querySelector('.vit-not'), fs = DN.cerceve(W), fb = [DN.cerceve(W), DN.cerceve(W)], svg = '', benH = 40, k = 1;
    fs.className = 'f-s'; ic.append(fs, fb[0], fb[1]); fb.forEach(function (f) { f.className = 'f-b'; });
    [fs].concat(fb).forEach(function (f) { f.git = function (e) { alan.scrollTo({ top: e.getBoundingClientRect().top * k + 40, behavior: 'smooth' }); }; });
    DN.kur(fs, DN.birlestir(a.html, a.css, a.tema, a.resim), function () { hazir = true; duzen(); });
    var t = null; function guncelle(hemen) { clearTimeout(t); t = setTimeout(function () { var c = a.kod(), f = fb[1 - on]; f.style.width = (gen === 'm' ? 375 : W) + 'px'; DN.kur(f, DN.birlestir(c.html, c.css, a.tema, a.resim), function () { on = 1 - on; duzen(); }); }, hemen ? 0 : 350); }
    function duzen() {
      var tel = gen === 'm', w = tel ? 375 : W, os = olc && mod === 'sablon' && !tel, gizli = tel && mod !== 'benim' && !a.telefon, f = fb[on], c = a.kod();
      kap.querySelectorAll('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === mod); }); kap.querySelectorAll('[data-g]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === gen); });
      var kutu = kap.querySelector('.olc'); if (kutu) kutu.hidden = mod !== 'sablon' || tel;
      not.hidden = !gizli; if (gizli) not.textContent = 'Şablonun telefon hâli sınav bitince açılır. Hocanın şablonunda da yalnız bilgisayar görünümü var; telefonda taşmayacak düzeni sen kurarsın.';
      sahne.hidden = gizli; if (gizli) return;
      [fs].concat(fb).forEach(function (x) { x.style.width = w + 'px'; });
      var hs = hazir ? boy(fs.contentDocument, a.css) : 600, hb = f.contentDocument && f.contentDocument.body ? boy(f.contentDocument, c.css) : 40;
      var bos = !c.html.trim(), H = mod === 'sablon' ? hs : mod === 'benim' ? Math.max(hb, tel ? 560 : 500) : Math.max(hs, hb), ml = os ? MR : tel ? 24 : 0, mt = os ? T : tel ? 24 : 0, mb = os ? 60 : mt;
      fs.style.height = hs + 'px'; f.style.height = Math.max(hb, mod === 'benim' ? H : hb) + 'px';
      fs.style.display = mod === 'benim' ? 'none' : ''; fb.forEach(function (x) { x.style.visibility = x === f && mod !== 'sablon' ? 'visible' : 'hidden'; }); f.style.opacity = mod === 'ust' ? .5 : 1;
      var tw = w + 2 * ml, gen0 = alan.clientWidth, en = tel ? 1 : .4; k = Math.min(1, Math.max(gen0 / tw, en)); if (tel) k = Math.min(1, gen0 / tw);
      ic.style.transform = 'scale(' + k + ')'; ic.style.width = tw + 'px'; ic.style.height = H + mt + mb + 'px'; sahne.style.width = tw * k + 'px'; sahne.style.height = (H + mt + mb) * k + 'px';
      [fs].concat(fb).forEach(function (x) { x.style.left = ml + 'px'; x.style.top = mt + 'px'; }); alan.classList.toggle('koyu', os || tel); alan.classList.toggle('tel', tel);
      var o = ic.querySelector('svg.olcu'); if (o) o.remove(); if (os && hazir) { if (!svg) svg = cizgiler(fs.contentDocument, a.olcu, W, T, MR); ic.insertAdjacentHTML('beforeend', svg); }
      if (mod === 'benim' && bos) { not.hidden = false; not.textContent = 'Kodunu yazınca sayfan burada görünür.'; }
    }
    kap.addEventListener('click', function (e) { var b = e.target.closest('[data-m], [data-g]'); if (!b) return; if (b.dataset.m) mod = b.dataset.m; else gen = b.dataset.g; duzen(); });
    kap.addEventListener('change', function (e) { if (e.target.type === 'checkbox') { olc = e.target.checked; duzen(); } });
    var ro = window.ResizeObserver ? new ResizeObserver(function () { duzen(); }) : null; if (ro) ro.observe(alan);
    sayfaBit.push(function () { if (ro) ro.disconnect(); clearTimeout(t); });
    duzen(); guncelle(true);
    return { guncelle: guncelle, mod: function (m, g) { mod = m; if (g) gen = g; duzen(); }, telefonAc: function () { a.telefon = true; duzen(); } };
  }

  /* ---------- Denetim sonucu ---------- */
  function sonucListe(r, basit) {
    var tum = [], ok = 0; r.forEach(function (b) { b.l.forEach(function (x) { tum.push(x); if (x.ok) ok++; }); });
    if (basit) return '<div class="snc ' + (ok === tum.length ? 'iyi' : '') + '"><b class="snc-bas">' + (ok === tum.length ? 'Hepsi tamam' : ok + ' / ' + tum.length + ' madde tamam') + '</b><ul class="snc-l">' + tum.map(madde).join('') + '</ul></div>';
    return r.map(function (b) { return '<div class="snc-g"><h3>' + esc(b.ad) + '<span>' + b.al + ' / ' + b.puan + '</span></h3><ul class="snc-l">' + b.l.map(madde).join('') + '</ul></div>'; }).join('');
  }
  function madde(x) { return '<li class="' + (x.ok ? 'ok' : 'bad') + '"><i aria-hidden="true">' + (x.ok ? '✓' : '✗') + '</i><span>' + M().fmt(x.ad) + (x.ok ? '<span class="gizli-yazi"> tamam</span>' : '<small>' + M().fmt(x.neden) + '</small>') + '</span></li>'; }
  function cozumHtml(h, c, al) {
    return '<div class="coz-ic">' + [['index.html', h, 'html'], ['main.css', c, 'css']].filter(function (x) { return x[1]; }).map(function (x) { return '<div class="codeblock"><div class="kod-bas"><span>' + x[0] + '</span></div><pre class="code">' + renkli(x[1], x[2]) + '</pre></div>'; }).join('') + (al ? '<button type="button" class="ide-duz al" data-y="al">Çözümü editöre al</button>' : '') + '</div>';
  }
  function metin(l) { return l.map(function (m) { return '<p>' + M().fmt(m) + '</p>'; }).join(''); }
  function resimSatir(tema, l) { return l && l.length ? '<div class="dos"><b>Resimler</b>' + l.map(function (r) { return '<a href="resim/' + tema + '/' + r + '" target="_blank" rel="noopener"><img src="resim/' + tema + '/' + r + '" alt="" loading="lazy" width="44" height="34"><code>' + r + '</code></a>'; }).join('') + '</div>' : ''; }
  function renkSatir(l) { return l && l.length ? '<div class="dos"><b>Renkler</b>' + l.map(function (r) { return '<span><i style="background:' + r[1] + '"></i>' + esc(r[0]) + ' <code>' + r[1] + '</code></span>'; }).join('') + '</div>' : ''; }

  /* ---------- Parça çalışması ---------- */
  function parcaSayfa(g) {
    var i = L.indexOf(g), s = L[i + 1], gr = GRUP.filter(function (x) { return x[0] === g.grup; })[0], gorsel = !g.kod;
    app.innerHTML = '<div class="test-head genis"><a class="back" href="#test">← Çalışmalar</a><div class="info"><span class="badge">' + esc(gr ? gr[1] : '') + '</span><a class="badge" href="#tekrar/' + g.konu + '">Konu: ' + esc(konuAdi(g.konu)) + '</a><span class="badge best" id="czl"' + (cozuldu(g.id) ? '' : ' hidden') + '>Çözüldü</span></div></div>' +
      '<section class="card gorev" id="g-' + g.id + '"><div class="gorev-bas"><h1>' + esc(g.ad) + '</h1></div><div class="gorev-m">' + metin(g.metin) + '</div>' + renkSatir(g.renk) + resimSatir(g.tema, g.resim) + '</section>' +
      '<div class="atolye"><div class="at-sol"><div class="ed"></div><div class="at-dug"><button type="button" class="btn" data-a="kontrol">Kontrol et</button><button type="button" class="btn ghost" data-a="ip">İpucu</button><button type="button" class="btn ghost" data-a="coz">Çözümü göster</button></div><div class="son" aria-live="polite"></div><ol class="ipl" hidden></ol><div class="coz"></div></div><div class="at-sag"></div></div>' +
      (s ? '<p class="siradaki"><a class="btn-link" href="#test/g-' + s.id + '">Sıradaki: ' + esc(s.ad) + ' →</a></p>' : '<p class="siradaki"><a class="btn-link" href="#test/deneme1">Parçalar bitti: Deneme 1’i başlat →</a></p>');
    var v, ed = editor(app.querySelector('.ed'), { html: g.html, css: g.css, sakla: g.id, ac: g.ac, tek: g.tek, enaz: 12, degisti: function () { if (v) v.guncelle(); } }), n = 0;
    function kod() { var d = ed.deger(); return { html: g.tek === 'css' ? g.html : d.html, css: d.css }; }
    v = vitrin(app.querySelector('.at-sag'), { html: g.cozum.h, css: g.cozum.c, tema: g.tema, resim: g.resim, olcu: g.olcu, en: g.en, telefon: true, kod: kod });
    if (g.tel) v.mod('sablon', 'm');
    app.querySelector('.atolye').addEventListener('click', function (e) {
      var b = e.target.closest('[data-a], [data-y]'); if (!b) return; var a = b.dataset.a;
      if (a === 'kontrol') { var d = kod(); b.disabled = true; DN.calistir(d.html, d.css, { kural: [['', g.kural.length, g.kural]], tema: g.tema, resim: g.resim, en: g.en }, function (r) { b.disabled = false; app.querySelector('.son').innerHTML = sonucListe(r, true); if (r[0].al === g.kural.length) { M().best('g-' + g.id, 100); document.getElementById('czl').hidden = false; } }); }
      else if (a === 'ip') { var l = app.querySelector('.ipl'); l.hidden = false; l.insertAdjacentHTML('beforeend', '<li>' + M().fmt(g.ipucu[n++]) + '</li>'); b.textContent = n < g.ipucu.length ? 'Sıradaki ipucu (' + n + '/' + g.ipucu.length + ')' : 'İpuçları bitti'; b.disabled = n >= g.ipucu.length; }
      else if (a === 'coz') { var c = app.querySelector('.coz'), ac = !c.innerHTML; c.innerHTML = ac ? cozumHtml(g.tek === 'css' ? '' : g.cozum.h, g.tek === 'html' ? '' : g.cozum.c, true) : ''; b.textContent = ac ? 'Çözümü gizle' : 'Çözümü göster'; }
      else if (b.dataset.y === 'al') { ed.koy(g.cozum.h, g.cozum.c); app.querySelector('.ed').scrollIntoView({ block: 'center' }); }
    });
  }

  /* ---------- Şablonu kâğıda yazdırma: hoca da şablonu çıktı olarak veriyor ---------- */
  function kagida(p, h, c, rs) {
    var W = 1200, T = 64, MR = 150, k = document.createElement('div'), f = DN.cerceve(W), ic;
    k.className = 'kagit'; k.innerHTML = '<p><b>MBP191 · ' + esc(p.ad) + '</b> Şablondaki siteyi <code>index.html</code> ve <code>main.css</code> ile yaz. Telefonda da düzgün görünecek.</p><div class="kagit-alan"><div class="kagit-ic"></div></div>';
    ic = k.querySelector('.kagit-ic'); ic.appendChild(f); document.body.appendChild(k);
    DN.kur(f, DN.birlestir(h, c, p.tema, rs), function (d) {
      var st = d.createElement('style'), H = boy(d, c), w = W + 2 * MR, y = H + T + 60, o = Math.min(700 / w, 900 / y); // A4'e tek sayfa
      st.textContent = '*{-webkit-print-color-adjust:exact;print-color-adjust:exact}'; d.head.appendChild(st);
      f.style.cssText = 'width:' + W + 'px;height:' + H + 'px;left:' + MR + 'px;top:' + T + 'px';
      ic.insertAdjacentHTML('beforeend', cizgiler(d, S.olcu(p), W, T, MR).replace(/ok-/g, 'kok-'));
      ic.style.cssText = 'width:' + w + 'px;height:' + y + 'px;transform:scale(' + o + ')'; ic.parentNode.style.cssText = 'width:' + w * o + 'px;height:' + y * o + 'px';
      document.documentElement.classList.add('kagitta');
      window.addEventListener('afterprint', function () { document.documentElement.classList.remove('kagitta'); k.remove(); }, { once: true });
      window.print();
    });
  }

  /* ---------- Şablon sınavı ---------- */
  function sinavSayfa(p) {
    var yeni = p.id === 'rastgele', key = 's:' + p.id, t = S.TEMA[p.tema], h = S.html(p), c = S.css(p), rs = S.resimler(p), t0 = Date.now(), bitti = false, v;
    app.innerHTML = '<div class="test-head genis"><a class="back" href="#test">← Çalışmalar</a><h1>' + esc(p.ad) + '</h1><div class="info"><span class="badge exam">Sınav modu</span><span>100 puan · çözüm ve puan sonda açılır</span></div></div><div id="result"></div><div class="son"></div>' +
      '<section class="card gorev" id="g-' + p.id + '"><div class="gorev-m"><p><strong>Şablondaki siteyi yaz.</strong> ' + esc(t.ad) + ' için navbar, menü, banner, kartlar ve footer olacak; sayfa telefonda da düzgün görünecek. HTML’i <code>index.html</code>, CSS’i <code>main.css</code> dosyasına yaz.</p><p>Sınavdaki gibi çalışmak için şablonu kâğıda yazdır, siteyi VS Code’da yaz, bitince iki dosyayı buradaki editöre yapıştırıp ölçtür.</p><p><button type="button" class="btn ghost" data-r="yazdir">Şablonu yazdır</button></p></div>' +
      '<ul class="olculer">' + S.olculer(p).map(function (x) { return '<li><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</li>'; }).join('') + '<li><b>Telefon</b>menü sığar, kartlar alt alta gelir, sayfa sağa kaymaz</li></ul>' + renkSatir(S.renkler(p)) + resimSatir(p.tema, rs) + '</section>' +
      '<div class="atolye"><div class="at-sol"><div class="ed"></div></div><div class="at-sag"></div></div>' +
      '<div class="progress sinav-alt"><span id="sbYaz"></span><span class="grow"></span><span class="sure" id="sbSure" title="Geçen süre">00:00</span><button type="button" class="btn" id="sbBit">Sınavı bitir</button></div>';
    function yazildi() { var d = ed.deger(), n = (d.html + '\n' + d.css).split('\n').filter(function (x) { return x.trim(); }).length; var e = document.getElementById('sbYaz'); if (e) e.textContent = n + ' satır yazdın'; if (v) v.guncelle(); }
    var ed = editor(app.querySelector('.ed'), { sakla: key, enaz: 22, degisti: yazildi }); yazildi();
    v = vitrin(app.querySelector('.at-sag'), { html: h, css: c, tema: p.tema, resim: rs, olcu: S.olcu(p), kod: ed.deger });
    sayac = setInterval(function () { var x = Math.floor((Date.now() - t0) / 1000), e = document.getElementById('sbSure'); if (e) e.textContent = ('0' + Math.floor(x / 60)).slice(-2) + ':' + ('0' + x % 60).slice(-2); }, 1000);
    function puanla(ilk) {
      var d = ed.deger();
      DN.calistir(d.html, d.css, { kural: S.kural(p), tema: p.tema, resim: rs }, function (r) {
        var top = r.reduce(function (a, b) { return a + b.al; }, 0); M().best(p.id, top);
        document.getElementById('result').innerHTML = '<div class="result"><div class="score">' + top + ' <small>/ 100</small></div><p class="ozet">Sayfan 1200 ve 375 piksel genişlikte ölçüldü. Ağırlık navbar, menü, footer ve telefon uyumunda (65 puan). Hocanın dağılımı bilinmiyor, bu dağılım siteye ait.</p><div class="rows">' + r.map(function (b) { return '<div class="row"><span>' + esc(b.ad) + '</span><div class="bar"><span style="width:' + Math.round(100 * b.al / b.puan) + '%"></span></div><span class="v">' + b.al + ' / ' + b.puan + '</span></div>'; }).join('') + '</div>' +
          '<div class="actions"><button type="button" class="btn" data-r="yeni">' + (yeni ? 'Yeni şablon üret' : 'Baştan yaz') + '</button><a class="btn ghost" href="#test">Çalışmalara dön</a></div></div>';
        app.querySelector('.son').innerHTML = '<section class="card rapor"><h2>Neler tamam, neler eksik?</h2>' + sonucListe(r) + '<div class="at-dug"><button type="button" class="btn" data-r="tekrar">Düzelttim, yeniden ölç</button><button type="button" class="btn ghost" data-r="coz">Çözümü göster</button></div><div class="coz"></div></section>';
        if (ilk) { v.telefonAc(); window.scrollTo(0, 0); }
      });
    }
    document.getElementById('sbBit').addEventListener('click', function () {
      if (bitti) return; var d = ed.deger(); if (!d.html.trim()) { window.alert('Önce index.html dosyasını yaz.'); return; }
      if (!window.confirm('Sınav bitirilsin mi? Puanın ve çözüm açılacak.')) return; bitti = true; clearInterval(sayac); bosalt(); document.querySelector('.sinav-alt').remove(); puanla(true);
    });
    app.firstElementChild.parentNode.onclick = function (e) {
      var b = e.target.closest('[data-r], [data-y]'); if (!b || !document.contains(b)) return;
      if (b.dataset.r === 'yazdir') kagida(p, h, c, rs);
      else if (b.dataset.r === 'yeni') { sakli(key, null); if (yeni) { sakli('rastgele-p', null); sinavSayfa(rastgeleAl()); } else { birak(); sinavSayfa(p); } window.scrollTo(0, 0); }
      else if (b.dataset.r === 'tekrar') { bosalt(); puanla(true); }
      else if (b.dataset.r === 'coz') { var k = app.querySelector('.rapor .coz'), ac = !k.innerHTML; k.innerHTML = ac ? cozumHtml(h, c, true) : ''; b.textContent = ac ? 'Çözümü gizle' : 'Çözümü göster'; }
      else if (b.dataset.y === 'al' && window.confirm('Yazdığın kodun yerine çözüm gelsin mi?')) { ed.koy(h, c); app.querySelector('.atolye').scrollIntoView(); }
    };
  }
  function rastgeleAl() { var p = sakli('rastgele-p'); if (!p || !S.TEMA[p.tema]) { p = S.rastgele(); sakli('rastgele-p', p); sakli('s:rastgele', null); } return p; } // yarım kalan sınav aynı şablonla açılır

  /* ---------- Liste ---------- */
  function listeSayfa(yer) {
    var b = M().oku(BEST), ck = L.filter(function (g) { return cozuldu(g.id); }).length, kod = M().oku(KOD);
    function kart(p) {
      return '<a class="test-card sab" href="#test/' + p.id + '"><img src="resim/' + p.tema + '/kapak.svg" alt="" loading="lazy" width="1200" height="500"><div class="t">' + esc(p.ad) + '</div><div class="d">' + p.n + ' kart, ' + { yatay: '2 yatay kart', tablo: 'tablo', form: 'form', aside: 'yazı ve yan menü' }[p.alt] + (p.hoca ? '. Hocanın verdiği örnek şablon.' : '.') + '</div><div class="meta"><span class="badge exam">100 puan</span>' + (p.id in b ? '<span class="badge best">En iyi: ' + b[p.id] + '/100</span>' : kod['s:' + p.id] ? '<span class="badge">Yarım kaldı</span>' : '') + '</div></a>';
    }
    app.innerHTML = '<header class="kapak"><h1>Sınav ve Uygulama</h1><p class="lead">Şablona bakıp siteyi burada yaz, sonucu yanında gör. <strong>' + S.DENEME.length + ' deneme</strong> ve <strong>' + L.length + ' parça çalışması</strong>; sayfan ölçülerek denetlenir.</p></header>' +
      '<div class="group-title">Şablon denemeleri</div><p class="lead">Sınav <strong>12 Ocak Salı, 18:15–19:45</strong>. Şablon kâğıtta verilir, site VS Code’da yazılır. Burada da şablonu yazdırabilir, VS Code’da yazdığın kodu yapıştırıp ölçtürebilirsin. Puanın çoğu navbar, menü, footer ve telefon uyumunda.</p><div class="test-grid">' +
      '<a class="test-card rast" href="#test/rastgele"><div class="t">Rastgele şablon</div><div class="d">Tema, ölçüler ve bölümler her seferinde değişir. Yarım bırakırsan kaldığın yerden açılır.</div><div class="meta"><span class="badge exam">100 puan</span>' + ('rastgele' in b ? '<span class="badge best">En iyi: ' + b.rastgele + '/100</span>' : kod['s:rastgele'] ? '<span class="badge">Yarım kaldı</span>' : '') + '</div></a>' + S.DENEME.map(kart).join('') + '</div>' +
      '<div class="group-title" id="parca">Parça parça çalış</div><p class="lead">' + ck + ' / ' + L.length + ' çözüldü. Şablonun her parçası ayrı bir küçük çalışma; ipucu, çözüm ve kontrol hep açık.</p>' +
      GRUP.map(function (g) { return '<h3 class="uyg-k" id="k-' + g[0] + '">' + esc(g[1]) + '</h3><ul class="uyg-l">' + L.filter(function (x) { return x.grup === g[0]; }).map(function (x) { return '<li><a href="#test/g-' + x.id + '"' + (cozuldu(x.id) ? ' class="ck"' : '') + '><span>' + esc(x.ad) + '</span></a></li>'; }).join('') + '</ul>'; }).join('');
    if (yer) setTimeout(function () { var h = document.getElementById('k-' + yer) || document.getElementById('parca'); if (h) h.scrollIntoView(); }, 60);
  }
  function birak() { bosalt(); clearInterval(sayac); sayac = null; sayfaBit.forEach(function (f) { f(); }); sayfaBit = []; if (app) app.onclick = null; }

  /* ---------- Konu özetindeki canlı örnekler ---------- */
  var gozcu = null;
  function ornKur(el) {
    if (el.dataset.kuruldu) return; el.dataset.kuruldu = 1; var o = orn[+el.dataset.orn], f = DN.cerceve(100, o.yuk || 120); f.style.width = '100%'; el.querySelector('.orn-pen').appendChild(f);
    DN.kur(f, ornKaynak(o.html || '', o.css || '', o), function (d) { f.style.height = boy(d, o.css) + 'px'; });
    var r = el.querySelector('input[type=range]'); if (r) { var y = el.querySelector('output'), ayar = function () { f.style.width = Math.min(r.value, el.querySelector('.orn-pen').clientWidth) + 'px'; y.textContent = Math.min(r.value, el.querySelector('.orn-pen').clientWidth) + 'px'; if (f.contentDocument && f.contentDocument.body) f.style.height = boy(f.contentDocument) + 'px'; }; r.addEventListener('input', ayar); ayar(); }
  }
  function ornKaynak(h, c, o) { return DN.birlestir(/<html/i.test(h) ? h : '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><link rel="stylesheet" href="main.css"></head><body>' + h + '</body></html>', c, 'firin', o.resim || ['kruvasan.svg', 'kahve.svg', 'cheesecake.svg', 'kapak.svg']); }
  function izleOrnek() {
    if (gozcu) gozcu.disconnect(); var l = document.querySelectorAll('[data-orn]:not([data-kuruldu])'); if (!l.length) return;
    if (!('IntersectionObserver' in window)) { l.forEach(ornKur); return; }
    gozcu = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { gozcu.unobserve(e.target); ornKur(e.target); } }); }, { rootMargin: '600px 0px' }); l.forEach(function (e) { gozcu.observe(e); });
  }
  function dene(kap, o) {
    kap.innerHTML = '<div class="ed"></div><div class="orn-son"><span class="orn-ad">Tarayıcıda</span><div class="orn-pen"></div></div>'; var f = [DN.cerceve(100, o.yuk || 160), DN.cerceve(100, o.yuk || 160)], on = 0, t; f.forEach(function (x, i) { x.style.width = '100%'; x.style.display = i ? 'none' : ''; kap.querySelector('.orn-pen').appendChild(x); });
    function ciz() { clearTimeout(t); t = setTimeout(function () { var d = ed.deger(), y = f[1 - on]; y.style.display = ''; y.style.position = 'absolute'; y.style.visibility = 'hidden'; DN.kur(y, ornKaynak(d.html, d.css, o), function (dd) { y.style.height = boy(dd, d.css) + 'px'; y.style.position = ''; y.style.visibility = ''; f[on].style.display = 'none'; on = 1 - on; }); }, 250); }
    var ed = editor(kap.querySelector('.ed'), { html: o.html, css: o.css, ac: o.css ? 'css' : 'html', enaz: 5, degisti: ciz }); ciz();
  }
  function flexAraci(el) { // Flexbox konusundaki deneme alanı
    var A = [['flex-direction', ['row', 'row-reverse', 'column', 'column-reverse']], ['justify-content', ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']], ['align-items', ['stretch', 'flex-start', 'center', 'flex-end', 'baseline']], ['flex-wrap', ['nowrap', 'wrap', 'wrap-reverse']], ['gap', ['0', '10px', '20px']]], n = 4;
    el.className = 'arac flexo'; el.innerHTML = '<div class="fx-ayar">' + A.map(function (a) { return '<label>' + a[0] + '<select data-o="' + a[0] + '">' + a[1].map(function (v) { return '<option>' + v + '</option>'; }).join('') + '</select></label>'; }).join('') + '<label>Kutu sayısı<input type="range" min="1" max="10" value="4"></label></div><div class="fx-kap"></div><div class="codeblock"><pre class="code"></pre></div>';
    var k = el.querySelector('.fx-kap'), pre = el.querySelector('pre');
    function ciz() { var s = 'display: flex;'; el.querySelectorAll('select').forEach(function (x, i) { k.style.setProperty(x.dataset.o, x.value); if (x.value !== A[i][1][0]) s += '\n    ' + x.dataset.o + ': ' + x.value + ';'; }); n = +el.querySelector('input').value; k.innerHTML = Array.apply(null, Array(n)).map(function (_, i) { return '<b style="font-size:' + [16, 24, 18, 30][i % 4] + 'px">' + (i + 1) + '</b>'; }).join(''); pre.innerHTML = renkCss('.kapsayici {\n    ' + s + '\n}'); }
    el.addEventListener('input', ciz); ciz();
  }
  window.ARACLAR = { flex: flexAraci };

  window.EKLENTI = {
    blok: function (b) {
      if (b.t !== 'kod') return ''; var i = orn.push(b) - 1; clearTimeout(EKT); EKT = setTimeout(izleOrnek, 0);
      return '<div class="codeblock kodk" data-kod="' + i + '">' + (b.cap || !b.kalip ? '<div class="kod-bas"><span>' + esc(b.cap || 'Örnek') + '</span>' + (b.kalip ? '' : '<button type="button" data-ac="' + i + '">Değiştir ve dene</button>') + '</div>' : '') +
        [['html', b.html], ['css', b.css]].filter(function (x) { return x[1]; }).map(function (x) { return '<pre class="code" data-dil="' + (x[0] === 'css' ? 'CSS' : 'HTML') + '">' + renkli(x[1], x[0]) + '</pre>'; }).join('') +
        (b.kalip ? '' : '<div class="orn-son" data-orn="' + i + '"><span class="orn-ad">Tarayıcıda</span>' + (b.kaydir ? '<label class="kay">Ekran genişliği <input type="range" min="280" max="760" value="760"><output></output></label>' : '') + '<div class="orn-pen" style="min-height:' + (b.yuk || 60) + 'px"></div></div>') + '</div>';
    },
    konuLink: function (t) { var n = L.filter(function (g) { return g.konu === t.id; }); return n.length ? '<a class="btn-link" href="#test/g-' + n[0].id + '">' + (n.length > 1 ? n.length + ' çalışma' : 'Çalışma') + ' →</a>' : t.id === 'sablon' ? '<a class="btn-link" href="#test/deneme1">Deneme 1 →</a>' : ''; },
    test: function (y, el) {
      app = el; if (!y) return listeSayfa(); var g = /^g-(.+)$/.exec(y), k = /^konu-(.+)$/.exec(y); if (g && G[g[1]]) return parcaSayfa(G[g[1]]); if (k || y === 'parca') return listeSayfa(k ? k[1] : 'parca');
      if (y === 'rastgele') return sinavSayfa(rastgeleAl()); var p = S.DENEME.filter(function (x) { return x.id === y; })[0]; if (p) sinavSayfa(p); else listeSayfa();
    },
    birak: birak,
    arama: function () {
      return S.DENEME.map(function (p) { return { k: 'Deneme', t: p.ad, s: 'navbar, banner, kartlar, footer, ' + S.ALT[p.alt], h: '#test/' + p.id, w: -1 }; }).concat([{ k: 'Deneme', t: 'Rastgele şablon', s: 'her seferinde yeni tema ve ölçü', h: '#test/rastgele', w: -1 }], L.map(function (g) { return { k: 'Çalışma', t: g.ad, s: M().duz(g.metin.join(' ')), h: '#test/g-' + g.id }; }));
    }
  };
  var EKT = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ac]'); if (!b) return; var o = orn[+b.dataset.ac], k = b.closest('.kodk');
    k.classList.add('acik'); k.innerHTML = '<div class="kod-bas"><span>' + esc(o.cap || 'Örnek') + '</span></div><div></div>'; dene(k.lastChild, o);
  });
})();
