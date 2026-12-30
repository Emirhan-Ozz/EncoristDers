/* MBP281 kontrolü: numaralı alanlardan index.php kurar, kodu php.js'te çalıştırır, çözümün sonucuyla karşılaştırır.
   Her soru iki yolla denenir: öğrencinin bütün koduyla ve öteki alanlarda çözüm varken. Biri geçerse soru doğrudur; yani bir soruda takılmak ötekini yakmaz. */
(function (kok) {
  'use strict';
  var PHP = typeof module !== 'undefined' && module.exports ? require('./php.js') : kok.PHP, SINIR = 400000;
  function alanlar(d) { var o = []; d.sorular.forEach(function (s) { s.alan.forEach(function (a) { o.push(a); }); }); return o; }
  function cozumler(d) { var o = {}; alanlar(d).forEach(function (a) { o[a.id] = a.coz; }); return o; }
  function birlestir(d, kod) { // {kaynak, yer: [{id, bas, n}]}
    var sat = 1, yer = [], out = d.sayfa.split('\n').map(function (l) {
      var m = /^( *)\{\{(\w+)\}\}$/.exec(l); if (!m) { sat++; return l; }
      var k = (kod[m[2]] || '').replace(/\r/g, '').replace(/\s+$/, '').split('\n'); yer.push({ id: m[2], bas: sat, n: k.length }); sat += k.length;
      return k.map(function (x) { return x ? m[1] + x : ''; }).join('\n');
    });
    return { kaynak: out.join('\n'), yer: yer };
  }
  function nerede(yer, satir) { var y = yer.filter(function (x) { return satir >= x.bas && satir < x.bas + x.n; })[0]; return y ? { alan: y.id, satir: satir - y.bas + 1 } : null; }
  function istek(d, i) { var o = { dosyalar: {}, klasor: d.klasor, method: i.post ? 'POST' : 'GET', post: i.post, get: i.get, sinir: SINIR }; o.dosyalar[d.json] = i.veri || d.veri; return o; }
  function kos(d, kod, c) {
    var k = kod; if (c.bos) { k = Object.assign({}, kod); c.bos.forEach(function (b) { k[b] = ''; }); }
    var b = birlestir(d, k), r = PHP.calistir(b.kaynak + (c.ek ? '<?php ' + c.ek : ''), istek(d, c)); r.yer = b.yer; return r;
  }
  function json(s) { if (s == null) return null; var r = PHP.calistir('<?php $x = json_decode($_POST["j"], true); $e = json_last_error();', { post: { j: s } }); return r.deger('e')[1] ? null : r.deger('x'); }
  function tablo(c) {
    var m = /<tbody>([\s\S]*?)<\/tbody>/.exec(c); if (!m) return [];
    var r = m[1].split(/<tr[^>]*>/i), bas = r.shift().trim(), l = r.map(function (x) { return x.split(/<td[^>]*>/i).slice(1).map(function (h) { return h.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); }); });
    if (bas) l.unshift([bas.slice(0, 60)]); return l;
  }
  function duz(s) { return s.replace(/\s+/g, ' ').trim().replace(/[.!]$/, ''); }
  function nesneVar(d) { return d && (d[0] === 'stdClass' || (d[0] === 'array' && d[1].some(function (x) { return nesneVar(x[1]); }))); }
  function kirp(s) { return s.length > 170 ? s.slice(0, 170) + '…' : s; }
  function gevsek(a, b) { if (!a || !b) return false; if (/^(int|float)$/.test(a[0])) return /^(int|float|string)$/.test(b[0]) && b[1] !== '' && Math.abs(a[1] - b[1]) < 1e-9; return String(a[1]) === String(b[1]); }
  function bak(d, b, R, U) { // null = uyuyor, metin = neden
    var x, y;
    if (b === 'uyari') return U.uyari.length ? 'PHP uyarı verdi: ' + U.uyari[0].m : null;
    if (b === 'konum') return U.konum === R.konum ? null : 'Kayıttan sonra sayfa yönlenmedi.';
    if (b === 'tablo') {
      x = tablo(R.cikti); y = tablo(U.cikti); if (JSON.stringify(x) === JSON.stringify(y)) return null;
      if (!y.length) return 'Tabloda hiç satır yok.'; if (x.length !== y.length) return 'Tabloda ' + x.length + ' satır olmalıydı, ' + y.length + ' satır var.';
      for (var i = 0; i < x.length; i++) if (JSON.stringify(x[i]) !== JSON.stringify(y[i])) return (i + 1) + '. satır “' + x[i].join(' | ') + '” olmalıydı, “' + y[i].join(' | ') + '” çıktı.';
    }
    if (b === 'dosya') {
      if (R.dosyalar[d.json] === U.dosyalar[d.json]) return null; x = json(R.dosyalar[d.json]); y = json(U.dosyalar[d.json]); if (!y) return d.json + ' bozuldu: içinde geçerli JSON yok.';
      if (JSON.stringify(x) === JSON.stringify(y)) return null; if (JSON.stringify(y) === JSON.stringify(json(d.veri)) && !U.yazilan.length) return d.json + ' hiç değişmedi: dosyaya yazılmamış.';
      if (JSON.stringify(R.dosyalar[d.json]) !== undefined && !R.yazilan.length) return 'Hatalı girişte dosya değişti. Değişmemeliydi.';
      if (x[1].length !== y[1].length) return 'Dosyada ' + x[1].length + ' kayıt olmalıydı, ' + y[1].length + ' kayıt var.';
      if (y[1].some(function (z, i) { return z[0] !== i; })) return 'Dosya artık liste değil: sıra numaralarında boşluk kaldı. array_values() kullan.';
      for (var j = 0; j < x[1].length; j++) if (JSON.stringify(x[1][j]) !== JSON.stringify(y[1][j])) return (j + 1) + '. kayıt ' + kirp(PHP.kisa(x[1][j][1])) + ' olmalıydı, ' + kirp(PHP.kisa(y[1][j][1])) + ' yazıldı.';
      return 'Dosyadaki veri beklenen gibi değil.';
    }
    var ad = b.slice(1); x = R.deger(ad); y = U.deger(ad);
    if (b[0] === '~') return gevsek(x, y) ? null : 'Sonuç ' + PHP.kisa(x) + ' olmalıydı, ' + PHP.kisa(y) + ' döndü.';
    if (JSON.stringify(x) === JSON.stringify(y)) return null;
    if (ad === 'hata' && y && y[0] === 'string' && duz(x[1]) === duz(y[1])) return null;
    if (b === '$' + d.degisken && (U.deger('test') || [])[1]) return '$' + ad + ' boş kaldı, sayfa test moduna geçti. Dosyayı okuyup diziye çeviren satır çalışmıyor.';
    if (nesneVar(y)) return '$' + ad + ' dizilerden değil nesnelerden oluşuyor. json_decode’un ikinci parametresine true yaz.';
    return '$' + ad + ' değeri ' + (x && x[0] === 'string' && x[1] === '' ? 'boş' : kirp(PHP.kisa(x))) + ' olmalıydı, ' + kirp(PHP.kisa(y)) + ' oldu.';
  }
  function dene(d, s, kod) {
    var coz = cozumler(d);
    return s.kontrol.map(function (c) {
      var R = kos(d, coz, c), U = kos(d, kod, c), o = { ad: c.ad, ok: true, neden: '', uyari: U.uyari.map(function (u) { return { m: u.m, y: nerede(U.yer, u.l) }; }) };
      if (U.hata) { o.ok = false; o.hata = U.hata; o.yer = nerede(U.yer, U.hata.satir); o.neden = U.hata.mesaj; return o; }
      for (var i = 0; i < c.bak.length; i++) { var n = bak(d, c.bak[i], R, U); if (n) { o.ok = false; o.neden = n; break; } } return o;
    });
  }
  function donguAdi(k) { var m = /\bas\s+(?:&?\$\w+\s*=>\s*)?&?\$([A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*)/i.exec(k || ''); return m && m[1]; }
  function bosMu(a, k) { return !(k || '').trim() || (a.basla && k.trim() === a.basla.trim()); }
  function yorumsuz(k) { return (k || '').replace(/\/\*[\s\S]*?\*\/|(\/\/|#)[^\n]*/g, '').trim(); }
  function soruSina(d, no, kod) { // {bos} ya da {ok, l: [{ad, ok, neden, hata, yer, uyari}]}
    var s = d.sorular.filter(function (x) { return x.no === no; })[0]; if (s.alan.every(function (a) { return bosMu(a, yorumsuz(kod[a.id])); })) return { bos: true, ok: false, l: [] };
    var kar = cozumler(d), ref = donguAdi(kar['2a']), kul = donguAdi(kod['2a']);
    if (ref && kul && ref !== kul) ['2a', '3', '2b'].forEach(function (a) { kar[a] = kar[a].replace(new RegExp('\\$' + ref + '\\b', 'g'), '$$' + kul); });
    s.alan.forEach(function (a) { kar[a.id] = kod[a.id] || ''; });
    var l = dene(d, s, kar), iyi = l.every(function (x) { return x.ok; }); if (iyi) return { ok: true, l: l };
    var l2 = dene(d, s, kod); if (l2.every(function (x) { return x.ok; })) return { ok: true, l: l2 };
    return { ok: false, l: l };
  }

  /* Küçük çalışmalar: hazır kod (on) + öğrencinin kodu + sınama kodu (son); çıktı ve dosyalar çözümünkiyle aynı olmalı */
  function gorevKaynak(t, kod) { return '<?php\n' + (t.on ? t.on + '\n' : '') + kod.replace(/^\s*<\?php\s*/, '').replace(/\?>\s*$/, '') + (t.son ? '\n' + t.son : ''); }
  function gorevKos(t, kod) { return PHP.calistir(gorevKaynak(t, kod), { dosyalar: t.dosyalar, post: t.post, get: t.get, method: t.post ? 'POST' : 'GET', klasor: 'calisma', sinir: SINIR }); }
  function sade(s) { return s.replace(/<br\s*\/?>/gi, '\n').replace(/\s+/g, ' ').trim(); }
  function gorevSina(g, kod) {
    return g.testler.map(function (t) {
      var R = gorevKos(t, g.cozum), U = gorevKos(t, kod), o = { ok: true, neden: '', r: U, bek: R.cikti, uyari: U.uyari, bas: 1 + (t.on ? t.on.split('\n').length : 0) };
      if (U.hata) { o.ok = false; o.neden = U.hata.mesaj; return o; }
      if (sade(R.cikti) !== sade(U.cikti)) { o.ok = false; o.neden = 'Beklenen çıktı: ' + (sade(R.cikti) || '(boş)'); return o; }
      Object.keys(R.dosyalar).forEach(function (f) { if (o.ok && JSON.stringify(json(R.dosyalar[f])) !== JSON.stringify(json(U.dosyalar[f]))) { o.ok = false; o.neden = f + ' beklenen gibi değil. Olması gereken: ' + kirp(PHP.kisa(json(R.dosyalar[f]))); } });
      return o;
    });
  }
  var S = { alanlar: alanlar, cozumler: cozumler, birlestir: birlestir, nerede: nerede, istek: istek, soruSina: soruSina, bosMu: bosMu, gorevSina: gorevSina, gorevKos: gorevKos, gorevKaynak: gorevKaynak, json: json, tablo: tablo, kos: kos };
  if (typeof module !== 'undefined' && module.exports) module.exports = S; else kok.SINA = S;
})(this);
