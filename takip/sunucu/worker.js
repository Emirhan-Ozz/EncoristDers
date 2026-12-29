/* EncoristDers takip sunucusu (Cloudflare Worker + D1).
   POST /olay   siteden gelen kayıtlar (herkese açık, yalnız yazar)
   POST /eski   takipten önceki sonuçlar, tarayıcı başına bir kez
   POST /giris  { ad, sifre } → 12 saatlik imzalı anahtar
   POST /bildirim   "Bu yanlış" ve "Dersim yok" formları (herkese açık, yalnız yazar)
   GET  /ozet, /kisi, /akis, /eski, /bildirim · POST /sil, /bakildi   yalnız anahtarla */
const TURLER = new Set(['giris', 'sayfa', 'sure', 'test', 'cevap', 'sonuc', 'nerdhouse', 'dugme', 'baglanti']);
const KIMLIK = /^[a-z0-9-]{8,40}$/, SAAT = 36e5, GUN = 864e5;
const enc = new TextEncoder();

const kes = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n);
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function imza(env, s) {
  const k = await crypto.subtle.importKey('raw', enc.encode(env.IMZA), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64(await crypto.subtle.sign('HMAC', k, enc.encode(s)));
}
/* iki değeri imzalayıp karşılaştırır: süre, kaç harfin tuttuğunu ele vermez */
async function esit(env, a, b) {
  const [x, y] = await Promise.all([imza(env, 'k:' + a), imza(env, 'k:' + b)]);
  let f = 0; for (let i = 0; i < x.length; i++) f |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return f === 0;
}
async function yetkili(req, env) {
  const [son, im] = (req.headers.get('authorization') || '').replace(/^Bearer /, '').split('.');
  return !!im && +son > Date.now() && await esit(env, im, await imza(env, 'panel:' + son));
}

function cihaz(ua) {
  const c = /iPad|Tablet/.test(ua) ? 'Tablet' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? (/Mobile/.test(ua) ? 'Android telefon' : 'Android tablet')
    : /Windows/.test(ua) ? 'Windows' : /Macintosh/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'Diğer';
  const t = /Edg/.test(ua) ? 'Edge' : /OPR/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung' : /Instagram/.test(ua) ? 'Instagram' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
    : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Diğer';
  return [c, t];
}

function kisiYaz(g, req, env, simdi) {
  const [c, t] = cihaz(req.headers.get('user-agent') || ''), cf = req.cf || {};
  return env.DB.prepare(`INSERT INTO ziyaretci (id,ad,ilk,son,cihaz,tarayici,sehir,ulke) VALUES (?1,?2,?3,?3,?4,?5,?6,?7)
    ON CONFLICT(id) DO UPDATE SET ad=?2, son=?3, cihaz=?4, tarayici=?5, sehir=?6, ulke=?7`).bind(g.z, kes(g.ad, 40), simdi, c, t, kes(cf.city, 60), kes(cf.country, 4));
}
/* gelen kayıt yeniden kurulur: beklenen biçimin dışında bir şey yazılmaz */
function eskiSuz(o) {
  const v = o.v || {};
  if (o.tur === 'yanlis') { const y = (Array.isArray(v.y) ? v.y : []).slice(0, 80).map(x => ({ s: kes(x && x.s, 160), t: +(x && x.t) || 0 })).filter(x => x.s); return [y.length, 0, { y }]; }
  const p = {}; let n = 0, top = 0;
  for (const [k, x] of Object.entries(v.p || {}).slice(0, 150)) { if (x !== 'open' && !(Number.isFinite(x) && x >= 0 && x <= 100)) continue; p[kes(k, 80)] = x; n++; top += +x || 0; }
  return [n, Math.round(top), { p }];
}
async function eskiYaz(req, env) {
  const ham = await req.text(); if (ham.length > 60000) return [413, { hata: 'buyuk' }];
  let g; try { g = JSON.parse(ham); } catch { return [400, { hata: 'json' }]; }
  if (!g || !KIMLIK.test(g.z) || !Array.isArray(g.eski)) return [400, { hata: 'bicim' }];
  const simdi = Date.now(), is = [kisiYaz(g, req, env, simdi)];
  for (const o of g.eski.slice(0, 40)) {
    if (!o || !KIMLIK.test(o.id) || !['puan', 'gorev', 'yanlis', 'cevap'].includes(o.tur)) continue;
    const [n, top, v] = eskiSuz(o); if (!n) continue;
    is.push(env.DB.prepare('INSERT OR IGNORE INTO eski (id,z,ders,tur,n,toplam,veri,zaman) VALUES (?,?,?,?,?,?,?,?)').bind(o.id, g.z, kes(o.ders, 20), o.tur, n, top, JSON.stringify(v), simdi));
  }
  await env.DB.batch(is);
  return [200, { ok: 1 }];
}

async function bildirimYaz(req, env) {
  const ham = await req.text();
  if (ham.length > 12000) return [413, { hata: 'buyuk' }];
  const hata = [400, { hata: 'bicim' }];
  let g;
  try { g = JSON.parse(ham); } catch { return hata; }
  if (!g || typeof g.id !== 'string' || !KIMLIK.test(g.id) || !['soru', 'ders'].includes(g.tur)) return hata;
  const soru = g.tur === 'soru', v = {};
  const alanlar = soru
    ? { test: 120, soru: 160, sik: 160, neden: 20, yol: 180, metin: 3500, resim: 80 }
    : { bolum: 120, tarih: 10 };
  for (const [k, n] of Object.entries({ ...alanlar, not: 300, ad: 40, z: 40, ders: 100 })) {
    if (g[k] === undefined) continue;
    if (typeof g[k] !== 'string' || g[k].length > n) return hata;
    v[k] = k === 'metin' ? g[k] : kes(g[k], n);
  }
  if (!v.ders || (v.z && !KIMLIK.test(v.z))) return hata;
  if (!v.z) delete v.ad;
  if (soru) {
    if (!/^[a-z]{2,8}\d{3}$/.test(v.ders) || !v.test || !v.soru ||
        !Number.isInteger(g.no) || g.no < 1 || g.no > 10000 ||
        !['Cevap yanlış', 'Soru belirsiz', 'Yazım hatası'].includes(v.neden) ||
        typeof g.anahtar !== 'string' || !/^[a-f0-9]{16}$/.test(g.anahtar) ||
        (v.yol && !/^#[a-z0-9_/-]+$/i.test(v.yol)) ||
        (v.resim && !/^assets\/isaret\/[a-z0-9_-]+\.webp$/i.test(v.resim))) return hata;
    v.no = g.no;
  } else if (v.tarih && (!/^\d{4}-\d{2}-\d{2}$/.test(v.tarih) || !Number.isFinite(Date.parse(v.tarih)) ||
      new Date(v.tarih).toISOString().slice(0, 10) !== v.tarih)) return hata;
  await env.DB.prepare('INSERT OR IGNORE INTO bildirim (id,zaman,tur,ders,anahtar,veri) VALUES (?,?,?,?,?,?)')
    .bind(g.id, Date.now(), g.tur, v.ders, soru ? g.anahtar : g.id, JSON.stringify(v)).run();
  return [200, { ok: 1 }];
}

async function bildirimler(u, env) {
  const p = u.searchParams, id = p.get('id');
  if (id) {
    const r = await env.DB.prepare("SELECT veri FROM bildirim WHERE id=? AND tur='soru'").bind(id).first();
    if (!r) return [404, { hata: 'yok' }];
    const { soru, metin, resim, test, no } = JSON.parse(r.veri);
    return [200, { soru, metin, resim, test, no }];
  }
  const r = await env.DB.prepare("SELECT id,zaman,ders,anahtar,bakildi,json_remove(veri,'$.metin','$.resim') veri FROM bildirim WHERE tur=? AND zaman>=? ORDER BY bakildi, zaman DESC LIMIT 2000")
    .bind(p.get('tur') === 'ders' ? 'ders' : 'soru', aralik(u)).all();
  return [200, { liste: r.results.map(satir) }];
}

async function bakildi(req, env) {
  const g = await req.json().catch(() => null);
  if (!g || ![0, 1].includes(g.deger) || !Array.isArray(g.idler) || !g.idler.length || g.idler.length > 5000 ||
      g.idler.some(id => typeof id !== 'string' || !KIMLIK.test(id))) return [400, { hata: 'bicim' }];
  // Yalnız panelde görünen kayıtlar, sonradan gelenler yeni kalır.
  await env.DB.prepare('UPDATE bildirim SET bakildi=? WHERE id IN (SELECT value FROM json_each(?))')
    .bind(g.deger, JSON.stringify(g.idler)).run();
  return [200, { ok: 1 }];
}

async function olayYaz(req, env) {
  const ham = await req.text(); if (ham.length > 60000) return [413, { hata: 'buyuk' }];
  let g; try { g = JSON.parse(ham); } catch { return [400, { hata: 'json' }]; }
  if (!g || !KIMLIK.test(g.z) || !Array.isArray(g.olaylar)) return [400, { hata: 'bicim' }];
  const simdi = Date.now(), fark = simdi - (+g.simdi || simdi);
  const ekle = env.DB.prepare('INSERT OR IGNORE INTO olay (id,z,oturum,zaman,tur,ders,sayfa,veri) VALUES (?,?,?,?,?,?,?,?)');
  const is = [kisiYaz(g, req, env, simdi)];
  for (const o of g.olaylar.slice(0, 150)) {
    if (!o || !KIMLIK.test(o.id) || !KIMLIK.test(o.o) || !TURLER.has(o.tur)) continue;
    /* telefonun saati yanlış olabilir: sunucu saatine çevrilir; bağlantısızken biriken kayıt en çok 7 gün geriye gider */
    const zaman = Math.round(Math.min(simdi, Math.max(simdi - 7 * GUN, (+o.t || simdi) + fark)));
    let v = JSON.stringify(o.v && typeof o.v === 'object' ? o.v : {}); if (v.length > 1200) v = '{}';
    is.push(ekle.bind(o.id, g.z, o.o, zaman, o.tur, kes(o.ders, 20) || 'ana', kes(o.sayfa, 120), v));
  }
  await env.DB.batch(is);
  return [200, { ok: 1 }];
}

const J = (a) => `json_extract(veri,'$.${a}')`;
const satir = r => ({ ...r, veri: JSON.parse(r.veri) });
const aralik = u => { const g = Math.min(3650, Math.max(1, +u.searchParams.get('gun') || 7)); return Date.now() - g * GUN; };
/* Türkiye saatiyle gün ve saat (yıl boyu UTC+3) */
const TR = "(zaman/1000+10800)";

async function ozet(u, env) {
  const b = aralik(u), q = (s, ...a) => env.DB.prepare(s).bind(...a);
  const r = await env.DB.batch([
    q(`SELECT COUNT(DISTINCT z) kisi, COUNT(DISTINCT oturum) oturum, SUM(CASE WHEN tur='sure' THEN ${J('sn')} END) sn, SUM(tur='cevap') cevap,
       SUM(tur='cevap' AND ${J('d')}=1) dogru, SUM(tur='sonuc') sonuc, SUM(tur='nerdhouse') nh FROM olay WHERE zaman>=?`, b),
    q(`SELECT ders, COUNT(DISTINCT z) kisi, SUM(tur='giris') giris, SUM(CASE WHEN tur='sure' THEN ${J('sn')} END) sn, SUM(tur='cevap') cevap,
       SUM(tur='cevap' AND ${J('d')}=1) dogru, SUM(tur='sonuc') sonuc, AVG(CASE WHEN tur='sonuc' THEN ${J('puan')} END) puan,
       SUM(tur='nerdhouse') nh, COUNT(DISTINCT CASE WHEN tur='nerdhouse' THEN z END) nhk, MAX(zaman) son FROM olay WHERE zaman>=? GROUP BY ders ORDER BY sn DESC`, b),
    q(`SELECT k.id, k.ad, k.cihaz, k.tarayici, k.sehir, k.ulke, k.ilk, k.son, SUM(CASE WHEN tur='sure' THEN ${J('sn')} END) sn, SUM(tur='cevap') cevap,
       SUM(tur='cevap' AND ${J('d')}=1) dogru, SUM(tur='sonuc') sonuc, SUM(tur='nerdhouse') nh, GROUP_CONCAT(DISTINCT NULLIF(ders,'ana')) dersler
       FROM olay JOIN ziyaretci k ON k.id=olay.z WHERE zaman>=? GROUP BY k.id ORDER BY k.son DESC LIMIT 500`, b),
    q(`SELECT date(${TR},'unixepoch') g, COUNT(DISTINCT z) kisi, SUM(CASE WHEN tur='sure' THEN ${J('sn')} ELSE 0 END) sn FROM olay WHERE zaman>=? GROUP BY g ORDER BY g`, b),
    q(`SELECT CAST(strftime('%w',${TR},'unixepoch') AS INT) g, CAST(strftime('%H',${TR},'unixepoch') AS INT) s, SUM(${J('sn')}) sn FROM olay WHERE zaman>=? AND tur='sure' GROUP BY g, s`, b),
    q(`SELECT ders, ${J('test')} test, ${J('soru')} soru, COUNT(*) n, SUM(${J('d')}=0) yanlis, COUNT(DISTINCT z) kisi FROM olay
       WHERE zaman>=? AND tur='cevap' GROUP BY ders, soru HAVING yanlis>0 ORDER BY yanlis DESC, n LIMIT 40`, b),
    q(`SELECT n.zaman, n.ders, n.sayfa, n.z, k.ad, k.cihaz, ${J('nereden')} nereden FROM olay n JOIN ziyaretci k ON k.id=n.z WHERE n.zaman>=? AND n.tur='nerdhouse' ORDER BY n.zaman DESC LIMIT 200`, b),
    q(`SELECT ders, sayfa, COUNT(*) n, COUNT(DISTINCT z) kisi FROM olay WHERE zaman>=? AND tur='sayfa' GROUP BY ders, sayfa ORDER BY n DESC LIMIT 60`, b),
    q(`SELECT k.id, k.ad, k.cihaz, o.ders, o.sayfa, MAX(o.zaman) zaman FROM olay o JOIN ziyaretci k ON k.id=o.z WHERE o.zaman>=? GROUP BY o.z ORDER BY zaman DESC`, Date.now() - 150000)
  ]);
  const [t, dersler, kisiler, gunler, saatler, yanlislar, nerdhouse, sayfalar, simdi] = r.map(x => x.results);
  return [200, { toplam: t[0], dersler, kisiler, gunler, saatler, yanlislar, nerdhouse, sayfalar, simdi }];
}
async function kisi(u, env) {
  const id = u.searchParams.get('id') || '', q = s => env.DB.prepare(s).bind(id);
  const [k, d, s, o, e] = (await env.DB.batch([
    q('SELECT * FROM ziyaretci WHERE id=?'),
    q(`SELECT ders, SUM(CASE WHEN tur='sure' THEN ${J('sn')} END) sn, SUM(tur='cevap') cevap, SUM(tur='cevap' AND ${J('d')}=1) dogru, SUM(tur='nerdhouse') nh, MIN(zaman) ilk, MAX(zaman) son FROM olay WHERE z=? GROUP BY ders ORDER BY sn DESC`),
    q("SELECT zaman, ders, sayfa, veri FROM olay WHERE z=? AND tur='sonuc' ORDER BY zaman DESC LIMIT 200"),
    q("SELECT id, oturum, zaman, tur, ders, sayfa, veri FROM olay WHERE z=? ORDER BY zaman DESC LIMIT 1500"),
    q('SELECT ders, tur, veri FROM eski WHERE z=?')
  ])).map(x => x.results);
  return k[0] ? [200, { kisi: k[0], dersler: d, sonuclar: s.map(satir), olaylar: o.map(satir), eski: e.map(satir) }] : [404, { hata: 'yok' }];
}
async function eski(env) {
  const T = "SUM(CASE WHEN tur='puan' THEN n END) test, SUM(CASE WHEN tur='puan' THEN toplam END) puan, SUM(CASE WHEN tur='gorev' THEN n END) gorev, SUM(CASE WHEN tur='yanlis' THEN n END) yanlis, SUM(CASE WHEN tur='cevap' THEN n END) cevap";
  const [d, k, y] = (await env.DB.batch([
    env.DB.prepare(`SELECT ders, COUNT(DISTINCT z) kisi, ${T} FROM eski GROUP BY ders ORDER BY kisi DESC, test DESC`),
    env.DB.prepare(`SELECT k.id, k.ad, k.cihaz, GROUP_CONCAT(DISTINCT ders) dersler, ${T} FROM eski JOIN ziyaretci k ON k.id=eski.z GROUP BY k.id ORDER BY test DESC LIMIT 500`),
    env.DB.prepare(`SELECT ders, json_extract(j.value,'$.s') soru, COUNT(DISTINCT z) kisi, MAX(json_extract(j.value,'$.t')) son FROM eski, json_each(eski.veri,'$.y') j WHERE tur='yanlis' GROUP BY ders, soru ORDER BY kisi DESC, son DESC LIMIT 60`)
  ])).map(x => x.results);
  return [200, { dersler: d, kisiler: k, yanlislar: y }];
}
async function akis(u, env) {
  const p = u.searchParams, k = ['o.zaman>=?'], a = [aralik(u)];
  if (p.get('tur')) { k.push('o.tur=?'); a.push(p.get('tur')); } else k.push("o.tur<>'sure'");
  if (p.get('ders')) { k.push('o.ders=?'); a.push(p.get('ders')); }
  if (p.get('once')) { k.push('o.zaman<?'); a.push(+p.get('once')); }
  a.push(Math.min(2000, +p.get('adet') || 100));
  const r = await env.DB.prepare(`SELECT o.id, o.z, k.ad, k.cihaz, o.oturum, o.zaman, o.tur, o.ders, o.sayfa, o.veri FROM olay o JOIN ziyaretci k ON k.id=o.z WHERE ${k.join(' AND ')} ORDER BY o.zaman DESC LIMIT ?`).bind(...a).all();
  return [200, { olaylar: r.results.map(satir) }];
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), kaynak = req.headers.get('origin') || '', izinli = env.IZINLI.split(',').includes(kaynak);
    const bas = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', vary: 'origin', 'x-content-type-options': 'nosniff' };
    if (izinli) Object.assign(bas, { 'access-control-allow-origin': kaynak, 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST', 'access-control-max-age': '86400' });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: bas });
    const ip = req.headers.get('cf-connecting-ip') || 'yerel', yol = req.method + ' ' + u.pathname;
    let c;
    try {
      if (!izinli) c = [403, { hata: 'kaynak' }];
      else if (yol === 'POST /bildirim') c = (await env.BILDIRIM.limit({ key: ip })).success ? await bildirimYaz(req, env) : [429, { hata: 'sinir' }];
      else if (yol === 'POST /olay' || yol === 'POST /eski') {
        /* okulda bütün sınıf aynı IP'den çıkar: sınır IP + ziyaretçi başına */
        const kopya = req.clone(), z = ((await kopya.text()).match(/"z":"([a-z0-9-]{8,40})"/) || [])[1] || '';
        c = (await env.OLAY.limit({ key: ip + z })).success ? await (u.pathname === '/eski' ? eskiYaz : olayYaz)(req, env) : [429, { hata: 'sinir' }];
      } else if (yol === 'POST /giris') {
        if (!(await env.GIRIS.limit({ key: ip })).success) c = [429, { hata: 'sinir' }];
        else {
          const g = await req.json().catch(() => ({})), a = await esit(env, kes(g.ad, 80), env.PANEL_AD), s = await esit(env, String(g.sifre || '').slice(0, 200), env.PANEL_SIFRE), son = Date.now() + 12 * SAAT;
          c = a && s ? [200, { anahtar: son + '.' + await imza(env, 'panel:' + son) }] : [401, { hata: 'yanlis' }];
        }
      } else if (!(await yetkili(req, env))) c = [401, { hata: 'giris' }];
      else if (yol === 'GET /ozet') c = await ozet(u, env);
      else if (yol === 'GET /bildirim') c = await bildirimler(u, env);
      else if (yol === 'POST /bakildi') c = await bakildi(req, env);
      else if (yol === 'GET /kisi') c = await kisi(u, env);
      else if (yol === 'GET /eski') c = await eski(env);
      else if (yol === 'GET /akis') c = await akis(u, env);
      else if (yol === 'POST /sil') {
        const g = await req.json().catch(() => ({}));
        if (!KIMLIK.test(g.id)) c = [400, { hata: 'bicim' }];
        else { await env.DB.batch([env.DB.prepare('DELETE FROM olay WHERE z=?').bind(g.id), env.DB.prepare('DELETE FROM eski WHERE z=?').bind(g.id), env.DB.prepare("DELETE FROM bildirim WHERE json_extract(veri,'$.z')=?").bind(g.id), env.DB.prepare('DELETE FROM ziyaretci WHERE id=?').bind(g.id)]); c = [200, { ok: 1 }]; }
      } else c = [404, { hata: 'yok' }];
    } catch (e) { console.error(yol, e && e.message); c = [500, { hata: 'sunucu' }]; }
    return new Response(JSON.stringify(c[1]), { status: c[0], headers: bas });
  }
};
