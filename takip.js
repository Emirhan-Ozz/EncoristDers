/* EncoristDers · kullanım kaydı. Bütün sayfalarda gezin.js'ten sonra, canli.js'ten önce yüklenir. Panel: /dedem, sunucu: takip/sunucu/.
   Kim: tarayıcıya verilen rastgele numara + kişinin isterse yazdığı ad. Ne: açılan sayfa, etkin süre, test, cevap, sonuç, NerdHouse tıklaması.
   Test olayları canli.js'in yolladığı "encorist" olayından gelir. Sunucuya ulaşılamazsa site aynen çalışır; kayıt sonraki açılışta gider. */
(function () {
  'use strict';
  var YEREL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var SUNUCU = YEREL ? 'http://127.0.0.1:8787' : 'https://encorist-takip.debateastranger.workers.dev';
  var KIM = 'encorist-kim', AD = 'encorist-ad', KAPALI = 'encorist-takip-kapali', KUYRUK = 'encorist-kuyruk', OTURUM = 'encorist-oturum';
  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* gizli pencere */ } }
  function no() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); }
  function kapali() { return oku(KAPALI) === '1'; }

  var kim = oku(KIM); if (!kim) { kim = no(); yaz(KIM, kim); }
  var ders = document.documentElement.getAttribute('data-ders') || 'ana', kuyruk = [], app = document.getElementById('app');
  try { kuyruk = JSON.parse(oku(KUYRUK)) || []; } catch (e) { kuyruk = []; }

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
    fetch(SUNUCU + '/olay', { method: 'POST', keepalive: true, headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ z: kim, ad: oku(AD) || '', simdi: Date.now(), olaylar: p }) }).then(function (r) {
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
    var t = e.target.closest ? e.target.closest('a, button') : null; if (!t || t.closest('.takip')) return;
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

  /* ---------- Ad kartı ve bilgi ---------- */
  var kart = null;
  function kartAc(elle) {
    if (kart) return;
    kart = document.createElement('form'); kart.className = 'takip'; kart.setAttribute('aria-label', 'Adın ve kullanım kaydı');
    kart.innerHTML = '<b>Adın ne?</b><p>Site; açtığın dersleri, sürelerini, test cevaplarını, cihaz türünü ve şehri kaydeder. Kayıtları siteyi yapanlar görür. Ad yazmak isteğe bağlı.</p>' +
      '<input name="ad" maxlength="40" autocomplete="given-name" aria-label="Adın" placeholder="Adın"><div><button type="submit" class="k">Kaydet</button><button type="button" data-is="gec"></button></div>' +
      '<button type="button" class="y" data-is="kayit"></button>';
    var g = kart.elements.ad; g.value = oku(AD) || '';
    kart.querySelector('[data-is="gec"]').textContent = elle ? 'Kapat' : 'Adsız devam et';
    kart.querySelector('[data-is="kayit"]').textContent = kapali() ? 'Kaydı aç' : 'Beni kaydetme';
    function bitir() { yaz('encorist-ad-soruldu', '1'); kart.remove(); kart = null; }
    kart.addEventListener('submit', function (e) { e.preventDefault(); yaz(AD, g.value.replace(/\s+/g, ' ').trim() || null); ekle('dugme', { yazi: 'Adını kaydetti' }); gonder(); bitir(); });
    kart.addEventListener('click', function (e) {
      var i = e.target.getAttribute('data-is');
      if (i === 'gec') { if (elle && g.value.trim() !== (oku(AD) || '') && !confirm('Kaydetmeden çıkılsın mı?')) return; bitir(); }
      if (i === 'kayit') { var k = !kapali(); yaz(KAPALI, k ? '1' : null); if (k) { kuyruk = []; sn = 0; yaz(KUYRUK, null); } else geldi(); bitir(); }
    });
    document.body.appendChild(kart); if (elle) g.focus();
  }
  /* test çözerken araya girmesin */
  function kartBak() { if (!kart && !oku(AD) && !oku('encorist-ad-soruldu') && !kapali() && !document.querySelector('#prog, .canli-alt, .sinav-alt')) kartAc(false); }

  var stil = document.createElement('style');
  stil.textContent = '.takip{position:fixed;right:16px;bottom:16px;z-index:60;width:min(330px,calc(100vw - 32px));padding:16px;border:1px solid var(--border);border-radius:16px;background:var(--surface);color:var(--text);box-shadow:var(--golge-ust);font:400 .95rem/1.45 var(--font)}' +
    '.takip b{font:700 1.15rem/1.2 var(--display)}.takip p{margin:6px 0 10px;color:var(--muted);font-size:.86rem}.takip input{width:100%;height:44px;padding:0 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg);color:var(--text);font:inherit;font-size:16px}' +
    '.takip div{display:flex;gap:8px;margin-top:10px}.takip button{min-height:42px;padding:0 14px;border:0;border-radius:10px;background:var(--surface-2);color:var(--text);font:600 .92rem var(--font);cursor:pointer}.takip .k{background:var(--accent);color:var(--on-accent)}' +
    '.takip .y,.imza .takip-ac{min-height:32px;margin-top:6px;padding:0 2px;border:0;background:none;color:var(--muted);font:400 .84rem var(--font);text-decoration:underline;text-underline-offset:3px;cursor:pointer}.imza .takip-ac{display:block;margin:8px auto 0;color:inherit}@media print{.takip,.takip-ac{display:none}}';
  document.head.appendChild(stil);
  var im = document.querySelector('.imza');
  if (im) { var a = document.createElement('button'); a.type = 'button'; a.className = 'takip-ac'; a.textContent = 'Kullanım kaydı ve adın'; a.onclick = function () { if (kart) kart.elements.ad.focus(); else kartAc(true); }; im.appendChild(a); }

  setTimeout(function () { geldi(); yer = sayfa(); sonSayfa = null; if (ders !== 'ana') sayfaBak(); gonder(); }, 300);
  setTimeout(kartBak, 3500);
})();
