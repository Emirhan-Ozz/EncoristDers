"""MPAZ114 · python3 build.py → ../content.js, ../questions.js
Kontroller: her test sorusunda 5 farklı şık; aynı soru iki kez yok; eşleştirmede sağ taraflar tekrarsız;
hesap soruları (CAC, LTV, ARPU, TAM/SAM/SOM, bottom-up) Python'da yeniden hesaplanır ve doğru şıkla karşılaştırılır,
başka hiçbir şık aynı sayıyı vermemeli. Hata varsa çıkış kodu 1."""
import json, os, re, random, sys
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from content import T as TOPICS, TRAPS, TOPIC_RULES
import qs
from hoca import HOCA, KURAM

bad = 0
def err(*a):
    global bad
    bad += 1
    print('✗', *a)

def num(s):
    """Şıktaki ilk sayıyı birimleriyle (bin, milyon, milyar) dolar/TL cinsinden döndürür."""
    m = re.search(r'(\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?)', s)
    if not m: return None
    v = float(m.group(1).replace('.', '').replace(',', '.'))
    rest = s[m.end():]
    if re.match(r'\s*milyar', rest): v *= 1e9
    elif re.match(r'\s*milyon', rest): v *= 1e6
    elif re.match(r'\s*bin', rest): v *= 1e3
    return v

def verify(d):
    e = []
    if d['type'] == 'mc':
        if len(d['opts']) != 5: e.append('%d şık' % len(d['opts']))
        if len(set(d['opts'])) != len(d['opts']): e.append('tekrarlı şık')
        c = d.get('chk', {}).get('calc')
        if c:
            yorum = c[-1] == 'yorum'
            if yorum: c = c[:-1]
            if c[0] == 'div': got = c[1] / c[2]
            else:
                got = 1
                for x in c[1]: got *= x
            if abs(got - c[-1]) > 1e-6: e.append('hesap %r ≠ %r' % (got, c[-1]))
            # TAM/SAM/SOM sorusunda hesap milyon $ cinsinden verilir
            want = c[-1] * (1e6 if 'milyon $' in d['opts'][0] and c[-1] < 1e5 else 1)
            n0 = num(d['opts'][0])
            if n0 is None or abs(n0 - want) > 1e-6 * max(1, want): e.append('doğru şık sayısı %r, hesap %r' % (n0, want))
            if not yorum:
                for o in d['opts'][1:]:
                    if num(o) is not None and abs(num(o) - want) < 1e-6 * max(1, want): e.append('yanlış şık da doğru: %r' % o)
    elif d['type'] == 'match':
        rs = [p[1] for p in d['pairs']]
        if len(set(rs)) != len(rs): e.append('eşleştirmede tekrarlı sağ taraf')
    return e

def shuffled(d, seed):
    d = dict(d)
    r = random.Random(seed)
    if d['type'] == 'mc':
        idx = list(range(len(d['opts'])))
        r.shuffle(idx)
        d['why'] = {str(idx.index(int(k))): v for k, v in d.get('why', {}).items()} if d.get('why') else None
        if not d['why']: d.pop('why')
        d['opts'] = [d['opts'][i] for i in idx]
        d['a'] = idx.index(0)
    elif d['type'] == 'match':
        ch = [p[1] for p in d['pairs']]
        while True:
            r.shuffle(ch)
            if sum(ch[i] == d['pairs'][i][1] for i in range(len(ch))) == 0: break
        d['choices'] = ch
    return d

# Final (hocanın duyurusu): 40 sorunun 22'si 33 çalışma sorusundan, 18'i ders notunun 5-10. bölümlerinden
NOT = ['benlik', 'iliski', 'cinsiyet', 'tuketim', 'ruh', 'sizo']
YOK = ['temel', 'dusunce', 'duygu', 'davranis']
for t in TOPICS:
    if t['id'] in YOK: t['blocks'].insert(0, {'t': 'low', 'text': '**Finalde bu bölümden soru yok.** Hoca ders notlarından yalnız 5–10. bölümleri sorumlu tuttu.'})
TRAPS.sort(key=lambda x: x['topic'] in YOK)
qs.Q += HOCA

seen = Counter(q['q'] for q in qs.Q)
for k, v in seen.items():
    if v > 1: err('aynı soru %d kez: %s' % (v, k[:70]))
tids = [t['id'] for t in TOPICS]
TQ = {t: [] for t in tids}
for n, d in enumerate(qs.Q):
    for x in verify(d): err('soru', d['topic'], d['q'][:70], x)
    s = shuffled(d, n * 7919 + 114)
    TQ[d['topic']].append({k: v for k, v in s.items() if k != 'chk'})
assert set(TQ) == set(tids)
total = sum(len(v) for v in TQ.values())
if total != 283: err('havuz %d soru, 283 olmalı' % total)
if len(HOCA) != 33 or set(Counter(q['alt'] for q in HOCA).values()) != {3} or len(KURAM) != 11: err('33 çalışma sorusu, 11 kuram × 3 olmalı')

# ---------------- 6 deneme × 40 soru: 11 kuramdan ikişer (22) + 6 bölümden üçer (18), sıra ve şıklar karışık
rng = random.Random(114)
def hoca_sec(seed):   # 33 soru üçe bölünür (her parçada her kuramdan 1 soru), her deneme iki parça alır
    r, parca = random.Random(seed), [[], [], []]
    for k in KURAM:
        uc = [q for q in HOCA if q['alt'] == k]; r.shuffle(uc)
        for p, q in zip(parca, uc): p.append(q)
    return [parca[0] + parca[1], parca[2] + parca[0], parca[1] + parca[2]]
N = 6
DEN = hoca_sec(1) + hoca_sec(2)
DEN = [[shuffled(q, 1000 * (k + 1) + HOCA.index(q)) for q in d] for k, d in enumerate(DEN)]
for t in NOT:
    qq = [q for q in TQ[t] if q['type'] == 'mc']; rng.shuffle(qq)
    for k in range(N): DEN[k] += [dict(q) for q in qq[k * 3:k * 3 + 3]]
for d in DEN: rng.shuffle(d)
for k, d in enumerate(DEN):
    c = Counter(q['topic'] for q in d)
    if c != Counter(dict({t: 3 for t in NOT}, kuram=22)): err('deneme dağılımı', k + 1, dict(c))
    if len({q['q'] for q in d}) != 40: err('denemede tekrar', k + 1)
c = Counter(q['q'] for d in DEN for q in d)
if any(c[q['q']] != 4 for q in HOCA): err('çalışma soruları denemelere eşit dağılmadı')
if any(c[q['q']] > 1 for t in NOT for q in TQ[t]): err('ders notu sorusu iki denemede')
HOCA33 = [shuffled(q, 500 + i * 31) for i, q in enumerate(HOCA)]
rng.shuffle(HOCA33)
EXAMS = [{'id': 'hoca33', 'title': 'Hocanın 33 çalışma sorusu', 'group': 'hoca', 'mode': 'practice', 'featured': True,
          'desc': 'Finaldeki 40 sorunun 22\'si bunlardan çıkacak. Sorular ve şıklar karışık sırada.', 'questions': HOCA33}]
EXAMS += [{'id': 'final%d' % (k + 1), 'title': 'Final denemesi %d' % (k + 1), 'group': 'vize', 'mode': 'exam', 'featured': k == 0,
           'desc': '22 soru hocanın çalışma sorularından, 18 soru ders notundan (Bölüm 5–10).', 'questions': DEN[k]} for k in range(N)]

course = {
    'id': 'mpaz114', 'lang': 'none', 'storeKey': 'mpaz114-best', 'themeKey': 'mpaz114-theme',
    'points': {'mc': 2.5, 'match': 2.5},
    'sinav': [{'topics': ['kuram'], 'by': 'alt', 'n': 2}, {'topics': NOT, 'n': 3}], 'randomCount': 40, 'finalTopics': ['kuram'] + NOT,
    'randomTitle': 'Rastgele deneme (40 soru)',
    'randomDesc': 'Her açılışta yeni sınav: 22 + 18 soru, şıklar da karışır. Az gördüğün sorular önce gelir.',
    'examGroupTitle': 'Final denemeleri (40 soru · 100 puan)',
    'reviewTitle': 'Sosyal Psikoloji',
    'reviewLead': 'Finalde sorulacaklar: **dönem ödevi kuramları** (11. konu) ve ders notunun **5–10. bölümleri** (benlik, romantik ilişkiler, cinsiyet, tüketim, ruh sağlığı, şizoanaliz). İlk dört bölüm finalde yok, notları duruyor.',
    'testLead': 'Önce **hocanın 33 çalışma sorusunu** çöz, sonra **final denemelerine** geç: her biri gerçek dağılımla 22 çalışma sorusu + 18 ders notu sorusu. İlk dört konu testi finalde sorulmayan bölümlerden.',
    'formatTitle': 'Sınav formatı',
    'formatNote': 'Kaynak: hocanın çalışma soruları dosyası. Sınavda şıkların sırası değişebilir, harfi değil cevabı öğren. Her sorunun 2,5 puan olması bizim varsayımımız.',
    'hocaLink': {'href': '#test/hoca33', 'text': 'Hocanın 33 çalışma sorusunu çöz →'},
    'hocaTitle': 'Hocanın çalışma soruları',
    'hocaNote': 'Öğr. Gör. Halil Pak\'ın dönem ödevi okumalarından hazırladığı sorular. Her soru anında kontrol edilir.',
    'trapsLead': 'Testlerde en çok karıştırılan noktalar.',
}
EXAM_FORMAT = [
    {'range': '22 soru', 'what': 'Hocanın 33 çalışma sorusundan', 'big': '55', 'small': 'puan'},
    {'range': '18 soru', 'what': 'Ders notundan, Bölüm 5–10', 'big': '45', 'small': 'puan'},
    {'range': 'Toplam', 'what': 'Çoktan seçmeli (5 şık)', 'big': '40', 'small': 'soru'},
]
J = lambda x: json.dumps(x, ensure_ascii=False, indent=1)
dest = os.path.join(HERE, '..')
open(os.path.join(dest, 'content.js'), 'w', encoding='utf8').write(
    '/* MPAZ114 Sosyal Psikoloji · konu özetleri. tools/build.py ile üretildi. */\n'
    'window.COURSE = ' + J(course) + ';\nwindow.EXAM_FORMAT = ' + J(EXAM_FORMAT) + ';\nwindow.TRAPS = ' + J(TRAPS) +
    ';\nwindow.TOPICS = ' + J(TOPICS) + ';\nwindow.TOPIC_RULES = ' + J(TOPIC_RULES) + ';\n')
open(os.path.join(dest, 'questions.js'), 'w', encoding='utf8').write(
    '/* MPAZ114 test soruları. tools/build.py ile üretildi. */\nwindow.EXAMS = ' + J(EXAMS) + ';\nwindow.TOPIC_QUESTIONS = ' + J(TQ) + ';\nwindow.EXTRA_CODE = [];\n')
print('hata', bad, '| toplam', total, '| konu', {t: len(TQ[t]) for t in tids}, '| tür', Counter(q['type'] for v in TQ.values() for q in v),
      '| doğru şık', Counter(q['a'] for v in TQ.values() for q in v if q['type'] == 'mc'),
      '| deneme', [len(d) for d in DEN], '| deneme doğru şık', [dict(sorted(Counter(q['a'] for q in d).items())) for d in DEN])
sys.exit(1 if bad else 0)
