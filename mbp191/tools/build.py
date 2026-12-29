"""python mbp191/tools/build.py  →  mbp191/content.js, mbp191/gorevler.js
Yazıları ve bağları denetler. Kodların kendisini (çözüm tam puan alıyor mu) node mbp191/tools/denetle.mjs dener;
o betik örneklerin yüksekliğini tools/yukseklik.json'a yazar, buradan sayfaya geçer (yazı kaymasın diye)."""
import hashlib, json, re, sys
sys.dont_write_bytecode = True
from pathlib import Path
BU = Path(__file__).resolve().parent; MBP = BU.parent
sys.path[:0] = [str(BU), str(BU.parents[1] / 'tools')]
import ders_build as Y
from content import T, TRAPS
from gorevler import G_, GRUPLAR

ids = [t['id'] for t in T]; hata = []
yf = BU / 'yukseklik.json'; YUK = json.loads(yf.read_text(encoding='utf-8')) if yf.exists() else {}
n = 0
for t in T:
    for b in t['blocks']:
        if b['t'] != 'kod': continue
        n += 1; b['no'] = hashlib.md5((b['html'] + b['css']).encode()).hexdigest()[:8]
        if not b.get('kalip'):
            if b['no'] in YUK: b['yuk'] = max(b.get('yuk', 0), YUK[b['no']])
            else: print('uyarı: yükseklik yok, node mbp191/tools/denetle.mjs çalıştır:', t['id'], b['cap'])
        for a in ('html', 'css', 'cap'):
            if not b[a]: del b[a]
for x in TRAPS:
    if x['topic'] not in ids: hata.append(f"tuzak konusu yok: {x['topic']}")
kural = set(re.findall(r'^    (\w+): function \(p, c\)', (MBP / 'denetle.js').read_text(encoding='utf-8'), re.M))
gor = set()
for g in G_:
    if g['id'] in gor: hata.append('aynı kimlik ' + g['id'])
    gor.add(g['id'])
    if g['konu'] not in ids: hata.append(f"{g['id']}: konu yok {g['konu']}")
    if g['grup'] not in [x[0] for x in GRUPLAR]: hata.append(f"{g['id']}: grup yok")
    for k in g['kural']:
        if k[1] not in kural: hata.append(f"{g['id']}: kural yok {k[1]}")
    for r in g.get('resim', []):
        if not (MBP / 'resim' / g['tema'] / r).exists(): hata.append(f"{g['id']}: resim yok {r}")
    if g['cozum']['h'] == g['html'] and g['cozum']['c'] == g['css']: hata.append(f"{g['id']}: başlangıç çözümle aynı")
if hata: sys.exit('\n'.join(hata))
G_.sort(key=lambda g: [x[0] for x in GRUPLAR].index(g['grup']))
COURSE = {
    'id': 'mbp191', 'storeKey': 'mbp191-best', 'themeKey': 'mbp191-theme', 'reviewTitle': 'Web Tasarımının Temelleri · Konu Özeti',
    'reviewLead': 'HTML 1–4, CSS 1–3 sunumları ve Flex notu. Örneklerin altında tarayıcıdaki sonucu görünür; **Değiştir ve dene** ile kodu sayfada düzenleyebilirsin.',
    'formatTitle': 'Final biçimi', 'formatNote': '**12 Ocak Salı, 18:15–19:45.** Hoca ölçülü şablonu kâğıtta verecek, sen VS Code’da basit bir web sitesi yazacaksın. Puan navbar, menü, footer ve telefon uyumundan gelecek. Yol haritası 12. konuda.',
    'ilkTest': {'href': '#test/deneme1', 'text': 'Hocanın örnek şablonunu yaz →'}, 'trapsLead': 'Sayfayı bozan ve en çok vakit kaybettiren hatalar.',
}
FORMAT = [dict(range='HTML', what='Navbar, menü, banner, kartlar, footer', big='1', small='sayfa'), dict(range='CSS', what='Şablondaki ölçüler: yükseklik, genişlik, boşluk', big='px', small='birebir'), dict(range='Telefon', what='@media ile kartlar alt alta', big='768', small='px altı')]
Y.yaz(MBP / 'content.js', COURSE=COURSE, EXAM_FORMAT=FORMAT, TRAPS=TRAPS, TOPIC_RULES={}, TOPICS=T, TOPIC_QUESTIONS={})
Y.yaz(MBP / 'gorevler.js', GOREVLER=G_, GRUPLAR=[list(x) for x in GRUPLAR])
print(f'{len(T)} konu, {n} örnek, {len(G_)} parça çalışması, {len(TRAPS)} tuzak, hata 0')
