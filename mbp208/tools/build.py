"""python mbp208/tools/build.py  →  mbp208/content.js, mbp208/questions.js, mbp208/uygulamalar.js
Şıkların sırası kaynaktaki gibidir (hocanın anahtarı tutsun diye karıştırılmaz). Cevapları denetle.py sınar."""
import hashlib, sys
from pathlib import Path
sys.dont_write_bytecode = True
sys.stdout.reconfigure(encoding='utf-8')
BU = Path(__file__).resolve().parent
sys.path[:0] = [str(BU), str(BU.parents[1] / 'tools')]
import ders_build as D
from content import T, TRAPS, TOPIC_RULES
from olasi import O
from sunum import S
from uygulama import U

HOCA = ''.join('CAAADCADAB DACDDDDCCD BABDBBABAB DCCBBAACCC BCDACABDDA DCBAAABBBC CCCDDBABDB'.split())  # hocanın cevap anahtarı, onar onar 1–70 (fotoğraflardan)
SUNUM = {'openSUSE': 'BCBAC', 'Pardus': 'ABABC', 'Debian': 'BACEB', 'Parrot OS': 'BCADB', 'Porteus': 'BCACB', 'Pardus teknik': 'BCADB',
         'Pisi Linux': 'BACDB', 'Ubuntu': 'BCABB', 'Kali': 'CABCB', 'Rocky Linux': 'BCDBC', 'Fedora': 'CACDA', 'AlmaLinux': 'CABCD'}  # PDF'in anahtarı

ids = [t['id'] for t in T]; hata = []; havuz = {}
def ekle(q, k):
    q = dict(q, k=k); t = q.pop('topic')
    if t not in ids: hata.append(f'bilinmeyen konu {t}')
    if len(set(q['opts'])) != len(q['opts']) or not 0 <= q['a'] < len(q['opts']): hata.append(f'şık {k}')
    havuz.setdefault(t, []).append(q)
for s in S:
    o = {x: s[x] for x in ('topic', 'q', 'opts', 'a', 'exp')}
    if max(len(x.replace('`', '')) for x in o['opts']) <= 20: o['kisa'] = 1
    ekle(o, s['topic'] + '-' + hashlib.md5(s['q'].encode()).hexdigest()[:7])
for o in O:
    q = dict(topic=o['topic'], no=o['no'], q=o['q'], kod=o['kod'], opts=['`' + x + '`' for x in o['opts']], a=o['a'], exp=o['exp'], kisa=1)
    if o['why']: q['why'] = o['why']
    if o['kod'].count('____') != 1: hata.append(f"S{o['no']} boşluk sayısı")
    ekle(q, f"olasi-{o['no']}")
if ''.join('ABCD'[o['a']] for o in O) != HOCA or [o['no'] for o in O] != list(range(1, 71)): hata.append('olası sorular hocanın anahtarından farklı')
for ad, h in SUNUM.items():
    if ''.join('ABCDE'[s['a']] for s in S if s['kaynak'] == ad) != h: hata.append(f'{ad} sunumu PDF anahtarından farklı')
if len(S) != 60 or len({s['q'] for s in S}) != 60: hata.append('sunum sorusu sayısı')
if len(U) != 30: hata.append('uygulama sayısı')
bash = [t['id'] for t in T if t['grup'] == 'bash']; linux = [t['id'] for t in T if t['grup'] == 'linux' and t['id'] in havuz]
hata += [f'bilinmeyen konu {x}' for x in [x['topic'] for x in TRAPS] + [u['konu'] for u in U] if x not in ids]
if set(TOPIC_RULES) != set(havuz): hata.append('kural eksik: %s' % (set(TOPIC_RULES) ^ set(havuz)))
if hata: sys.exit('\n'.join(hata))

COURSE = {
    'id': 'mbp208', 'storeKey': 'mbp208-best', 'themeKey': 'mbp208-theme',
    'reviewTitle': 'Sunucu İşletim Sistemi Özeti',
    'reviewLead': 'İki bölüm: önce sunumlardaki **Linux dağıtımları**, sonra **Bash betikleri**. Tablolar ezber, koyu kutular çalışan kod.',
    'formatTitle': 'Elimizdeki sorular', 'formatNote': 'Final 13 Ocak Çarşamba, 13.00–14.00. Hoca finalde Bash testindeki 70 sorudan 20 tanesini seçip soracak. Puan dağılımı elimizde yok.',
    'ilkTest': {'href': '#olasi', 'text': 'Olası sınav sorularına geç →'},
    'trapsLead': 'Şıklarda en çok karıştırılan yerler.',
    'testLead': 'Sunumlardan **60 soru**, 11 dağıtım; ayrıca olası sorularla karışık denemeler.',
    'gruplar': [
        ['Yanlışlarım', 'yanlis'],
        ['Denemeler', 'rastgele', 'Cevaplar sonda topluca puanlanır; her açılışta başka sorular gelir.'],
        ['Sunum soruları', 'linux', 'Her soru anında kontrol edilir ve açıklaması gösterilir.'],
        ['Bash soruları', 'bash', 'Olası sınav sorularının konulara ayrılmış hâli.'],
    ],
    'grupAdi': {'linux': 'Linux dağıtımları', 'bash': 'Bash'},
    'sekmeler': {'olasi': {'test': 'olasi'}, 'bash': {'sayfa': 'bash'}},
    'rastgele': [
        {'id': 'genel', 'title': 'Genel deneme', 'desc': 'Dağıtımlar ve Bash bir arada.', 'n': 25, 'mode': 'exam'},
        {'id': 'rastgele-bash', 'title': 'Final provası: 20 soru', 'desc': 'Finaldeki gibi: hocanın 70 sorusundan rastgele 20 tanesi.', 'n': 20, 'mode': 'exam', 'konular': bash},
        {'id': 'rastgele-sunum', 'title': 'Dağıtım denemesi', 'desc': 'Sunum sorularından 20 tanesi.', 'n': 20, 'mode': 'exam', 'konular': linux},
    ],
}
FORMAT = [
    {'range': 'Olası sınav soruları', 'what': 'Hocanın Bash testi, kendi cevap anahtarıyla', 'big': '70', 'small': 'soru'},
    {'range': 'Sunum soruları', 'what': '11 Linux dağıtımı', 'big': '60', 'small': 'soru'},
    {'range': 'Bash uygulamaları', 'what': 'Görev, çözüm ve ekran çıktısı', 'big': '30', 'small': 'betik'},
]
EXAMS = [
    {'id': 'olasi', 'title': 'Olası sınav soruları', 'mode': 'practice', 'group': 'sekme', 'sekme': 'olasi', 'cozumlu': 1, 'bolumlu': 1,
     'baglar': [{'href': '#test/olasi-sinav', 'text': '70 soruyu tek testte çöz'}, {'href': '#test/rastgele-bash', 'text': 'Final provası: 20 soru'}], 'ids': [f"olasi-{o['no']}" for o in O]},
    {'id': 'olasi-sinav', 'title': 'Hocanın 70 sorusu, tek test', 'desc': 'Finaldeki 20 soru bunların içinden gelecek. Baştan sona, cevaplar sonda.', 'group': 'rastgele', 'featured': True, 'ids': [f"olasi-{o['no']}" for o in O]},
]
def ekran(x): # {desen|örnek} → örnek
    import re
    return re.sub(r'\{[^{}]*(?:\{\d+\})?[^{}]*\|([^{}|]*)\}', r'\1', x)
for t in T:
    for b in t['blocks']:
        if b['t'] == 'kod' and 'ekran' in b: b['ekran'] = ekran(b['ekran']); b.pop('arg'); b.pop('once')
kok = BU.parent
D.yaz(kok / 'content.js', COURSE=COURSE, EXAM_FORMAT=FORMAT, TRAPS=TRAPS, TOPIC_RULES=TOPIC_RULES, TOPICS=T)
D.yaz(kok / 'questions.js', TOPIC_QUESTIONS=havuz, EXAMS=EXAMS)
D.yaz(kok / 'uygulamalar.js', UYGULAMALAR=[dict(no=u['no'], ad=u['ad'], konu=u['konu'], gorev=u['gorev'], kod=u['kod'], ekran=ekran(u['ekran']), puf=u['puf'], dosya=u['dosya']) for u in U])
kalan = [x for x in (kok / 'content.js', kok / 'uygulamalar.js') if '\\\\d' in x.read_text(encoding='utf-8')]
if kalan: sys.exit(f'ekranda desen kaldı: {kalan}')
print(f"hata 0 | {len(T)} konu, {len(O)} olası soru, {len(S)} sunum sorusu, {len(U)} uygulama")
