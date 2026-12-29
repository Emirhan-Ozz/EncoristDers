(function () {
  'use strict';

  // Ders ayarları (assets/content.js veya linux/content.js içinde tanımlanır)
  var C = window.COURSE || {};
  var TOPICS = window.TOPICS;
  var EXAMS = window.EXAMS || [];
  var TQ = window.TOPIC_QUESTIONS;
  var EXTRA = window.EXTRA_CODE || [];
  var POINTS = C.points || { mc: 5, fill: 5, code: 20 };
  var app = document.getElementById('app');
  var LETTERS = 'ABCDE';

  /* ---------- Yardımcılar ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Satır içi biçim: `kod` ve **kalın**
  function fmt(s) {
    return String(s).split('`').map(function (seg, i) {
      if (i % 2) return '<code>' + esc(seg) + '</code>';
      return esc(seg).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    }).join('');
  }
  // Çok satırlı metin: "- " ile başlayan satırlar liste, boş satır paragraf
  function fmtBlock(s) {
    var out = '', list = false;
    String(s).split(/\r?\n/).forEach(function (line) {
      if (/^- /.test(line)) { if (!list) { out += '<ul>'; list = true; } out += '<li>' + fmt(line.slice(2)) + '</li>'; return; }
      if (list) { out += '</ul>'; list = false; }
      if (line.trim()) out += '<p>' + fmt(line) + '</p>';
    });
    return out + (list ? '</ul>' : '');
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function copy(q, extra) { return Object.assign({}, q, extra || {}); }
  function topicTitle(id) { var t = TOPICS.find(function (x) { return x.id === id; }); return t ? t.title : ''; }
  function topicIndex(id) { return TOPICS.findIndex(function (x) { return x.id === id; }); }

  /* ---------- PHP / HTML renklendirme ---------- */
  var KW = ['if', 'else', 'elseif', 'for', 'foreach', 'while', 'as', 'function', 'return', 'echo', 'true', 'false', 'null', 'exit'];
  var HL = /(\u0001\d+\u0001)|(<!--[\s\S]*?-->|\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\\n])*'?)|(<\?php|\?>)|(<\/?[a-zA-Z][\w-]*)|(\$[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g;

  function hl(code) { if (C.lang === 'none') return esc(code); return C.lang === 'sh' ? hlSh(code) : hlPhp(code); }

  /* ---------- Kabuk (bash) renklendirme ---------- */
  var SH = /(\u0001\d+\u0001)|("(?:\\.|[^"\\])*"?|'[^'\n]*'?)|(#[^\n]*)|(\$\{?[A-Za-z_]\w*\}?|\$[!?#@*0-9])|(>>|&&|\|\||[|&;<>])|(--?[A-Za-z][\w-]*(?:=[^\s|;&]*)?)|(%\d+|\+\d+|\b\d+\b)|([A-Za-z_~./][\w.\/~:+-]*)|(\n)/g;

  function hlSh(code) {
    var out = '', last = 0, m, cmd = true;
    SH.lastIndex = 0;
    while ((m = SH.exec(code))) {
      var t = m[0], cls = null, prev = code.charAt(m.index - 1);
      var atStart = m.index === 0 || /\s/.test(prev);
      out += esc(code.slice(last, m.index));
      last = SH.lastIndex;
      if (m[1]) { out += t; continue; }
      if (m[9]) { out += '\n'; cmd = true; continue; }
      if (m[3] && !atStart) { out += '#'; last = SH.lastIndex = m.index + 1; continue; }
      if (m[2]) cls = 's';
      else if (m[3]) cls = 'c';
      else if (m[4]) cls = 'v';
      else if (m[5]) { cls = 'k'; if (t !== '>' && t !== '>>' && t !== '<') cmd = true; }
      else if (m[6]) cls = atStart ? 'cn' : null;
      else if (m[7]) cls = 'n';
      else if (m[8]) { if (cmd) { cls = 'f'; cmd = t === 'sudo'; } }
      out += cls ? '<span class="' + cls + '">' + esc(t) + '</span>' : esc(t);
    }
    return out + esc(code.slice(last));
  }

  function hlPhp(code) {
    var out = '', last = 0, m;
    HL.lastIndex = 0;
    while ((m = HL.exec(code))) {
      out += esc(code.slice(last, m.index));
      var t = m[0], cls = null;
      last = HL.lastIndex;
      if (m[1]) { out += t; continue; }
      if (m[2]) cls = 'c';
      else if (m[3]) cls = 's';
      else if (m[4]) cls = 'k';
      else if (m[5]) cls = 't';
      else if (m[6]) cls = 'v';
      else if (m[7]) cls = 'n';
      else if (m[8]) {
        if (KW.indexOf(t) !== -1) cls = 'k';
        else if (/^[A-Z][A-Z0-9_]+$/.test(t)) cls = 'cn';
        else if (code.charAt(last) === '(') cls = 'f';
      }
      out += cls ? '<span class="' + cls + '">' + esc(t) + '</span>' : esc(t);
    }
    return out + esc(code.slice(last));
  }
  function codeBlock(code, out) {
    return '<div class="codeblock"><pre class="code">' + hl(code) + '</pre>' +
      (out ? '<div class="out"><span class="lbl">Çıktı</span>' + esc(out) + '</div>' : '') + '</div>';
  }

  /* ---------- Kayıtlı en iyi skorlar ---------- */
  var BEST_KEY = C.storeKey || 'phpvize-best';
  function getBest() { try { return JSON.parse(localStorage.getItem(BEST_KEY)) || {}; } catch (e) { return {}; } }
  function saveBest(id, pct) {
    var b = getBest();
    if (!(id in b) || pct > b[id]) { b[id] = pct; try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) { /* yok say */ } }
  }

  /* ---------- Test tanımları ---------- */
  // Rastgele testlerde az görülen sorular öne alınır (tarayıcıda sayılır)
  var SEEN_KEY = BEST_KEY + '-seen';
  function sig(q) {
    var metin = q.q;
    if (q.topic === 'perfekt') metin = metin.replace('→ es hat', '→ er hat');
    if (q.topic === 'artikel') metin = metin.replace('(yetişkin erkek)', '(yetişkin)');
    return (q.k || metin + '|' + (q.code || '')).slice(0, 160);
  }

  /* ---------- Yanlışlarım ---------- */
  var WRONG_KEY = BEST_KEY + '-yanlis';
  function getWrong() { try { return JSON.parse(localStorage.getItem(WRONG_KEY)) || {}; } catch (e) { return {}; } }
  function logWrong(q, r) {
    if (!q || !r || r.empty) return;
    var w = getWrong(), k = sig(q);
    if (r.ok) { if (!(k in w)) return; delete w[k]; }
    else {
      w[k] = { q: JSON.parse(JSON.stringify(q)), t: Date.now() };
      var ks = Object.keys(w);
      if (ks.length > 300) ks.sort(function (a, b) { return w[a].t - w[b].t; }).slice(0, ks.length - 300).forEach(function (x) { delete w[x]; });
    }
    try { localStorage.setItem(WRONG_KEY, JSON.stringify(w)); } catch (e) { /* yok say */ }
  }
  function getSeen() { try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || {}; } catch (e) { return {}; } }
  function markSeen(qs) {
    var s = getSeen();
    qs.forEach(function (q) { s[sig(q)] = (s[sig(q)] || 0) + 1; });
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(s)); } catch (e) { /* yok say */ }
  }
  function freshFirst(arr) {
    var s = getSeen();
    return shuffle(arr.slice()).sort(function (a, b) { return (s[sig(a)] || 0) - (s[sig(b)] || 0); });
  }

  function pickSpread(arr, n) {
    var sh = freshFirst(arr), used = {}, picked = [];
    sh.forEach(function (q) { if (picked.length < n && !used[q.topic]) { picked.push(q); used[q.topic] = 1; } });
    sh.forEach(function (q) { if (picked.length < n && picked.indexOf(q) === -1) picked.push(q); });
    return picked.sort(function (a, b) { return topicIndex(a.topic) - topicIndex(b.topic); });
  }
  function codePool() {
    var list = [];
    EXAMS.forEach(function (e) { e.questions.forEach(function (q) { if (q.type === 'code') list.push(q); }); });
    return list.concat(EXTRA).map(function (q) { return copy(q); });
  }

  var SECS = C.sections, TESTS = [];
  EXAMS.forEach(function (e) {
    var mode = e.mode || 'exam';
    TESTS.push({
      id: e.id, group: e.group || 'final', secs: e.secs, title: e.title, desc: e.desc, mode: mode, featured: e.featured, showTopic: e.group !== 'final',
      count: e.questions.length,
      build: function () { return e.questions.map(function (q) { return copy(q); }); }
    });
  });
  /* Bütün final soruları (konu testleri + denemeler + metinler), her soru bir kez */
  function havuz(f) {
    var gor = [], out = [];
    function al(q, tid) { if (gor.indexOf(q) < 0) { gor.push(q); if (f(q)) out.push(copy(q, tid ? { topic: tid } : null)); } }
    Object.keys(TQ).forEach(function (tid) { TQ[tid].forEach(function (q) { al(q, tid); }); });
    EXAMS.forEach(function (e) { if (e.group === 'final' || e.group === 'metin') e.questions.forEach(function (q) { al(q); }); });
    return out;
  }
  function finMi(q) { var t = TOPICS[topicIndex(q.topic)]; return !!(t && t.fin); }
  function duzTest(q) { return q.type === 'mc' && !q.listen && !q.text; }
  /* n sorunun yaklaşık beşte dördü vize sonrası konulardan */
  function agirlikli(liste, n) {
    var yeni = Math.round(n * .8);
    return pickSpread(liste.filter(finMi), yeni).concat(pickSpread(liste.filter(function (q) { return !finMi(q); }), n - yeni));
  }
  TESTS.push({
    id: 'rastgele', group: 'final', title: C.randomTitle, desc: C.randomDesc, mode: 'exam', random: true, showTopic: false,
    count: SECS.reduce(function (s, x) { return s + x.n; }, 0),
    build: function () {
      return pickSpread(havuz(function (q) { return q.sec === 'hoeren'; }), SECS[0].n)
        .concat(agirlikli(havuz(duzTest), SECS[1].n).map(function (q) { q.sec = 'test'; return q; }),
          pickSpread(havuz(function (q) { return q.sec === 'fiil'; }), SECS[2].n), freshFirst(havuz(function (q) { return q.type === 'cloze'; })).slice(0, SECS[3].n));
    }
  });
  [['bolum-dinleme', 'Dinleme', 'Kısa diyalog ve anonslar, 8 soru. Metin cevaptan sonra açılır.', 8, function () { return freshFirst(havuz(function (q) { return q.listen; })).slice(0, 8); }],
    ['bolum-test', 'Test soruları', 'Dört şıklı 20 soru; beşte dördü vize sonrası konulardan.', 20, function () { return shuffle(agirlikli(havuz(duzTest), 20)); }],
    ['bolum-fiil', 'Fiil çekimi: boşluk doldurma', 'Cümle içinde 20 fiil: Präsens, ayrılan, modal, Perfekt.', 20, function () { return freshFirst(havuz(function (q) { return q.sec === 'fiil'; })).slice(0, 20); }]
  ].forEach(function (b) { TESTS.push({ id: b[0], group: 'bolum', title: b[1], desc: b[2], mode: 'practice', random: true, showTopic: true, count: b[3], build: b[4] }); });
  /* Çekim testleri: verbs.js'teki üreticilerden */
  var U = window.URET;
  function yazili(n, kur) { return shuffle(window.VERBS.filter(function (v) { return !v.nt && !v.es; })).map(kur).filter(Boolean).slice(0, n); }
  [['cekim-praesens', 'Präsens çekimi (şıklı)', '20 fiil, rastgele kişi; vize sonrası fiiller önce.', function () { return U.simdiki(20); }],
    ['cekim-yaz', 'Präsens çekimi (yazarak)', 'Kişi ve mastar verilir, çekimi sen yazarsın.', function () {
      return yazili(20, function (v) {
        var i = v.degisir || v.tur === 'm' ? 1 + Math.floor(Math.random() * 2) : Math.floor(Math.random() * 6);
        return { type: 'fill', q: 'Çekimi yaz: `' + v.inf + '` (' + v.t + ')', code: ['ich', 'du', 'er', 'wir', 'ihr', 'sie (onlar)'][i] + ' ____', ans: [v.f[i], v.f[i].replace(/ß/g, 'ss')], exp: window.KISI.map(function (k, j) { return k + ' **' + v.f[j] + '**'; }).join(' · '), topic: v.tur === 't' ? 'trennbar' : v.tur === 'm' ? 'modal' : v.degisir ? 'vokal' : 'verben' };
      });
    }],
    ['cekim-perfekt', 'Partizip II (şıklı)', 'machen → gemacht mı, gemachen mi? 20 fiil.', function () { return U.perfekt(20); }],
    ['cekim-perfekt-yaz', 'Partizip II (yazarak)', 'Mastar verilir, Partizip’i yazarsın.', function () {
      return yazili(20, function (v) { return v.p && v.inf !== 'sein' ? { type: 'fill', q: 'Partizip II yaz: `' + v.inf + '` (' + v.t + ')', code: (v.es ? 'es ' : 'er ') + (v.aux === 'sein' ? 'ist' : 'hat') + ' ____', ans: [v.p], exp: '`' + v.inf + '` → ' + (v.es ? 'es ' : 'er ') + (v.aux === 'sein' ? 'ist' : 'hat') + ' **' + v.p + '**.', topic: 'partizip' } : null; });
    }],
    ['cekim-aux', 'haben mi, sein mı?', '20 Perfekt cümlesi: doğru yardımcı fiili seç.', function () { return U.yardimci(20); }],
    ['cekim-akk', 'Akkusativ: der, den, einen …', '20 cümle: artikeli cinse ve hâle göre seç.', function () { return U.akkusativ(20); }]
  ].forEach(function (b) { TESTS.push({ id: b[0], group: 'cekim', title: b[1], desc: b[2], mode: 'practice', random: true, showTopic: false, count: 20, build: b[3] }); });
  TOPICS.forEach(function (t, i) {
    TESTS.push({
      id: 'konu-' + t.id, group: t.fin ? 'konu' : 'konu2', title: (i + 1) + '. ' + t.title, mode: 'practice', count: TQ[t.id].length,
      build: function () { return TQ[t.id].map(function (q) { return copy(q, { topic: t.id }); }); }
    });
  });
  if (!C.noCodeTest && codePool().length) {
    TESTS.push({
      id: 'kod', group: 'ek', title: 'Kod tamamlama pratiği', desc: '17. soru tipi: foreach + if + toplam/sayaç kalıbı.',
      mode: 'practice', showTopic: false, count: codePool().length, build: codePool
    });
  }
  TESTS.push({
    id: 'karisik', group: 'bolum', title: 'Karışık 20 soru', desc: 'Bütün konulardan test ve boşluk doldurma.',
    mode: 'practice', random: true, showTopic: true, count: 20,
    build: function () { return shuffle(agirlikli(havuz(function (q) { return !q.text && !q.listen && q.type !== 'open' && q.type !== 'cloze'; }), 20)); }
  });

  /* ---------- Almanca seslendirme (tarayıcının Almanca sesleri) ----------
     Diyalogda her satırın konuşanı q.voices ile verilir:
     m orta yaş erkek · om yaşlı erkek · ym genç erkek · b erkek çocuk/genç
     w orta yaş kadın · ow yaşlı kadın · yw genç kadın · g küçük kız */
  var FEM = /(female|frau|anna|katja|hedda|petra|marlene|vicki|helena|sabina|amala|seraphina|louisa|elke|gisela|klarissa|maja|tanja|ingrid|leni|ilse|google deutsch|kerstin|sarah|julia|lea|nora|zira)/i;
  var MAL = /(male|mann|conrad|stefan|markus|yannick|hans|killian|florian|bernd|christoph|kasper|ralf|klaus|jonas|martin|georg|dieter|daniel|viktor|jörg|joerg)/i;
  var VO = { fem: [], mal: [], any: [] };
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    var vs = (window.speechSynthesis.getVoices() || []).filter(function (v) { return /^de(-|_|$)/i.test(v.lang); });
    var good = function (a, b) { return (/natural|neural|online|google/i.test(b.name) ? 1 : 0) - (/natural|neural|online|google/i.test(a.name) ? 1 : 0); };
    vs.sort(good);
    VO.any = vs;
    VO.mal = vs.filter(function (v) { return MAL.test(v.name) && !/female/i.test(v.name); });
    VO.fem = vs.filter(function (v) { return FEM.test(v.name) && VO.mal.indexOf(v) === -1; });
    if (!VO.fem.length) VO.fem = vs.filter(function (v) { return VO.mal.indexOf(v) === -1; });
  }
  if ('speechSynthesis' in window) { pickVoice(); window.speechSynthesis.onvoiceschanged = pickVoice; }
  // sex, ses sırası (aynı cinsiyette farklı kişilere farklı ses), pitch, hız
  var ROLES = {
    m:  { s: 'm', k: 0, p: 0.85, r: 0.92 },
    om: { s: 'm', k: 1, p: 0.68, r: 0.80 },
    ym: { s: 'm', k: 1, p: 1.05, r: 0.98 },
    b:  { s: 'm', k: 0, p: 1.35, r: 1.02 },
    w:  { s: 'f', k: 0, p: 1.00, r: 0.92 },
    ow: { s: 'f', k: 1, p: 0.78, r: 0.80 },
    yw: { s: 'f', k: 1, p: 1.18, r: 0.98 },
    g:  { s: 'f', k: 0, p: 1.65, r: 1.02 }
  };
  // Bir diyalogda her kişiye (rol) mümkünse farklı bir ses ver; aynı cinsiyette ses biterse aynı sesi farklı tonla kullan.
  function castVoices(voices) {
    var used = [], cast = {};
    (voices || []).forEach(function (code) {
      if (cast[code]) return;
      var R = ROLES[code] || ROLES.w, pool = R.s === 'm' ? VO.mal : VO.fem, pitch = R.p, v = null;
      if (pool.length) {
        var free = pool.filter(function (x) { return used.indexOf(x) === -1; });
        v = free.length ? free[Math.min(R.k, free.length - 1)] : pool[R.k % pool.length];
      } else if (R.s === 'm' && VO.fem.length) { v = VO.fem[0]; pitch = Math.max(0.1, R.p - 0.4); } // erkek ses yoksa kadın sesini kalınlaştır
      else v = VO.any[0] || null;
      if (v) used.push(v);
      cast[code] = { v: v, p: pitch, r: R.r };
    });
    return cast;
  }
  function say(text, slow, voices) {
    if (!('speechSynthesis' in window)) { window.alert('Bu tarayıcı sesli okumayı desteklemiyor. Chrome veya Edge dene.'); return; }
    var ss = window.speechSynthesis;
    ss.cancel();
    if (!VO.any.length) pickVoice();
    var n = 0, cast = castVoices(voices);
    String(text).split(/\r?\n/).forEach(function (line) {
      // "Frau Keller: ..." gibi konuşmacı etiketlerini okuma
      line = line.replace(/^\s*[-–]?\s*[A-ZÄÖÜa-zäöüß .]{1,18}:\s*/, '').trim();
      if (!line) return;
      var u = new SpeechSynthesisUtterance(line);
      u.lang = 'de-DE';
      var rv = voices ? cast[voices[n] || voices[voices.length - 1]] : { v: VO.fem[0] || VO.any[0], p: 1, r: 0.9 };
      if (rv.v) u.voice = rv.v;
      u.pitch = rv.p;
      u.rate = slow ? rv.r * 0.68 : rv.r;
      ss.speak(u);
      n++;
    });
  }
  window.sayDe = say;

  /* ---------- Kelimeler ---------- */
  var WORDS = window.WORDS || [];
  var ARTS = ['der', 'die', 'das'];
  function nounOk(w) { return w.a && ARTS.indexOf(w.a) !== -1 && !w.pl; }
  function plForm(w) {
    if (!w.a) return '';
    if (w.pl) return '<span class="muted">yalnız çoğul</span>';
    if (w.p == null || w.p === '') return '<span class="muted">çoğulu yok (Sg.)</span>';
    return '<span class="art die">die</span> ' + esc(w.p);
  }
  var WF = { l: 'f', k: 'all', q: '', hideTr: false, hideDe: false }; /* l: 'f' = Lektion 5–7, 0 = hepsi */
  function dersMi(w, l) { return !l || (l === 'f' ? w.l > 4 || w.l2 > 4 : w.l === l || w.l2 === l); }

  function renderWords() {
    var lessons = ['f', 0].concat(WORDS.reduce(function (a, w) { if (a.indexOf(w.l) === -1) a.push(w.l); return a; }, []).sort());
    var LN = window.LESSON_NAMES || {};
    var kinds = [['all', 'Hepsi'], ['n', 'İsimler'], ['v', 'Fiiller'], ['a', 'Sıfat / zarf'], ['x', 'İfadeler / diğer']];
    app.innerHTML = '<header class="kapak"><h1>Kelimeler</h1>' +
      '<p class="lead">Kitabın Lernwortschatz listesi, Lektion 1–7: ' + WORDS.length + ' kelime. İsimler artikeli ve çoğuluyla, fiillerin çekimi <a href="#cekimler">Çekimler</a> sekmesinde. ' +
      '<span class="art der">der</span> eril · <span class="art die">die</span> dişil · <span class="art das">das</span> nötr. Kelimeye tıkla, Almanca söylensin.</p></header>' +
      '<div class="wfilters">' +
      '<div class="seg" id="wl">' + lessons.map(function (l) {
        return '<button type="button" data-l="' + l + '" class="' + (WF.l === l ? 'on' : '') + '">' + (l === 'f' ? 'Vize sonrası (5–7)' : l ? 'Lektion ' + l : 'Hepsi') + '</button>';
      }).join('') + '</div>' +
      '<div class="seg" id="wk">' + kinds.map(function (k) {
        return '<button type="button" data-k="' + k[0] + '" class="' + (WF.k === k[0] ? 'on' : '') + '">' + k[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="wrow"><input id="wq" type="search" placeholder="Ara (Almanca veya Türkçe)…" value="' + esc(WF.q) + '" autocomplete="off">' +
      '<label><input type="checkbox" id="whtr"' + (WF.hideTr ? ' checked' : '') + '> Türkçeyi gizle</label>' +
      '<label><input type="checkbox" id="whde"' + (WF.hideDe ? ' checked' : '') + '> Almancayı gizle</label></div>' +
      '<p class="hint">Gizli alanın üstüne tıklayınca görünür. Arama bütün derslerde yapılır.</p>' +
      '</div>' + window.PRATIK.baglantilar([['#kart', 'Kelime kartları', 'Çevir, bildiğini ele'], ['#oyun/artikel', 'Artikel oyunu', 'der, die, das? Seri yap'], ['#oyun/plural', 'Çoğul oyunu', 'Tisch → Tische'], ['#test/kelime-anlam', 'Anlam testi', '20 kelime, 4 şık']]) + '<div id="wlist"></div>';
    drawWords();
    function seg(id, key, conv) {
      document.getElementById(id).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        WF[key] = conv(b.dataset[key]);
        if (key === 'l') window.PRATIK.ders = WF.l;
        this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
        drawWords();
      });
    }
    seg('wl', 'l', function (x) { return x === 'f' ? x : +x; }); seg('wk', 'k', String);
    document.getElementById('wq').addEventListener('input', function () { WF.q = this.value; drawWords(); });
    document.getElementById('whtr').addEventListener('change', function () { WF.hideTr = this.checked; drawWords(); });
    document.getElementById('whde').addEventListener('change', function () { WF.hideDe = this.checked; drawWords(); });
  }

  function fold(s) { return String(s).toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ç/g, 'c'); }

  function drawWords() {
    var LN = window.LESSON_NAMES || {};
    var q = fold(WF.q.trim());
    var list = WORDS.filter(function (w) {
      if (!q && !dersMi(w, WF.l)) return false;
      var k = w.a ? 'n' : (w.k || 'x');
      if (WF.k !== 'all' && k !== WF.k) return false;
      if (q && fold(w.w + ' ' + (w.p || '') + ' ' + w.t).indexOf(q) === -1) return false;
      return true;
    });
    var html = '<p class="hint">' + list.length + ' kelime' + (q ? ' (bütün derslerde)' : '') + '</p>';
    var byL = {};
    list.forEach(function (w) { var l = !q && WF.l && w.l2 && !(WF.l !== 'f' && w.l === WF.l) ? w.l2 : w.l; (byL[l] = byL[l] || []).push(w); });
    Object.keys(byL).sort().forEach(function (l) {
      html += '<section class="card wcard"><h2>Lektion ' + l + (LN[l] ? ' · ' + esc(LN[l]) : '') + ' <small>(' + byL[l].length + ')</small></h2>' +
        '<div class="tbl-wrap"><table class="words"><thead><tr><th>Kelime</th><th>Çoğul</th><th>Türkçe</th></tr></thead><tbody>' +
        byL[l].map(function (w) {
          var de = (w.a ? '<span class="art ' + (ARTS.indexOf(w.a) !== -1 ? w.a : 'der') + '">' + esc(w.a) + '</span> ' : '') + '<b>' + esc(w.w) + '</b>' + (w.n ? ' <span class="muted">(' + esc(w.n) + ')</span>' : '');
          var hidDe = WF.hideDe ? ' hid' : '', hidTr = WF.hideTr ? ' hid' : '';
          return '<tr><td class="de' + hidDe + '" data-say="' + esc((w.a && !w.pl && ARTS.indexOf(w.a) !== -1 ? w.a + ' ' : '') + w.w) + '">' + de + '</td>' +
            '<td class="pl' + hidDe + '">' + plForm(w) + '</td>' +
            '<td class="tr' + hidTr + '">' + esc(w.t) + (w.ex ? '<span class="g-ornek" lang="de">' + esc(w.ex) + '</span>' : '') + '</td></tr>';
        }).join('') + '</tbody></table></div></section>';
    });
    if (!list.length) html += '<p class="empty">Eşleşen kelime yok.</p>';
    document.getElementById('wlist').innerHTML = html;
  }

  app.addEventListener('click', function (e) {
    var h = e.target.closest('td.hid');
    if (h) { h.classList.remove('hid'); return; }
    var sv = e.target.closest('[data-say]');
    if (sv) say(sv.dataset.say);
  });

  /* ---------- Kelime testleri (listeden üretilir) ---------- */
  /* 20 kelimenin 13'ü Lektion 5–7'den */
  function secKelime(f) {
    var l = WORDS.filter(f), son = l.filter(function (w) { return dersMi(w, 'f'); }), ilk = l.filter(function (w) { return son.indexOf(w) < 0; });
    return function (kur) { return shuffle(freshFirst(son.map(kur)).slice(0, 13).concat(freshFirst(ilk.map(kur)).slice(0, 7))); };
  }
  function wDe(w) { return (w.a ? w.a + ' ' : '') + w.w; }
  function wInfo(w) {
    var s = '**' + wDe(w) + '**';
    if (w.a && !w.pl) s += w.p ? ', çoğul **die ' + w.p + '**' : ' (çoğulu yok)';
    return s + ' = ' + w.t + ' (Lektion ' + w.l + ')';
  }
  var ARTRULE = 'Artikeli kelimeyle birlikte ezberle. İpuçları: **-e** ile biten çoğu kelime **die** (die Lampe, die Banane); **-ung, -in, -ion** → **die**; **-chen** → **das** (das Brötchen); günler, aylar, çoğu mevsim adı (istisna: das Frühjahr), yönler → **der**. Kişide doğal cinsiyet: der Vater, die Mutter.';
  if (WORDS.length) {
    window.TOPIC_RULES = window.TOPIC_RULES || {};
    TESTS.push({
      id: 'kelime-artikel', group: 'kelime', title: 'Artikel testi: der, die, das?', desc: '20 isim, 13’ü Lektion 5–7’den. Az gördüğün kelimeler önce.',
      mode: 'practice', random: true, count: 20,
      build: function () {
        return secKelime(nounOk)(function (w) {
          return { type: 'mc', q: '**' + w.w + '** kelimesinin artikeli? (' + (w.w === 'Erwachsene' ? 'yetişkin erkek' : w.t) + ')', opts: ARTS.slice(), a: ARTS.indexOf(w.a), exp: wInfo(w), why: {}, topic: 'artikel' };
        });
      }
    });
    TESTS.push({
      id: 'kelime-plural', group: 'kelime', title: 'Çoğul testi', desc: 'Tekil verilir, çoğulunu yaz (die’siz). Umlaut yerine ae/oe/ue de kabul.',
      mode: 'practice', random: true, count: 20,
      build: function () {
        return secKelime(function (w) { return nounOk(w) && w.p; })(function (w) {
          return { type: 'fill', q: 'Çoğulunu yaz: (' + w.t + ')', code: w.a + ' ' + w.w + '  →  die ____', ans: [w.p, 'die ' + w.p, w.p.replace(/ß/g, 'ss'), 'die ' + w.p.replace(/ß/g, 'ss')].concat(w.p2 ? [w.p2, 'die ' + w.p2] : []), cs: false, exp: wInfo(w), topic: 'plural' };
        });
      }
    });
    TESTS.push({
      id: 'kelime-anlam', group: 'kelime', title: 'Anlam testi (Almanca → Türkçe)', desc: '20 rastgele kelime, 4 şık.',
      mode: 'practice', random: true, count: 20,
      build: function () {
        return secKelime(function () { return true; })(function (w) {
          var others = shuffle(Array.from(new Set(WORDS.filter(function (x) { return x.t !== w.t && (!!x.a) === (!!w.a); }).map(function (x) { return x.t; })))).slice(0, 3);
          var opts = shuffle([w.t].concat(others));
          return { type: 'mc', q: '**' + wDe(w) + '** ne demek?', opts: opts, a: opts.indexOf(w.t), exp: wInfo(w), why: {} };
        });
      }
    });
  }

  TESTS.push({
    id: 'yanlislar', group: 'yanlis', title: 'Yanlışlarım', mode: 'practice', showTopic: true,
    desc: 'Yanlış yaptığın sorular burada birikir; doğru cevapladığında listeden düşer.',
    get count() { return Object.keys(getWrong()).length; },
    build: function () {
      var w = getWrong();
      return shuffle(Object.keys(w).map(function (k) {
        var q = copy(w[k].q);
        if (q.topic === 'perfekt' && /^`(regnen|schneien)` /.test(q.q)) {
          q.q = q.q.replace('→ er hat', '→ es hat');
          q.exp = q.exp.replace('→ er **hat', '→ es **hat');
        }
        if (q.topic === 'artikel' && q.q.includes('Erwachsene')) q.q = q.q.replace('(yetişkin)', '(yetişkin erkek)');
        return q;
      }));
    }
  });

  /* ---------- Sekmeler ---------- */
  function setTab(name) {
    document.querySelectorAll('.tabs a').forEach(function (a) { a.classList.toggle('active', a.dataset.tab === name); });
  }

  /* ---------- Genel tekrar ---------- */
  function renderBlock(b) {
    switch (b.t) {
      case 'p': return '<p>' + fmt(b.text) + '</p>';
      case 'ul': return '<ul>' + b.items.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>';
      case 'code': return codeBlock(b.code, b.out);
      case 'table':
        return '<div class="tbl-wrap"><table><thead><tr>' + b.head.map(function (h) { return '<th>' + fmt(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + b.rows.map(function (r) {
            return '<tr>' + r.map(function (c) { return '<td>' + fmt(c) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>';
      case 'klammer':
        return '<div class="tbl-wrap"><table class="g-klammer"><thead><tr>' + b.head.map(function (h) { return '<th>' + fmt(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          b.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i % 2 && c ? '<b>' + fmt(c) + '</b>' : fmt(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      case 'trap': return '<div class="callout trap"><span class="label">Tuzak</span>' + fmt(b.text) + '</div>';
      case 'tip': return '<div class="callout tip"><span class="label">Sınavda</span>' + fmt(b.text) + '</div>';
      case 'low': return '<div class="callout low"><span class="label">Düşük öncelik</span>' + fmt(b.text) + '</div>';
      default: return '';
    }
  }

  function renderReview() {
    var toc = '<aside class="toc"><div class="toc-title">İçindekiler</div>' +
      '<a href="#tekrar/format" data-sec="format"><span class="num">·</span>' + esc(C.tocFormat) + '</a>' +
      '<a href="#tekrar/tuzaklar" data-sec="tuzaklar"><span class="num">!</span>Kritik tuzaklar</a>' +
      '<div class="toc-sep"></div>' +
      TOPICS.map(function (t, i) {
        var bas = !i ? 'Vize sonrası · Lektion 5–7' : !t.fin && TOPICS[i - 1].fin ? 'Temel · Lektion 1–4' : '';
        return (bas ? '<div class="g-toc-bas">' + bas + '</div>' : '') + '<a href="#tekrar/' + t.id + '" data-sec="' + t.id + '"><span class="num">' + (i + 1) + '</span>' + esc(t.title) + '</a>';
      }).join('') + '</aside>';

    var chips = '<nav class="chips">' +
      '<a href="#tekrar/tuzaklar" data-sec="tuzaklar">Tuzaklar</a>' +
      TOPICS.map(function (t, i) { return '<a href="#tekrar/' + t.id + '" data-sec="' + t.id + '">' + (i + 1) + '. ' + esc(t.title) + '</a>'; }).join('') +
      '</nav>';

    var format = '<section class="card" id="t-format"><h1>' + esc(C.reviewTitle || 'Genel tekrar') + '</h1>' +
      '<p class="lead">' + fmt(C.reviewLead || '') + '</p>' +
      '<h2>' + esc(C.formatTitle) + '</h2><div class="format-grid">' +
      window.EXAM_FORMAT.map(function (f) {
        return '<div class="format-box"><div class="range">' + esc(f.range) + '</div><div class="what">' + esc(f.what) +
          '</div><div class="pts">' + esc(f.big) + ' <small>' + esc(f.small) + '</small></div></div>';
      }).join('') + '</div>' +
      (C.formatNote ? '<p class="hint" style="margin:12px 0 0">' + fmt(C.formatNote) + '</p>' : '') +
      (C.hocaLink ? '<p style="margin:14px 0 0"><a class="btn-link" href="' + C.hocaLink.href + '">' + esc(C.hocaLink.text) + '</a></p>' : '') +
      '</section>';

    var traps = '<section class="card" id="t-tuzaklar"><h2>Kritik tuzaklar</h2>' +
      '<p class="topic-src" style="margin-top:4px">' + esc(C.trapsNote || 'Çalışma sorularındaki yanlış şıkların neredeyse hepsi bunlardan biri.') + '</p>' +
      '<ol class="traps-list">' + window.TRAPS.map(function (x) {
        return '<li>' + fmt(x.t) + ' <a class="go" href="#tekrar/' + x.topic + '">konu →</a></li>';
      }).join('') + '</ol></section>';

    var topics = TOPICS.map(function (t, i) {
      return '<section class="card topic' + (t.fin ? ' g-fin' : '') + '" id="t-' + t.id + '">' +
        '<div class="topic-head"><span class="n">' + (i + 1) + '</span><h2>' + esc(t.title) + '</h2><span class="spacer"></span>' +
        (t.oyun ? '<a class="btn-link" href="#oyun/' + t.oyun + '">Oyna</a>' : '') +
        '<a class="btn-link" href="#test/konu-' + t.id + '">Konu testi (' + TQ[t.id].length + ' soru) →</a></div>' +
        '<p class="topic-src">' + esc(t.src) + '</p>' +
        t.blocks.map(renderBlock).join('') + '</section>';
    }).join('');

    app.innerHTML = '<div class="review">' + toc + '<div class="review-main">' + chips + format + traps + topics + '</div></div>';
    observeSections();
  }

  var observer = null;
  function observeSections() {
    if (observer) observer.disconnect();
    if (!('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id.replace(/^t-/, '');
        document.querySelectorAll('[data-sec]').forEach(function (a) { a.classList.toggle('active', a.dataset.sec === id); });
        var chip = document.querySelector('.chips [data-sec="' + id + '"]');
        if (chip && chip.parentNode.scrollWidth > chip.parentNode.clientWidth) {
          chip.parentNode.scrollLeft = chip.offsetLeft - 20;
        }
      });
    }, { rootMargin: '-90px 0px -70% 0px' });
    document.querySelectorAll('.review-main > section').forEach(function (s) { observer.observe(s); });
  }

  function scrollToSection(id) {
    var el = document.getElementById('t-' + id);
    if (el) el.scrollIntoView();
  }

  /* ---------- Test listesi ---------- */
  function renderTestList() {
    var best = getBest();
    function card(t) {
      var b = best[t.id];
      var bestTxt = b == null ? '' : '<span class="badge best">En iyi: ' + (t.mode === 'exam' ? b + '/100' : '%' + b) + '</span>';
      var meta = t.mode === 'exam'
        ? '<span class="badge exam">Sınav modu</span><span>' + t.count + ' soru · 100 puan</span>'
        : '<span>' + t.count + ' soru · anında kontrol</span>';
      return '<a class="test-card' + (t.featured ? ' featured' : '') + '" href="#test/' + t.id + '">' +
        '<div class="t">' + esc(t.title) + '</div>' + (t.desc ? '<div class="d">' + esc(t.desc) + '</div>' : '') +
        '<div class="meta">' + meta + bestTxt + '</div></a>';
    }
    function group(title, key, note) {
      var list = TESTS.filter(function (t) { return t.group === key; });
      if (!list.length) return '';
      return '<div class="group-title">' + title + '</div>' + (note ? '<p class="lead" style="margin:-4px 0 10px;font-size:.9rem">' + note + '</p>' : '') +
        '<div class="test-grid">' + list.map(card).join('') + '</div>';
    }
    app.innerHTML = '<header class="kapak"><h1>Test</h1>' +
      '<p class="lead">' + fmt(C.testLead || '') + '</p></header>' +
      group('Deneme finaller (100 puan)', 'final', 'Gerçek sınavın bölüm sırasıyla; cevaplar sonda topluca puanlanır.') +
      group('Yanlışlarım', 'yanlis', 'Testlerde yanlış yaptığın sorular. Burada doğru cevapladığında listeden düşer.') +
      group('Bölüm bölüm çalış', 'bolum', 'Sınavın her bölümünü ayrı ayrı dene; her açılışta farklı sorular.') +
      group('Çekim testleri', 'cekim', 'Kitaptaki ' + window.VERBS.length + ' fiilden üretilir; tablolar Çekimler sekmesinde.') +
      group('Metin doldurma', 'metin', 'Her metinde 10 boşluk, her boşluk için üç şık. Sınavın son bölümü bu biçimde.') +
      group(C.hocaTitle, 'hoca', C.hocaNote) +
      group('Konu testleri · vize sonrası (Lektion 5–7)', 'konu', 'Her soru anında kontrol edilir ve açıklaması gösterilir.') +
      group('Konu testleri · temel (Lektion 1–4)', 'konu2') +
      group('Kelime testleri', 'kelime', 'Kelimeler sekmesindeki listeden üretilir; her açılışta farklı kelimeler.') +
      group('Vize denemeleri (arşiv)', 'eski', 'Ara sınavın dört bölümüyle, yalnız Lektion 1–4.');
  }

  /* ---------- Test ekranı ---------- */
  var S = null;

  function normAns(s) { return String(s == null ? '' : s).trim().replace(/\s+/g, ' '); }
  function matchAns(input, answers, cs) {
    var s = normAns(input);
    if (!s) return false;
    var cands = [s, s.replace(/^["']+|["']+$/g, '').trim(), s.replace(/;$/, '').trim()];
    var n = function (x) {
      x = cs ? x : x.toLowerCase();
      return x.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue')
        .replace(/ß/g, 'ss').replace(/[.!?,]+$/g, '').replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
    };
    return answers.some(function (a) { return cands.some(function (c) { return c !== '' && n(c) === n(a); }); });
  }

  // Bölümler: final denemeleri COURSE.sections, eski vize denemeleri COURSE.vizeSections kullanır
  function secOf(q) {
    if (q.sec && !(S && S.t.secs)) return q.sec;
    if (q.listen) return 'hoeren';
    if (q.text) return 'lesen';
    if (q.type === 'open') return 'yazma';
    return 'grammatik';
  }
  function secInfo(k) { return (S && S.t.secs ? C.vizeSections : SECS).filter(function (x) { return x.id === k; })[0]; }
  function qPoints(q) {
    var si = secInfo(secOf(q));
    if (si && si.each) return si.each;
    return POINTS[q.type] || 5;
  }

  function codeWithBlanks(q, i) {
    var src = q.type === 'fill'
      ? q.code.replace('____', '\u00010\u0001')
      : q.code.replace(/\{\{(\d)\}\}/g, function (m, n) { return '\u0001' + (n - 1) + '\u0001'; });
    var html = hl(src).replace(/\u0001(\d+)\u0001/g, function (m, k) {
      var no = +k + 1;
      return (q.type === 'code' ? '<span class="blank-no">' + no + '</span>' : '') +
        '<input class="blank" data-q="' + i + '" data-b="' + k + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Boşluk ' + no + '">';
    });
    return '<div class="codeblock"><pre class="code">' + html + '</pre></div>';
  }

  /* Metin doldurma: solda metin, sağda (telefonda altta) her boşluğun şıkları. Seçilen kelime metne yazılır. */
  function metinHtml(q, i) {
    var yazi = fmtBlock(q.text).replace(/\{\{(\d+)\}\}/g, function (m, n) {
      return '<button type="button" class="g-bos" data-gq="' + i + '" data-gk="' + (n - 1) + '" aria-label="Boşluk ' + n + '"><i>' + n + '</i><span></span></button>';
    });
    return '<div class="g-metin"><div class="reading">' + yazi + '</div><ol class="g-siklar">' + q.gaps.map(function (g, k) {
      return '<li data-gk="' + k + '"><i>' + (k + 1) + '</i><div>' + g.o.map(function (o, j) {
        return '<button type="button" class="g-sik" data-gq="' + i + '" data-gk="' + k + '" data-go="' + j + '">' + esc(o) + '</button>';
      }).join('') + '</div><p hidden></p></li>';
    }).join('') + '</ol></div><i class="open-model g-isaret" hidden></i>'; /* g-isaret: canli.js soru haritasına "cevaplandı" der, görünmez */
  }
  function metinSec(i, k, j) {
    var q = S.qs[i], a = S.ans[i], el = document.getElementById('q-' + i), pratik = S.t.mode !== 'exam';
    if (S.res[i] || (pratik && a[k] !== null)) return;
    a[k] = j;
    var satir = el.querySelector('li[data-gk="' + k + '"]'), bos = el.querySelector('.g-bos[data-gk="' + k + '"]');
    satir.querySelectorAll('.g-sik').forEach(function (b) { b.classList.toggle('sel', +b.dataset.go === j); });
    bos.classList.add('dolu'); bos.querySelector('span').textContent = q.gaps[k].o[j];
    if (pratik) metinIsaret(q, a, k, el);
    var kalan = a.indexOf(null);
    metinOdak(el, a.indexOf(null, k + 1) >= 0 ? a.indexOf(null, k + 1) : kalan);
    el.querySelector('.g-isaret').hidden = kalan >= 0;
    if (pratik && kalan < 0) checkQuestion(i); else updateProgress();
  }
  function metinOdak(el, k) { el.querySelectorAll('[data-gk]').forEach(function (x) { if (!x.classList.contains('g-sik')) x.classList.toggle('simdi', +x.dataset.gk === k); }); }
  function metinIsaret(q, a, k, el) {
    var g = q.gaps[k], ok = a[k] === g.a, satir = el.querySelector('li[data-gk="' + k + '"]'), bos = el.querySelector('.g-bos[data-gk="' + k + '"]');
    satir.classList.add(ok ? 'ok' : 'bad'); bos.classList.add('dolu', ok ? 'ok' : 'bad');
    bos.querySelector('span').innerHTML = ok ? esc(g.o[g.a]) : (a[k] === null ? '' : '<s>' + esc(g.o[a[k]]) + '</s> ') + '<b>' + esc(g.o[g.a]) + '</b>';
    satir.querySelectorAll('.g-sik').forEach(function (b, j) { b.disabled = true; b.classList.remove('sel'); if (j === g.a) b.classList.add('right'); else if (j === a[k]) b.classList.add('wrong'); });
    var p = satir.querySelector('p'); p.innerHTML = fmt(g.exp); p.hidden = false;
  }

  function qHtml(q, i) {
    var exam = S.t.mode === 'exam';
    var top = '<div class="q-top"><span class="qn">' + (i + 1) + '.</span>' +
      (exam ? '<span class="badge">' + qPoints(q) + ' puan</span>' : '') +
      (S.t.showTopic && q.topic ? '<span class="badge">' + esc(topicTitle(q.topic)) + '</span>' : '') +
      (q.src && S.t.id !== 'hoca' ? '<span class="badge">' + esc(q.src) + '</span>' : '') +
      '<span class="res"></span></div>';
    var body = '';
    if (q.type === 'code' && q.title) body += '<div class="q-text"><strong>' + esc(q.title) + '</strong></div>';
    if (q.listen) {
      body += '<div class="listen"><button type="button" class="btn" data-act="say" data-q="' + i + '">▶ Dinle</button>' +
        '<button type="button" class="btn ghost" data-act="say" data-slow="1" data-q="' + i + '">🐢 Yavaş</button>' +
        '<span class="hint">Her konuşmacı kendi sesiyle (kadın/erkek, yaş) okunur; ses çeşidi tarayıcıya bağlı, en iyisi Edge. Metin cevaptan sonra görünür.</span></div>';
    }
    if (q.type === 'cloze') return '<div class="q g-genis" id="q-' + i + '">' + top + '<div class="q-text"><strong>' + esc(q.title) + '</strong><br>' + fmt(q.q) + '</div>' + metinHtml(q, i) + '<div class="exp" hidden></div></div>';
    if (q.text) body += '<div class="reading">' + fmtBlock(q.text) + '</div>';
    body += '<div class="q-text">' + fmt(q.q) + '</div>';
    if (q.type === 'mc') {
      if (q.code) body += codeBlock(q.code);
      body += '<ul class="opts">' + q.opts.map(function (o, k) {
        return '<li><button type="button" class="opt" data-q="' + i + '" data-o="' + k + '"><span class="L">' + LETTERS[k] + '</span><span>' + fmt(o) + '</span></button></li>';
      }).join('') + '</ul>';
    } else if (q.type === 'open') {
      body += '<textarea class="open-in" data-q="' + i + '" rows="3" placeholder="Cevabını yaz (isteğe bağlı), sonra cevaba bak."></textarea>' +
        '<div class="q-actions"><button type="button" class="btn ghost" data-act="reveal" data-q="' + i + '">Cevabı göster</button></div>' +
        '<div class="open-model" hidden><div class="ans ok">Model cevap</div>' + fmtBlock(q.model) +
        '<div class="self"><span>Kendini puanla:</span>' +
        '<button type="button" class="btn" data-act="self" data-v="1" data-q="' + i + '">Bildim</button>' +
        '<button type="button" class="btn ghost" data-act="self" data-v="0" data-q="' + i + '">Bilemedim</button></div></div>';
    } else {
      body += codeWithBlanks(q, i);
      if (!exam) {
        body += '<div class="q-actions"><button type="button" class="btn" data-act="check" data-q="' + i + '">Kontrol et</button>' +
          '<span class="hint">veya Enter</span></div>';
      }
    }
    body += '<div class="exp" hidden></div>';
    return '<div class="q" id="q-' + i + '">' + top + body + '</div>';
  }

  var SECTION_NAMES = { mc: 'Test', fill: 'Boşluk doldurma', code: 'Kod tamamlama', open: 'Yazma', cloze: 'Metin doldurma' };

  function renderTest(id) {
    var t = TESTS.filter(function (x) { return x.id === id; })[0];
    if (!t) {
      app.innerHTML = '<a class="back" href="#test">← Testler</a><p class="empty">Test bulunamadı.</p>';
      return;
    }
    var qs = t.build();
    if (!qs.length) { app.innerHTML = '<a class="back" href="#test">← Testler</a><h1>' + esc(t.title) + '</h1><p class="empty">' + (t.id === 'yanlislar' ? 'Şu an yanlış listen boş. Testleri çözdükçe yanlış yaptığın sorular burada birikir.' : 'Bu testte soru yok.') + '</p>'; return; }
    if (t.random) markSeen(qs);
    S = {
      t: t, qs: qs,
      ans: qs.map(function (q) { return q.type === 'cloze' ? q.gaps.map(function () { return null; }) : q.type === 'code' ? q.blanks.map(function () { return ''; }) : (q.type === 'fill' ? '' : null); }),
      res: qs.map(function () { return null; }),
      submitted: false
    };

    var exam = t.mode === 'exam';
    var head = '<div class="test-head"><a class="back" href="#test">← Testler</a><h1>' + esc(t.title) + '</h1><div class="info">' +
      (exam ? '<span class="badge exam">Sınav modu</span><span>' + qs.length + ' soru · 100 puan · cevaplar sonda puanlanır</span>'
            : '<span>' + qs.length + ' soru · her soru anında kontrol edilir</span>') +
      '</div></div><div id="result"></div>';

    var body = '';
    var lastType = null;
    qs.forEach(function (q, i) {
      if (exam && secOf(q) !== lastType) {
        var idx = qs.map(function (x, k) { return secOf(x) === secOf(q) ? k : -1; }).filter(function (k) { return k >= 0; });
        var pts = idx.reduce(function (s, k) { return s + qPoints(qs[k]); }, 0);
        var range = idx.length > 1 ? 'Soru ' + (idx[0] + 1) + '–' + (idx[idx.length - 1] + 1) : 'Soru ' + (idx[0] + 1);
        var si0 = secInfo(secOf(q));
        body += '<div class="section-title"><h2>' + (si0 ? si0.name : SECTION_NAMES[q.type]) + '</h2><span class="sp">' + range + ' · ' + pts + ' puan</span></div>';
        lastType = secOf(q);
      }
      body += qHtml(q, i);
    });

    var bar = exam
      ? '<div class="progress" id="prog"><span id="prog-text"></span><span class="grow"></span><button type="button" class="btn" data-act="submit">Sınavı bitir</button></div>'
      : '<div class="progress" id="prog"><span id="prog-text"></span><span class="grow"></span><button type="button" class="btn ghost" data-act="retry">' + (t.random ? 'Yeni sorular' : 'Baştan') + '</button></div>';

    app.innerHTML = head + body + bar;
    updateProgress();
  }

  function answered(i) {
    var q = S.qs[i], a = S.ans[i];
    if (q.type === 'mc') return a !== null;
    if (q.type === 'cloze') return a.indexOf(null) < 0;
    if (q.type === 'fill') return normAns(a) !== '';
    if (q.type === 'open') return a !== null;
    return a.some(function (x) { return normAns(x) !== ''; });
  }

  function grade(i) { var r = grade0(i); logWrong(S.qs[i], r); return r; }
  function grade0(i) {
    var q = S.qs[i], a = S.ans[i];
    if (q.type === 'mc') { var ok = a === q.a; return { ok: ok, frac: ok ? 1 : 0, empty: a === null }; }
    if (q.type === 'fill') { var ok2 = matchAns(a, q.ans, q.cs); return { ok: ok2, frac: ok2 ? 1 : 0, empty: normAns(a) === '' }; }
    if (q.type === 'open') return { ok: a === true, frac: a === true ? 1 : 0, empty: a === null };
    var parts = q.type === 'cloze' ? q.gaps.map(function (g, k) { return a[k] === g.a; }) : q.blanks.map(function (b, k) { return matchAns(a[k], b.ans, b.cs); });
    var n = parts.filter(Boolean).length;
    return { ok: n === parts.length, parts: parts, frac: n / parts.length, empty: q.type === 'cloze' ? a.every(function (x) { return x === null; }) : !answered(i) };
  }

  // Soruda geçen komutların İngilizce açılımları, seçenekleri ve sembolleri
  // (window.CMD_NAMES / CMD_OPTS / SH_SYMBOLS varsa; şu an sadece Linux).
  function cmdNamesBox(q, chosen) {
    var names = window.CMD_NAMES;
    if (!names) return '';
    var opts = window.CMD_OPTS || {}, syms = window.SH_SYMBOLS || {};
    var has = function (o, k) { return o && Object.prototype.hasOwnProperty.call(o, k); };
    var texts = [];
    String(q.code || '').split('\n').forEach(function (l) { texts.push(l.replace(/#.*$/, '')); });
    var spans = [q.q, q.exp];
    if (q.type === 'mc') {
      spans.push(q.opts[q.a]);
      if (chosen !== null && chosen !== undefined && chosen !== q.a) { spans.push(q.opts[chosen]); if (q.why) spans.push(q.why[chosen]); }
    }
    spans.forEach(function (s) { (String(s || '').match(/`[^`]*`/g) || []).forEach(function (m) { texts.push(m.slice(1, -1)); }); });

    var items = [], keys = {};
    function add(key, html) { if (!keys[key]) { keys[key] = 1; items.push(html); } }
    function sym(k) { if (has(syms, k)) add('s:' + k, fmt(syms[k])); }
    function opt(cmd, t) {
      var d = (has(opts, cmd) && has(opts[cmd], t)) ? opts[cmd][t] : (has(opts['*'], t) ? opts['*'][t] : null);
      if (d) { add('o:' + cmd + t, '<code>' + esc(cmd + ' ' + t) + '</code> → <code>' + esc(t) + '</code> = ' + fmt(d)); return true; }
      return false;
    }

    texts.forEach(function (line) {
      var cmd = null, fresh = true;
      line.split(/\s+/).forEach(function (t) {
        if (!t) return;
        if (t === '|' || t === ';' || t === '&&' || t === '&') { sym(t); cmd = null; fresh = true; return; }
        if (/^(>>|>|<)/.test(t)) { sym(t.match(/^(>>|>|<)/)[1]); return; }
        if (/['"]/.test(t)) sym('quote');
        var w = t.replace(/^['"]+|['";:,]+$/g, '');
        if (has(names, w) && (fresh || cmd === 'sudo')) {
          add('c:' + w, '<code>' + esc(w) + '</code> = ' + fmt(names[w]));
          cmd = w; fresh = false; return;
        }
        fresh = false;
        if (cmd && (w.charAt(0) === '-' || (has(opts, cmd) && has(opts[cmd], w)))) {
          if (!opt(cmd, w) && /^-[a-zA-Z]{2,}$/.test(w)) w.slice(1).split('').forEach(function (c) { opt(cmd, '-' + c); });
          return;
        }
        if (w === '.' || w === '..' || w === '~') { sym(w); return; }
        if (/^\.\//.test(w)) sym('.');
        if (/^\.\.\//.test(w)) sym('..');
        if (/^~/.test(w)) sym('~');
        if (/^\//.test(w)) sym('/');
        if (/^%\d/.test(w)) sym('%N');
        if (/^\+\d/.test(w)) sym('+N');
        if (/\$[A-Za-z_]/.test(w)) sym('$');
        if (/\*/.test(w)) sym('*');
        // /proc/cpuinfo gibi yollardaki bilinen adlar
        w.split(/[^A-Za-z0-9_.]+/).forEach(function (p) {
          if (p && has(names, p) && /\//.test(w)) add('c:' + p, '<code>' + esc(p) + '</code> = ' + fmt(names[p]));
        });
      });
    });
    if (!items.length) return '';
    return '<div class="names"><b>Açılımı:</b><ul>' + items.slice(0, 10).map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></div>';
  }

  function showResult(i) {
    var q = S.qs[i], r = S.res[i], el = document.getElementById('q-' + i);
    if (!el) return;
    el.classList.add(r.ok ? 'is-ok' : 'is-bad');
    var res = el.querySelector('.res');
    if (r.parts) {
      var n = r.parts.filter(Boolean).length;
      res.textContent = n + '/' + r.parts.length + ' boşluk doğru' + (S.t.mode === 'exam' ? ' · ' + Math.round(qPoints(q) * r.frac) + ' puan' : '');
    } else {
      res.textContent = r.ok ? '✓ Doğru' : (r.empty ? '— Boş' : '✗ Yanlış');
      if (q.type === 'open' && !r.empty) res.textContent = r.ok ? '✓ Bildim' : '✗ Bilemedim';
    }
    res.className = 'res ' + (r.ok ? 'ok' : 'bad');

    var exp = '';
    if (q.type === 'mc') {
      el.querySelectorAll('.opt').forEach(function (b) {
        var k = +b.dataset.o;
        b.disabled = true;
        b.classList.remove('sel');
        if (k === q.a) b.classList.add('right');
        else if (k === S.ans[i]) b.classList.add('wrong');
      });
      exp = '<div class="ans ' + (r.ok ? 'ok' : 'bad') + '">' + (r.ok ? 'Doğru.' : 'Doğru cevap: ' + LETTERS[q.a]) + '</div>' + fmt(q.exp);
      var ch = S.ans[i];
      if (!r.ok && ch !== null && q.why && q.why[ch]) {
        exp += '<div class="why"><b>Senin cevabın (' + LETTERS[ch] + '):</b> ' + fmt(q.why[ch]) + '</div>';
      }
    } else if (q.type === 'fill') {
      var inp = el.querySelector('input.blank');
      inp.disabled = true;
      inp.classList.add(r.ok ? 'ok' : 'bad');
      exp = '<div class="ans ' + (r.ok ? 'ok' : 'bad') + '">' + (r.ok ? 'Doğru.' : 'Doğru cevap: <code>' + esc(q.ans[0]) + '</code>') + '</div>' + fmt(q.exp);
      var typed = normAns(S.ans[i]);
      if (!r.ok && q.whyFill && q.whyFill[typed]) {
        exp += '<div class="why"><b>Senin cevabın (<code>' + esc(typed) + '</code>):</b> ' + fmt(q.whyFill[typed]) + '</div>';
      }
    } else if (q.type === 'open') {
      var ta = el.querySelector('.open-in');
      if (ta) ta.disabled = true;
      var om = el.querySelector('.open-model');
      if (om) om.remove();
      exp = '<div class="ans ' + (r.ok ? 'ok' : 'bad') + '">' + (r.empty ? 'Puanlanmadı. Model cevap:' : (r.ok ? 'Bildin.' : 'Bilemedin. Model cevap:')) + '</div>' + fmtBlock(q.model);
    } else if (q.type === 'cloze') {
      metinOdak(el, -1);
      q.gaps.forEach(function (g, k) { metinIsaret(q, S.ans[i], k, el); });
      var yan = r.parts.map(function (p, k) { return p ? 0 : k + 1; }).filter(Boolean);
      exp = '<div class="ans ' + (r.ok ? 'ok' : 'bad') + '">' + (r.ok ? 'Bütün boşluklar doğru.' : 'Tekrar bak: ' + yan.join(', ') + '. boşluk') + '</div>Doğru kelimeler metinde kalın; gerekçeler şıkların altında.';
    } else {
      el.querySelectorAll('input.blank').forEach(function (inp2) {
        var k = +inp2.dataset.b;
        inp2.disabled = true;
        inp2.classList.add(r.parts[k] ? 'ok' : 'bad');
      });
      exp = '<ol>' + q.exps.map(function (e, k) {
        var mine = normAns(S.ans[i][k]);
        return '<li><span class="' + (r.parts[k] ? 'mark-ok">✓' : 'mark-bad">✗') + '</span> ' + fmt(e) +
          (!r.parts[k] ? ' <span class="hint">(senin cevabın: ' + (mine ? '<code>' + esc(mine) + '</code>' : 'boş') + ')</span>' : '') + '</li>';
      }).join('') + '</ol>' + (q.note ? '<p style="margin:8px 0 0">' + fmt(q.note) + '</p>' : '');
    }
    if (q.listen) exp += '<div class="transcript"><b>Dinleme metni:</b>' + fmtBlock(q.listen) + '</div>';
    exp += cmdNamesBox(q, q.type === 'mc' ? S.ans[i] : null);
    var rules = window.TOPIC_RULES || {};
    if (!r.ok && q.topic && rules[q.topic]) {
      exp += '<div class="rule"><b>Kural · ' + esc(topicTitle(q.topic)) + ':</b> ' + fmt(rules[q.topic]) + '</div>';
    }
    var box = el.querySelector('.exp');
    box.innerHTML = exp;
    box.hidden = false;
    var act = el.querySelector('.q-actions');
    if (act) act.remove();
  }

  function checkQuestion(i) {
    if (S.res[i]) return;
    S.res[i] = grade(i);
    showResult(i);
    updateProgress();
  }

  function updateProgress() {
    var el = document.getElementById('prog-text');
    if (!el || !S) return;
    if (S.t.mode === 'exam') {
      var n = S.qs.filter(function (q, i) { return answered(i); }).length;
      el.textContent = 'Cevaplanan: ' + n + ' / ' + S.qs.length;
      return;
    }
    var done = S.res.filter(Boolean);
    var ok = done.filter(function (r) { return r.ok; }).length;
    var left = S.qs.length - done.length;
    var html = '<span class="ok">Doğru ' + ok + '</span> · <span class="bad">Yanlış ' + (done.length - ok) + '</span> · Kalan ' + left;
    if (left === 0) {
      var earned = S.res.reduce(function (s, r) { return s + r.frac; }, 0);
      var pct = Math.round(100 * earned / S.qs.length);
      html = '<span class="done">Bitti: %' + pct + '</span> · <span class="ok">Doğru ' + ok + '</span> · <span class="bad">Yanlış ' + (done.length - ok) + '</span>';
      if (!S.saved) { saveBest(S.t.id, pct); S.saved = true; }
    }
    el.innerHTML = html;
  }

  function submitExam() {
    if (S.submitted) return;
    var empty = S.qs.filter(function (q, i) { return !answered(i); }).length;
    if (empty > 0 && !window.confirm(empty + ' soru boş. Yine de bitirilsin mi?')) return;
    S.submitted = true;
    S.qs.forEach(function (q, i) { S.res[i] = grade(i); showResult(i); });

    var sec = {}, order = [];
    var wrong = [];
    S.qs.forEach(function (q, i) {
      var p = qPoints(q), k = secOf(q);
      if (!sec[k]) { sec[k] = [0, 0]; order.push(k); }
      sec[k][0] += p * S.res[i].frac;
      sec[k][1] += p;
      if (!S.res[i].ok) wrong.push(i);
    });
    var total = Math.round(order.reduce(function (s, k) { return s + sec[k][0]; }, 0));
    saveBest(S.t.id, total);

    var rows = order.map(function (k) {
      var got = Math.round(sec[k][0]), max = sec[k][1], si1 = secInfo(k);
      return '<div class="row"><span>' + (si1 ? si1.name : SECTION_NAMES[k]) + '</span><div class="bar"><span style="width:' + Math.round(100 * got / max) + '%"></span></div>' +
        '<span class="v">' + got + ' / ' + max + '</span></div>';
    }).join('');

    var wl = wrong.length
      ? '<div class="wrong-list">Gözden geçir: ' + wrong.map(function (i) { return '<a href="javascript:void 0" data-scroll="' + i + '">' + (i + 1) + '</a>'; }).join('') + '</div>'
      : '<div class="wrong-list">Hepsi doğru.</div>';

    document.getElementById('result').innerHTML = '<div class="result"><div class="score">' + total + ' <small>/ 100</small></div>' +
      '<div class="rows">' + rows + '</div>' + wl +
      '<div class="actions"><button type="button" class="btn" data-act="retry">' + (S.t.random ? 'Yeni rastgele final' : 'Tekrar çöz') + '</button>' +
      '<a class="btn ghost" href="#test">Testlere dön</a></div></div>';

    var prog = document.getElementById('prog');
    if (prog) prog.remove();
    window.scrollTo(0, 0);
  }

  /* ---------- Olaylar ---------- */
  app.addEventListener('click', function (e) {
    var opt = e.target.closest('.opt');
    if (opt && S) {
      var i = +opt.dataset.q, k = +opt.dataset.o;
      if (S.res[i]) return;
      S.ans[i] = k;
      if (S.t.mode === 'exam') {
        document.querySelectorAll('#q-' + i + ' .opt').forEach(function (b) { b.classList.toggle('sel', +b.dataset.o === k); });
        updateProgress();
      } else {
        checkQuestion(i);
      }
      return;
    }
    var gs = e.target.closest('.g-sik, .g-bos');
    if (gs && S) {
      if (gs.classList.contains('g-sik')) metinSec(+gs.dataset.gq, +gs.dataset.gk, +gs.dataset.go);
      else if (!S.res[+gs.dataset.gq]) {
        var kart = document.getElementById('q-' + gs.dataset.gq), sat = kart.querySelector('li[data-gk="' + gs.dataset.gk + '"]');
        metinOdak(kart, +gs.dataset.gk); sat.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        var ilkSik = sat.querySelector('.g-sik:not(:disabled)'); if (ilkSik) ilkSik.focus({ preventScroll: true });
      }
      return;
    }
    var act = e.target.closest('[data-act]');
    if (act && S) {
      var a = act.dataset.act;
      if (a === 'say') { var sq = S.qs[+act.dataset.q]; say(sq.listen, act.dataset.slow, sq.voices); return; }
      if (a === 'check') checkQuestion(+act.dataset.q);
      else if (a === 'reveal') {
        var qi = +act.dataset.q, card = document.getElementById('q-' + qi);
        card.querySelector('.open-model').hidden = false;
        act.parentNode.remove();
      } else if (a === 'self') {
        var si = +act.dataset.q;
        if (S.res[si]) return;
        S.ans[si] = act.dataset.v === '1';
        if (S.t.mode === 'exam') {
          document.querySelectorAll('#q-' + si + ' [data-act="self"]').forEach(function (b) { b.classList.toggle('ghost', b !== act); });
          updateProgress();
        } else checkQuestion(si);
      }
      else if (a === 'submit') submitExam();
      else if (a === 'retry') { renderTest(S.t.id); window.scrollTo(0, 0); }
      return;
    }
    var sc = e.target.closest('[data-scroll]');
    if (sc) {
      e.preventDefault();
      var q = document.getElementById('q-' + sc.dataset.scroll);
      if (q) q.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    // Tekrar sayfasında aynı bölüme tekrar tıklanınca da kaydır
    var link = e.target.closest('a[href^="#tekrar/"]');
    if (link && current === 'tekrar') {
      e.preventDefault();
      var href = link.getAttribute('href');
      history.replaceState(null, '', href);
      scrollToSection(href.split('/')[1]);
    }
  });

  app.addEventListener('input', function (e) {
    var el = e.target;
    if (!el.matches('input.blank') || !S) return;
    var i = +el.dataset.q, b = +el.dataset.b;
    if (S.qs[i].type === 'code') S.ans[i][b] = el.value; else S.ans[i] = el.value;
    el.style.width = Math.max(6, el.value.length + 2) + 'ch';
    updateProgress();
  });

  // Metin doldurmada klavye: A–C ya da 1–3 sıradaki boşluğun şıkkını seçer (diğer sorularda bunu canli.js yapar)
  document.addEventListener('keydown', function (e) {
    if (!S || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || (e.target.matches && e.target.matches('input, textarea, select')) || document.querySelector('.sk-ov.open')) return;
    var kart = app.querySelector('.q.simdi'); if (!kart || !kart.querySelector('.g-siklar')) return;
    var j = 'abc'.indexOf(e.key.toLowerCase()); if (j < 0) j = '123'.indexOf(e.key); if (j < 0) return;
    var bos = [].filter.call(kart.querySelectorAll('.g-siklar li'), function (l) { return !l.querySelector('.g-sik.sel, .g-sik:disabled'); });
    var li = kart.querySelector('.g-siklar li.simdi') || bos[0], b = li && li.querySelectorAll('.g-sik')[j];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });

  app.addEventListener('keydown', function (e) {
    var el = e.target;
    if (e.key !== 'Enter' || !el.matches('input.blank') || !S) return;
    e.preventDefault();
    var i = +el.dataset.q;
    var inputs = Array.prototype.slice.call(app.querySelectorAll('input.blank:not(:disabled)'));
    var pos = inputs.indexOf(el);
    if (S.t.mode === 'exam') {
      if (inputs[pos + 1]) inputs[pos + 1].focus();
      return;
    }
    var next = inputs[pos + 1];
    if (S.qs[i].type === 'code' && next && +next.dataset.q === i) { next.focus(); return; }
    checkQuestion(i);
  });

  /* ---------- Tema ---------- */
  document.getElementById('themeBtn').addEventListener('click', function () {
    var root = document.documentElement;
    var cur = root.getAttribute('data-theme') || (C.defaultTheme ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(C.themeKey || 'phpvize-theme', next); } catch (e) { /* yok say */ }
  });

  /* ---------- Yönlendirme ---------- */
  var current = null;
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    var parts = h.split('/');
    var page = parts[0], arg = parts[1];
    if (window.PRATIK.dur) window.PRATIK.dur();
    var PR = { cekimler: 'cekimler', oyun: 'cekimler', kart: 'kelimeler' };
    if (PR[page] || page === 'oyun') {
      setTab(page === 'oyun' ? window.PRATIK.sekme(arg) : PR[page]); current = page; S = null;
      window.PRATIK[page](app, arg); window.scrollTo(0, 0);
      return;
    }
    if (page === 'kelimeler' && window.WORDS) {
      WF.q = arg || '';
      setTab('kelimeler'); current = 'kelimeler'; S = null;
      renderWords(); window.scrollTo(0, 0);
      return;
    }
    if (page === 'test') {
      setTab('test');
      current = 'test';
      if (arg) renderTest(arg); else { S = null; renderTestList(); }
      window.scrollTo(0, 0);
      return;
    }
    if (C.noReview) { location.replace('#test'); return; }
    setTab('tekrar');
    S = null;
    if (current !== 'tekrar') {
      renderReview();
      current = 'tekrar';
      window.scrollTo(0, 0);
    }
    if (arg) scrollToSection(arg);
  }
  window.PRATIK.kur({ esc: esc, fmt: fmt, say: say, shuffle: shuffle, dersMi: dersMi, plForm: plForm });
  window.addEventListener('hashchange', route);
  route();
})();
