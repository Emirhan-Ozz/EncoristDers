"""python3 build.py → ../content.js, ../questions.js
Kontroller: her test sorusunda 5 farklı şık; aynı soru iki kez yok; eşleştirmede sağ taraflar tekrarsız;
hesap soruları (CAC, LTV, ARPU, TAM/SAM/SOM, bottom-up) Python'da yeniden hesaplanır ve doğru şıkla karşılaştırılır,
başka hiçbir şık aynı sayıyı vermemeli. Hata varsa çıkış kodu 1."""
import json, os, re, random, sys
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from content import T as TOPICS, TRAPS, TOPIC_RULES
import qs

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
        c = d['chk'].get('calc')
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

seen = Counter(q['q'] for q in qs.Q)
for k, v in seen.items():
    if v > 1: err('aynı soru %d kez: %s' % (v, k[:70]))
tids = [t['id'] for t in TOPICS]
TQ = {t: [] for t in tids}
for n, d in enumerate(qs.Q):
    for x in verify(d): err('soru', d['topic'], d['q'][:70], x)
    s = shuffled(d, n * 7919 + 225)
    TQ[d['topic']].append({k: v for k, v in s.items() if k != 'chk'})
assert set(TQ) == set(tids)
total = sum(len(v) for v in TQ.values())
if total != 200: err('havuz %d soru, 200 olmalı' % total)

# ---------------- 8 deneme × 25 soru: her konudan karışık sırayla dağıt, ortak soru yok
rng = random.Random(225)
deck = [q for t in tids for q in TQ[t] if q['type'] == 'match']   # önce eşleştirmeler: her denemeye en az 1
rng.shuffle(deck)
for t in tids:
    qq = [q for q in TQ[t] if q['type'] == 'mc']; rng.shuffle(qq); deck += qq
N = 8
DEN = [[] for _ in range(N)]
for i, q in enumerate(deck): DEN[i % N].append(q)
for k in range(N):
    rng.shuffle(DEN[k])
    # eşleştirmeleri sona al (sınav akışı)
    DEN[k].sort(key=lambda q: q['type'] == 'match')
ids = [id(q) for den in DEN for q in den]
if len(ids) != len(set(ids)): err('denemeler arasında ortak soru var')
EXAMS = [{'id': 'deneme%d' % (k + 1), 'title': 'Deneme sınavı %d' % (k + 1), 'group': 'vize', 'mode': 'exam', 'featured': k == 0,
          'desc': '%d soru; 10 konunun hepsinden. Diğer denemelerle ortak soru yok.' % len(DEN[k]), 'questions': DEN[k]} for k in range(N)]

course = {
    'id': 'mtoi225', 'lang': 'none', 'storeKey': 'mtoi225-best', 'themeKey': 'mtoi225-theme',
    'points': {'mc': 4, 'match': 4},
    'randomMix': ['mc'] * 23 + ['match'] * 2,
    'randomTitle': 'Rastgele deneme (25 soru)',
    'randomDesc': '200 soruluk havuzdan; 10 konuya yayılır, az gördüğün sorular önce gelir.',
    'examGroupTitle': 'Final denemeleri (25 soru · 100 puan)',
    'reviewTitle': 'Girişimcilik',
    'reviewLead': 'Dönem sonu çalışma notunun 10 bölümü: girişimcilik ve inovasyon, problem tanımlama ve 5 Neden, SDG\'ler, iş modeli ve Yalın Kanvas, gelir modelleri ve birim ekonomisi, pazar büyüklüğü, rekabet analizi, fikri doğrulama, pitch ve Design Thinking. Sözlükteki terimler ilgili konuların içinde.',
    'testLead': 'Toplam **%d soruluk havuz**. Önce **8 final denemesini** çöz (25\'er soru, ortak soru yok, havuzun tamamını kapsar), sonra **rastgele deneme** ile karışık tekrar yap. Hesap soruları (CAC, LTV, ARPU, TAM/SAM/SOM) ayrıca hesaplanarak kontrol edildi.' % total,
    'formatTitle': 'Sınav formatı (varsayım)',
    'formatNote': 'Final formatı açıklanmadı. Burada 25 soru × 4 puan = 100 puan varsayıldı; sorular çoktan seçmeli ve birkaç eşleştirme.',
    'hocaLink': {'href': '#test/deneme1', 'text': 'Deneme sınavı 1\'i çöz →'},
    'hocaTitle': 'Çalışma notu',
    'hocaNote': 'Final Sınavı Çalışma Notları (2026-2027 Güz).',
    'trapsLead': 'Testlerde en çok karıştırılan noktalar.',
}
EXAM_FORMAT = [
    {'range': '≈23 soru', 'what': 'Çoktan seçmeli (5 şık)', 'big': '92', 'small': 'puan'},
    {'range': '≈2 soru', 'what': 'Eşleştirme', 'big': '8', 'small': 'puan'},
    {'range': 'Toplam', 'what': '25 soru · varsayım', 'big': '25', 'small': 'soru'},
]
J = lambda x: json.dumps(x, ensure_ascii=False, indent=1)
dest = os.path.join(HERE, '..')
open(os.path.join(dest, 'content.js'), 'w', encoding='utf8').write(
    '/* MTOI225 Girişimcilik · konu özetleri. tools/build.py ile üretildi. */\n'
    'window.COURSE = ' + J(course) + ';\nwindow.EXAM_FORMAT = ' + J(EXAM_FORMAT) + ';\nwindow.TRAPS = ' + J(TRAPS) +
    ';\nwindow.TOPICS = ' + J(TOPICS) + ';\nwindow.TOPIC_RULES = ' + J(TOPIC_RULES) + ';\n')
open(os.path.join(dest, 'questions.js'), 'w', encoding='utf8').write(
    '/* MTOI225 test soruları. tools/build.py ile üretildi. */\nwindow.EXAMS = ' + J(EXAMS) + ';\nwindow.TOPIC_QUESTIONS = ' + J(TQ) + ';\nwindow.EXTRA_CODE = [];\n')
print('hata', bad, '| toplam', total, '| konu', {t: len(TQ[t]) for t in tids}, '| tür', Counter(q['type'] for v in TQ.values() for q in v),
      '| doğru şık', Counter(q['a'] for v in TQ.values() for q in v if q['type'] == 'mc'),
      '| deneme', [len(d) for d in DEN], '| deneme eşleştirme', [sum(q['type'] == 'match' for q in d) for d in DEN])
sys.exit(1 if bad else 0)
