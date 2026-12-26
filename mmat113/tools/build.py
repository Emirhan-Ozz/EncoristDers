"""python mmat113/tools/build.py  →  mmat113/content.js, mmat113/questions.js
Her sorunun cevabı denetle.py ile hesaplanır; tutmayan soru varsa dosya yazılmaz."""
import sys
from pathlib import Path
sys.dont_write_bytecode = True
BU = Path(__file__).resolve().parent
sys.path[:0] = [str(BU), str(BU.parents[1] / 'tools')]
import ders_build as D
from content import T, TRAPS, TOPIC_RULES
from sorular2 import Q
from denetle import denetle, py, NS

ids = [t['id'] for t in T]
hata = []
for n, x in enumerate(Q):
    try: h = denetle(x['ham'], x['kontrol'])
    except Exception as e: h = repr(e)
    if h: hata.append(f"{n} {x['topic']} {x['q'][:70]} | {h}")
    try: v = [round(float(eval(py(o), dict(NS))), 9) for o in x['ham']]
    except Exception: v = x['ham']
    if len(set(v)) != 5: hata.append(f"{n} aynı değerde iki şık {x['q'][:60]} {x['ham']}")
havuz, h2 = D.hazirla([{k: v for k, v in x.items() if k not in ('ham', 'kontrol')} for x in Q], ids, 'mmat113')
hata += h2
if hata: sys.exit('\n'.join(hata))
assert all(x['topic'] in ids for x in TRAPS) and set(TOPIC_RULES) == set(ids)
N = 15
den = D.bol(havuz, N, 'mmat113-test')
assert len(set(sum(den, []))) == len(Q) == 300 and all(len(d) == 20 for d in den)
D.rapor(havuz)

COURSE = {
    'id': 'mmat113', 'storeKey': 'mmat113-best', 'themeKey': 'mmat113-theme',
    'reviewTitle': 'Matematik I · Konu Anlatımı',
    'reviewLead': 'Dersin haftalık planındaki bütün başlıklar: önce **formül**, sonra **çözümlü örnek**, en sonda düşülen **tuzak**. Örneklerin çözümü kapalı gelir; önce kendin dene.',
    'formatTitle': 'Final biçimi', 'formatNote': 'Sorular orta–kolay düzeyde ve 20 soruluk test biçiminde geliyor. Şık sayısı ve süre başına puan açıklanmadı; testler 5 şık ve soru başına 5 puanla kuruldu. Ders notu olmadığı için anlatım haftalık plana göre hazırlandı.',
    'ilkTest': {'href': '#test/rastgele', 'text': '20 soruluk test üret →'},
    'trapsLead': 'En çok işlem hatası yapılan noktalar.',
    'testLead': '**300 soruluk havuz**, 10 konu. Yeni test her açılışta havuzdan 20 soru çeker; hazır 15 test ise havuzun tamamını ortak soru olmadan bitirir.',
    'rastgeleTitle': 'Havuzdan yeni test', 'rastgeleNote': 'Bütün konulardan dengeli seçilir; az gördüğün sorular önce gelir.',
    'rastgele': [
        {'id': 'rastgele', 'title': 'Yeni 20 soruluk test', 'desc': 'Her açılışta farklı sorular, sonda puan.', 'n': 20, 'mode': 'exam'},
        {'id': 'karisik', 'title': 'Karışık alıştırma', 'desc': 'Çözümü hemen gör.', 'n': 20, 'mode': 'practice'},
        {'id': 'ilkyari', 'title': 'Vize öncesi konular', 'desc': 'Kümelerden faize: ilk 7 hafta.', 'n': 20, 'mode': 'exam', 'konular': ids[:5]},
        {'id': 'ikinciyari', 'title': 'Vize sonrası konular', 'desc': 'Fonksiyonlardan ortalamaya: 9–15. hafta.', 'n': 20, 'mode': 'exam', 'konular': ids[5:]},
    ],
    'examTitle': 'Hazır testler', 'examNote': '15 test × 20 soru: hepsini çözersen havuzdaki 300 sorunun tamamını görmüş olursun.',
}
FORMAT = [
    {'range': 'Biçim', 'what': 'Çoktan seçmeli test', 'big': '20', 'small': 'soru'},
    {'range': 'Tarih', 'what': 'Final sınavı', 'big': '8 Ocak', 'small': 'Cuma 14:45–15:45'},
    {'range': 'Zorluk', 'what': 'Her konudan', 'big': 'Orta–kolay', 'small': 'işlem ağırlıklı'},
]
EXAMS = [{'id': f'test{i + 1}', 'title': f'Test {i + 1}', 'featured': i == 0, 'ids': d} for i, d in enumerate(den)]
kok = BU.parent
D.yaz(kok / 'content.js', COURSE=COURSE, EXAM_FORMAT=FORMAT, TRAPS=TRAPS, TOPIC_RULES=TOPIC_RULES, TOPICS=T)
D.yaz(kok / 'questions.js', TOPIC_QUESTIONS=havuz, EXAMS=EXAMS)
