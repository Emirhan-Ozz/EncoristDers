/* MBP205 · Yazılı prova: tahtadaki 8 başlığın her birinden bir soru: 1 desen (20) + 5 tanım (8) + 2 kod yazma (20) = 20 + 40 + 40.
   #yazili · #yazili/<denemeId> · #yazili/rastgele · #yazili/konu-<slot>
   Anlatmada cevaptaki anahtar kavramlara (any), kodda anahtar kelimelere (re: düzenli ifade) bakan otomatik tahmin.
   Sorular tools/yazili.py ve tools/final_yazili.py içinde; anahtar ağırlıkları sorunun puanına ölçeklenir. Gerçek notu hoca verir. */
(function () {
  'use strict';
  var KEY = 'mbp205-yazili';
  function toplam(q) { return q.keys.reduce(function (t, k) { return t + k.w; }, 0); }
  function olcek(q, w) { return w * q.puan / toplam(q); }   // anahtar ağırlığı → soru puanı
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(k, v) { var d = load(); d[k] = v; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* yok say */ } }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function md(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }

  /* ---------- metin normalleştirme ve anahtar kavram puanlaması (Sudis motoru) ---------- */
  var MAP = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
  function tokens(s) {
    s = String(s || '').replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
    s = s.replace(/[çğıöşüâîû]/g, function (c) { return MAP[c]; });
    return s.replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function wmatch(t, p, multi) {
    if (/^\d+$/.test(p)) return t === p;
    if (p.length <= 3 && !multi) return t === p;
    if (t.indexOf(p) === 0) return true;
    if (p.length >= 6) for (var L = p.length - 1; L <= p.length + 1; L++) if (lev(t.slice(0, L), p) <= 1) return true;
    return false;
  }
  function phraseIn(toks, ph) {
    if (!ph.length) return false;
    for (var i = 0; i + ph.length <= toks.length; i++) {
      var ok = true;
      for (var j = 0; j < ph.length; j++) if (!wmatch(toks[i + j], ph[j], ph.length > 1)) { ok = false; break; }
      if (ok) return true;
    }
    return false;
  }
  function grade(q, text) {
    var toks = tokens(text), res = { score: 0, hits: [], miss: [] };
    if (q.tur === 'kod') {   // yorum satırları sayılmaz; kelimeler Java'daki gibi küçük/büyük harfe duyarlı
      var t = String(text || '').replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '');
      q.keys.forEach(function (k) {
        var bulundu = k.re.some(function (r) { return new RegExp(r).test(t); });
        (bulundu ? res.hits : res.miss).push(k);
        if (bulundu) res.score += k.w;
      });
      return res;
    }
    if (toks.length < 8) { res.miss = q.keys.slice(); res.short = true; return res; }
    q.keys.forEach(function (k) {
      var hit = k.any.some(function (ph) {
        // İşaretler sözcüklere ayırma sırasında kaybolur.
        if (ph.startsWith('re:')) return new RegExp(ph.slice(3), 'i').test(text);
        return phraseIn(toks, tokens(ph));
      });
      (hit ? res.hits : res.miss).push(k);
      if (hit) res.score += k.w;
    });
    res.score = Math.round(res.score * 2) / 2;
    return res;
  }
  function fmt(n) { return (Math.round(n * 10) / 10).toString().replace('.', ','); }

  var CSS = '' +
    '.yz-h{margin:8px 0 12px}.oz-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}.yz-q textarea.kod{font:.92rem/1.6 var(--mono);white-space:pre;overflow-x:auto;tab-size:4}' +
    '.yz-not{color:var(--muted);margin:0 0 18px;max-width:80ch}.yz-card p{margin:0 0 10px;color:var(--muted);font-size:.92rem}' +
    '.yz-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr));gap:14px;margin-bottom:22px}' +
    '.yz-card{display:flex;flex-direction:column;text-decoration:none;color:var(--text);background:var(--surface);border-radius:18px;padding:20px 22px;box-shadow:var(--shadow);transition:background .18s,transform .18s}' +
    '.yz-card:hover{background:var(--accent-soft);transform:translateY(-2px);text-decoration:none}.yz-card h3{margin:0 0 8px;font-size:1.14rem}.yz-card ol{margin:0 0 12px;padding-left:20px;color:var(--muted);font-size:.92rem}' +
    '.yz-card .m{margin-top:auto;font-size:.9rem;color:var(--muted)}.yz-card .m b{color:var(--ok)}' +
    '.yz-q{background:var(--surface);border-radius:20px;padding:22px 26px 24px;margin:0 0 18px;box-shadow:var(--shadow)}' +
    '.yz-q h3{margin:0 0 4px;font-size:1.08rem}.yz-q .tag{font-size:.9rem;font-weight:600;color:var(--accent)}' +
    '.yz-q .soru{margin:6px 0 14px;font-size:1.08rem;font-weight:600}' +
    '.yz-q textarea{width:100%;min-height:11em;resize:vertical;font:1rem/1.6 var(--font);padding:14px 16px;border-radius:13px;border:1.5px solid var(--border);background:var(--bg);color:var(--text)}' +
    '.yz-q textarea:focus{outline:none;border-color:var(--accent)}' +
    '.yz-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0 0}' +
    '.yz-bar button{font:600 .95rem/1.4 var(--font);cursor:pointer;border-radius:11px;padding:8px 16px;border:0;background:var(--surface-2);color:var(--text);transition:background .15s}' +
    '.yz-bar button:hover{background:var(--accent-soft)}.yz-bar button.pri{background:var(--accent);color:var(--on-accent)}.yz-bar button.pri:hover{background:color-mix(in oklab,var(--accent) 86%,var(--text))}.yz-bar .n{font-size:.9rem;color:var(--muted)}' +
    '.yz-score{font-weight:700;padding:5px 13px;border-radius:10px}.yz-score.hi{background:var(--ok-soft);color:var(--ok)}.yz-score.mid{background:var(--warn-soft);color:var(--warn)}.yz-score.lo{background:var(--bad-soft);color:var(--bad)}' +
    '.yz-res{margin-top:14px;display:grid;gap:5px}.yz-res div{font-size:.95rem;padding:6px 13px;border-radius:10px}.yz-res .h{background:var(--ok-soft)}.yz-res .x{background:var(--bad-soft)}' +
    '.yz-res .h::before{content:"✓ ";color:var(--ok);font-weight:700}.yz-res .x::before{content:"✗ ";color:var(--bad);font-weight:700}.yz-res small{color:var(--muted)}' +
    '.yz-model{margin-top:16px;border-top:1px solid var(--border);padding-top:14px}.yz-model h4{margin:0 0 6px;font:600 1.05rem/1.3 var(--display);color:var(--accent)}.yz-model p{margin:.4rem 0;max-width:76ch}' +
    '.yz-model ul{margin:.3rem 0;padding-left:1.2rem}.yz-model li{margin:.2rem 0}.yz-model pre{margin:10px 0 0;font:.87rem/1.6 var(--mono);background:var(--code-bg);color:var(--code-text);border-radius:14px;padding:14px 18px;overflow:auto}' +
    '.yz-model pre.out{background:var(--code-out);margin-top:6px}.yz-model small{color:var(--muted)}' +
    '.yz-sum{position:sticky;bottom:14px;z-index:4;background:var(--surface-2);border-radius:18px;padding:9px 9px 9px 20px;box-shadow:var(--golge-ust);display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '.yz-sum b{font-size:1.05rem}@media (max-width:640px){.yz-q{padding:18px 16px;border-radius:18px}}';

  function css() { if (!document.getElementById('yz-css')) { var s = document.createElement('style'); s.id = 'yz-css'; s.textContent = CSS; document.head.appendChild(s); } }
  function byId(id) { return window.YAZILI.sorular.filter(function (q) { return q.id === id; })[0]; }
  var BOLUM = { desen: 'Tasarım deseni', anlat: 'Tanım', kod: 'Kod yazma' };
  function pick() {   // rastgele sınav: her başlıktan bir soru, en az çalışılan öne; 2 başlık kod, kalanı tanım olarak gelir
    var st = load(), K = window.YAZILI.kalip;
    function al(tur, bas) {
      return window.YAZILI.sorular.filter(function (q) { return q.tur === tur && q.bas === bas; })
        .map(function (q) { return [st['n:' + q.id] || 0, Math.random(), q.id]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })[0][2];
    }
    var kod = K.kod.map(function (b) { return [Math.random(), b]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 2).map(function (x) { return x[1]; });
    return [al('desen', 'desen')].concat(K.tanim.filter(function (b) { return kod.indexOf(b) === -1; }).map(function (b) { return al('anlat', b); }), kod.map(function (b) { return al('kod', b); }));
  }
  function kart(href, title, alt, sc) {
    return '<a class="yz-card" href="' + href + '"><h3>' + esc(title) + '</h3><div class="m">' + alt + (sc != null ? ' · En iyi: <b>' + fmt(sc) + '/100</b>' : '') + '</div></a>';
  }

  function render(app, arg) {
    css();
    var Y = window.YAZILI, m = /^konu-(\d+)$/.exec(arg || '');
    if (arg === 'rastgele') return deneme(app, { id: 'rastgele', title: 'Rastgele yazılı', ids: pick() });
    if (m && Y.slots[m[1]]) return deneme(app, { id: null, title: Y.slots[m[1]] + ' · yazılı sorular', ids: Y.sorular.filter(function (q) { return q.slot === +m[1]; }).map(function (q) { return q.id; }) });
    var d = Y.denemeler.concat(Y.calisma).filter(function (x) { return x.id === arg; })[0];
    if (d) return deneme(app, d);
    var st = load(), bicim = 'Bütün konular + 1 desen';
    document.title = 'Yazılı prova · MBP205';
    app.innerHTML = '<header class="kapak"><h1>Yazılı prova</h1><p class="lead">Her deneme tahtadaki 8 başlığı kapsar: 1 desen (20 puan), 5 tanım (40 puan), 2 kod yazma (40 puan). Cevabını kâğıda yazar gibi yaz, <b>Puanla</b>\'ya bas: unuttuğun kavramları gör, sonra model cevapla karşılaştır.</p></header>' +
      '<h2 class="yz-h">Genel sınavlar</h2><div class="yz-list">' + Y.denemeler.map(function (x) { return kart('#yazili/' + x.id, x.title, bicim, st['best100:' + x.id]); }).join('') +
      kart('#yazili/rastgele', 'Rastgele yazılı', 'Az çalıştığın sorular önce gelir', st['best100:rastgele']) + '</div>' +
      '<h2 class="yz-h">Desen çalışması</h2><div class="yz-list">' + kart('#yazili/' + Y.calisma.id, Y.calisma.title, 'Beşinin de tanımı, 5 × 20 puan', st['best100:' + Y.calisma.id]) + '</div>' +
      '<h2 class="yz-h">Konuya göre çalış</h2><nav class="oz-nav">' + Object.keys(Y.slots).map(function (k) {
        var n = Y.sorular.filter(function (q) { return q.slot === +k; }).length;
        return '<a class="btn-link" href="#yazili/konu-' + k + '">' + esc(Y.slots[k]) + ' (' + n + ')</a>';
      }).join('') + '</nav>' +
      '<p class="yz-not">Soru sayısı tahmindir. Desenlerin ve Spring\'in kodu sorulmaz, yalnız tanımları sorulur. Kod sorularında puanın çoğu <code>extends</code> gibi anahtar kelimelerden gelir. Otomatik puan yalnız bunların geçip geçmediğine bakar; kodun çalışıp çalışmadığını denetlemez.</p>';
    window.scrollTo(0, 0);
  }

  function deneme(app, d) {
    var Y = window.YAZILI, st = load(), qs = d.ids.map(byId), enCok = qs.reduce(function (t, q) { return t + q.puan; }, 0);
    document.title = d.title + ' · MBP205';
    app.innerHTML = '<p><a href="#yazili">← Yazılı prova</a></p><h1>' + esc(d.title) + '</h1>' +
      qs.map(function (q, i) {
        var bas = '';
        if (d.id && (!i || qs[i - 1].tur !== q.tur)) {   // yalnız denemelerde: bölüm başlığı ve o bölümün puanı
          var b = qs.filter(function (x) { return x.tur === q.tur; });
          bas = '<div class="section-title"><h2>' + BOLUM[q.tur] + '</h2><span class="sp">' + b.length + ' soru · <span data-bolum="' + q.tur + '"></span>' + b.reduce(function (t, x) { return t + x.puan; }, 0) + ' puan</span></div>';
        }
        return bas + '<section class="yz-q" data-i="' + i + '"><span class="tag">' + (i + 1) + '. soru · ' + esc(Y.slots[q.slot]) + ' · ' + (q.tur === 'kod' && !d.id ? 'kod yazma · ' : '') + q.puan + ' puan</span>' +
          '<div class="soru">' + md(q.q) + '</div>' +
          (q.tur === 'kod' ? '<textarea class="kod" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="Java kodunu buraya yaz (main gerekmez)">' : '<textarea placeholder="' + (q.slot === 12 ? 'Cevabını buraya yaz: ne olduğu, ne iş yaptığı, nerede kullanıldığı' : 'Cevabını buraya yaz: tanım, maddeler ve kısa bir örnek') + '">') + esc(st['c:' + q.id] || '') + '</textarea>' +
          '<div class="yz-bar"><button type="button" class="pri yz-grade">Puanla</button><button type="button" class="yz-show">Model cevabı göster</button><span class="n"></span><span class="yz-score" hidden></span></div>' +
          '<div class="yz-res"></div><div class="yz-model" hidden></div></section>';
      }).join('') +
      '<div class="yz-sum"><span>Toplam: <b class="yz-tot">–</b> / ' + enCok + '</span>' +
      '<span style="flex:1"></span><button type="button" class="yz-all" style="font:600 .95rem/1.4 var(--font);cursor:pointer;border-radius:11px;padding:9px 18px;border:0;background:var(--accent);color:var(--on-accent)">Hepsini puanla</button></div>';
    var scores = {};
    function total() {
      var t = 0, n = 0; Object.keys(scores).forEach(function (k) { t += scores[k]; n++; });
      app.querySelector('.yz-tot').textContent = n ? fmt(t) : '–';
      app.querySelectorAll('[data-bolum]').forEach(function (e) {
        var p = qs.filter(function (q) { return q.tur === e.dataset.bolum && scores[q.id] != null; });
        e.textContent = p.length ? fmt(p.reduce(function (s, q) { return s + scores[q.id]; }, 0)) + ' / ' : '';
      });
      if (d.id && n === qs.length) { var b = load()['best100:' + d.id]; if (b == null || t > b) save('best100:' + d.id, t); }
    }
    app.querySelectorAll('.yz-q').forEach(function (box) {
      var q = qs[+box.dataset.i], ta = box.querySelector('textarea'), cnt = box.querySelector('.n'),
        res = box.querySelector('.yz-res'), sc = box.querySelector('.yz-score'), mod = box.querySelector('.yz-model');
      function words() { cnt.textContent = q.tur === 'kod' ? '' : tokens(ta.value).length + ' kelime'; }
      ta.addEventListener('input', function () { save('c:' + q.id, ta.value); words(); });
      words();
      if (q.tur === 'kod') ta.addEventListener('keydown', function (e) {   // Enter: bir üst satırın girintisini sürdür
        if (e.key !== 'Enter') return;
        var b = ta.value.slice(0, ta.selectionStart), g = /[ \t]*/.exec(b.slice(b.lastIndexOf('\n') + 1))[0] + (/\{\s*$/.test(b) ? '    ' : '');
        if (g) { e.preventDefault(); ta.setRangeText('\n' + g, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
      });
      function doGrade() {
        var r = grade(q, ta.value);
        var p = olcek(q, r.score); scores[q.id] = p;
        sc.hidden = false; sc.textContent = fmt(p) + ' / ' + q.puan;
        sc.className = 'yz-score ' + (p >= q.puan * .7 ? 'hi' : p >= q.puan * .4 ? 'mid' : 'lo');
        res.innerHTML = (r.short ? '<div class="x">Cevap çok kısa: en az birkaç cümle ve bir örnek yaz.</div>' : '') +
          r.hits.map(function (k) { return '<div class="h">' + md(k.k) + ' <small>(' + fmt(olcek(q, k.w)) + ')</small></div>'; }).join('') +
          r.miss.map(function (k) { return '<div class="x">' + md(k.k) + ' <small>(' + fmt(olcek(q, k.w)) + ')</small></div>'; }).join('');
        save('n:' + q.id, (load()['n:' + q.id] || 0) + 1);
        total();
      }
      box.querySelector('.yz-grade').addEventListener('click', doGrade);
      box.yzGrade = doGrade;
      box.querySelector('.yz-show').addEventListener('click', function () {
        if (!mod.hidden) { mod.hidden = true; this.textContent = 'Model cevabı göster'; return; }
        mod.hidden = false; this.textContent = 'Model cevabı gizle';
        mod.innerHTML = '<h4>Model cevap</h4>' + q.cevap.map(function (p) {
            var parts = p.split(/\s*•\s+/).filter(Boolean);
            return p.indexOf('• ') === -1 ? '<p>' + md(p) + '</p>' : (p.trim().indexOf('•') === 0 ? '' : '<p>' + md(parts.shift()) + '</p>') + '<ul>' + parts.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
          }).join('') +
          (q.kod && q.slot > 10 ? '<small>Koddaki hâli (sınavda istenmiyor, anlamak için):</small>' : '') +
          (q.kod ? '<pre class="code">' + (window.VizeHL ? window.VizeHL(q.kod) : esc(q.kod)) + '</pre>' : '') +
          (q.out ? '<small>Çıktı:</small><pre class="out">' + esc(q.out) + '</pre>' : '');
      });
    });
    app.querySelector('.yz-all').addEventListener('click', function () { app.querySelectorAll('.yz-q').forEach(function (b) { b.yzGrade(); }); });
    window.scrollTo(0, 0);
  }

  window.Yazili = { render: render, grade: grade, tokens: tokens };
})();
