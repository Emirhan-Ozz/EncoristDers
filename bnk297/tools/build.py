"""python bnk297/tools/build.py  →  bnk297/content.js, bnk297/questions.js"""
import sys
from pathlib import Path
sys.dont_write_bytecode = True
BU = Path(__file__).resolve().parent
sys.path[:0] = [str(BU), str(BU.parents[1] / 'tools')]
import ders_build as D
from content import T, TRAPS, TOPIC_RULES
from sorular2 import Q

ids = [t['id'] for t in T]
havuz, hata = D.hazirla(Q, ids, 'bnk297')
if hata: sys.exit('\n'.join(hata))
assert all(x['topic'] in ids for x in TRAPS) and set(TOPIC_RULES) == set(ids)
N = 8
den = D.bol(havuz, N, 'bnk297-deneme')
assert len(set(sum(den, []))) == len(Q) == 200 and all(len(d) == 25 for d in den)
D.rapor(havuz)

COURSE = {
    'id': 'bnk297', 'storeKey': 'bnk297-best', 'themeKey': 'bnk297-theme',
    'reviewTitle': 'Finansal Okuryazarlık · Genel Tekrar',
    'reviewLead': 'On iki ders notunun kısa özeti. Sınav **yoruma dayalı** olduğu için tanımın yanında her konunun **mantığı** ve karıştırılan noktaları var; çubukları oynatarak faizi ve bütçeyi kendin dene.',
    'formatTitle': 'Final biçimi', 'formatNote': 'Duyulan biçim: yoruma dayalı, karışık test. Soru sayısı, şık sayısı ve puan açıklanmadı; denemeler 25 soru, 5 şık ve soru başına 4 puanla kuruldu. 8 numaralı ders notu elimizde olmadığı için kapsamda yok.',
    'ilkTest': {'href': '#test/deneme1', 'text': 'İlk denemeyi çöz →'},
    'trapsLead': 'Yorum sorularında en çok karıştırılan noktalar.',
    'testLead': '**200 soru**, 13 konu. Sorular kısa bir olay, tablo ya da söz üzerinden **yorum** ister. 8 denemede ortak soru yok.',
    'examTitle': 'Final denemeleri', 'examNote': 'Her deneme 25 karışık soru. Cevaplar sonda topluca puanlanır ve hangi konuya döneceğin gösterilir.',
    'rastgeleTitle': 'Rastgele', 'rastgeleNote': 'Her açılışta yeni sorular gelir; az gördüklerin önce çıkar.',
    'rastgele': [
        {'id': 'rastgele', 'title': 'Rastgele deneme', 'desc': '13 konudan dengeli dağılım, sonda puan.', 'n': 25, 'mode': 'exam'},
        {'id': 'karisik', 'title': 'Karışık alıştırma', 'desc': 'Her cevabın açıklaması hemen görünür.', 'n': 20, 'mode': 'practice'},
    ],
}
FORMAT = [
    {'range': 'Tür', 'what': 'Yoruma dayalı test', 'big': 'Karışık', 'small': 'bütün konular'},
    {'range': 'Tarih', 'what': 'Final sınavı', 'big': '10 Ocak', 'small': 'Pazar 17:30–18:30'},
    {'range': 'Zorluk', 'what': 'Günlük olay, tablo, söz yorumu', 'big': 'Kolay–orta', 'small': 'mantığı bil'},
]
EXAMS = [{'id': f'deneme{i + 1}', 'title': f'Deneme {i + 1}', 'featured': i == 0, 'ids': d} for i, d in enumerate(den)]
kok = BU.parent
D.yaz(kok / 'content.js', COURSE=COURSE, EXAM_FORMAT=FORMAT, TRAPS=TRAPS, TOPIC_RULES=TOPIC_RULES, TOPICS=T)
D.yaz(kok / 'questions.js', TOPIC_QUESTIONS=havuz, EXAMS=EXAMS)
