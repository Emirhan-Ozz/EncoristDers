/* EncoristDers · kullanım kaydı. Bütün sayfalarda gezin.js'ten sonra, canli.js'ten önce yüklenir. Panel: /dedem, sunucu: takip/sunucu/.
   Kayıt varsayılan KAPALIDIR: kişi "Kaydı aç" demeden hiçbir olay, süre, numara ya da eski sonuç gitmez, sıraya da girmez.
   Kim: tarayıcıya verilen rastgele numara + kişinin isterse yazdığı ad. Ne: açılan sayfa, etkin süre, test, cevap, sonuç, NerdHouse tıklaması.
   Test olayları canli.js'in yolladığı "encorist" olayından gelir. Sunucuya ulaşılamazsa site aynen çalışır; kayıt sonraki açılışta gider. */
(function () {
  'use strict';
  var YEREL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var SUNUCU = YEREL ? 'http://127.0.0.1:8787' : 'https://encorist-takip.debateastranger.workers.dev';
  var KIM = 'encorist-kim', AD = 'encorist-ad', KAPALI = 'encorist-takip-kapali', KUYRUK = 'encorist-kuyruk', OTURUM = 'encorist-oturum', ESKI = 'encorist-eski', ESKI_ONAY = 'encorist-eski-onay', SORULDU = 'encorist-ad-soruldu', BILGI = '3'; /* artırılırsa seçim yapmamış olanlara kart bir kez daha çıkar */
  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* gizli pencere */ } }
  function no() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); }
  /* '0': kişi açtı, '1': kişi kapattı, yok: seçmedi. Yalnız '0' açıktır. */
  function kapali() { return oku(KAPALI) !== '0'; }
  window.BildirimAyar = { sunucu: SUNUCU, no, oku, yaz, kapali, ders: document.documentElement.dataset.ders || 'ana' };

  function kimlik() { var k = oku(KIM); if (!k) { k = no(); yaz(KIM, k); } return k; } /* yalnız kayıt açıkken çağrılır */
  var ders = document.documentElement.getAttribute('data-ders') || 'ana', kuyruk = [], app = document.getElementById('app');
  if (kapali()) yaz(KUYRUK, null); /* açık onaydan önce birikmiş olaylar gönderilmez */
  else { kimlik(); try { kuyruk = JSON.parse(oku(KUYRUK)) || []; } catch (e) { kuyruk = []; } }

  /* 30 dakika ara verilirse yeni oturum sayılır */
  function oturum() {
    var s = (oku(OTURUM) || '').split('|'), t = Date.now(), id = s[0] && t - s[1] < 18e5 ? s[0] : no();
    yaz(OTURUM, id + '|' + t); return id;
  }

  /* ---------- Hangi sayfada ---------- */
  var BOLUM = { tekrar: 'Genel tekrar', test: 'Testler', yanlis: 'Yanlışlarım', yanlislar: 'Yanlışlarım', yazili: 'Kod yazma', ozet: 'Özet', onemli: 'Önemli', prova: 'Prova', kelime: 'Kelimeler', pratik: 'Pratik' };
  function duz(e, n) { return e ? e.textContent.replace(/\s+/g, ' ').trim().slice(0, n || 80) : ''; }
  function sayfa() {
    if (ders === 'ana') return 'Ana sayfa';
    var h = document.querySelector('.test-head h1, .gorev h1, .gorev h2'), p = location.hash.replace(/^#\/?/, '').split('/');
    if (h && app && app.contains(h) && p[1]) return duz(h);
    if (p[1] === 'yanlislar') return 'Yanlışlarım';
    if (!app) return 'Sorular'; /* mbp251: tek sayfa */
    var ad = BOLUM[p[0]] || duz(document.querySelector('.topbar .tabs a.active'), 40) || p[0] || 'Kapak';
    var k = document.querySelector('.toc a.active'); if (!k) return ad;
    k = k.cloneNode(true); var num = k.querySelector('.num'); if (num) num.remove();
    return ad + ' · ' + duz(k, 60);
  }

  /* ---------- Gönderme ---------- */
  function ekle(tur, v, nerede) {
    if (kapali()) return;
    kuyruk.push({ id: no(), o: oturum(), t: Date.now(), tur: tur, ders: ders, sayfa: nerede || sayfa(), v: v || {} });
    if (kuyruk.length > 400) kuyruk.splice(0, kuyruk.length - 400);
  }
  var yolda = false;
  function gonder(kapaniyor) {
    if (!kuyruk.length || kapali() || (yolda && !kapaniyor)) return;
    var p = kuyruk.slice(0, 100), idler = p.map(function (x) { return x.id; });
    if (kapaniyor) yaz(KUYRUK, JSON.stringify(kuyruk)); /* yanıt görülmeden kapanırsa bir daha gider; sunucu aynı numarayı iki kez yazmaz */
    yolda = true;
    fetch(SUNUCU + '/olay', { method: 'POST', keepalive: true, headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ z: kimlik(), ad: oku(AD) || '', simdi: Date.now(), olaylar: p }) }).then(function (r) {
      yolda = false;
      if (!r.ok && r.status !== 400 && r.status !== 413) return; /* geçici sorun: kuyrukta kalsın */
      kuyruk = kuyruk.filter(function (x) { return idler.indexOf(x.id) < 0; }); yaz(KUYRUK, kuyruk.length ? JSON.stringify(kuyruk) : null);
    }, function () { yolda = false; yaz(KUYRUK, JSON.stringify(kuyruk)); });
  }

  /* ---------- Etkin süre: sekme açıkken ve son 2 dakikada bir hareket varken sayılır ---------- */
  var sn = 0, son = Date.now(), yer = '', ADIM = 5;
  ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'].forEach(function (t) { window.addEventListener(t, function () { son = Date.now(); }, { passive: true, capture: true }); });
  function sureYaz() { if (sn) { ekle('sure', { sn: sn }, yer || sayfa()); sn = 0; } }
  setInterval(function () {
    var y = sayfa(); if (y !== yer) { sureYaz(); yer = y; }
    if (kapali()) { sn = 0; return; }
    if (!document.hidden && Date.now() - son < 12e4) sn += ADIM;
    if (sn >= 60) sureYaz();
  }, ADIM * 1000);
  setInterval(gonder, 15000);
  function kapat() { sureYaz(); gonder(true); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) kapat(); else son = Date.now(); });
  window.addEventListener('pagehide', kapat);

  /* ---------- Olaylar ---------- */
  function geldi() {
    var r = document.referrer, n = ''; try { n = r ? new URL(r).hostname : ''; } catch (e) { /* yok say */ }
    ekle('giris', { nereden: n === location.hostname ? 'site içi' : n || 'doğrudan', ekran: screen.width + '×' + screen.height });
  }
  var sonSayfa = '';
  function sayfaBak() { var y = sayfa(), h = location.hash; if (h !== sonSayfa) { sonSayfa = h; ekle('sayfa', { adres: h.slice(0, 80) }, y); } }
  window.addEventListener('hashchange', function () { setTimeout(function () { sayfaBak(); kartBak(); }, 500); });
  document.addEventListener('encorist', function (e) { var d = e.detail || {}; if (d.v) d.v.test = d.v.test || duz(document.querySelector('.test-head h1')) || 'Sorular'; ekle(d.tur, d.v); if (d.tur === 'sonuc') gonder(); });

  function tikla(e) {
    var t = e.target.closest ? e.target.closest('a, button') : null; if (!t || t.closest('.takip,.bildirim,.bildir,.ders-yok')) return;
    if (t.tagName === 'A' && t.host && /^https?:/.test(t.protocol)) {
      if (/\/HouseNerd(\/|$)/i.test(t.pathname)) { ekle('nerdhouse', { nereden: t.classList.contains('hn') ? 'üst şerit' : duz(t, 40) }); gonder(true); return; }
      if (t.host !== location.host) { ekle('baglanti', { adres: (t.host + t.pathname).slice(0, 120), yazi: duz(t, 40) }); gonder(true); }
      return;
    }
    if (t.tagName !== 'BUTTON' && !t.classList.contains('btn')) return;
    if (t.matches('.opt, .h-ok, #themeBtn') || t.closest('.q')) return;
    var y = duz(t, 40); if (y.length > 1) ekle('dugme', { yazi: y });
  }
  document.addEventListener('click', tikla, true);
  document.addEventListener('auxclick', function (e) { if (e.button === 1) tikla(e); }, true);

  /* ---------- Takipten önceki sonuçlar: tarayıcı başına bir kez ----------
     Bütün dersler aynı localStorage'ı paylaşır, o yüzden hangi sayfa açılırsa açılsın hepsi alınır. İlk açılışta fotoğrafı çekilir
     (sonraki çalışmalar karışmasın) ve tarayıcıda kalır; yalnız karttaki ayrı kutu işaretlenirse gider, sunucu "aldım" deyince silinip '1' yazılır. */
  var SINIR = Date.parse('2026-12-28T15:32:00+03:00'); /* takibin yayına girdiği an */
  function nesne(k) { try { var o = JSON.parse(oku(k)); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function eskiTopla() {
    var out = [];
    function koy(d, tur, v) { out.push({ id: no(), ders: d, tur: tur, v: v }); }
    function puanlar(d, tur, p) { var k = Object.keys(p); for (var i = 0; i < k.length; i += 100) { var x = {}; k.slice(i, i + 100).forEach(function (a) { x[a] = p[a]; }); koy(d, tur, { p: x }); } }
    var D = { bnk297: 'bnk297-best', ger101: 'ger101-best', mbp193: 'mbp193-best', mbp203: 'mbp203-best', mbp205: 'mbp205-best', mbp207: 'pythonvize-best', mbp221: 'mbp221-best', misg101: 'misg101-best', mmat113: 'mmat113-best', mpaz114: 'mpaz114-best', mtoi225: 'mtoi225-best' };
    Object.keys(D).forEach(function (d) {
      var b = nesne(D[d]), p = {}, g = {};
      Object.keys(b).forEach(function (k) { if (typeof b[k] === 'number') (d === 'mbp193' && /^g-/.test(k) ? g : p)[k] = b[k]; });
      if (d === 'mbp205') { var y = nesne('mbp205-yazili'); Object.keys(y).forEach(function (k) { if (/^best100:/.test(k)) p['yazili:' + k.slice(8)] = y[k]; }); }
      if (d === 'mbp207') { var r = nesne('mbp207-prova'); Object.keys(r).forEach(function (k) { if (/^res:/.test(k) && r[k] && r[k][1]) p['prova:' + k.slice(4)] = Math.round(100 * r[k][0] / r[k][1]); }); }
      puanlar(d, 'puan', p); puanlar(d, 'gorev', g);
      var w = nesne(d === 'misg101' ? 'misg101-yanlis' : D[d] + '-yanlis'), l = [];
      Object.keys(w).forEach(function (k) {
        var x = w[k], q = x && x.q, t = typeof x === 'number' ? x : x && x.t || 0; if (t >= SINIR) return;
        l.push({ s: (q && q.q ? (q.title ? q.title + ': ' : '') + q.q + (q.code ? ' · ' + q.code : '') : k).replace(/\s+/g, ' ').slice(0, 160), t: t > 1e12 ? t : 0 });
      });
      for (var i = 0; i < l.length; i += 25) koy(d, 'yanlis', { y: l.slice(i, i + 25) });
    });
    puanlar('mbp251', 'cevap', nesne('mbp251-cevaplar'));
    return out;
  }
  function eskiler() { try { var l = JSON.parse(oku(ESKI)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function eskiYaz(l) { yaz(ESKI, l.length ? JSON.stringify(l) : '1'); if (!l.length) yaz(ESKI_ONAY, null); }
  if (oku(ESKI) !== '1' && !eskiler().length) eskiYaz(eskiTopla());
  var eskiYolda = false;
  function eskiGonder() {
    if (eskiYolda || kapali() || oku(ESKI_ONAY) !== '1') return;
    var p = eskiler().slice(0, 8); if (!p.length) return;
    eskiYolda = true;
    fetch(SUNUCU + '/eski', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ z: kimlik(), ad: oku(AD) || '', eski: p }) }).then(function (r) {
      eskiYolda = false; if (!r.ok) return;
      var idler = p.map(function (x) { return x.id; });
      eskiYaz(eskiler().filter(function (x) { return idler.indexOf(x.id) < 0; })); eskiGonder();
    }, function () { eskiYolda = false; });
  }

  /* ---------- Kaydı açma ve kapatma ---------- */
  function basla() { sn = 0; son = Date.now(); geldi(); yer = sayfa(); sonSayfa = null; if (ders !== 'ana') sayfaBak(); gonder(); eskiGonder(); }
  function temizle() { kuyruk = []; sn = 0; yaz(KUYRUK, null); yaz(ESKI_ONAY, null); window.dispatchEvent(new Event('kayitkapali')); }
  function kayitAc(eskiDe) { kimlik(); yaz(ESKI_ONAY, eskiDe ? '1' : null); yaz(KAPALI, '0'); if (!kapali()) basla(); }
  function kayitKapat() { yaz(KAPALI, '1'); temizle(); }
  /* başka sekmede açılıp kapatılırsa bu sekme de uyar */
  window.addEventListener('storage', function (e) {
    if (e.key !== KAPALI && e.key !== null) return;
    if (kart) { kart.remove(); kart = null; }
    if (kapali()) temizle(); else if (e.oldValue !== '0') basla();
  });

  /* ---------- Onay ve ad kartı ---------- */
  var kart = null;
  function kartAc(elle) {
    if (kart) return;
    var acik = !kapali(), eskiVar = !acik && eskiler().length > 0;
    kart = document.createElement('form'); kart.className = 'takip'; kart.setAttribute('aria-label', 'Kullanım kaydı ve adın');
    kart.innerHTML = (acik ? '<b>Kullanım kaydı açık</b><p>Açtığın dersler, sürelerin, test cevapların, cihaz türün ve şehrin kaydediliyor. Kayıtları siteyi yapanlar görür.</p>'
      : '<b>Kullanım kaydını açar mısın?</b><p>Şu an kapalı. Açarsan açtığın dersler, sürelerin, test cevapların, cihaz türün ve şehrin kaydedilir; siteyi yapanlar görür. Açmasan da site aynen çalışır. İstediğin an sayfanın altından değiştirebilirsin.</p>') +
      '<input name="ad" maxlength="40" autocomplete="given-name" aria-label="Adın (isteğe bağlı)" placeholder="Adın (isteğe bağlı)">' +
      (eskiVar ? '<label><input type="checkbox" name="eski"> Bu tarayıcıda kalan eski test sonuçlarımı da gönder</label>' : '') +
      (acik ? '<div><button type="submit" class="k">Kaydet</button><button type="button" data-is="gec">Vazgeç</button></div><button type="button" class="y" data-is="kapat">Kaydı kapat</button>'
        : '<div><button type="button" data-is="ac">Kaydı aç</button><button type="button" data-is="gec">Kapalı kalsın</button></div>');
    var g = kart.elements.ad, kutu = kart.elements.eski; g.value = oku(AD) || '';
    function adYaz() { yaz(AD, g.value.replace(/\s+/g, ' ').trim() || null); }
    function bitir() { kart.remove(); kart = null; }
    /* kayıt kapalıyken ad kutusunda Enter kaydı açmaz; yalnız düğme açar */
    kart.addEventListener('submit', function (e) { e.preventDefault(); if (!acik) return; adYaz(); ekle('dugme', { yazi: 'Adını kaydetti' }); gonder(); bitir(); });
    kart.addEventListener('click', function (e) {
      var i = e.target.getAttribute('data-is');
      if (i === 'gec') {
        if (elle && (g.value.trim() !== (oku(AD) || '') || (kutu && kutu.checked)) && !confirm('Kaydetmeden çıkılsın mı?')) return;
        if (!acik) kayitKapat();
        bitir();
      }
      if (i === 'ac') { var e2 = !!kutu && kutu.checked; adYaz(); bitir(); kayitAc(e2); }
      if (i === 'kapat') { kayitKapat(); bitir(); }
    });
    document.body.appendChild(kart); if (elle) g.focus();
  }
  /* Seçim yapmamış olana bir kez sorulur (görmezden gelirse de kayıt kapalı kalır); test çözerken araya girmesin */
  function kartBak() {
    eskiGonder();
    if (kart || oku(KAPALI) !== null || oku(SORULDU) === BILGI || document.querySelector('#prog, .canli-alt, .sinav-alt')) return;
    yaz(SORULDU, BILGI); kartAc(false);
  }

  var stil = document.createElement('style');
  stil.textContent = '.takip{position:fixed;right:16px;bottom:16px;z-index:60;width:min(330px,calc(100vw - 32px));padding:16px;border:1px solid var(--border);border-radius:16px;background:var(--surface);color:var(--text);box-shadow:var(--golge-ust);font:400 .95rem/1.45 var(--font)}' +
    '.takip b{font:700 1.15rem/1.2 var(--display)}.takip p{margin:6px 0 10px;color:var(--muted);font-size:.86rem}.takip label{display:flex;gap:9px;align-items:flex-start;margin-top:10px;font-size:.88rem;cursor:pointer}.takip [type=checkbox]{flex:none;width:20px;height:20px;margin:0;accent-color:var(--accent)}.takip [name=ad]{width:100%;height:44px;padding:0 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg);color:var(--text);font:inherit;font-size:16px}' +
    '.takip div{display:flex;gap:8px;margin-top:10px}.takip button{min-height:42px;padding:0 14px;border:0;border-radius:10px;background:var(--surface-2);color:var(--text);font:600 .92rem var(--font);cursor:pointer}.takip .k{background:var(--accent);color:var(--on-accent)}' +
    '.takip .y,.imza .takip-ac{min-height:32px;margin-top:6px;padding:0 2px;border:0;background:none;color:var(--muted);font:400 .84rem var(--font);text-decoration:underline;text-underline-offset:3px;cursor:pointer}.imza .takip-ac{display:block;margin:8px auto 0;color:inherit}@media print{.takip,.takip-ac{display:none}}';
  document.head.appendChild(stil);
  var im = document.querySelector('.imza');
  if (im) { var a = document.createElement('button'); a.type = 'button'; a.className = 'takip-ac'; a.textContent = 'Kullanım kaydı ve adın'; a.onclick = function () { if (kart) kart.elements.ad.focus(); else kartAc(true); }; im.appendChild(a); }

  setTimeout(function () { if (!kapali()) basla(); }, 300);
  setTimeout(kartBak, 3500);
})();
