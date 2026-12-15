/* Arama dizini + sesli okuma: PhpVize tabanlı siteler */
(function () {
  var C = window.COURSE || {}, T = window.TOPICS || [], TQ = window.TOPIC_QUESTIONS || {}, EX = window.EXAMS || [], TR = window.TRAPS || [];
  var B = StudyKit.blocks, rev = !C.noReview && T.some(function (t) { return t.blocks && t.blocks.length; }), parts = C.topicParts || 1;
  var speak = [];
  if (window.WORDS) speak.push({ sel: 'td[data-say]', lang: 'de-DE', text: function (el) { return el.dataset.say; } });
  StudyKit.init({
    speak: speak.length ? speak : null,
    index: function () {
      var out = [], seen = {};
      T.forEach(function (t, i) {
        out.push({ k: 'Konu', t: (i + 1) + '. ' + t.title, s: (t.src ? t.src + ' · ' : '') + B(t.blocks), h: rev ? '#tekrar/' + t.id : '#test/konu-' + t.id + (parts > 1 ? '-1' : ''), w: -2 });
      });
      if (rev) TR.forEach(function (x) { out.push({ k: 'Tuzak', t: x.t, h: '#tekrar/tuzaklar', w: -1 }); });
      function addQ(q, h) {
        var key = (q.q || q.title || '') + '|' + (q.code || '');
        if (seen[key]) return; seen[key] = 1;
        out.push({ k: 'Soru', t: q.q || q.title || '', s: [q.code, (q.opts || []).join(' · '), q.exp].filter(Boolean).join(' '), h: h });
      }
      Object.keys(TQ).forEach(function (tid) {
        var all = TQ[tid], size = Math.ceil(all.length / parts);
        all.forEach(function (q, i) { addQ(q, '#test/konu-' + tid + (parts > 1 ? '-' + (Math.floor(i / size) + 1) : '')); });
      });
      EX.forEach(function (e) {
        out.push({ k: 'Test', t: e.title, s: e.desc || '', h: '#test/' + e.id, w: -1 });
        (e.questions || []).forEach(function (q) { addQ(q, '#test/' + e.id); });
      });
      (window.WORDS || []).forEach(function (w) {
        out.push({ k: 'Kelime', t: (w.a ? w.a + ' ' : '') + w.w, s: (w.p ? 'Çoğul: ' + w.p + ' · ' : '') + w.t, h: '#kelimeler/' + encodeURIComponent(w.w) });
      });
      (window.OZET || []).forEach(function (t) {
        out.push({ k: 'Özet', t: t.title, s: t.tanim + ' ' + t.maddeler.join(' ') + ' ' + t.kodlar.map(function (x) { return x.k; }).join(' '), h: '#ozet/' + t.id, w: -1 });
      });
      if (window.OZET_ONEMLI && !window.OZET_FINAL) out.push({ k: 'Özet', t: '! ÖNEMLİ !: hocanın tahtası', s: window.OZET_ONEMLI.cesit.concat(window.OZET_ONEMLI.temel).map(function (r) { return r.join(' '); }).join(' '), h: '#onemli', w: -1 });
      (window.OZET_FINAL || []).forEach(function (f, i) { out.push({ k: 'Final', t: 'Final tahtası: ' + f.t, s: (f.m || []).join(' '), h: '#onemli/' + (i + 1), w: -1 }); });
      (window.OZET_FINAL ? [] : (window.OZET_NOTLAR || [])).forEach(function (n) { out.push({ k: 'Not', t: 'Ders notu: ' + n.t, s: n.m.join(' ') + ' ' + (n.k || ''), h: '#onemli', w: -1 }); });
      var Y = window.YAZILI;
      if (Y) Y.sorular.forEach(function (q) {
        var d = Y.denemeler.filter(function (x) { return x.ids.indexOf(q.id) !== -1; })[0];
        out.push({ k: 'Yazılı', t: q.q, s: q.cevap.join(' '), h: '#yazili/' + (d ? d.id : ''), w: -1 });
      });
      return out;
    }
  });
})();
