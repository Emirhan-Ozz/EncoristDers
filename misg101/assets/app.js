/* MISG101 test motoru. Sorular: questions.js (tools/build.py üretir). */
(function () {
  'use strict';
  var DATA = window.ISG, app = document.getElementById('app'), L = 'ABCD';
  var BEST = 'misg101-best', WRONG = 'misg101-yanlis', SEEN = 'misg101-gorulen';

  /* ---------- Yardımcılar ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* yok say */ } }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var POOL = {}, KONU = {}, ORDER = [];
  DATA.forEach(function (t) {
    if (!/^deneme/.test(t.id)) { KONU[t.id] = t.title; ORDER.push(t.id); }
    t.qs.forEach(function (q) { POOL[q.id] = q; });
  });

  /* ---------- Testler ---------- */
  // Her konudan en az bir soru, kalanı rastgele konulardan ikinci soru; az gördüklerin önce
  function randomExam() {
    var seen = load(SEEN), by = {}, out = [];
    shuffle(Object.keys(POOL)).sort(function (a, b) { return (seen[a] || 0) - (seen[b] || 0); })
      .forEach(function (id) { var q = POOL[id]; (by[q.topic] = by[q.topic] || []).push(q); });
    var iki = shuffle(ORDER.slice()).slice(0, 20 - ORDER.length);
    ORDER.forEach(function (k) { out = out.concat(by[k].slice(0, iki.indexOf(k) < 0 ? 1 : 2)); });
    out.forEach(function (q) { seen[q.id] = (seen[q.id] || 0) + 1; });
    store(SEEN, seen);
    return out;
  }
  function wrongQs() { return Object.keys(load(WRONG)).filter(function (id) { return POOL[id]; }).map(function (id) { return POOL[id]; }); }

  var TESTS = DATA.map(function (t) {
    var d = /^deneme/.test(t.id), no = ORDER.indexOf(t.id) + 1;
    return { id: t.id, exam: d, group: d ? 'final' : 'konu', title: d ? t.title : no + '. ' + t.title, count: t.qs.length, build: function () { return t.qs; } };
  });
  TESTS.push({ id: 'rastgele', exam: true, random: true, group: 'final', title: 'Rastgele final', desc: 'Her açılışta farklı 20 soru.', count: 20, build: randomExam });
  TESTS.push({ id: 'yanlislar', group: 'yanlis', title: 'Yanlışlarım', get count() { return wrongQs().length; }, build: function () { return shuffle(wrongQs()); } });
  function find(id) { return TESTS.filter(function (t) { return t.id === id; })[0]; }

  /* ---------- Liste ---------- */
  function renderList() {
    var best = load(BEST);
    function card(t) {
      var b = best[t.id];
      return '<a class="test-card" href="#test/' + t.id + '"><div class="t">' + esc(t.title) + '</div>' + (t.desc ? '<div class="d">' + esc(t.desc) + '</div>' : '') +
        '<div class="meta"><span>' + t.count + ' soru</span>' + (b == null ? '' : '<span class="badge best">En iyi: ' + b + '/100</span>') + '</div></a>';
    }
    function group(title, key, note) {
      return '<div class="group-title">' + title + '</div><p class="lead note">' + note + '</p><div class="test-grid">' +
        TESTS.filter(function (t) { return t.group === key; }).map(card).join('') + '</div>';
    }
    app.innerHTML = '<header class="kapak"><h1>İş Sağlığı ve Güvenliği</h1></header>' +
      group('Konu testleri', 'konu', 'Şıkka basınca cevap ve açıklama hemen görünür.') +
      group('Final denemeleri', 'final', 'Bütün konulardan karışık. Puan, sınavı bitirince çıkar.') +
      (wrongQs().length ? group('Tekrar', 'yanlis', 'Doğru cevapladığın soru listeden düşer.') : '');
  }

  /* ---------- Test ---------- */
  var S = null;
  function doneCount() { return S.ans.filter(function (a) { return a !== null; }).length; }
  // Yarım kalmış test: çıkarken onay istenir
  function dirty() { return !!S && !S.finished && doneCount() > 0; }

  function renderTest(t) {
    var qs = t.build();
    S = null;
    var head = '<div class="test-head"><a class="back" href="#test">← Testler</a><h1>' + esc(t.title) + '</h1>';
    if (!qs.length) { app.innerHTML = head + '</div><p class="empty">Yanlış listen boş.</p>'; return; }
    S = { t: t, qs: qs, ans: qs.map(function () { return null; }), finished: false };
    app.innerHTML = head + '<div class="info"><span>' + qs.length + ' soru · ' + (t.exam ? 'cevaplar sonda puanlanır' : 'cevap anında görünür') + '</span></div></div><div id="result"></div>' +
      qs.map(function (q, i) {
        return '<div class="q" id="q-' + i + '"><div class="q-top"><span class="qn">' + (i + 1) + '.</span>' +
          (t.group !== 'konu' ? '<span class="badge">' + esc(KONU[q.topic]) + '</span>' : '') + '<span class="res"></span></div>' +
          '<div class="q-text">' + fmt(q.q) + '</div>' + (q.img ? '<img class="q-img" src="assets/isaret/' + q.img + '.webp" alt="Soruda sorulan işaret">' : '') +
          '<ul class="opts">' + q.opts.map(function (o, k) {
            return '<li><button type="button" class="opt" data-q="' + i + '" data-o="' + k + '"' + (t.exam ? ' aria-pressed="false"' : '') + '><span class="L">' + L[k] + '</span><span>' + fmt(o) + '</span></button></li>';
          }).join('') + '</ul><div class="exp" hidden></div></div>';
      }).join('') +
      '<div class="progress" id="prog"><span id="prog-text" aria-live="polite"></span><span class="grow"></span>' +
      (t.exam ? '<button type="button" class="btn" data-act="submit">Sınavı bitir</button>' : '<button type="button" class="btn ghost" data-act="retry">Baştan</button>') + '</div>';
    progress();
  }

  function isOk(i) { return S.ans[i] === S.qs[i].a; }
  function reveal(i) {
    var q = S.qs[i], ok = isOk(i), empty = S.ans[i] === null, el = document.getElementById('q-' + i);
    el.classList.add(ok ? 'is-ok' : 'is-bad');
    var res = el.querySelector('.res');
    res.textContent = ok ? '✓ Doğru' : empty ? '— Boş' : '✗ Yanlış';
    res.classList.add(ok ? 'ok' : 'bad');
    el.querySelectorAll('.opt').forEach(function (b, k) {
      b.disabled = true; b.classList.remove('sel');
      if (k === q.a) b.classList.add('right'); else if (k === S.ans[i]) b.classList.add('wrong');
    });
    var box = el.querySelector('.exp');
    box.innerHTML = '<div class="ans ' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'Doğru.' : 'Doğru cevap: ' + L[q.a]) + '</div>' + fmt(q.exp);
    box.hidden = false;
    if (empty) return;
    var w = load(WRONG);
    if (ok) delete w[q.id]; else w[q.id] = 1;
    store(WRONG, w);
  }
  function score() { return Math.round(100 * S.qs.filter(function (q, i) { return isOk(i); }).length / S.qs.length); }
  function saveBest() {
    if (S.t.id === 'yanlislar') return;
    var b = load(BEST), s = score();
    if (b[S.t.id] == null || s > b[S.t.id]) { b[S.t.id] = s; store(BEST, b); }
  }
  function progress() {
    var el = document.getElementById('prog-text'), n = doneCount(), total = S.qs.length;
    if (S.t.exam) { el.textContent = 'Cevaplanan: ' + n + ' / ' + total; return; }
    var ok = S.qs.filter(function (q, i) { return isOk(i); }).length;
    if (n === total) { S.finished = true; saveBest(); }
    el.innerHTML = (S.finished ? '<span class="done">Bitti: ' + score() + '/100</span> · ' : '') + '<span class="ok">Doğru ' + ok + '</span> · <span class="bad">Yanlış ' + (n - ok) + '</span>' +
      (S.finished ? '' : ' · Kalan ' + (total - n));
  }
  function submit() {
    var empty = S.qs.length - doneCount();
    if (empty && !confirm(empty + ' soru boş. Yine de bitirilsin mi?')) return;
    S.finished = true;
    S.qs.forEach(function (q, i) { reveal(i); });
    saveBest();
    var bad = [];
    S.qs.forEach(function (q, i) { if (!isOk(i)) bad.push(i); });
    document.getElementById('result').innerHTML = '<div class="result"><div class="score">' + score() + ' <small>/ 100</small></div>' +
      '<div class="wrong-list">' + (bad.length ? 'Gözden geçir: ' + bad.map(function (i) { return '<button type="button" class="jump" data-scroll="' + i + '">' + (i + 1) + '</button>'; }).join('') : 'Hepsi doğru.') + '</div>' +
      '<div class="actions"><button type="button" class="btn" data-act="retry">' + (S.t.random ? 'Yeni rastgele final' : 'Tekrar çöz') + '</button><a class="btn ghost" href="#test">Testlere dön</a></div></div>';
    document.getElementById('prog').remove();
    scrollTo(0, 0);
  }

  app.addEventListener('click', function (e) {
    if (!S) return;
    var o = e.target.closest('.opt'), act = e.target.closest('[data-act]'), sc = e.target.closest('[data-scroll]');
    if (o && !o.disabled) {
      var i = +o.dataset.q;
      S.ans[i] = +o.dataset.o;
      if (S.t.exam) document.querySelectorAll('#q-' + i + ' .opt').forEach(function (b) { b.classList.toggle('sel', b === o); b.setAttribute('aria-pressed', b === o); });
      else reveal(i);
      progress();
    } else if (act && act.dataset.act === 'submit') submit();
    else if (act) {
      if (dirty() && !confirm('Verdiğin ' + doneCount() + ' cevap silinip test baştan başlasın mı?')) return;
      renderTest(S.t); scrollTo(0, 0);
    } else if (sc) document.getElementById('q-' + sc.dataset.scroll).scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Tema ---------- */
  document.getElementById('themeBtn').addEventListener('click', function () {
    var root = document.documentElement, cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('phpvize-theme', next); } catch (e) { /* yok say */ }
  });

  /* ---------- Yönlendirme ---------- */
  function route() {
    var id = location.hash.split('/')[1], t = id && find(id);
    if (t) renderTest(t); else { S = null; renderList(); }
    scrollTo(0, 0);
  }
  // onhashchange: phase.js addEventListener'ı sarar; onay penceresi geçiş animasyonunun içinde açılmasın diye burada ayrı
  window.onhashchange = function () {
    if (S && location.hash === '#test/' + S.t.id) return;
    if (dirty() && !confirm('Test yarım kaldı (' + doneCount() + '/' + S.qs.length + '). Kaydetmeden çıkılsın mı?')) {
      history.pushState(null, '', '#test/' + S.t.id);
      return;
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { route(); return; }
    try { document.startViewTransition({ update: route, types: ['phase'] }).ready.catch(function () { /* hızlı geçişte animasyon atlanır */ }); } catch (e) { route(); }
  };
  addEventListener('beforeunload', function (e) { if (dirty()) { e.preventDefault(); e.returnValue = ''; } });
  route();

  /* ---------- Arama ---------- */
  StudyKit.init({
    index: function () {
      var out = [];
      DATA.forEach(function (t) {
        out.push({ k: 'Test', t: find(t.id).title, s: '', h: '#test/' + t.id, w: -1 });
        t.qs.forEach(function (q) { out.push({ k: 'Soru', t: q.q, s: q.opts.join(' · ') + ' ' + q.exp, h: '#test/' + t.id }); });
      });
      return out;
    }
  });
})();
