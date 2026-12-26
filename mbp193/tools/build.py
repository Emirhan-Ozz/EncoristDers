"""python mbp193/tools/build.py  →  mbp193/content.js, mbp193/gorevler.js
Anlatımdaki ve çözümlerdeki bütün kodlar gerçek .NET'te ve cs.js'te çalıştırılır; fark varsa dosya yazılmaz."""
import json, subprocess, sys
sys.dont_write_bytecode = True
from pathlib import Path
BU = Path(__file__).resolve().parent; MBP = BU.parent
sys.path[:0] = [str(BU), str(BU.parents[1] / 'tools')]
import ders_build as Y
from net import net, js
from content import T, TRAPS
from gorevler import G_, GOREV, SINAV, SLAYT_SINAV

ids = [t['id'] for t in T]; hata = []
# --- 1. çalıştır ve karşılaştır
isler = [(f"{t['id']}: {b['cap'] or b['kod'][:30]}", b, dict(kod=b['kod'], girdi=b['girdi'], rastgele=b['rastgele'])) for t in T for b in t['blocks'] if b['t'] == 'kod' and not b.get('kalip')]
for g in G_:
    for k in g['konu']:
        if k not in ids: hata.append(f"{g['id']} bilinmeyen konu {k}")
    for i, d in enumerate(g['testler']): isler.append((f"{g['id']} test {i + 1}", (g, i), dict(kod=g['cozum'], girdi=d['g'], rastgele=d.get('r', []))))
prog = [x[2] for x in isler]; N, J = net(prog), js(prog)
for (ad, hedef, p), n, j in zip(isler, N, J):
    if n[1] or j['durum'] != 'bitti' or n[0] != j['cikti'] or j['kullanilan'] != len(p['girdi']): hata.append(f"{ad}: .NET {n} | cs.js {j['durum']} {j.get('hata')} {j['cikti']!r} girdi {j['kullanilan']}/{len(p['girdi'])}")
    par = [[x['g'], x['s']] for x in j['parca']]
    if isinstance(hedef, dict): hedef['son'] = par
    elif hedef[1] == 0: hedef[0]['ornek'] = par
# --- 2. testler: çözüm geçer, boş program geçmez, bir testin çıktısı öbürünü geçemez
K = "const J=JSON.stringify,CS=require(process.argv[1]);let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const o=[];for(const g of JSON.parse(s)){const r=CS.sina(g.cozum,g.testler);r.forEach((x,i)=>{if(!x.ok)o.push(g.id+' test '+(i+1)+': '+x.neden);if(!CS.uymaz('',g.testler[i]))o.push(g.id+' test '+(i+1)+' boş çıktıyla geçiyor');g.testler.forEach((t,k)=>{if(k!==i&&J([t.v,t.y,t.s])!==J([g.testler[i].v,g.testler[i].y,g.testler[i].s])&&!CS.uymaz(r[k].r.cikti,g.testler[i]))o.push('uyarı '+g.id+': '+(k+1)+'. testin çıktısı '+(i+1)+'. testi geçiyor')})})}process.stdout.write(JSON.stringify(o))})"
r = subprocess.run(['node', '-e', K, str(MBP / 'cs.js')], input=json.dumps(G_), capture_output=True, text=True, encoding='utf-8')
if r.returncode: sys.exit(r.stderr[:3000])
for x in json.loads(r.stdout): (print if x.startswith('uyarı') else hata.append)(x)
# --- 3. sınavlar
SINAVLAR = []
for i, (ad, l) in enumerate(SINAV + SLAYT_SINAV):
    l = l.split(); s = i >= len(SINAV)
    if [GOREV[x]['puan'] for x in l] != [20, 40, 40]: hata.append(f'{ad}: puanlar 20-40-40 değil')
    if any(('slayt' in GOREV[x]) != s for x in l): hata.append(f'{ad}: görev türü karışık')
    SINAVLAR.append(dict(id=f'slayt{i - len(SINAV) + 1}' if s else f'deneme{i + 1}', ad=ad, slayt=int(s), l=l))
tum = [x for s in SINAVLAR for x in s['l']]
if len(tum) != len(set(tum)): hata.append('sınavlarda ortak görev var')
if hata: sys.exit('\n'.join(hata))
for t in T:
    for b in t['blocks']:
        if b['t'] == 'kod':
            for k in ('girdi', 'rastgele', 'cap'):
                if not b.get(k): b.pop(k, None)
COURSE = {
    'id': 'mbp193', 'storeKey': 'mbp193-best', 'themeKey': 'mbp193-theme', 'reviewTitle': 'Programlama Temelleri · Konu Özeti',
    'reviewLead': 'Dört sunumun tamamı, C# ile. Koyu kutulardaki kodların hepsi çalışır: **Çalıştır ve değiştir** düğmesiyle kodu sayfada düzenleyip sonucunu görebilirsin.',
    'formatTitle': 'Final biçimi', 'formatNote': 'Sınav uygulamalı: 2 ya da 3 küçük program yazdırılacak. Denemeler 20 + 40 + 40 puanla kuruldu. Puanlama hocaya aittir; bu sitede yalnız çalışan sonuç puanlanır.',
    'ilkTest': {'href': '#test/deneme1', 'text': 'Deneme 1’i başlat →'}, 'trapsLead': 'Kodu çalışmaz yapan ya da yanlış sonuç verdiren hatalar.',
}
FORMAT = [dict(range='1. uygulama', what='Kolay: hesap, if, kısa döngü', big='20', small='puan'), dict(range='2. uygulama', what='Döngü, menü, switch', big='40', small='puan'), dict(range='3. uygulama', what='Dizi, metin, Random', big='40', small='puan')]
Y.yaz(MBP / 'content.js', COURSE=COURSE, EXAM_FORMAT=FORMAT, TRAPS=TRAPS, TOPIC_RULES={}, TOPICS=T, TOPIC_QUESTIONS={})
Y.yaz(MBP / 'gorevler.js', GOREVLER=G_, SINAVLAR=SINAVLAR)
print(f"{len(T)} konu, {len([1 for x in isler if isinstance(x[1], dict)])} örnek kod, {len(G_)} görev ({sum(g['puan'] == 20 for g in G_)}×20, {sum(g['puan'] == 40 for g in G_)}×40), {len(isler)} çalıştırma .NET ile aynı, {len(SINAVLAR)} sınav; sınav dışı: {[g['id'] for g in G_ if g['id'] not in tum]}")
