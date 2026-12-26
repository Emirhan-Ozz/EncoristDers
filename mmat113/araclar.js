/* MMAT113 konu içi araçlar: parabol ve birim çember. motor.js [data-arac] kutularını bunlarla doldurur. */
(function () {
  'use strict';
  var s = function (n, k) { var v = Math.round(n * Math.pow(10, k == null ? 2 : k)) / Math.pow(10, k == null ? 2 : k); return String(v === 0 ? 0 : v).replace('.', ',').replace('-', '−'); };
  function ayar(ad, etiket, min, max, adim, deger) {
    return '<label><span>' + etiket + '<b data-c="' + ad + '"></b></span><input type="range" data-g="' + ad + '" min="' + min + '" max="' + max + '" step="' + adim + '" value="' + deger + '"></label>';
  }
  function kur(el, html, yaz, ciz) {
    el.innerHTML = html;
    function oku() {
      var d = {};
      el.querySelectorAll('[data-g]').forEach(function (g) { d[g.dataset.g] = +g.value; var y = yaz(+g.value); el.querySelector('[data-c="' + g.dataset.g + '"]').textContent = y; g.setAttribute('aria-valuetext', y); });
      ciz(d);
    }
    el.addEventListener('input', oku); oku();
  }
  var M = 'var(--muted)', A = 'var(--accent)', R = 'var(--rose)', X = 'var(--text)';
  function t(x, y, m, r, yer, b) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (b || 15) + '" fill="' + r + '" text-anchor="' + (yer || 'middle') + '">' + m + '</text>'; }

  window.ARACLAR = {
    parabol: function (el) {
      kur(el, '<h3>Parabolü katsayılarla oynat</h3><p>a kolları, b tepenin yerini, c ise y eksenini kestiği noktayı değiştirir.</p><div class="ikili"><div><div class="ayar tek">' +
        ayar('a', 'a', -3, 3, 0.5, 1) + ayar('b', 'b', -6, 6, 1, -4) + ayar('c', 'c', -6, 6, 1, 1) + '</div><p class="sonuc" aria-live="polite"></p></div><svg viewBox="0 0 340 340" role="img" aria-label="Parabol grafiği"></svg></div>',
        function (v) { return s(v); },
        function (d) {
          var u = 340 / 14, X_ = function (x) { return 170 + x * u; }, Y_ = function (y) { return 170 - y * u; }, f = function (x) { return d.a * x * x + d.b * x + d.c; }, ic = '', i, p = [], par = [];
          for (i = -6; i <= 6; i++) if (i) ic += '<path d="M' + X_(i) + ' 4V336M4 ' + Y_(i) + 'H336" stroke="' + M + '" stroke-opacity=".15"/>';
          ic += '<path d="M4 170H336M170 336V4" stroke="' + M + '" stroke-width="2"/>' + t(330, 162, 'x', M) + t(183, 16, 'y', M);
          for (i = -7; i <= 7.001; i += .05) { var y = f(i); if (Math.abs(y) <= 7.2) p.push(X_(i).toFixed(1) + ' ' + Y_(y).toFixed(1)); else if (p.length) { par.push(p); p = []; } }
          par.push(p);
          ic += par.filter(function (q) { return q.length > 1; }).map(function (q) { return '<path d="M' + q.join('L') + '" fill="none" stroke="' + A + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('');
          function nokta(x, y, r) { return Math.abs(x) <= 7 && Math.abs(y) <= 7 ? '<circle cx="' + X_(x).toFixed(1) + '" cy="' + Y_(y).toFixed(1) + '" r="6" fill="' + r + '"/>' : ''; }
          var m = '';
          if (!d.a) {
            m = 'a = 0 olunca grafik parabol değil, <b>doğrudur</b>: y = ' + s(d.b) + 'x ' + (d.c < 0 ? '− ' + s(-d.c) : '+ ' + s(d.c)) + '.';
          } else {
            var r = -d.b / (2 * d.a), k = f(r), D = d.b * d.b - 4 * d.a * d.c, q = Math.sqrt(D), k1 = (-d.b - q) / (2 * d.a), k2 = (-d.b + q) / (2 * d.a);
            if (Math.abs(r) <= 7) ic += '<path d="M' + X_(r).toFixed(1) + ' 4V336" stroke="' + R + '" stroke-width="2" stroke-dasharray="4 7"/>';
            ic += nokta(r, k, R); if (D >= 0) ic += nokta(k1, 0, X) + nokta(k2, 0, X);
            m = 'Tepe noktası <b>(' + s(r) + '; ' + s(k) + ')</b>, ' + (d.a > 0 ? 'en küçük' : 'en büyük') + ' değer <b>' + s(k) + '</b>. Δ = ' + s(D) + ': ' +
              (D > 0 ? 'kökler <b>' + s(Math.min(k1, k2)) + '</b> ve <b>' + s(Math.max(k1, k2)) + '</b>.' : D === 0 ? 'x eksenine <b>teğet</b>, tek kök <b>' + s(r) + '</b>.' : 'x eksenini <b>kesmez</b>, gerçek kök yok.');
          }
          ic += nokta(0, d.c, A);
          el.querySelector('svg').innerHTML = ic; el.querySelector('.sonuc').innerHTML = m;
        });
    },

    cember: function (el) {
      kur(el, '<h3>Birim çember</h3><p>Açıyı değiştir; yatay uzunluk kosinüs, dikey uzunluk sinüstür.</p><div class="ikili"><div><div class="ayar tek">' + ayar('d', 'Açı', 0, 360, 15, 30) +
        '</div><p class="sonuc" aria-live="polite"></p></div><svg viewBox="0 0 340 340" role="img" aria-label="Birim çember"></svg></div>',
        function (v) { return v + '°'; },
        function (d) {
          var r = d.d * Math.PI / 180, c = Math.cos(r), n = Math.sin(r), x = 170 + 120 * c, y = 170 - 120 * n, b = d.d % 360, e = b % 90 === 0;
          var ic = '<path d="M14 170H326M170 326V14" stroke="' + M + '" stroke-width="2"/><circle cx="170" cy="170" r="120" fill="none" stroke="' + M + '" stroke-width="2.5"/>' +
            t(308, 162, '1', M) + t(32, 162, '−1', M) + t(182, 44, '1', M) + t(186, 308, '−1', M);
          if (d.d) ic += d.d === 360 ? '<circle cx="170" cy="170" r="30" fill="' + A + '" fill-opacity=".25"/>' : '<path d="M170 170L200 170A30 30 0 ' + (d.d > 180 ? 1 : 0) + ' 0 ' + (170 + 30 * c).toFixed(1) + ' ' + (170 - 30 * n).toFixed(1) + 'z" fill="' + A + '" fill-opacity=".25"/>';
          ic += '<path d="M170 170H' + x.toFixed(1) + '" stroke="' + A + '" stroke-width="6" stroke-linecap="round"/><path d="M' + x.toFixed(1) + ' 170V' + y.toFixed(1) + '" stroke="' + R + '" stroke-width="6" stroke-linecap="round"/>' +
            '<path d="M170 170L' + x.toFixed(1) + ' ' + y.toFixed(1) + '" stroke="' + X + '" stroke-width="2.5"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" fill="' + X + '"/>';
          el.querySelector('svg').innerHTML = ic;
          el.querySelector('.sonuc').innerHTML = '<span style="color:var(--accent)">cos ' + d.d + '° = <b>' + s(c, 3) + '</b></span><br><span style="color:var(--rose)">sin ' + d.d + '° = <b>' + s(n, 3) + '</b></span><br>tan ' + d.d + '° = <b>' + (Math.abs(c) < 1e-9 ? 'tanımsız' : s(n / c, 3)) + '</b><br>' +
            (e ? 'Eksen üzerinde.' : ['I. bölge: hepsi pozitif.', 'II. bölge: yalnız sinüs pozitif.', 'III. bölge: yalnız tanjant ve kotanjant pozitif.', 'IV. bölge: yalnız kosinüs pozitif.'][Math.floor(b / 90)]);
        });
    }
  };
})();
