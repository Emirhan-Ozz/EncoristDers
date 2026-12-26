/* BNK297 konu içi hesaplayıcılar: motor.js [data-arac] kutularını bunlarla doldurur. */
(function () {
  'use strict';
  var TL = function (n) { return Math.round(n).toLocaleString('tr-TR') + ' TL'; };
  function ayar(ad, etiket, min, max, adim, deger) {
    return '<label><span>' + etiket + '<b data-c="' + ad + '"></b></span><input type="range" data-g="' + ad + '" min="' + min + '" max="' + max + '" step="' + adim + '" value="' + deger + '"></label>';
  }
  function kur(el, html, birim, ciz) {
    el.innerHTML = html;
    function oku() {
      var d = {};
      el.querySelectorAll('[data-g]').forEach(function (g) { d[g.dataset.g] = +g.value; var y = birim[g.dataset.g](+g.value); el.querySelector('[data-c="' + g.dataset.g + '"]').textContent = y; g.setAttribute('aria-valuetext', y); });
      ciz(d);
    }
    el.addEventListener('input', oku); window.addEventListener('resize', function () { if (el.isConnected) oku(); }); oku();
  }

  window.ARACLAR = {
    butce: function (el) {
      kur(el, '<h3>Kendi 50/30/20 bütçen</h3><p>Geliri ve ihtiyaç payını değiştir; ihtiyaç artınca neyin kısıldığını gör.</p><div class="ayar">' +
        ayar('g', 'Aylık gelir', 5000, 150000, 1000, 40000) + ayar('i', 'İhtiyaçların payı', 30, 90, 1, 50) +
        '</div><div class="cubuk" aria-hidden="true"><span class="c1"></span><span class="c2"></span><span class="c3"></span></div><p class="sonuc" aria-live="polite"></p>',
        { g: TL, i: function (v) { return '%' + v; } },
        function (d) {
          var kalan = 100 - d.i, b = Math.min(20, kalan), s = kalan - b, c = el.querySelectorAll('.cubuk span');
          [d.i, s, b].forEach(function (p, k) { c[k].style.flexGrow = p; c[k].style.flexBasis = 0; c[k].hidden = !p; c[k].textContent = p >= 7 ? '%' + p : ''; });
          el.querySelector('.sonuc').innerHTML = 'İhtiyaç <b>' + TL(d.g * d.i / 100) + '</b>, istek <b>' + TL(d.g * s / 100) + '</b>, birikim <b>' + TL(d.g * b / 100) + '</b>. ' +
            (d.i <= 50 ? 'İhtiyaç %50 sınırının içinde.' : b === 20 ? 'İhtiyaç %50’yi aştı: önce istekler kısıldı, birikim korundu.' : 'İstekler sıfırlandı ve birikim de azaldı: gelir ya da sabit gider (kira gibi) gözden geçirilmeli.');
        });
    },

    faiz: function (el) {
      kur(el, '<h3>Basit faiz, bileşik faiz ve enflasyon</h3><p>10.000 TL yatırdın. Faizi enflasyonun altına indir ve satın alma gücüne bak.</p><div class="ayar">' +
        ayar('f', 'Yıllık faiz', 0, 60, 1, 30) + ayar('e', 'Yıllık enflasyon', 0, 60, 1, 20) + ayar('y', 'Süre', 1, 15, 1, 8) +
        '</div><svg viewBox="0 0 640 236" role="img" aria-label="Basit, bileşik ve reel tutarın yıllara göre grafiği"></svg><p class="sonuc" aria-live="polite"></p>',
        { f: function (v) { return '%' + v; }, e: function (v) { return '%' + v; }, y: function (v) { return v + ' yıl'; } },
        function (d) {
          var A = 10000, f = d.f / 100, e = d.e / 100, W = Math.max(290, Math.min(640, el.clientWidth - 40)), X0 = 6, X1 = W - 158, Y0 = 204, Y1 = 18;
          var S = [
            { ad: 'Bileşik', r: 'var(--accent)', w: 4, v: function (t) { return A * Math.pow(1 + f, t); } },
            { ad: 'Basit', r: 'var(--muted)', w: 3, v: function (t) { return A * (1 + f * t); } },
            { ad: 'Bugünkü parayla', r: 'var(--rose)', w: 4, v: function (t) { return A * Math.pow((1 + f) / (1 + e), t); } }
          ];
          var mx = Math.max.apply(0, S.map(function (s) { return Math.max(A, s.v(d.y)); })) * 1.02;
          var x = function (t) { return X0 + (X1 - X0) * t / d.y; }, y = function (v) { return Y0 - (Y0 - Y1) * v / mx; };
          // Etiketler üst üste binmesin
          var L = S.map(function (s) { return { s: s, y: y(s.v(d.y)) }; }).sort(function (a, b) { return a.y - b.y; });
          for (var i = 1; i < 3; i++) if (L[i].y - L[i - 1].y < 36) L[i].y = L[i - 1].y + 36;
          var tas = L[2].y + 14 - 222; if (tas > 0) { L[2].y -= tas; for (i = 1; i >= 0; i--) if (L[i + 1].y - L[i].y < 36) L[i].y = L[i + 1].y - 36; }
          el.querySelector('svg').setAttribute('viewBox', '0 0 ' + W + ' 236');
          el.querySelector('svg').innerHTML = '<path d="M' + X0 + ' ' + Y0 + 'H' + X1 + '" stroke="var(--muted)" stroke-opacity=".5" stroke-width="1.5"/>' +
            '<path d="M' + X0 + ' ' + y(A).toFixed(1) + 'H' + X1 + '" stroke="var(--muted)" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="3 6"/>' +
            '<text x="' + X0 + '" y="226" font-size="14" fill="var(--muted)">Bugün</text><text x="' + X1 + '" y="226" font-size="14" fill="var(--muted)" text-anchor="end">' + d.y + '. yıl</text>' +
            S.map(function (s) {
              var p = ''; for (var t = 0; t <= 40; t++) p += (t ? 'L' : 'M') + x(d.y * t / 40).toFixed(1) + ' ' + y(s.v(d.y * t / 40)).toFixed(1);
              return '<path d="' + p + '" fill="none" stroke="' + s.r + '" stroke-width="' + s.w + '" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + X1 + '" cy="' + y(s.v(d.y)).toFixed(1) + '" r="5" fill="' + s.r + '"/>';
            }).join('') +
            L.map(function (l) { return '<text x="' + (X1 + 14) + '" y="' + (l.y - 2).toFixed(1) + '" font-size="14" fill="var(--muted)">' + l.s.ad + '</text><text x="' + (X1 + 14) + '" y="' + (l.y + 15).toFixed(1) + '" font-size="16" font-weight="600" fill="var(--text)">' + TL(l.s.v(d.y)) + '</text>'; }).join('');
          var r = S[2].v(d.y), fark = Math.round(100 * (r / A - 1));
          el.querySelector('.sonuc').innerHTML = 'Hesapta <b>' + TL(S[0].v(d.y)) + '</b> görünür; bugünkü parayla değeri <b>' + TL(r) + '</b>. ' +
            (d.f > d.e ? 'Faiz enflasyonu geçtiği için reel kazanç yaklaşık <b>%' + fark + '</b>.' : d.f < d.e ? 'Faiz enflasyonun altında: tutar artsa da satın alma gücü <b>%' + Math.abs(fark) + '</b> azaldı.' : 'Faiz enflasyona eşit: satın alma gücü aynı kaldı.');
        });
    }
  };
})();
