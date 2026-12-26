/* EncoristDers · nokta pano: dersin motifini ışıklı noktalarla çizen, dokununca tepki veren zemin.
   Ana sayfanın büyük panosu, ders kartları ve ders sitelerinin kapakları bunu kullanır.

   Performans kuralı: hareket yokken döngü tamamen durur (0 iş). Fare gezince, renk/motif değişince
   ya da dalga geçince çalışır, sönünce yine uyur. Ekran dışındaki pano hiç çalışmaz.

   var p = Pano(kutu, { aralik: 11, yer: function (en, boy) { return { x, y, s }; }, maske: function (x, y, en, boy) { return 0..1; } });
   p.guncelle(x, y)   kutunun data-ders'i ya da tema değişti: yeni motife ve renge (x, y)'den yayılarak geç
   p.dalga(x, y, renk) halka hâlinde dalga (renk: 'ok' | 'bad' | yok)
   p.parla()          motifin üstünden hafif bir ışık geçir
   p.doluluk(0..1)    motifi alttan yukarı bu orana kadar yak (sınav puanı) */
(function () {
  'use strict';
  if (window.Pano) return;
  var az = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var HEPSI = [], MOTIF = {};

  /* CSS değişkenini gerçek renge çevir: [r, g, b] */
  var olcu = document.createElement('canvas'); olcu.width = olcu.height = 1;
  var ox = olcu.getContext('2d', { willReadFrequently: true });
  function renk(el, ad) {
    var s = document.createElement('i'); s.style.cssText = 'position:absolute;visibility:hidden;color:var(' + ad + ')';
    el.appendChild(s); var c = getComputedStyle(s).color; s.remove();
    ox.clearRect(0, 0, 1, 1); ox.fillStyle = '#888'; ox.fillStyle = c; ox.fillRect(0, 0, 1, 1);
    var d = ox.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
  }

  /* Motifi (--art: SVG maskesi) n × n noktalık yoğunluk tablosuna indir */
  function motifOku(el, n, hazir) {
    var m = /url\((["']?)([\s\S]*)\1\)\s*$/.exec(getComputedStyle(el).getPropertyValue('--art').trim());
    if (!m) return;
    var src = m[2].replace(/\\(["'()])/g, '$1'), key = n + '|' + src;
    if (MOTIF[key]) { hazir(MOTIF[key]); return; }
    var im = new Image();
    im.onload = function () {
      var k = 4, c = document.createElement('canvas'); c.width = c.height = n * k;
      var x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(im, 0, 0, n * k, n * k);
      var d = x.getImageData(0, 0, n * k, n * k).data, t = new Float32Array(n * n);
      for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
        var s = 0;
        for (var b = 0; b < k; b++) for (var a = 0; a < k; a++) s += d[((j * k + b) * n * k + i * k + a) * 4 + 3];
        t[j * n + i] = Math.min(1, s / (k * k * 255) * 1.35);
      }
      MOTIF[key] = t; hazir(t);
    };
    /* boyutsuz SVG bazı tarayıcılarda tuvale çizilmez */
    im.src = src.replace(/viewBox=/, "width='240' height='240' viewBox=");
  }

  window.Pano = function (kutu, ayar) {
    ayar = ayar || {};
    var c = document.createElement('canvas'), x = c.getContext('2d');
    if (!x) return null;
    c.className = 'pano-tuval'; c.setAttribute('aria-hidden', 'true');
    kutu.insertBefore(c, kutu.firstChild);

    var W = 0, H = 0, g = 11, dpr = 1, sut = 0, sat = 0, n = 0;
    var px, py, v, hedef, yeni, isi, tur, zem, kova, sonraki, cap, bas = new Int32Array(60);
    var R = null, Rh = null, okR, badR, dolu = 1, ilk = true;
    var gecis = null, dalgalar = [], fare = null, calisiyor = 0, gorunur = true, bitti = false, once = 0;
    var TV = 5, TI = 4, TON = 3; /* kova sayısı: motif parlaklığı × ısı × ısı rengi */

    function renkler() { return [renk(kutu, '--pano-zemin'), renk(kutu, '--accent'), renk(kutu, '--rose')]; }

    function kur() {
      var en = kutu.clientWidth, boy = kutu.clientHeight;
      if (!en || !boy) return false;
      W = en; H = boy; g = typeof ayar.aralik === 'function' ? ayar.aralik(W, H) : ayar.aralik || 11;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      sut = Math.floor(W / g); sat = Math.floor(H / g); n = sut * sat;
      px = new Float32Array(n); py = new Float32Array(n); v = new Float32Array(n); hedef = new Float32Array(n); yeni = new Float32Array(n);
      isi = new Float32Array(n); zem = new Float32Array(n); cap = new Float32Array(n); tur = new Uint8Array(n); kova = new Uint8Array(n); sonraki = new Int32Array(n);
      var sx = (W - (sut - 1) * g) / 2, sy = (H - (sat - 1) * g) / 2;
      for (var j = 0; j < sat; j++) for (var i = 0; i < sut; i++) {
        var k = j * sut + i; px[k] = sx + i * g; py[k] = sy + j * g;
        zem[k] = ayar.maske ? ayar.maske(px[k], py[k], W, H) : 1;
      }
      return true;
    }

    /* motif hedeflerini "yeni" dizisine yaz, sonra yaz() çağır */
    function motif(yaz) {
      var y = ayar.yer ? ayar.yer(W, H) : { x: W - H * .9, y: H * .05, s: H * .9 };
      var m = Math.max(6, Math.round(y.s / g)), i0 = Math.round((y.x - px[0]) / g), j0 = Math.round((y.y - py[0]) / g);
      motifOku(kutu, m, function (t) {
        if (bitti || !n) return;
        /* motifin üst ve alt sınırı: doluluk oranı buna göre */
        var ust = m, alt = 0;
        if (dolu < 1) for (var q = 0; q < m * m; q++) if (t[q] > .2) { var s = (q / m) | 0; if (s < ust) ust = s; if (s > alt) alt = s; }
        var esik = alt - (alt - ust + 1) * dolu;
        yeni.fill(0);
        for (var j = 0; j < m; j++) for (var i = 0; i < m; i++) {
          var a = i0 + i, b = j0 + j;
          if (a < 0 || b < 0 || a >= sut || b >= sat) continue;
          yeni[b * sut + a] = t[j * m + i] * (dolu < 1 && j <= esik ? .3 : 1);
        }
        yaz();
      });
    }

    function sicak(k, q, t) { if (q > isi[k]) { isi[k] = q; tur[k] = t || 0; } }

    /* farenin geçtiği yol: iki olay arasındaki parça boyunca noktaları ısıt */
    function yol(x0, y0, x1, y1) {
      var r = ayar.mercek || Math.max(52, g * 7), dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1;
      var i0 = Math.max(0, Math.floor((Math.min(x0, x1) - r - px[0]) / g)), i1 = Math.min(sut - 1, Math.ceil((Math.max(x0, x1) + r - px[0]) / g));
      var j0 = Math.max(0, Math.floor((Math.min(y0, y1) - r - py[0]) / g)), j1 = Math.min(sat - 1, Math.ceil((Math.max(y0, y1) + r - py[0]) / g));
      for (var j = j0; j <= j1; j++) for (var i = i0; i <= i1; i++) {
        var k = j * sut + i, u = Math.max(0, Math.min(1, ((px[k] - x0) * dx + (py[k] - y0) * dy) / L));
        var ex = px[k] - x0 - u * dx, ey = py[k] - y0 - u * dy, d = Math.sqrt(ex * ex + ey * ey);
        if (d < r) { var f = 1 - d / r; sicak(k, f * f * (3 - 2 * f)); }
      }
    }

    function ton(a, b, u) { return a + (b - a) * u; }
    var FIRCA = [];
    function fircalar() {
      for (var t = 0; t < TON; t++) for (var a = 0; a < TV; a++) for (var b = 0; b < TI; b++) {
        var u = a / (TV - 1), w = b / (TI - 1), son = t === 1 ? okR : t === 2 ? badR : R[2];
        /* boş zeminde ısı vurgu rengine, motifin üstünde ikinci renge döner */
        var ara = t ? son : [ton(R[1][0], son[0], u), ton(R[1][1], son[1], u), ton(R[1][2], son[2], u)], s = [];
        for (var k = 0; k < 3; k++) s[k] = Math.round(ton(ton(R[0][k], R[1][k], u), ara[k], w * (t ? 1 : .85)));
        FIRCA[t * TV * TI + a * TI + b] = 'rgb(' + s + ')';
      }
    }

    function ciz() {
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      bas.fill(-1);
      for (var i = 0; i < n; i++) {
        var q = isi[i], r = g * (.075 * zem[i] + .36 * v[i] + .2 * q * (.35 + .65 * Math.max(zem[i], v[i])));
        if (r < .28) continue;
        cap[i] = Math.min(r, g * .47);
        var b = tur[i] * TV * TI + Math.min(TV - 1, Math.round(v[i] * (TV - 1))) * TI + Math.min(TI - 1, Math.round(q * (TI - 1)));
        kova[i] = b; sonraki[i] = bas[b]; bas[b] = i;
      }
      for (var f = 0; f < TON * TV * TI; f++) {
        if (bas[f] < 0) continue;
        x.fillStyle = FIRCA[f]; x.beginPath();
        for (var k = bas[f]; k >= 0; k = sonraki[k]) {
          var e = cap[k];
          if (e < 1.1) x.rect(px[k] - e, py[k] - e, e * 2, e * 2);
          else { x.moveTo(px[k] + e, py[k]); x.arc(px[k], py[k], e, 0, 6.2832); }
        }
        x.fill();
      }
    }

    function kare(t) {
      calisiyor = 0;
      if (bitti || !n) return;
      if (!kutu.isConnected) { sok(); return; }
      var dt = Math.min(50, t - (once || t - 16)); once = t;
      var kv = 1 - Math.pow(.0009, dt / 1000 * 2.2), ki = Math.pow(.09, dt / 1000 * 1.6), oynadi = false, i;

      if (fare && fare.yeni) { yol(fare.x0, fare.y0, fare.x, fare.y); fare.x0 = fare.x; fare.y0 = fare.y; fare.yeni = false; }

      if (Rh) {
        var fark = 0;
        for (i = 0; i < 3; i++) for (var k = 0; k < 3; k++) { var d0 = Rh[i][k] - R[i][k]; fark = Math.max(fark, Math.abs(d0)); R[i][k] += d0 * kv; }
        if (fark < 1.5) { R = Rh; Rh = null; } else oynadi = true;
        fircalar();
      }
      if (gecis) {
        gecis.r += dt * gecis.hiz; var kalan = false, r2 = gecis.r * gecis.r, i2 = Math.max(0, gecis.r - g * 4); i2 *= i2;
        for (i = 0; i < n; i++) {
          var dx = px[i] - gecis.x, dy = py[i] - gecis.y, d = dx * dx + dy * dy;
          if (d <= r2) { hedef[i] = yeni[i]; if (d > i2) sicak(i, .32); } else kalan = true;
        }
        if (!kalan) gecis = null;
        oynadi = true;
      }
      for (var w = dalgalar.length - 1; w >= 0; w--) {
        var o = dalgalar[w]; o.r += dt * o.hiz; o.g *= Math.pow(.32, dt / 1000 * (o.duz ? .3 : 1.4));
        var var_ = false;
        for (i = 0; i < n; i++) {
          var u = o.duz ? px[i] * .8 + py[i] * .6 : Math.sqrt((px[i] - o.x) * (px[i] - o.x) + (py[i] - o.y) * (py[i] - o.y));
          var z = Math.abs(u - o.r); if (u > o.r) var_ = true;
          if (z < o.en && (!o.duz || v[i] > .3)) sicak(i, (1 - z / o.en) * o.g, o.tur);
        }
        if (!var_ || o.g < .06) dalgalar.splice(w, 1);
        oynadi = true;
      }
      for (i = 0; i < n; i++) {
        var f = hedef[i] - v[i];
        if (f > .004 || f < -.004) { v[i] += f * kv; oynadi = true; } else v[i] = hedef[i];
        if (isi[i] > 0) { isi[i] *= ki; if (isi[i] < .03) { isi[i] = 0; tur[i] = 0; } else oynadi = true; }
      }
      ciz();
      if (oynadi || (fare && fare.yeni)) iste(); else once = 0;
    }
    function iste() { if (!calisiyor && gorunur && !bitti && !document.hidden) calisiyor = requestAnimationFrame(kare); }

    function yerlestir() { v.set(yeni); hedef.set(yeni); gecis = null; dalgalar = []; isi.fill(0); fircalar(); ciz(); }

    function kurVeCiz(canlan) {
      if (!kur()) return;
      Rh = null; R = renkler(); okR = renk(kutu, '--ok'); badR = renk(kutu, '--bad'); fircalar(); ciz();
      motif(function () {
        if (!canlan || az.matches) { yerlestir(); return; }
        var y = ayar.yer ? ayar.yer(W, H) : { x: W / 2, y: H / 2, s: 0 };
        gecis = { x: y.x + y.s / 2, y: y.y + y.s / 2, r: 0, hiz: Math.max(.5, W / 1100) }; iste();
      });
    }

    var p = {
      kutu: kutu,
      guncelle: function (gx, gy) {
        if (!n) { kurVeCiz(true); return; }
        okR = renk(kutu, '--ok'); badR = renk(kutu, '--bad');
        if (az.matches) { R = renkler(); motif(yerlestir); return; }
        Rh = renkler();
        motif(function () { gecis = { x: gx == null ? W * .7 : gx, y: gy == null ? H / 2 : gy, r: 0, hiz: Math.max(.9, W / 700) }; iste(); });
      },
      renkYenile: function () { if (!n) return; okR = renk(kutu, '--ok'); badR = renk(kutu, '--bad'); R = renkler(); Rh = null; fircalar(); ciz(); },
      dalga: function (gx, gy, r) {
        if (!n || az.matches) return;
        if (dalgalar.length > 3) dalgalar.shift();
        dalgalar.push({ x: gx, y: gy, r: 0, g: r ? 1 : .85, en: g * 4, hiz: .62, tur: r === 'ok' ? 1 : r === 'bad' ? 2 : 0 }); iste();
      },
      parla: function () { if (n && !az.matches && gorunur && !dalgalar.length) { dalgalar.push({ duz: true, r: W * .35, g: .75, en: g * 6, hiz: .75, tur: 0 }); iste(); } },
      doluluk: function (o) { dolu = Math.max(0, Math.min(1, o)); if (n) p.guncelle(W * .8, H); },
      boyut: function () { return { en: W, boy: H, nokta: n }; },
      calisiyor: function () { return !!calisiyor; },
      sok: sok
    };

    function konum(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function gez(e) {
      if (e.pointerType === 'touch' || !n || az.matches) return;
      var k = konum(e);
      if (!fare) fare = { x: k[0], y: k[1], x0: k[0], y0: k[1] };
      fare.x = k[0]; fare.y = k[1]; fare.yeni = true; iste();
    }
    function cik() { fare = null; }
    function bas_(e) { var k = konum(e); p.dalga(k[0], k[1]); }
    kutu.addEventListener('pointermove', gez, { passive: true });
    kutu.addEventListener('pointerleave', cik, { passive: true });
    if (ayar.tikla !== false) kutu.addEventListener('pointerdown', bas_, { passive: true });

    var ro = null, io = null, bekle = 0;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(function () {
        if (kutu.clientWidth === W && kutu.clientHeight === H) return;
        clearTimeout(bekle);
        /* ilk ölçü hemen, sonrakiler (pencere sürüklenirken) kısa bir bekleyişle */
        if (ilk) { ilk = false; kurVeCiz(ayar.canlan !== false); } else bekle = setTimeout(function () { kurVeCiz(false); }, 90);
      });
      ro.observe(kutu);
    } else kurVeCiz(false);
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (e) { gorunur = e[e.length - 1].isIntersecting; if (gorunur) iste(); });
      io.observe(kutu);
    }
    function sok() {
      bitti = true; if (ro) ro.disconnect(); if (io) io.disconnect(); clearTimeout(bekle);
      kutu.removeEventListener('pointermove', gez); kutu.removeEventListener('pointerleave', cik); kutu.removeEventListener('pointerdown', bas_);
      HEPSI = HEPSI.filter(function (o) { return o !== p; }); c.remove();
    }

    HEPSI.slice().forEach(function (o) { if (!o.kutu.isConnected) o.sok(); });
    HEPSI.push(p);
    return p;
  };
  window.Pano.hepsi = function () { return HEPSI.slice(); };

  function tazele() { HEPSI.forEach(function (p) { p.renkYenile(); }); }
  new MutationObserver(tazele).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (window.matchMedia) { var ko = matchMedia('(prefers-color-scheme: dark)'); if (ko.addEventListener) ko.addEventListener('change', tazele); }

  /* ---------- Tema değişimi: yeni renkler düğmeden daire hâlinde yayılır (animasyon tema.css'te) ---------- */
  window.temaGecis = function (dugme, uygula) {
    if (!document.startViewTransition || az.matches) { uygula(); return; }
    var r = dugme.getBoundingClientRect(), bx = r.left + r.width / 2, by = r.top + r.height / 2, k = document.documentElement.style;
    k.setProperty('--tx', bx + 'px'); k.setProperty('--ty', by + 'px');
    k.setProperty('--tr', Math.hypot(Math.max(bx, innerWidth - bx), Math.max(by, innerHeight - by)) + 'px');
    try { document.startViewTransition({ update: uygula, types: ['tema'] }).ready.catch(function () { /* yenisi başladı */ }); } catch (e) { uygula(); }
  };

  /* ---------- Patlama: doğru cevap, seri ve yüksek puan için kısa ömürlü noktalar ---------- */
  var fx = null;
  window.Pano.patlat = function (gx, gy, el, adet, guc) {
    if (az.matches) return;
    var renkler = [renk(el, '--ok'), renk(el, '--accent'), renk(el, '--rose')], dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!fx) {
      fx = { c: document.createElement('canvas'), p: [], t: 0 };
      fx.c.className = 'pano-fx'; fx.c.setAttribute('aria-hidden', 'true'); document.body.appendChild(fx.c);
      fx.c.width = innerWidth * dpr; fx.c.height = innerHeight * dpr; fx.x = fx.c.getContext('2d'); fx.x.scale(dpr, dpr);
      requestAnimationFrame(oynat);
    }
    for (var i = 0; i < adet; i++) {
      var a = Math.random() * 6.2832, h = guc * (.35 + Math.random() * .65);
      fx.p.push({ x: gx, y: gy, vx: Math.cos(a) * h, vy: Math.sin(a) * h - guc * .45, r: 2 + Math.random() * 3.2, o: 1, k: .8 + Math.random() * .7, c: 'rgb(' + renkler[i % 5 < 3 ? 0 : i % 5 - 2] + ')' });
    }
  };
  function oynat(t) {
    var dt = Math.min(40, t - (fx.t || t - 16)) / 1000; fx.t = t;
    fx.x.clearRect(0, 0, innerWidth, innerHeight);
    fx.p = fx.p.filter(function (p) {
      p.vy += 900 * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.o -= dt / p.k;
      if (p.o <= 0) return false;
      fx.x.globalAlpha = Math.min(1, p.o * 1.6); fx.x.fillStyle = p.c; fx.x.beginPath(); fx.x.arc(p.x, p.y, p.r, 0, 6.2832); fx.x.fill();
      return true;
    });
    if (fx.p.length) requestAnimationFrame(oynat); else { fx.c.remove(); fx = null; }
  }
})();
