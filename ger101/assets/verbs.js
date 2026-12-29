/* Kitaptaki fiiller (Lektion 1–7): Präsens çekimi ve Perfekt.
   Çekim kuraldan üretilir, kurala uymayanlar elle verilir; tools/verify.js seçilmiş çekimleri ayrıca denetler.
   v: du/er kökü değişir (schläf-) · pre: ayrılan önek · f: çekimin tamamı elle · p: Partizip II · s: Perfekt sein ile
   k: Partizip kitapta geçiyor (Lektion 7, KB 86–90 / AB 79–83) · es: yalnız "es" ile · nt: oyun ve testlerde sorulmaz · amb: haben/sein sorusunda sorulmaz */
(function () {
  var L = [
    /* Lektion 1 */
    ['sein', 'olmak', 1, { f: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], p: 'gewesen', s: 1, tur: 'u' }],
    ['haben', 'sahip olmak', 2, { f: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], p: 'gehabt', k: 1, tur: 'u' }],
    ['heißen', '…adında olmak', 1, { p: 'geheißen' }],
    ['kommen', 'gelmek', 1, { p: 'gekommen', s: 1, k: 1 }],
    ['sprechen', 'konuşmak', 1, { v: 'sprich', p: 'gesprochen', k: 1 }],
    ['wissen', 'bilmek', 1, { f: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'], p: 'gewusst', tur: 'u' }],
    ['machen', 'yapmak', 1, { p: 'gemacht', k: 1 }],
    ['hören', 'dinlemek, duymak', 1, { p: 'gehört', k: 1 }],
    ['lesen', 'okumak', 1, { v: 'lies', p: 'gelesen', k: 1, l2: 6 }],
    ['schreiben', 'yazmak', 1, { p: 'geschrieben', k: 1, l2: 7 }],
    ['fragen', 'sormak', 1, { p: 'gefragt' }],
    ['antworten', 'cevap vermek', 1, { p: 'geantwortet' }],
    ['sagen', 'söylemek', 1, { p: 'gesagt', k: 1 }],
    ['buchstabieren', 'hecelemek', 1, { p: 'buchstabiert' }],
    /* Lektion 2 */
    ['lernen', 'öğrenmek', 2, { p: 'gelernt', k: 1 }],
    ['leben', 'yaşamak', 2, { p: 'gelebt', k: 1 }],
    ['wohnen', 'oturmak, ikamet etmek', 2, { p: 'gewohnt', k: 1 }],
    ['liegen', '(bir yerde) bulunmak', 2, { p: 'gelegen', amb: 1 }],
    ['kennen', 'tanımak', 2, { p: 'gekannt' }],
    /* Lektion 3 */
    ['brauchen', 'ihtiyacı olmak', 3, { p: 'gebraucht' }],
    ['kaufen', 'satın almak', 3, { p: 'gekauft', k: 1 }],
    ['helfen', 'yardım etmek', 3, { v: 'hilf', p: 'geholfen' }],
    ['kosten', 'tutmak, mal olmak', 3, { p: 'gekostet', k: 1, nt: 1 }],
    ['essen', 'yemek', 3, { v: 'iss', p: 'gegessen', k: 1 }],
    ['trinken', 'içmek', 3, { p: 'getrunken', k: 1 }],
    ['kochen', 'pişirmek', 3, { p: 'gekocht', k: 1 }],
    ['schmecken', 'tadı …olmak', 3, { p: 'geschmeckt', nt: 1 }],
    ['studieren', 'üniversitede okumak', 3, { p: 'studiert' }],
    ['möchten', 'istemek (kibar)', 3, { f: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'], tur: 'm', l2: 6 }],
    /* Lektion 4 */
    ['finden', 'bulmak', 4, { p: 'gefunden', k: 1, l2: 7 }],
    ['suchen', 'aramak', 4, { p: 'gesucht', k: 1 }],
    ['gefallen', 'hoşuna gitmek', 4, { v: 'gefäll', p: 'gefallen', k: 1, nt: 1 }],
    ['lieben', 'sevmek', 4, { p: 'geliebt', k: 1 }],
    ['glauben', 'sanmak, inanmak', 4, { p: 'geglaubt' }],
    ['bezahlen', 'ödemek', 4, { p: 'bezahlt' }],
    ['vermieten', 'kiraya vermek', 4, { p: 'vermietet' }],
    /* Lektion 5 */
    ['arbeiten', 'çalışmak', 5, { p: 'gearbeitet', k: 1 }],
    ['frühstücken', 'kahvaltı yapmak', 5, { p: 'gefrühstückt', k: 1 }],
    ['gehen', 'gitmek (yürüyerek)', 5, { p: 'gegangen', s: 1, k: 1 }],
    ['spazieren gehen', 'yürüyüşe çıkmak', 5, { f: ['gehe spazieren', 'gehst spazieren', 'geht spazieren', 'gehen spazieren', 'geht spazieren', 'gehen spazieren'], p: 'spazieren gegangen', s: 1, k: 1, tur: 't', nt: 1 }],
    ['aufstehen', 'kalkmak', 5, { pre: 'auf', p: 'aufgestanden', s: 1 }],
    ['aufräumen', 'toplamak', 5, { pre: 'auf', p: 'aufgeräumt' }],
    ['einkaufen', 'alışveriş yapmak', 5, { pre: 'ein', p: 'eingekauft' }],
    ['anrufen', 'telefonla aramak', 5, { pre: 'an', p: 'angerufen' }],
    ['anfangen', 'başlamak', 5, { pre: 'an', v: 'fäng', p: 'angefangen' }],
    ['fernsehen', 'televizyon izlemek', 5, { pre: 'fern', v: 'sieh', p: 'ferngesehen' }],
    ['kennenlernen', 'tanışmak, tanımak', 5, { pre: 'kennen', p: 'kennengelernt', k: 1 }],
    ['beginnen', 'başlamak', 5, { p: 'begonnen' }],
    ['spielen', 'oynamak, çalmak', 5, { p: 'gespielt', k: 1 }],
    ['schlafen', 'uyumak', 5, { v: 'schläf', p: 'geschlafen', k: 1 }],
    ['sehen', 'görmek', 5, { v: 'sieh', p: 'gesehen', k: 1 }],
    ['zeichnen', 'çizmek', 5, { p: 'gezeichnet', k: 1 }],
    ['chatten', 'sohbet etmek', 5, { p: 'gechattet' }],
    ['passen', 'uymak', 5, { p: 'gepasst', nt: 1 }],
    ['raten', 'tahmin etmek', 5, { f: ['rate', 'rätst', 'rät', 'raten', 'ratet', 'raten'], p: 'geraten', tur: 'v', nt: 1 }],
    /* Lektion 6 */
    ['fahren', '(araçla) gitmek', 6, { v: 'fähr', p: 'gefahren', s: 1, k: 1 }],
    ['nehmen', 'almak', 6, { v: 'nimm', p: 'genommen' }],
    ['treffen', 'buluşmak', 6, { v: 'triff', p: 'getroffen', k: 1 }],
    ['vergessen', 'unutmak', 6, { v: 'vergiss', p: 'vergessen' }],
    ['wandern', 'doğa yürüyüşü yapmak', 6, { p: 'gewandert', s: 1, k: 1 }],
    ['klettern', 'tırmanmak', 6, { p: 'geklettert', s: 1, amb: 1 }],
    ['joggen', 'koşu yapmak', 6, { p: 'gejoggt', s: 1, amb: 1 }],
    ['schwimmen', 'yüzmek', 6, { p: 'geschwommen', s: 1, amb: 1 }],
    ['surfen', '(internette) gezinmek', 6, { p: 'gesurft', amb: 1 }],
    ['tanzen', 'dans etmek', 6, { p: 'getanzt', k: 1 }],
    ['grillen', 'mangal yapmak', 6, { p: 'gegrillt', k: 1 }],
    ['telefonieren', 'telefonda konuşmak', 6, { p: 'telefoniert' }],
    ['fotografieren', 'fotoğraf çekmek', 6, { p: 'fotografiert' }],
    ['bringen', 'getirmek', 6, { p: 'gebracht' }],
    ['bleiben', 'kalmak', 6, { p: 'geblieben', s: 1 }],
    ['losgehen', 'yola çıkmak', 6, { pre: 'los', p: 'losgegangen', s: 1 }],
    ['regnen', 'yağmur yağmak', 6, { es: 1, p: 'geregnet', k: 1, nt: 1 }],
    ['schneien', 'kar yağmak', 6, { es: 1, p: 'geschneit', nt: 1 }],
    ['scheinen', 'parlamak', 6, { p: 'geschienen', nt: 1 }],
    ['steigen', 'yükselmek', 6, { p: 'gestiegen', s: 1, nt: 1 }],
    /* Lektion 7 */
    ['können', '-ebilmek', 7, { f: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], tur: 'm' }],
    ['wollen', 'istemek', 7, { f: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], tur: 'm' }],
    ['üben', 'alıştırma yapmak', 7, { p: 'geübt', k: 1 }],
    ['schicken', 'göndermek', 7, { p: 'geschickt' }],
    ['geben', 'vermek', 7, { v: 'gib', p: 'gegeben' }],
    ['aussehen', 'görünmek', 7, { pre: 'aus', v: 'sieh', p: 'ausgesehen' }],
    ['malen', 'resim yapmak', 7, { p: 'gemalt' }],
    ['singen', 'şarkı söylemek', 7, { p: 'gesungen' }],
    ['backen', '(fırında) pişirmek', 7, { v: 'bäck', p: 'gebacken', nt: 1, n: 'du backst, er backt da doğru' }],
    ['reiten', 'ata binmek', 7, { p: 'geritten', s: 1, amb: 1 }],
    ['funktionieren', 'işlemek, çalışmak', 7, { p: 'funktioniert', nt: 1 }],
    ['stimmen', 'doğru olmak', 7, { p: 'gestimmt', nt: 1 }],
    ['probieren', 'denemek', 7, { p: 'probiert', k: 1 }]
  ];
  var KISI = ['ich', 'du', 'er/es/sie', 'wir', 'ihr', 'sie/Sie'];

  function cek(inf, o) {
    if (o.f) return o.f.slice();
    var b = o.pre ? inf.slice(o.pre.length) : inf, son = o.pre ? ' ' + o.pre : '';
    var kok = /(er|el)n$/.test(b) ? b.slice(0, -1) : b.replace(/en$/, '');
    var e = /[td]$/.test(kok) || /(ch|[^aeiouäöülrhmn])[mn]$/.test(kok) ? 'e' : ''; /* arbeit-e-st, zeichn-e-t, regn-e-t */
    var s = function (k) { return /(s|ß|z|x)$/.test(k) ? 't' : 'st'; };
    var d = o.v || kok;
    return [kok + 'e', d + (o.v ? '' : e) + s(d), d + (o.v ? '' : e) + 't', b, kok + e + 't', b].map(function (x) { return x + son; });
  }
  var V = L.map(function (r) {
    var o = r[3], f = cek(r[0], o);
    return { inf: r[0], t: r[1], l: r[2], l2: o.l2, f: f, es: !!o.es, tur: o.tur || (o.pre ? 't' : o.v ? 'v' : 'd'), pre: o.pre || '', degisir: !!o.v || o.tur === 'v',
      p: o.p || '', aux: o.p ? (o.s ? 'sein' : 'haben') : '', k: !!o.k, nt: !!o.nt, amb: !!o.amb, n: o.n || '' };
  });
  window.VERBS = V; window.KISI = KISI;

  /* ---------- Soru üreticileri: testler ve oyunlar aynı soruları kullanır ---------- */
  function karistir(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rast(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mc(q, dogru, yanlis, exp, topic, ek) {
    var y = []; yanlis.forEach(function (x) { if (x && x !== dogru && y.indexOf(x) < 0) y.push(x); });
    var o = karistir([dogru].concat(y.slice(0, 3)));
    return Object.assign({ type: 'mc', q: q, opts: o, a: o.indexOf(dogru), exp: exp, why: {}, topic: topic }, ek || {});
  }
  /* son günlerin konusu daha sık gelsin: Lektion 5–7 fiilleri iki kat ağırlıklı */
  function agirlikli(l) { return karistir(l.concat(l.filter(function (v) { return v.l > 4 || v.l2 > 4; }))).filter(function (v, i, a) { return a.indexOf(v) === i; }); }
  function kokSade(v) { var b = v.pre ? v.inf.slice(v.pre.length) : v.inf; return /(er|el)n$/.test(b) ? b.slice(0, -1) : b.replace(/en$/, ''); }
  var OZNE = [['ich'], ['du'], ['er', 'sie (tekil)', 'Lara', 'Tim', 'mein Bruder'], ['wir', 'Anna und ich'], ['ihr'], ['sie (onlar)', 'Sie (siz)', 'meine Eltern']];
  function tablo(v) { return KISI.map(function (k, i) { return k + ' **' + v.f[i] + '**'; }).join(' · '); }

  function simdiki(n) {
    return agirlikli(V.filter(function (v) { return !v.nt && !v.es; })).slice(0, n || 20).map(function (v) {
      /* zor kişiler daha sık: ünlü değişen, modal ve düzensizlerde du / er */
      var i = (v.degisir || v.tur === 'm' || v.tur === 'u') && Math.random() < .7 ? rast([1, 2]) : rast([0, 1, 2, 3, 4, 5]), o = rast(OZNE[i]), d = v.f[i], y = [];
      if (v.degisir && (i === 1 || i === 2)) { var k = kokSade(v); y.push(k + (i === 1 ? (/(s|ß)$/.test(k) ? 't' : 'st') : 't') + (v.pre ? ' ' + v.pre : '')); }
      if (v.pre) y.push(v.pre + d.split(' ')[0]);
      return mc('**' + o + '** + `' + v.inf + '` (' + v.t + ') → ?', d, y.concat(karistir(v.f.slice())), tablo(v), v.tur === 't' ? 'trennbar' : v.tur === 'm' ? 'modal' : v.degisir ? 'vokal' : 'verben');
    });
  }
  function yanlisPart(v) {
    var k = kokSade(v), e = /[td]$/.test(k) || /(ch|[^aeiouäöülrhmn])[mn]$/.test(k) ? 'e' : '', y = [], pr = v.pre;
    if (pr) { y = ['ge' + pr + k + e + 't', pr + 'ge' + k + (/t$/.test(v.p) ? 'en' : e + 't'), pr + k + e + 't']; }
    else if (/ier$/.test(k)) y = ['ge' + k + 't', k + 'en', 'ge' + k + 'en'];
    else y = ['ge' + k + e + 't', 'ge' + k + 'en', /en$/.test(v.p) ? v.p.replace(/en$/, 't') : v.p.replace(/e?t$/, 'en'), k + e + 't', v.inf];
    return y.filter(function (x) { return x !== v.p; });
  }
  function aux3(v) { return v.aux === 'sein' ? 'ist' : 'hat'; }
  function perfekt(n) {
    var l = V.filter(function (v) { return v.p && !/^(sein|wissen|heißen|liegen|kennen|spazieren gehen)$/.test(v.inf); });
    l = karistir(l.concat(l.filter(function (v) { return v.k; }), l.filter(function (v) { return v.k; }))).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return l.slice(0, n || 20).map(function (v) {
      var ozne = v.es ? 'es' : 'er';
      return mc('`' + v.inf + '` (' + v.t + ') → ' + ozne + ' ' + aux3(v) + ' **…**', v.p, karistir(yanlisPart(v).slice(0, 2)).concat(yanlisPart(v).slice(2)),
        '`' + v.inf + '` → ' + ozne + ' **' + aux3(v) + ' ' + v.p + '**' + (v.aux === 'sein' ? '. Bir yerden bir yere hareket ya da durum değişikliği: **sein** ile.' : '.') + (v.k ? ' Kitapta geçen bir Partizip.' : ''), 'perfekt', { say: ozne + ' ' + aux3(v) + ' ' + v.p });
    });
  }
  function yardimci(n) {
    return karistir(V.filter(function (v) { return v.p && !v.amb && (!v.nt || v.inf === 'regnen') && !/^(sein|wissen|heißen)$/.test(v.inf); })).sort(function (a, b) { return (b.aux === 'sein' ? .55 : 0) + Math.random() * .8 - (a.aux === 'sein' ? .55 : 0) - Math.random() * .8; }).slice(0, n || 20).map(function (v) {
      var i = v.es ? 2 : rast([0, 1, 2, 3, 4, 5]), H = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], B = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], z = v.aux === 'sein';
      var o = v.es ? 'es' : rast(OZNE[i]), d = (z ? B : H)[i], q = (z ? H : B)[i];
      return { type: 'mc', q: '**' + o + '** … ' + v.p + ' (`' + v.inf + '`)', opts: [H[i], B[i]], a: z ? 1 : 0, why: {}, topic: 'seinhaben',
        exp: '`' + v.inf + '` → **' + v.aux + '**: ' + o + ' **' + d + '** ' + v.p + '. ' + (z ? 'A’dan B’ye hareket (gehen, fahren, kommen …) ya da bleiben / aufstehen → **sein**.' : 'Yer değiştirme yok → **haben**. (' + q + ' yanlış.)') };
    });
  }
  /* Nominativ / Akkusativ */
  var ISIM = { m: ['Käse', 'Salat', 'Apfel', 'Kuchen', 'Hamburger', 'Stuhl', 'Tisch', 'Schrank', 'Computer', 'Kaffee', 'Orangensaft', 'Kühlschrank'], n: ['Brot', 'Ei', 'Würstchen', 'Buch', 'Sofa', 'Handy', 'Fahrrad', 'Regal', 'Bett'], f: ['Suppe', 'Banane', 'Pizza', 'Lampe', 'Tomate', 'Zeitung', 'Cola', 'Gitarre'], p: ['Äpfel', 'Eier', 'Kartoffeln', 'Stühle', 'Bananen', 'Möbel', 'Comics'] };
  var ART = { der: { m: 'den', n: 'das', f: 'die', p: 'die', m0: 'der' }, ein: { m: 'einen', n: 'ein', f: 'eine', m0: 'ein' }, kein: { m: 'keinen', n: 'kein', f: 'keine', p: 'keine', m0: 'kein' }, mein: { m: 'meinen', n: 'mein', f: 'meine', p: 'meine', m0: 'mein' }, dein: { m: 'deinen', n: 'dein', f: 'deine', p: 'deine', m0: 'dein' } };
  var CUMLE = { der: ['Ich nehme', 'Hast du', 'Ich kaufe', 'Siehst du', 'Wir suchen'], ein: ['Ich möchte', 'Ich brauche', 'Wir kaufen', 'Hast du', 'Sie nimmt'], kein: ['Ich habe', 'Wir brauchen', 'Er möchte', 'Ich nehme'], mein: ['Ich suche', 'Er nimmt', 'Siehst du'], dein: ['Ich nehme', 'Ich suche', 'Wir brauchen'] };
  var CINS = { m: 'maskulin (der)', n: 'neutral (das)', f: 'feminin (die)', p: 'çoğul (die)' };
  function akkusativ(n) {
    var out = [], gor = {}, dene = 0;
    while (out.length < (n || 20) && dene++ < 900) {
      var tur = rast(['der', 'ein', 'kein', 'mein', 'dein', 'der', 'ein', 'kein']), g = rast(['m', 'm', 'm', 'n', 'f', 'p']); if (!ART[tur][g]) continue;
      var w = rast(ISIM[g]), nom = Math.random() < .3, a = ART[tur], d = nom && g === 'm' ? a.m0 : a[g], bas = nom ? (tur === 'der' ? (g === 'p' ? 'Wo sind' : 'Wo ist') : (g === 'p' ? 'Das sind' : 'Das ist')) : rast(CUMLE[tur]);
      var c = bas + ' ____ ' + w + (/^(Hast|Siehst|Wo)/.test(bas) ? '?' : '.'); if (gor[w + tur]) continue; gor[w + tur] = 1;
      var y = tur === 'der' ? ['der', 'den', 'das', 'die'] : [a.m0, a.m, a.f];
      out.push(mc(c + ' (' + (tur === 'der' ? 'der/das/die' : tur) + ')', d, y,
        '**' + w + '** ' + CINS[g] + '. ' + (nom ? '`' + bas + '` → özne, **Nominativ**: **' + d + '** ' + w + '.' : '`' + bas.split(' ').filter(function (x) { return !/^(ich|du|wir|er|sie)$/i.test(x); })[0] + '` + ne? → **Akkusativ**: **' + d + '** ' + w + '.') + (g === 'm' ? ' Yalnız maskulin değişir: der → **den**, ein → **einen**, kein → **keinen**.' : ' Bu cinste Akkusativ, Nominativ ile aynı.'), 'akkusativ'));
    }
    return out;
  }
  window.URET = { simdiki: simdiki, perfekt: perfekt, yardimci: yardimci, akkusativ: akkusativ, mc: mc, karistir: karistir };
})();
