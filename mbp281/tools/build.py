"""python mbp281/tools/build.py → mbp281/content.js, mbp281/gorevler.js
Anlatımdaki bütün kodlar, çalışmaların ve denemelerin çözümleri gerçek PHP'de ve php.js'te çalıştırılır; fark varsa dosya yazılmaz.
PHP: MBP281_PHP ortam değişkeni, PATH ya da C:/xampp/php/php.exe. Ardından tools/denetle.js çalışır."""
import json, subprocess, sys
sys.dont_write_bytecode = True
sys.stdout.reconfigure(encoding='utf-8')
from pathlib import Path
BU = Path(__file__).resolve().parent; MBP = BU.parent
sys.path[:0] = [str(BU), str(BU.parents[1] / 'tools')]
import ders_build as Y
from php import farklar
from content import T, TRAPS
from gorevler import G_
from sinavlar import DENEME, satir

ids = [t['id'] for t in T]; hata = []; isler = []; ad = []; hedef = []
def ekle(a, is_, h=None): ad.append(a); isler.append(is_); hedef.append(h)
def istek(o, kaynak): return dict(kaynak=kaynak, dosyalar=o.get('dosyalar') or {}, post=o.get('post') or {}, get=o.get('get') or {}, method='POST' if o.get('post') else 'GET')
for t in T:
    for b in t['blocks']:
        if b['t'] == 'kod' and not b.get('kalip'): ekle(f"{t['id']}: {b['cap']}", istek(b, b['kod'] if '<?' in b['kod'] else '<?php\n' + b['kod']), b)
for g in G_:
    for k in g['konu']:
        if k not in ids: hata.append(f"{g['id']} bilinmeyen konu {k}")
    for i, x in enumerate(g['testler']): ekle(f"{g['id']} test {i + 1}", istek(x, '<?php\n' + (x['on'] + '\n' if 'on' in x else '') + g['cozum'] + ('\n' + x['son'] if 'son' in x else '')))
for d in DENEME: # finalin söylenen boyu
    if d['id'].startswith('sinav') and not 45 <= sum(satir(d)) <= 50: hata.append(f"{d['id']} {sum(satir(d))} satır, 45-50 olmalı")
# denemeler: kaynağı sina.js kurar, aynı istekler PHP'de de çalışır
Y.yaz(MBP / 'gorevler.js', GOREVLER=G_, DENEMELER=DENEME)
K = "const S=require(process.argv[1]),fs=require('fs'),w={};new Function('window',fs.readFileSync(process.argv[2],'utf8'))(w);const o=[];for(const d of w.DENEMELER){const c=S.cozumler(d);for(const s of d.sorular)s.kontrol.forEach(k=>{const z=Object.assign({},c);(k.bos||[]).forEach(b=>z[b]='');const f={};f[d.json]=k.veri||d.veri;o.push([d.id+' s'+s.no+' '+k.ad,{kaynak:S.birlestir(d,z).kaynak+(k.ek?'<?php '+k.ek:''),dosyalar:f,post:k.post||{},get:k.get||{},method:k.post?'POST':'GET',bak:k.bak.filter(b=>/^[$~]/.test(b)).map(b=>b.slice(1))}])})}process.stdout.write(JSON.stringify(o))"
r = subprocess.run(['node', '-e', K, str(MBP / 'sina.js'), str(MBP / 'gorevler.js')], capture_output=True, text=True, encoding='utf-8')
if r.returncode: sys.exit(r.stderr[:3000])
for a, i in json.loads(r.stdout): ekle(a, i)
fark, P, S = farklar(isler)
hata += [f'{ad[i]} {a}\n   PHP: {str(p)[:600]}\n   JS : {str(s)[:600]}' for i, a, p, s in fark]
for a, p, h, i in zip(ad, P, hedef, isler):
    if p.get('hata') or p.get('uyari'): hata.append(f"{a}: {p.get('hata')} {p.get('uyari')}")
    if h is not None:
        h['son'] = p.get('cikti', '')
        y = {k: v for k, v in (p.get('dosyalar') or {}).items() if i['dosyalar'].get(k) != v}
        if y: h['yazilan'] = y
if hata: sys.exit('\n'.join(hata))
for t in T:
    for b in t['blocks']:
        if b['t'] == 'kod' and not b.get('cap'): b.pop('cap', None)
COURSE = {
    'id': 'mbp281', 'storeKey': 'mbp281-best', 'themeKey': 'mbp281-theme', 'reviewTitle': 'İnternet Programcılığı II · PHP Özeti',
    'reviewLead': 'Finalde yalnız PHP var: 8 soru, tek şablon, yaklaşık 45–50 satır kod. Bu özet o 8 soruyu çözecek kadar PHP anlatır. Koyu kutulardaki kodların hepsi sayfada çalışır: **Çalıştır ve değiştir** düğmesiyle dene.',
    'formatTitle': 'Sınav biçimi', 'formatNote': 'Final uygulamalı: 8 soru, tek şablon, toplam yaklaşık 45–50 satır kod. Puanlar ve 60 dakika hocanın “Final Sınavına Hazırlık” kâğıdından; finalin puan dağılımı açıklanmadı.',
    'ilkTest': {'href': '#test/deneme1', 'text': 'Hocanın çalışmasını burada çöz →'}, 'trapsLead': 'Bu dosyada puan kaybettiren hatalar.',
}
def boy(*n): # provalarda bu sorulara düşen satır
    l = [sum(satir(d)[i - 1] for i in n) for d in DENEME if d['id'].startswith('sinav')]; return (f'{l[0]}' if len(set(l)) == 1 else f'{min(l)}–{max(l)}') + ' satır'
FORMAT = [dict(range='1, 2 ve 3. soru', what=f'JSON oku, foreach ile listele, if ile durum seç · {boy(1, 2, 3)}', big='40', small='puan'), dict(range='4, 5 ve 6. soru', what=f'Formu al, boşlukları temizle, sayıyı doğrula · {boy(4, 5, 6)}', big='35', small='puan'), dict(range='7 ve 8. soru', what=f'Kaydı değiştirip dosyaya yaz, fonksiyonla hesapla · {boy(7, 8)}', big='25', small='puan')]
Y.yaz(MBP / 'content.js', COURSE=COURSE, EXAM_FORMAT=FORMAT, TRAPS=TRAPS, TOPIC_RULES={}, TOPICS=T, TOPIC_QUESTIONS={})
print(f"{len(T)} konu, {sum(h is not None for h in hedef)} örnek kod, {len(G_)} çalışma, {len(DENEME)} deneme; {len(isler)} çalıştırma gerçek PHP ile aynı")
sys.exit(subprocess.run(['node', str(BU / 'denetle.js')]).returncode)
