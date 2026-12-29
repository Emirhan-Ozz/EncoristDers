/* GER101: Çekimler sekmesi, oyunlar ve kelime kartları. app.js'ten önce yüklenir; app.js kur() ile yardımcıları verir ve
   #cekimler, #oyun/<ad>, #kart adreslerinde ilgili ekranı çağırır. Rekorlar ve bilinen kelimeler yalnız bu tarayıcıda durur. */
window.PRATIK = (function () {
  'use strict';
  var A, KOK, V = window.VERBS, KISI = window.KISI, U = window.URET, P = { ders: 'f' }, tus = null, zaman = 0;
  function al(k, bos) { try { return JSON.parse(localStorage.getItem(k)) || bos; } catch (e) { return bos; } }
  function yaz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* yok say */ } }
  function rast(a) { return a[Math.floor(Math.random() * a.length)]; }
  P.kur = function (y) { A = y; };
  P.dur = function () { clearTimeout(zaman); tus = null; if (window.speechSynthesis) window.speechSynthesis.cancel(); };
  document.addEventListener('keydown', function (e) {
    if (!tus || e.ctrlKey || e.metaKey || e.altKey || e.repeat || (e.target.matches && e.target.matches('input, textarea, select')) || document.querySelector('.sk-ov.open')) return;
    if ((e.key === ' ' || e.key === 'Enter') && e.target.closest && e.target.closest('a, .g-say')) return;
    if (tus(e.key)) e.preventDefault();
  });
  P.baglantilar = function (l) {
    return '<nav class="g-yol" aria-label="Alıştırmalar">' + l.map(function (x) { return '<a href="' + x[0] + '"><b>' + x[1] + '</b><span>' + x[2] + '</span></a>'; }).join('') + '</nav>';
  };
  function segHtml(id, l, secili) { return '<div class="seg" id="' + id + '">' + l.map(function (x) { return '<button type="button" data-v="' + x[0] + '" class="' + (String(secili) === String(x[0]) ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
  function segBagla(id, f) {
    document.getElementById(id).addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); f(b.dataset.v);
    });
  }
  function ders(v) { return v === 'f' ? v : +v; }
  function sade(s) { return String(s).toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ç/g, 'c'); }

  /* ================= Çekimler ================= */
  var F = { gorunum: 'kart', l: 'f', tur: 'hepsi', q: '', gizle: false };
  var TUR = { d: 'düzenli çekim', v: 'ünlü değişir', t: 'ayrılan', m: 'modal', u: 'düzensiz' };
  function desen(v) { if (!v.degisir) return ''; var f = v.f[2]; return /ä/.test(f) ? 'a → ä' : /ie/.test(f) ? 'e → ie' : 'e → i'; }
  function vurgu(v, i) {
    var f = v.f[i], pre = '';
    if (v.pre || / /.test(f)) { pre = ' <u>' + A.esc(f.slice(f.indexOf(' ') + 1)) + '</u>'; f = f.slice(0, f.indexOf(' ')); }
    if (v.degisir && (i === 1 || i === 2)) {
      var k = v.f[0].split(' ')[0].replace(/e$/, ''), a = 0; while (a < k.length && f[a] === k[a]) a++;
      var m = /^(ie|imm|ä|i)/.exec(f.slice(a)); m = m ? m[0].length : 1;
      return A.esc(f.slice(0, a)) + '<mark>' + A.esc(f.substr(a, m)) + '</mark>' + A.esc(f.slice(a + m)) + pre;
    }
    var g = v.f[0].replace(/e$/, ''); /* arbeit-e-st: araya giren e */
    if (v.tur !== 'm' && v.tur !== 'u' && (i === 1 || i === 2 || i === 4) && f.indexOf(g + 'e') === 0) return A.esc(g) + '<mark>e</mark>' + A.esc(f.slice(g.length + 1)) + pre;
    return A.esc(f) + pre;
  }
  function kalip(v) { return /n$/.test(v.p) ? '… en' : '… t'; }
  function kisiSes(i) { return ['ich', 'du', 'er', 'wir', 'ihr', 'sie'][i]; }
  function suz() {
    var q = sade(F.q.trim());
    return V.filter(function (v) {
      if (q) return sade(v.inf + ' ' + v.t + ' ' + v.p + ' ' + v.f.join(' ')).indexOf(q) >= 0;
      if (!A.dersMi(v, F.l)) return false;
      return F.tur === 'hepsi' || (F.tur === 'sein' ? v.aux === 'sein' : F.tur === 'v' ? v.degisir : F.tur === 'kitap' ? v.k : v.tur === F.tur);
    });
  }
  function fiilKart(v) {
    var h = F.gizle ? ' hid' : '';
    return '<article class="g-fiil"><header><button type="button" class="g-say" data-say="' + A.esc(v.inf) + '" title="Dinle">' + A.esc(v.pre ? v.pre + '|' + v.inf.slice(v.pre.length) : v.inf) + '</button><span>' + A.esc(v.t) + '</span></header>' +
      '<div class="g-cek">' + (v.es ? [2] : [0, 3, 1, 4, 2, 5]).map(function (i) {
        return '<div><i>' + (v.es ? 'es' : KISI[i]) + '</i><b class="g-form' + h + '" data-say="' + A.esc((v.es ? 'es' : kisiSes(i)) + ' ' + v.f[i]) + '">' + vurgu(v, i) + '</b></div>';
      }).join('') + '</div>' +
      (v.p ? '<div class="g-per"><i>Perfekt</i><b class="g-form' + h + '" data-say="' + (v.es ? 'es ' : 'er ') + (v.aux === 'sein' ? 'ist ' : 'hat ') + A.esc(v.p) + '"><em class="' + v.aux + '">' + (v.aux === 'sein' ? 'ist' : 'hat') + '</em> ' + A.esc(v.p) + '</b><span>' + kalip(v) + '</span></div>' : '<div class="g-per"><i>Asıl fiil</i><b>mastar, en sonda</b></div>') +
      '<footer>' + (desen(v) ? '<span class="g-et v">' + desen(v) + '</span>' : '') + (v.tur !== 'v' ? '<span class="g-et ' + v.tur + '">' + TUR[v.tur] + '</span>' : '') + (v.aux === 'sein' ? '<span class="g-et s">sein ile</span>' : '') + '<span class="g-ders">L' + v.l + '</span></footer>' +
      (v.n ? '<p class="hint">' + A.esc(v.n) + '</p>' : '') + '</article>';
  }
  function perfektListe(l) {
    var G = [['sein ile (hareket, bleiben, aufstehen)', function (v) { return v.aux === 'sein'; }],
      ['haben + ge…t (gehabt, gewusst, gekannt ve gebracht da bu biçimdedir)', function (v) { return !v.pre && /^ge.*t$/.test(v.p); }],
      ['haben + ge…en (düzensiz, ezber)', function (v) { return !v.pre && /^ge.*n$/.test(v.p) && v.inf !== 'gefallen'; }],
      ['haben + önek + ge … (ayrılanlar)', function (v) { return !!v.pre; }],
      ['haben, ge- almayanlar (-ieren, be-, ver-, ge-)', function () { return true; }]], kalan = l.filter(function (v) { return v.p; });
    return G.map(function (g) {
      var b = kalan.filter(g[1]); kalan = kalan.filter(function (v) { return b.indexOf(v) < 0; }); if (!b.length) return '';
      b.sort(function (x, y) { return (y.k ? 1 : 0) - (x.k ? 1 : 0); });
      return '<section class="card wcard"><h2>' + g[0] + ' <small>(' + b.length + ')</small></h2><div class="tbl-wrap"><table class="words"><thead><tr><th>Mastar</th><th>Perfekt (er / es …)</th><th>Türkçe</th></tr></thead><tbody>' + b.map(function (v) {
        var ist = v.aux === 'sein' ? 'ist' : 'hat';
        return '<tr><td class="de" data-say="' + A.esc(v.inf) + '"><b>' + A.esc(v.inf) + '</b></td><td class="g-pt' + (F.gizle ? ' hid' : '') + '">' + (v.es ? 'es ' : 'er ') + '<em class="' + v.aux + '">' + ist + '</em> <b>' + A.esc(v.p) + '</b>' + (v.k ? ' <span class="g-yildiz" title="Kitapta geçiyor">★</span>' : '') + '</td><td class="tr">' + A.esc(v.t) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
    }).join('');
  }
  var TABLO = [
    ['Artikeller: Nominativ ve Akkusativ', ['', 'maskulin', 'neutral', 'feminin', 'çoğul'], [
      ['**Nominativ** (kim, ne?)', 'der · ein · kein', 'das · ein · kein', 'die · eine · keine', 'die · – · keine'],
      ['**Akkusativ** (kimi, neyi?)', '**den · einen · keinen**', 'das · ein · kein', 'die · eine · keine', 'die · – · keine'],
      ['örnek', 'Ich nehme **den** Salat.', 'Ich nehme das Brot.', 'Ich nehme die Suppe.', 'Ich nehme die Pommes.']], 'Yalnız maskulin değişir: sona **-en** gelir. haben, nehmen, möchte, kaufen, brauchen, suchen, finden, es gibt → Akkusativ. sein → Nominativ.'],
    ['Zamirler ve iyelik', ['zamir', 'sein', 'haben', 'iyelik (der/das · die/çoğul)', '„gefällt …“'], [
      ['ich (ben)', 'bin', 'habe', 'mein · meine', 'mir'], ['du (sen)', 'bist', 'hast', 'dein · deine', 'dir'], ['er / es / sie (o)', 'ist', 'hat', '', ''],
      ['wir (biz)', 'sind', 'haben', '', ''], ['ihr (siz, samimi)', 'seid', 'habt', '', ''], ['Sie (siz, resmî)', 'sind', 'haben', 'Ihr · Ihre', 'Ihnen'], ['sie (onlar)', 'sind', 'haben', '', '']], 'Akkusativ’de iyelik de **-en** alır: Ich suche **meinen** Stuhl. Eşyada: der → **er**, das → **es**, die → **sie**.'],
    ['Artikel ipuçları', ['artikel', 'hangi kelimeler', 'örnek'], [
      ['**der**', 'günler, gün bölümleri, çoğu mevsim adı (istisna: das Frühjahr), yönler, hava', 'der Montag, der Abend (ama **die** Nacht), der Sommer, der Norden, der Regen'],
      ['**der**', 'erkek kişiler, çoğu **-er**', 'der Vater, der Freund, der Hamburger, der Terminkalender (ama **das** Zimmer, **die** Butter)'],
      ['**die**', '**-ung, -ion, -in, -ät, -ur, -keit, -heit**', 'die Wohnung, die Präsentation, die Freundin, die Temperatur, die Möglichkeit'],
      ['**die**', 'çoğu **-e**', 'die Woche, die Reise, die Gitarre (ama **der** Käse, **das** Ende)'],
      ['**das**', '**-chen**, çoğu yabancı kelime, isimleşmiş fiil', 'das Brötchen, das Radio, das Kino, das Hobby, das Lesen'],
      ['**son kelime**', 'bileşik isimde artikel sondan gelir', '**der** Bericht → **der** Wetterbericht, **die** Karte → **die** Speisekarte']], 'İpuçları istisnalı; kelimeyi artikeliyle ezberle.'],
    ['Çoğul kalıpları', ['ek', 'örnek'], [
      ['**-e / ¨e**', 'der Tag → die Tage · der Ausflug → die Ausfl**ü**ge · die Nacht → die N**ä**chte'], ['**-(e)n**', 'die Woche → die Wochen · die Uhr → die Uhren · die Freundin → die Freundin**nen**'],
      ['**-er / ¨er**', 'das Kind → die Kinder · das Fahrrad → die Fahrr**ä**der · das Kaufhaus → die Kaufh**ä**user'], ['**-s**', 'das Hobby → die Hobbys · das Auto → die Autos · der Tipp → die Tipps'],
      ['**– / ¨**', 'der Reifen → die Reifen · der Hamburger → die Hamburger · der Apfel → die **Ä**pfel'], ['**özel**', 'das Museum → die Mus**een** · der Bus → die Bus**se**']], 'Çoğulda artikel hep **die**.'],
    ['Düzenli fiil ekleri', ['kişi', 'ek', 'machen', 'arbeiten (kök -t/-d)', 'heißen (kök -ß/-s/-z)'], [
      ['ich', '**-e**', 'mach**e**', 'arbeit**e**', 'heiß**e**'], ['du', '**-st**', 'mach**st**', 'arbeit**est**', 'heiß**t**'], ['er / es / sie', '**-t**', 'mach**t**', 'arbeit**et**', 'heiß**t**'],
      ['wir', '**-en**', 'mach**en**', 'arbeit**en**', 'heiß**en**'], ['ihr', '**-t**', 'mach**t**', 'arbeit**et**', 'heiß**t**'], ['sie / Sie', '**-en**', 'mach**en**', 'arbeit**en**', 'heiß**en**']], '-eln / -ern fiilleri: ich wander**e**, wir wander**n**.']
  ];
  function ciz() {
    var k = document.getElementById('g-liste'), l = suz(), sz = document.getElementById('g-suz');
    sz.hidden = F.gorunum === 'tablo';
    if (F.gorunum === 'tablo') {
      k.innerHTML = TABLO.map(function (t) {
        return '<section class="card"><h2>' + t[0] + '</h2><div class="tbl-wrap"><table><thead><tr>' + t[1].map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + t[2].map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + A.fmt(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><p class="hint">' + A.fmt(t[3]) + '</p></section>';
      }).join(''); return;
    }
    k.innerHTML = '<p class="hint">' + l.length + ' fiil' + (F.q.trim() ? ' (bütün derslerde)' : '') + (F.gorunum === 'perfekt' ? ' · ★ = Partizip’i kitapta geçiyor, önce bunları ezberle' : ' · tıkla, Almanca söylensin') + '</p>' +
      (!l.length ? '<p class="empty">Eşleşen fiil yok.</p>' : F.gorunum === 'perfekt' ? perfektListe(l) : '<div class="g-fiiller">' + l.map(fiilKart).join('') + '</div>');
  }
  P.cekimler = function (app, arg) {
    if (arg) { F.q = arg; F.gorunum = 'kart'; } else F.q = '';
    app.innerHTML = '<header class="kapak"><h1>Çekimler</h1><p class="lead">Kitaptaki ' + V.length + ' fiil: altı kişide çekim, <b>haben / sein</b> ve Partizip II. Değişen harfler renkli. Finalin boşluk doldurma bölümü buradan çıkar.</p></header>' +
      P.baglantilar([['#oyun/cekim', 'Çekim oyunu', 'du + fahren → ?'], ['#oyun/partizip', 'Partizip oyunu', 'trinken → getrunken'], ['#oyun/aux', 'haben mi, sein mı?', 'İki tuş, hızlı tur'], ['#oyun/akkusativ', 'Akkusativ oyunu', 'der mi, den mi?'], ['#oyun/saat', 'Saat oyunu', 'Wie spät ist es?'], ['#test/cekim-yaz', 'Yazarak çekim', '20 boşluk']]) +
      segHtml('g-gor', [['kart', 'Çekim kartları'], ['perfekt', 'Perfekt listesi'], ['tablo', 'Artikel, zamir, çoğul tabloları']], F.gorunum) +
      '<div class="wfilters" id="g-suz">' + segHtml('g-l', [['f', 'Vize sonrası (5–7)'], [0, 'Hepsi'], [1, 'Lektion 1'], [2, 'Lektion 2'], [3, 'Lektion 3'], [4, 'Lektion 4'], [5, 'Lektion 5'], [6, 'Lektion 6'], [7, 'Lektion 7']], F.l) +
      segHtml('g-t', [['hepsi', 'Her tür'], ['v', 'Ünlüsü değişen'], ['t', 'Ayrılan'], ['m', 'Modal'], ['u', 'Düzensiz'], ['sein', 'Perfekt’i sein ile'], ['kitap', '★ Partizip’i kitapta']], F.tur) +
      '<div class="wrow"><input id="g-q" type="search" placeholder="Fiil ara (Almanca veya Türkçe)…" value="' + A.esc(F.q) + '" autocomplete="off"><label><input type="checkbox" id="g-g"' + (F.gizle ? ' checked' : '') + '> Çekimleri gizle (tıklayınca açılır)</label></div></div><div id="g-liste"></div>';
    segBagla('g-gor', function (v) { F.gorunum = v; ciz(); }); segBagla('g-l', function (v) { F.l = ders(v); ciz(); }); segBagla('g-t', function (v) { F.tur = v; ciz(); });
    document.getElementById('g-q').addEventListener('input', function () { F.q = this.value; ciz(); });
    document.getElementById('g-g').addEventListener('change', function () { F.gizle = this.checked; ciz(); });
    document.getElementById('g-liste').addEventListener('click', function (e) { var h = e.target.closest('.g-form.hid'); if (h) { h.classList.remove('hid'); e.stopPropagation(); } });
    ciz();
  };

  /* ================= Oyunlar ================= */
  var W = window.WORDS, ART = ['der', 'die', 'das'];
  function isim(w) { return ART.indexOf(w.a) >= 0 && !w.pl; }
  function deste(f) { var l = W.filter(f), s = A.shuffle(l.filter(function (w) { return A.dersMi(w, 'f'); })), i = A.shuffle(l.filter(function (w) { return !A.dersMi(w, 'f'); })), o = []; while (s.length || i.length) { o = o.concat(s.splice(0, 2), i.splice(0, 1)); } return o; }
  function umlaut(w) { var m = /^(.*)(au|a|o|u)([^aou]*)$/.exec(w); return m ? m[1] + { au: 'äu', a: 'ä', o: 'ö', u: 'ü' }[m[2]] + m[3] : w; }
  var SAYI = ['zwölf', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
  function saatSoz(h, m) {
    h = ((h - 1) % 12 + 12) % 12 + 1; var s = SAYI[h % 12], n = SAYI[(h + 1) % 12];
    return { 0: (h === 1 ? 'ein' : s) + ' Uhr', 5: 'fünf nach ' + s, 10: 'zehn nach ' + s, 15: 'Viertel nach ' + s, 20: 'zwanzig nach ' + s, 25: 'fünf vor halb ' + n, 30: 'halb ' + n, 35: 'fünf nach halb ' + n, 40: 'zwanzig vor ' + n, 45: 'Viertel vor ' + n, 50: 'zehn vor ' + n, 55: 'fünf vor ' + n }[m];
  }
  P.saatSoz = saatSoz;
  function saatCiz(h, m) {
    var c = ''; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6, x = Math.sin(a), y = -Math.cos(a); c += '<text x="' + (60 + 42 * x).toFixed(1) + '" y="' + (60 + 42 * y + 4).toFixed(1) + '">' + (i || 12) + '</text>'; }
    function el(der, u, k) { return '<line x1="60" y1="60" x2="' + (60 + u * Math.sin(der * Math.PI / 180)).toFixed(1) + '" y2="' + (60 - u * Math.cos(der * Math.PI / 180)).toFixed(1) + '" class="' + k + '"/>'; }
    return '<svg class="g-saat" viewBox="0 0 120 120" role="img" aria-label="Saat ' + h + '.' + (m < 10 ? '0' : '') + m + '"><circle cx="60" cy="60" r="56"/>' + c + el(h * 30 + m / 2, 24, 'a') + el(m * 6, 36, 'y') + '<circle cx="60" cy="60" r="3.4" class="o"/></svg>';
  }
  function saatler() {
    return A.shuffle(Array.apply(null, Array(24))).map(function (_, i) {
      var h = 1 + Math.floor(Math.random() * 12), m = [30, 15, 45, 30, 25, 35, 0, 5, 10, 20, 40, 50, 55][i % 13], d = saatSoz(h, m), y = [];
      A.shuffle([saatSoz(h + 1, m), saatSoz(h - 1, m), saatSoz(h, (60 - m) % 60), saatSoz(h - 1, (60 - m) % 60), saatSoz(h + 1, (60 - m) % 60)]).concat([saatSoz(h + 2, m), saatSoz(h - 2, m)]).forEach(function (x) { if (x !== d && y.indexOf(x) < 0) y.push(x); });
      var o = A.shuffle([d].concat(y.slice(0, 3)));
      return { ust: saatCiz(h, m), q: 'Wie spät ist es?', opts: o, a: o.indexOf(d), exp: h + '.' + (m < 10 ? '0' : '') + m + ' = **' + d + '**' + (m > 20 && m < 40 ? '. halb ' + SAYI[(h + 1) % 12] + ' = ' + h + '.30' : ''), say: 'Es ist ' + d };
    });
  }
  var O = {
    artikel: { t: 'Artikel oyunu', s: 'kelimeler', geri: '#kelimeler', a: 'Kelimenin artikeli hangisi?', uret: function () { return deste(isim).map(function (w) { return { q: w.w, alt: w.w === 'Erwachsene' ? 'yetişkin erkek' : w.t, opts: ART, a: ART.indexOf(w.a), sabit: 1, exp: '**' + w.a + ' ' + w.w + '**' + (w.p ? ', die ' + w.p : '') + ' = ' + w.t + (w.a2 ? '. Sözlükte „' + w.a2 + '“ da var, kitapta **' + w.a + '**.' : ''), say: w.a + ' ' + w.w }; }); } },
    plural: { t: 'Çoğul oyunu', s: 'kelimeler', geri: '#kelimeler', a: 'Çoğulu hangisi?', uret: function () { return deste(function (w) { return isim(w) && w.p; }).map(function (w) {
      var u = w.w === 'Mountainbike' ? w.w : umlaut(w.w);
      var kok = w.w.replace(/e$/, '');
      var aday = [w.w, kok + 'e', kok + 'en', w.w + 's', kok + 'er', u, kok + 'es', w.w + 'n'];
      if (u !== w.w) aday.push(u + 'e', u + 'er');
      var y = A.shuffle(aday.filter(function (x, i) {
        return x !== w.p && x !== w.p2 && aday.indexOf(x) === i && !/^(Lande|Busen)$/.test(x);
      })).slice(0, 3);
      var o = A.shuffle([w.p].concat(y));
      return { q: w.a + ' ' + w.w, alt: w.t, opts: o.map(function (x) { return 'die ' + x; }), a: o.indexOf(w.p), exp: w.a + ' ' + w.w + ' → **die ' + w.p + '**', say: 'die ' + w.p }; }); } },
    cekim: { t: 'Çekim oyunu', s: 'cekimler', geri: '#cekimler', a: 'Doğru çekimi seç.', uret: function () { return U.simdiki(40); } },
    partizip: { t: 'Partizip oyunu', s: 'cekimler', geri: '#cekimler', a: 'Partizip II hangisi?', uret: function () { return U.perfekt(40); } },
    aux: { t: 'haben mi, sein mı?', s: 'cekimler', geri: '#cekimler', a: 'Boşluğa hangisi gelir?', uret: function () { return U.yardimci(40); } },
    akkusativ: { t: 'Akkusativ oyunu', s: 'cekimler', geri: '#cekimler', a: 'Boşluğu doldur.', uret: function () { return U.akkusativ(30); } },
    saat: { t: 'Saat oyunu', s: 'cekimler', geri: '#cekimler', a: 'Saati oku.', uret: saatler }
  };
  P.sekme = function (id) { return O[id] ? O[id].s : 'cekimler'; };
  P.oyun = function (app, id) {
    var o = O[id]; if (!o) { location.replace('#cekimler'); return; }
    var kuyruk = [], q = null, seri = 0, dogru = 0, yanlis = 0, bitti = false, RK = 'ger101-oyun', rekor = al(RK, {}), sesli = al('ger101-oyun-ses', 0);
    app.innerHTML = '<div class="test-head"><a class="back" href="' + o.geri + '">← ' + (o.s === 'kelimeler' ? 'Kelimeler' : 'Çekimler') + '</a><h1>' + o.t + '</h1><div class="info"><span>' + o.a + ' Yanlışlar birkaç soru sonra yeniden gelir.</span></div></div>' +
      '<div class="card g-oyun" id="g-oyun"><div class="g-skor"><span>Seri <b id="g-seri">0</b></span><span>Rekor <b id="g-rekor">' + (rekor[id] || 0) + '</b></span><span class="g-dy"><b class="ok" id="g-d">0</b> doğru · <b class="bad" id="g-y">0</b> yanlış</span><label><input type="checkbox" id="g-ses"' + (sesli ? ' checked' : '') + '> Sesli</label></div><div id="g-alan" aria-live="polite"></div></div>' +
      '<p class="hint g-ipucu">Klavye: 1–' + (id === 'artikel' ? 3 : id === 'aux' ? 2 : 4) + ' seçer, Enter devam eder.</p>';
    var alan = document.getElementById('g-alan');
    document.getElementById('g-ses').addEventListener('change', function () { sesli = this.checked ? 1 : 0; yaz('ger101-oyun-ses', sesli); });
    function yeni() {
      clearTimeout(zaman); bitti = false;
      if (kuyruk.length < 4) kuyruk = kuyruk.concat(o.uret());
      q = kuyruk.shift();
      alan.innerHTML = (q.ust || '') + '<div class="g-soru">' + A.fmt(q.q) + '</div>' + (q.alt ? '<div class="g-alt">' + A.esc(q.alt) + '</div>' : '') +
        '<div class="g-sec n' + q.opts.length + '">' + q.opts.map(function (x, i) { return '<button type="button" class="g-op' + (q.sabit ? ' ' + x : '') + '" data-i="' + i + '"><i>' + (i + 1) + '</i>' + A.esc(x) + '</button>'; }).join('') + '</div><div class="g-geri" id="g-geri"></div>';
    }
    function sec(i) {
      if (bitti || !q.opts[i]) return; bitti = true;
      var ok = i === q.a; alan.querySelectorAll('.g-op').forEach(function (b, k) { b.disabled = true; if (k === q.a) b.classList.add('right'); else if (k === i) b.classList.add('wrong'); });
      if (ok) { seri++; dogru++; if (seri > (rekor[id] || 0)) { rekor = al(RK, {}); rekor[id] = seri; yaz(RK, rekor); } } else { seri = 0; yanlis++; kuyruk.splice(Math.min(3, kuyruk.length), 0, q); }
      document.getElementById('g-seri').textContent = seri; document.getElementById('g-rekor').textContent = rekor[id] || 0; document.getElementById('g-d').textContent = dogru; document.getElementById('g-y').textContent = yanlis;
      document.getElementById('g-geri').innerHTML = '<p class="' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? 'Doğru.' : 'Yanlış.') + '</b> ' + A.fmt(q.exp) + '</p>' + (ok ? '' : '<button type="button" class="btn" id="g-devam">Devam</button>');
      if (sesli && q.say) A.say(q.say);
      if (ok) zaman = setTimeout(yeni, sesli && q.say ? 1700 : 1000); else document.getElementById('g-devam').focus({ preventScroll: true });
    }
    alan.addEventListener('click', function (e) { var b = e.target.closest('.g-op'); if (b) sec(+b.dataset.i); else if (e.target.closest('#g-devam')) yeni(); });
    tus = function (k) {
      if (bitti && (k === 'Enter' || k === ' ' || k === 'ArrowRight')) { yeni(); return true; }
      var i = '1234'.indexOf(k); if (k.length === 1 && i < 0) i = 'abcd'.indexOf(k.toLowerCase());
      if (k.length === 1 && i >= 0) { sec(i); return true; } return false;
    };
    yeni();
  };

  /* ================= Kelime kartları ================= */
  P.kart = function (app) {
    var BK = 'ger101-kart', bilinen = al(BK, {}), yon = al('ger101-kart-yon', 0), l = [], w = null, acik = false, tur = 0;
    function kimlik(x) { return (x.a || '') + x.w; }
    app.innerHTML = '<div class="test-head"><a class="back" href="#kelimeler">← Kelimeler</a><h1>Kelime kartları</h1><div class="info"><span>Karta tıkla, arkası görünsün. „Biliyorum“ dediklerin desteden çıkar.</span></div></div>' +
      '<div class="wfilters">' + segHtml('g-kl', [['f', 'Vize sonrası (5–7)'], [0, 'Hepsi'], [1, 'Lektion 1'], [2, 'Lektion 2'], [3, 'Lektion 3'], [4, 'Lektion 4'], [5, 'Lektion 5'], [6, 'Lektion 6'], [7, 'Lektion 7']], P.ders) +
      segHtml('g-ky', [[0, 'Almanca → Türkçe'], [1, 'Türkçe → Almanca']], yon) + '</div><div id="g-kart"></div><p class="hint g-ipucu">Klavye: boşluk çevirir, 1 tekrar göster, 2 biliyorum.</p>';
    var k = document.getElementById('g-kart');
    function hepsi() { return W.filter(function (x) { return A.dersMi(x, P.ders); }); }
    function kur() { l = A.shuffle(hepsi().filter(function (x) { return !bilinen[kimlik(x)]; })); goster(); }
    function goster() {
      var t = hepsi().length, b = t - l.length; w = l[0]; acik = false;
      var bar = '<div class="g-kbar"><span>' + b + ' / ' + t + ' biliniyor</span><div class="bar"><span style="width:' + (t ? 100 * b / t : 0) + '%"></span></div><button type="button" class="btn ghost" id="g-sifir">Desteyi sıfırla</button></div>';
      if (!w) { k.innerHTML = bar + '<p class="empty">Bu destedeki bütün kelimeleri biliyorsun.</p>'; return; }
      var de = '<b class="g-kde">' + (w.a ? '<span class="art ' + (ART.indexOf(w.a) >= 0 ? w.a : 'der') + '">' + A.esc(w.a) + '</span> ' : '') + A.esc(w.w) + '</b>', tr = '<b class="g-ktr">' + A.esc(w.t) + '</b>';
      var ek = (w.a ? '<span>Çoğul: ' + A.plForm(w) + '</span>' : '') + (w.ex ? '<span class="g-ornek" lang="de">' + A.esc(w.ex) + '</span>' : '');
      k.innerHTML = bar + '<div class="g-kart" id="g-cev" role="button" tabindex="0" aria-label="Kartı çevir"><div class="g-ic"><div class="g-yuz">' + (yon ? tr : de) + '<small>Lektion ' + w.l + '</small></div><div class="g-yuz arka">' + (yon ? de : tr) + ek + '</div></div></div>' +
        '<div class="g-ktus"><button type="button" class="btn ghost" id="g-tekrar">Tekrar göster</button><button type="button" class="btn ghost g-dinle" id="g-dinle">Dinle</button><button type="button" class="btn" id="g-bil">Biliyorum</button></div>';
    }
    function cevir() { acik = !acik; document.getElementById('g-cev').classList.toggle('acik', acik); }
    function sonraki(bil) { if (!w) return; l.shift(); if (bil) { bilinen = al(BK, {}); bilinen[kimlik(w)] = 1; yaz(BK, bilinen); } else l.splice(Math.min(5 + tur++ % 3, l.length), 0, w); goster(); }
    k.addEventListener('click', function (e) {
      if (e.target.closest('#g-cev')) cevir(); else if (e.target.closest('#g-bil')) sonraki(1); else if (e.target.closest('#g-tekrar')) sonraki(0);
      else if (e.target.closest('#g-dinle')) A.say((w.a && ART.indexOf(w.a) >= 0 && !w.pl ? w.a + ' ' : '') + w.w);
      else if (e.target.closest('#g-sifir')) { bilinen = al(BK, {}); hepsi().forEach(function (x) { delete bilinen[kimlik(x)]; }); yaz(BK, bilinen); kur(); }
    });
    segBagla('g-kl', function (v) { P.ders = ders(v); kur(); }); segBagla('g-ky', function (v) { yon = +v; yaz('ger101-kart-yon', yon); goster(); });
    tus = function (t) { if (!w) return false; if (t === ' ' || t === 'Enter') { cevir(); return true; } if (t === '1' || t === 'ArrowLeft') { sonraki(0); return true; } if (t === '2' || t === 'ArrowRight') { sonraki(1); return true; } return false; };
    kur();
  };
  return P;
})();
