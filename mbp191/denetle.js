/* MBP191: yazılan HTML + CSS'i çerçevede açar (kur) ve ölçerek denetler (calistir).
   Çerçeve sandbox="allow-same-origin": öğrencinin kodundaki betik çalışmaz, ölçümü bu sayfa yapar.
   Kural: [puan, ad, {parametre}]. Kural işlevi true ya da "neden olmadı" yazısı döndürür. Sınıf adına bakılmaz: kutular ölçüsünden ve yazısından bulunur. */
(function (kok) {
  'use strict';
  function kac(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function temiz(s) { return String(s).replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, ''); }

  /* ---------- Çerçeve ---------- */
  // main.css'i sayfanın içine koyar, resim adlarını gerçek adrese çevirir. tema: resim/<tema>/
  function birlestir(html, css, tema, resim) {
    function yol(s) {
      (resim || []).forEach(function (r) { s = s.replace(new RegExp('(["\'(=\\s])(?:\\.?/?[\\w-]+/)*' + kac(r) + '(?=["\')\\s>])', 'g'), function (m, a) { return a + new URL('resim/' + tema + '/' + r, kok.location.href).href; }); });
      return s;
    }
    var h = yol(html), st = '<style data-dosya="main.css">' + yol(css).replace(/<\/style/gi, '<\\/style') + '</style>';
    return h.replace(/<!--[\s\S]*?-->|<link\b[^>]*>/gi, function (m) { return cssLink(m) ? st : m; });
  }
  function cssLink(m) { return /^<link/i.test(m) && /rel\s*=\s*["']?stylesheet/i.test(m) && /href\s*=\s*["']?(?:\.?\/?[\w-]+\/)*main\.css(?=["'\s>\/]|$)/i.test(m); }
  function kur(f, kaynak, hazir) {
    f.onload = function () {
      var d = f.contentDocument; if (!d || !d.body) return;
      var s = d.createElement('style'); s.setAttribute('data-ek', ''); s.textContent = 'html{scrollbar-width:none}::-webkit-scrollbar{display:none}'; (d.head || d.documentElement).appendChild(s);
      d.addEventListener('click', function (e) { // bağlantılar sayfadan çıkmasın; #bolum aynı sayfada kaydırsın
        var a = e.target.closest && e.target.closest('a[href], input[type=submit], button'); if (!a) return; e.preventDefault();
        var h = a.getAttribute('href') || ''; if (h[0] === '#' && h[1]) { var y = d.getElementById(h.slice(1)); if (y && f.git) f.git(y); }
      });
      if (hazir) hazir(d);
    };
    f.srcdoc = kaynak;
  }
  function cerceve(w, h) { var f = document.createElement('iframe'); f.setAttribute('sandbox', 'allow-same-origin'); f.title = 'Sayfa önizlemesi'; f.style.width = w + 'px'; if (h) f.style.height = h + 'px'; return f; }

  /* ---------- Ölçüm yardımcıları ---------- */
  function R(e) { return e.getBoundingClientRect(); }
  function st(e, ps) { return e.ownerDocument.defaultView.getComputedStyle(e, ps || null); }
  function gorunur(e) { var r = R(e); return r.width > 0 && r.height > 0 && st(e).visibility !== 'hidden'; }
  function hepsi(d, s) { return [].slice.call((d.body || d).querySelectorAll(s || '*')).filter(gorunur); }
  function yak(a, b, t) { return Math.abs(a - b) <= (t == null ? 3 : t); }
  function px(n) { return Math.round(n) + 'px'; }
  function duz(s) { return String(s || '').toLocaleLowerCase('tr').replace(/<br>|\s+/g, ''); }
  function ad(e) { var k = e.className && typeof e.className === 'string' ? e.className.trim().split(/\s+/)[0] : ''; return '`' + (k ? '.' + k : e.id ? '#' + e.id : '<' + e.tagName.toLowerCase() + '>') + '`'; }
  function atalar(e) { var o = []; while (e && e.tagName !== 'BODY' && e.tagName !== 'HTML') { o.push(e); e = e.parentElement; } return o; }
  function yazi(d, y) { var a = duz(y), l = hepsi(d).filter(function (e) { return duz(e.textContent).indexOf(a) >= 0 || duz(e.value).indexOf(a) >= 0 && e.tagName === 'INPUT'; }); return l.filter(function (e) { return !l.some(function (x) { return x !== e && e.contains(x); }); })[0]; }
  function metinKutu(e) { if (e.tagName === 'INPUT') return R(e); var r = e.ownerDocument.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }
  function tam(c, e) { return R(e).width >= c.W - 6; }
  function kenar(c) { var b = st(c.d.body), m = parseFloat(b.marginLeft); return m > 0 ? ' Kenarda ' + px(m) + ' boşluk var: `* { margin: 0; padding: 0; }` ekle.' : ''; }
  function kutuNotu(e, w, h) { var s = st(e), r = R(e), ek = parseFloat(s.paddingLeft) + parseFloat(s.paddingRight) + parseFloat(s.borderLeftWidth) + parseFloat(s.borderRightWidth); return ek && s.boxSizing !== 'border-box' && yak(r.width - ek, w, 2) ? ' Padding genişliğe ekleniyor: `box-sizing: border-box` yaz.' : ''; }
  function disDaki(l) { return l.filter(function (e) { return !l.some(function (x) { return x !== e && x.contains(e); }); }); }
  function karsi(c, e) { return c.m.querySelectorAll('*')[[].indexOf.call(c.d.querySelectorAll('*'), e)]; } // telefondaki aynı öğe
  function sirali(l) { return l.slice().sort(function (a, b) { return R(a).left - R(b).left; }); }
  function ayniSira(l, t) { return l.every(function (e) { return yak(R(e).top, R(l[0]).top, t || 4); }); }
  function yanYana(l) { l = sirali(l); return ayniSira(l) && l.every(function (e, i) { return !i || R(e).left >= R(l[i - 1]).right - 1; }); }

  function bar(d) { var n = hepsi(d, 'nav')[0]; if (!n) return null; return atalar(n).filter(function (e) { return R(e).height < 260; }); }
  function barDis(c) { var l = bar(c.d); return l && l[l.length - 1]; }
  function barEs(c, h) { var l = bar(c.d) || []; return l.filter(function (e) { return yak(R(e).height, h) && tam(c, e); })[0]; }
  function banner(c, p) { // başlığı saran, sayfa genişliğindeki kutular
    var b = yazi(c.d, p.y) || hepsi(c.d, 'h1')[0]; if (!b) return { yok: 'Banner başlığı bulunamadı: `<h1>` içine “' + p.y + '” yaz.' };
    return { b: b, l: atalar(b).filter(function (e) { return tam(c, e); }), a: atalar(b) };
  }
  // Ürün adını ve resmini saran, başka ürün adı taşımayan en dıştaki kutu
  function kartKutu(d, l, i) {
    var y = yazi(d, l[i][1]); if (!y) return null; var o = null;
    atalar(y).forEach(function (e) { var t = duz(e.textContent); if (l.some(function (x, k) { return k !== i && t.indexOf(duz(x[1])) >= 0; })) return; if (e.querySelector('img') || /url\(/.test(st(e).backgroundImage) || o) o = o && !e.querySelector('img') ? o : e; });
    return o;
  }
  function kartlar(c, p) { // önce ölçüsü tutan kutular, yoksa ürün adından bulunanlar
    var l = disDaki(hepsi(c.d).filter(function (e) { var r = R(e); return yak(r.width, p.w, 4) && yak(r.height, p.h, 4); }));
    if (l.length >= p.n) return { iyi: l.slice(0, p.n) };
    var k = p.l.map(function (x, i) { return kartKutu(c.d, p.l, i); }).filter(Boolean); // sarmalayan kutu geniş olabilir, içinde ölçüye en yakın olanı al
    return { iyi: null, var: l.length, k: k };
  }
  function kapsa(l) { return l.length > 1 && l[0].parentElement === l[1].parentElement ? ad(l[0].parentElement) : 'kartları saran kutu'; }

  var K = {
    /* ---- Kaynak ---- */
    iskelet: function (p, c) {
      var h = temiz(c.html), e = [[/<!doctype\s+html\s*>/i, '`<!DOCTYPE html>`'], [/<html[\s>]/i, '`<html>`'], [/<head[\s>]/i, '`<head>`'], [/<meta[^>]*charset/i, '`<meta charset="utf-8">`'], [/<title>\s*[^<\s]/i, '`<title>` ve içinde başlık'], [/<body[\s>]/i, '`<body>`'], [/<\/body>/i, '`</body>`'], [/<\/html>/i, '`</html>`']].filter(function (x) { return !x[0].test(h); });
      return e.length ? 'Eksik: ' + e.map(function (x) { return x[1]; }).join(', ') + '.' : true;
    },
    viewport: function (p, c) { var m = temiz(c.html).match(/<meta[^>]*name\s*=\s*["']?viewport[^>]*>/i); return !m ? '`<meta name="viewport" content="width=device-width, initial-scale=1.0">` yok; telefonda sayfa küçülmüş masaüstü gibi görünür.' : /width\s*=\s*device-width/i.test(m[0]) || 'viewport etiketinde `width=device-width` yazmalı.'; },
    cssBagli: function (p, c) {
      var h = temiz(c.html), l = h.match(/<link\b[^>]*>/gi) || [], ic = (h.match(/<style[^>]*>([\s\S]*?)<\/style>/i) || [])[1];
      if (l.some(cssLink)) return /\{[^}]*:[^}]*\}/.test(temiz(c.css)) || ic && /\{[^}]*:/.test(ic) ? true : '`main.css` bağlı ama içinde kural yok.';
      if (ic && /\{[^}]*:/.test(ic)) return true;
      if (l.some(function (x) { return /\.css/i.test(x) && !/rel\s*=\s*["']?stylesheet/i.test(x); })) return '`<link>` etiketinde `rel="stylesheet"` eksik.';
      var y = l.map(function (x) { return (x.match(/href\s*=\s*["']?([^"'\s>]+\.css)/i) || [])[1]; }).filter(Boolean)[0];
      return y ? 'Sayfa `' + y + '` dosyasını çağırıyor, dosyanın adı `main.css`.' : 'CSS bağlı değil. `<head>` içine `<link rel="stylesheet" href="main.css">` yaz.';
    },
    kaynak: function (p, c) { return new RegExp(p.re, 'i').test(temiz(p.css ? c.css + (c.html.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || []).join('') : c.html)) || p.yok; },
    /* ---- Genel ---- */
    etiket: function (p, c) { var e = p.l.filter(function (s) { return !c.d.querySelector(s); }); return e.length ? 'Bulunamadı: ' + e.map(function (s) { return '`<' + s + '>`'; }).join(', ') + '.' : true; },
    sayi: function (p, c) { var n = c.d.querySelectorAll(p.s).length; return n >= p.n && (!p.tam || n === p.n) || (p.ad || '`' + p.s + '`') + ': ' + p.n + ' tane olmalı, sende ' + n + ' var.'; },
    metin: function (p, c) { var e = c.d.querySelectorAll(p.s); return [].some.call(e, function (x) { return duz(x.textContent).indexOf(duz(p.y)) >= 0; }) || (p.yok || '`' + p.s + '` içinde “' + p.y + '” yazmalı.'); },
    nitelik: function (p, c) { var e = c.d.querySelectorAll(p.s); if (!e.length) return '`' + p.s.replace(/\[.*/, '') + '` bulunamadı.'; return [].some.call(e, function (x) { var v = x.getAttribute(p.a); return v != null && (p.v == null ? v.trim() : v === p.v); }) || (p.yok || '`' + p.a + '` niteliği eksik ya da farklı.'); },
    stil: function (p, c) {
      var d = p.tel ? c.m : c.d, l = hepsi(d, p.s); if (!l.length) l = [].slice.call(d.querySelectorAll(p.s)); if (!l.length) return '`' + p.s + '` bulunamadı.'; if (p.i != null) l = l.slice(p.i, p.i + 1);
      var v = [].concat(p.v), x = l.filter(function (e) { var s = st(e)[p.o]; return !v.some(function (y) { return typeof y === 'number' ? yak(parseFloat(s), y, 1) : s === y || s.indexOf(y) >= 0 && y.length > 3; }); });
      return !x.length || p.yok || '`' + p.s + '` için `' + ozAd(p.o) + ': ' + deger(v[0]) + '` olmalı, şu an ' + (deger(st(x[0])[p.o]) === 'yok' ? 'yazılmamış.' : '`' + deger(st(x[0])[p.o]) + '`.');
    },
    genislik: function (p, c) { var l = hepsi(c.d, p.s); if (!l.length) return p.ad + ' bulunamadı.'; return l.some(function (e) { return yak(R(e).width, p.w); }) || p.ad + ' ' + p.w + 'px geniş olmalı, seninki ' + px(R(l[0]).width) + '.' + kutuNotu(l[0], p.w); },
    boyut: function (p, c) { var l = hepsi(p.tel ? c.m : c.d, p.s); if (!l.length) return '`' + p.s + '` görünmüyor.'; return l.some(function (e) { var r = R(e); return (p.w == null || yak(r.width, p.w, 2)) && (p.h == null || yak(r.height, p.h, 2)); }) || '`' + p.s + '` ' + [p.w && p.w + 'px geniş', p.h && p.h + 'px yüksek'].filter(Boolean).join(', ') + ' olmalı; seninki ' + px(R(l[0]).width) + ' × ' + px(R(l[0]).height) + '.' + kutuNotu(l[0], p.w); },
    yan: function (p, c) { var l = hepsi(p.tel ? c.m : c.d, p.s); if (l.length < p.n) return '`' + p.s + '`: ' + p.n + ' görünür kutu olmalı, sende ' + l.length + ' var.'; l = l.slice(0, p.n); return p.alt ? l.every(function (e, i) { return !i || R(e).top >= R(l[i - 1]).bottom - 1; }) || 'Kutular alt alta olmalı.' : yanYana(l) || 'Kutular yan yana değil.'; },
    /* ---- Navbar ---- */
    barVar: function (p, c) { var b = barDis(c); if (!b) return 'Menüyü `<nav>` etiketi içine yaz.'; return duz(b.textContent).indexOf(duz(p.ad)) >= 0 || 'Navbar’da site adı yok: “' + p.ad + '”.'; },
    barBoy: function (p, c) {
      var b = barDis(c); if (!b) return '`<nav>` yok.'; if (!barEs(c, p.h)) return !tam(c, b) ? 'Navbar sayfanın tam genişliğinde değil.' + kenar(c) : 'Navbar ' + p.h + 'px yüksek olmalı, seninki ' + px(R(b).height) + '.';
      return R(barEs(c, p.h)).top <= 4 || 'Navbar sayfanın en üstünde değil.' + kenar(c);
    },
    barDuzen: function (p, c) {
      var b = barDis(c); if (!b) return '`<nav>` yok.'; var y = yazi(b, p.ad), l = hepsi(b, 'a').filter(function (a) { return !y || !a.contains(y) && !y.contains(a); }); if (!y) return 'Navbar’da “' + p.ad + '” yazısı yok.'; if (l.length < 2) return 'Menü bağlantıları yok.';
      var o = metinKutu(y), m = (o.top + o.bottom) / 2, f = R(l[0]), s = metinKutu(l[l.length - 1]), br = R(b);
      if (!l.every(function (a) { var r = metinKutu(a); return yak((r.top + r.bottom) / 2, m, 14); })) return 'Site adı ve menü aynı satırda değil: `nav` ve `ul` için `display: flex` ver.';
      if (o.left > f.left) return 'Site adı solda, menü sağda olmalı.';
      if (f.left - o.right < 100 || s.right < c.W * .72) return 'Menü sağa yaslı değil: `justify-content: space-between` kullan.';
      return yak(m, (br.top + br.bottom) / 2, 8) || 'Yazılar çubuğun ortasında değil: `align-items: center` ver.';
    },
    barLink: function (p, c) {
      var b = barDis(c); if (!b) return '`<nav>` yok.'; var l = hepsi(b, 'a'); if (l.length < p.n) return p.n + ' menü bağlantısı (`<a>`) olmalı, sende ' + l.length + ' var.';
      if (l.filter(function (a) { return st(a).textDecorationLine === 'none'; }).length < p.n - 1) return 'Bağlantıların altı çizili: `text-decoration: none` ver.';
      return !hepsi(b, 'li').some(function (x) { return st(x).display === 'list-item' && st(x).listStyleType !== 'none'; }) || 'Liste noktaları duruyor: `list-style: none` ver.';
    },
    /* ---- Banner ---- */
    bannerBoy: function (p, c) { var b = banner(c, p); if (b.yok) return b.yok; if (!b.l.length) return 'Banner sayfanın tam genişliğinde değil.' + kenar(c); return b.l.some(function (e) { return yak(R(e).height, p.h); }) || 'Banner ' + p.h + 'px yüksek olmalı, seninki ' + px(R(b.l[0]).height) + '.'; },
    bannerResim: function (p, c) {
      var b = banner(c, p); if (b.yok) return b.yok; var kd = [], dis = b.l.filter(function (e) { return R(e).height < 900; }).pop(); if (!dis) return 'Banner bulunamadı.';
      b.l.concat(hepsi(dis)).forEach(function (e) { [null, '::before', '::after'].forEach(function (ps) { var s = st(e, ps); if (/url\(/.test(s.backgroundImage) && (ps || R(e).width >= c.W * .9)) kd.push(s); }); });
      var img = hepsi(dis, 'img').filter(function (i) { return R(i).width >= c.W * .9; })[0];
      if (img) return img.naturalWidth > 0 || 'Banner resmi açılmadı, dosya adını kontrol et: `' + p.d + '`.';
      if (!kd.length) return 'Arka plan resmi yok: `background-image: url(' + p.d + ')`.';
      var s = kd.filter(function (x) { return x.backgroundImage.indexOf('/resim/') > 0; })[0]; if (!s) return 'Resim bulunamadı. Dosya adı `' + p.d + '` olmalı.';
      return /cover|100%/.test(s.backgroundSize) || 'Resim zemini kaplamıyor: `background-size: cover` ver.';
    },
    bannerKutu: function (p, c) {
      var b = banner(c, p); if (b.yok) return b.yok; var e = b.a.filter(function (x) { return !tam(c, x) && yak(R(x).width, p.w, 4); })[0], dar = b.a.filter(function (x) { return !tam(c, x); }).pop() || b.b;
      if (!e) return 'Banner’daki yazı kutusu ' + p.w + 'px geniş olmalı, seninki ' + px(R(dar).width) + '.' + kutuNotu(dar, p.w);
      var r = R(e); return !p.ortali || yak((r.left + r.right) / 2, c.W / 2, 8) || 'Yazı kutusu ortada değil: `justify-content: center` ya da `margin: 0 auto`.';
    },
    buton: function (p, c) {
      var l = hepsi(c.d, 'a, button, input[type=submit], input[type=button]').filter(function (e) { return duz(e.textContent + (e.value || '')).indexOf(duz(p.y)) >= 0; }); if (!l.length) return '“' + p.y + '” butonu yok (`<a>` ya da `<button>`).';
      var s = st(l[0]); if (/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)) return 'Butonun arka plan rengi yok.'; return parseFloat(s.paddingLeft) >= 6 && parseFloat(s.paddingTop) >= 4 || 'Butona `padding` ver.';
    },
    /* ---- Kartlar ---- */
    baslikOrta: function (p, c) { var e = yazi(c.d, p.y); if (!e) return '“' + p.y + '” başlığı yok.'; var r = metinKutu(e); return yak((r.left + r.right) / 2, c.W / 2, 12) || '“' + p.y + '” ortada değil: `text-align: center` ver.'; },
    dolgu: function (p, c) {
      var e = yazi(c.d, p.y); if (!e) return '“' + p.y + '” başlığı yok.'; var a = atalar(e), l = a.filter(function (x) { return yak(parseFloat(st(x).paddingTop), p.d, 1); }), o = c.W * .1;
      if (!l.length) return 'Bölümün üst dolgusu ' + p.d + 'px olmalı: `padding: ' + p.d + 'px 10%`.';
      return l.some(function (x) { return yak(parseFloat(st(x).paddingLeft), o, 3) || a.concat([].slice.call(x.children)).some(function (y) { return x.contains(y) && yak(R(y).left, o, 3) && yak(R(y).right, c.W - o, 3); }); }) || 'Yan dolgu %10 olmalı: `padding: ' + p.d + 'px 10%`.';
    },
    kart: function (p, c) {
      var k = kartlar(c, p); if (k.iyi) return ayniSira(k.iyi) || 'Kartlar aynı satırda değil: ' + kapsa(k.iyi) + ' için `display: flex` ver.';
      if (!k.k.length) return 'Kart bulunamadı. Her kartta resim ve ad olmalı: ' + p.l.map(function (x) { return x[1]; }).join(', ') + '.';
      var e = k.k[0], r = R(e); return 'Kartlar ' + p.w + ' × ' + p.h + 'px olmalı, seninki ' + Math.round(r.width) + ' × ' + px(r.height) + ' (' + ad(e) + ').' + kutuNotu(e, p.w) + (k.var ? ' Ölçüsü doğru kart: ' + k.var + ' / ' + p.n + '.' : '');
    },
    kartAra: function (p, c) {
      var k = kartlar(c, p), l = sirali(k.iyi || k.k); if (l.length < 2) return 'Yan yana kart bulunamadı.'; if (!yanYana(l)) return 'Kartlar yan yana değil: ' + kapsa(l) + ' için `display: flex` ver.';
      for (var i = 1; i < l.length; i++) { var a = R(l[i]).left - R(l[i - 1]).right; if (!yak(a, p.ara, 2)) return 'Kartların arası ' + p.ara + 'px olmalı, seninki ' + px(a) + ': `gap: ' + p.ara + 'px`.'; } return true;
    },
    kartIc: function (p, c) {
      for (var i = 0; i < p.l.length; i++) {
        var x = p.l[i], e = kartKutu(c.d, p.l, i); if (!yazi(c.d, x[1])) return '“' + x[1] + '” yazısı yok.'; if (!e) return '“' + x[1] + '” kartında resim yok: `<img src="' + x[0] + '.svg" alt="' + x[1] + '">`.';
        var g = e.querySelector('img'); if (g && !g.naturalWidth) return 'Resim açılmadı: `' + (g.getAttribute('src') || '') + '`. Dosya adı `' + x[0] + '.svg` olmalı.'; if (g && R(g).width > R(e).width + 2) return '“' + x[1] + '” resmi karttan taşıyor: `.kart img { width: 100%; }`.';
        if (duz(e.textContent).indexOf(duz(x[2])) < 0) return '“' + x[1] + '” kartında fiyat yok (' + x[2] + ').'; if (duz(e.textContent).length < duz(x[1] + x[2]).length + 5) return '“' + x[1] + '” kartında kısa açıklama yok.';
      } return true;
    },
    etiketYer: function (p, c) { // fiyat etiketi: resmin alt kenarında, sağda
      var y = yazi(c.d, p.y); if (!y) return '“' + p.y + '” yazısı yok.'; if (st(y).position !== 'absolute') return 'Etikette `position: absolute` yok.'; var k = y.offsetParent; if (!k || k.tagName === 'BODY') return 'Etiket sayfaya göre konumlanıyor: karta `position: relative` ver.';
      var r = R(y), g = k.querySelector('img'), kr = R(k); if (!yak(kr.right - r.right, p.sag, 2)) return 'Etiket sağdan ' + p.sag + 'px içeride olmalı, seninki ' + px(kr.right - r.right) + '.'; return !g || r.top < R(g).bottom && r.bottom > R(g).bottom || 'Etiket resmin alt kenarına binmeli: `top` değerini değiştir.';
    },
    /* ---- Alt bölüm ---- */
    yatayYan: function (p, c) { var l = p.l.map(function (x, i) { return kartKutu(c.d, p.l, i); }); if (l.some(function (e) { return !e; })) return 'Yatay kartlar eksik: ' + p.l.map(function (x) { return '“' + x[1] + '”'; }).join(' ve ') + ', ikisinde de resim olmalı.'; if (!yanYana(l)) return 'İki yatay kart yan yana değil.'; return yak(R(l[0]).width, R(l[1]).width, 6) || 'Yatay kartlar eşit genişlikte olmalı (' + px(R(l[0]).width) + ' ve ' + px(R(l[1]).width) + ').'; },
    yatayAra: function (p, c) { var l = p.l.map(function (x, i) { return kartKutu(c.d, p.l, i); }); if (l.some(function (e) { return !e; }) || !yanYana(l)) return 'Yan yana iki yatay kart bulunamadı.'; l = sirali(l); var a = R(l[1]).left - R(l[0]).right; return yak(a, p.ara, 2) || 'Aralarında ' + p.ara + 'px olmalı, seninki ' + px(a) + '.'; },
    yatayResim: function (p, c) { for (var i = 0; i < p.l.length; i++) { var e = kartKutu(c.d, p.l, i), y = yazi(c.d, p.l[i][1]), g = e && e.querySelector('img'); if (!g) return '“' + p.l[i][1] + '” kartında resim yok.'; if (!g.naturalWidth) return 'Resim açılmadı, dosya adı `' + p.l[i][0] + '.svg` olmalı.'; if (R(g).right > metinKutu(y).left + 2) return 'Resim solda, yazı sağda olmalı: karta `display: flex` ver.'; } return true; },
    tablo: function (p, c) { var t = hepsi(c.d, 'table')[0]; if (!t) return '`<table>` yok.'; var s = t.rows; if (s.length < p.sat) return p.sat + ' satır (`<tr>`) olmalı, sende ' + s.length + ' var.'; for (var i = 0; i < p.sat; i++) { var n = [].reduce.call(s[i].cells, function (a, h) { return a + h.colSpan; }, 0); if (n < p.sut && !p.birlesik) return (i + 1) + '. satırda ' + p.sut + ' hücre olmalı, sende ' + n + ' var.'; } return true; },
    tabloBaslik: function (p, c) { var h = hepsi(c.d, 'th').map(function (e) { return duz(e.textContent); }), e = p.l.filter(function (x) { return h.indexOf(duz(x)) < 0; }); return !e.length || 'Başlık hücreleri `<th>` ile yazılmalı. Eksik: ' + e.join(', ') + '.'; },
    tabloStil: function (p, c) { var h = hepsi(c.d, 'td')[0]; if (!h) return '`<td>` yok.'; var s = st(h), t = st(hepsi(c.d, 'table')[0]); if (parseFloat(s.paddingTop) < 4) return 'Hücrelere `padding` ver.'; return parseFloat(s.borderBottomWidth) > 0 || parseFloat(s.borderTopWidth) > 0 || parseFloat(st(h.parentElement).borderBottomWidth) > 0 || parseFloat(t.borderTopWidth) > 0 || 'Hücrelere `border` ver.'; },
    formAlan: function (p, c) { var e = p.l.filter(function (s) { return !c.d.querySelector('form ' + s); }); return !c.d.querySelector('form') ? '`<form>` yok.' : !e.length || 'Formda eksik: ' + e.map(function (s) { return '`' + s.replace(/input\[type=(\w+)\]/, '<input type="$1">').replace(/^(\w+)$/, '<$1>') + '`'; }).join(', ') + '.'; },
    formEtiket: function (p, c) { var l = [].filter.call(c.d.querySelectorAll('label[for]'), function (x) { return c.d.getElementById(x.htmlFor); }); return l.length >= p.n || '`label for` ile `id` aynı olan ' + p.n + ' alan olmalı, sende ' + l.length + ' var.'; },
    formGonder: function (p, c) { return !!c.d.querySelector('form input[type=submit], form button:not([type]), form button[type=submit]') || 'Gönder butonu yok: `<input type="submit" value="Gönder">`.'; },
    asideYan: function (p, c) { var a = hepsi(c.d, 'aside')[0]; if (!a) return '`<aside>` yok.'; var y = a.parentElement && [].filter.call(a.parentElement.children, function (e) { return e !== a && gorunur(e); })[0]; if (!y) return '`<aside>` ile yazı aynı kutunun içinde olmalı.'; return yak(R(a).top, R(y).top, 6) && R(a).left >= R(y).right - 1 || 'Yan menü yazının sağında, aynı satırda olmalı: saran kutuya `display: flex` ver.'; },
    asideListe: function (p, c) { var n = c.d.querySelectorAll('aside li').length; return n >= p.n || '`<aside>` içinde ' + p.n + ' maddelik liste olmalı, sende ' + n + ' madde var.'; },
    /* ---- Footer ---- */
    footerBoy: function (p, c) { var f = hepsi(c.d, 'footer')[0]; if (!f) return '`<footer>` yok.'; if (!tam(c, f)) return 'Footer sayfanın tam genişliğinde değil.' + kenar(c); if (!yak(R(f).height, p.h)) return 'Footer ' + p.h + 'px yüksek olmalı, seninki ' + px(R(f).height) + '.'; return hepsi(c.d).every(function (e) { return f.contains(e) || e.contains(f) || R(e).top < R(f).bottom - 2; }) || 'Footer sayfanın en altında olmalı.'; },
    footerSutun: function (p, c) { var f = hepsi(c.d, 'footer')[0]; if (!f) return '`<footer>` yok.'; return [f].concat(hepsi(f)).some(function (e) { var l = [].filter.call(e.children, function (x) { return gorunur(x) && x.textContent.trim(); }); if (l.length < p.n) return false; l = sirali(l); return l.every(function (x, i) { return !i || R(x).left >= R(l[i - 1]).right - 1 && R(x).top < R(l[0]).bottom && R(x).bottom > R(l[0]).top; }); }) || 'Footer’da yan yana ' + p.n + ' sütun olmalı: `footer` için `display: flex` ver.'; },
    /* ---- Telefon ---- */
    telMedya: function (p, c) { var s = temiz(c.css + (c.html.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || []).join('')); if (!/@media/i.test(s)) return '`@media screen and (max-width: 768px) { … }` yok.'; return /@media[^{]*\(\s*(max|min)-width\s*:\s*\d+/i.test(s) || '`@media` koşulunda `max-width` ve ölçü yazmalı.'; },
    telTasma: function (p, c) {
      if (c.m.body.textContent.trim().length < (p.az == null ? 60 : p.az)) return 'Sayfa boş.'; var g = Math.max(c.m.documentElement.scrollWidth, c.m.body.scrollWidth); if (g <= c.w + 1) return true;
      var e = hepsi(c.m).sort(function (a, b) { return R(b).right - R(a).right; })[0]; return 'Telefonda sayfa sağa taşıyor' + (e ? ': ' + ad(e) + ' ' + px(R(e).right - c.w) + ' dışarıda.' : '.') + ' `@media` içinde genişliğini `100%` yap.';
    },
    telKart: function (p, c) {
      var l = p.l.map(function (x, i) { var e = kartKutu(c.d, p.l, i); return e && karsi(c, e); }).filter(Boolean); if (l.length < p.l.length) return 'Kartlar eksik.'; if (!l.every(gorunur)) return 'Kartlar telefonda görünmüyor.';
      if (l.some(function (e) { return R(e).right > c.w + 1 || R(e).left < -1; })) return 'Kartlar telefon ekranına sığmıyor.'; var s = {}; l.forEach(function (e) { var t = Math.round(R(e).top / 6); s[t] = (s[t] || 0) + 1; });
      return Object.keys(s).every(function (k) { return s[k] < 3; }) || 'Kartlar telefonda alt alta gelmeli: `flex-direction: column` ya da `flex-wrap: wrap`.';
    },
    telMenu: function (p, c) { var n = hepsi(c.m, 'nav')[0], l = n ? hepsi(atalar(n).filter(function (e) { return e.querySelectorAll('a').length < 12; }).pop() || n, 'a') : []; if (l.length < p.n) return 'Menü bağlantıları telefonda görünmüyor.'; return l.every(function (a) { var r = metinKutu(a); return r.left >= -1 && r.right <= c.w + 1; }) || 'Menü telefon ekranına sığmıyor: `nav` için `flex-direction: column` dene.'; }
  };

  // Tarayıcının hesapladığı değer → öğrencinin CSS'te yazacağı biçim
  function ozAd(o) { return o.replace(/[A-Z]/g, function (h) { return '-' + h.toLowerCase(); }).replace(/^border-(top|left)-(style|width|color)$/, 'border-$2').replace('border-top-left-radius', 'border-radius').replace('overflow-x', 'overflow').replace('text-decoration-line', 'text-decoration').replace('column-gap', 'gap'); }
  function deger(v) { if (typeof v === 'number') return v + 'px'; var m = /^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/.exec(v); return !m ? (v === 'normal' ? 'yok' : v) : m[4] === '0' ? 'yok' : '#' + [1, 2, 3].map(function (i) { return ('0' + (+m[i]).toString(16)).slice(-2); }).join(''); }
  // Sonuç listesinde görünen adlar; görevde kuralın 4. öğesi varsa o yazılır
  function sabit(s) { return function () { return s; }; }
  var AD = {
    iskelet: sabit('`<!DOCTYPE>`, `<html>`, `<head>`, `<title>`, `<body>` tam'), viewport: sabit('viewport etiketi var'), cssBagli: sabit('`main.css` sayfaya bağlı'), kaynak: sabit('Kodda aranan satır var'),
    etiket: function (p) { return p.l.map(function (x) { return '`<' + x + '>`'; }).join(', ') + ' var'; }, sayi: function (p) { return p.n + ' tane `' + p.s + '`'; }, metin: function (p) { return '“' + p.y + '” yazıyor'; }, nitelik: function (p) { return '`' + p.a + (p.v == null ? '`' : '="' + p.v + '"`') + ' yazılmış'; },
    stil: function (p) { return '`' + p.s + '` görünümü doğru'; }, genislik: function (p) { return p.ad + ' ' + p.w + 'px geniş'; }, boyut: function (p) { return '`' + p.s + '` ' + [p.w && p.w + 'px geniş', p.h && p.h + 'px yüksek'].filter(Boolean).join(', '); }, yan: function (p) { return (p.tel ? 'Telefonda ' : '') + '`' + p.s + '` ' + (p.alt ? 'alt alta' : 'yan yana'); },
    barVar: sabit('`<nav>` ve site adı var'), barBoy: function (p) { return 'Navbar tam genişlikte, ' + p.h + 'px yüksek'; }, barDuzen: sabit('Site adı solda, menü sağda, aynı satırda'), barLink: function (p) { return p.n + ' menü bağlantısı; nokta ve alt çizgi yok'; },
    bannerBoy: function (p) { return 'Banner tam genişlikte, ' + p.h + 'px yüksek'; }, bannerResim: sabit('Arka plan resmi zemini kaplıyor'), bannerKutu: function (p) { return 'Yazı kutusu ' + p.w + 'px geniş' + (p.ortali ? ' ve ortada' : ''); }, buton: function (p) { return '“' + p.y + '” butonu'; },
    baslikOrta: function (p) { return '“' + p.y + '” ortada'; }, dolgu: function (p) { return 'Bölüm dolgusu ' + p.d + 'px 10%'; }, kart: function (p) { return p.n + ' kart, ' + p.w + ' × ' + p.h + 'px'; }, kartAra: function (p) { return 'Kartların arası ' + p.ara + 'px'; }, kartIc: sabit('Kartta resim, ad, fiyat ve açıklama var'), etiketYer: function (p) { return 'Etiket resmin alt kenarında, sağdan ' + p.sag + 'px'; },
    yatayYan: sabit('2 yatay kart yan yana, eşit genişlikte'), yatayAra: function (p) { return 'Yatay kartların arası ' + p.ara + 'px'; }, yatayResim: sabit('Resim solda, yazı sağda'), tablo: function (p) { return 'Tabloda ' + p.sat + ' satır, ' + p.sut + ' sütun'; }, tabloBaslik: sabit('Başlık satırı `<th>` ile'), tabloStil: sabit('Hücrelerde `padding` ve `border`'),
    formAlan: sabit('Formdaki alanlar tam'), formEtiket: sabit('`label for` ile `id` eşleşiyor'), formGonder: sabit('Gönder butonu var'), asideYan: sabit('Yan menü yazının sağında'), asideListe: function (p) { return 'Yan menüde ' + p.n + ' madde'; },
    footerBoy: function (p) { return 'Footer en altta, ' + p.h + 'px yüksek'; }, footerSutun: function (p) { return 'Footer’da yan yana ' + p.n + ' sütun'; },
    telMedya: sabit('`@media` kuralı var'), telTasma: sabit('Telefonda sayfa sağa kaymıyor'), telKart: sabit('Kartlar telefonda alt alta'), telMenu: sabit('Menü telefonda görünüyor ve sığıyor')
  };

  // sonuc([[bölüm adı, puan, alınan, [{puan, ok, neden, ad}]]]) · bolum: [[ad, puan, [[puan, kural, param]]]]
  function calistir(html, css, a, sonuc) {
    var kutu = document.createElement('div'); kutu.className = 'olcum'; kutu.setAttribute('aria-hidden', 'true'); document.body.appendChild(kutu);
    var W = a.en || 1200, w = 375, k = birlestir(html, css, a.tema, a.resim), f1 = cerceve(W, 900), f2 = cerceve(w, 720), n = 0, bitti = false;
    function son() {
      if (bitti) return; bitti = true; var c = { d: f1.contentDocument, m: f2.contentDocument, W: W, w: w, html: html, css: css };
      var r = a.kural.map(function (b) {
        var al = 0, l = b[2].map(function (x) { var y; try { y = K[x[1]](x[2] || {}, c); } catch (e) { y = 'Bu bölüm okunamadı; kapanmamış bir etiket olabilir.'; if (a.hata) a.hata(x[1], e); } if (y === true) al += x[0]; return { p: x[0], kural: x[1], ad: x[3] || AD[x[1]](x[2] || {}), ok: y === true, neden: y === true ? '' : y || 'Olmadı.' }; });
        return { ad: b[0], puan: b[1], al: al, l: l };
      });
      kutu.remove(); sonuc(r);
    }
    [f1, f2].forEach(function (f) { kutu.appendChild(f); kur(f, k, function () { if (++n === 2) son(); }); });
  }
  kok.Denetle = { birlestir: birlestir, kur: kur, cerceve: cerceve, calistir: calistir, KURAL: Object.keys(K), AD: Object.keys(AD), bagli: function (h) { return K.cssBagli({}, { html: h, css: 'a{b:c}' }) === true; } };
})(window);
