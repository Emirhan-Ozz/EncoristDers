/* MBP208: Bash kodu renklendirme, "Bash uygulamaları" sekmesi ve cron okuyucu. motor.js'e EKLENTI ile bağlanır. */
(function () {
  'use strict';
  var U = window.UYGULAMALAR || [], TOPICS = window.TOPICS || [], TQ = window.TOPIC_QUESTIONS || {};
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function konuAdi(id) { var t = TOPICS.filter(function (x) { return x.id === id; })[0]; return t ? t.title : id; }

  /* ---------- Bash renklendirme ---------- */
  var DEG = /(\$\(\(|\$\(|\$\{?[A-Za-z_]\w*\}?|\$[0-9#@*?!$])/;
  function sar(c, s) { return '<span class="' + c + '">' + esc(s) + '</span>'; }
  function metin(s) { return s.split(DEG).map(function (p, i) { return i % 2 ? sar('v', p) : p ? sar('s', p) : ''; }).join(''); }
  function renkli(kod) {
    var re = /(#.*)|("(?:\\.|[^"\\])*")|('[^']*')|(\$\(\(|\$\(|\$\{?[A-Za-z_]\w*\}?|\$[0-9#@*?!$])|\b(if|then|elif|else|fi|for|while|until|do|done|case|esac|in)\b(?!=)|\b(echo|read|printf|sleep|exit|date|pwd|cat|sort|uniq|wc|ls|df|free|id|bash|touch|chmod|crontab|sudo|apt|dnf|zypper|systemctl|lsb_release|type)\b(?![=.])|(\b\d+\b)/g, son = 0, o = '', m;
    while ((m = re.exec(kod))) {
      o += esc(kod.slice(son, m.index)); son = re.lastIndex;
      o += m[1] ? sar('c', m[1]) : m[2] ? metin(m[2]) : m[3] ? sar('s', m[3]) : m[4] ? sar('v', m[4]) : m[5] ? sar('k', m[5]) : m[6] ? sar('f', m[6]) : sar('n', m[7]);
    }
    return (o + esc(kod.slice(son))).replace('____', '<b class="bosluk">____</b>');
  }
  /* Ekran: "> Soru: yanıt" klavyeden girilen, "$ komut" yazılan komut, "# …" not */
  function ekran(s) {
    return '<div class="out"><span class="lbl">Ekran</span>' + s.split('\n').map(function (l) {
      var m = /^> (.*?: )(.*)$/.exec(l);
      return m ? esc(m[1]) + '<b>' + esc(m[2]) + '</b>' : /^\$ /.test(l) ? '<i>$</i> <b>' + esc(l.slice(2)) + '</b>' : /^# /.test(l) ? '<i>' + esc(l) + '</i>' : esc(l);
    }).join('\n') + '</div>';
  }
  function kutu(kod, ek) { return '<div class="codeblock"><pre class="code">' + renkli(kod) + '</pre>' + (ek || '') + '</div>'; }

  /* ---------- Bash uygulamaları ---------- */
  function sayi(id) { return U.filter(function (u) { return u.konu === id; }).length; }
  function kart(u) {
    return '<section class="card gorev" id="u-' + u.no + '"><div class="gorev-bas"><span class="n">' + u.no + '</span><h2>' + esc(u.ad) + '</h2></div><div class="gorev-m"><p>' + Motor.fmt(u.gorev) + '</p></div>' +
      '<button type="button" class="btn ghost" data-u="' + u.no + '" aria-expanded="false" aria-controls="c-' + u.no + '">Çözümü göster</button>' +
      '<div class="coz" id="c-' + u.no + '" hidden><div class="coz-kod"><span class="dosya">' + esc(u.dosya) + '</span>' + kutu(u.kod) + '</div><div class="coz-yan"><div class="codeblock">' + ekran(u.ekran) + '</div><p class="puf">' + Motor.fmt(u.puf) + '</p></div></div></section>';
  }
  function ac(d, a) {
    var c = document.getElementById(d.getAttribute('aria-controls')); c.hidden = !a; d.setAttribute('aria-expanded', a); d.textContent = a ? 'Çözümü gizle' : 'Çözümü göster';
    var pre = c.querySelector('pre');
    if (a && navigator.clipboard && !c.querySelector('.kopya')) {
      var k = document.createElement('button'); k.type = 'button'; k.className = 'kopya'; k.textContent = 'Kopyala';
      k.onclick = function () { navigator.clipboard.writeText(pre.textContent).then(function () { k.textContent = 'Kopyalandı'; k.classList.add('ok'); setTimeout(function () { k.textContent = 'Kopyala'; k.classList.remove('ok'); }, 1500); }, function () { k.textContent = 'Olmadı'; }); };
      pre.parentNode.appendChild(k);
    }
  }
  function sayfa(app) {
    var konular = TOPICS.filter(function (t) { return sayi(t.id); });
    app.innerHTML = '<div class="uyg"><header class="kapak"><h1>Bash uygulamaları</h1><p class="lead">30 görev, çözümü ve ekran çıktısıyla. Önce kendin yaz, sonra çözümü aç.</p></header>' +
      '<div class="test-ust"><button type="button" class="btn" data-hepsi="1">Bütün çözümleri göster</button></div>' +
      '<nav class="bolumler" aria-label="Konular">' + konular.map(function (t) { return '<button type="button" data-git="' + t.id + '">' + esc(t.title) + '</button>'; }).join('') + '</nav>' +
      konular.map(function (t) {
        return '<div class="section-title" id="k-' + t.id + '"><h2>' + esc(t.title) + '</h2><a class="sp" href="#tekrar/' + t.id + '">Özeti aç →</a></div>' + U.filter(function (u) { return u.konu === t.id; }).map(kart).join('');
      }).join('') + '</div>';
    app.querySelector('.uyg').addEventListener('click', function (e) {
      var d = e.target.closest('[data-u]'), g = e.target.closest('[data-git]'), h = e.target.closest('[data-hepsi]');
      if (d) ac(d, d.getAttribute('aria-expanded') !== 'true');
      else if (g) Motor.git(document.getElementById('k-' + g.dataset.git));
      else if (h) { var a = h.dataset.hepsi === '1'; app.querySelectorAll('[data-u]').forEach(function (x) { ac(x, a); }); h.dataset.hepsi = a ? '' : '1'; h.textContent = a ? 'Bütün çözümleri gizle' : 'Bütün çözümleri göster'; }
    });
  }

  /* ---------- Cron okuyucu ---------- */
  var GUN = ['pazar', 'pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi'], AY = ['', 'ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık'];
  var ALAN = [['Dakika', 0, 59, 'dakika', 'da'], ['Saat', 0, 23, 'saat', 'te'], ['Ayın günü', 1, 31, 'gün', 'de'], ['Ay', 1, 12, 'ay', 'da'], ['Haftanın günü', 0, 7, 'gün', 'de']];
  var HAZIR = [['15 3 * * *', 'Her gün 03:15'], ['*/10 * * * *', '10 dakikada bir'], ['0 8 * * 1-5', 'Hafta içi 08:00'], ['30 0 1 * *', 'Ayın 1’i 00:30'], ['0 9,17 * * *', '09:00 ve 17:00']];
  function coz(s, i) { // alan → {d: değerler, yaz: okunuşu} ya da {hata}
    var A = ALAN[i], en = A[1], cok = A[2], d = {}, yaz = [];
    var ad = function (n) { return i === 4 ? GUN[n % 7] : i === 3 ? AY[n] : String(n); };
    if (!s) return { hata: 'Boş bırakma' };
    for (var p of s.split(',')) {
      var m = /^(\*|(\d+)(?:-(\d+))?)(?:\/(\d+))?$/.exec(p); if (!m) return { hata: 'Yazım hatası' };
      var a = m[1] === '*' ? en : +m[2], b = m[1] === '*' ? (i === 4 ? 6 : cok) : m[3] ? +m[3] : m[4] ? cok : a, k = +(m[4] || 1);
      if (a < en || b > cok) return { hata: en + '–' + cok + ' arası olmalı' };
      if (a > b || !k) return { hata: 'Yazım hatası' };
      for (var n = a; n <= b; n += k) d[i === 4 ? n % 7 : n] = 1;
      yaz.push(m[1] === '*' ? (k > 1 ? k + ' ' + A[3] + A[4] + ' bir' : 'her ' + A[3]) : a === b ? ad(a) : ad(a) + '–' + ad(b) + (k > 1 ? ', ' + k + ' arayla' : ''));
    }
    return { d: d, hep: s === '*', yaz: yaz.length > 1 ? yaz.slice(0, -1).join(', ') + ' ve ' + yaz[yaz.length - 1] : yaz[0] };
  }
  function siradaki(c, kac, bas) {
    var o = [], t = new Date(bas.getFullYear(), bas.getMonth(), bas.getDate());
    for (var g = 0; g < 1500 && o.length < kac; g++, t = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1)) {
      if (!c[3].d[t.getMonth() + 1]) continue;
      var x = c[2].d[t.getDate()], y = c[4].d[t.getDay()]; if (!(c[2].hep ? y : c[4].hep ? x : x || y)) continue;
      for (var s = 0; s < 24; s++) if (c[1].d[s]) for (var d = 0; d < 60; d++) if (c[0].d[d] && o.length < kac) { var z = new Date(t.getFullYear(), t.getMonth(), t.getDate(), s, d); if (z > bas) o.push(z); }
    }
    return o;
  }
  function buyuk(s) { return s.charAt(0).toLocaleUpperCase('tr') + s.slice(1); }
  function iki(n) { return (n < 10 ? '0' : '') + n; }
  function cron(el) {
    el.innerHTML = '<h3>Cron satırını oku</h3><p>Alanları değiştir ya da hazır bir örnek seç; ne zaman çalışacağını gör.</p><div class="hazir">' + HAZIR.map(function (h) { return '<button type="button" data-h="' + h[0] + '">' + h[1] + '</button>'; }).join('') + '</div><div class="alanlar">' +
      ALAN.map(function (a, i) { return '<label><span>' + a[0] + '</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="14" data-i="' + i + '" aria-describedby="cr-' + i + '"><small id="cr-' + i + '"></small></label>'; }).join('') + '</div><p class="sonuc" aria-live="polite"></p>';
    var g = [].slice.call(el.querySelectorAll('input')), son = el.querySelector('.sonuc');
    function ciz() {
      var s = g.map(function (x) { return x.value.trim(); }), c = s.map(coz), hata = false;
      c.forEach(function (x, i) { var k = document.getElementById('cr-' + i); k.textContent = x.hata || x.yaz; g[i].toggleAttribute('aria-invalid', !!x.hata); if (x.hata) hata = true; });
      el.querySelectorAll('[data-h]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.h === s.join(' ')); });
      if (hata) { son.textContent = 'Bu satır çalışmaz; işaretli alanı düzelt.'; return; }
      var l = siradaki(c, 3, new Date());
      son.innerHTML = l.length ? 'Sıradaki üç çalışma: ' + l.map(function (t) { return '<b>' + t.getDate() + ' ' + buyuk(AY[t.getMonth() + 1]) + ' ' + buyuk(GUN[t.getDay()]) + ' ' + iki(t.getHours()) + ':' + iki(t.getMinutes()) + '</b>'; }).join(', ') : 'Böyle bir tarih yok, hiç çalışmaz.';
    }
    function koy(s) { s.split(' ').forEach(function (x, i) { g[i].value = x; }); ciz(); }
    el.addEventListener('input', ciz);
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-h]'); if (b) koy(b.dataset.h); });
    koy('30 8 * * 1-5');
  }

  window.ARACLAR = { cron: cron };
  window.BASHCRON = { coz: coz, siradaki: siradaki };
  window.EKLENTI = {
    kod: renkli,
    blok: function (b) { return b.t === 'kod' ? kutu(b.kod, b.ekran ? ekran(b.ekran) : '') : ''; },
    konuLink: function (t) {
      var n = (TQ[t.id] || []).length, k = sayi(t.id);
      return (k ? '<a class="btn-link" href="#bash/' + t.id + '">Uygulama (' + k + ')</a>' : '') + (n ? '<a class="btn-link" href="#test/konu-' + t.id + '">Konu testi (' + n + ' soru) →</a>' : '');
    },
    sayfa: function (ad, yol, app, acik) {
      if (!acik || !app.querySelector('.uyg')) sayfa(app);
      var h = yol && document.getElementById((/^\d+$/.test(yol) ? 'u-' : 'k-') + yol); if (h) Motor.git(h); else window.scrollTo(0, 0);
    },
    arama: function () { return U.map(function (u) { return { k: 'Uygulama', t: u.no + '. ' + u.ad, s: Motor.duz(u.gorev + ' · ' + u.kod), h: '#bash/' + u.no }; }); }
  };
})();
