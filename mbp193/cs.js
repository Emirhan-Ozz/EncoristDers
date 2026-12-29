/* Tarayıcıda çalışan küçük C# yorumlayıcısı: MBP193 dersinde geçen konsol programları için.
   CS.calistir(kod, {girdi, rastgele, tohum}) → {parca:[{g:0|1, s}], cikti, durum:'bitti'|'girdi'|'hata', hata:{satir, mesaj, tur}}
   Türler önce denetlenir (C# derleyicisi gibi), sonra kod çalışır. Girdi biterse durum 'girdi' olur; yeni girdiyle baştan çalıştırılır.
   Bölge tr-TR sayılır: 7.5 ekrana 7,5 yazılır, klavyeden 7,5 okunur. Gerçek .NET ile tools/denetle.py karşılaştırır. */
(function (kok) {
  'use strict';
  class Hata extends Error { constructor(satir, mesaj, tur) { super(mesaj); this.satir = satir; this.mesaj = mesaj; this.tur = tur || 'derleme'; } }
  class Girdi extends Error {}
  class Cikis extends Error {}
  const calisma = (m, ad) => { const h = new Hata(0, m, 'çalışma'); h.ad = ad; return h; };

  /* ---------- decimal: tam sayı gövde + basamak ---------- */
  const ON = n => 10n ** BigInt(n), D = (m, s) => ({ m, s }), UST = 79228162514264337593543950335n;
  const mut = x => x < 0n ? -x : x;
  function yuvD(d, s) { // çifte yuvarlama
    if (d.s <= s) return d;
    const b = ON(d.s - s), q = d.m / b, r = mut(d.m % b) * 2n;
    return D(r > b || (r === b && q % 2n !== 0n) ? q + (d.m < 0n ? -1n : 1n) : q, s);
  }
  function sigD(d) { while (d.s > 0 && (d.s > 28 || mut(d.m) > UST)) d = yuvD(d, d.s - 1); if (mut(d.m) > UST) throw calisma('Sonuç decimal türüne sığmıyor.', 'OverflowException'); return d; }
  function esitD(a, b) { return a.s > b.s ? [a.m, b.m * ON(a.s - b.s), a.s] : [a.m * ON(b.s - a.s), b.m, b.s]; }
  function bolD(a, b) {
    if (b.m === 0n) throw calisma('Sıfıra bölme: bölen 0 olamaz.', 'DivideByZeroException');
    let s = a.s - b.s, m = a.m; if (s < 0) { m *= ON(-s); s = 0; }
    while (m % b.m !== 0n && s < 28 && mut(m * 10n / b.m) <= UST) { m *= 10n; s++; }
    if (m % b.m === 0n) return sigD(D(m / b.m, s));
    const q = m * 10n / b.m, kalan = m * 10n % b.m; // son basamağı yuvarla
    return sigD(yuvD(D(kalan ? q * 10n + (q < 0n ? -1n : 1n) : q * 10n, s + 2), s));
  }
  const metD = t => { const n = t.indexOf('.'); return n < 0 ? D(BigInt(t), 0) : D(BigInt(t.slice(0, n) + t.slice(n + 1)), t.length - n - 1); };
  const yazD = d => { let m = mut(d.m).toString().padStart(d.s + 1, '0'); if (d.s) m = m.slice(0, -d.s) + '.' + m.slice(-d.s); return (d.m < 0n ? '-' : '') + m; };
  function duzSayi(x) { // üslü gösterimsiz ondalık metin
    let [g, u] = Math.abs(x).toExponential().split('e'); u = +u; g = g.replace('.', '');
    const m = u < 0 ? '0.' + '0'.repeat(-u - 1) + g : g.length <= u + 1 ? g.padEnd(u + 1, '0') : g.slice(0, u + 1) + '.' + g.slice(u + 1);
    return (x < 0 ? '-' : '') + m;
  }
  const dbdD = x => { if (!isFinite(x) || Math.abs(x) > 7.9e28) throw calisma('Sayı decimal türüne sığmıyor.', 'OverflowException'); return metD(duzSayi(+x.toPrecision(15))); };

  /* ---------- Türler ---------- */
  const SAYI = ['byte', 'short', 'char', 'int', 'long', 'float', 'double', 'decimal'], TURLER = SAYI.concat('string', 'bool'), SINIR = { byte: [0, 255], short: [-32768, 32767], int: [-2147483648, 2147483647] };
  const sayisal = t => SAYI.includes(t), diziMi = t => t.endsWith('[]'), ic = t => t.slice(0, -2);
  const GENIS = { byte: 'short int long float double decimal', short: 'int long float double decimal', char: 'int long float double decimal', int: 'long float double decimal', long: 'float double decimal', float: 'double' };
  const VARS = { bool: false, string: null, char: '\0', long: 0n };
  const ilk = t => t === 'decimal' ? D(0n, 0) : t in VARS ? VARS[t] : sayisal(t) ? 0 : null;
  function sinirla(x, a, b) { return isNaN(x) ? 0 : Math.min(b, Math.max(a, Math.trunc(x))); }
  // Değeri a türünden b türüne çevirir (denetim derlemede yapıldı)
  function don(a, b) {
    if (a === b || b === 'string' || b === 'object') return null;
    const say = a === 'char' ? v => v.charCodeAt(0) : a === 'long' ? v => Number(v) : a === 'decimal' ? v => +yazD(v) : v => v;
    if (b === 'decimal') return a === 'long' ? v => D(v, 0) : a === 'float' ? v => metD(duzSayi(+v.toPrecision(7))) : a === 'double' ? dbdD : v => D(BigInt(say(v)), 0);
    if (b === 'long') return a === 'decimal' ? v => v.m / ON(v.s) : a === 'double' || a === 'float' ? v => BigInt.asIntN(64, BigInt(sinirla(v, -9223372036854775808, 9223372036854774784))) : v => BigInt(say(v));
    if (b === 'double') return say;
    if (b === 'float') return v => Math.fround(say(v));
    const tam = a === 'long' ? v => Number(BigInt.asIntN(32, v)) : a === 'decimal' ? v => tamKont(Number(v.m / ON(v.s)), 'int') : v => sinirla(say(v), SINIR.int[0], SINIR.int[1]);
    if (b === 'int') return tam;
    if (b === 'char') return v => String.fromCharCode(tam(v) & 65535);
    return b === 'byte' ? v => tam(v) & 255 : v => tam(v) << 16 >> 16;
  }
  function tamKont(n, t) { if (n < SINIR[t][0] || n > SINIR[t][1]) throw calisma('Sayı ' + t + ' türüne sığmıyor (' + SINIR[t][0] + ' ile ' + SINIR[t][1] + ' arası olmalı).', 'OverflowException'); return n; }
  const cift = x => { const f = Math.floor(x), k = x - f; return k < .5 ? f : k > .5 ? f + 1 : f % 2 ? f + 1 : f; };

  /* ---------- Ekrana yazım (tr-TR) ---------- */
  function yazF(x) {
    if (isNaN(x)) return 'NaN'; if (!isFinite(x)) return x < 0 ? '-∞' : '∞'; if (x === 0) return Object.is(x, -0) ? '-0' : '0';
    return usluYaz(x, x.toExponential());
  }
  function usluYaz(x, e, ust) {
    const u = +e.split('e')[1];
    if (u > (ust || 16) || u < -4) return e.split('e')[0].replace('.', ',') + 'E' + (u < 0 ? '-' : '+') + String(Math.abs(u)).padStart(2, '0');
    return duzSayi(+e).replace('.', ',');
  }
  function yazFl(x) { if (!isFinite(x) || x === 0) return yazF(x); for (let i = 0; i < 9; i++) { const e = x.toExponential(i); if (Math.fround(+e) === x) return usluYaz(x, e, 8); } return yazF(x); }
  const DOTNET = { int: 'Int32', long: 'Int64', short: 'Int16', byte: 'Byte', char: 'Char', string: 'String', bool: 'Boolean', double: 'Double', float: 'Single', decimal: 'Decimal' };
  function yazi(v, t) {
    if (v === null || v === undefined) return '';
    if (t === 'double') return yazF(v); if (t === 'float') return yazFl(v); if (t === 'decimal') return yazD(v).replace('.', ',');
    if (t === 'bool') return v ? 'True' : 'False';
    if (diziMi(t)) return 'System.' + DOTNET[ic(t)] + '[]'; if (t === 'Random') return 'System.Random';
    return String(v);
  }
  const binlik = m => m.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  function basamak(v, t, n, ozel) { // n ondalıklı mutlak değer; 0.00 gibi özel biçimler önce 15 basamağa indirir
    if (ozel && (t === 'double' || t === 'float')) { v = metD(duzSayi(+v.toPrecision(t === 'float' ? 7 : 15))); t = 'decimal'; }
    if (t === 'double' || t === 'float') { // tam yarımda çift basamağa yuvarlar
      const x = Math.abs(v), u = x.toFixed(Math.min(100, n + 45)), k = u.length - Math.min(100, n + 45) + n;
      return /^50*$/.test(u.slice(k)) && +u[n ? k - 1 : k - 2] % 2 === 0 ? (n ? u.slice(0, k) : u.slice(0, k - 1)) : x.toFixed(n);
    }
    let d = t === 'decimal' ? v : D(BigInt(v), 0); d = D(mut(d.m), d.s);
    if (d.s > n) { const b = ON(d.s - n); d = D((d.m * 2n + b) / (2n * b), n); } else d = D(d.m * ON(n - d.s), n);
    return yazD(d);
  }
  function bicimle(v, t, f, s) {
    if (!f) return yazi(v, t);
    if (!sayisal(t) || t === 'char') return yazi(v, t);
    const eksi = (t === 'long' ? v < 0n : t === 'decimal' ? v.m < 0n : v < 0), m = /^([A-Za-z])(\d*)$/.exec(f);
    const kur = (x, gr) => { const [a, b] = x.split('.'); return (gr ? binlik(a) : a) + (b ? ',' + b : ''); }, ek = x => (eksi && (t === 'double' || t === 'float' || /[1-9]/.test(x)) ? '-' : '') + x;
    if (m) {
      const n = m[2] === '' ? 2 : +m[2];
      switch (m[1].toUpperCase()) {
        case 'F': return ek(kur(basamak(v, t, n)));
        case 'N': return ek(kur(basamak(v, t, n), 1));
        case 'C': return ek('₺' + kur(basamak(v, t, n), 1));
        case 'P': return ek('%' + kur(basamak(t === 'decimal' ? D(v.m * 100n, v.s) : t === 'long' ? v * 100n : v * 100, t, n), 1));
        case 'D': if (t === 'double' || t === 'float' || t === 'decimal') break; return ek(basamak(v, t, 0).padStart(+m[2] || 0, '0'));
      }
      throw new Hata(s, '"' + f + '" biçimi burada desteklenmiyor. F2, N2 ya da 0.00 kullanabilirsin.');
    }
    const p = /^([#0,]*)(?:\.([0#]*))?(%?)$/.exec(f); if (!p) throw new Hata(s, '"' + f + '" biçimi burada desteklenmiyor. F2, N2 ya da 0.00 kullanabilirsin.');
    const od = p[2] || '', enaz = (od.match(/0/g) || []).length; let [a, b] = basamak(p[3] ? v * 100 : v, t, od.length, 1).split('.');
    b = b || ''; while (b.length > enaz && b.endsWith('0')) b = b.slice(0, -1);
    const sol = (p[1].match(/0/g) || []).length; a = a.replace(/^0+/, '').padStart(sol, '0');
    return ek((p[1].includes(',') ? binlik(a) : a) + (b ? ',' + b : '') + p[3]);
  }

  /* ---------- Sözcüklere ayırma ---------- */
  const OPS = ['<<=', '>>=', '??=', '=>', '==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '??', '?.'];
  const KACIS = { n: '\n', t: '\t', r: '\r', '\\': '\\', '"': '"', "'": "'", 0: '\0', a: '\x07', b: '\b' };
  function sozcukle(k, satir) {
    const o = []; let i = 0, s = satir || 1;
    const it = (t, v, x) => o.push(Object.assign({ t, v, s, b: i }, x));
    function kacis() { const c = k[++i]; if (c === 'u') { const h = k.substr(i + 1, 4); i += 5; return String.fromCharCode(parseInt(h, 16)); } if (!(c in KACIS)) throw new Hata(s, '\\' + c + ' diye bir kaçış dizisi yok. Ters eğik çizgi yazmak için \\\\ kullan.'); i++; return KACIS[c]; }
    while (i < k.length) {
      const c = k[i];
      if (c === '\n') { s++; i++; continue; } if (/\s/.test(c)) { i++; continue; }
      if (k.startsWith('//', i)) { while (i < k.length && k[i] !== '\n') i++; continue; }
      if (k.startsWith('/*', i)) { const e = k.indexOf('*/', i + 2); if (e < 0) throw new Hata(s, '/* ile açılan açıklama */ ile kapatılmamış.'); s += k.slice(i, e).split('\n').length - 1; i = e + 2; continue; }
      if (/[“”‘’]/.test(c)) throw new Hata(s, 'Slayttan kopyalanan eğik tırnak (' + c + ') çalışmaz. Klavyedeki düz tırnağı yaz: ' + (/[“”]/.test(c) ? '"' : "'"));
      const on = /^(\$@|@\$|\$|@)?"/.exec(k.slice(i, i + 3));
      if (on) {
        const ara = (on[1] || '').includes('$'), ham = (on[1] || '').includes('@'), bas = s, par = []; let m = ''; i += on[0].length;
        for (;;) {
          if (i >= k.length || (k[i] === '\n' && !ham)) throw new Hata(s, 'Metin " ile kapatılmamış.');
          if (k[i] === '"') { if (ham && k[i + 1] === '"') { m += '"'; i += 2; continue; } i++; break; }
          if (k[i] === '\\' && !ham) { m += kacis(); continue; }
          if (ara && (k[i] === '{' || k[i] === '}')) {
            if (k[i + 1] === k[i]) { m += k[i]; i += 2; continue; }
            if (k[i] === '}') throw new Hata(s, '$"..." içinde fazladan } var.');
            let d = 0, j = ++i, tir = 0; for (; j < k.length; j++) { const q = k[j]; if (q === '"') tir ^= 1; if (tir) continue; if ('([{'.includes(q)) d++; else if (q === '}' && !d) break; else if (')]}'.includes(q)) d--; }
            const g = k.slice(i, j); let kes = g.length; d = 0; for (let x = 0; x < g.length; x++) { if ('(['.includes(g[x])) d++; else if (')]'.includes(g[x])) d--; else if (!d && (g[x] === ':' || g[x] === ',') && !/\?/.test(g.slice(0, x))) { kes = x; break; } }
            const e = /^(?:,\s*(-?\d+)\s*)?(?::(.*))?$/.exec(g.slice(kes)) || [];
            par.push(m, { kod: g.slice(0, kes), hiza: +e[1] || 0, bic: e[2] }); m = ''; i = j + 1; continue;
          }
          if (k[i] === '\n') s++;
          m += k[i++];
        }
        o.push(ara ? { t: 'ara', v: par.concat(m), s: bas, b: i } : { t: 'str', v: m, s: bas, b: i }); continue;
      }
      if (c === "'") {
        i++; let v; if (k[i] === '\\') v = kacis(); else v = k[i++];
        if (k[i] !== "'" || v === "'") throw new Hata(s, "Tek tırnak içinde yalnız bir karakter olur ('a'). Metin için çift tırnak kullan: \"metin\".");
        i++; it('chr', v); continue;
      }
      let m = /^(\d[\d_]*(?:\.\d+)?|\.\d+)(?:[eE]([+-]?\d+))?([fFdDmMlL])?/.exec(k.slice(i));
      if (m) {
        i += m[0].length; if (/[A-Za-z_ğüşıöçĞÜŞİÖÇ]/.test(k[i] || '')) throw new Hata(s, 'Değişken adı rakamla başlayamaz: ' + m[0] + /^[\wğüşıöçĞÜŞİÖÇ]*/.exec(k.slice(i))[0]);
        const h = m[1].replace(/_/g, ''), n = (m[3] || '').toLowerCase(), t = n === 'f' ? 'float' : n === 'm' ? 'decimal' : n === 'd' || m[2] || h.includes('.') ? 'double' : n === 'l' || +h > 2147483648 ? 'long' : 'int';
        if (t === 'long' && BigInt(h) > 9223372036854775807n) throw new Hata(s, 'Bu sayı long türüne bile sığmaz.');
        it('num', t === 'decimal' ? metD(h) : t === 'long' ? BigInt(h) : t === 'float' ? Math.fround(+(h + (m[2] ? 'e' + m[2] : ''))) : +(h + (m[2] ? 'e' + m[2] : '')), { tur: t }); continue;
      }
      m = /^[A-Za-z_ğüşıöçĞÜŞİÖÇâîûÂÎÛ][\wğüşıöçĞÜŞİÖÇâîûÂÎÛ]*/.exec(k.slice(i)); if (m) { i += m[0].length; it('id', m[0]); continue; }
      const op = OPS.find(x => k.startsWith(x, i)) || (/[-+*/%=<>!&|^~?:;,.(){}[\]]/.test(c) ? c : null);
      if (!op) throw new Hata(s, 'Beklenmeyen karakter: ' + c);
      i += op.length; it('op', op);
    }
    it('son', ''); return o;
  }

  /* ---------- Derleme: ayrıştır, tür denetle, işlev üret ---------- */
  const ANAHTAR = 'if else switch case default break continue for foreach while do in return new true false null out const var using namespace class static void public private internal try catch finally throw goto is as ref object'.split(' ').concat(TURLER);
  const SINIFLAR = ['Console', 'Convert', 'Math', 'Array', 'Thread', 'Random', 'Environment', 'String', 'Char', 'Int32', 'Double', 'Boolean', 'Decimal', 'ConsoleColor'];
  const ESAD = { String: 'string', Char: 'char', Int32: 'int', Double: 'double', Boolean: 'bool', Decimal: 'decimal' };
  function derle(kod) {
    let tk = sozcukle(kod), p = 0, R = null, kap = [new Map()], say = 0, atan = new Set(), dongu = [], V = [];
    const hata = (m, s) => { throw new Hata(s || tk[p].s, m); };
    const bak = v => tk[p].v === v && (tk[p].t === 'op' || tk[p].t === 'id'), al = v => bak(v) ? (p++, true) : false;
    const ileri = (n, v) => tk[p + n] && tk[p + n].v === v && tk[p + n].t !== 'str' && tk[p + n].t !== 'chr';
    const goster = t => t.t === 'son' ? 'kodun sonu' : t.t === 'str' ? '"' + t.v + '"' : t.t === 'ara' ? '$"..."' : t.t === 'num' ? yazi(t.v, t.tur).replace(',', '.') : t.v;
    function bekle(v, ne) {
      if (al(v)) return;
      if (v === ';') { if (tk[p].t === 'num' && tk[p - 1].v === ',' ) hata('Kodda ondalık ayırıcı noktadır: 5,9 değil 5.9 yaz.', tk[p - 1].s); hata('Satır sonunda ; eksik.', tk[p - 1].s); }
      hata((ne ? ne + ' ' : '') + '"' + v + '" bekleniyordu, "' + goster(tk[p]) + '" geldi.', tk[p].t === 'son' || tk[p].s > tk[p - 1].s ? tk[p - 1].s : tk[p].s);
    }
    const adim = () => { if (++R.adim > R.sinir) throw calisma('Program çok uzun sürdü: büyük olasılıkla sonsuz döngü. Döngü koşulunu değiştiren satırı (i++ gibi) kontrol et.', 'Sonsuz döngü'); };

    /* değişkenler */
    const bul = ad => { for (let i = kap.length; i--;) if (kap[i].has(ad)) return kap[i].get(ad); return null; };
    function tanimla(ad, t, s, x) {
      if (ANAHTAR.includes(ad)) hata('"' + ad + '" C# anahtar sözcüğüdür, değişken adı olamaz.', s);
      if (bul(ad)) hata('"' + ad + '" adlı değişken zaten var. Yeni bir ad ver ya da başındaki türü silip yalnız değer ata.', s);
      const d = Object.assign({ ad, t, no: say++ }, x); kap[kap.length - 1].set(ad, d); return d;
    }
    const kapsam = f => { kap.push(new Map()); try { return f(); } finally { kap.pop(); } };
    const kes = l => { l = l.filter(Boolean); return l.length ? new Set([...l[0]].filter(x => l.every(y => y.has(x)))) : null; };
    const ver = d => { if (atan) atan.add(d.no); };

    /* tür çevirme */
    const ADT = t => t === 'null' ? 'null' : t;
    function olur(e, h) {
      if (e.t === h) return true; if (e.t === 'null') return h === 'string' || diziMi(h) || h === 'Random';
      if (h === 'object') return true;
      if (e.sabit !== undefined && e.t === 'int' && (h === 'byte' || h === 'short')) return e.sabit >= SINIR[h][0] && e.sabit <= SINIR[h][1];
      return !!GENIS[e.t] && GENIS[e.t].split(' ').includes(h);
    }
    function cevir(e, h, s) {
      if (e.t === 'void') hata('Bu metot değer döndürmez, bir değişkene atanamaz.', s);
      if (!olur(e, h)) {
        let m = ADT(e.t) + ' değeri ' + h + ' türüne kendiliğinden çevrilmez.';
        if (e.t === 'string' && sayisal(h)) m = 'Klavyeden gelen ya da tırnak içindeki değer string’dir; ' + h + ' yapmak için ' + (h === 'char' ? 'Convert.ToChar(...)' : 'Convert.' + ({ int: 'ToInt32', double: 'ToDouble', decimal: 'ToDecimal', float: 'ToSingle', long: 'ToInt64', short: 'ToInt16', byte: 'ToByte' })[h] + '(...)') + ' kullan.';
        else if (h === 'string' && e.t === 'char') m = "char ile string farklıdır: 'a' tek karakter, \"a\" metindir. Çevirmek için .ToString() kullan.";
        else if (h === 'string') m = ADT(e.t) + ' değeri string’e atanamaz. Tırnak içine al ya da .ToString() kullan.';
        else if (h === 'char' && e.t === 'string') m = "char tek tırnakla yazılır: 'a'. Çift tırnak string yapar.";
        else if (e.t === 'double' && h === 'float') m = 'Ondalık sayı double sayılır; float için sonuna f koy: 5.9f';
        else if (e.t === 'double' && h === 'decimal') m = 'Ondalık sayı double sayılır; decimal için sonuna m koy: 5.9m';
        else if (sayisal(e.t) && sayisal(h)) m = e.t + ' değeri ' + h + ' türüne sığmayabilir. Değişkeni ' + e.t + ' yap ya da (' + h + ') ile dönüştür.';
        else if (h === 'bool') m = 'bool yalnız true ya da false alır, burada ' + ADT(e.t) + ' var.';
        hata(m, s);
      }
      const d = e.t === 'null' ? null : don(e.t, h), f = e.f; return d ? () => d(f()) : f;
    }
    const sabitle = n => { if (n.sabit === undefined && n.kat && n.kat.every(k => k.sabit !== undefined)) { try { n.sabit = n.f(); } catch (e) { hata(e.mesaj || 'Hatalı sabit işlem.'); } } return n; };

    /* işlemler */
    const terfi = (a, b) => ['decimal', 'double', 'float', 'long'].find(t => a === t || b === t) || 'int';
    const sifir = () => { throw calisma('Sıfıra bölme: bölen 0 olamaz.', 'DivideByZeroException'); };
    const I64 = x => BigInt.asIntN(64, x);
    const ISLEM = {
      int: { '+': (a, b) => a + b | 0, '-': (a, b) => a - b | 0, '*': Math.imul, '/': (a, b) => b ? a / b | 0 : sifir(), '%': (a, b) => b ? a % b | 0 : sifir() },
      long: { '+': (a, b) => I64(a + b), '-': (a, b) => I64(a - b), '*': (a, b) => I64(a * b), '/': (a, b) => b ? I64(a / b) : sifir(), '%': (a, b) => b ? a % b : sifir() },
      double: { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b, '%': (a, b) => a % b },
      decimal: { '+': (a, b) => { const [x, y, s] = esitD(a, b); return sigD(D(x + y, s)); }, '-': (a, b) => { const [x, y, s] = esitD(a, b); return sigD(D(x - y, s)); }, '*': (a, b) => sigD(D(a.m * b.m, a.s + b.s)), '/': bolD, '%': (a, b) => { const [x, y, s] = esitD(a, b); return y ? D(x % y, s) : sifir(); } }
    };
    ISLEM.float = Object.fromEntries(Object.entries(ISLEM.double).map(([k, f]) => [k, (a, b) => Math.fround(f(a, b))]));
    const KARS = { '<': (a, b) => a < b, '>': (a, b) => a > b, '<=': (a, b) => a <= b, '>=': (a, b) => a >= b, '==': (a, b) => a === b, '!=': (a, b) => a !== b };
    function ikili(op, a, b, s) {
      const kat = [a, b]; if (a.t === 'void' || b.t === 'void') hata('Bu metot değer döndürmez, işlemde kullanılamaz.', s);
      if (op === '&&' || op === '||') {
        if (a.t !== 'bool' || b.t !== 'bool') hata('"' + op + '" iki yanında da koşul ister. Aralık için iki koşulu ayrı yaz: x > 0 ' + op + ' x < 100', s);
        return sabitle({ t: 'bool', kat, f: op === '&&' ? () => a.f() && b.f() : () => a.f() || b.f() });
      }
      if (op === '+' && (a.t === 'string' || b.t === 'string')) return sabitle({ t: 'string', kat, f: () => { const x = yazi(a.f(), a.t); return x + yazi(b.f(), b.t); } });
      if ('&|^'.includes(op) && a.t === 'bool' && b.t === 'bool') return { t: 'bool', f: () => { const x = a.f(), y = b.f(); return op === '&' ? x && y : op === '|' ? x || y : x !== y; } };
      const kr = KARS[op], es = op === '==' || op === '!=';
      if (es && !(sayisal(a.t) && sayisal(b.t))) {
        if (a.t !== b.t && !(a.t === 'null' && olur(a, b.t)) && !(b.t === 'null' && olur(b, a.t))) {
          const st = a.t === 'string' ? b.t : b.t === 'string' ? a.t : null;
          hata(st === 'char' ? "string ile char karşılaştırılamaz: metin için \"a\", tek karakter için 'a' yaz." : st ? 'string ile ' + st + ' karşılaştırılamaz. Metni önce sayıya çevir ya da sayıyı tırnak içine al.' : ADT(a.t) + ' ile ' + ADT(b.t) + ' karşılaştırılamaz.', s);
        }
        return { t: 'bool', kat, f: () => kr(a.f(), b.f()) };
      }
      if (!sayisal(a.t) || !sayisal(b.t)) {
        const k = [a.t, b.t].find(t => !sayisal(t));
        hata(k === 'string' ? 'string değerle "' + op + '" işlemi yapılamaz. Önce Convert.ToInt32(...) ile sayıya çevir.' : ADT(k) + ' değeriyle "' + op + '" işlemi yapılamaz.', s);
      }
      const t = terfi(a.t, b.t);
      if (t === 'decimal' && [a.t, b.t].some(x => x === 'double' || x === 'float')) hata('decimal ile double aynı işlemde kullanılamaz. Ondalık sabitin sonuna m koy: 1.5m', s);
      const da = don(a.t, t), db = don(b.t, t), fa = da ? () => da(a.f()) : a.f, fb = db ? () => db(b.f()) : b.f;
      if (kr) return sabitle({ t: 'bool', kat, f: t === 'decimal' ? () => { const [x, y] = esitD(fa(), fb()); return kr(x, y); } : () => kr(fa(), fb()) });
      if ('&|^'.includes(op) && t === 'int') return { t, f: () => { const x = fa(), y = fb(); return op === '&' ? x & y : op === '|' ? x | y : x ^ y; } };
      const g = ISLEM[t][op]; return sabitle({ t, kat, f: () => { const x = fa(); return g(x, fb()); } });
    }
    const ONCE = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['+', '-'], ['*', '/', '%']];
    function duzey(n) {
      if (n === ONCE.length) return tekli();
      let a = duzey(n + 1);
      while (tk[p].t === 'op' && ONCE[n].includes(tk[p].v)) {
        const op = tk[p].v, s = tk[p].s; p++;
        if ((op === '&&' || op === '||') && tk[p].t === 'op' && ['<', '>', '<=', '>=', '==', '!='].includes(tk[p].v)) hata('Koşulun iki yanı da tam yazılır: "x > 0 ' + op + ' x < 100". Değişkeni ikinci kez yazmayı unutmuşsun.', s);
        if (op === '=' ) hata('=', s);
        a = ikili(op, a, duzey(n + 1), s);
      }
      return a;
    }
    function ifade() {
      const s = tk[p].s; let a = duzey(0);
      if (al('??')) { const b = ifade(); if (a.t !== 'string' || !olur(b, 'string')) hata('?? burada yalnız string için kullanılabilir.', s); return { t: 'string', f: () => { const v = a.f(); return v === null ? b.f() : v; } }; }
      if (bak('?')) {
        p++; if (a.t !== 'bool') hata('? işaretinin solunda koşul olmalı.', s);
        const b = ifade(); bekle(':'); const c = ifade(), t = olur(c, b.t) ? b.t : olur(b, c.t) ? c.t : hata('? : işlecinin iki sonucu aynı türden olmalı (' + ADT(b.t) + ' / ' + ADT(c.t) + ').', s);
        const fb = cevir(b, t, s), fc = cevir(c, t, s); return { t, f: () => a.f() ? fb() : fc() };
      }
      if (tk[p].t === 'op' && /^([-+*/%]?=)$/.test(tk[p].v)) return ata(a);
      return a;
    }
    function ata(a) {
      const op = tk[p].v, s = tk[p].s; p++;
      if (a.salt) hata(a.salt, s); if (!a.ref) hata('Eşittirin soluna yalnız değişken ya da dizi elemanı yazılır.', s);
      const b = ifade(); let h;
      if (op === '=') { h = cevir(b, a.t, s); if (a.deg) ver(a.deg); return { t: a.t, is: 1, f: () => { const r = a.ref(), v = h(); r.y(v); return v; } }; }
      let ara; const sol = { t: a.t, f: () => ara }, sn = ikili(op[0], sol, b, s);
      if (olur(sn, a.t)) h = cevir(sn, a.t, s); else { cevir(b, a.t, s); const d = don(sn.t, a.t); h = () => d(sn.f()); }
      return { t: a.t, is: 1, f: () => { const r = a.ref(); ara = r.o(); const v = h(); r.y(v); return v; } };
    }
    function artir(a, op, once, s) {
      if (a.salt) hata(a.salt, s); if (!a.ref || !sayisal(a.t)) hata('"' + op + '" yalnız sayısal bir değişkende kullanılır.', s);
      const sn = { t: a.t, f: () => ara }; let ara; const i = ikili(op[0], sn, { t: 'int', f: () => 1 }, s), d = don(i.t, a.t);
      return { t: a.t, is: 1, f: () => { const r = a.ref(), e = r.o(); ara = e; let y = i.f(); if (d) y = d(y); r.y(y); return once ? y : e; } };
    }
    function tekli() {
      const s = tk[p].s;
      if (al('!')) { const a = tekli(); if (a.t !== 'bool') hata('! işareti yalnız koşulun önüne gelir.', s); return sabitle({ t: 'bool', kat: [a], f: () => !a.f() }); }
      if (bak('-') || bak('+')) {
        const op = tk[p++].v; if (op === '-' && tk[p].t === 'num' && tk[p].tur === 'int' && tk[p].v === 2147483648) { p++; return { t: 'int', sabit: -2147483648, f: () => -2147483648 }; }
        const a = tekli(); if (!sayisal(a.t)) hata('"' + op + '" işareti sayı ister.', s); return op === '+' ? a : ikili('-', { t: 'int', sabit: 0, f: a.t === 'double' ? () => -0 : () => 0 }, a, s);
      }
      if (bak('++') || bak('--')) { const op = tk[p++].v; return artir(tekli(), op, true, s); }
      if (bak('(') && tk[p + 1].t === 'id' && TURLER.includes(tk[p + 1].v) && ileri(2, ')')) {
        const h = tk[p + 1].v; p += 3; const a = tekli(); if (a.t === h) return { t: h, sabit: a.sabit, f: a.f };
        if (!sayisal(a.t) || !sayisal(h)) hata(a.t === 'string' ? '(' + h + ') ile string çevrilmez. Convert.' + ({ double: 'ToDouble', char: 'ToChar' }[h] || 'ToInt32') + '(...) kullan.' : ADT(a.t) + ' değeri (' + h + ') ile çevrilemez.', s);
        const d = don(a.t, h); return sabitle({ t: h, kat: [a], f: () => d(a.f()) });
      }
      return sonek(birincil());
    }
    function arglar() {
      const l = []; bekle('('); if (al(')')) return l;
      do {
        if (al('out')) {
          const s = tk[p].s; let d;
          if (tk[p].v === '_') { p++; l.push({ out: { yok: 1 } }); continue; }
          if (TURLER.includes(tk[p].v) || bak('var')) { const t = tk[p++].v, ad = tk[p++].v; d = tanimla(ad, t, s); } else { d = bul(tk[p].v) || hata('"' + tk[p].v + '" adlı değişken yok.', s); p++; }
          ver(d); l.push({ out: d }); continue;
        }
        l.push(ifade());
      } while (al(','));
      bekle(')', 'Parantezi kapatan'); return l;
    }
    const degis = d => ({ t: d.t, deg: d, salt: d.salt, sabit: d.sabit, f: () => V[d.no], ref: d.salt ? null : () => ({ o: () => V[d.no], y: v => { V[d.no] = v; } }) });
    function birincil() {
      const k = tk[p], s = k.s;
      if (k.t === 'num') { p++; if (k.tur === 'int' && k.v > 2147483647) return { t: 'long', sabit: BigInt(k.v), f: () => BigInt(k.v) }; return { t: k.tur, sabit: k.v, f: () => k.v }; }
      if (k.t === 'str') { p++; return { t: 'string', sabit: k.v, f: () => k.v }; }
      if (k.t === 'chr') { p++; return { t: 'char', sabit: k.v, f: () => k.v }; }
      if (k.t === 'ara') {
        p++; const par = k.v.map(x => {
          if (typeof x === 'string') return () => x;
          const eski = [tk, p]; tk = sozcukle(x.kod, s); p = 0; const e = ifade(); if (tk[p].t !== 'son') hata('$"{...}" içindeki ifade anlaşılamadı: ' + x.kod, s); [tk, p] = eski;
          return () => { const m = bicimle(e.f(), e.t, x.bic, s); return x.hiza < 0 ? m.padEnd(-x.hiza) : m.padStart(x.hiza); };
        }); return { t: 'string', f: () => par.map(f => f()).join('') };
      }
      if (al('(')) { const e = ifade(); bekle(')', 'Parantezi kapatan'); return { t: e.t, f: e.f, sabit: e.sabit }; }
      if (k.t !== 'id') hata(k.t === 'son' ? 'Kod yarım kalmış: bir değer bekleniyordu.' : '"' + goster(k) + '" burada beklenmiyordu.', k.t === 'son' ? tk[p - 1] && tk[p - 1].s : s);
      if (k.v === 'true' || k.v === 'false') { p++; const v = k.v === 'true'; return { t: 'bool', sabit: v, f: () => v }; }
      if (k.v === 'null') { p++; return { t: 'null', f: () => null }; }
      if (k.v === 'new') { p++; return yeni(s); }
      const d = bul(k.v);
      if (d) { p++; if (!bak('=') && atan && !atan.has(d.no)) hata('"' + d.ad + '" değişkenine değer verilmeden kullanılmış. Tanımlarken bir başlangıç değeri ver' + (sayisal(d.t) ? ': ' + d.t + ' ' + d.ad + ' = 0;' : '.'), s); return degis(d); }
      if (k.v === 'System' && ileri(1, '.')) { p += 2; if (tk[p].v === 'Threading') { p++; bekle('.'); } return birincil(); }
      const snf = ESAD[k.v] || k.v;
      if ((SINIFLAR.includes(k.v) || TURLER.includes(snf)) && ileri(1, '.')) { p += 2; const ad = tk[p++]; if (ad.t !== 'id') hata('Noktadan sonra metot adı gelmeli.', s); return statik(snf, ad.v, s); }
      if (['if', 'for', 'while', 'foreach', 'switch', 'else', 'case', 'do', 'break'].includes(k.v)) hata('"' + k.v + '" burada beklenmiyordu; önceki satırda eksik bir ; ya da parantez olabilir.', s);
      const ben = [...kap].reverse().flatMap(m => [...m.keys()]).concat(SINIFLAR, ANAHTAR).find(x => x.toLowerCase() === k.v.toLowerCase());
      hata(ben ? 'C# büyük/küçük harfe duyarlıdır: "' + k.v + '" değil "' + ben + '" yaz.' : ileri(1, '(') ? '"' + k.v + '" adlı bir metot yok ya da bu editörde desteklenmiyor.' : '"' + k.v + '" adlı değişken yok. Önce türüyle tanımla (int ' + k.v + ' = 0; gibi).', s);
    }
    function yeni(s) {
      if (al('Random')) { const a = arglar(); if (a.length) cevir(a[0], 'int', s); return { t: 'Random', is: 1, f: () => ({}) }; }
      let t = null; if (tk[p].t === 'id') { t = ESAD[tk[p].v] || tk[p].v; if (!TURLER.includes(t)) hata('"new ' + t + '" bu editörde desteklenmiyor.', s); p++; }
      bekle('['); let n = null; if (!bak(']')) n = ifade(); if (al(',')) hata('Çok boyutlu dizi bu editörde yok.', s); bekle(']');
      if (bak('{')) { const e = kume(t, '}'); if (n && n.sabit !== undefined && n.sabit !== e.n) hata('Dizinin boyu ' + n.sabit + ' ama ' + e.n + ' eleman yazılmış.', s); return e; }
      if (!n || !t) hata('Dizinin boyunu yaz (new int[5]) ya da elemanlarını ver (new int[] { 1, 2 }).', s);
      const b = cevir(n, 'int', s); return { t: t + '[]', f: () => { const u = b(); if (u < 0) throw calisma('Dizi boyu eksi olamaz.', 'OverflowException'); if (u > 1e6) throw calisma('Dizi çok büyük.', 'OutOfMemoryException'); return Array.from({ length: u }, () => ilk(t)); } };
    }
    function kume(t, son) { // { 1, 2, 3 }
      const s = tk[p].s, l = []; p++; while (!bak(son)) { l.push(ifade()); if (!al(',')) break; } bekle(son, 'Dizi elemanlarını kapatan');
      if (!t) { if (!l.length) hata('Dizinin türü anlaşılamadı.', s); t = l.reduce((x, e) => olur(e, x) ? x : olur({ t: x }, e.t) ? e.t : hata('Dizinin elemanları aynı türden olmalı.', s), l[0].t); }
      const f = l.map(e => cevir(e, t, s)); return { t: t + '[]', n: l.length, f: () => f.map(x => x()) };
    }
    function sonek(e) {
      for (;;) {
        const s = tk[p].s;
        if (bak('++') || bak('--')) { const op = tk[p++].v; e = artir(e, op, false, s); continue; }
        if (al('[')) {
          const a = e, i = ifade(), ix = cevir(i, 'int', s); bekle(']', 'İndeksi kapatan');
          const kont = (d, n) => { if (d === null) throw calisma('Boş (null) değerin elemanına erişilemez.', 'NullReferenceException'); if (n < 0 || n >= d.length) throw calisma('Dizinin dışına çıkıldı: ' + d.length + ' elemanlı ' + (a.t === 'string' ? 'metinde' : 'dizide') + ' indeksler 0 ile ' + (d.length - 1) + ' arasındadır, ' + n + ' istendi.', 'IndexOutOfRangeException'); };
          if (a.t === 'string') e = { t: 'char', salt: 'string’in tek harfi değiştirilemez. Yeni bir metin oluştur.', f: () => { const d = a.f(), n = ix(); kont(d, n); return d[n]; } };
          else if (diziMi(a.t)) e = { t: ic(a.t), f: () => { const d = a.f(), n = ix(); kont(d, n); return d[n]; }, ref: () => { const d = a.f(), n = ix(); kont(d, n); return { o: () => d[n], y: v => { d[n] = v; } }; } };
          else hata(a.t + ' bir dizi değil, [ ] ile elemanına ulaşılamaz.', s);
          continue;
        }
        if (bak('.') || bak('?.')) { p++; const ad = tk[p++]; if (ad.t !== 'id') hata('Noktadan sonra bir ad gelmeli.', s); e = uye(e, ad.v, s); continue; }
        if (bak('(')) hata('Burada parantez beklenmiyordu.', s);
        return e;
      }
    }

    /* hazır metotlar */
    const adet = (a, n, ad, s) => { if (!n.includes(a.length)) hata(ad + ' ' + (n.length > 1 ? n.join(' ya da ') : n[0]) + ' değer ister, ' + a.length + ' verilmiş.', s); };
    const TAMAYAR = { 'ToInt32': 'int', 'ToInt16': 'short', 'ToInt64': 'long', 'ToByte': 'byte', 'ToDouble': 'double', 'ToSingle': 'float', 'ToDecimal': 'decimal', 'ToBoolean': 'bool', 'ToChar': 'char', 'ToString': 'string' };
    const bozuk = (m, t) => calisma(m === '' ? 'Boş giriş ' + t + ' türüne çevrilemez.' : '"' + m + '" ' + t + ' türüne çevrilemez.' + (/[.,]/.test(m) && SINIR[t] ? ' Ondalıklı giriş için double kullan.' : ''), 'FormatException');
    function coz(m, t) { // Parse
      if (m === null) throw calisma('null değer çevrilemez.', 'ArgumentNullException');
      const x = m.trim();
      if (t === 'bool') { if (/^true$/i.test(x)) return true; if (/^false$/i.test(x)) return false; throw bozuk(m, t); }
      if (t === 'char') { if (m.length !== 1) throw calisma('char tek karakter ister, "' + m + '" girildi.', 'FormatException'); return m; }
      if (t === 'int' || t === 'short' || t === 'byte' || t === 'long') {
        if (!/^[+-]?\d+$/.test(x)) throw bozuk(m, t); const b = BigInt(x.replace('+', ''));
        if (t === 'long') { if (I64(b) !== b) throw calisma('Sayı long türüne sığmıyor.', 'OverflowException'); return b; }
        return tamKont(Number(b), t);
      }
      if (!/^[+-]?(\d[\d.]*(,\d*)?|,\d+)([eE][+-]?\d+)?$/.test(x)) throw bozuk(m, t);
      const n = x.replace(/\./g, '').replace(',', '.').replace(/\.$/, '').replace('+', '');
      return t === 'decimal' ? sigD(metD(n.replace(/^(-?)\./, '$10.'))) : t === 'float' ? Math.fround(+n) : +n;
    }
    const metin = (a, i, s) => { if (a[i].t !== 'string') hata('Burada string bekleniyor, ' + ADT(a[i].t) + ' verilmiş.', s); return a[i].f; };
    function bilesik(a, s) { // "{0} {1:F2}"
      const f = metin(a, 0, s), g = a.slice(1); return () => { const d = g.map(e => e.f()); return f().replace(/\{\{|\}\}|\{(\d+)(?:,\s*(-?\d+))?(?::([^}]*))?\}/g, (m, n, h, b) => { if (n === undefined) return m[0]; if (+n >= g.length) throw calisma('{' + n + '} için karşılık verilmemiş.', 'FormatException'); const x = bicimle(d[n], g[n].t, b, s); return h < 0 ? x.padEnd(-h) : x.padStart(+h || 0); }); };
    }
    const YAZ = m => { const l = R.parca, u = l[l.length - 1]; if ((R.boy += m.length) > 2e5) throw calisma('Ekrana çok fazla yazı yazıldı; döngü bitmiyor olabilir.', 'Sonsuz döngü'); if (u && !u.g) u.s += m; else l.push({ g: 0, s: m }); };
    function satirAl() {
      if (R.tampon) { const i = R.tampon.indexOf('\n'), m = R.tampon.slice(0, i).replace(/\r$/, ''); R.tampon = R.tampon.slice(i + 1); return m; }
      if (R.gi >= R.girdi.length) throw new Girdi(); const m = String(R.girdi[R.gi++]); R.parca.push({ g: 1, s: m + '\n' }); return m;
    }
    function statik(c, ad, s) {
      if (!bak('(')) {
        if (c === 'Math' && (ad === 'PI' || ad === 'E')) return { t: 'double', sabit: Math[ad], f: () => Math[ad] };
        if (ad === 'MaxValue' || ad === 'MinValue') { const u = ad === 'MaxValue' ? 1 : 0, v = SINIR[c] ? SINIR[c][u] : c === 'long' ? (u ? 9223372036854775807n : -9223372036854775808n) : c === 'double' ? (u ? 1 : -1) * Number.MAX_VALUE : c === 'decimal' ? D(u ? UST : -UST, 0) : hata(c + '.' + ad + ' yok.', s); return { t: c, sabit: v, f: () => v }; }
        if (c === 'string' && ad === 'Empty') return { t: 'string', f: () => '' };
        if (c === 'Environment' && ad === 'NewLine') return { t: 'string', f: () => '\r\n' };
        if (c === 'ConsoleColor') return { t: 'renk', f: () => ad };
        if (c === 'Console' && ['ForegroundColor', 'BackgroundColor', 'Title', 'CursorVisible', 'OutputEncoding', 'InputEncoding'].includes(ad)) return { t: ad === 'Title' ? 'string' : ad === 'CursorVisible' ? 'bool' : 'renk', f: () => null, ref: () => ({ o: () => null, y: () => {} }) };
        if (['Write', 'WriteLine', 'ReadLine', 'ReadKey'].includes(ad)) hata(ad + ' bir metottur, parantezle çağrılır: Console.' + ad + '();', s);
        hata(c + '.' + ad + ' bulunamadı.', s);
      }
      const a = arglar(), islev = (t, f) => ({ t, is: 1, f });
      a.forEach(e => { if (e.t === 'void') hata('Bu metot değer döndürmez, yazdırılamaz.', s); });
      if (c === 'Console') switch (ad) {
        case 'Write': case 'WriteLine': {
          const son = ad === 'Write' ? '' : '\n'; if (!a.length) { if (!son) hata('Console.Write() içine yazılacak değer gerekir.', s); return islev('void', () => YAZ('\n')); }
          if (a.length > 1) { if (a[0].t !== 'string') hata('Birden çok değeri virgülle değil + ile birleştir: Console.WriteLine(a + " " + b);', s); const f = bilesik(a, s); return islev('void', () => YAZ(f() + son)); }
          const e = a[0]; return islev('void', e.t === 'char[]' ? () => YAZ(e.f().join('') + son) : () => YAZ(yazi(e.f(), e.t).replace(/\r\n/g, '\n') + son));
        }
        case 'ReadLine': adet(a, [0], ad, s); return islev('string', satirAl);
        case 'Read': return islev('int', () => { if (!R.tampon) R.tampon = satirAl() + '\r\n'; const x = R.tampon.charCodeAt(0); R.tampon = R.tampon.slice(1); return x; });
        case 'ReadKey': return islev('tus', () => null);
        case 'Clear': return islev('void', () => { R.parca.length = 0; });
        case 'ResetColor': case 'Beep': return islev('void', () => {});
        default: { const y = ['Write', 'WriteLine', 'ReadLine', 'ReadKey', 'Read'].find(x => x.toLowerCase() === ad.toLowerCase()); hata(y ? 'Yazım: Console.' + y + ' olmalı.' : 'Console.' + ad + ' bulunamadı.', s); }
      }
      if (c === 'Convert') {
        const h = TAMAYAR[ad]; if (!h) { const y = Object.keys(TAMAYAR).find(x => x.toLowerCase() === ad.toLowerCase()); hata(y ? 'Yazım: Convert.' + y + ' olmalı.' : 'Convert.' + ad + ' yok. int için Convert.ToInt32 kullanılır.', s); }
        adet(a, [1], 'Convert.' + ad, s); const e = a[0], f = e.f;
        if (h === 'string') return islev(h, () => yazi(f(), e.t));
        if (e.t === 'string') return islev(h, () => { const m = f(); return m === null && h !== 'char' ? ilk(h) : coz(m, h); });
        if (e.t === 'bool') { if (h === 'char') hata('bool char’a çevrilemez.', s); const d = h === 'bool' ? null : don('int', h); return islev(h, () => d ? d(f() ? 1 : 0) : h === 'bool' ? f() : f() ? 1 : 0); }
        if (!sayisal(e.t)) hata(ADT(e.t) + ' değeri çevrilemez.', s);
        if (h === 'bool') { const d = don(e.t, 'double'); return islev(h, () => (d ? d(f()) : f()) !== 0); }
        if (SINIR[h] || h === 'long') { // çevirirken çifte yuvarlar
          const kes = h === 'long' ? v => v : v => tamKont(v, h);
          if (e.t === 'double' || e.t === 'float') return islev(h, () => { const v = cift(f()); if (!isFinite(v)) throw calisma('Sayı sığmıyor.', 'OverflowException'); return h === 'long' ? BigInt(v) : kes(v); });
          if (e.t === 'decimal') return islev(h, () => { const v = yuvD(f(), 0).m; return h === 'long' ? v : kes(Number(v)); });
          if (e.t === 'long' && h !== 'long') return islev(h, () => kes(Number(f())));
          const d = don(e.t, h === 'long' ? 'long' : 'int'); return islev(h, () => kes(d ? d(f()) : f()));
        }
        const d = don(e.t, h); return islev(h, d ? () => d(f()) : f);
      }
      if (c === 'Math') {
        const T = ad === 'Pow' || ad === 'Sqrt' || ad === 'Sin' || ad === 'Cos' || ad === 'Tan' || ad === 'Log' || ad === 'Log10' || ad === 'Exp' || ad === 'Cbrt';
        if (T) { adet(a, [ad === 'Pow' ? 2 : 1], 'Math.' + ad, s); const f = a.map(e => cevir(e, 'double', s)), g = Math[ad.toLowerCase()]; return islev('double', () => g(...f.map(x => x()))); }
        if (a.some(e => !sayisal(e.t))) hata('Math.' + ad + ' sayı ister.', s);
        const iki = ad === 'Max' || ad === 'Min'; if (!iki && !['Abs', 'Round', 'Floor', 'Ceiling', 'Truncate', 'Sign'].includes(ad)) hata('Math.' + ad + ' bulunamadı ya da desteklenmiyor.', s);
        adet(a, iki ? [2] : ad === 'Round' ? [1, 2] : [1], 'Math.' + ad, s);
        let t = iki ? terfi(a[0].t, a[1].t) : terfi(a[0].t, 'int'); if (!iki && ad !== 'Abs' && ad !== 'Sign' && t !== 'decimal') t = 'double';
        const f0 = cevir(a[0], t, s), f1 = a[1] && cevir(a[1], iki ? t : 'int', s);
        if (iki) { const k = ikili(ad === 'Max' ? '>=' : '<=', { t, f: () => x }, { t, f: () => y }, s); let x, y; return islev(t, () => { x = f0(); y = f1(); return k.f() ? x : y; }); }
        if (t === 'decimal') { const G = { Abs: d => D(mut(d.m), d.s), Round: (d, n) => yuvD(d, n || 0), Floor: d => { const q = d.m / ON(d.s); return D(d.m < 0n && d.m % ON(d.s) ? q - 1n : q, 0); }, Ceiling: d => { const q = d.m / ON(d.s); return D(d.m > 0n && d.m % ON(d.s) ? q + 1n : q, 0); }, Truncate: d => D(d.m / ON(d.s), 0) }[ad] || hata('Math.' + ad + ' decimal ile desteklenmiyor.', s); return islev(t, () => G(f0(), f1 && f1())); }
        if (ad === 'Sign') return islev('int', () => { const v = f0(); return v > 0 ? 1 : v < 0 ? -1 : 0; });
        const G = { Abs: v => v < 0 ? -v : v, Round: (v, n) => { if (!n) return cift(v); const u = Math.pow(10, n); return cift(v * u) / u; }, Floor: Math.floor, Ceiling: Math.ceil, Truncate: Math.trunc }[ad];
        return islev(t, () => G(f0(), f1 && f1()));
      }
      if (c === 'Array') {
        if (!a.length || !diziMi(a[0].t)) hata('Array.' + ad + ' ilk değer olarak dizi ister.', s); const f = a[0].f, t = ic(a[0].t);
        const kr = t === 'string' ? (x, y) => x === null ? -1 : y === null ? 1 : x.localeCompare(y, 'tr') : t === 'decimal' ? (x, y) => { const [m, n] = esitD(x, y); return m < n ? -1 : m > n ? 1 : 0; } : (x, y) => x < y ? -1 : x > y ? 1 : 0;
        if (ad === 'Sort') { adet(a, [1], 'Array.Sort', s); return islev('void', () => { f().sort(kr); }); }
        if (ad === 'Reverse') { adet(a, [1], 'Array.Reverse', s); return islev('void', () => { f().reverse(); }); }
        if (ad === 'Clear') { adet(a, [1, 3], 'Array.Clear', s); const b = a.slice(1).map(e => cevir(e, 'int', s)); return islev('void', () => { const d = f(), n = b.length ? b[0]() : 0, k = b.length ? b[1]() : d.length; if (n < 0 || k < 0 || n + k > d.length) throw calisma('Array.Clear dizinin dışına taşıyor: ' + n + '. indeksten başlayıp ' + k + ' eleman silinemez.', 'ArgumentException'); for (let i = n; i < n + k; i++) d[i] = ilk(t); }); }
        if (ad === 'IndexOf' || ad === 'LastIndexOf') { adet(a, [2], 'Array.' + ad, s); const b = cevir(a[1], t, s); return islev('int', () => t === 'decimal' ? (x => f().findIndex(y => !kr(x, y)))(b()) : ad === 'IndexOf' ? f().indexOf(b()) : f().lastIndexOf(b())); }
        hata('Array.' + ad + ' bulunamadı ya da desteklenmiyor.', s);
      }
      if (c === 'Thread') { if (ad !== 'Sleep') hata('Thread.' + ad + ' desteklenmiyor.', s); adet(a, [1], 'Thread.Sleep', s); const f = cevir(a[0], 'int', s); return islev('void', () => { R.bekleme += f(); }); }
      if (c === 'Environment' && ad === 'Exit') return islev('void', () => { throw new Cikis(); });
      if (c === 'string') {
        if (ad === 'IsNullOrEmpty') { const f = metin(a, 0, s); return islev('bool', () => !f()); }
        if (ad === 'IsNullOrWhiteSpace') { const f = metin(a, 0, s); return islev('bool', () => !(f() || '').trim()); }
        if (ad === 'Format') return islev('string', bilesik(a, s));
        if (ad === 'Join') { const f = a[0].f; if (a.length === 2 && diziMi(a[1].t)) { const g = a[1].f, t = ic(a[1].t); return islev('string', () => g().map(x => yazi(x, t)).join(f())); } return islev('string', () => a.slice(1).map(e => yazi(e.f(), e.t)).join(f())); }
        if (ad === 'Compare') { const f = metin(a, 0, s), g = metin(a, 1, s); return islev('int', () => f().localeCompare(g(), 'tr')); }
      }
      if (c === 'char' && a.length === 1 && ad !== 'Parse') {
        const f = cevir(a[0], 'char', s), G = { IsDigit: x => /\d/.test(x), IsLetter: x => /\p{L}/u.test(x), IsLetterOrDigit: x => /[\p{L}\d]/u.test(x), IsUpper: x => /\p{Lu}/u.test(x), IsLower: x => /\p{Ll}/u.test(x), IsWhiteSpace: x => /\s/.test(x), IsPunctuation: x => /\p{P}/u.test(x) }[ad];
        if (G) return islev('bool', () => G(f())); if (ad === 'ToUpper') return islev('char', () => f().toLocaleUpperCase('tr')); if (ad === 'ToLower') return islev('char', () => f().toLocaleLowerCase('tr'));
      }
      if (TURLER.includes(c) && c !== 'string') {
        if (ad === 'Parse') { adet(a, [1], c + '.Parse', s); const f = metin(a, 0, s); return islev(c, () => coz(f(), c)); }
        if (ad === 'TryParse') { adet(a, [2], c + '.TryParse', s); const f = metin(a, 0, s), o = a[1].out || hata('TryParse ikinci değerde out ister: int.TryParse(giris, out sayi)', s); if (o.t === 'var') o.t = c; if (!o.yok && o.t !== c) hata('out değişkeni ' + c + ' türünde olmalı.', s); return islev('bool', () => { let v = ilk(c), ok = true; try { v = coz(f(), c); } catch (e) { if (!(e instanceof Hata)) throw e; ok = false; } if (!o.yok) V[o.no] = v; return ok; }); }
      }
      hata(c + '.' + ad + ' bulunamadı ya da bu editörde desteklenmiyor.', s);
    }
    function uye(e, ad, s) {
      const t = e.t, f = () => { const v = e.f(); if (v === null) throw calisma('Değer null; üzerinde işlem yapılamaz.', 'NullReferenceException'); return v; };
      if (t === 'void') hata('Bu metot değer döndürmez.', s);
      if (t === 'tus') hata('ReadKey sonucunun özellikleri bu editörde yok. Console.ReadLine() kullan.', s);
      if (!bak('(')) {
        if (ad === 'Length' && (t === 'string' || diziMi(t))) return { t: 'int', f: () => f().length };
        if (t === 'Hata' && ad === 'Message') return { t: 'string', f: () => e.f().message };
        hata(ad === 'Count' && diziMi(t) ? 'Dizinin eleman sayısı Length ile bulunur.' : ad.toLowerCase() === 'length' ? 'Yazım: Length (büyük L ile) olmalı.' : ['ToUpper', 'ToLower', 'Trim', 'ToString'].includes(ad) ? ad + ' bir metottur: ' + ad + '() diye yaz.' : ADT(t) + ' türünde "' + ad + '" yok.', s);
      }
      const a = arglar(), is = (x, g) => ({ t: x, is: 1, f: g }), tam = i => cevir(a[i], 'int', s), met = i => a[i].t === 'char' ? a[i].f : metin(a, i, s);
      if (ad === 'ToString') { if (a.length) { const b = metin(a, 0, s); return is('string', () => bicimle(f(), t, b(), s)); } return is('string', () => yazi(f(), t)); }
      if (ad === 'Equals' && a.length === 1) return is('bool', ikili('==', { t, f }, a[0], s).f);
      if (ad === 'CompareTo' && a.length === 1) { const g = cevir(a[0], t, s); return is('int', () => { const x = f(), y = g(); return t === 'string' ? x.localeCompare(y, 'tr') : x < y ? -1 : x > y ? 1 : 0; }); }
      if (t === 'Random') {
        if (ad === 'NextDouble') return is('double', () => R.rast()); if (ad !== 'Next') hata('Random.' + ad + ' desteklenmiyor.', s); adet(a, [0, 1, 2], 'Next', s);
        const g = a.map((x, i) => tam(i)); return is('int', () => { const [x, y] = g.length > 1 ? [g[0](), g[1]()] : [0, g.length ? g[0]() : 2147483647]; if (x > y) throw calisma('Next(alt, üst): alt sınır üst sınırdan büyük olamaz.', 'ArgumentOutOfRangeException'); if (R.rastgele.length) { const v = R.rastgele.shift(); if (v >= x && v < y) return v; } return x + Math.floor(R.rast() * (y - x)); });
      }
      if (t === 'string') {
        const dis = (m, i, n) => { if (i < 0 || n < 0 || i + n > m.length) throw calisma('Metnin dışına çıkıldı: "' + m + '" ' + m.length + ' karakter.', 'ArgumentOutOfRangeException'); };
        switch (ad) {
          case 'ToUpper': return is('string', () => f().toLocaleUpperCase('tr')); case 'ToLower': return is('string', () => f().toLocaleLowerCase('tr'));
          case 'ToUpperInvariant': return is('string', () => f().toUpperCase()); case 'ToLowerInvariant': return is('string', () => f().toLowerCase());
          case 'Trim': return is('string', () => f().trim()); case 'TrimStart': return is('string', () => f().trimStart()); case 'TrimEnd': return is('string', () => f().trimEnd());
          case 'Contains': { const g = met(0); return is('bool', () => f().includes(g())); } case 'StartsWith': { const g = met(0); return is('bool', () => f().startsWith(g())); } case 'EndsWith': { const g = met(0); return is('bool', () => f().endsWith(g())); }
          case 'IndexOf': { const g = met(0); return is('int', () => f().indexOf(g())); } case 'LastIndexOf': { const g = met(0); return is('int', () => f().lastIndexOf(g())); }
          case 'Replace': { adet(a, [2], ad, s); if (a[0].t !== a[1].t) hata('Replace’in iki değeri aynı türden olmalı.', s); const g = met(0), h = met(1); return is('string', () => f().split(g()).join(h())); }
          case 'Substring': { adet(a, [1, 2], ad, s); const g = tam(0), h = a[1] && tam(1); return is('string', () => { const m = f(), i = g(), n = h ? h() : m.length - i; dis(m, i, n); return m.substr(i, n); }); }
          case 'Remove': { adet(a, [1, 2], ad, s); const g = tam(0), h = a[1] && tam(1); return is('string', () => { const m = f(), i = g(), n = h ? h() : m.length - i; dis(m, i, n); return m.slice(0, i) + m.slice(i + n); }); }
          case 'Insert': { adet(a, [2], ad, s); const g = tam(0), h = metin(a, 1, s); return is('string', () => { const m = f(), i = g(); dis(m, i, 0); return m.slice(0, i) + h() + m.slice(i); }); }
          case 'PadLeft': case 'PadRight': { adet(a, [1, 2], ad, s); const g = tam(0), h = a[1] && cevir(a[1], 'char', s); return is('string', () => f()[ad === 'PadLeft' ? 'padStart' : 'padEnd'](g(), h ? h() : ' ')); }
          case 'Split': { if (!a.length) return is('string[]', () => f().split(/\s/)); const g = met(0); return is('string[]', () => f().split(g())); }
          case 'ToCharArray': return is('char[]', () => f().split(''));
        }
      }
      if (diziMi(t) || t === 'string') {
        const x = t === 'string' ? 'char' : ic(t), l = t === 'string' ? () => f().split('') : f;
        if (ad === 'Contains') { const g = cevir(a[0], x, s); return is('bool', () => l().includes(g())); }
        if (ad === 'Count' && !a.length) return is('int', () => l().length);
        if (['Sum', 'Max', 'Min', 'Average'].includes(ad) && !a.length && sayisal(x) && x !== 'char') {
          const kr = ikili(ad === 'Sum' || ad === 'Average' ? '+' : ad === 'Max' ? '>' : '<', { t: x, f: () => m }, { t: x, f: () => n }, s); let m, n;
          const st = ad === 'Average' ? (x === 'decimal' ? 'decimal' : x === 'float' ? 'float' : 'double') : x;
          return is(st, () => { const d = l(); if (!d.length && ad !== 'Sum') throw calisma('Boş dizide ' + ad + ' hesaplanamaz.', 'InvalidOperationException'); m = d.length ? d[0] : ilk(x); for (let i = 1; i < d.length; i++) { n = d[i]; m = ad === 'Max' || ad === 'Min' ? (kr.f() ? m : n) : kr.f(); } return ad !== 'Average' ? m : x === 'decimal' ? bolD(m, D(BigInt(d.length), 0)) : x === 'long' ? Number(m) / d.length : m / d.length; });
        }
        if (['Sort', 'Reverse', 'Clear'].includes(ad)) hata('Yazım: Array.' + ad + '(dizi); olmalı.', s);
      }
      hata(ADT(t) + ' türünde "' + ad + '" metodu yok ya da bu editörde desteklenmiyor.', s);
    }

    /* deyimler: çalışınca 0 normal, 1 break, 2 continue, 3 return döner */
    const turBasi = () => tk[p].t === 'id' && (TURLER.includes(tk[p].v) || tk[p].v === 'var' || tk[p].v === 'Random' || tk[p].v === 'object' || (tk[p].v in ESAD)) && !ileri(1, '.') && !ileri(1, '(');
    function tur() {
      let t = tk[p++].v; t = ESAD[t] || t; if (t === 'object') hata('object bu editörde yok; türü açıkça yaz.'); al('?');
      if (al('[')) { if (al(',')) hata('Çok boyutlu dizi bu editörde yok.'); bekle(']', 'Dizi türünü kapatan'); if (t === 'var') hata('var ile [] birlikte yazılmaz.'); t += '[]'; if (bak('[')) hata('Dizi dizisi bu editörde yok.'); al('?'); }
      return t;
    }
    function bildirim(sabitMi, forMu) {
      const t0 = tur(), l = [];
      do {
        const k = tk[p], s = k.s; if (k.t !== 'id') hata(k.t === 'num' ? 'Değişken adı rakamla başlayamaz.' : 'Türden sonra değişken adı bekleniyordu, "' + goster(k) + '" geldi.', s); p++;
        if (forMu && l.length && tk[p].t === 'op' && /[<>]/.test(tk[p].v)) hata('for içindeki üç bölüm virgülle değil ; ile ayrılır: for (int i = 0; i < 10; i++)', s);
        if (tk[p].t === 'id' && !bak('in')) hata('Değişken adında boşluk olmaz: ' + k.v + ' ' + tk[p].v, s);
        if (bak('[')) hata('C#’ta köşeli parantez türün yanına yazılır: ' + t0 + '[] ' + k.v, s);
        if (bak('(')) hata('Kendi metodunu yazmak bu editörde yok; kodu Main içine düz yaz.', s);
        if (!al('=')) { if (t0 === 'var' || sabitMi) hata((sabitMi ? 'const' : 'var') + ' ile tanımlanan değişkene hemen değer verilir.', s); const d = tanimla(k.v, t0, s); l.push(() => { V[d.no] = undefined; }); continue; }
        let e, t = t0; if (diziMi(t) && (bak('{') || bak('['))) e = kume(ic(t), bak('{') ? '}' : ']'); else if (t === 'Random' && bak('new') && ileri(1, '(')) { p++; arglar(); e = { t: 'Random', f: () => ({}) }; }
        else {
          if (bul(k.v)) tanimla(k.v, t, s);
          e = ifade();
        }
        if (t === 'var') { if (e.t === 'null' || e.t === 'void') hata('var için değerin türü belli olmalı.', s); t = e.t; }
        const f = cevir(e, t, s), d = tanimla(k.v, t, s, sabitMi ? { salt: '"' + k.v + '" const olduğu için değeri değiştirilemez.' } : null);
        if (sabitMi) { if (e.sabit === undefined) hata('const değeri kod yazılırken belli olmalı.', s); d.sabit = f(); }
        ver(d); l.push(() => { V[d.no] = f(); });
      } while (al(','));
      return () => { for (const f of l) f(); };
    }
    function kosul(ne) {
      if (!bak('(')) hata(ne + ' koşulu parantez içinde yazılır: ' + ne + ' (koşul)'); p++; const s = tk[p].s, e = ifade();
      if (e.t !== 'bool') hata(e.is && tk.slice(0, p).reverse().find(x => x.t === 'op' && x.v !== ')').v === '=' ? 'Koşulda eşitlik == ile yazılır; tek = değer atar.' : 'Koşul true ya da false olmalı, burada ' + ADT(e.t) + ' var.', s);
      bekle(')', ne + ' koşulunu kapatan'); return e;
    }
    function govde(ne) { // tek deyim ya da blok
      if (bak(';')) hata(ne + ' satırının sonuna ; konmaz. Bu ; döngüyü ya da koşulu boş bırakır.', tk[p].s);
      if (turBasi() || bak('const')) hata(ne + ' altında tek başına değişken tanımlanmaz, { } içine al.');
      return kapsam(deyim);
    }
    function blok() { bekle('{'); const bas = tk[p - 1].s; return kapsam(() => { const l = []; while (!bak('}')) { if (tk[p].t === 'son') hata('{ ile açılan blok } ile kapatılmamış.', bas); l.push(deyim()); } p++; return dizi(l); }); }
    const dizi = l => () => { for (let i = 0; i < l.length; i++) { const r = l[i](); if (r) return r; } return 0; };
    function dongule(f) { const d = { b: [], tip: 'dongu' }; dongu.push(d); f(d); dongu.pop(); return d; }
    function deyim() {
      const k = tk[p], s = k.s, once = p, f = deyim0(); if (p === once) hata('"' + goster(k) + '" anlaşılamadı.', s);
      return () => { adim(); try { return f() || 0; } catch (e) { if (e instanceof Hata && !e.satir) e.satir = s; throw e; } };
    }
    function deyim0() {
      const s = tk[p].s;
      if (bak('{')) return blok(); if (al(';')) return () => 0;
      if (al('const')) { const f = bildirim(true); bekle(';'); return f; }
      if (turBasi()) { const f = bildirim(); bekle(';'); return () => { f(); }; }
      if (al('if')) {
        const c = kosul('if'), a0 = atan && new Set(atan), a = govde('if'), a1 = atan; atan = a0; let b = null;
        if (al('else')) { if (bak('(')) hata('else koşul almaz. Koşul gerekiyorsa else if (koşul) yaz.', s); b = govde('else'); }
        const a2 = atan; atan = c.sabit === true ? a1 : kes([a1, a2]); return () => c.f() ? a() : b ? b() : 0;
      }
      if (al('else')) hata('else tek başına olmaz; hemen önünde if bloğu bulunmalı (if satırının sonundaki ; ye de bak).', s);
      if (al('while')) {
        const c = kosul('while'), a0 = atan && new Set(atan); let g; const d = dongule(() => { g = govde('while'); }); atan = c.sabit === true ? kes(d.b) : a0;
        return () => { while (c.f()) { adim(); const r = g(); if (r === 1) break; if (r === 3) return 3; } };
      }
      if (al('do')) {
        let g; const d = dongule(() => { g = govde('do'); }); if (!al('while')) hata('do bloğunun sonuna while (koşul); yazılır.', tk[p - 1].s);
        if (!atan && d.c) atan = kes(d.c); const c = kosul('while'); bekle(';'); atan = c.sabit === true ? kes(d.b) : kes([atan].concat(d.b));
        return () => { do { adim(); const r = g(); if (r === 1) break; if (r === 3) return 3; } while (c.f()); };
      }
      if (al('for')) return kapsam(() => {
        bekle('(', 'for sonrası'); let b = () => {}, c = null; const art = [];
        if (!bak(';')) { if (turBasi()) b = bildirim(false, true); else { const l = []; do l.push(is(ifade(), s).f); while (al(',')); b = () => l.forEach(f => f()); } }
        if (bak(',')) hata('for içindeki üç bölüm virgülle değil ; ile ayrılır.', s); bekle(';', 'for içinde');
        if (!bak(';')) { c = ifade(); if (c.t !== 'bool') hata('for’un ikinci bölümü koşul olmalı (i < 10 gibi).', s); } bekle(';', 'for içinde koşuldan sonra');
        const a0 = atan && new Set(atan); if (!bak(')')) do art.push(is(ifade(), s).f); while (al(',')); bekle(')', 'for’u kapatan');
        let g; const d = dongule(() => { g = govde('for'); }); atan = !c || c.sabit === true ? kes(d.b) : a0;
        return () => { for (b(); !c || c.f(); art.forEach(f => f())) { adim(); const r = g(); if (r === 1) break; if (r === 3) return 3; } };
      });
      if (al('foreach')) return kapsam(() => {
        bekle('(', 'foreach sonrası'); if (!turBasi()) hata('foreach içinde önce tür yazılır: foreach (int x in dizi)', s); let t = tur(); const ad = tk[p++]; if (ad.t !== 'id') hata('foreach içinde değişken adı bekleniyordu.', s);
        if (!al('in')) hata('foreach içinde değişkenden sonra in gelir: foreach (int x in dizi)', s); const e = ifade(); bekle(')', 'foreach’i kapatan');
        const el = e.t === 'string' ? 'char' : diziMi(e.t) ? ic(e.t) : hata('foreach yalnız dizi ve metin üzerinde döner, ' + ADT(e.t) + ' üzerinde dönmez.', s); if (t === 'var') t = el;
        let ara; if (el === 'char' && t === 'string') hata('Metnin elemanı char’dır: foreach (char ' + ad.v + ' in ...)', s); const c = cevir({ t: el, f: () => ara }, t, s), dg = tanimla(ad.v, t, s, { salt: 'foreach değişkenine değer atanamaz. Diziyi değiştirmek için for kullan.' }), a0 = atan && new Set(atan); ver(dg);
        let g; dongule(() => { g = govde('foreach'); }); atan = a0;
        return () => { const d = e.f(); if (d === null) throw calisma('null üzerinde foreach dönmez.', 'NullReferenceException'); for (const x of (typeof d === 'string' ? d.split('') : d)) { adim(); ara = x; V[dg.no] = c(); const r = g(); if (r === 1) break; if (r === 3) return 3; } };
      });
      if (al('switch')) {
        bekle('(', 'switch sonrası'); const e = ifade(); bekle(')', 'switch’i kapatan'); bekle('{', 'switch bloğunu açan'); const sec = [], a0 = atan && new Set(atan), d = { b: [], tip: 'switch' }, gor = new Map(); let vars = -1; dongu.push(d);
        kapsam(() => {
          while (!al('}')) {
            if (tk[p].t === 'son') hata('switch bloğu } ile kapatılmamış.', s); const et = []; let bs = tk[p].s;
            while (bak('case') || bak('default')) {
              bs = tk[p].s; if (al('default')) { if (vars >= 0) hata('switch içinde yalnız bir default olur.', bs); vars = sec.length; }
              else { p++; const c = duzey(0); if (c.sabit === undefined) hata('case yanına yalnız sabit değer yazılır (case 1: gibi).', bs); const f = cevirCase(c, e, bs), v = f(), an = yazi(v, e.t); if (gor.has(an)) hata('case ' + an + ' iki kez yazılmış.', bs); gor.set(an, 1); et.push(v); }
              if (!al(':')) hata('case ve default satırı : ile biter.', bs);
            }
            if (!et.length && vars !== sec.length) hata('switch içinde her satır bir case ya da default altında olmalı.');
            atan = a0 && new Set(a0); const l = []; while (!bak('case') && !bak('default') && !bak('}')) { if (tk[p].t === 'son') hata('switch bloğu } ile kapatılmamış.', s); l.push(deyim()); }
            if (atan) hata('case bloğunun sonunda break; eksik.', tk[p - 1].s);
            sec.push({ et, g: dizi(l) });
          }
        });
        dongu.pop(); atan = kes(d.b.concat(vars < 0 ? [a0] : [])); const es = e.t === 'decimal' ? (x, y) => yazD(x) === yazD(y) : (x, y) => x === y;
        return () => { const v = e.f(); let i = sec.findIndex(x => x.et.some(y => es(y, v))); if (i < 0) i = vars; if (i < 0) return 0; const r = sec[i].g(); return r === 1 ? 0 : r; };
      }
      if (bak('case') || bak('default')) hata('case ve default yalnız switch bloğunun içinde kullanılır.', s);
      if (al('break')) { if (!dongu.length) hata('break yalnız döngü ya da switch içinde kullanılır.', s); bekle(';'); if (atan) dongu[dongu.length - 1].b.push(atan); atan = null; return () => 1; }
      if (al('continue')) { const d = [...dongu].reverse().find(x => x.tip === 'dongu'); if (!d) hata('continue yalnız döngü içinde kullanılır.', s); bekle(';'); if (atan) (d.c = d.c || []).push(atan); atan = null; return () => 2; }
      if (al('return')) { if (!bak(';')) hata('Main void’dir; return yanına değer yazılmaz: return;', s); bekle(';'); atan = null; return () => 3; }
      if (al('try')) {
        const a0 = atan && new Set(atan), g = blok(), l = [atan], y = []; let fin = null;
        while (al('catch')) { atan = a0 && new Set(a0); kapsam(() => { let d = null, tip = 'Exception'; if (al('(')) { tip = tk[p++].v; if (tk[p].t === 'id') d = tanimla(tk[p].v, 'Hata', s), p++; bekle(')'); if (d) ver(d); } y.push({ tip, d, g: blok() }); }); l.push(atan); }
        if (al('finally')) { atan = a0; fin = blok(); } if (!y.length && !fin) hata('try bloğunun ardından catch gelir.', s); atan = kes(l);
        return () => { let r = 0; try { r = g(); } catch (e) { const c = e instanceof Hata && e.ad !== 'Sonsuz döngü' && y.find(x => x.tip === 'Exception' || x.tip === e.ad); if (!c) throw e; if (c.d) V[c.d.no] = e; r = c.g(); } finally { if (fin) fin(); } return r; };
      }
      if (['static', 'void', 'public', 'private', 'class'].includes(tk[p].v) && tk[p].t === 'id') hata('Kendi metodunu ya da sınıfını yazmak bu editörde yok; kodu Main içine düz yaz.', s);
      if (tk[p].t === 'id' && !bul(tk[p].v) && tk[p + 1].t === 'id') {
        const y = TURLER.find(x => x.toLowerCase() === tk[p].v.toLowerCase() || (tk[p].v.toLowerCase() === 'integer' && x === 'int') || (tk[p].v.toLowerCase() === 'boolean' && x === 'bool')); if (y) hata('Tür adı küçük harfle ' + y + ' diye yazılır.', s);
        hata('"' + tk[p].v + '" diye bir tür ya da komut yok.', s);
      }
      const e = is(ifade(), s); bekle(';'); return () => { e.f(); };
    }
    function cevirCase(c, e, s) { if (!olur(c, e.t)) hata('case değeri switch’teki değişkenle aynı türden olmalı (' + e.t + ')' + (e.t === 'string' ? ': case "' + yazi(c.sabit, c.t) + '":' : e.t === 'char' && c.t === 'string' ? ": case '" + c.sabit + "':" : '.'), s); return cevir(c, e.t, s); }
    function is(e, s) { if (!e.is) hata('Bu satır bir iş yapmıyor. Sonucu bir değişkene ata ya da ekrana yazdır.', s); return e; }

    /* using, namespace, class Program, Main sarmalını geç */
    while (bak('using')) { while (!bak(';')) { if (tk[p].t === 'son') hata('using satırının sonunda ; eksik.', tk[p - 1].s); p++; } p++; }
    let sar = 0, g;
    if (tk[p].t === 'id' && ['namespace', 'class', 'internal', 'public', 'static', 'partial'].includes(tk[p].v)) {
      const m = tk.findIndex((x, i) => i >= p && x.v === 'Main' && x.t === 'id'); if (m < 0) hata('Main metodu bulunamadı. Kodu static void Main(string[] args) { } içine yaz ya da doğrudan komutlarla başla.');
      for (let i = p; i < m; i++) if (tk[i].v === '{' && tk[i].t === 'op') sar++; else if (tk[i].v === '}' && tk[i].t === 'op') hata('Kendi metodunu yazmak bu editörde yok; kodu Main içine düz yaz.', tk[i].s);
      p = m + 1; bekle('(', 'Main sonrası'); while (!al(')')) { if (tk[p].t === 'son') hata('Main parantezi kapanmamış.'); p++; }
      g = blok(); for (let i = 0; i < sar; i++) if (!al('}')) hata(tk[p].t === 'son' ? 'Kodun sonunda } eksik: ' + (sar - i) + ' tane daha gerekli.' : 'Kendi metodunu yazmak bu editörde yok; kodu Main içine düz yaz.', tk[p].t === 'son' ? tk[p - 1].s : tk[p].s);
    } else { const l = []; while (tk[p].t !== 'son') { if (bak('}')) hata('Fazladan } var.'); l.push(deyim()); } g = dizi(l); }
    if (tk[p].t !== 'son') hata(bak('}') ? 'Fazladan } var.' : 'Main bloğundan sonra kod olmaz.');
    return r => { R = r; V = []; g(); };
  }

  function calistir(kod, ayar) {
    ayar = ayar || {}; let x = (ayar.tohum || 1) >>> 0;
    const R = { parca: [], girdi: ayar.girdi || [], gi: 0, tampon: '', adim: 0, boy: 0, bekleme: 0, sinir: ayar.sinir || 2e6, rastgele: (ayar.rastgele || []).slice(),
      rast: () => { x = x + 0x6D2B79F5 | 0; let t = Math.imul(x ^ x >>> 15, 1 | x); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } };
    const son = (durum, hata) => ({ parca: R.parca, cikti: R.parca.filter(p => !p.g).map(p => p.s).join(''), durum, hata, kullanilan: R.gi, bekleme: R.bekleme });
    try { derle(kod)(R); return son('bitti'); } catch (e) {
      if (e instanceof Girdi) return son('girdi'); if (e instanceof Cikis) return son('bitti');
      if (e instanceof Hata) return son('hata', { satir: e.satir, mesaj: e.mesaj, tur: e.tur, ad: e.ad });
      if (e instanceof RangeError) return son('hata', { satir: 0, mesaj: 'Program çok derin ya da çok büyük.', tur: 'çalışma' }); throw e;
    }
  }

  /* ---------- Görev denetimi: çıktıda beklenen değerler var mı? ---------- */
  // Harf büyüklüğü, Türkçe karakter, boşluk ve kesme işareti farkı önemsenmez; ondalıklar yuvarlanmış olabilir.
  const katla = m => m.toLocaleLowerCase('tr').replace(/[’'`"“”]/g, '').replace(/[çğıöşüâî]/g, c => 'cgiosuai'['çğıöşüâî'.indexOf(c)]);
  const NUM = '(?<![\\w])-?(?:\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:,\\d+)?|\\d+(?:,\\d+)?', sayiya = m => +m.replace(/\./g, '').replace(',', '.');
  function ara(metin, bek, bas) { // beklenenin bittiği yer ya da -1
    const n = /^-?\d+(?:,\d+)?$/, yakin = (x, b) => Math.abs(x - sayiya(b)) <= (b.includes(',') ? .0051 : 1e-6);
    const sayiBul = (b, i, son) => { const rx = new RegExp(NUM, 'g'); rx.lastIndex = i; for (let m; (m = rx.exec(metin)) && m.index <= son;) if (yakin(sayiya(m[0]), b)) return rx.lastIndex; else if (son < 1e9) return -1; return -1; };
    if (n.test(bek)) return sayiBul(bek, bas, 1e9);
    const e = /^([^\d]+): ?(-?\d+(?:,\d+)?)$/.exec(bek);
    if (e) { const et = katla(e[1]); for (let i = metin.indexOf(et, bas); i >= 0; i = metin.indexOf(et, i + 1)) { const k = sayiBul(e[2], i + et.length, i + et.length + 25); if (k >= 0) return k; } return -1; }
    const rx = new RegExp(katla(bek).trim().split(/\s+/).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s*'), 'g'); rx.lastIndex = bas; return rx.exec(metin) ? rx.lastIndex : -1;
  }
  function uymaz(cikti, t) { // sorun varsa açıklaması
    const c = katla(cikti).replace(/[ \t]+/g, ' '), goster = x => x.replace(/\n/g, ' ⏎ ');
    for (const b of t.v || []) if (b.includes('\n') ? !c.replace(/ *\n */g, '\n').includes(b) : ara(c, b, 0) < 0) return 'Çıktıda bulunamadı: ' + goster(b);
    if (t.s) { let i = 0; for (const b of t.s) { i = ara(c, b, i); if (i < 0) { if (t.s.every(x => /^\d+$/.test(x)) && c.replace(/\s/g, '').includes(t.s.join(''))) break; return 'Sırayla beklenenler eksik ya da farklı sırada: ' + t.s.join(', '); } } }
    for (const b of t.y || []) if (ara(c, b, 0) >= 0) return 'Çıktıda olmaması gereken var: ' + goster(b);
    return '';
  }
  function sina(kod, testler) {
    return testler.map(t => {
      const r = calistir(kod, { girdi: t.g, rastgele: t.r });
      // Tek girişli sınıflandırma sorusunda istem metni de iki olası yanıtı içerebilir.
      const cikti = t.girisSonrasi ? r.parca.slice(r.parca.findIndex(p => p.g) + 1).map(p => p.s).join('') : r.cikti;
      const n = r.durum === 'bitti' ? uymaz(cikti, t) : r.durum === 'girdi' ? 'Program, verilen değerler bittikten sonra da giriş bekledi. Kaç değer okuduğunu ve döngünün ne zaman bittiğini kontrol et.' : (r.hata.satir ? 'Satır ' + r.hata.satir + ': ' : '') + r.hata.mesaj;
      return { ok: !n, neden: n, r };
    });
  }

  /* ---------- Renklendirme ---------- */
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const RX = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|((?:\$@|@\$|\$|@)?"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])'?)|(\b\d[\d_.]*[fFmMdDlL]?\b)|([A-Za-z_ğüşıöçĞÜŞİÖÇ][\wğüşıöçĞÜŞİÖÇ]*)/g;
  function renkli(kod) {
    let o = '', son = 0; kod.replace(RX, (m, c, s, n, w, i) => {
      o += esc(kod.slice(son, i)); son = i + m.length;
      const cl = c ? 'c' : s ? 's' : n ? 'n' : ANAHTAR.includes(w) ? 'k' : SINIFLAR.includes(w) || w === 'System' || w === 'Program' ? 't' : /^\s*\(/.test(kod.slice(son, son + 4)) ? 'f' : '';
      o += cl ? '<span class="' + cl + '">' + esc(m) + '</span>' : esc(m); return m;
    }); return o + esc(kod.slice(son));
  }
  kok.CS = { calistir, sina, uymaz, renkli };
  if (typeof module !== 'undefined') module.exports = kok.CS;
})(typeof window !== 'undefined' ? window : globalThis);
