/* Panel. Şifre burada yok: sunucu denetler ve 12 saatlik anahtar verir. Kullanıcıdan gelen her yazı esc() ile basılır. */
(function () {
  'use strict';
  var YEREL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var SUNUCU = YEREL ? 'http://127.0.0.1:8787' : 'https://encorist-takip.debateastranger.workers.dev';
  var ANAHTAR = 'encorist-panel', kok = document.getElementById('kok'), onay = document.getElementById('onay'), ipucu = document.getElementById('ipucu');
  var DERS = { ana: 'Ana sayfa', bnk297: 'Finansal Okuryazarlık', ger101: 'Almanca', mbp191: 'Web Tasarımı', mbp193: 'Programlama Temelleri', mbp203: 'Veri Tabanı', mbp205: 'Java', mbp207: 'Python', mbp208: 'Sunucu İşletim Sistemi', mbp221: 'Mobil', mbp251: 'Yapay Zeka', mbp281: 'İnternet Programcılığı II', misg101: 'İSG', mmat113: 'Matematik', mpaz114: 'Sosyal Psikoloji', mtoi225: 'Girişimcilik' };
  var TUR = { giris: 'Siteyi açtı', sayfa: 'Sayfa açtı', sure: 'Çalıştı', test: 'Test açtı', cevap: 'Soru cevapladı', sonuc: 'Test bitirdi', nerdhouse: 'NerdHouse’a girdi', dugme: 'Düğmeye bastı', baglanti: 'Dış bağlantı' };
  var D = { gun: 7, sekme: 'genel', kisi: null, veri: null, tur: '', ders: '', akis: [], son: false }, istek = 0;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function sure(s) { s = Math.round(s || 0); if (s < 60) return s + ' sn'; var d = Math.round(s / 60); return d < 60 ? d + ' dk' : Math.floor(d / 60) + ' sa ' + (d % 60) + ' dk'; }
  function tarih(z, saniye) { return new Date(z).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: saniye ? '2-digit' : undefined }); }
  function once(z) { var d = Math.floor((Date.now() - z) / 6e4); return d < 1 ? 'şimdi' : d < 60 ? d + ' dk önce' : d < 1440 ? Math.floor(d / 60) + ' sa önce' : tarih(z); }
  function ders(k) { return DERS[k] || k; }
  function ad(k) { return k.ad || 'Adsız ' + String(k.id || k.z).slice(0, 4); }
  function yuzde(a, b) { return b ? '%' + Math.round(100 * a / b) : '–'; }
  function kisiBag(k) { return '<button type="button" class="bag" data-kisi="' + esc(k.id || k.z) + '">' + esc(ad(k)) + '</button>'; }
  function tablo(bas, sat, bos) { return sat.length ? '<div class="tablo"><table><thead><tr>' + bas.map(function (b) { return '<th' + (b[0] === '#' ? ' class="s">' + b.slice(1) : '>' + b) + '</th>'; }).join('') + '</tr></thead><tbody>' + sat.join('') + '</tbody></table></div>' : '<p class="sus">' + (bos || 'Bu aralıkta kayıt yok.') + '</p>'; }
  function kutu(b, ic) { return '<section class="kutu"><h2>' + b + '</h2>' + ic + '</section>'; }

  function anahtar(v) { try { if (v === undefined) return localStorage.getItem(ANAHTAR); if (v) localStorage.setItem(ANAHTAR, v); else localStorage.removeItem(ANAHTAR); } catch (e) { /* gizli pencere */ } }
  function iste(yol, govde) {
    return fetch(SUNUCU + yol, { method: govde ? 'POST' : 'GET', headers: Object.assign({ authorization: 'Bearer ' + (anahtar() || '') }, govde ? { 'content-type': 'application/json' } : {}), body: govde ? JSON.stringify(govde) : undefined })
      .then(function (r) { return r.json().then(function (j) { if (r.ok) return j; if (r.status === 401 && yol !== '/giris') { anahtar(''); giris('Oturumun bitti, yeniden gir.'); } var e = new Error(j.hata); e.kod = r.status; throw e; }); });
  }

  /* ---------- Giriş ---------- */
  function giris(m) {
    kok.innerHTML = '<form class="giris"><h1>Panel</h1><label>Kullanıcı adı<input name="ad" autocomplete="username" autocapitalize="none" required></label><label>Şifre<input name="sifre" type="password" autocomplete="current-password" required></label><p class="hata" role="alert">' + esc(m || '') + '</p><button class="d ana">Gir</button></form>';
    var f = kok.firstChild, h = f.querySelector('.hata'), b = f.querySelector('button'); f.elements.ad.focus();
    f.onsubmit = function (e) {
      e.preventDefault(); b.disabled = true; h.textContent = '';
      iste('/giris', { ad: f.elements.ad.value.trim(), sifre: f.elements.sifre.value }).then(function (j) { anahtar(j.anahtar); cerceve(); }, function (e) { b.disabled = false; h.textContent = e.kod === 401 ? 'Kullanıcı adı ya da şifre yanlış.' : e.kod === 429 ? 'Çok fazla deneme. Bir dakika bekle.' : 'Sunucuya ulaşılamadı.'; });
    };
  }

  /* ---------- Çerçeve ---------- */
  var SEKME = { genel: 'Genel', bildirim: 'Bildirimler', istek: 'İstenen dersler', kisiler: 'Kişiler', dersler: 'Dersler', nerdhouse: 'NerdHouse', akis: 'Akış', sorular: 'Zor sorular', eski: '28 Aralık öncesi' };
  function cerceve() {
    var say = localStorage.getItem('encorist-takip-kapali') === '1';
    kok.innerHTML = '<div class="ust"><h1>Panel</h1><select id="gun" aria-label="Zaman aralığı">' + [[1, 'Son 24 saat'], [7, 'Son 7 gün'], [30, 'Son 30 gün'], [3650, 'Tümü']].map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === D.gun ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') +
      '</select><button class="d" data-is="yenile">Yenile</button><button class="d" data-is="csv">CSV indir</button><button class="d" data-is="say">' + (say ? 'Bu cihazı say' : 'Bu cihazı sayma') + '</button><button class="d" data-is="cik">Çıkış</button></div>' +
      '<div class="sekme" role="tablist">' + Object.keys(SEKME).map(function (s) { return '<button role="tab" data-sekme="' + s + '">' + SEKME[s] + '</button>'; }).join('') + '</div><div id="ic"><p class="sus">Yükleniyor…</p></div>';
    yukle();
  }
  function sekmeler() { kok.querySelectorAll('[data-sekme]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.sekme === D.sekme)); }); }
  function hata(e) { if (e.kod === 401) return; var i = document.getElementById('ic'); if (i) i.innerHTML = '<p class="hata">Veri alınamadı. Yenile düğmesine bas.</p>'; }
  function yukle() {
    var n = ++istek; sekmeler();
    if (D.kisi) return iste('/kisi?id=' + encodeURIComponent(D.kisi)).then(function (j) { return (j.eski.length ? sorular() : Promise.resolve()).then(function () { if (n === istek) kisi(j); }); }, hata);
    if (D.sekme === 'akis') return akis(false);
    if (D.sekme === 'bildirim' || D.sekme === 'istek') {
      var soru = D.sekme === 'bildirim';
      return iste('/bildirim?tur=' + (soru ? 'soru' : 'ders') + '&gun=' + D.gun).then(function (j) {
        if (n === istek) bildirimler(j.liste, soru);
      }, hata);
    }
    if (D.sekme === 'eski') return Promise.all([iste('/eski'), sorular()]).then(function (j) { if (n === istek) eski(j[0]); }, hata);
    return iste('/ozet?gun=' + D.gun).then(function (j) { if (n === istek) { D.veri = j; ciz(); } }, hata);
  }
  function ic(h) { document.getElementById('ic').innerHTML = h; }
  function bildirimler(liste, soru) {
    const gruplar = new Map();
    for (const x of liste) {
      const k = soru ? x.ders + ':' + x.anahtar : x.ders.toLocaleLowerCase('tr').replace(/[^\p{L}\d]/gu, '');
      if (!gruplar.has(k)) gruplar.set(k, []);
      gruplar.get(k).push(x);
    }
    /* bakılmamış bildirimi olan satır üstte, sonra en yeni */
    const yeni = g => g.some(x => !x.bakildi), son = g => Math.max(...g.map(x => x.zaman));
    const gr = [...gruplar.values()].sort((a, b) => yeni(b) - yeni(a) || son(b) - son(a));
    const satirlar = gr.map(grup => {
      const x = grup[0], v = x.veri;
      const url = '../' + encodeURIComponent(x.ders) + '/?soru=' + encodeURIComponent(x.anahtar) +
        '&bildirim=' + encodeURIComponent(x.id) + (v.yol || '');
      const bas = soru ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' +
        esc(ders(x.ders) + ' · ' + v.test + ' · Soru ' + v.no) + ' ↗</a><p>' + esc(v.soru) + '</p>' : esc(x.ders);
      const detay = grup.map(y => {
        const a = y.veri;
        const bilgi = soru ? [a.neden, a.sik && 'Seçim ' + a.sik] : [a.bolum, a.tarih];
        return '<p>' + esc([tarih(y.zaman), a.ad || (a.z ? 'Adsız ' + a.z.slice(0, 4) : 'Anonim'), ...bilgi, a.not].filter(Boolean).join(' · ')) + '</p>';
      }).join('');
      return '<tr><td>' + bas + '</td><td>' + (grup.length > 1 ?
        '<details><summary>' + grup.length + (soru ? ' bildirim' : ' istek') + '</summary>' + detay + '</details>' : detay) +
        '</td><td><label><input type="checkbox" ' + (grup.every(y => y.bakildi) ? 'checked' : '') + '> Bakıldı</label></td></tr>';
    });
    ic(kutu(SEKME[D.sekme], '<div class="bildirimler">' + tablo([soru ? 'Soru' : 'Ders', 'Ayrıntı', 'Durum'], satirlar) + '</div>'));
    kok.querySelectorAll('.bildirimler input').forEach((b, i) => {
      b.onchange = function () {
        b.disabled = true;
        iste('/bakildi', { idler: gr[i].map(x => x.id), deger: +b.checked }).then(() => { b.disabled = false; }, hata);
      };
    });
  }
  function sayi(l) { return '<div class="sayilar">' + l.map(function (x) { return '<div><b>' + esc(x[1]) + '</b><span>' + x[0] + '</span></div>'; }).join('') + '</div>'; }

  function gunGrafik(l) {
    if (!l.length) return '<p class="sus">Bu aralıkta kayıt yok.</p>';
    var m = {}, a = [], enb = 0; l.forEach(function (g) { m[g.g] = g; });
    for (var t = Date.parse(l[0].g), s = Date.parse(new Date(Date.now() + 108e5).toISOString().slice(0, 10)); t <= s; t += 864e5) { var k = new Date(t).toISOString().slice(0, 10); a.push(m[k] || { g: k, kisi: 0, sn: 0 }); }
    a.forEach(function (g) { enb = Math.max(enb, g.sn); });
    function gun(k) { return new Date(k + 'T12:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }); }
    return '<div class="gunler" role="img" aria-label="Günlük çalışma süresi, en yüksek ' + sure(enb) + '">' + a.map(function (g) { return '<i tabindex="0" style="--b:' + (enb ? 100 * g.sn / enb : 0) + '%" data-ipucu="' + gun(g.g) + ': ' + sure(g.sn) + ', ' + g.kisi + ' kişi"></i>'; }).join('') + '</div><div class="uc"><span>' + gun(a[0].g) + '</span><span>en yüksek ' + sure(enb) + '</span><span>' + gun(a[a.length - 1].g) + '</span></div>';
  }
  function isi(l) {
    var m = {}, enb = 0, G = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'], h = '<span></span>'; l.forEach(function (x) { m[x.g + '-' + x.s] = x.sn; enb = Math.max(enb, x.sn); });
    for (var s = 0; s < 24; s++) h += '<span>' + (s % 6 ? '' : ('0' + s).slice(-2)) + '</span>';
    [1, 2, 3, 4, 5, 6, 0].forEach(function (g) { h += '<span>' + G[g] + '</span>'; for (var s = 0; s < 24; s++) { var v = m[g + '-' + s] || 0; h += '<i style="--o:' + (enb && v ? (.15 + .85 * v / enb).toFixed(2) : 0) + '" data-ipucu="' + G[g] + ' ' + ('0' + s).slice(-2) + ':00 · ' + sure(v) + '"></i>'; } });
    return '<div class="isi">' + h + '</div>';
  }
  function dersTablo(l) {
    return tablo(['Ders', '#Kişi', '#Açılış', '#Süre', '#Cevap', '#Doğru', '#Biten test', '#Ort. puan', '#NerdHouse', 'Son'], l.map(function (d) {
      return '<tr><td>' + esc(ders(d.ders)) + '</td><td class="s">' + d.kisi + '</td><td class="s">' + d.giris + '</td><td class="s">' + sure(d.sn) + '</td><td class="s">' + d.cevap + '</td><td class="s">' + yuzde(d.dogru, d.cevap) + '</td><td class="s">' + d.sonuc + '</td><td class="s">' + (d.puan == null ? '–' : Math.round(d.puan)) + '</td><td class="s">' + d.nh + '</td><td class="z">' + once(d.son) + '</td></tr>';
    }));
  }
  function ciz() {
    var v = D.veri, t = v.toplam; if (!v) return;
    if (D.sekme === 'genel') ic(sayi([['şu an sitede', v.simdi.length], ['kişi', t.kisi], ['oturum', t.oturum], ['etkin çalışma', sure(t.sn)], ['cevap', t.cevap || 0], ['doğru oranı', yuzde(t.dogru, t.cevap)], ['biten test', t.sonuc || 0], ['NerdHouse girişi', t.nh || 0]]) +
      kutu('Şu an sitede', tablo(['Kişi', 'Cihaz', 'Ders', 'Sayfa'], v.simdi.map(function (k) { return '<tr><td><span class="canli"></span>' + kisiBag(k) + '</td><td>' + esc(k.cihaz) + '</td><td>' + esc(ders(k.ders)) + '</td><td>' + esc(k.sayfa) + '</td></tr>'; }), 'Şu an kimse yok.')) +
      '<div class="iki">' + kutu('Günlük çalışma süresi', gunGrafik(v.gunler)) + kutu('Hangi saatlerde çalışılıyor', isi(v.saatler)) + '</div>' + kutu('Dersler', dersTablo(v.dersler)));
    if (D.sekme === 'kisiler') ic(kutu('Kişiler', tablo(['Kişi', 'Son görülme', '#Süre', '#Cevap', '#Doğru', '#Biten test', '#NerdHouse', 'Dersler', 'Cihaz', 'Şehir'], v.kisiler.map(function (k) {
      return '<tr data-kisi="' + esc(k.id) + '"><td>' + kisiBag(k) + '</td><td class="z">' + once(k.son) + '</td><td class="s">' + sure(k.sn) + '</td><td class="s">' + k.cevap + '</td><td class="s">' + yuzde(k.dogru, k.cevap) + '</td><td class="s">' + k.sonuc + '</td><td class="s">' + k.nh + '</td><td>' + esc((k.dersler || '').split(',').filter(Boolean).map(ders).join(', ')) + '</td><td>' + esc(k.cihaz + ' · ' + k.tarayici) + '</td><td>' + esc(k.sehir) + '</td></tr>'; }))));
    if (D.sekme === 'dersler') ic(kutu('Dersler', dersTablo(v.dersler)) + kutu('En çok açılan sayfalar', tablo(['Ders', 'Sayfa', '#Açılış', '#Kişi'], v.sayfalar.map(function (s) { return '<tr><td>' + esc(ders(s.ders)) + '</td><td>' + esc(s.sayfa) + '</td><td class="s">' + s.n + '</td><td class="s">' + s.kisi + '</td></tr>'; }))));
    if (D.sekme === 'nerdhouse') ic(kutu('Hangi dersten kaç giriş', tablo(['Ders', '#Giriş', '#Kişi'], v.dersler.filter(function (d) { return d.nh; }).sort(function (a, b) { return b.nh - a.nh; }).map(function (d) { return '<tr><td>' + esc(ders(d.ders)) + '</td><td class="s">' + d.nh + '</td><td class="s">' + d.nhk + '</td></tr>'; }))) +
      kutu('Girişler (en yeni 200)', tablo(['Zaman', 'Kişi', 'Ders', 'O sırada açık sayfa', 'Tıkladığı yer', 'Cihaz'], v.nerdhouse.map(function (n) { return '<tr><td class="z">' + tarih(n.zaman) + '</td><td>' + kisiBag(n) + '</td><td>' + esc(ders(n.ders)) + '</td><td>' + esc(n.sayfa) + '</td><td>' + esc(n.nereden) + '</td><td>' + esc(n.cihaz) + '</td></tr>'; }))));
    if (D.sekme === 'sorular') ic(kutu('En çok yanlış yapılan sorular', tablo(['Ders', 'Soru', 'Test', '#Yanlış', '#Cevap', '#Kişi'], v.yanlislar.map(function (s) { return '<tr><td>' + esc(ders(s.ders)) + '</td><td>' + esc(s.soru) + '</td><td>' + esc(s.test) + '</td><td class="s">' + s.yanlis + '</td><td class="s">' + s.n + '</td><td class="s">' + s.kisi + '</td></tr>'; }))));
  }

  /* ---------- Takipten önceki sonuçlar ----------
     Bazı dersler yanlışı yalnız soru numarasıyla saklamış: yazısı dersin kendi soru dosyasından bulunur. Test adları adlar.js'te. */
  var SORU = {}, soruSozu = null;
  function sorular() {
    if (soruSozu) return soruSozu;
    function al(yol) { return new Promise(function (r) { var s = document.createElement('script'); s.src = '../' + yol; s.onload = s.onerror = function () { r(); }; document.head.appendChild(s); }); }
    function motor(d) { window.TOPIC_QUESTIONS = null; return al(d + '/questions.js').then(function () { var t = window.TOPIC_QUESTIONS || {}, m = SORU[d] = {}; Object.keys(t).forEach(function (k) { t[k].forEach(function (q) { if (q.k) m[q.k] = q.q; }); }); }); }
    return soruSozu = motor('bnk297').then(function () { return motor('mmat113'); }).then(function () { return Promise.all([al('misg101/questions.js'), al('mbp251/sorular.js'), al('dedem/adlar.js')]); }).then(function () {
      var m = SORU.misg101 = {}; (window.ISG || []).forEach(function (t) { t.qs.forEach(function (q) { m[q.id] = q.q; }); });
    });
  }
  function soruAdi(d, s) { return SORU[d] && SORU[d][s] || s; }
  function testAdi(d, k) { return (window.ADLAR && ADLAR[d] || {})[k] || (/^yazili:/.test(k) ? 'Yazılı ' + k.slice(7) : /^prova:/.test(k) ? 'Prova ' + k.slice(6) : k); }
  function ort(x) { return x.test ? Math.round(x.puan / x.test) : '–'; }
  function eski(j) {
    ic('<p class="sus">Takip başlamadan önce tarayıcılarda kalmış sonuçlar. Kişi siteye yeniden girince bir kez gelir; süre ve giriş sayısı yoktur. Diğer sekmelere karışmaz, zaman aralığı seçimi burayı etkilemez.</p>' +
      kutu('Dersler', tablo(['Ders', '#Kişi', '#Bitirilen test', '#En iyi puan ort.', '#Çözülen uygulama', '#Yanlışta kalan', '#Verilen cevap'], j.dersler.map(function (d) { return '<tr><td>' + esc(ders(d.ders)) + '</td><td class="s">' + d.kisi + '</td><td class="s">' + (d.test || 0) + '</td><td class="s">' + ort(d) + '</td><td class="s">' + (d.gorev || 0) + '</td><td class="s">' + (d.yanlis || 0) + '</td><td class="s">' + (d.cevap || 0) + '</td></tr>'; }), 'Henüz gelen eski sonuç yok.')) +
      kutu('Kişiler', tablo(['Kişi', '#Bitirilen test', '#En iyi puan ort.', '#Yanlışta kalan', 'Dersler', 'Cihaz'], j.kisiler.map(function (k) { return '<tr data-kisi="' + esc(k.id) + '"><td>' + kisiBag(k) + '</td><td class="s">' + (k.test || 0) + '</td><td class="s">' + ort(k) + '</td><td class="s">' + (k.yanlis || 0) + '</td><td>' + esc(k.dersler.split(',').map(ders).join(', ')) + '</td><td>' + esc(k.cihaz) + '</td></tr>'; }), 'Henüz kimse yok.')) +
      kutu('En çok kişide yanlış kalan sorular', tablo(['Ders', 'Soru', '#Kişi', 'Son yanlış'], j.yanlislar.map(function (y) { return '<tr><td>' + esc(ders(y.ders)) + '</td><td>' + esc(soruAdi(y.ders, y.soru)) + '</td><td class="s">' + y.kisi + '</td><td class="z">' + (y.son ? tarih(y.son) : '–') + '</td></tr>'; }), 'Kayıt yok.')));
  }
  function kisiEski(l) {
    if (!l.length) return '';
    var p = [], y = [], c = [];
    l.forEach(function (e) {
      if (e.tur === 'yanlis') e.veri.y.forEach(function (x) { y.push([e.ders, x]); });
      else if (e.tur === 'cevap') (window.SORULAR || []).forEach(function (q) { if (q.n in e.veri.p) c.push([q, e.veri.p[q.n]]); });
      else Object.keys(e.veri.p).forEach(function (k) { p.push([e.ders, k, e.veri.p[k], e.tur]); });
    });
    y.sort(function (a, b) { return b[1].t - a[1].t; });
    var h = '';
    if (p.length) h += kutu('28 Aralık öncesi · puanlar', tablo(['Ders', 'Test', '#En iyi puan'], p.map(function (x) { return '<tr><td>' + esc(ders(x[0])) + '</td><td>' + esc(testAdi(x[0], x[1])) + '</td><td class="s">' + (x[3] === 'gorev' ? 'çözdü' : esc(x[2])) + '</td></tr>'; })));
    if (y.length) h += kutu('28 Aralık öncesi · yanlışta kalan sorular', tablo(['Zaman', 'Ders', 'Soru'], y.map(function (x) { return '<tr><td class="z">' + (x[1].t ? tarih(x[1].t) : '–') + '</td><td>' + esc(ders(x[0])) + '</td><td>' + esc(soruAdi(x[0], x[1].s)) + '</td></tr>'; })));
    if (c.length) h += kutu('28 Aralık öncesi · Yapay Zeka cevapları', tablo(['#No', 'Soru', 'Cevabı'], c.map(function (x) {
      var q = x[0], v = x[1], d = q.a === v; return '<tr><td class="s">' + q.n + '</td><td>' + esc(q.q) + '</td><td>' + (!q.opts || v === 'open' ? 'Örnek cevabı açtı' : (q.a < 0 ? '' : '<b class="' + (d ? 'ok">Doğru' : 'bad">Yanlış') + '</b> · ') + esc('ABCDE'[v] + ') ' + (q.opts[v] || ''))) + '</td></tr>'; })));
    return h;
  }

  /* ---------- Olay satırları ---------- */
  function ayrinti(o) {
    var v = o.veri;
    if (o.tur === 'cevap') return '<b class="' + (v.d ? 'ok">Doğru' : 'bad">Yanlış') + '</b> · ' + esc(v.test) + ', soru ' + esc(v.no) + '<br><span class="sus">' + esc(v.soru) + '</span>';
    if (o.tur === 'sonuc') return '<b>' + esc(v.puan) + ' puan</b> · ' + esc(v.test) + (v.soru ? ' · ' + esc(v.dogru) + ' doğru, ' + esc(v.yanlis) + ' yanlış, ' + esc(v.soru) + ' soru' : '');
    if (o.tur === 'sure') return sure(v.sn);
    if (o.tur === 'test') return esc(v.test) + ' · ' + esc(v.soru) + ' soru';
    if (o.tur === 'giris') return 'Geldiği yer: ' + esc(v.nereden) + ' · ekran ' + esc(v.ekran);
    return esc(v.yazi || v.nereden || v.adres || '');
  }
  function olaySatir(o, kisili) { return '<tr><td class="z">' + tarih(o.zaman, 1) + '</td>' + (kisili ? '<td>' + kisiBag(o) + '</td>' : '') + '<td>' + esc(ders(o.ders)) + '</td><td class="z">' + esc(TUR[o.tur] || o.tur) + '</td><td>' + esc(o.sayfa) + '</td><td>' + ayrinti(o) + '</td></tr>'; }

  function akis(devam) {
    if (!devam) D.akis = [];
    var n = istek, e = D.akis[D.akis.length - 1], q = '&tur=' + D.tur + '&ders=' + D.ders;
    return iste('/akis?gun=' + D.gun + '&adet=100' + q + (devam && e ? '&once=' + e.zaman : '')).then(function (j) {
      if (n !== istek) return; D.akis = D.akis.concat(j.olaylar);
      function sec(id, l, s, bos) { return '<select id="' + id + '" aria-label="' + bos + '"><option value="">' + bos + '</option>' + Object.keys(l).map(function (k) { return '<option value="' + k + '"' + (k === s ? ' selected' : '') + '>' + l[k] + '</option>'; }).join('') + '</select> '; }
      ic('<p>' + sec('fders', DERS, D.ders, 'Bütün dersler') + sec('ftur', TUR, D.tur, 'Bütün hareketler') + '</p>' + kutu('Akış', tablo(['Zaman', 'Kişi', 'Ders', 'Hareket', 'Sayfa', 'Ayrıntı'], D.akis.map(function (o) { return olaySatir(o, 1); }))) + (j.olaylar.length === 100 ? '<button class="d" data-is="devam">Daha eski</button>' : ''));
    }, hata);
  }
  function kisi(j) {
    var k = j.kisi, sn = 0, c = 0, d = 0, nh = 0; j.dersler.forEach(function (x) { sn += x.sn || 0; c += x.cevap; d += x.dogru; nh += x.nh; });
    ic('<div class="ust"><button class="d" data-is="geri">← Geri</button><h1>' + esc(ad(k)) + '</h1><button class="d tehlike" data-is="sil" data-ad="' + esc(ad(k)) + '">Kayıtlarını sil</button></div><p class="sus">' + esc([k.cihaz, k.tarayici, k.sehir].filter(Boolean).join(' · ')) + ' · ilk giriş ' + tarih(k.ilk) + ' · son görülme ' + once(k.son) + ' · numara ' + esc(k.id) + '</p>' +
      sayi([['etkin çalışma', sure(sn)], ['cevap', c], ['doğru oranı', yuzde(d, c)], ['biten test', j.sonuclar.length], ['NerdHouse girişi', nh]]) +
      '<div class="iki">' + kutu('Dersleri', tablo(['Ders', '#Süre', '#Cevap', '#Doğru', 'İlk', 'Son'], j.dersler.map(function (x) { return '<tr><td>' + esc(ders(x.ders)) + '</td><td class="s">' + sure(x.sn) + '</td><td class="s">' + x.cevap + '</td><td class="s">' + yuzde(x.dogru, x.cevap) + '</td><td class="z">' + tarih(x.ilk) + '</td><td class="z">' + tarih(x.son) + '</td></tr>'; }))) +
      kutu('Bitirdiği testler', tablo(['Zaman', 'Ders', 'Sonuç'], j.sonuclar.map(function (o) { o.tur = 'sonuc'; return '<tr><td class="z">' + tarih(o.zaman) + '</td><td>' + esc(ders(o.ders)) + '</td><td>' + ayrinti(o) + '</td></tr>'; }), 'Henüz test bitirmemiş.')) + '</div>' +
      kutu('Bütün hareketleri (en yeni 1500)', tablo(['Zaman', 'Ders', 'Hareket', 'Sayfa', 'Ayrıntı'], j.olaylar.map(function (o) { return olaySatir(o); }))) + kisiEski(j.eski));
  }
  function csv() {
    iste('/akis?gun=' + D.gun + '&adet=2000').then(function (j) {
      /* başa ' : Excel, = + - @ ile başlayan yazıyı formül sanmasın */
      function h(x) { x = String(x == null ? '' : x); if (/^[=+\-@]/.test(x)) x = "'" + x; return '"' + x.replace(/"/g, '""') + '"'; }
      var s = ['Zaman;Kişi;Numara;Cihaz;Ders;Hareket;Sayfa;Ayrıntı'].concat(j.olaylar.map(function (o) { return [tarih(o.zaman, 1), ad(o), o.z, o.cihaz, ders(o.ders), TUR[o.tur], o.sayfa, JSON.stringify(o.veri)].map(h).join(';'); }));
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + s.join('\r\n')], { type: 'text/csv' })); a.download = 'dersdolabi-kayitlar.csv'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    }, hata);
  }
  function sor(m, evet, olur) { onay.querySelector('p').textContent = m; onay.querySelector('[value=e]').textContent = evet; onay.onclick = function (e) { if (e.target.tagName !== 'BUTTON') return; onay.close(); if (e.target.value === 'e') olur(); }; onay.showModal(); }

  kok.addEventListener('click', function (e) {
    var b = e.target.closest('[data-is], [data-sekme], [data-kisi]'); if (!b) return;
    if (b.dataset.sekme) { D.sekme = b.dataset.sekme; D.kisi = null; return yukle(); }
    if (b.dataset.kisi) { D.kisi = b.dataset.kisi; scrollTo(0, 0); return yukle(); }
    var i = b.dataset.is;
    if (i === 'yenile') yukle();
    if (i === 'geri') { D.kisi = null; yukle(); }
    if (i === 'devam') akis(true);
    if (i === 'csv') csv();
    if (i === 'cik') { anahtar(''); D.kisi = null; giris(); }
    if (i === 'say') { var k = localStorage.getItem('encorist-takip-kapali') === '1'; if (k) localStorage.removeItem('encorist-takip-kapali'); else localStorage.setItem('encorist-takip-kapali', '1'); b.textContent = k ? 'Bu cihazı sayma' : 'Bu cihazı say'; }
    if (i === 'sil') sor(b.dataset.ad + ' adlı kişinin bütün kayıtları kalıcı olarak silinsin mi?', 'Sil', function () { iste('/sil', { id: D.kisi }).then(function () { D.kisi = null; yukle(); }, hata); });
  });
  kok.addEventListener('change', function (e) {
    if (e.target.id === 'gun') { D.gun = +e.target.value; yukle(); }
    if (e.target.id === 'ftur') { D.tur = e.target.value; yukle(); }
    if (e.target.id === 'fders') { D.ders = e.target.value; yukle(); }
  });
  function goster(e) { var t = e.target.closest && e.target.closest('[data-ipucu]'); ipucu.hidden = !t; if (!t) return; ipucu.textContent = t.dataset.ipucu; var r = t.getBoundingClientRect(), w = ipucu.offsetWidth; ipucu.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + 'px'; ipucu.style.top = Math.max(6, r.top - 36) + 'px'; }
  document.addEventListener('pointerover', goster); document.addEventListener('focusin', goster);
  setInterval(function () { if (!document.hidden && anahtar() && D.sekme === 'genel' && !D.kisi && document.getElementById('ic')) yukle(); }, 60000);

  if (anahtar()) cerceve(); else giris();
})();
