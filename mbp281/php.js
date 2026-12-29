/* MBP281: tarayıcıda çalışan küçük PHP yorumlayıcısı. Derste geçen kadarını bilir: değişken, koşul, döngü, dizi, fonksiyon,
   form ($_GET/$_POST), JSON ve dosya. Sınıf yazımı, oturum ve veritabanı yok. tools/build.py bütün kodları gerçek PHP ile karşılaştırır. */
(function (kok) {
  'use strict';
  /* ---------- Değerler: tam sayı = number, ondalık = Flt, dizi = Arr, stdClass = Obj ---------- */
  function Flt(v) { this.v = v; }
  function Arr() { this.m = new Map(); this.n = 0; }
  function Obj() { this.m = new Map(); }
  function Ref(v) { this.v = v; }
  function Fn(d) { this.d = d; }
  function PhpHata(tur, mesaj, satir) { this.tur = tur; this.mesaj = mesaj; this.satir = satir; }
  function Dur() {}
  Arr.prototype = {
    al: function (k) { var x = this.m.get(k); return x instanceof Ref ? x.v : x; },
    koy: function (k, v) { var x = this.m.get(k); if (x instanceof Ref) x.v = v; else this.m.set(k, v); if (typeof k === 'number' && k >= this.n) this.n = k + 1; },
    ekle: function (v) { this.m.set(this.n, v); this.n++; },
    var_: function (k) { return this.m.has(k); },
    sil: function (k) { this.m.delete(k); },
    boy: function () { return this.m.size; },
    ks: function () { return Array.from(this.m.keys()); },
    vs: function () { var t = this; return this.ks().map(function (k) { return t.al(k); }); },
    liste: function () { var i = 0; for (var k of this.m.keys()) if (k !== i++) return false; return true; }
  };
  function dizi(l) { var a = new Arr(); l.forEach(function (x) { a.ekle(x); }); return a; }
  function sozluk(o) { var a = new Arr(); Object.keys(o).forEach(function (k) { a.koy(anahtarS(k), o[k]); }); return a; }
  function kopya(v) {
    if (!(v instanceof Arr)) return v;
    var a = new Arr(); a.n = v.n; v.m.forEach(function (x, k) { a.m.set(k, x instanceof Ref ? x : kopya(x)); }); return a;
  }
  function anahtarS(s) { return /^(0|-?[1-9]\d{0,14})$/.test(s) ? +s : s; }
  function tur(v) { return v == null ? 'null' : typeof v === 'boolean' ? 'bool' : typeof v === 'number' ? 'int' : v instanceof Flt ? 'float' : typeof v === 'string' ? 'string' : v instanceof Arr ? 'array' : v instanceof Fn ? 'Closure' : 'stdClass'; }
  function sayisal(s) { return /^[ \t\n\r\v\f]*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?[ \t\n\r\v\f]*$/.test(s); }
  function sayi(x) { return Number.isSafeInteger(x) && !Object.is(x, -0) ? x : new Flt(x); }
  function sayiS(s) { var t = s.trim(); return /^[+-]?\d+$/.test(t) ? sayi(+t || 0) : new Flt(parseFloat(t)); }
  function J(v) { return v instanceof Flt ? v.v : v; }
  function bool(v) { return v == null ? false : typeof v === 'boolean' ? v : typeof v === 'number' ? v !== 0 : v instanceof Flt ? v.v !== 0 : typeof v === 'string' ? v !== '' && v !== '0' : v instanceof Arr ? v.boy() > 0 : true; }
  function onda(x, p) { // PHP'nin ondalık yazımı; p yoksa en kısa tam yazım
    if (isNaN(x)) return 'NAN'; if (!isFinite(x)) return x < 0 ? '-INF' : 'INF'; if (x === 0) return Object.is(x, -0) ? '-0' : '0';
    var s = p ? x.toExponential(p - 1) : x.toExponential(), m = /^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s), r = (m[2] + (m[3] || '')).replace(/0+$/, ''), e = +m[4];
    if (e < -4 || e >= (p || 17)) return m[1] + r[0] + '.' + (r.slice(1) || '0') + 'E' + (e < 0 ? '-' : '+') + Math.abs(e);
    if (e < 0) return m[1] + '0.' + '0'.repeat(-e - 1) + r;
    while (r.length < e + 1) r += '0';
    return m[1] + r.slice(0, e + 1) + (r.length > e + 1 ? '.' + r.slice(e + 1) : '');
  }
  function tamYap(x) { return isFinite(x) ? Math.trunc(x) || 0 : 0; }
  function int(v) { if (v == null) return 0; if (typeof v === 'boolean') return v ? 1 : 0; if (typeof v === 'number') return v; if (v instanceof Flt) return tamYap(v.v); if (typeof v === 'string') { var m = /^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?/.exec(v); return m ? tamYap(parseFloat(m[0])) : 0; } return v instanceof Arr ? (v.boy() ? 1 : 0) : 1; }
  function flt(v) { if (v instanceof Flt) return v.v; if (typeof v === 'string') { var m = /^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?/.exec(v); return m ? parseFloat(m[0]) : 0; } return int(v); }

  /* ---------- Sözcükleme ---------- */
  var OPS = ['<=>', '**=', '...', '===', '!==', '??=', '?->', '<<=', '>>=', '=>', '->', '::', '++', '--', '==', '!=', '<>', '<=', '>=', '&&', '||', '??', '+=', '-=', '*=', '/=', '.=', '%=', '|=', '&=', '^=', '<<', '>>', '**'];
  var AD = /[A-Za-z_\u0080-\uffff]/, ADD = /[A-Za-z0-9_\u0080-\uffff]/;
  function derle(k) { // yazım hatası
    return new PhpHata('yazim', k[0], k[1]);
  }
  function sozcukle(s) {
    var i = 0, l = 1, T = [], n = s.length;
    function it(t, v, x) { var o = { t: t, v: v, l: l }; if (x) for (var k in x) o[k] = x[k]; T.push(o); return o; }
    function html() {
      var a = i, j = s.indexOf('<?php', i), e = s.indexOf('<?=', i), k = j < 0 ? e : e < 0 ? j : Math.min(j, e), son = k < 0 ? n : k, m = s.slice(a, son);
      if (m) it('html', m); l += m.split('\n').length - 1; i = son; if (k < 0) return;
      if (k === e) { i += 3; it('ad', 'echo', { kisa: 1 }); } else i += 5;
      php(k === e);
    }
    function kapat() { it('op', ';', { oto: 1 }); i += 2; if (s[i] === '\r') i++; if (s[i] === '\n') { i++; l++; } }
    function php() {
      while (i < n) {
        var c = s[i];
        if (c === '\n') { l++; i++; continue; } if (c === ' ' || c === '\t' || c === '\r' || c === '\u00a0') { i++; continue; }
        if (c === '?' && s[i + 1] === '>') { kapat(); return html(); }
        if ((c === '#' && s[i + 1] !== '[') || (c === '/' && s[i + 1] === '/')) { while (i < n && s[i] !== '\n' && !(s[i] === '?' && s[i + 1] === '>')) i++; continue; }
        if (c === '/' && s[i + 1] === '*') { var b = s.indexOf('*/', i + 2); if (b < 0) throw derle(['Açılan /* açıklaması */ ile kapanmamış.', l]); l += s.slice(i, b).split('\n').length - 1; i = b + 2; continue; }
        if (c === '$' && AD.test(s[i + 1] || '')) { var a = ++i; while (i < n && ADD.test(s[i])) i++; it('var', s.slice(a, i)); continue; }
        if (/\d/.test(c) || (c === '.' && /\d/.test(s[i + 1] || ''))) { var m = /^(0[xX][\da-fA-F]+|(\d[\d_]*)?(\.\d+)?([eE][+-]?\d+)?\.?)/.exec(s.slice(i))[0]; if (/\.$/.test(m) && (s[i + m.length] === '.' || !/^\d+\.$/.test(m) || /[ =$"'A-Za-z]/.test(s[i + m.length] || ' '))) m = m.slice(0, -1); i += m.length; m = m.replace(/_/g, ''); it('sayi', /[.eE]/.test(m) && !/^0x/i.test(m) ? new Flt(parseFloat(m)) : sayi(/^0\d/.test(m) ? parseInt(m, 8) : Number(m))); continue; }
        if (AD.test(c) || (c === '\\' && AD.test(s[i + 1] || ''))) { var q = i; i++; while (i < n && (ADD.test(s[i]) || s[i] === '\\')) i++; it('ad', s.slice(q, i).replace(/^\\/, '')); continue; }
        if (c === "'") { tekT(); continue; } if (c === '"') { ciftT(); continue; }
        if (/[“”‘’]/.test(c)) throw derle(['Eğik tırnak (' + c + ') kullanılmış. Düz tırnak yaz: " ya da \'', l]);
        var o = OPS.filter(function (x) { return s.startsWith(x, i); })[0] || c; if (o.length === 1 && !/[-+*\/%=<>!.,;:?()\[\]{}&|^~@$]/.test(o)) throw derle(['Beklenmeyen karakter: ' + o, l]);
        it('op', o); i += o.length;
      }
    }
    function tekT() { var b = l, o = '', q = i++; while (i < n && s[i] !== "'") { if (s[i] === '\\' && (s[i + 1] === "'" || s[i + 1] === '\\')) i++; if (s[i] === '\n') l++; o += s[i++]; } if (i >= n) throw derle(["Açılan ' tırnağı kapanmamış.", b]); i++; T.push({ t: 'str', v: o, l: b, k: q }); }
    function ciftT() {
      var b = l, p = [], o = ''; i++;
      function at() { if (o) p.push(o); o = ''; }
      while (i < n && s[i] !== '"') {
        var c = s[i];
        if (c === '\\') { var d = s[i + 1], E = { n: '\n', t: '\t', r: '\r', '"': '"', '\\': '\\', $: '$', e: '\x1b', 0: '\0' }; if (d === 'u' && s[i + 2] === '{') { var u = s.indexOf('}', i); o += String.fromCodePoint(parseInt(s.slice(i + 3, u), 16)); i = u + 1; continue; } if (d === 'x' && (E = /^[\da-fA-F]{1,2}/.exec(s.slice(i + 2, i + 4)))) { o += String.fromCharCode(parseInt(E[0], 16)); i += 2 + E[0].length; continue; } if (E && d in E) { o += E[d]; i += 2; continue; } o += c; i++; continue; }
        if (c === '$' && AD.test(s[i + 1] || '')) {
          at(); var a = ++i; while (i < n && ADD.test(s[i])) i++; var e = { k: 'var', ad: s.slice(a, i), l: l }, m = /^\[(?:(-?\d+)|\$([A-Za-z_]\w*)|([A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*))\]/.exec(s.slice(i, i + 80));
          if (m) { e = { k: 'ind', a: e, i: m[1] != null ? { k: 'sabit', v: anahtarS(m[1]) } : m[2] ? { k: 'var', ad: m[2], l: l } : { k: 'sabit', v: m[3] }, l: l }; i += m[0].length; }
          else if (s[i] === '[') throw derle(['Çift tırnak içinde dizi elemanını süslü paranteze al: "{$kitap[\'ad\']}"', l]);
          else if (s[i] === '-' && s[i + 1] === '>' && AD.test(s[i + 2] || '')) { var z = i += 2; while (ADD.test(s[i] || '')) i++; e = { k: 'ozl', a: e, ad: { k: 'sabit', v: s.slice(z, i) }, l: l }; }
          p.push(e); continue;
        }
        if (c === '{' && s[i + 1] === '$') { at(); var der = 1, j = i + 1, tk = ''; while (j < n && der) { if (tk) { if (s[j] === tk) tk = ''; } else if (s[j] === "'" || s[j] === '"') tk = s[j]; else if (s[j] === '{') der++; else if (s[j] === '}') der--; j++; } if (der) throw derle(['Metnin içindeki { kapanmamış.', l]); var alt = sozcukle('<?php ' + s.slice(i + 1, j - 1)); alt.forEach(function (x) { x.l = l; }); p.push(new Ayr(alt).ifade(0)); i = j; continue; }
        if (c === '\n') l++; o += c; i++;
      }
      if (i >= n) throw derle(['Açılan " tırnağı kapanmamış.', b]); i++; at();
      if (!p.length) T.push({ t: 'str', v: '', l: b }); else if (p.length === 1 && typeof p[0] === 'string') T.push({ t: 'str', v: p[0], l: b }); else T.push({ t: 'sab', v: p, l: b });
    }
    html(); l = Math.max(l, 1); T.push({ t: 'son', v: 'dosya sonu', l: l }); return T;
  }

  /* ---------- Ayrıştırma ---------- */
  var IKI = { or: 1, xor: 2, and: 3, '??': 7, '||': 8, '&&': 9, '|': 10, '^': 11, '&': 12, '==': 13, '!=': 13, '<>': 13, '===': 13, '!==': 13, '<=>': 13, '<': 14, '>': 14, '<=': 14, '>=': 14, '.': 15, '<<': 16, '>>': 16, '+': 17, '-': 17, '*': 18, '/': 18, '%': 18, '**': 22 };
  var ATA = { '=': 1, '+=': 1, '-=': 1, '*=': 1, '/=': 1, '.=': 1, '%=': 1, '**=': 1, '??=': 1 };
  var TIPLER = { int: 'int', integer: 'int', float: 'float', double: 'float', string: 'string', bool: 'bool', boolean: 'bool', array: 'array', object: 'object' };
  function Ayr(T) { this.T = T; this.p = 0; }
  Ayr.prototype = {
    b: function () { return this.T[this.p]; },
    op: function (v) { var x = this.T[this.p]; return x.t === 'op' && x.v === v; },
    ad: function (v) { var x = this.T[this.p]; return x.t === 'ad' && x.v.toLowerCase() === v; },
    al: function (v) { if (this.op(v)) { this.p++; return true; } return false; },
    alAd: function (v) { if (this.ad(v)) { this.p++; return true; } return false; },
    hata: function (m) { var x = this.b(), o = this.T[this.p - 1]; throw derle([m, (x.t === 'son' || (o && x.l > o.l)) && o ? o.l : x.l]); },
    goster: function (x) { return x.t === 'var' ? '$' + x.v : x.t === 'son' ? 'dosya sonu' : x.t === 'str' ? "'" + x.v.slice(0, 20) + "'" : x.t === 'html' || x.oto ? '?>' : x.t === 'sab' ? '"…"' : String(J(x.v)); },
    iste: function (v) {
      if (this.al(v)) return; var x = this.b(), o = this.T[this.p - 1];
      if (v === ';') this.hata('Satırın sonunda noktalı virgül (;) eksik' + (x.t === 'son' ? '.' : ' ya da “' + this.goster(x) + '” burada olmamalı.'));
      this.hata('“' + v + '” bekleniyordu, “' + this.goster(x) + '” geldi.' + (v === ')' ? ' Parantezleri say.' : ''));
    },
    program: function () { var g = []; while (this.b().t !== 'son') { if (this.op('}')) this.hata('Fazladan bir } var: açılan süslü parantezden fazla kapatılmış.'); g.push(this.cumle()); } return g; },
    blok: function () { // { ... } ya da tek cümle
      if (this.op('{')) return this.suslu(); return [this.cumle()];
    },
    suslu: function () { var ac = this.b().l; this.iste('{'); var g = []; while (!this.op('}')) { if (this.b().t === 'son') throw derle(['Bu satırda açılan { kapanmamış. Bir } eksik.', ac]); g.push(this.cumle()); } this.p++; return g; },
    iki: function (son) { // : ... endX;
      var g = [], t = this; while (!son.some(function (s) { return t.ad(s); })) { if (this.b().t === 'son') this.hata(son[son.length - 1] + '; eksik.'); g.push(this.cumle()); } return g;
    },
    kosul: function () { this.iste('('); var e = this.ifade(0); this.iste(')'); return e; },
    cumle: function () {
      var x = this.b(), l = x.l, r = this.cumle_(); r.l = l; return r;
    },
    cumle_: function () {
      var x = this.b(), e, g;
      if (x.t === 'html') { this.p++; return { k: 'html', v: x.v }; }
      if (this.op('{')) return { k: 'blok', g: this.suslu() };
      if (this.al(';')) return { k: 'bos' };
      if (x.t === 'ad') {
        var a = x.v.toLowerCase(), sonra = this.T[this.p + 1], cagri = sonra.t === 'op' && sonra.v === '(';
        switch (a) {
          case 'echo': this.p++; e = [this.ifade(0)]; while (this.al(',')) e.push(this.ifade(0)); this.iste(';'); return { k: 'echo', e: e };
          case 'if': this.p++; return this.eger();
          case 'elseif': case 'else': this.hata('“' + a + '” bir if bloğunun hemen ardından gelmeli; araya başka satır girmiş ya da öncesindeki } eksik.');
          case 'while': this.p++; e = this.kosul(); if (this.al(':')) { g = this.iki(['endwhile']); this.p++; this.iste(';'); } else g = this.blok(); return { k: 'while', e: e, g: g };
          case 'do': this.p++; g = this.blok(); if (!this.alAd('while')) this.hata('do bloğundan sonra while bekleniyordu.'); e = this.kosul(); this.iste(';'); return { k: 'do', e: e, g: g };
          case 'for': this.p++; return this.icin();
          case 'foreach': this.p++; return this.her();
          case 'switch': this.p++; return this.sec();
          case 'break': case 'continue': this.p++; e = 1; if (this.b().t === 'sayi') { e = this.b().v; this.p++; } this.iste(';'); return { k: a, n: e };
          case 'return': this.p++; e = this.op(';') ? null : this.ifade(0); this.iste(';'); return { k: 'return', e: e };
          case 'function': if (sonra.t === 'ad' || (sonra.v === '&' && this.T[this.p + 2].t === 'ad')) { this.p++; this.al('&'); var ad = this.b().v; this.p++; return { k: 'fn', d: this.islev(ad) }; } break;
          case 'global': this.p++; g = []; do { g.push(this.b().v); this.p++; } while (this.al(',')); this.iste(';'); return { k: 'global', a: g };
          case 'static': if (sonra.t === 'var') { this.p++; g = []; do { var ad2 = this.b().v; this.p++; g.push({ ad: ad2, e: this.al('=') ? this.ifade(0) : null }); } while (this.al(',')); this.iste(';'); return { k: 'static', a: g }; } break;
          case 'unset': this.p++; this.iste('('); g = []; do { if (this.op(')')) break; g.push(this.ifade(0)); } while (this.al(',')); this.iste(')'); this.iste(';'); return { k: 'unset', a: g };
          case 'const': this.p++; var ad3 = this.b().v; this.p++; this.iste('='); e = this.ifade(0); this.iste(';'); return { k: 'const', ad: ad3, e: e };
          case 'declare': this.p++; this.kosul(); this.iste(';'); return { k: 'bos' };
          case 'try': this.p++; return this.dene();
          case 'class': case 'interface': case 'trait': case 'namespace': case 'use': case 'abstract': case 'final': case 'enum': this.hata('Bu editör “' + a + '” yazımını bilmiyor (bu sınavın konusu değil). Denemek istersen kodu XAMPP’ta çalıştır.');
        }
        void cagri;
      }
      e = this.ifade(0); this.iste(';'); return { k: 'ifade', e: e };
    },
    eger: function () {
      var d = [], son = null, c = this.kosul();
      if (this.al(':')) {
        d.push([c, this.iki(['elseif', 'else', 'endif'])]);
        for (;;) { if (this.alAd('elseif')) { c = this.kosul(); this.iste(':'); d.push([c, this.iki(['elseif', 'else', 'endif'])]); } else if (this.alAd('else')) { this.iste(':'); son = this.iki(['endif']); } else { this.p++; this.iste(';'); break; } }
        return { k: 'if', d: d, son: son };
      }
      d.push([c, this.blok()]);
      for (;;) {
        if (this.alAd('elseif')) { c = this.kosul(); d.push([c, this.blok()]); }
        else if (this.ad('else') && this.T[this.p + 1].t === 'ad' && this.T[this.p + 1].v.toLowerCase() === 'if') { this.p += 2; c = this.kosul(); d.push([c, this.blok()]); }
        else if (this.alAd('else')) { if (this.op('(')) this.hata('else koşul almaz. Koşul yazacaksan elseif (…) kullan.'); son = this.blok(); break; }
        else break;
      }
      return { k: 'if', d: d, son: son };
    },
    icin: function () {
      var t = this; function lst(s) { var o = []; while (!t.op(s)) { o.push(t.ifade(0)); if (!t.al(',')) break; } if (!t.al(s)) t.hata(s === ';' ? 'for parantezinde bölümler noktalı virgülle ayrılır: for ($i = 0; $i < 5; $i++)' : '“)” bekleniyordu.'); return o; }
      this.iste('('); var a = lst(';'), b = lst(';'), c = lst(')'), g; if (this.al(':')) { g = this.iki(['endfor']); this.p++; this.iste(';'); } else g = this.blok(); return { k: 'for', a: a, b: b, c: c, g: g };
    },
    her: function () {
      this.iste('('); var e = this.ifade(0), k = null, r, v, g; if (!this.alAd('as')) this.hata('foreach içinde “as” eksik: foreach ($liste as $eleman)');
      r = this.al('&'); v = this.ifade(5); if (this.al('=>')) { k = v; r = this.al('&'); v = this.ifade(5); } this.iste(')');
      if (this.al(':')) { g = this.iki(['endforeach']); this.p++; this.iste(';'); } else g = this.blok(); return { k: 'her', e: e, ak: k, av: v, r: r, g: g };
    },
    sec: function () {
      var e = this.kosul(), d = [], iki = this.al(':'); if (!iki) this.iste('{');
      while (!(iki ? this.ad('endswitch') : this.op('}'))) {
        if (this.b().t === 'html' && !this.b().v.trim()) { this.p++; continue; }
        var c = null; if (this.alAd('case')) c = this.ifade(0); else if (!this.alAd('default')) this.hata('switch içinde case ya da default bekleniyordu.'); if (!this.al(':') && !this.al(';')) this.hata('case satırının sonunda : eksik.');
        var g = []; while (!this.ad('case') && !this.ad('default') && !(iki ? this.ad('endswitch') : this.op('}'))) { if (this.b().t === 'son') this.hata('switch bloğunun } parantezi eksik.'); g.push(this.cumle()); } d.push([c, g]);
      }
      this.p++; if (iki) this.iste(';'); return { k: 'sec', e: e, d: d };
    },
    dene: function () {
      var g = this.suslu(), y = [], s = null;
      while (this.alAd('catch')) { this.iste('('); var tp = [this.b().v], v = null; this.p++; while (this.al('|')) { tp.push(this.b().v); this.p++; } if (this.b().t === 'var') { v = this.b().v; this.p++; } this.iste(')'); y.push({ t: tp, v: v, g: this.suslu() }); }
      if (this.alAd('finally')) s = this.suslu(); return { k: 'dene', g: g, y: y, s: s };
    },
    tip: function () { // tür bildirimi: ?int, array|null ...
      var t = null, n = false; if (this.al('?')) n = true;
      while (this.b().t === 'ad') { var a = this.b().v.toLowerCase(); this.p++; if (a === 'null') n = true; else t = t ? 'mixed' : a; if (!this.al('|')) break; } return t ? { t: t, n: n } : null;
    },
    islev: function (ad) {
      var d = { ad: ad, p: [], l: this.b().l, kul: [] }; this.iste('(');
      while (!this.op(')')) { var t = this.tip(), r = this.al('&'), c = this.al('...'), x = this.b(); if (x.t !== 'var') this.hata('Fonksiyon parametresi $ ile başlamalı.'); this.p++; d.p.push({ ad: x.v, t: t, r: r, c: c, v: this.al('=') ? this.ifade(0) : undefined }); if (!this.al(',')) break; }
      this.iste(')');
      if (this.alAd('use')) { this.iste('('); while (!this.op(')')) { var rr = this.al('&'); d.kul.push({ ad: this.b().v, r: rr }); this.p++; if (!this.al(',')) break; } this.iste(')'); }
      if (this.al(':')) d.don = this.tip(); d.g = this.suslu(); return d;
    },
    ifade: function (m) {
      var s = this.on(), x, o, g;
      for (;;) {
        x = this.b(); o = x.t === 'op' ? x.v : x.t === 'ad' ? x.v.toLowerCase() : null; if (o == null) return s;
        if (ATA.hasOwnProperty(o) && x.t === 'op') {
          if (!/^(var|ind|ozl|dizi)$/.test(s.k)) { if (m > 4) return s; this.hata('Atamanın solunda bir değişken olmalı. Karşılaştırma yapıyorsan == ya da === kullan.'); }
          this.p++; if (o === '=' && this.op('&')) { this.p++; s = { k: 'refata', a: s, b: this.ifade(4), l: x.l }; continue; }
          s = { k: 'ata', o: o.slice(0, -1), a: s, b: this.ifade(4), l: x.l }; continue;
        }
        if (o === '?' && x.t === 'op') { if (m > 5) return s; this.p++; if (this.al(':')) s = { k: 'uc', e: s, a: null, b: this.ifade(6), l: x.l }; else { g = this.ifade(4); this.iste(':'); s = { k: 'uc', e: s, a: g, b: this.ifade(6), l: x.l }; } continue; }
        if (o === 'instanceof') { this.p++; var ad = this.b().v; this.p++; s = { k: 'ornegi', e: s, ad: ad }; continue; }
        g = IKI.hasOwnProperty(o) ? IKI[o] : 0; if (!g || g < m) return s; this.p++;
        var sag = o === '??' || o === '**' ? this.ifade(g) : this.ifade(g + 1);
        if ((g === 13 || g === 14) && s.k === 'iki' && IKI[s.o] === g && !s.par) this.hata('Karşılaştırmalar zincirlenemez: 0 < $x < 10 yerine $x > 0 && $x < 10 yaz.');
        s = { k: 'iki', o: o, a: s, b: sag, l: x.l };
      }
    },
    on: function () {
      var x = this.b(), e, l = x.l;
      if (x.t === 'op') {
        switch (x.v) {
          case '!': this.p++; return { k: 'degil', e: this.ifade(19), l: l };
          case '-': case '+': this.p++; return { k: 'isaret', o: x.v, e: this.ifade(21), l: l };
          case '@': this.p++; return { k: 'sus', e: this.ifade(21), l: l };
          case '&': this.hata('& burada kullanılamaz. “ve” için && yaz.');
          case '++': case '--': this.p++; e = this.ifade(21); return { k: 'onart', o: x.v, e: e, l: l };
          case '(': var y = this.T[this.p + 1], z = this.T[this.p + 2];
            if (y.t === 'ad' && z.t === 'op' && z.v === ')' && TIPLER.hasOwnProperty(y.v.toLowerCase())) { this.p += 3; return { k: 'cevir', t: TIPLER[y.v.toLowerCase()], e: this.ifade(21), l: l }; }
            this.p++; e = this.ifade(0); this.iste(')'); if (e.k === 'iki') e.par = 1; else if (/^(var|ind|ozl|dizi)$/.test(e.k)) e = Object.assign({}, e); return this.ard(e);
          case '[': this.p++; return this.ard(this.dizi(']', l));
        }
        this.hata(x.v === ';' ? 'İfade yarım kalmış: ; işaretinden önce bir değer bekleniyordu.' : '“' + this.goster(x) + '” burada beklenmiyordu.');
      }
      if (x.t === 'son') this.hata('Kod yarım kalmış.');
      if (x.t === 'html') this.hata('Kod ?> işaretinden önce yarım kalmış.');
      this.p++;
      if (x.t === 'var') return this.ard({ k: 'var', ad: x.v, l: l });
      if (x.t === 'sayi') return { k: 'sabit', v: x.v }; if (x.t === 'str') return this.ard({ k: 'sabit', v: x.v, l: l }); if (x.t === 'sab') return this.ard({ k: 'sab', p: x.v, l: l });
      var a = x.v.toLowerCase();
      switch (a) {
        case 'true': return { k: 'sabit', v: true }; case 'false': return { k: 'sabit', v: false }; case 'null': return { k: 'sabit', v: null };
        case 'array': if (this.op('(')) { this.p++; return this.ard(this.dizi(')', l)); } break;
        case 'list': if (this.op('(')) { this.p++; return this.dizi(')', l); } break;
        case 'isset': this.iste('('); e = []; while (!this.op(')')) { e.push(this.ifade(0)); if (!this.al(',')) break; } this.iste(')'); return { k: 'isset', a: e, l: l };
        case 'empty': this.iste('('); e = this.ifade(0); this.iste(')'); return { k: 'empty', e: e, l: l };
        case 'exit': case 'die': e = null; if (this.al('(')) { if (!this.op(')')) e = this.ifade(0); this.iste(')'); } return { k: 'exit', e: e, l: l };
        case 'print': return { k: 'print', e: this.ifade(4), l: l };
        case 'fn': { var d = { ad: '{closure}', p: [], kul: [], ok: 1 }, g = this.islevBas(d); this.iste('=>'); d.e = this.ifade(4); void g; return { k: 'kap', d: d, l: l }; }
        case 'function': this.al('&'); return this.ard({ k: 'kap', d: this.islev('{closure}'), l: l });
        case 'match': if (this.op('(')) return this.esle(l); break;
        case 'throw': return { k: 'at', e: this.ifade(0), l: l };
        case 'include': case 'include_once': case 'require': case 'require_once': return { k: 'dahil', o: a, e: this.ifade(4), l: l };
        case 'new': var ad = this.b().v; this.p++; e = []; if (this.al('(')) { while (!this.op(')')) { e.push(this.ifade(0)); if (!this.al(',')) break; } this.iste(')'); } return this.ard({ k: 'yeni', ad: ad, a: e, l: l });
      }
      if (this.op('(')) return this.ard(this.cagri({ k: 'cagri', ad: x.v, l: l }));
      if (this.b().t === 'var' || this.b().t === 'str') this.p--, this.hata('“' + x.v + '” tanınmadı. Yazım hatası olabilir.');
      return this.ard({ k: 'sbt', ad: x.v, l: l });
    },
    islevBas: function (d) { this.al('&'); this.iste('('); while (!this.op(')')) { var t = this.tip(), r = this.al('&'), c = this.al('...'), x = this.b(); if (x.t !== 'var') this.hata('Parametre $ ile başlamalı.'); this.p++; d.p.push({ ad: x.v, t: t, r: r, c: c, v: this.al('=') ? this.ifade(0) : undefined }); if (!this.al(',')) break; } this.iste(')'); if (this.al(':')) d.don = this.tip(); },
    esle: function (l) {
      var e = this.kosul(), d = []; this.iste('{');
      while (!this.op('}')) { var c = null; if (this.alAd('default')) this.al(','); else { c = []; do { if (this.op('=>')) break; c.push(this.ifade(0)); } while (this.al(',')); } this.iste('=>'); d.push([c, this.ifade(0)]); if (!this.al(',')) break; }
      this.iste('}'); return { k: 'esle', e: e, d: d, l: l };
    },
    dizi: function (son, l) {
      var o = []; while (!this.op(son)) { if (this.op(',')) { this.p++; o.push(null); continue; } var y = this.al('...'), r = this.al('&'), a = this.ifade(0), k = null; if (this.al('=>')) { k = a; r = this.al('&'); a = this.ifade(0); } o.push({ k: k, v: a, y: y, r: r }); if (!this.al(',')) break; }
      if (!this.op(son)) this.hata('Dizide “' + son + '” ya da virgül eksik: “' + this.goster(this.b()) + '” geldi.'); this.p++; return { k: 'dizi', o: o, l: l };
    },
    cagri: function (d) {
      this.iste('('); d.a = []; while (!this.op(')')) { var y = this.al('...'), n = null; if (y && this.op(')')) { d.ilk = 1; break; } if (this.b().t === 'ad' && this.T[this.p + 1].t === 'op' && this.T[this.p + 1].v === ':' && this.T[this.p + 2].v !== ':') { n = this.b().v; this.p += 2; } d.a.push({ e: this.ifade(0), y: y, n: n }); if (!this.al(',')) break; }
      if (!this.op(')')) { var g = this.b(); this.hata('Fonksiyon çağrısında “)” ya da virgül eksik: “' + this.goster(g) + '” geldi.'); } this.p++; return d;
    },
    ard: function (e) {
      for (;;) {
        var x = this.b(), l = x.l; if (x.t !== 'op') return e;
        if (x.v === '[') { this.p++; if (this.al(']')) { e = { k: 'ind', a: e, i: null, l: l }; continue; } var i = this.ifade(0); if (!this.al(']')) this.hata('Köşeli parantez ] eksik.'); e = { k: 'ind', a: e, i: i, l: l }; }
        else if (x.v === '->' || x.v === '?->') { this.p++; var a = this.b(), ad; if (this.al('{')) { ad = this.ifade(0); this.iste('}'); } else { if (a.t !== 'ad' && a.t !== 'var') this.hata('-> işaretinden sonra özellik adı bekleniyordu.'); this.p++; ad = a.t === 'ad' ? { k: 'sabit', v: a.v } : { k: 'var', ad: a.v, l: l }; } if (this.op('(')) { e = this.cagri({ k: 'metot', a_: e, ad: ad, l: l }); } else e = { k: 'ozl', a: e, ad: ad, ns: x.v === '?->', l: l }; }
        else if (x.v === '(' && e.k !== 'sabit' && e.k !== 'sbt') e = this.cagri({ k: 'cagriD', f: e, l: l });
        else if (x.v === '++' || x.v === '--') { if (!/^(var|ind|ozl)$/.test(e.k)) this.hata(x.v + ' yalnız bir değişkenle kullanılır.'); this.p++; return { k: 'sonart', o: x.v, e: e, l: l }; }
        else if (x.v === '::') this.hata('Bu editör sınıf yazımını (::) bilmiyor.');
        else return e;
      }
    }
  };

  /* ---------- Çalıştırma ---------- */
  var SABIT = { PHP_EOL: '\n', PHP_INT_MAX: Number.MAX_SAFE_INTEGER, ENT_QUOTES: 3, ENT_COMPAT: 2, ENT_NOQUOTES: 0, ENT_HTML5: 48, ENT_SUBSTITUTE: 8, JSON_PRETTY_PRINT: 128, JSON_UNESCAPED_UNICODE: 256, JSON_UNESCAPED_SLASHES: 64, JSON_PRESERVE_ZERO_FRACTION: 1024, JSON_THROW_ON_ERROR: 4194304, JSON_NUMERIC_CHECK: 32, JSON_ERROR_NONE: 0, JSON_ERROR_SYNTAX: 4, JSON_OBJECT_AS_ARRAY: 1, JSON_INVALID_UTF8_SUBSTITUTE: 2097152,
    FILTER_VALIDATE_INT: 257, FILTER_VALIDATE_FLOAT: 259, FILTER_VALIDATE_BOOLEAN: 258, FILTER_VALIDATE_BOOL: 258, FILTER_VALIDATE_EMAIL: 274, FILTER_DEFAULT: 516, FILTER_UNSAFE_RAW: 516, FILTER_NULL_ON_FAILURE: 134217728, FILTER_SANITIZE_SPECIAL_CHARS: 515, FILTER_SANITIZE_FULL_SPECIAL_CHARS: 522, FILTER_SANITIZE_NUMBER_INT: 519, INPUT_POST: 0, INPUT_GET: 1, LOCK_EX: 2, LOCK_SH: 1, FILE_APPEND: 8, FILE_IGNORE_NEW_LINES: 2, FILE_SKIP_EMPTY_LINES: 4,
    SORT_REGULAR: 0, SORT_NUMERIC: 1, SORT_STRING: 2, SORT_ASC: 4, SORT_DESC: 3, COUNT_RECURSIVE: 1, ARRAY_FILTER_USE_KEY: 2, ARRAY_FILTER_USE_BOTH: 1, STR_PAD_RIGHT: 1, STR_PAD_LEFT: 0, STR_PAD_BOTH: 2, M_PI: new Flt(Math.PI), PHP_VERSION: '8.5.12', E_ALL: 30719, UPLOAD_ERR_OK: 0, PHP_ROUND_HALF_UP: 1, DIRECTORY_SEPARATOR: '/' };

  function calistir(kaynak, a) {
    a = a || {}; var dosyalar = Object.assign({}, a.dosyalar || {}), cikti = '', uyari = [], baslik = [], kod = 200, G = new Map(), FN = {}, STAT = new Map(), say = 0, sinir = a.sinir || 1500000, sus = 0, satir = 1, jsonHata = 0, yazilan = [], derin = 0, KLASOR = '/xampp/htdocs/' + (a.klasor || 'proje'), ANA = a.ad || 'index.php', SBT = Object.create(SABIT), tohum = a.tohum;
    function yaz(s) { cikti += s; if (cikti.length > 400000) throw new PhpHata('sinir', 'Çok fazla çıktı üretildi. Döngü durmuyor olabilir.', satir); }
    function uyar(m, tr) { if (!sus) uyari.push({ m: m, l: satir, t: tr || 'Warning' }); }
    function at(t, m) { throw new PhpHata(t, m, satir); }
    function str(v) {
      if (v == null) return ''; if (typeof v === 'string') return v; if (typeof v === 'boolean') return v ? '1' : ''; if (typeof v === 'number') return String(v); if (v instanceof Flt) return onda(v.v, 14);
      if (v instanceof Arr) { uyar('Array to string conversion'); return 'Array'; } return at('Error', 'Object of class ' + (v instanceof Fn ? 'Closure' : v.sinif || 'stdClass') + ' could not be converted to string');
    }
    function num(v, o, x, y) {
      if (v == null) return 0; if (typeof v === 'number' || v instanceof Flt) return v; if (typeof v === 'boolean') return v ? 1 : 0;
      if (typeof v === 'string') { if (sayisal(v)) return sayiS(v); var m = /^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?/.exec(v); if (m) { uyar('A non-numeric value encountered'); return sayiS(m[0]); } }
      return at('TypeError', 'Unsupported operand types: ' + tur(x) + ' ' + o + ' ' + tur(y));
    }
    function hesap(o, a, b) {
      if (o === '.') return str(a) + str(b);
      if (o === '+' && a instanceof Arr && b instanceof Arr) { var r = kopya(a); b.m.forEach(function (v, k) { if (!r.m.has(k)) r.koy(k, kopya(b.al(k))); }); return r; }
      var x = num(a, o, a, b), y = num(b, o, a, b), f = x instanceof Flt || y instanceof Flt, p = J(x), q = J(y), z;
      switch (o) {
        case '+': z = p + q; break; case '-': z = p - q; break; case '*': z = p * q; break; case '**': z = Math.pow(p, q); if (q < 0) f = true; break;
        case '/': if (q === 0) at('DivisionByZeroError', 'Division by zero'); z = p / q; if (!f) return Number.isInteger(z) ? z || 0 : new Flt(z); break;
        case '%': p = tamYap(p); q = tamYap(q); if (q === 0) at('DivisionByZeroError', 'Modulo by zero'); return p % q || 0;
        case '&': return (int(x) & int(y)); case '|': return (int(x) | int(y)); case '^': return (int(x) ^ int(y)); case '<<': return sayi(int(x) * Math.pow(2, int(y))); case '>>': return Math.floor(int(x) / Math.pow(2, int(y)));
      }
      return f ? new Flt(z) : sayi(z);
    }
    function kars(a, b) { // <=> ; karşılaştırılamazsa NaN
      if (typeof a === 'boolean' || typeof b === 'boolean' || (a == null && typeof b !== 'string') || (b == null && typeof a !== 'string')) { a = bool(a); b = bool(b); return a === b ? 0 : a ? 1 : -1; }
      if (a == null) a = ''; if (b == null) b = '';
      var sa = typeof a === 'string', sb = typeof b === 'string';
      if (sa && sb) { if (sayisal(a) && sayisal(b)) { a = parseFloat(a); b = parseFloat(b); } return a === b ? 0 : bayt(a, b); }
      if (a instanceof Arr || b instanceof Arr) { if (!(a instanceof Arr)) return -1; if (!(b instanceof Arr)) return 1; if (a.boy() !== b.boy()) return a.boy() < b.boy() ? -1 : 1; for (var k of a.ks()) { if (!b.var_(k)) return NaN; var c = kars(a.al(k), b.al(k)); if (c) return c; } return 0; }
      if (a instanceof Obj || b instanceof Obj || a instanceof Fn || b instanceof Fn) { if (a === b) return 0; if (a instanceof Obj && b instanceof Obj) { var fark = 0; if (a.m.size !== b.m.size) return a.m.size < b.m.size ? -1 : 1; a.m.forEach(function (v, k) { if (!fark) fark = b.m.has(k) ? kars(v, b.m.get(k)) : NaN; }); return fark; } return NaN; }
      if (sa) { if (sayisal(a)) a = parseFloat(a); else { b = str(b); return a === b ? 0 : bayt(a, b); } } if (sb) { if (sayisal(b)) b = parseFloat(b); else { a = str(a); return a === b ? 0 : bayt(a, b); } }
      a = J(a); b = J(b); return a === b ? 0 : a < b ? -1 : a > b ? 1 : NaN;
    }
    function bayt(a, b) { return a < b ? -1 : a > b ? 1 : 0; } // kod birimi sırası; derste geçen harflerde UTF-8 sırasıyla aynı
    function ayni(a, b) {
      if (a == null || b == null) return a == null && b == null; if (tur(a) !== tur(b)) return false; if (a instanceof Flt) return a.v === b.v;
      if (a instanceof Arr) { var x = a.ks(), y = b.ks(); return x.length === y.length && x.every(function (k, i) { return k === y[i] && ayni(a.al(k), b.al(k)); }); } return a === b;
    }
    function anahtar(k) {
      if (typeof k === 'string') return anahtarS(k); if (typeof k === 'number') return k; if (k == null) return ''; if (typeof k === 'boolean') return k ? 1 : 0; if (k instanceof Flt) return tamYap(k.v);
      return at('TypeError', 'Cannot access offset of type ' + tur(k) + ' on array');
    }
    function tirnakli(k) { return typeof k === 'number' ? k : '"' + k + '"'; }
    function indis(d, k) {
      if (d instanceof Arr) { k = anahtar(k); if (d.var_(k)) return d.al(k); uyar('Undefined array key ' + tirnakli(k)); return null; }
      if (typeof d === 'string') { if (typeof k === 'string' && !/^-?\d+$/.test(k)) at('TypeError', 'Cannot access offset of type string on string'); var i = int(k), c = Array.from(d), z = i < 0 ? i + c.length : i; if (z < 0 || z >= c.length) { uyar('Uninitialized string offset ' + i); return ''; } return c[z]; }
      if (d instanceof Obj || d instanceof Fn) at('Error', 'Cannot use object of type ' + (d instanceof Fn ? 'Closure' : d.sinif || 'stdClass') + ' as array');
      uyar('Trying to access array offset on ' + (typeof d === 'boolean' ? String(d) : tur(d))); return null;
    }
    /* Yer: okunup yazılabilen konum */
    function yer(e, C) {
      switch (e.k) {
        case 'var': return { al: function () { var r = C.d.get(e.ad); return r ? r.v : undefined; }, koy: function (v) { var r = C.d.get(e.ad); if (r) r.v = v; else C.d.set(e.ad, new Ref(v)); }, ref: function () { var r = C.d.get(e.ad); if (!r) C.d.set(e.ad, r = new Ref(null)); return r; }, bagla: function (r) { C.d.set(e.ad, r); }, sil: function () { C.d.delete(e.ad); } };
        case 'ind': {
          var ust = yer(e.a, C), k = e.i == null ? null : ev(e.i, C), ek = e.i == null;
          var hazir = function () {
            var d = ust.al(); satir = e.l;
            if (d == null) { d = new Arr(); ust.koy(d); } else if (d instanceof Obj || d instanceof Fn) at('Error', 'Cannot use object of type ' + (d.sinif || 'stdClass') + ' as array');
            else if (typeof d === 'string') { if (ek) at('Error', '[] operator not supported for strings'); at(typeof k === 'string' && !sayisal(k) ? 'TypeError' : 'Error', typeof k === 'string' && !sayisal(k) ? 'Cannot access offset of type string on string' : 'Bu editör metnin tek harfini değiştirmeyi bilmiyor'); }
            else if (!(d instanceof Arr)) { if (d === false) { d = new Arr(); ust.koy(d); } else at('Error', 'Cannot use a scalar value as an array'); } return d;
          };
          return { al: function () { var d = ust.al(); if (ek) return undefined; if (d instanceof Arr) { var z = anahtar(k); return d.var_(z) ? d.al(z) : undefined; } if (d == null) return undefined; satir = e.l; return indis(d, k); }, koy: function (v) { var d = hazir(); if (ek) d.ekle(v); else d.koy(anahtar(k), v); }, ref: function () { var d = hazir(), z = ek ? d.n : anahtar(k), x = d.m.get(z); if (!(x instanceof Ref)) { x = new Ref(x === undefined ? null : x); d.koy(z, null); d.m.set(z, x); } return x; }, bagla: function (r) { var d = hazir(), z = ek ? d.n : anahtar(k); d.koy(z, null); d.m.set(z, r); }, sil: function () { var d = ust.al(); if (d instanceof Arr) d.sil(anahtar(k)); } };
        }
        case 'ozl': { var o = ev(e.a, C), ad = str(ev(e.ad, C)); return { al: function () { return o instanceof Obj ? o.m.get(ad) : undefined; }, koy: function (v) { if (!(o instanceof Obj)) at('Error', 'Attempt to assign property "' + ad + '" on ' + tur(o)); o.m.set(ad, v); }, ref: function () { return new Ref(o.m.get(ad)); }, bagla: function (r) { o.m.set(ad, r.v); }, sil: function () { if (o instanceof Obj) o.m.delete(ad); } }; }
        default: { var g = ev(e, C); return { al: function () { return g; }, koy: function () {}, ref: function () { return new Ref(g); }, bagla: function () {}, sil: function () {} }; }
      }
    }
    function dagit(h, v, C) { // [$a, $b] = ...
      var i = 0; h.o.forEach(function (x) { if (!x) { i++; return; } var k = x.k ? ev(x.k, C) : i++, d = v instanceof Arr ? indis(v, k) : null; if (x.v.k === 'dizi') dagit(x.v, d, C); else yer(x.v, C).koy(kopya(d)); });
    }
    function sessiz(e, C) { // isset, empty, ?? : uyarı vermeden oku
      if (e.k === 'var') { var r = C.d.get(e.ad); return r ? r.v : undefined; }
      if (e.k === 'ind' && e.i) { var d = sessiz(e.a, C); if (d == null) return undefined; var k = ev(e.i, C); if (d instanceof Arr) return d.al(anahtar(k)); if (typeof d === 'string') { if (typeof k === 'string' && !/^-?\d+$/.test(k)) return undefined; var c = Array.from(d), i = int(k); return c[i < 0 ? i + c.length : i]; } if (d instanceof Obj) return indis(d, k); return undefined; }
      if (e.k === 'ozl') { var o = sessiz(e.a, C); return o instanceof Obj ? o.m.get(str(ev(e.ad, C))) : undefined; }
      return ev(e, C);
    }
    function zorla(v, t, yerAd) { // tür bildirimine uydur
      if (!t || t.t === 'mixed' || t.t === 'void' || (v == null && t.n)) return v; var h = tur(v), i = t.t; if (i === h || i === 'iterable' && h === 'array' || i === 'callable' || i === 'stdclass' && h === 'stdClass' || i === 'object' && h === 'stdClass' || i === 'closure' && h === 'Closure') return v;
      if (i === 'float' && h === 'int') return new Flt(v);
      if (v != null && !(v instanceof Arr) && !(v instanceof Obj) && !(v instanceof Fn)) {
        if (i === 'string') return str(v); if (i === 'bool') return bool(v);
        if (i === 'int' && (h === 'bool' || (h === 'float' && Number.isInteger(v.v)) || (h === 'string' && sayisal(v) && Number.isInteger(parseFloat(v))))) return int(v); if (i === 'float' && (h === 'bool' || (h === 'string' && sayisal(v)))) return new Flt(flt(v));
      }
      if (i === 'false' && v === false) return v;
      return at('TypeError', yerAd() + ' must be of type ' + (t.n ? '?' : '') + i + ', ' + h + ' ' + 'given');
    }
    function islevCagir(f, arg, refs, adlar) {
      if (++derin > 400) { throw new PhpHata('sinir', 'Fonksiyon kendini durmadan çağırıyor.', satir); }
      var d = f.d, C = { d: new Map(), f: d }, cagSat = satir;
      if (f.bag) f.bag.forEach(function (r, k) { C.d.set(k, r instanceof Ref ? r : new Ref(kopya(r.d))); }); if (f.dis) f.dis.forEach(function (r, k) { C.d.set(k, new Ref(kopya(r.v))); });
      d.p.forEach(function (p, i) {
        if (p.c) { C.d.set(p.ad, new Ref(dizi(arg.slice(i)))); return; }
        var v, vr = i < arg.length && arg[i] !== YOK; if (adlar && adlar.hasOwnProperty(p.ad)) { v = adlar[p.ad]; vr = true; } else v = arg[i];
        if (!vr) { if (p.v === undefined) at('ArgumentCountError', 'Too few arguments to function ' + d.ad + '(), ' + arg.length + ' passed and ' + (d.p.some(function (z) { return z.v !== undefined; }) ? 'at least ' : 'exactly ') + d.p.filter(function (z) { return z.v === undefined && !z.c; }).length + ' expected'); v = ev(p.v, C); }
        else v = zorla(v, p.t, function () { return d.ad + '(): Argument #' + (i + 1) + ' ($' + p.ad + ')'; });
        if (p.r && refs && refs[i]) { refs[i].v = v; C.d.set(p.ad, refs[i]); } else C.d.set(p.ad, new Ref(kopya(v)));
      });
      var s = null; if (d.e) s = ev(d.e, C); else { var r = blok(d.g, C); if (r && r.k === 'return') s = r.v; }
      derin--; if (d.don) s = zorla(s, d.don, function () { return d.ad + '(): Return value'; }); satir = cagSat; return s;
    }
    var YOK = {};
    function cagirilan(v) { // callable
      if (v instanceof Fn) return function (x) { return islevCagir(v, x); };
      if (typeof v === 'string') { var a = v.toLowerCase(); if (FN[a]) return function (x) { return islevCagir(FN[a], x); }; if (F.hasOwnProperty(a)) return function (x) { return F[a].apply(null, x); }; } return at('TypeError', 'Argument must be a valid callback');
    }
    function cagir(e, C) {
      var ad = e.ad, k = ad && ad.toLowerCase(), f = e.k === 'cagriD' ? ev(e.f, C) : FN[k], yer_ = null; satir = e.l;
      if (typeof f === 'string') { k = f.toLowerCase(); ad = f; f = FN[k]; }
      if (e.k === 'cagriD' && f && !(f instanceof Fn)) at('Error', 'Value of type ' + tur(f) + ' is not callable');
      if (!f && !F.hasOwnProperty(k)) { if (/^(session_|password_|mysqli|setcookie|move_uploaded|curl_)/.test(k)) throw new PhpHata('bilinmiyor', 'Bu editör ' + ad + '() fonksiyonunu bilmiyor (bu sınavın konusu değil). XAMPP’ta çalışır.', e.l); at('Error', 'Call to undefined function ' + ad + '()'); }
      if (e.ilk) return f || new Fn({ ad: ad, p: [{ ad: 'x', c: 1 }], kul: [], g: [], yerlesik: k });
      var refs = [], arg = [], adlar = null, RP = REF[k];
      e.a.forEach(function (x, i) {
        if (x.y) { var l = ev(x.e, C); l.ks().forEach(function (z) { if (typeof z === 'string') (adlar = adlar || {})[z] = l.al(z); else arg.push(l.al(z)); }); return; }
        if (x.n) { (adlar = adlar || {})[x.n] = ev(x.e, C); return; }
        var r = f ? (f.d.p[i] && f.d.p[i].r) : RP && RP.indexOf(i) >= 0; if (r) { yer_ = yer(x.e, C); refs[i] = yer_.ref(); arg.push(refs[i].v); } else arg.push(kopya(ev(x.e, C)));
      });
      satir = e.l; if (f) { if (f.d.yerlesik) return F[f.d.yerlesik].apply(null, arg); return islevCagir(f, arg, refs, adlar); }
      if (adlar) { var pa = ADLI[k] || []; Object.keys(adlar).forEach(function (n) { var i = pa.indexOf(n); if (i < 0) at('Error', 'Unknown named parameter $' + n); while (arg.length < i) arg.push(undefined); arg[i] = adlar[n]; }); }
      var az = AZ[k]; if (az && arg.length < az) at('ArgumentCountError', ad + '() expects ' + (AZ2[k] ? 'at least' : 'exactly') + ' ' + az + ' argument' + (az > 1 ? 's' : '') + ', ' + arg.length + ' given');
      if (RP) return F[k].apply({ refs: refs }, arg); return F[k].apply({ refs: refs, C: C }, arg);
    }
    function ev(e, C) {
      if (++say > sinir) throw new PhpHata('sinir', 'Program çok uzun sürdü. Sonsuz döngü olabilir: koşulu ve sayacı kontrol et.', e.l || satir);
      switch (e.k) {
        case 'sabit': return e.v;
        case 'var': { var r = C.d.get(e.ad); if (!r) { satir = e.l; if (e.ad === 'GLOBALS') return null; uyar('Undefined variable $' + e.ad); return null; } return r.v === undefined ? null : r.v; }
        case 'sab': return e.p.map(function (x) { return typeof x === 'string' ? x : str(ev(x, C)); }).join('');
        case 'ind': { if (!e.i) { satir = e.l; at('Error', 'Cannot use [] for reading'); } var d = ev(e.a, C), k = ev(e.i, C); satir = e.l; return indis(d, k); }
        case 'ozl': { var o = ev(e.a, C), ad = str(ev(e.ad, C)); satir = e.l; if (o instanceof Obj) { if (o.m.has(ad)) return o.m.get(ad); uyar('Undefined property: ' + (o.sinif || 'stdClass') + '::$' + ad); return null; } if (o == null && e.ns) return null; uyar('Attempt to read property "' + ad + '" on ' + (typeof o === 'boolean' ? String(o) : tur(o))); return null; }
        case 'metot': { var n = ev(e.a_, C), m = str(ev(e.ad, C)); satir = e.l; if (n instanceof Obj && n.hata) { if (m === 'getMessage') return n.hata.mesaj; if (m === 'getLine') return n.hata.satir; if (m === 'getCode') return 0; } if (n == null) at('Error', 'Call to a member function ' + m + '() on null'); return at('Error', 'Call to undefined method stdClass::' + m + '()'); }
        case 'dizi': { var a = new Arr(); e.o.forEach(function (x) { if (!x) return; if (x.y) { var l = ev(x.v, C); if (!(l instanceof Arr)) at('Error', 'Only arrays and Traversables can be unpacked, ' + tur(l) + ' given'); l.ks().forEach(function (z) { if (typeof z === 'string') a.koy(z, kopya(l.al(z))); else a.ekle(kopya(l.al(z))); }); return; } var k = x.k ? anahtar(ev(x.k, C)) : null, v = x.r ? yer(x.v, C).ref() : kopya(ev(x.v, C)); if (x.k) { if (x.r) { a.koy(k, null); a.m.set(k, v); } else a.koy(k, v); } else a.ekle(v); }); return a; }
        case 'ata': {
          if (e.a.k === 'dizi') { var dv = ev(e.b, C); dagit(e.a, dv, C); return dv; }
          if (!e.o) { if (e.a.k === 'var') { var v0 = kopya(ev(e.b, C)), r0 = C.d.get(e.a.ad); if (r0) r0.v = v0; else C.d.set(e.a.ad, new Ref(v0)); return v0; } var y0 = yer(e.a, C), v1 = kopya(ev(e.b, C)); satir = e.l; y0.koy(v1); return v1; }
          if (e.o === '??') { var s0 = sessiz(e.a, C); if (s0 != null) return s0; var v2 = kopya(ev(e.b, C)); yer(e.a, C).koy(v2); return v2; }
          var y = yer(e.a, C), es = y.al(), sg = ev(e.b, C); if (es === undefined) { satir = e.l; if (e.a.k === 'var') uyar('Undefined variable $' + e.a.ad); else if (e.a.k === 'ind' && e.a.i) { if (e.a.a.k === 'var' && !C.d.get(e.a.a.ad)) uyar('Undefined variable $' + e.a.a.ad); uyar('Undefined array key ' + tirnakli(anahtar(ev(e.a.i, C)))); } es = null; } satir = e.l; var sn = hesap(e.o, es, sg); y.koy(sn); return sn;
        }
        case 'refata': yer(e.a, C).bagla(yer(e.b, C).ref()); return null;
        case 'onart': case 'sonart': { var yy = yer(e.e, C), v = yy.al(); if (v === undefined) { satir = e.l; if (e.e.k === 'var') uyar('Undefined variable $' + e.e.ad); else uyar('Undefined array key ' + (e.e.i ? tirnakli(anahtar(ev(e.e.i, C))) : '')); v = null; } var yn; satir = e.l; if (v == null) yn = e.o === '++' ? 1 : null; else if (typeof v === 'string' && !sayisal(v)) yn = at('TypeError', 'Bu editör metni ' + e.o + ' ile artırmayı bilmiyor'); else if (v instanceof Arr) at('TypeError', 'Cannot ' + (e.o === '++' ? 'increment' : 'decrement') + ' array'); else yn = typeof v === 'boolean' ? v : hesap(e.o[0], v, 1); yy.koy(yn); return e.k === 'onart' ? yn : v; }
        case 'iki': {
          var p, q; switch (e.o) {
            case '&&': case 'and': return bool(ev(e.a, C)) && bool(ev(e.b, C)); case '||': case 'or': return bool(ev(e.a, C)) || bool(ev(e.b, C)); case 'xor': p = bool(ev(e.a, C)); return p !== bool(ev(e.b, C));
            case '??': p = sessiz(e.a, C); return p != null ? p : ev(e.b, C);
          }
          p = ev(e.a, C); q = ev(e.b, C); satir = e.l;
          switch (e.o) { case '===': return ayni(p, q); case '!==': return !ayni(p, q); case '==': return kars(p, q) === 0; case '!=': case '<>': return kars(p, q) !== 0; case '<': return kars(p, q) < 0; case '>': return kars(p, q) > 0; case '<=': return kars(p, q) <= 0; case '>=': return kars(p, q) >= 0; case '<=>': p = kars(p, q); return isNaN(p) ? 1 : p; }
          return hesap(e.o, p, q);
        }
        case 'degil': return !bool(ev(e.e, C));
        case 'isaret': { var z = ev(e.e, C); satir = e.l; return hesap('*', z, e.o === '-' ? -1 : 1); }
        case 'sus': { sus++; try { return ev(e.e, C); } finally { sus--; } }
        case 'cevir': { var w = ev(e.e, C); satir = e.l; switch (e.t) { case 'int': return int(w); case 'float': return new Flt(flt(w)); case 'string': return str(w); case 'bool': return bool(w); case 'array': if (w instanceof Arr) return w; if (w == null) return new Arr(); if (w instanceof Obj) { var ar = new Arr(); w.m.forEach(function (x, k) { ar.koy(anahtarS(k), x); }); return ar; } return dizi([w]); default: var ob = new Obj(); if (w instanceof Arr) w.ks().forEach(function (k) { ob.m.set(String(k), w.al(k)); }); return ob; } }
        case 'uc': { var t = ev(e.e, C); return bool(t) ? (e.a ? ev(e.a, C) : t) : ev(e.b, C); }
        case 'isset': return e.a.every(function (x) { return sessiz(x, C) != null; });
        case 'empty': return !bool(sessiz(e.e, C));
        case 'print': yaz(str(ev(e.e, C))); return 1;
        case 'exit': { if (e.e) { var c = ev(e.e, C); if (typeof c === 'string') yaz(c); } throw new Dur(); }
        case 'kap': { var fn = new Fn(e.d); if (e.d.ok) fn.dis = C.d; else { fn.bag = new Map(); e.d.kul.forEach(function (u) { if (u.r) fn.bag.set(u.ad, yer({ k: 'var', ad: u.ad }, C).ref()); else fn.bag.set(u.ad, { d: ev({ k: 'var', ad: u.ad, l: e.l }, C) }); }); } if (fn.dis) fn.dis = new Map(Array.from(C.d).map(function (x) { return [x[0], new Ref(x[1].v)]; })); return fn; }
        case 'cagri': case 'cagriD': return cagir(e, C);
        case 'sbt': { satir = e.l; if (e.ad === '__DIR__') return KLASOR; if (e.ad === '__FILE__') return KLASOR + '/' + ANA; if (e.ad === '__LINE__') return e.l; if (e.ad in SBT) return SBT[e.ad]; if (e.ad.toUpperCase() in { NAN: 1 }) return new Flt(NaN); return at('Error', 'Undefined constant "' + e.ad + '"'); }
        case 'esle': { var g = ev(e.e, C); for (var i = 0; i < e.d.length; i++) if (!e.d[i][0] || e.d[i][0].some(function (x) { return ayni(ev(x, C), g); })) return ev(e.d[i][1], C); return at('UnhandledMatchError', 'Unhandled match case ' + (typeof g === 'string' ? "'" + g + "'" : str(g))); }
        case 'yeni': { var no = new Obj(); no.sinif = e.ad; if (e.ad.toLowerCase() === 'stdclass') { no.sinif = 'stdClass'; return no; } if (/Exception$|Error$/.test(e.ad)) { no.hata = new PhpHata(e.ad, e.a[0] ? str(ev(e.a[0], C)) : '', e.l); return no; } throw new PhpHata('bilinmiyor', 'Bu editör “new ' + e.ad + '” yazımını bilmiyor (bu sınavın konusu değil).', e.l); }
        case 'at': { var th = ev(e.e, C); if (!(th instanceof Obj) || !th.hata) at('Error', 'Can only throw objects'); throw th.hata; }
        case 'dahil': { var yl = yol(str(ev(e.e, C))); satir = e.l; if (yl in dosyalar) { var eski = satir; blok(new Ayr(sozcukle(dosyalar[yl])).program(), C); satir = eski; return 1; } throw new PhpHata('Error', 'Failed opening required \'' + yl + '\'', e.l); }
        case 'ornegi': { var oo = ev(e.e, C); return oo instanceof Obj && (oo.sinif || 'stdClass').toLowerCase() === e.ad.toLowerCase(); }
      }
      throw new PhpHata('bilinmiyor', 'Editörün bilmediği yazım: ' + e.k, e.l);
    }
    function tanimla(g) { g.forEach(function (s) { if (s.k === 'fn') { var a = s.d.ad.toLowerCase(); if (FN[a] && FN[a].d !== s.d || F.hasOwnProperty(a)) throw new PhpHata('Error', 'Cannot redeclare function ' + s.d.ad + '()', s.l); FN[a] = new Fn(s.d); } }); }
    function blok(g, C) { for (var i = 0; i < g.length; i++) { var r = cum(g[i], C); if (r) return r; } }
    function dongu(r) { // 0 devam, 1 kır, nesne: yukarı taşı
      if (!r) return 0; if (r.k === 'return') return r; if (r.n > 1) return { k: r.k, n: r.n - 1 }; return r.k === 'break' ? 1 : 0;
    }
    function cum(s, C) {
      if (++say > sinir) throw new PhpHata('sinir', 'Program çok uzun sürdü. Sonsuz döngü olabilir: koşulu ve sayacı kontrol et.', s.l);
      satir = s.l; var i, r, t;
      switch (s.k) {
        case 'ifade': ev(s.e, C); return; case 'echo': for (i = 0; i < s.e.length; i++) yaz(str(ev(s.e[i], C))); return; case 'html': yaz(s.v); return; case 'bos': return; case 'blok': return blok(s.g, C);
        case 'if': for (i = 0; i < s.d.length; i++) if (bool(ev(s.d[i][0], C))) return blok(s.d[i][1], C); if (s.son) return blok(s.son, C); return;
        case 'while': while (bool(ev(s.e, C))) { t = dongu(blok(s.g, C)); if (t === 1) break; if (t) return t; } return;
        case 'do': do { t = dongu(blok(s.g, C)); if (t === 1) break; if (t) return t; } while (bool(ev(s.e, C))); return;
        case 'for': s.a.forEach(function (x) { ev(x, C); }); for (;;) { r = true; s.b.forEach(function (x) { r = bool(ev(x, C)); }); if (!r) break; t = dongu(blok(s.g, C)); if (t === 1) break; if (t) return t; s.c.forEach(function (x) { ev(x, C); }); say++; if (say > sinir) throw new PhpHata('sinir', 'for döngüsü durmuyor. Koşulu ve sayacı kontrol et.', s.l); } return;
        case 'her': {
          var yy = s.r ? yer(s.e, C) : null, d = s.r ? yy.al() : ev(s.e, C); satir = s.l; if (d === undefined) d = null;
          if (d instanceof Obj && !d.hata) { var ta = new Arr(); d.m.forEach(function (v, k) { ta.koy(anahtarS(k), v); }); d = ta; }
          if (!(d instanceof Arr)) { uyar('foreach() argument must be of type array|object, ' + (typeof d === 'boolean' ? String(d) : tur(d)) + ' given'); return; }
          if (!s.r) d = kopya(d); var ks = d.ks();
          for (i = 0; i < ks.length; i++) { if (!d.var_(ks[i])) continue; if (s.r) { var h = d.m.get(ks[i]); if (!(h instanceof Ref)) { h = new Ref(h); d.m.set(ks[i], h); } yer(s.av, C).bagla(h); } else if (s.av.k === 'dizi') dagit(s.av, d.al(ks[i]), C); else yer(s.av, C).koy(kopya(d.al(ks[i]))); if (s.ak) yer(s.ak, C).koy(ks[i]); t = dongu(blok(s.g, C)); if (t === 1) break; if (t) return t; } return;
        }
        case 'sec': { var g = ev(s.e, C), bas = -1; for (i = 0; i < s.d.length && bas < 0; i++) if (s.d[i][0] && kars(g, ev(s.d[i][0], C)) === 0) bas = i; if (bas < 0) bas = s.d.findIndex(function (x) { return !x[0]; }); if (bas >= 0) for (i = bas; i < s.d.length; i++) { r = blok(s.d[i][1], C); if (r) { if (r.k === 'return') return r; if (r.n > 1) return { k: r.k, n: r.n - 1 }; return; } } return; }
        case 'break': case 'continue': return { k: s.k, n: s.n };
        case 'return': return { k: 'return', v: s.e ? kopya(ev(s.e, C)) : null };
        case 'fn': if (!FN[s.d.ad.toLowerCase()]) tanimla([s]); return;
        case 'global': s.a.forEach(function (a) { var x = G.get(a); if (!x) G.set(a, x = new Ref(null)); C.d.set(a, x); }); return;
        case 'static': s.a.forEach(function (a) { var x = STAT.get(a); if (!x) STAT.set(a, x = new Ref(a.e ? ev(a.e, C) : null)); C.d.set(a.ad, x); }); return;
        case 'unset': s.a.forEach(function (a) { yer(a, C).sil(); }); return;
        case 'const': SBT[s.ad] = ev(s.e, C); return;
        case 'dene': {
          var don; try { don = blok(s.g, C); } catch (h2) { if (!(h2 instanceof PhpHata) || /^(yazim|sinir|bilinmiyor)$/.test(h2.tur)) throw h2; var y = s.y.filter(function (c) { return c.t.some(function (t2) { return t2 === 'Throwable' || t2 === h2.tur || (t2 === 'Exception' && /Exception$/.test(h2.tur)) || (t2 === 'Error' && /Error$/.test(h2.tur)); }); })[0]; if (!y) throw h2; if (y.v) { var o = new Obj(); o.sinif = h2.tur; o.hata = h2; C.d.set(y.v, new Ref(o)); } don = blok(y.g, C); }
          if (s.s) { var f2 = blok(s.s, C); if (f2) return f2; } return don;
        }
      }
    }

    /* ---------- Hazır fonksiyonlar ---------- */
    function yol(p) { p = String(p).replace(/\\/g, '/'); if (p.indexOf(KLASOR + '/') === 0) p = p.slice(KLASOR.length + 1); return p.replace(/^(\.\/)+/, '').replace(/\/{2,}/g, '/'); }
    function kesArr(f, i, v) { if (!(v instanceof Arr)) at('TypeError', f + '(): Argument #' + i + ' ($array) must be of type array, ' + (typeof v === 'boolean' ? String(v) : tur(v)) + ' given'); return v; }
    function metin(f, i, ad, v) { if (v instanceof Arr || v instanceof Obj || v instanceof Fn) at('TypeError', f + '(): Argument #' + i + ' ($' + ad + ') must be of type string, ' + tur(v) + ' given'); return str(v); }
    function sayiArg(f, i, ad, v) { if (typeof v === 'number' || v instanceof Flt) return J(v); if (v == null) return 0; if (typeof v === 'boolean') return v ? 1 : 0; if (typeof v === 'string' && sayisal(v)) return parseFloat(v); return at('TypeError', f + '(): Argument #' + i + ' ($' + ad + ') must be of type int|float, ' + tur(v) + ' given'); }
    function yuv(x, n) { var k = Math.pow(10, n || 0), t = x * k, r = Math.round(Math.abs(t)); if (Math.abs(Math.abs(t) - r) !== .5) { var pr = parseFloat(Math.abs(t).toPrecision(15)); r = Math.floor(pr + .5); } else r = Math.floor(Math.abs(t) + .5); r = (t < 0 ? -r : r) / k; return n > 0 ? parseFloat(r.toFixed(n)) : r; }
    function kirp(s, c, y) { c = c == null ? ' \t\n\r\0\x0B' : c.replace(/(.)\.\.(.)/g, function (_, a, b) { var o = ''; for (var i = a.charCodeAt(0); i <= b.charCodeAt(0); i++) o += String.fromCharCode(i); return o; }); var i = 0, j = s.length; if (y !== 2) while (i < j && c.indexOf(s[i]) >= 0) i++; if (y !== 1) while (j > i && c.indexOf(s[j - 1]) >= 0) j--; return s.slice(i, j); }
    function utf8(s) { return unescape(encodeURIComponent(s)); }
    function utf8c(s) { try { return decodeURIComponent(escape(s)); } catch (e) { return s; } }
    function ascii(s, b) { return s.replace(b ? /[a-z]/g : /[A-Z]/g, function (c) { return b ? c.toUpperCase() : c.toLowerCase(); }); }
    function altS(l, b, n) { var u = l.length; if (b < 0) b = Math.max(0, u + b); if (b > u) return l.slice(0, 0); var s = n == null ? u : n < 0 ? u + n : b + n; return l.slice(b, Math.max(b, s)); }
    function json(v, f, d) {
      var gz = f & 128, nl = gz ? '\n' + '    '.repeat(d + 1) : '', ns = gz ? '\n' + '    '.repeat(d) : '';
      if (v == null) return 'null'; if (typeof v === 'boolean') return String(v); if (typeof v === 'number') return String(v); if (v instanceof Flt) { var o = onda(v.v).replace('E', 'e'); return (f & 1024) && !/[.e]/.test(o) ? o + '.0' : o; }
      if (typeof v === 'string') { if ((f & 32) && sayisal(v)) return json(sayiS(v), f, d); var s = JSON.stringify(v).replace(/\u007f/g, '\x7f'); if (!(f & 64)) s = s.replace(/\//g, '\\/'); if (!(f & 256)) s = s.replace(/[\u0080-\uffff]/g, function (c) { return '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4); }); return s; }
      if (v instanceof Arr && v.liste()) return v.boy() ? '[' + nl + v.vs().map(function (x) { return json(x, f, d + 1); }).join(',' + nl) + ns + ']' : '[]';
      var c = []; if (v instanceof Arr) v.ks().forEach(function (k) { c.push([k, v.al(k)]); }); else if (v instanceof Obj) v.m.forEach(function (x, k) { c.push([k, x]); });
      return c.length ? '{' + nl + c.map(function (x) { return json(String(x[0]), f & ~32, 0) + (gz ? ': ' : ':') + json(x[1], f, d + 1); }).join(',' + nl) + ns + '}' : '{}';
    }
    function jsonOku(s, dz) { // JSON.parse ondalık/tam ayrımını ve anahtar sırasını yitirir; bu yüzden elle okunur
      var i = 0; JSON.parse(s);
      function bos() { while (/\s/.test(s[i] || '')) i++; }
      function de() {
        bos(); var c = s[i];
        if (c === '{') { i++; var o = dz ? new Arr() : new Obj(); bos(); if (s[i] === '}') { i++; return o; } for (;;) { bos(); var k = mt(); bos(); i++; var v = de(); if (dz) o.koy(anahtarS(k), v); else o.m.set(k, v); bos(); if (s[i++] === '}') return o; } }
        if (c === '[') { i++; var a = new Arr(); bos(); if (s[i] === ']') { i++; return a; } for (;;) { a.ekle(de()); bos(); if (s[i++] === ']') return a; } }
        if (c === '"') return mt(); if (s.startsWith('true', i)) { i += 4; return true; } if (s.startsWith('false', i)) { i += 5; return false; } if (s.startsWith('null', i)) { i += 4; return null; }
        var m = /^-?\d+(\.\d+)?([eE][+-]?\d+)?/.exec(s.slice(i))[0]; i += m.length; return /[.eE]/.test(m) ? new Flt(parseFloat(m)) : sayi(+m);
      }
      function mt() { var b = i++; while (s[i] !== '"') i += s[i] === '\\' ? 2 : 1; i++; return JSON.parse(s.slice(b, i)); }
      return de();
    }
    function dok(v, g) { var b = ' '.repeat(g); if (v == null) return b + 'NULL\n'; if (typeof v === 'boolean') return b + 'bool(' + v + ')\n'; if (typeof v === 'number') return b + 'int(' + v + ')\n'; if (v instanceof Flt) return b + 'float(' + onda(v.v) + ')\n'; if (typeof v === 'string') return b + 'string(' + utf8(v).length + ') "' + v + '"\n'; if (v instanceof Arr) return b + 'array(' + v.boy() + ') {\n' + v.ks().map(function (k) { return b + '  [' + tirnakli(k) + ']=>\n' + dok(v.al(k), g + 2); }).join('') + b + '}\n'; if (v instanceof Fn) return b + 'object(Closure)#1 (0) {\n' + b + '}\n'; var s = ''; v.m.forEach(function (x, k) { s += b + '  ["' + k + '"]=>\n' + dok(x, g + 2); }); return b + 'object(stdClass)#1 (' + v.m.size + ') {\n' + s + b + '}\n'; }
    function yazR(v, g) { if (!(v instanceof Arr || v instanceof Obj)) return str(v); var b = ' '.repeat(g), s = (v instanceof Arr ? 'Array' : 'stdClass Object') + '\n' + b + '(\n'; (v instanceof Arr ? v.ks() : Array.from(v.m.keys())).forEach(function (k) { s += b + '    [' + k + '] => ' + yazR(v instanceof Arr ? v.al(k) : v.m.get(k), g + 8) + '\n'; }); return s + b + ')\n'; }
    function aktar(v, g) { var b = ' '.repeat(g); if (v == null) return 'NULL'; if (typeof v === 'boolean') return String(v); if (typeof v === 'number') return String(v); if (v instanceof Flt) { var o = onda(v.v); return /[.E]/.test(o) ? o : o + '.0'; } if (typeof v === 'string') return "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; if (v instanceof Arr) return 'array (\n' + v.ks().map(function (k) { var x = v.al(k); return b + '  ' + (typeof k === 'number' ? k : aktar(k, 0)) + ' => ' + (x instanceof Arr ? '\n' + b + '  ' : '') + aktar(x, g + 2) + ',\n'; }).join('') + b + ')'; return '(object) array(\n' + b + ')'; }
    function bicim(f, a) { var i = 0; return f.replace(/%(?:(\d+)\$)?([-+0]|'.)*(\d+)?(?:\.(\d+))?([bcdeEfFgGosuxX%])/g, function (t, no, _, gen, has, c) {
      if (c === '%') return '%'; var bay = /^%(?:\d+\$)?((?:[-+0]|'.)*)/.exec(t)[1], ix = no ? no - 1 : i++; if (ix >= a.length) at('ArgumentCountError', (a.length + 1 < 2 ? 2 : a.length + 2) + ' arguments are required, ' + (a.length + 1) + ' given'); var v = a[ix], s, dol = ' ', m = /'(.)/.exec(bay); if (m) dol = m[1]; else if (/0/.test(bay)) dol = '0';
      switch (c) { case 'd': case 'u': s = String(int(v)); if (/\+/.test(bay) && int(v) >= 0) s = '+' + s; break; case 'f': case 'F': s = ciftN(flt(v), has == null ? 6 : +has); if (/\+/.test(bay) && flt(v) >= 0) s = '+' + s; break; case 's': s = str(v); if (has != null) s = s.slice(0, +has); break; case 'x': s = int(v).toString(16); break; case 'X': s = int(v).toString(16).toUpperCase(); break; case 'b': s = int(v).toString(2); break; case 'o': s = int(v).toString(8); break; case 'c': s = String.fromCharCode(int(v)); break; default: s = flt(v).toExponential(has == null ? 6 : +has); }
      var u = c === 's' ? utf8(s).length : s.length; gen = +gen || 0; if (u < gen) { var d = dol.repeat(gen - u); if (/-/.test(bay)) s += dol === '0' ? ' '.repeat(gen - u) : d; else if (dol === '0' && /^[+-]/.test(s)) s = s[0] + d + s.slice(1); else s = d + s; } return s; }); }
    function ciftN(x, n) { var s = x.toFixed(n), t = Math.abs(x).toFixed(Math.min(100, n + 30)), k = t.slice(t.indexOf('.') + 1 + n); if (/^50*$/.test(k) && /[13579]$/.test(s)) { var b = Math.pow(10, -n); s = (x < 0 ? x + b / 4 : x - b / 4).toFixed(n); } return s; } // sprintf tam ortada çifte yuvarlar
    function sabitN(x, n) { return yuv(x, n).toFixed(n); }
    function sira(v, f, anh, anahtarla) { // refs üzerinden yerinde sıralar
      var l = v.ks().map(function (k) { return [k, v.al(k)]; }); l.sort(function (a, b) { return anh ? f(a[0], b[0]) : f(a[1], b[1]); }); var r = new Arr(); l.forEach(function (x) { if (anahtarla) r.koy(x[0], x[1]); else r.ekle(x[1]); }); return r;
    }
    function siraFn(ad, ters, anh, ak, kul) { return function (v, g) { kesArr(ad, 1, v); var c = kul ? cagirilan(g) : null; this.refs[0].v = sira(v, kul ? function (a, b) { return int(c([a, b])); } : function (a, b) { var z = g === 2 ? bayt(str(a), str(b)) : kars(a, b) || 0; return ters ? -z : z; }, anh, ak); return true; }; }
    function rnd() { if (tohum != null) { tohum = (tohum * 1103515245 + 12345) % 2147483648; return tohum / 2147483648; } return Math.random(); }
    function ctype(re) { return function (v) { if (typeof v === 'number') { if (v >= -128 && v <= 255) v = String.fromCharCode(v < 0 ? v + 256 : v); else v = String(v); } return typeof v === 'string' && v !== '' && re.test(v); }; }
    function suzgec(v, f, o) {
      var ops = o instanceof Arr ? o.al('options') : null, fl = o instanceof Arr ? int(o.al('flags') || 0) : int(o || 0), bz = ops instanceof Arr && ops.var_('default') ? ops.al('default') : fl & 134217728 ? null : false; f = f == null ? 516 : f;
      if (v instanceof Arr) return bz; var s = str(v), t = kirp(s);
      switch (f) { case 257: { if (!/^([+-]?[1-9]\d*|[+-]?0)$/.test(t) || !Number.isSafeInteger(+t)) return bz; var n = +t || 0; if (ops instanceof Arr && ((ops.var_('min_range') && n < J(ops.al('min_range'))) || (ops.var_('max_range') && n > J(ops.al('max_range'))))) return bz; return n; }
        case 259: { if (!sayisal(t)) return bz; var x = parseFloat(t); if (ops instanceof Arr && ((ops.var_('min_range') && x < J(ops.al('min_range'))) || (ops.var_('max_range') && x > J(ops.al('max_range'))))) return bz; return new Flt(x); } case 258: t = t.toLowerCase(); return /^(1|true|on|yes)$/.test(t) ? true : /^(0|false|off|no|)$/.test(t) ? false : bz; case 274: return /^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(s) && !/\.\.|^\.|\.@/.test(s) ? s : bz;
        case 515: case 522: return hsc(s); case 519: return s.replace(/[^\d+-]/g, ''); } return s;
    }
    function hsc(s, f) { f = f == null ? 3 : f; s = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); if (f & 2) s = s.replace(/"/g, '&quot;'); if ((f & 3) === 3) s = s.replace(/'/g, '&#039;'); return s; }
    function duzen(p) { var d = p[0], C2 = { '(': ')', '{': '}', '[': ']' }[d] || d, j = p.lastIndexOf(C2), g = p.slice(1, j), m = p.slice(j + 1), b = ''; if (/i/.test(m)) b += 'i'; if (/s/.test(m)) b += 's'; if (/m/.test(m)) b += 'm'; if (/u/.test(m)) b += 'u'; if (!/m/.test(m)) g = g.replace(/([^\\])\$$/, '$1(?=\\n?$(?![\\s\\S]))'); try { return new RegExp(g.replace(/\\A/g, '^').replace(/\\[zZ]/g, '$'), b); } catch (e) { return uyar('preg_match(): düzenli ifade hatalı'), null; } }
    function tarih(b, t) { var d = new Date(t == null ? Date.now() : int(t) * 1000), i2 = function (n) { return ('0' + n).slice(-2); }, G = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], A = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; return b.replace(/\\?[a-zA-Z]/g, function (c) { if (c[0] === '\\') return c[1]; switch (c) { case 'd': return i2(d.getDate()); case 'j': return d.getDate(); case 'm': return i2(d.getMonth() + 1); case 'n': return d.getMonth() + 1; case 'Y': return d.getFullYear(); case 'y': return i2(d.getFullYear() % 100); case 'H': return i2(d.getHours()); case 'G': return d.getHours(); case 'i': return i2(d.getMinutes()); case 's': return i2(d.getSeconds()); case 'N': return d.getDay() || 7; case 'w': return d.getDay(); case 'l': return G[d.getDay()]; case 'D': return G[d.getDay()].slice(0, 3); case 'F': return A[d.getMonth()]; case 'M': return A[d.getMonth()].slice(0, 3); } return c; }); }
    function trK(s) { return s; }
    var REF = { sort: [0], rsort: [0], usort: [0], asort: [0], arsort: [0], ksort: [0], krsort: [0], uasort: [0], uksort: [0], array_push: [0], array_pop: [0], array_shift: [0], array_unshift: [0], array_splice: [0], array_walk: [0], shuffle: [0], preg_match: [2], settype: [0], end: [0], reset: [0], current: [0], key: [0], next: [0] };
    var AZ2 = { trim: 1, ltrim: 1, rtrim: 1, count: 1, json_encode: 1, json_decode: 1, htmlspecialchars: 1, round: 1, number_format: 1, file_get_contents: 1, file_put_contents: 1, implode: 1, explode: 1, in_array: 1, substr: 1, max: 1, min: 1, array_filter: 1, array_slice: 1, array_map: 1, header: 1, filter_var: 1 };
    var AZ = { strlen: 1, mb_strlen: 1, trim: 1, ltrim: 1, rtrim: 1, count: 1, json_encode: 1, json_decode: 1, htmlspecialchars: 1, file_get_contents: 1, file_put_contents: 2, explode: 2, implode: 1, in_array: 2, array_push: 1, str_replace: 3, substr: 2, max: 1, min: 1, is_numeric: 1, ctype_digit: 1, intval: 1, array_key_exists: 2, array_column: 2, array_sum: 1, array_filter: 1, array_map: 2, array_values: 1, header: 1, round: 1, number_format: 1, file_exists: 1, is_array: 1, filter_var: 1, usort: 2, strtoupper: 1, strtolower: 1, str_contains: 2 };
    var ADLI = { json_decode: ['json', 'associative', 'depth', 'flags'], json_encode: ['value', 'flags', 'depth'], htmlspecialchars: ['string', 'flags', 'encoding'], round: ['num', 'precision'], number_format: ['num', 'decimals', 'decimal_separator', 'thousands_separator'], in_array: ['needle', 'haystack', 'strict'], header: ['header', 'replace', 'response_code'], file_put_contents: ['filename', 'data', 'flags'], filter_var: ['value', 'filter', 'options'], array_slice: ['array', 'offset', 'length', 'preserve_keys'], array_column: ['array', 'column_key', 'index_key'] };
    var F = {
      strlen: function (s) { return utf8(metin('strlen', 1, 'string', s)).length; }, mb_strlen: function (s) { return Array.from(metin('mb_strlen', 1, 'string', s)).length; },
      strtolower: function (s) { return ascii(metin('strtolower', 1, 'string', s)); }, strtoupper: function (s) { return ascii(metin('strtoupper', 1, 'string', s), 1); },
      mb_strtolower: function (s) { return str(s).toLowerCase(); }, mb_strtoupper: function (s) { return str(s).toUpperCase(); },
      ucfirst: function (s) { s = str(s); return ascii(s.slice(0, 1), 1) + s.slice(1); }, lcfirst: function (s) { s = str(s); return ascii(s.slice(0, 1)) + s.slice(1); }, ucwords: function (s) { return str(s).replace(/(^|[ \t\r\n\f\v])([a-z])/g, function (_, a, b) { return a + b.toUpperCase(); }); },
      trim: function (s, c) { return kirp(metin('trim', 1, 'string', s), c); }, ltrim: function (s, c) { return kirp(metin('ltrim', 1, 'string', s), c, 1); }, rtrim: function (s, c) { return kirp(metin('rtrim', 1, 'string', s), c, 2); },
      str_replace: function (a, b, s) { if (s instanceof Arr) { var r0 = new Arr(); s.ks().forEach(function (k) { r0.koy(k, F.str_replace(a, b, s.al(k))); }); return r0; } s = str(s); var l = a instanceof Arr ? a.vs() : [a], y = b instanceof Arr ? b.vs() : null; l.forEach(function (x, i) { if (str(x) !== '') s = s.split(str(x)).join(y ? (i in y ? str(y[i]) : '') : str(b)); }); return s; },
      substr: function (s, b, n) { return utf8c(altS(utf8(metin('substr', 1, 'string', s)), int(b), n == null ? null : int(n))); }, mb_substr: function (s, b, n) { return altS(Array.from(str(s)), int(b), n == null ? null : int(n)).join(''); },
      strpos: function (a, b, o) { var i = utf8(str(a)).indexOf(utf8(str(b)), int(o || 0)); return i < 0 ? false : i; }, stripos: function (a, b) { var i = utf8(ascii(str(a))).indexOf(utf8(ascii(str(b)))); return i < 0 ? false : i; }, mb_strpos: function (a, b) { var i = str(a).indexOf(str(b)); return i < 0 ? false : i; }, mb_stripos: function (a, b) { var i = str(a).toLowerCase().indexOf(str(b).toLowerCase()); return i < 0 ? false : i; }, strrpos: function (a, b) { var i = utf8(str(a)).lastIndexOf(utf8(str(b))); return i < 0 ? false : i; },
      str_contains: function (a, b) { return metin('str_contains', 1, 'haystack', a).indexOf(metin('str_contains', 2, 'needle', b)) >= 0; }, str_starts_with: function (a, b) { return str(a).startsWith(str(b)); }, str_ends_with: function (a, b) { return str(a).endsWith(str(b)); }, substr_count: function (a, b) { return str(a).split(str(b)).length - 1; },
      strcmp: function (a, b) { return bayt(str(a), str(b)); }, strcasecmp: function (a, b) { return bayt(ascii(str(a)), ascii(str(b))); },
      explode: function (a, s, n) { a = str(a); if (a === '') at('ValueError', 'explode(): Argument #1 ($separator) must not be empty'); var p = str(s).split(a); if (n > 0 && p.length > n) p = p.slice(0, n - 1).concat(p.slice(n - 1).join(a)); else if (n < 0) p = p.slice(0, n); return dizi(p); },
      implode: function (a, b) { if (a instanceof Arr) { var t = a; a = b == null ? '' : b; b = t; } if (!(b instanceof Arr)) at('TypeError', b == null ? 'implode(): Argument #1 ($array) must be of type array, ' + tur(a) + ' given' : 'implode(): Argument #2 ($array) must be of type ?array, ' + tur(b) + ' given'); return b.vs().map(str).join(str(a)); },
      str_split: function (s, n) { n = int(n || 1); s = str(s); var o = []; for (var i = 0; i < s.length; i += n) o.push(s.slice(i, i + n)); return dizi(o.length ? o : ['']); }, mb_str_split: function (s) { return dizi(Array.from(str(s))); },
      sprintf: function (f) { return bicim(str(f), [].slice.call(arguments, 1)); }, printf: function (f) { var s = bicim(str(f), [].slice.call(arguments, 1)); yaz(s); return utf8(s).length; },
      number_format: function (x, n, o, b) { n = int(n || 0); o = o == null ? '.' : str(o); b = b == null ? ',' : str(b); var s = sabitN(Math.abs(sayiArg('number_format', 1, 'num', x)), n), p = s.split('.'), e = J(num(x)) < 0 && /[1-9]/.test(s) ? '-' : ''; return e + p[0].replace(/\B(?=(\d{3})+$)/g, b) + (p[1] ? o + p[1] : ''); },
      nl2br: function (s) { return str(s).replace(/(\r\n|\n|\r)/g, '<br />$1'); }, str_repeat: function (s, n) { return str(s).repeat(Math.max(0, int(n))); }, strrev: function (s) { return utf8c(utf8(str(s)).split('').reverse().join('')); },
      str_pad: function (s, n, d, t) { s = str(s); d = d == null ? ' ' : str(d); t = t == null ? 1 : t; var k = int(n) - utf8(s).length; if (k <= 0) return s; function y(m) { return d.repeat(Math.ceil(m / d.length)).slice(0, m); } return t === 0 ? y(k) + s : t === 2 ? y(k >> 1) + s + y(k - (k >> 1)) : s + y(k); }, wordwrap: function (s) { return str(s); }, str_word_count: function (s) { var m = str(s).match(/[A-Za-z'-]+/g); return m ? m.length : 0; },
      htmlspecialchars: function (s, f) { return hsc(metin('htmlspecialchars', 1, 'string', s), f); }, htmlentities: function (s, f) { return hsc(str(s), f); }, strip_tags: function (s) { return str(s).replace(/<[^>]*>/g, ''); }, addslashes: function (s) { return str(s).replace(/(['"\\])/g, '\\$1'); }, urlencode: function (s) { return encodeURIComponent(str(s)).replace(/%20/g, '+').replace(/[!'()*~]/g, function (c) { return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }); }, rawurlencode: function (s) { return encodeURIComponent(str(s)); },
      http_build_query: function (a) { return a.ks().map(function (k) { return F.urlencode(String(k)) + '=' + F.urlencode(a.al(k)); }).join('&'); }, basename: function (p) { return str(p).replace(/\/+$/, '').split('/').pop(); }, dirname: function (p) { return str(p).split('/').slice(0, -1).join('/') || '.'; },
      is_array: function (v) { return v instanceof Arr; }, is_string: function (v) { return typeof v === 'string'; }, is_int: function (v) { return typeof v === 'number'; }, is_float: function (v) { return v instanceof Flt; }, is_bool: function (v) { return typeof v === 'boolean'; }, is_null: function (v) { return v == null; }, is_numeric: function (v) { return typeof v === 'number' || v instanceof Flt || (typeof v === 'string' && sayisal(v)); }, is_object: function (v) { return v instanceof Obj || v instanceof Fn; }, is_scalar: function (v) { return v != null && !(v instanceof Arr || v instanceof Obj || v instanceof Fn); }, is_callable: function (v) { return v instanceof Fn || (typeof v === 'string' && (v.toLowerCase() in FN || F.hasOwnProperty(v.toLowerCase()))); },
      intval: function (v) { return int(v); }, floatval: function (v) { return new Flt(flt(v)); }, strval: function (v) { return str(v); }, boolval: function (v) { return bool(v); }, gettype: function (v) { return { null: 'NULL', bool: 'boolean', int: 'integer', float: 'double', string: 'string', array: 'array' }[tur(v)] || 'object'; }, get_debug_type: function (v) { return tur(v); }, settype: function (v, t) { this.refs[0].v = { int: int, integer: int, string: str, float: function (x) { return new Flt(flt(x)); }, bool: bool }[str(t)](v); return true; },
      var_dump: function () { [].forEach.call(arguments, function (v) { yaz(dok(v, 0)); }); return null; }, print_r: function (v, d) { var s = yazR(v, 0); if (d) return s; yaz(s); return true; }, var_export: function (v, d) { var s = aktar(v, 0); if (d) return s; yaz(s); return null; },
      count: function (v) { if (!(v instanceof Arr)) at('TypeError', 'count(): Argument #1 ($value) must be of type Countable|array, ' + (typeof v === 'boolean' ? String(v) : tur(v)) + ' given'); return v.boy(); },
      in_array: function (x, a, k) { return kesArr('in_array', 2, a).vs().some(function (y) { return k ? ayni(x, y) : kars(x, y) === 0; }); }, array_search: function (x, a, k) { var r = a.ks().filter(function (z) { return k ? ayni(x, a.al(z)) : kars(x, a.al(z)) === 0; }); return r.length ? r[0] : false; }, array_key_exists: function (k, a) { return kesArr('array_key_exists', 2, a).var_(anahtar(k)); },
      array_push: function (a) { kesArr('array_push', 1, a); for (var i = 1; i < arguments.length; i++) a.ekle(arguments[i]); return a.boy(); }, array_pop: function (a) { kesArr('array_pop', 1, a); if (!a.boy()) return null; var k = a.ks().pop(), v = a.al(k); a.sil(k); a.n = Math.max(0, Math.max.apply(null, a.ks().filter(function (x) { return typeof x === 'number'; }).concat(-1)) + 1); return v; },
      array_shift: function (a) { kesArr('array_shift', 1, a); if (!a.boy()) return null; var k = a.ks()[0], v = a.al(k); a.sil(k); this.refs[0].v = yenidenNo(a); return v; }, array_unshift: function (a) { kesArr('array_unshift', 1, a); this.refs[0].v = birles([dizi([].slice.call(arguments, 1)), a]); return this.refs[0].v.boy(); },
      array_splice: function (a, b, n, y) { kesArr('array_splice', 1, a); var ks = a.ks(), c = altS(ks, int(b), n == null ? null : int(n)), i0 = c.length ? ks.indexOf(c[0]) : (int(b) < 0 ? Math.max(0, ks.length + int(b)) : Math.min(int(b), ks.length)), sil = new Arr(), r = new Arr(); function k(z, v) { if (typeof z === 'string') r.koy(z, v); else r.ekle(v); } c.forEach(function (z) { if (typeof z === 'string') sil.koy(z, a.al(z)); else sil.ekle(a.al(z)); }); ks.forEach(function (z, i) { if (i === i0 && y != null) (y instanceof Arr ? y.vs() : [y]).forEach(function (v) { r.ekle(v); }); if (c.indexOf(z) < 0) k(z, a.al(z)); }); if (i0 >= ks.length && y != null) (y instanceof Arr ? y.vs() : [y]).forEach(function (v) { r.ekle(v); }); this.refs[0].v = r; return sil; },
      array_keys: function (a, x) { kesArr('array_keys', 1, a); return dizi(a.ks().filter(function (k) { return x === undefined || kars(a.al(k), x) === 0; })); }, array_values: function (a) { return dizi(kesArr('array_values', 1, a).vs()); }, array_merge: function () { return birles([].map.call(arguments, function (a, i) { return kesArr('array_merge', i + 1, a); })); },
      array_slice: function (a, b, n, k) { kesArr('array_slice', 1, a); var r = new Arr(); altS(a.ks(), int(b), n == null ? null : int(n)).forEach(function (z) { if (k || typeof z === 'string') r.koy(z, a.al(z)); else r.ekle(a.al(z)); }); return r; },
      array_sum: function (a) { var t = 0; kesArr('array_sum', 1, a).vs().forEach(function (x) { if (x instanceof Arr) uyar('array_sum(): Addition is not supported on type array'); else if (typeof x === 'string' && !sayisal(x)) uyar('array_sum(): Addition is not supported on type string'); else t = hesap('+', t, x); }); return t; }, array_product: function (a) { var t = 1; a.vs().forEach(function (x) { t = hesap('*', t, x); }); return t; },
      array_map: function (f, a) { if (f == null) return a; var c = cagirilan(f), r = new Arr(); kesArr('array_map', 2, a); if (arguments.length > 2) { var l = [].slice.call(arguments, 1).map(function (x) { return x.vs(); }), n = Math.max.apply(null, l.map(function (x) { return x.length; })); for (var i = 0; i < n; i++) r.ekle(c(l.map(function (x) { return i in x ? x[i] : null; }))); return r; } a.ks().forEach(function (k) { r.koy(k, c([a.al(k)])); }); return r; },
      array_filter: function (a, f, m) { kesArr('array_filter', 1, a); var c = f == null ? function (x) { return x[0]; } : cagirilan(f), r = new Arr(); a.ks().forEach(function (k) { if (bool(c(m === 2 ? [k] : m === 1 ? [a.al(k), k] : [a.al(k)]))) r.koy(k, a.al(k)); }); return r; }, array_reduce: function (a, f, b) { var c = cagirilan(f), t = b == null ? null : b; kesArr('array_reduce', 1, a).vs().forEach(function (x) { t = c([t, x]); }); return t; }, array_walk: function (a, f) { var k0 = a.ks(); k0.forEach(function (k) { var h = a.m.get(k), r = h instanceof Ref ? h : new Ref(h); islevCagir(f, [r.v, k], [r]); a.koy(k, r.v); }); return true; },
      array_find: function (a, f) { var c = cagirilan(f), k = a.ks().filter(function (z) { return bool(c([a.al(z), z])); }); return k.length ? a.al(k[0]) : null; }, array_find_key: function (a, f) { var c = cagirilan(f), k = a.ks().filter(function (z) { return bool(c([a.al(z), z])); }); return k.length ? k[0] : null; }, array_any: function (a, f) { var c = cagirilan(f); return a.ks().some(function (z) { return bool(c([a.al(z), z])); }); }, array_all: function (a, f) { var c = cagirilan(f); return a.ks().every(function (z) { return bool(c([a.al(z), z])); }); },
      array_column: function (a, s, n) { var r = new Arr(); kesArr('array_column', 1, a).vs().forEach(function (x) { function al(k) { return x instanceof Arr ? x.al(anahtar(k)) : x instanceof Obj ? x.m.get(str(k)) : undefined; } var v = s == null ? x : al(s); if (v === undefined) return; if (n != null && al(n) !== undefined) r.koy(anahtar(al(n)), v); else r.ekle(v); }); return r; },
      array_unique: function (a) { var r = new Arr(), g = []; a.ks().forEach(function (k) { var v = a.al(k); if (!g.some(function (x) { return kars(x, v) === 0; })) { g.push(v); r.koy(k, v); } }); return r; }, array_reverse: function (a, k) { var r = new Arr(); kesArr('array_reverse', 1, a).ks().reverse().forEach(function (z) { if (k || typeof z === 'string') r.koy(z, a.al(z)); else r.ekle(a.al(z)); }); return r; }, array_combine: function (a, b) { var r = new Arr(), v = b.vs(); a.vs().forEach(function (k, i) { r.koy(anahtar(k), v[i]); }); return r; }, array_fill: function (b, n, v) { var r = new Arr(); for (var i = 0; i < n; i++) r.koy(b + i, kopya(v)); return r; }, array_flip: function (a) { var r = new Arr(); a.ks().forEach(function (k) { r.koy(anahtar(a.al(k)), k); }); return r; }, array_key_first: function (a) { return a.boy() ? a.ks()[0] : null; }, array_key_last: function (a) { return a.boy() ? a.ks().pop() : null; }, array_is_list: function (a) { return a.liste(); }, array_first: function (a) { return a.boy() ? a.vs()[0] : null; }, array_last: function (a) { return a.boy() ? a.vs().pop() : null; }, array_diff: function (a, b) { var r = new Arr(), l = b.vs().map(str); a.ks().forEach(function (k) { if (l.indexOf(str(a.al(k))) < 0) r.koy(k, a.al(k)); }); return r; }, array_count_values: function (a) { var r = new Arr(); a.vs().forEach(function (v) { v = anahtar(v); r.koy(v, (r.al(v) || 0) + 1); }); return r; },
      end: function (a) { return a.boy() ? a.vs().pop() : false; }, reset: function (a) { return a.boy() ? a.vs()[0] : false; }, current: function (a) { return a.boy() ? a.vs()[0] : false; }, range: function (a, b, s) { var o = []; if (typeof a === 'string' && !sayisal(a)) { var x = a.charCodeAt(0), y = str(b).charCodeAt(0); s = Math.abs(int(s || 1)); for (; x <= y ? x <= y : false; x += s) o.push(String.fromCharCode(x)); if (!o.length) for (x = a.charCodeAt(0); x >= y; x -= s) o.push(String.fromCharCode(x)); return dizi(o); } var f = [a, b, s].some(function (z) { return z instanceof Flt && !Number.isInteger(z.v); }), p = J(num(a)), q = J(num(b)), t = Math.abs(J(num(s == null ? 1 : s))); if (!t) at('ValueError', 'range(): Argument #3 ($step) cannot be 0'); for (var i = 0; p <= q ? p + i * t <= q + 1e-9 : p - i * t >= q - 1e-9; i++) { var z = p <= q ? p + i * t : p - i * t; o.push(f ? new Flt(z) : z); } return dizi(o); },
      sort: siraFn('sort', 0, 0, 0), rsort: siraFn('rsort', 1, 0, 0), usort: siraFn('usort', 0, 0, 0, 1), asort: siraFn('asort', 0, 0, 1), arsort: siraFn('arsort', 1, 0, 1), uasort: siraFn('uasort', 0, 0, 1, 1), ksort: siraFn('ksort', 0, 1, 1), krsort: siraFn('krsort', 1, 1, 1), uksort: siraFn('uksort', 0, 1, 1, 1), shuffle: function (a) { var l = a.vs(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } this.refs[0].v = dizi(l); return true; }, array_rand: function (a) { var k = a.ks(); return k[Math.floor(rnd() * k.length)]; },
      max: function (a) { return enUc(arguments, 1, 'max'); }, min: function () { return enUc(arguments, -1, 'min'); }, abs: function (x) { var n = num(x, '*', x, 1); return n instanceof Flt ? new Flt(Math.abs(n.v)) : Math.abs(n); }, ceil: function (x) { return new Flt(Math.ceil(sayiArg('ceil', 1, 'num', x))); }, floor: function (x) { return new Flt(Math.floor(sayiArg('floor', 1, 'num', x))); }, round: function (x, n) { return new Flt(yuv(sayiArg('round', 1, 'num', x), int(n || 0))); }, sqrt: function (x) { return new Flt(Math.sqrt(flt(x))); }, pow: function (a, b) { return hesap('**', a, b); }, intdiv: function (a, b) { if (int(b) === 0) at('DivisionByZeroError', 'Division by zero'); return Math.trunc(int(a) / int(b)) || 0; }, fmod: function (a, b) { return new Flt(flt(a) % flt(b)); }, pi: function () { return new Flt(Math.PI); },
      rand: function (a, b) { a = a == null ? 0 : int(a); b = b == null ? 2147483647 : int(b); return a + Math.floor(rnd() * (b - a + 1)); }, time: function () { return Math.floor(Date.now() / 1000); }, microtime: function () { return new Flt(Date.now() / 1000); }, date: function (b, t) { return tarih(str(b), t); }, date_default_timezone_set: function () { return true; }, uniqid: function () { return Date.now().toString(16) + '00'; }, usleep: function () { return null; }, sleep: function () { return 0; },
      ctype_digit: ctype(/^\d+$/), ctype_alpha: ctype(/^[A-Za-z]+$/), ctype_alnum: ctype(/^[A-Za-z0-9]+$/), ctype_upper: ctype(/^[A-Z]+$/), ctype_lower: ctype(/^[a-z]+$/), ctype_space: ctype(/^[ \t\n\r\v\f]+$/), ctype_punct: ctype(/^[!-\/:-@\[-`{-~]+$/),
      filter_var: suzgec, filter_input: function (t, ad, f, o) { var k = G.get(t === 0 ? '_POST' : '_GET').v; ad = anahtar(ad); return k.var_(ad) ? suzgec(k.al(ad), f, o) : null; },
      preg_match: function (p, s) { var r = duzen(str(p)); if (!r) return false; var m = r.exec(metin('preg_match', 2, 'subject', s)); if (this.refs[2]) this.refs[2].v = dizi(m ? Array.from(m).map(function (x) { return x == null ? '' : x; }) : []); return m ? 1 : 0; }, preg_replace: function (p, y, s) { var r = duzen(str(p)); return str(s).replace(new RegExp(r.source, r.flags + 'g'), str(y).replace(/\\(\d)/g, '$$$1')); }, preg_split: function (p, s) { return dizi(str(s).split(duzen(str(p)))); }, preg_quote: function (s) { return str(s).replace(/[.\\+*?\[^\]$(){}=!<>|:\-#\/]/g, '\\$&'); },
      json_encode: function (v, f) { jsonHata = 0; return json(v, int(f || 0), 0); }, json_decode: function (s, d, _, f) { f = int(f || 0); jsonHata = 0; try { return jsonOku(metin('json_decode', 1, 'json', s), d === true || (d != null && bool(d)) || !!(f & 1)); } catch (e) { if (e instanceof PhpHata) throw e; if (f & 4194304) at('JsonException', 'Syntax error'); jsonHata = 4; return null; } }, json_last_error: function () { return jsonHata; }, json_last_error_msg: function () { return jsonHata ? 'Syntax error' : 'No error'; }, json_validate: function (s) { try { JSON.parse(str(s)); return true; } catch (e) { return false; } },
      file_get_contents: function (p) { p = metin('file_get_contents', 1, 'filename', p); if (p === '') at('ValueError', 'Path must not be empty'); var y = yol(p); if (y in dosyalar) return dosyalar[y]; if (y === 'php://input') return ''; uyar('file_get_contents(' + p + '): Failed to open stream: No such file or directory'); return false; },
      file_put_contents: function (p, v, f) { p = metin('file_put_contents', 1, 'filename', p); if (p === '') at('ValueError', 'Path must not be empty'); var s = v instanceof Arr ? v.vs().map(str).join('') : str(v), y = yol(p); if (int(f || 0) & 8) s = (dosyalar[y] || '') + s; dosyalar[y] = s; if (yazilan.indexOf(y) < 0) yazilan.push(y); return utf8(v instanceof Arr ? v.vs().map(str).join('') : str(v)).length; },
      file_exists: function (p) { return yol(str(p)) in dosyalar || str(p) === KLASOR; }, unlink: function (p) { var y = yol(str(p)); if (!(y in dosyalar)) { uyar('unlink(' + str(p) + '): No such file or directory'); return false; } delete dosyalar[y]; return true; }, filesize: function (p) { return utf8(dosyalar[yol(str(p))] || '').length; }, file: function (p, f) { var y = yol(str(p)); if (!(y in dosyalar)) { uyar('file(' + str(p) + '): Failed to open stream: No such file or directory'); return false; } f = int(f || 0); var l = dosyalar[y].match(/[^\n]*\n|[^\n]+$/g) || []; if (f & 2) l = l.map(function (x) { return x.replace(/\r?\n$/, ''); }); if (f & 4) l = l.filter(function (x) { return x !== ''; }); return dizi(l); }, is_writable: function (p) { return yol(str(p)) in dosyalar; },
      header: function (h, _, k) { h = str(h); if (/^location:/i.test(h)) { baslik.push(h); kod = k ? int(k) : 302; } else { baslik.push(h); if (k) kod = int(k); } return null; }, headers_sent: function () { return false; }, http_response_code: function (k) { var e = kod; if (k != null) { kod = int(k); return e; } return kod; },
      define: function (a, v) { SBT[str(a)] = v; return true; }, defined: function (a) { return str(a) in SBT; }, constant: function (a) { return SBT[str(a)]; }, function_exists: function (a) { a = str(a).toLowerCase(); return a in FN || F.hasOwnProperty(a); }, call_user_func: function (f) { return cagirilan(f)([].slice.call(arguments, 1)); }, error_reporting: function () { return 22527; }, ini_set: function () { return false; }, error_log: function () { return true; }, set_error_handler: function () { return null; },
      func_get_args: function () { var C = this.C; return dizi(C.f.p.map(function (p) { return C.d.get(p.ad).v; })); }, compact: function () { var C = this.C, r = new Arr(); [].forEach.call(arguments, function (a) { if (C.d.has(a)) r.koy(a, C.d.get(a).v); }); return r; }, extract: function (a) { var C = this.C; a.ks().forEach(function (k) { C.d.set(String(k), new Ref(a.al(k))); }); return a.boy(); }, phpversion: function () { return '8.5.12'; }, mb_internal_encoding: function () { return true; }, setlocale: function () { return false; }, clearstatcache: function () { return null; }
    };
    F.sizeof = F.count; F.join = F.implode; F.chop = F.rtrim; F.is_integer = F.is_long = F.is_int; F.is_double = F.is_float; F.doubleval = F.floatval; F.mt_rand = F.random_int = F.rand; F.key_exists = F.array_key_exists; F.is_file = F.is_readable = F.file_exists; F.is_countable = F.is_iterable = F.is_array; void trK;
    function yenidenNo(a) { var r = new Arr(); a.ks().forEach(function (k) { if (typeof k === 'string') r.koy(k, a.al(k)); else r.ekle(a.al(k)); }); return r; }
    function birles(l) { var r = new Arr(); l.forEach(function (a) { a.ks().forEach(function (k) { if (typeof k === 'string') r.koy(k, a.al(k)); else r.ekle(a.al(k)); }); }); return r; }
    function enUc(g, y, ad) { var l = g.length === 1 ? (g[0] instanceof Arr ? g[0].vs() : at('TypeError', ad + '(): Argument #1 ($value) must be of type array, ' + tur(g[0]) + ' given')) : [].slice.call(g); if (!l.length) at('ValueError', ad + '(): Argument #1 ($value) must contain at least one element'); return l.reduce(function (a, b) { return kars(b, a) * y > 0 ? b : a; }); }

    /* ---------- Başlat ---------- */
    function form(o) { return o instanceof Arr ? o : sozluk(o || {}); }
    var get = form(a.get), post = form(a.post), met = (a.method || 'GET').toUpperCase(), ist = birles([]); [get, post].forEach(function (x) { x.ks().forEach(function (k) { ist.koy(k, x.al(k)); }); });
    G.set('_GET', new Ref(get)); G.set('_POST', new Ref(post)); G.set('_REQUEST', new Ref(ist)); G.set('_SERVER', new Ref(sozluk({ REQUEST_METHOD: met, PHP_SELF: '/' + (a.klasor || 'proje') + '/' + ANA, SCRIPT_NAME: '/' + (a.klasor || 'proje') + '/' + ANA, REQUEST_URI: '/' + (a.klasor || 'proje') + '/', HTTP_HOST: 'localhost', DOCUMENT_ROOT: '/xampp/htdocs' })));
    G.set('_FILES', new Ref(new Arr())); G.set('_COOKIE', new Ref(new Arr()));
    var KOK = { d: G }, kur = islevCagir; islevCagir = function (f, x, r, n) { SUP.forEach(function (s) { (f.bag = f.bag || new Map()).set(s, G.get(s)); }); return kur(f, x, r, n); }; var SUP = ['_GET', '_POST', '_REQUEST', '_SERVER', '_FILES', '_COOKIE'];
    var hata = null, cikis = false;
    try { var prg = new Ayr(sozcukle(kaynak)).program(); tanimla(prg); blok(prg, KOK); }
    catch (e) { if (e instanceof Dur) cikis = true; else if (e instanceof PhpHata) hata = { tur: e.tur, mesaj: e.mesaj, satir: e.satir }; else if (e instanceof RangeError) hata = { tur: 'sinir', mesaj: 'Fonksiyon kendini durmadan çağırıyor.', satir: satir }; else throw e; }
    var konum = baslik.filter(function (h) { return /^location:/i.test(h); }).pop();
    return { cikti: cikti, hata: hata, cikis: cikis, uyari: uyari, dosyalar: dosyalar, yazilan: yazilan, konum: konum ? konum.replace(/^location:\s*/i, '') : null, kod: konum ? kod : kod, deger: function (ad) { var r = G.get(ad); return r ? duzle(r.v) : undefined; }, var_: function (ad) { return G.has(ad); } };
  }
  /* Karşılaştırma için düz yazım: tür bilgisi korunur */
  function duzle(v) {
    if (v == null) return ['null']; if (typeof v === 'boolean') return ['bool', v]; if (typeof v === 'number') return ['int', v]; if (v instanceof Flt) return ['float', onda(v.v)]; if (typeof v === 'string') return ['string', v];
    if (v instanceof Arr) return ['array', v.ks().map(function (k) { return [k, duzle(v.al(k))]; })]; if (v instanceof Fn) return ['Closure']; var o = []; v.m.forEach(function (x, k) { o.push([k, duzle(x)]); }); return ['stdClass', o];
  }
  function kisa(d) { // öğrenciye gösterilecek yazım
    if (!d) return 'tanımsız'; switch (d[0]) { case 'null': return 'null'; case 'bool': return String(d[1]); case 'int': return String(d[1]); case 'float': return /[.E]/.test(d[1]) ? d[1] : d[1] + '.0'; case 'string': return '"' + d[1] + '"'; case 'array': { var l = d[1].every(function (x, i) { return x[0] === i; }), s = '[' + d[1].map(function (x) { return (l ? '' : (typeof x[0] === 'number' ? x[0] : "'" + x[0] + "'") + ' => ') + kisa(x[1]); }).join(', ') + ']'; return s; } case 'stdClass': return 'nesne {' + d[1].map(function (x) { return x[0] + ': ' + kisa(x[1]); }).join(', ') + '}'; } return d[0];
  }

  /* ---------- Türkçe açıklama ---------- */
  var ACIK = [
    [/^Undefined variable (\$\w+)/, function (m) { return m[1] + ' adında bir değişken yok. Yazımı kontrol et; fonksiyonun içinden dışarıdaki değişken görünmez.'; }],
    [/^Undefined array key "?([^"]*)"?/, function (m) { return 'Dizide “' + m[1] + '” anahtarı yok. Anahtarın yazımını kontrol et; formdan gelen değer için ?? \'\' ekle.'; }],
    [/^Trying to access array offset on (\w+)/, function (m) { return 'Dizi olmayan bir değerden (' + m[1] + ') köşeli parantezle eleman istenmiş.'; }],
    [/^Cannot use object of type stdClass as array/, function () { return 'Değer dizi değil nesne. json_decode’un ikinci parametresine true yaz.'; }],
    [/^Call to undefined function (\S+)/, function (m) { return m[1] + ' diye bir fonksiyon yok. Adını kontrol et.'; }],
    [/^Unsupported operand types: (.+)/, function () { return 'Bu iki değerle hesap yapılamaz: biri sayıya çevrilemiyor.'; }],
    [/^A non-numeric value/, function () { return 'Sayı beklenen yerde sayı olmayan metin var.'; }],
    [/^foreach\(\) argument must be/, function () { return 'foreach’e verilen değer dizi değil. Dizinin doğru okunduğunu kontrol et.'; }],
    [/^Array to string conversion/, function () { return 'Bir dizi, metin gibi yazdırılmış. Tek bir alanını yazdır: $kitap[\'ad\'].'; }],
    [/^Undefined constant "(.+)"/, function (m) { return 'Tırnaksız ya da $ işaretsiz yazılmış: metinse \'' + m[1] + '\', değişkense $' + m[1] + ' olmalı.'; }],
    [/^Too few arguments/, function () { return 'Fonksiyona eksik değer gönderilmiş.'; }],
    [/^Division by zero|^Modulo by zero/, function () { return 'Sıfıra bölünmüş. Bölmeden önce adedi kontrol et.'; }],
    [/expects (?:exactly|at least) (\d+)/, function (m) { return 'Bu fonksiyon en az ' + m[1] + ' değer ister.'; }],
    [/must be of type (\S+), (\S+) given/, function (m) { return 'Bu fonksiyon ' + m[1].replace('Countable|', '') + ' ister, ' + m[2] + ' gelmiş.'; }],
    [/Failed to open stream/, function () { return 'Dosya bulunamadı. Yolu kontrol et: $dosya değişkenini kullan.'; }],
    [/^Undefined property/, function () { return 'Nesnede böyle bir alan yok.'; }],
    [/^Cannot access offset of type string on string/, function () { return 'Metnin içinde alan aranmış. Döngüde dolaştığın değişkenle dizinin tamamını karıştırmış olabilirsin.'; }],
    [/^Cannot redeclare/, function () { return 'Aynı adla ikinci bir fonksiyon tanımlanmış.'; }],
    [/^Attempt to read property/, function () { return '-> yalnız nesnelerde kullanılır. Dizide [\'alan\'] yaz.'; }],
    [/^Cannot use a scalar value as an array/, function () { return 'Sayı ya da true olan bir değişken dizi gibi kullanılmış.'; }]
  ];
  function acikla(m) { for (var i = 0; i < ACIK.length; i++) { var x = ACIK[i][0].exec(m); if (x) return ACIK[i][1](x); } return ''; }

  /* ---------- Renklendirme ---------- */
  var ANA_ = /^(if|else|elseif|for|foreach|as|while|do|switch|case|default|break|continue|return|function|fn|echo|print|global|static|true|false|null|and|or|xor|isset|empty|unset|exit|die|array|list|match|const|int|string|float|bool|try|catch|new|include|require|require_once|include_once|endif|endforeach|endfor|endwhile|use)$/i;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function renkli(s, php) { // php=true: <?php olmadan başlayan parça
    var o = '', i = 0, ic = php !== false && !/<\?(php|=)/.test(s), m;
    var R = /\/\/[^\n]*?(?=\?>|\n|$)|#[^\n\[]*|\/\*[\s\S]*?(?:\*\/|$)|'(?:\\[\s\S]|[^'\\])*(?:'|$)|"(?:\\[\s\S]|[^"\\])*(?:"|$)|\$[A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*|\b\d+(?:\.\d+)?\b|[A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*(?=(\s*\())?|\?>|[\s\S]/g;
    while (i < s.length) {
      if (!ic) { m = /<\?(php|=)/.exec(s.slice(i)); var h = m ? s.slice(i, i + m.index) : s.slice(i); o += esc(h).replace(/(&lt;\/?)([\w-]+)/g, '$1<span class="k">$2</span>'); i += h.length; if (m) { o += '<span class="c">' + esc(m[0]) + '</span>'; i += m[0].length; ic = true; } continue; }
      R.lastIndex = i; m = R.exec(s); var t = m[0], c = ''; i += t.length;
      if (t === '?>') { ic = false; c = 'c'; } else if (/^(\/\/|#|\/\*)/.test(t)) c = 'c'; else if (/^['"]/.test(t)) c = 's'; else if (t[0] === '$') c = 't'; else if (/^\d/.test(t)) c = 'n'; else if (/^[A-Za-z_\u0080-\uffff]/.test(t)) c = ANA_.test(t) ? 'k' : m[1] ? 'f' : '';
      o += c ? '<span class="' + c + '">' + esc(t) + '</span>' : esc(t);
    }
    return o;
  }
  var PHP = { calistir: calistir, renkli: renkli, acikla: acikla, kisa: kisa };
  if (typeof module !== 'undefined' && module.exports) module.exports = PHP; else kok.PHP = PHP;
})(this);
