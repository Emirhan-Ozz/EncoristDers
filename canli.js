/* EncoristDers · ders sitelerinin etkileşimleri. pano.js'ten sonra, sitenin kendi app.js'inden önce ya da sonra yüklenebilir.

   Test motorlarına dokunmaz: sayfadaki ortak yapıyı (.kapak, .test-card, .q, .opt, #prog, #result, .topic) izler ve üstüne ekler.
   Bu dosya hiç yüklenmese de siteler eskisi gibi çalışır.

   Neler ekler: kapaklarda nokta pano, kayan sekme işareti, test kartlarında soru noktaları, testte soru haritası (sürükleyerek gez),
   "Tek tek" modu, klavye (A–E / 1–5 cevap, ← → gez), art arda doğru serisi, sonuçta dolan motif ve sayan puan,
   tekrar sayfasında "Kendini sına" ve kod kopyalama, düğmeden yayılan tema geçişi. */
(function () {
  'use strict';
  var app = document.getElementById('app') || document.getElementById('list');
  if (!app) return;
  var az = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var liste = app.id === 'list'; /* mbp251: kendi sayfa düzeni */

  function yap(etiket, sinif, html) { var e = document.createElement(etiket); if (sinif) e.className = sinif; if (html != null) e.innerHTML = html; if (etiket === 'button') e.type = 'button'; return e; }
  function hepsi(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function kaydet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* gizli pencere */ } }

  /* takip.js'e haber: test açıldı, soru cevaplandı, sonuç çıktı */
  function haber(tur, v) { document.dispatchEvent(new CustomEvent('encorist', { detail: { tur: tur, v: v } })); }
  function bildir(i) {
    var d = T.durum[i]; if (T.bildi[i] || (d !== 'ok' && d !== 'bad')) return; T.bildi[i] = 1;
    var m = T.sorular[i].querySelector('.q-text, .qt') || T.sorular[i], kod = T.sorular[i].querySelector('.codeblock pre, pre'); /* "Ekranda ne görünür?" gibi sorular koddan ayırt edilir */
    haber('cevap', { no: i + 1, d: d === 'ok' ? 1 : 0, soru: (m.textContent + (kod && !m.contains(kod) ? ' · ' + kod.textContent : '')).replace(/\s+/g, ' ').trim().slice(0, 160) });
  }

  /* ---------- Kapaklar ---------- */
  /* ders.css ve canli.css telefon düzenine 640px pencerede geçer; motif de aynı anda küçülmeli, yoksa yazının üstüne biner */
  var telefon = matchMedia('(max-width: 640px)');
  function dar(w) { return w < 560 || telefon.matches; }
  function motifYeri(w, h, enb) { /* enb: telefonda en büyük boy; kısa kapakta alt yazı daha yukarıda başlar */
    if (dar(w)) { var k = Math.min(enb, w * .27); /* en uzun başlık sözcüğüne (Programlama) yer kalsın */ return { x: w - k - 8, y: 10, s: k }; }
    var s = Math.min(h * .86, 230, w * .3); return { x: w - s - 34, y: Math.max(10, Math.min((h - s) / 2, 40)), s: s };
  }
  function ara(w) { return dar(w) ? 5.5 : 8; }
  function motifMaske(x, y, w, h) { return dar(w) ? Math.max(.05, Math.min(1, (x / w - .45) / .3)) * Math.max(0, 1 - y / 190) : Math.max(.04, Math.min(1, (x / w - .42) / .3)) * Math.max(.1, Math.min(1, 1.5 - y / 260)); }
  function kapaklar() {
    if (!window.Pano) return;
    hepsi('.kapak, #t-format').forEach(function (k) {
      if (k.dataset.pano) return; k.dataset.pano = 1;
      var p = Pano(k, { aralik: ara, mercek: 58, yer: function (w, h) { return motifYeri(w, h, k.classList.contains('kapak') ? 108 : 130); }, maske: motifMaske });
      if (p) k.classList.add('panolu');
    });
  }

  /* ---------- Kayan işaret: etkin sekmenin / konunun arkasındaki zemin yeni yerine kayar ---------- */
  function kayan(kutu) {
    if (!kutu || kutu.dataset.kayan) return; kutu.dataset.kayan = 1;
    var im = yap('i', 'kayan'); im.setAttribute('aria-hidden', 'true'); kutu.insertBefore(im, kutu.firstChild); kutu.classList.add('kayanli');
    var ilk = true;
    function yerles() {
      var a = kutu.querySelector('a.active');
      if (!a || !a.offsetWidth) { im.style.opacity = 0; return; }
      if (ilk) im.style.transition = 'none';
      im.style.opacity = 1; im.style.width = a.offsetWidth + 'px'; im.style.height = a.offsetHeight + 'px';
      im.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
      if (ilk) { void im.offsetWidth; im.style.transition = ''; ilk = false; }
    }
    new MutationObserver(yerles).observe(kutu, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    if (window.ResizeObserver) new ResizeObserver(yerles).observe(kutu);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(yerles);
    yerles();
  }

  /* ---------- Test kartları: her nokta bir soru, dolu olanlar en iyi sonucun ---------- */
  function kartlar() {
    hepsi('a.test-card').forEach(function (a) {
      if (a.dataset.canli) return; a.dataset.canli = 1;
      var m = a.querySelector('.meta'); if (!m) return;
      var n = /(\d+)\s*soru/.exec(m.textContent), b = m.querySelector('.badge.best'), y = b && /(\d+)/.exec(b.textContent.replace(/^[^:]*:/, ''));
      n = n ? +n[1] : 0; if (!n || n > 60) return;
      var dolu = y ? Math.round(n * Math.min(100, +y[1]) / 100) : 0, d = yap('div', 'noktalar'), h = '';
      for (var i = 0; i < n; i++) h += '<i' + (i < dolu ? ' class="d"' : '') + ' style="--i:' + i + '"></i>';
      d.innerHTML = h; d.setAttribute('aria-hidden', 'true'); a.insertBefore(d, m);
    });
  }

  /* ---------- Test ekranı ---------- */
  var T = null; /* { sorular, durum, simdi, serit, seri, odak } */
  function durumu(q) {
    if (q.classList.contains('is-ok') || q.classList.contains('ok')) return 'ok';
    if (q.classList.contains('is-bad') || q.classList.contains('no')) return 'bad';
    if (q.classList.contains('nil') || (liste && q.classList.contains('done'))) return 'dolu';
    if (q.querySelector('.opt.sel, .open-model:not([hidden])')) return 'dolu';
    var alan = hepsi('input.blank, .match select', q);
    if (alan.some(function (e) { return e.tagName === 'SELECT' ? +e.value >= 0 : e.value.trim(); })) return 'dolu';
    return '';
  }
  var ADI = { ok: 'doğru', bad: 'yanlış', dolu: 'cevaplandı', '': 'boş' };

  function testKur() {
    var qs = hepsi('.q', app), prog = document.getElementById('prog');
    if (!qs.length) { T = null; document.documentElement.classList.remove('odak'); var e = document.querySelector('.canli-alt'); if (e) e.remove(); return; }
    if (T && T.sorular[0] === qs[0] && T.sorular.length === qs.length) { boya(); return; }
    T = { sorular: qs, durum: qs.map(durumu), simdi: 0, seri: 0, prog: prog, bildi: [] };
    T.durum.forEach(function (d, i) { if (d === 'ok' || d === 'bad') T.bildi[i] = 1; }); /* önceki ziyaretten kalanlar */
    if (!liste) haber('test', { soru: qs.length });

    var sar = yap('div', 'harita'), geri = yap('button', 'h-ok', '‹'), ileri = yap('button', 'h-ok', '›'), s = yap('div', 'h-serit');
    geri.setAttribute('aria-label', 'Önceki soru'); geri.title = 'Önceki soru (←)'; ileri.setAttribute('aria-label', 'Sonraki soru'); ileri.title = 'Sonraki soru (→)';
    s.setAttribute('role', 'slider'); s.tabIndex = 0; s.setAttribute('aria-label', 'Soru haritası'); s.setAttribute('aria-valuemin', 1); s.setAttribute('aria-valuemax', qs.length);
    s.innerHTML = qs.map(function () { return '<i></i>'; }).join('') + '<b class="h-balon" aria-hidden="true"></b>';
    sar.appendChild(geri); sar.appendChild(s); sar.appendChild(ileri);
    T.serit = s; T.balon = s.lastChild;
    geri.onclick = function () { git(T.simdi - 1); }; ileri.onclick = function () { git(T.simdi + 1); };

    /* haritada bas ve sürükle: altındaki soruya git */
    var tut = false;
    function yer(e) { var r = s.getBoundingClientRect(); return Math.max(0, Math.min(qs.length - 1, Math.floor((e.clientX - r.left) / r.width * qs.length))); }
    function balon(i) { T.balon.textContent = i + 1; T.balon.style.left = (i + .5) / qs.length * 100 + '%'; }
    s.addEventListener('pointerdown', function (e) { tut = true; s.classList.add('tut'); try { s.setPointerCapture(e.pointerId); } catch (_) { /* yok say */ } var i = yer(e); balon(i); git(i, true); });
    s.addEventListener('pointermove', function (e) { var i = yer(e); balon(i); if (tut && i !== T.simdi) git(i, true); });
    ['pointerup', 'pointercancel'].forEach(function (t) { s.addEventListener(t, function () { tut = false; s.classList.remove('tut'); }); });
    s.addEventListener('keydown', function (e) { if (e.key === 'Home') { e.preventDefault(); git(0); } else if (e.key === 'End') { e.preventDefault(); git(qs.length - 1); } });

    if (prog) { var es = document.querySelector('.canli-alt'); if (es) es.remove(); prog.insertBefore(sar, prog.firstChild); } else altaAl(sar);

    /* başlıkta: Liste / Tek tek */
    var bas = document.querySelector('.test-head .info, .tools');
    if (bas && !bas.querySelector('.kip')) {
      var kip = yap('div', 'kip', '<button type="button" data-kip="liste">Liste</button><button type="button" data-kip="odak">Tek tek</button>');
      kip.setAttribute('role', 'group'); kip.setAttribute('aria-label', 'Soruları göster');
      kip.addEventListener('click', function (e) { var b = e.target.closest('[data-kip]'); if (!b) return; e.stopPropagation(); kaydet('encorist-odak', b.dataset.kip === 'odak' ? '1' : ''); odakla(b.dataset.kip === 'odak', true); });
      if (liste) bas.insertBefore(kip, bas.querySelector('.sp')); else bas.appendChild(kip);
      if (!liste && matchMedia('(hover: hover)').matches) bas.appendChild(yap('span', 'tus', '<kbd>A</kbd>–<kbd>' + 'ABCDEF'[Math.max.apply(null, qs.map(function (q) { return q.querySelectorAll('.opt').length; })) - 1 || 4] + '</kbd> cevapla <kbd>←</kbd> <kbd>→</kbd> gez'));
    }
    if (gozcu) gozcu.disconnect();
    if (window.IntersectionObserver) {
      gozcu = new IntersectionObserver(function (es) {
        if (!T || document.documentElement.classList.contains('odak') || Date.now() < kilit) return;
        es.forEach(function (e) { if (e.isIntersecting) { var i = T.sorular.indexOf(e.target); if (i >= 0) simdiYap(i); } });
      }, { rootMargin: '-32% 0px -62% 0px' });
      qs.forEach(function (q) { gozcu.observe(q); });
    }
    odakla(!!oku('encorist-odak'), false);
    boya();
  }
  var gozcu = null, kilit = 0;
  app.addEventListener('soruyagit', function (e) {
    var i = T ? T.sorular.indexOf(e.target) : -1;
    if (i >= 0) git(i, true);
  });
  /* haritanın kendi alt çubuğu: ilerleme çubuğu olmayan sayfada ve sınav bittikten sonra */
  function altaAl(sar) { var alt = document.querySelector('.canli-alt') || document.body.appendChild(yap('div', 'canli-alt')); alt.innerHTML = ''; alt.appendChild(sar); }

  function boya() {
    if (!T) return;
    var c = T.serit.children;
    T.sorular.forEach(function (q, i) { var d = T.durum[i]; if (c[i].className.split(' ')[0] !== (d || 'bos')) c[i].className = (d || 'bos') + (i === T.simdi ? ' simdi' : ''); });
  }
  function simdiYap(i) {
    if (!T || !T.sorular[i]) return;
    var c = T.serit.children; if (c[T.simdi]) c[T.simdi].classList.remove('simdi');
    T.sorular[T.simdi].classList.remove('simdi'); T.simdi = i; c[i].classList.add('simdi'); T.sorular[i].classList.add('simdi');
    T.serit.setAttribute('aria-valuenow', i + 1); T.serit.setAttribute('aria-valuetext', 'Soru ' + (i + 1) + ', ' + ADI[T.durum[i]]);
  }
  function git(i, hizli) {
    if (!T) return;
    i = Math.max(0, Math.min(T.sorular.length - 1, i));
    var eski = T.simdi, odak = document.documentElement.classList.contains('odak'), q = T.sorular[i];
    simdiYap(i); kilit = Date.now() + 700;
    if (odak) {
      if (i !== eski && !az.matches && q.animate) q.animate([{ opacity: 0, transform: 'translateX(' + (i > eski ? 46 : -46) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.16,1,.3,1)' });
      var r = q.getBoundingClientRect(); if (r.top < 124 || r.top > innerHeight * .6) q.scrollIntoView({ block: 'start' });
    } else q.scrollIntoView({ block: 'start', behavior: hizli || az.matches ? 'auto' : 'smooth' });
  }
  function odakla(ac, kaydir) {
    if (!T) return;
    document.documentElement.classList.toggle('odak', ac);
    hepsi('.kip [data-kip]').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.kip === 'odak') === ac); });
    simdiYap(T.simdi); if (kaydir) git(T.simdi, true);
  }

  /* cevap verildi mi? Sitenin kendi motoru işini bitirdikten sonra bakılır */
  function cevapBak(x, y) {
    if (!T) return;
    var yeni = [];
    T.sorular.forEach(function (q, i) { var d = durumu(q); if (d !== T.durum[i]) { T.durum[i] = d; yeni.push(i); } });
    if (!yeni.length) return;
    boya();
    if (yeni.length > 1 || document.querySelector('#result .result')) return; /* sınav topluca puanlandı */
    var i = yeni[0], q = T.sorular[i], d = T.durum[i], c = T.serit.children[i];
    bildir(i);
    simdiYap(i); c.classList.remove('zip'); void c.offsetWidth; c.classList.add('zip');
    if (d === 'ok') {
      T.seri++;
      if (x == null) { var r = (q.querySelector('.opt.right') || q).getBoundingClientRect(); x = r.left + Math.min(60, r.width / 2); y = r.top + r.height / 2; }
      if (window.Pano) Pano.patlat(x, y, q, 12 + Math.min(6, T.seri) * 4, 330 + Math.min(6, T.seri) * 25);
    } else if (d === 'bad') { T.seri = 0; q.classList.remove('salla'); void q.offsetWidth; q.classList.add('salla'); }
    seriYaz(d);
    if (d === 'ok' || d === 'bad') sonrakiEkle(q, i);
  }
  function seriYaz(d) {
    var kap = T.prog || T.serit.parentNode.parentNode, s = kap.querySelector('.seri');
    if (!s) { s = yap('span', 'seri'); kap.insertBefore(s, kap.querySelector('.grow')); }
    if (d === 'dolu') return;
    s.textContent = T.seri >= 2 ? T.seri + ' üst üste' : ''; if (T.seri >= 2) { s.classList.remove('zip'); void s.offsetWidth; s.classList.add('zip'); }
  }
  function sonrakiEkle(q, i) {
    var e = q.querySelector('.exp'), n = -1;
    for (var k = 1; k < T.sorular.length; k++) { var j = (i + k) % T.sorular.length; if (!T.durum[j]) { n = j; break; } }
    if (!e || n < 0 || e.querySelector('.sonraki')) return;
    var b = yap('button', 'btn ghost sonraki', 'Sıradaki soru'); b.onclick = function (ev) { ev.stopPropagation(); git(n); }; e.appendChild(b);
  }

  /* ---------- Sonuç: puan sayar, motif puan kadar dolar ---------- */
  function sonuc() {
    var r = document.querySelector('#result .result'); if (!r || r.dataset.canli) return; r.dataset.canli = 1;
    var s = r.querySelector('.score'), t = s && s.firstChild, puan = t ? parseInt(t.nodeValue, 10) : NaN;
    document.documentElement.classList.remove('odak');
    if (window.Pano) {
      var p = Pano(r, { aralik: ara, mercek: 58, yer: function (w, h) { var k = dar(w) ? 130 : Math.min(230, h - 40); return { x: w - k - (dar(w) ? 12 : 40), y: dar(w) ? 12 : 24, s: k }; }, maske: motifMaske });
      if (p) { r.classList.add('panolu'); if (!isNaN(puan)) p.doluluk(puan / 100); }
    }
    if (T) { T.durum = T.sorular.map(durumu); if (T.prog && !T.prog.isConnected) { T.prog = null; altaAl(T.serit.parentNode); } simdiYap(0); boya(); T.sorular.forEach(function (q, i) { bildir(i); }); }
    if (!isNaN(puan)) haber('sonuc', T ? { puan: puan, soru: T.durum.length, dogru: T.durum.filter(function (d) { return d === 'ok'; }).length, yanlis: T.durum.filter(function (d) { return d === 'bad'; }).length } : { puan: puan });
    hepsi('.kip [data-kip]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.kip === 'liste'); });
    altDugme(r);
    if (isNaN(puan) || az.matches) return;
    var b = 0, tamam = false; t.nodeValue = '0 ';
    requestAnimationFrame(function say(z) { if (tamam) return; b = b || z; var u = Math.min(1, (z - b) / 1100), v = 1 - Math.pow(1 - u, 4); t.nodeValue = Math.round(puan * v) + ' '; if (u < 1 && r.isConnected) requestAnimationFrame(say); else t.nodeValue = puan + ' '; });
    setTimeout(function () { tamam = true; t.nodeValue = puan + ' '; }, 1500); /* sekme arkadaysa sayaç işlemez, puan yine doğru görünsün */
    if (puan >= 85 && window.Pano) setTimeout(function () { if (!r.isConnected) return; var k = r.getBoundingClientRect(); [.2, .5, .8].forEach(function (u, i) { setTimeout(function () { Pano.patlat(k.left + k.width * u, k.top + k.height * .5, r, 36, 620); }, i * 170); }); }, 700);
  }

  /* Sorular incelendikten sonra başa dönmeden devam: puan kutusundaki düğmelerin aynısı sayfanın en altında */
  function altDugme(r) {
    var eski = app.querySelector('.son-dugme'); if (eski) eski.remove();
    var asil = hepsi('.actions .btn', r); if (!asil.length) return;
    var k = yap('div', 'son-dugme');
    asil.forEach(function (a) {
      var b = yap(a.tagName.toLowerCase(), a.className); b.textContent = a.textContent;
      if (a.tagName === 'A') b.href = a.getAttribute('href'); else { b.type = 'button'; b.onclick = function (e) { e.stopPropagation(); a.click(); }; }
      k.appendChild(b);
    });
    app.appendChild(k);
  }

  /* ---------- Tekrar sayfası ---------- */
  function tekrar() {
    var ana = app.querySelector('.review-main'); if (!ana || ana.dataset.canli) return; ana.dataset.canli = 1;
    kayan(app.querySelector('.toc'));
    /* Kendini sına: konulardaki kalın sözcükler kapanır, dokununca açılır */
    var kalin = hepsi('.topic strong', ana).filter(function (e) { return e.textContent.trim().length > 1 && !e.closest('.label, h2, h3, th, a'); }), f = document.getElementById('t-format');
    if (f && kalin.length >= 12) {
      var kutu = yap('div', 'sina', '<button type="button" class="btn-link" aria-pressed="false">Kendini sına</button><span class="hint">Konulardaki ' + kalin.length + ' anahtar sözcüğü gizler, dokununca açar.</span>');
      f.appendChild(kutu);
      var b = kutu.firstChild, ipucu = kutu.lastChild, acik = 0;
      var yaz = function () { ipucu.textContent = ana.classList.contains('perde') ? acik + ' / ' + kalin.length + ' açıldı. Önce tahmin et, sonra dokun.' : 'Konulardaki ' + kalin.length + ' anahtar sözcüğü gizler, dokununca açar.'; };
      b.addEventListener('click', function () {
        var ac = !ana.classList.contains('perde'); ana.classList.toggle('perde', ac); acik = 0; b.setAttribute('aria-pressed', ac); b.textContent = ac ? 'Hepsini aç' : 'Kendini sına';
        kalin.forEach(function (e) { e.classList.remove('acik'); if (ac) { e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-label', 'Gizli sözcük, açmak için bas'); } else { e.removeAttribute('tabindex'); e.removeAttribute('role'); e.removeAttribute('aria-label'); } });
        yaz();
        if (ac) { var t = ana.querySelector('.topic'); if (t) t.scrollIntoView({ behavior: az.matches ? 'auto' : 'smooth', block: 'start' }); }
      });
      var ac = function (e) { var s = e.target.closest && e.target.closest('.perde .topic strong'); if (!s || s.classList.contains('acik') || kalin.indexOf(s) < 0) return false; s.classList.add('acik'); s.removeAttribute('aria-label'); acik++; yaz(); return true; };
      ana.addEventListener('click', function (e) { if (ac(e)) { e.preventDefault(); e.stopPropagation(); } });
      ana.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && ac(e)) e.preventDefault(); });
    }
    /* Kodu kopyala */
    if (navigator.clipboard) hepsi('.codeblock', ana).forEach(function (c) {
      var pre = c.querySelector('pre'); if (!pre || pre.textContent.length < 12) return;
      var k = yap('button', 'kopya', 'Kopyala'); k.onclick = function () { navigator.clipboard.writeText(pre.textContent).then(function () { k.textContent = 'Kopyalandı'; k.classList.add('ok'); setTimeout(function () { k.textContent = 'Kopyala'; k.classList.remove('ok'); }, 1500); }, function () { k.textContent = 'Olmadı'; }); };
      c.appendChild(k);
    });
  }

  /* ---------- Hepsini sayfa değiştikçe uygula ---------- */
  var sira = 0;
  function uygula() { sira = 0; kapaklar(); kartlar(); testKur(); sonuc(); tekrar(); }
  function iste() { if (!sira) { sira = 1; Promise.resolve().then(uygula); } }
  new MutationObserver(function (m) {
    /* kendi eklediklerimiz ve cevap açıklamaları yeniden kurulum istemez */
    if (m.some(function (x) { return x.target === app || x.target.id === 'result'; })) iste();
  }).observe(app, { childList: true, subtree: true });
  uygula();
  kayan(document.querySelector('.topbar .tabs'));

  /* olaylar: sitenin kendi dinleyicileri #app üstünde, buradakiler onlardan sonra çalışır */
  function sonra(e) { var x = e.detail && e.clientX ? e.clientX : null, y = e.clientY; if (T && e.target.closest && e.target.closest('.q')) cevapBak(x, y); }
  document.addEventListener('click', sonra);
  document.addEventListener('change', function () { cevapBak(); });
  document.addEventListener('input', function (e) { if (T && e.target.matches('input.blank')) cevapBak(); });
  document.addEventListener('keydown', function (e) {
    if (!T || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (e.key === 'Enter' && e.target.matches && e.target.matches('input.blank')) { cevapBak(); return; }
    if (e.target.matches && e.target.matches('input, textarea, select, [contenteditable]')) return;
    if (document.querySelector('.sk-ov.open, dialog[open]')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); git(T.simdi + (e.key === 'ArrowRight' ? 1 : -1)); return; }
    var i = 'abcdef'.indexOf(e.key.toLowerCase()); if (e.key.length !== 1) return; if (i < 0 && /[1-6]/.test(e.key)) i = +e.key - 1;
    if (i < 0) return;
    var q = T.sorular[T.simdi], o = hepsi('.opt', q)[i];
    if (o && !o.disabled && T.durum[T.simdi] !== 'ok' && T.durum[T.simdi] !== 'bad') { e.preventDefault(); o.click(); }
  });
  /* "Tek tek" modunda telefonda sağa sola kaydırarak gez */
  var dk = null;
  app.addEventListener('touchstart', function (e) { dk = document.documentElement.classList.contains('odak') && e.touches.length === 1 && !e.target.closest('pre, .tbl-wrap, .mini-tbl, figure, input, textarea, select') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  app.addEventListener('touchend', function (e) { if (!dk || !T) return; var t = e.changedTouches[0], dx = t.clientX - dk[0], dy = t.clientY - dk[1]; dk = null; if (Math.abs(dx) > 60 && Math.abs(dy) < 50) git(T.simdi + (dx < 0 ? 1 : -1)); }, { passive: true });

  /* tema düğmesi: sitenin kendi dinleyicisi aynen çalışır, yalnız geçişin içine alınır */
  var tb = document.getElementById('themeBtn'), icerde = false;
  if (tb && window.temaGecis) document.addEventListener('click', function (e) {
    if (icerde || !tb.contains(e.target)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    temaGecis(tb, function () { icerde = true; tb.click(); icerde = false; });
  }, true);
})();
