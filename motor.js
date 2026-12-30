/* Ortak ders motoru: Genel Tekrar + Test. Kullananlar: bnk297/, mmat113/, mbp193/, mbp208/, mbp281/, mbp191/.
   Veriyi window.COURSE, TOPICS, TRAPS, TOPIC_RULES, EXAMS ve TOPIC_QUESTIONS'tan okur.
   Soru: { k, topic, durum?, tablo?, svg?, q, onc?, kod?, opts, a, exp, why? }  (kod içindeki ____ cevaptan sonra dolar)
   COURSE.sekmeler = { olasi: { test: 'id' }, bash: { sayfa: 'ad' } } #tekrar ve #test dışında sekme açar (örnek: mbp208/).
   Sınıf adları canli.js ile ortaktır (.kapak, #t-format, .q, .opt, #prog, #result .score, .topic). */
(function () {
  'use strict';

  var C = window.COURSE || {};
  var TOPICS = window.TOPICS || [];
  var EXAMS = window.EXAMS || [];
  var TQ = window.TOPIC_QUESTIONS || {};
  var RULES = window.TOPIC_RULES || {};
  var app = document.getElementById('app');
  var LETTERS = 'ABCDE';

  /* ---------- Metin ve matematik ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var SIM = { prime: '′', le: '≤', ge: '≥', ne: '≠', cdot: '·', times: '×', div: '÷', pm: '±', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', nsubseteq: '⊄',
    cup: '∪', cap: '∩', emptyset: '∅', setminus: '∖', pi: 'π', infty: '∞', to: '→', Rightarrow: '⇒', Leftrightarrow: '⇔', alpha: 'α', beta: 'β', theta: 'θ', Delta: 'Δ',
    sigma: 'σ', circ: '∘', deg: '°', approx: '≈', ldots: '…', sum: '∑', land: '∧', lor: '∨', forall: '∀', exists: '∃', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ' };
  var FN = ['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'log', 'ln', 'max', 'min'];
  var IKILI = '=<>≤≥≠·×÷±∈∉⊂⊆⊄∪∩→⇒⇔≈∖+−∧∨';

  // Küçük TeX alt kümesi: \frac \sqrt[n] \text \bar ^ _ ve SIM'deki işaretler. html=false düz yazı verir (arama, ekran okuyucu).
  function tex(src, html) {
    var i = 0;
    function grup() {
      if (src[i] === '{') { i++; var r = oku('}'); i++; return r; }
      if (src[i] === '\\') return komut();
      return tek(src[i++]);
    }
    function ham() { var a = ++i, d = 1; while (i < src.length && d) { if (src[i] === '{') d++; if (src[i] === '}') d--; i++; } return src.slice(a, i - 1); }
    function tek(c) {
      if (c === '-') c = '−';
      if (c === ' ') return '';
      if (!html) return IKILI.indexOf(c) >= 0 && c !== '·' ? ' ' + c + ' ' : c;
      if (/[a-zA-Z]/.test(c)) return c === 'f' ? '<i class="f">f</i>' : '<i>' + c + '</i>';
      if (IKILI.indexOf(c) >= 0) return '<span class="op">' + esc(c) + '</span>';
      return esc(c);
    }
    function komut() {
      i++;
      if (src[i] === '{' || src[i] === '}') return esc(src[i++]);
      if (src[i] === ',' || src[i] === ' ') { i++; return html ? '<span class="ince"></span>' : ' '; }
      var m = /^[a-zA-Z]+/.exec(src.slice(i)); if (!m) return esc(src[i++]);
      var ad = m[0]; i += ad.length; if (src[i] === ' ') i++;
      if (ad === 'frac') { var a = grup(), b = grup(); return html ? '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>' : kes(a) + '/' + kes(b); }
      if (ad === 'sqrt') {
        var n = ''; if (src[i] === '[') { var s = src.indexOf(']', i); n = src.slice(i + 1, s); i = s + 1; }
        var ic = grup();
        return html ? '<span class="kok">' + (n ? '<sup class="der">' + esc(n) + '</sup>' : '') + '<span class="kok-ic"><svg viewBox="0 0 12 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12.5 2.6 11 6 19 11 .8H12"/></svg>' + ic + '</span></span>'
          : (n ? ust(n) : '') + '√' + kes(ic);
      }
      if (ad === 'text') { var t = ham(); return html ? '<span class="yz">' + esc(t) + '</span>' : t; }
      if (ad === 'bar') { var x = grup(); return html ? '<span class="ust-c">' + x + '</span>' : x + '̄'; }
      if (FN.indexOf(ad) >= 0) return html ? '<span class="fn">' + ad + '</span>' : ad + ' ';
      return SIM[ad] ? tek(SIM[ad]) : esc(ad);
    }
    function kes(s) { return /^−?[\w√,.πα-ω°²³]*$/.test(s) ? s : '(' + s.trim() + ')'; }
    function ust(s) {
      var U = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '−': '⁻', n: 'ⁿ', '+': '⁺', x: 'ˣ' }, t = s.replace(/ /g, '');
      return t.split('').every(function (c) { return U[c]; }) ? t.split('').map(function (c) { return U[c]; }).join('') : '^' + kes(s);
    }
    // İşaret eksisi mi (başta, parantez ya da işlemden sonra), çıkarma mı?
    function tekli(once) {
      once = once.replace(/\s+$/, '');
      if (/\|$/.test(once)) return (once.match(/\|/g).length % 2) === 1;
      return !once || /([(\[{=<>,+\-^]|\\(le|ge|ne|cdot|times|div|pm|in|to))$/.test(once);
    }
    function oku(son) {
      var o = '';
      while (i < src.length && src[i] !== son) {
        var c = src[i];
        if (c === '^') { i++; var u = grup(); o += html ? '<sup>' + u + '</sup>' : ust(u); }
        else if (c === '_') { i++; var a = grup(); o += html ? '<sub>' + a + '</sub>' : a; }
        else if (c === '\\') o += komut();
        else if (c === '-' && tekli(src.slice(0, i))) { i++; o += '−'; }
        else if (c === '{') o += grup();
        else if (c === ',' && src[i + 1] === ' ') { i += 2; o += html ? ',<span class="ince"></span>' : ', '; } // boşluklu virgül ayırır, boşluksuz virgül ondalıktır
        else { i++; o += tek(c); }
      }
      return o;
    }
    return html ? oku() : oku().replace(/ +/g, ' ').trim();
  }
  function duz(s) { return String(s == null ? '' : s).replace(/`[^`]+`|\$([^$]+)\$/g, function (m, t) { return t == null ? m : tex(t, false); }).replace(/\*\*(.+?)\*\*/g, '$1'); }
  // Satır içi biçim: $matematik$, `kod`, **kalın**
  function fmt(s) {
    return String(s).split(/(\$[^$]+\$|`[^`]+`)/).map(function (seg) {
      if (/^\$.+\$$/.test(seg)) { var t = seg.slice(1, -1); return '<span class="mt" role="math" aria-label="' + esc(tex(t, false)) + '">' + tex(t, true) + '</span>'; }
      if (/^`.+`$/.test(seg)) return '<code>' + esc(seg.slice(1, -1)) + '</code>';
      return seg ? esc(seg) : '';
    }).join('').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }


  /* ---------- Yardımcılar ---------- */
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kopya(q) { return Object.assign({}, q); }
  function konu(id) { return TOPICS.filter(function (t) { return t.id === id; })[0]; }
  function konuAdi(id) { var t = konu(id); return t ? t.title : ''; }
  function oku(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function yaz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* yok say */ } }

  // Dersin kendi sayfası (mbp193, mbp208): EKLENTI = {blok(b), kod(k), konuLink(konu), test(yol, app), sayfa(ad, yol, app, acik), birak(), arama()}
  var EK = window.EKLENTI || {};
  var BEST = C.storeKey, SEEN = BEST + '-seen', WRONG = BEST + '-yanlis';
  function saveBest(id, p) { var b = oku(BEST); if (!(id in b) || p > b[id]) { b[id] = p; yaz(BEST, b); } }
  function logWrong(q, r) {
    if (r.empty) return;
    var w = oku(WRONG);
    if (r.ok) { if (!(q.k in w)) return; delete w[q.k]; } else w[q.k] = Date.now();
    yaz(WRONG, w);
  }
  window.Motor = { esc: esc, fmt: fmt, duz: duz, oku: oku, yaz: yaz, best: saveBest, git: git };
  var HEPSI = [], ID = {};
  TOPICS.forEach(function (t) { (TQ[t.id] || []).forEach(function (q) { q.topic = t.id; HEPSI.push(q); ID[q.k] = q; }); });
  function taze(l) { var s = oku(SEEN); return shuffle(l.slice()).sort(function (a, b) { return (s[a.k] || 0) - (s[b.k] || 0); }); }
  function gorduk(qs) { var s = oku(SEEN); qs.forEach(function (q) { s[q.k] = (s[q.k] || 0) + 1; }); yaz(SEEN, s); }

  // n soru: konulara sırayla yayılır, az görülen önce gelir, sonuç karışık sıradadır
  function yayarakSec(n, ids) {
    var say = {}, kuyruk = {}, out = [];
    ids.forEach(function (t) { kuyruk[t] = taze(TQ[t]); say[t] = 0; });
    while (out.length < n) {
      var acik = shuffle(ids.filter(function (t) { return kuyruk[t].length; })); if (!acik.length) break;
      acik.sort(function (a, b) { return say[a] / TQ[a].length - say[b] / TQ[b].length; });
      say[acik[0]]++; out.push(kuyruk[acik[0]].shift());
    }
    return shuffle(out);
  }

  /* ---------- Test tanımları ---------- */
  var TESTS = [];
  EXAMS.forEach(function (e) {
    TESTS.push({ id: e.id, group: e.group || 'deneme', title: e.title, desc: e.desc, mode: e.mode || 'exam', featured: e.featured, count: e.ids.length,
      sekme: e.sekme, cozumlu: e.cozumlu, bolumlu: e.bolumlu, baglar: e.baglar,
      build: function () { return e.ids.map(function (k) { return ID[k]; }).filter(Boolean); } });
  });
  (C.rastgele || []).forEach(function (r) {
    var ids = (r.konular || TOPICS.map(function (t) { return t.id; })).filter(function (t) { return (TQ[t] || []).length; });
    TESTS.push({ id: r.id, group: 'rastgele', title: r.title, desc: r.desc, mode: r.mode || 'exam', random: true, count: r.n, build: function () { return yayarakSec(r.n, ids); } });
  });
  TOPICS.forEach(function (t, i) {
    if ((TQ[t.id] || []).length) TESTS.push({ id: 'konu-' + t.id, group: t.grup || 'konu', title: (i + 1) + '. ' + t.title, mode: 'practice', tekKonu: true, count: TQ[t.id].length, build: function () { return TQ[t.id].slice(); } });
  });
  TESTS.push({
    id: 'yanlislar', group: 'yanlis', title: 'Yanlışlarım', mode: 'practice', desc: 'Yanlış yaptığın sorular burada birikir; doğru cevapladığında listeden düşer.',
    get count() { return Object.keys(oku(WRONG)).filter(function (k) { return ID[k]; }).length; },
    build: function () { return shuffle(Object.keys(oku(WRONG)).map(function (k) { return ID[k]; }).filter(Boolean)); }
  });

  /* ---------- Genel tekrar ---------- */
  function tablo(b) {
    return '<div class="tbl-wrap"><table>' + (b.cap ? '<caption>' + fmt(b.cap) + '</caption>' : '') + '<thead><tr>' + b.head.map(function (h) { return '<th>' + fmt(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + fmt(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function liste(l, tag) { return '<' + tag + '>' + l.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</' + tag + '>'; }
  function sekil(b) { return '<figure class="sekil">' + b.svg + (b.cap ? '<figcaption>' + fmt(b.cap) + '</figcaption>' : '') + '</figure>'; }
  function blok(b) {
    switch (b.t) {
      case 'p': return '<p>' + fmt(b.text) + '</p>';
      case 'h': return '<h3>' + fmt(b.text) + '</h3>';
      case 'ul': return liste(b.items, 'ul');
      case 'ol': return liste(b.items, 'ol');
      case 'table': return tablo(b);
      case 'trap': return '<div class="callout trap"><span class="label">Tuzak</span>' + fmt(b.text) + '</div>';
      case 'tip': return '<div class="callout tip"><span class="label">Sınavda</span>' + fmt(b.text) + '</div>';
      case 'low': return '<div class="callout low"><span class="label">Düşük öncelik</span>' + fmt(b.text) + '</div>';
      case 'formul': return '<div class="formul">' + b.items.map(function (x) { return '<div>' + fmt(x) + '</div>'; }).join('') + '</div>';
      case 'ornek': return '<details class="ornek"><summary><span class="label">Örnek</span><span>' + fmt(b.text) + '</span></summary>' + liste(b.items, 'ol') + '</details>';
      case 'svg': return sekil(b);
      case 'arac': return '<div class="arac" data-arac="' + esc(b.ad) + '"></div>';
      default: return EK.blok ? EK.blok(b) : '';
    }
  }
  function renderReview() {
    function bag(id, no, ad) { return '<a href="#tekrar/' + id + '" data-sec="' + id + '"><span class="num">' + no + '</span>' + ad + '</a>'; }
    var F = window.EXAM_FORMAT || [], TR = window.TRAPS || [];
    var toc = '<aside class="toc"><div class="toc-title">İçindekiler</div>' + bag('format', '·', 'Sınav biçimi') + bag('tuzaklar', '!', 'Kritik tuzaklar') + '<div class="toc-sep"></div>' +
      TOPICS.map(function (t, i) { return (C.grupAdi && t.grup !== (TOPICS[i - 1] || {}).grup ? '<div class="toc-title">' + esc(C.grupAdi[t.grup]) + '</div>' : '') + bag(t.id, i + 1, esc(t.title)); }).join('') + '</aside>';
    var chips = '<nav class="chips" aria-label="Konular"><a href="#tekrar/tuzaklar" data-sec="tuzaklar">Tuzaklar</a>' +
      TOPICS.map(function (t, i) { return '<a href="#tekrar/' + t.id + '" data-sec="' + t.id + '">' + (i + 1) + '. ' + esc(t.title) + '</a>'; }).join('') + '</nav>';
    var bas = '<section class="card" id="t-format"><h1>' + esc(C.reviewTitle) + '</h1><p class="lead">' + fmt(C.reviewLead || '') + '</p>' +
      '<h2>' + esc(C.formatTitle || 'Sınav biçimi') + '</h2><div class="format-grid">' + F.map(function (f) {
        return '<div class="format-box"><div class="range">' + esc(f.range) + '</div><div class="what">' + esc(f.what) + '</div><div class="pts">' + esc(f.big) + ' <small>' + esc(f.small) + '</small></div></div>';
      }).join('') + '</div>' + (C.formatNote ? '<p class="hint" style="margin:12px 0 0">' + fmt(C.formatNote) + '</p>' : '') +
      (C.ilkTest ? '<p style="margin:14px 0 0"><a class="btn-link" href="' + C.ilkTest.href + '">' + esc(C.ilkTest.text) + '</a></p>' : '') + '</section>';
    var tuz = '<section class="card" id="t-tuzaklar"><h2>Kritik tuzaklar</h2><p class="topic-src" style="margin-top:4px">' + esc(C.trapsLead || '') + '</p><ol class="traps-list">' +
      TR.map(function (x) { return '<li>' + fmt(x.t) + ' <a class="go" href="#tekrar/' + x.topic + '">konu →</a></li>'; }).join('') + '</ol></section>';
    var govde = TOPICS.map(function (t, i) {
      return '<section class="card topic" id="t-' + t.id + '"><div class="topic-head"><span class="n">' + (i + 1) + '</span><h2>' + esc(t.title) + '</h2><span class="spacer"></span>' +
        (EK.konuLink ? EK.konuLink(t) : TQ[t.id] ? '<a class="btn-link" href="#test/konu-' + t.id + '">Konu testi (' + TQ[t.id].length + ' soru) →</a>' : '') + '</div><p class="topic-src">' + esc(t.src) + '</p>' + t.blocks.map(blok).join('') + '</section>';
    }).join('');
    app.innerHTML = '<div class="review">' + toc + '<div class="review-main">' + chips + bas + tuz + govde + '</div></div>';
    var A = window.ARACLAR || {};
    app.querySelectorAll('[data-arac]').forEach(function (el) { if (A[el.dataset.arac]) A[el.dataset.arac](el); else el.remove(); });
    izle();
  }
  var gozcu = null;
  function izle() {
    if (gozcu) gozcu.disconnect();
    if (!('IntersectionObserver' in window)) return;
    gozcu = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id.replace(/^t-/, '');
        document.querySelectorAll('[data-sec]').forEach(function (a) { a.classList.toggle('active', a.dataset.sec === id); });
        var c = document.querySelector('.chips [data-sec="' + id + '"]');
        if (c && c.parentNode.scrollWidth > c.parentNode.clientWidth) c.parentNode.scrollLeft = c.offsetLeft - 20;
      });
    }, { rootMargin: '-90px 0px -70% 0px' });
    document.querySelectorAll('.review-main > section').forEach(function (s) { gozcu.observe(s); });
  }
  function kaydir(id) { var el = document.getElementById('t-' + id); if (el) el.scrollIntoView(); }

  /* ---------- Test listesi ---------- */
  function renderTestList() {
    var best = oku(BEST);
    function kart(t) {
      var b = best[t.id], ex = t.mode === 'exam';
      return '<a class="test-card' + (t.featured ? ' featured' : '') + '" href="#test/' + t.id + '"><div class="t">' + esc(t.title) + '</div>' + (t.desc ? '<div class="d">' + esc(t.desc) + '</div>' : '') +
        '<div class="meta">' + (ex ? '<span class="badge exam">Sınav modu</span><span>' + t.count + ' soru · 100 puan</span>' : '<span>' + t.count + ' soru · anında kontrol</span>') +
        (b == null ? '' : '<span class="badge best">En iyi: ' + (ex ? b + '/100' : '%' + b) + '</span>') + '</div></a>';
    }
    function grup(ad, key, not) {
      var l = TESTS.filter(function (t) { return t.group === key; });
      return l.length ? '<div class="group-title">' + esc(ad) + '</div>' + (not ? '<p class="lead">' + esc(not) + '</p>' : '') + '<div class="test-grid">' + l.map(kart).join('') + '</div>' : '';
    }
    app.innerHTML = '<header class="kapak"><h1>Test</h1><p class="lead">' + fmt(C.testLead || '') + '</p></header>' + (C.gruplar ? C.gruplar.map(function (g) { return grup(g[0], g[1], g[2]); }).join('') :
      grup('Yanlışlarım', 'yanlis') +
      grup(C.rastgeleTitle || 'Rastgele testler', 'rastgele', C.rastgeleNote) +
      grup(C.examTitle || 'Denemeler', 'deneme', C.examNote || 'Cevaplar sonda topluca puanlanır, gerçek sınav gibi.') +
      grup('Konu testleri', 'konu', 'Her soru anında kontrol edilir ve açıklaması gösterilir.'));
  }

  /* ---------- Test ekranı ---------- */
  var S = null;
  function qHtml(q, i) {
    var ex = S.t.mode === 'exam';
    return (S.t.bolumlu && q.topic !== (S.qs[i - 1] || {}).topic ? '<div class="section-title"><h2>' + esc(konuAdi(q.topic)) + '</h2><a class="sp" href="#tekrar/' + q.topic + '">Özeti aç →</a></div>' : '') + '<div class="q" id="q-' + i + '"><div class="q-top"><span class="qn">' + (i + 1) + '.</span>' + (ex ? '<span class="badge">' + S.puan + ' puan</span>' : '') +
      (S.t.tekKonu || S.t.bolumlu ? '' : '<span class="badge konu"' + (ex ? ' hidden' : '') + '>' + esc(konuAdi(q.topic)) + '</span>') + '<span class="res"></span></div>' +
      (q.durum ? '<div class="durum">' + String(q.durum).split('\n').map(function (p) { return '<p>' + fmt(p) + '</p>'; }).join('') + '</div>' : '') +
      (q.tablo ? tablo(q.tablo) : '') + (q.svg ? sekil(q) : '') + '<div class="q-text">' + fmt(q.q) + '</div>' +
      (q.onc ? '<ol class="oncul">' + q.onc.map(function (o) { return '<li>' + fmt(o) + '</li>'; }).join('') + '</ol>' : '') +
      (q.kod ? '<div class="codeblock"><pre class="code">' + (EK.kod || esc)(q.kod) + '</pre></div>' : '') +
      '<ul class="opts' + (q.kisa ? ' kisa' + (q.opts.some(function (o) { return duz(o).length > 10; }) ? ' genis' : '') : '') + '">' + q.opts.map(function (o, k) {
        return '<li><button type="button" class="opt" data-q="' + i + '" data-o="' + k + '"><span class="L">' + LETTERS[k] + '</span><span>' + fmt(o) + '</span></button></li>';
      }).join('') + '</ul>' + (S.t.cozumlu ? '<button type="button" class="btn-link coz-ac" data-coz="' + i + '">Çözümü göster</button>' : '') + '<div class="exp" hidden></div></div>';
  }
  function renderTest(id) {
    var t = TESTS.filter(function (x) { return x.id === id; })[0];
    if (!t) { S = null; app.innerHTML = '<a class="back" href="#test">← Testler</a><p class="empty">Test bulunamadı.</p>'; return; }
    var qs = t.build().map(kopya);
    if (!qs.length) { S = null; app.innerHTML = '<a class="back" href="#test">← Testler</a><h1>' + esc(t.title) + '</h1><p class="empty">Şu an yanlış listen boş. Testleri çözdükçe yanlış yaptığın sorular burada birikir.</p>'; return; }
    gorduk(qs);
    S = { t: t, qs: qs, ans: qs.map(function () { return null; }), res: qs.map(function () { return null; }), puan: Math.round(1000 / qs.length) / 10, bitti: false };
    var ex = t.mode === 'exam';
    app.innerHTML = '<div class="test-head">' + (t.sekme ? '' : '<a class="back" href="#test">← Testler</a>') + '<h1>' + esc(t.title) + '</h1><div class="info">' +
      (ex ? '<span class="badge exam">Sınav modu</span><span>' + qs.length + ' soru · 100 puan · cevaplar sonda puanlanır</span>' : '<span>' + qs.length + ' soru · her soru anında kontrol edilir</span>') +
      '</div>' + (t.cozumlu || t.baglar ? '<div class="test-ust">' + (t.cozumlu ? '<button type="button" class="btn" data-act="cozumler">Bütün çözümleri göster</button>' : '') + (t.baglar || []).map(function (b) { return '<a class="btn ghost" href="' + b.href + '">' + esc(b.text) + '</a>'; }).join('') + '</div>' : '') +
      (t.bolumlu ? '<nav class="bolumler" aria-label="Konular">' + qs.map(function (q, i) { return q.topic !== (qs[i - 1] || {}).topic ? '<button type="button" data-scroll="' + i + '">' + esc(konuAdi(q.topic)) + '</button>' : ''; }).join('') + '</nav>' : '') +
      '</div><div id="result"></div>' + qs.map(qHtml).join('') +
      '<div class="progress" id="prog"><span id="prog-text"></span><span class="grow"></span>' + (ex ? '<button type="button" class="btn" data-act="submit">Sınavı bitir</button>'
        : '<button type="button" class="btn ghost" data-act="retry">' + (t.random ? 'Yeni sorular' : 'Baştan') + '</button>') + '</div>';
    ilerleme();
  }
  function git(el) { // uzak konuya kaydırmadan atlar; sayfa sonradan uzarsa (bildirim düğmeleri) yerini düzeltir
    var y; function al() { el.scrollIntoView({ behavior: 'instant', block: 'start' }); y = window.scrollY; }
    al(); [30, 350].forEach(function (ms) { setTimeout(function () { if (el.isConnected && Math.abs(window.scrollY - y) < 3) al(); }, ms); });
  }
  function cozumAc(i) { if (S.res[i]) return; S.res[i] = { ok: false, empty: true, coz: true }; goster(i); } // cevap sayılmaz, puana girmez
  function puanla(i) { var a = S.ans[i], r = { ok: a === S.qs[i].a, empty: a === null }; S.res[i] = r; logWrong(S.qs[i], r); goster(i); }
  function goster(i) {
    var q = S.qs[i], r = S.res[i], a = S.ans[i], el = document.getElementById('q-' + i), h;
    el.classList.add(r.ok ? 'is-ok' : r.coz ? 'nil' : 'is-bad');
    var res = el.querySelector('.res'); res.textContent = r.ok ? '✓ Doğru' : r.coz ? 'Çözüm' : r.empty ? '— Boş' : '✗ Yanlış'; res.className = 'res ' + (r.ok ? 'ok' : r.coz ? '' : 'bad');
    var bos = el.querySelector('.bosluk'), ca = el.querySelector('.coz-ac'); if (ca) ca.remove();
    if (bos) { bos.dataset.c = q.opts[q.a].replace(/^`|`$/g, ''); bos.classList.add('dolu'); }
    var kn = el.querySelector('.konu'); if (kn) kn.hidden = false;
    el.querySelectorAll('.opt').forEach(function (b) {
      var k = +b.dataset.o; b.disabled = true; b.classList.remove('sel');
      if (k === q.a) b.classList.add('right'); else if (k === a) b.classList.add('wrong');
    });
    h = '<div class="ans ' + (r.ok || r.coz ? 'ok' : 'bad') + '">' + (r.ok ? 'Doğru.' : 'Doğru cevap: ' + LETTERS[q.a]) + '</div>' + String(q.exp).split('\n').map(function (p) { return '<div>' + fmt(p) + '</div>'; }).join('');
    if (!r.ok && a !== null && q.why && q.why[a]) h += '<div class="why"><b>Senin cevabın (' + LETTERS[a] + '):</b> ' + fmt(q.why[a]) + '</div>';
    if (!r.ok && !r.coz && RULES[q.topic]) h += '<div class="rule"><b>Kural · ' + esc(konuAdi(q.topic)) + ':</b> ' + fmt(RULES[q.topic]) + ' <a href="#tekrar/' + q.topic + '">Konuyu aç →</a></div>';
    var box = el.querySelector('.exp'); box.innerHTML = h; box.hidden = false;
  }
  function ilerleme() {
    var el = document.getElementById('prog-text'); if (!el || !S) return;
    if (S.t.mode === 'exam') { el.textContent = 'Cevaplanan: ' + S.ans.filter(function (a) { return a !== null; }).length + ' / ' + S.qs.length; return; }
    var d = S.res.filter(Boolean), ok = d.filter(function (r) { return r.ok; }).length, bak = d.filter(function (r) { return r.coz; }).length, kalan = S.qs.length - d.length, dy = '<span class="ok">Doğru ' + ok + '</span> · <span class="bad">Yanlış ' + (d.length - ok - bak) + '</span>' + (bak ? ' · Çözümü açılan ' + bak : '');
    if (bak === S.qs.length) el.textContent = 'Bütün çözümler açık';
    else if (!kalan && bak) el.innerHTML = '<span class="done">Bitti</span> · ' + dy;
    else if (!kalan) { var p = Math.round(100 * ok / S.qs.length); if (!S.bitti) { S.bitti = true; saveBest(S.t.id, p); } el.innerHTML = '<span class="done">Bitti: %' + p + '</span> · ' + dy; }
    else el.innerHTML = dy + ' · Kalan ' + kalan;
  }
  function bitir() {
    if (S.bitti) return;
    var bos = S.ans.filter(function (a) { return a === null; }).length;
    if (bos && !window.confirm(bos + ' soru boş. Yine de bitirilsin mi?')) return;
    S.bitti = true;
    S.qs.forEach(function (q, i) { puanla(i); });
    var ok = S.res.filter(function (r) { return r.ok; }).length, puan = Math.round(100 * ok / S.qs.length), yan = [], kon = {};
    saveBest(S.t.id, puan);
    S.qs.forEach(function (q, i) { var k = kon[q.topic] = kon[q.topic] || [0, 0]; k[1]++; if (S.res[i].ok) k[0]++; else yan.push(i); });
    var zayif = Object.keys(kon).filter(function (t) { return kon[t][0] < kon[t][1]; }).sort(function (a, b) { return kon[a][0] / kon[a][1] - kon[b][0] / kon[b][1] || kon[b][1] - kon[a][1]; }).slice(0, 5);
    document.getElementById('result').innerHTML = '<div class="result"><div class="score">' + puan + ' <small>/ 100</small></div><p class="ozet">' + ok + ' doğru · ' + (S.qs.length - ok - bos) + ' yanlış · ' + bos + ' boş</p>' +
      (zayif.length ? '<div class="rows"><b>Önce bu konulara dön</b>' + zayif.map(function (t) {
        return '<div class="row"><a href="#tekrar/' + t + '">' + esc(konuAdi(t)) + '</a><div class="bar"><span style="width:' + Math.round(100 * kon[t][0] / kon[t][1]) + '%"></span></div><span class="v">' + kon[t][0] + ' / ' + kon[t][1] + '</span></div>';
      }).join('') + '</div>' : '') +
      '<div class="wrong-list">' + (yan.length ? 'Gözden geçir: ' + yan.map(function (i) { return '<a href="javascript:void 0" data-scroll="' + i + '">' + (i + 1) + '</a>'; }).join('') : 'Hepsi doğru.') + '</div>' +
      '<div class="actions"><button type="button" class="btn" data-act="retry">' + (S.t.random ? 'Yeni test üret' : 'Tekrar çöz') + '</button><a class="btn ghost" href="#test">Testlere dön</a></div></div>';
    var p = document.getElementById('prog'); if (p) p.remove();
    window.scrollTo(0, 0);
  }

  app.addEventListener('click', function (e) {
    var o = e.target.closest('.opt');
    if (o && S) {
      var i = +o.dataset.q, k = +o.dataset.o; if (S.res[i]) return;
      S.ans[i] = k;
      if (S.t.mode === 'exam') document.querySelectorAll('#q-' + i + ' .opt').forEach(function (b) { b.classList.toggle('sel', +b.dataset.o === k); });
      else puanla(i);
      ilerleme(); return;
    }
    var cz = e.target.closest('[data-coz]');
    if (cz && S) { cozumAc(+cz.dataset.coz); ilerleme(); return; }
    var act = e.target.closest('[data-act]');
    if (act && S) { if (act.dataset.act === 'submit') bitir(); else if (act.dataset.act === 'cozumler') { S.qs.forEach(function (q, i) { cozumAc(i); }); ilerleme(); act.remove(); } else if (act.dataset.act === 'retry') { renderTest(S.t.id); window.scrollTo(0, 0); } return; }
    var sc = e.target.closest('[data-scroll]');
    if (sc) { e.preventDefault(); var q = document.getElementById('q-' + sc.dataset.scroll), tekTek = document.documentElement.classList.contains('odak'); if (q && tekTek) q.dispatchEvent(new CustomEvent('soruyagit', { bubbles: true })); else if (q && sc.closest('.bolumler')) git(q.previousElementSibling); else if (q) q.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    var l = e.target.closest('a[href^="#tekrar/"]');
    if (l && simdiki === 'tekrar') { e.preventDefault(); history.replaceState(null, '', l.getAttribute('href')); kaydir(l.getAttribute('href').split('/')[1]); }
  });

  /* ---------- Tema ve yönlendirme ---------- */
  document.getElementById('themeBtn').addEventListener('click', function () {
    var r = document.documentElement, n = r.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    r.setAttribute('data-theme', n); try { localStorage.setItem(C.themeKey, n); } catch (e) { /* yok say */ }
  });
  var simdiki = null, SEK = C.sekmeler || {};
  function yol() {
    var p = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/'), test = p[0] === 'test', sek = Object.prototype.hasOwnProperty.call(SEK, p[0]) ? SEK[p[0]] : null;
    document.querySelectorAll('.tabs a').forEach(function (a) { a.classList.toggle('active', a.dataset.tab === (sek ? p[0] : test ? 'test' : 'tekrar')); });
    if (EK.birak) EK.birak();
    if (sek) { var acik = simdiki === p[0]; simdiki = p[0]; if (sek.test) renderTest(sek.test); else { S = null; EK.sayfa(sek.sayfa, p[1], app, acik); } if (!p[1]) window.scrollTo(0, 0); return; }
    if (test) { simdiki = 'test'; if (EK.test) { EK.test(p[1], app); window.scrollTo(0, 0); return; } if (p[1]) renderTest(p[1]); else { S = null; renderTestList(); } window.scrollTo(0, 0); return; }
    S = null;
    if (simdiki !== 'tekrar') { renderReview(); simdiki = 'tekrar'; window.scrollTo(0, 0); }
    if (p[1]) kaydir(p[1]);
  }
  window.addEventListener('hashchange', yol);
  yol();

  /* ---------- Arama (kit.js) ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.StudyKit) return;
    StudyKit.init({ index: function () {
      var o = [];
      TOPICS.forEach(function (t, i) { o.push({ k: 'Konu', t: (i + 1) + '. ' + t.title, s: duz(t.src + ' · ' + StudyKit.blocks(t.blocks)), h: '#tekrar/' + t.id, w: -2 }); });
      (window.TRAPS || []).forEach(function (x) { o.push({ k: 'Tuzak', t: duz(x.t), h: '#tekrar/tuzaklar', w: -1 }); });
      if (!EK.test) TESTS.forEach(function (t) { if (t.group !== 'konu') o.push({ k: 'Test', t: t.title, s: t.desc || '', h: '#' + (t.sekme || 'test/' + t.id), w: -1 }); });
      HEPSI.forEach(function (q) { o.push({ k: 'Soru', t: duz(q.durum ? q.durum + ' ' + q.q : q.q), s: duz((q.kod ? [q.kod] : []).concat(q.onc || [], q.opts, q.exp).join(' · ')), h: '#test/konu-' + q.topic }); });
      return EK.arama ? o.concat(EK.arama()) : o;
    } });
  });
})();
