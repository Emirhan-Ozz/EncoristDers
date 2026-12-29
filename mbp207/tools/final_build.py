"""MBP207 final: soru havuzlarını doğrular ve final.js üretir.
Çalıştır:  py -3 -X utf8 mbp207/tools/final_build.py
Denemeler (her biri 20 test, 5 puan, ortak soru yok):
  1) Bütün dönem      ×3 : 11 vize öncesi + 9 vize sonrası
  2) Vize sonrası     ×3 : 20 vize sonrası
  3) Kahoot + karma   ×3 : 5 Kahoot tarzı + 8 vize sonrası + 7 vize öncesi
Ayrıca hocanın 5 Kahoot'u birebir (pratik modu)."""
import collections
import json
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from final_lib import check  # noqa: E402
from final_kahoot import KAHOOTS  # noqa: E402
from final_once import ONCE, KAHOOT_TARZI  # noqa: E402
from final_sonra import SONRA  # noqa: E402

ORDER = ['temel', 'metin', 'operator', 'kosul', 'fonksiyon', 'dongu', 'liste', 'slice', 'sozluk',
         'sinif', 'ozel', 'hata', 'kalitim']
ONCE_T = ORDER[:9]
SONRA_T = ORDER[9:]

# ---------- doğrulama ----------
errors = []
seen = {}
for name, pool in [('once', ONCE), ('sonra', SONRA), ('ktarz', KAHOOT_TARZI)] + [(k, qs) for k, _, qs in KAHOOTS]:
    for i, q in enumerate(pool):
        errors += check(q, '%s#%d' % (name, i + 1))
        if q['topic'] not in ORDER:
            errors.append('%s#%d: bilinmeyen konu %s' % (name, i + 1, q['topic']))
        key = (q['q'], q['code'])
        if key in seen and not name.startswith('k'):
            errors.append('%s#%d: aynı soru %s içinde de var' % (name, i + 1, seen[key]))
        seen.setdefault(key, '%s#%d' % (name, i + 1))
for q in ONCE + KAHOOT_TARZI:
    if q['topic'] not in ONCE_T:
        errors.append('vize öncesi havuzda vize sonrası konu: ' + q['q'])
for q in SONRA:
    if q['topic'] not in SONRA_T:
        errors.append('vize sonrası havuzda vize öncesi konu: ' + q['q'])

NEED_ONCE, NEED_SONRA, NEED_KT = 3 * 11 + 3 * 7, 3 * 9 + 3 * 20 + 3 * 8, 3 * 5
if len(ONCE) < NEED_ONCE:
    errors.append('vize öncesi havuz %d, gereken %d' % (len(ONCE), NEED_ONCE))
if len(SONRA) < NEED_SONRA:
    errors.append('vize sonrası havuz %d, gereken %d' % (len(SONRA), NEED_SONRA))
if len(KAHOOT_TARZI) < NEED_KT:
    errors.append('Kahoot tarzı havuz %d, gereken %d' % (len(KAHOOT_TARZI), NEED_KT))

if errors:
    print('\n'.join(errors))
    print('hata', len(errors))
    sys.exit(1)

# ---------- soru nesneleri (şıklar tohumlu karıştırılır) ----------
R = random.Random(2071)
letters = collections.Counter()
BAG = []


def emit(q, src=None):
    opts = [q['ok']] + q['bad']
    if not BAG:
        BAG.extend(range(4))
        R.shuffle(BAG)
    a = BAG.pop()  # doğru şıkkın yeri dörtlü torbadan: A/B/C/D eşit dağılır
    wrong = list(range(1, 4))
    R.shuffle(wrong)
    idx = wrong[:a] + [0] + wrong[a:]
    letters['ABCD'[a]] += 1
    o = {'type': 'mc', 'topic': q['topic'], 'q': q['q'], 'opts': [opts[k] for k in idx], 'a': a,
         'exp': q['exp'], 'fin': 1, 'pts': 5}
    if q['code']:
        o['code'] = q['code']
    if src:
        o['src'] = src
    if 'oldSig' in q: o['oldSig'] = q['oldSig']
    return o


def spread(pool, seed):
    """Konulara dengeli dağıtım: her konu kendi içinde karışır, sonra sırayla birer birer alınır."""
    r = random.Random(seed)
    by = collections.OrderedDict()
    for q in pool:
        by.setdefault(q['topic'], []).append(q)
    for v in by.values():
        r.shuffle(v)
    # her konunun soruları listenin bütününe eşit aralıklarla yayılır (az sorulu konu sonda tükenmez)
    keyed = []
    for k, v in by.items():
        off = r.random()
        for i, q in enumerate(v):
            keyed.append(((i + off) / len(v), q))
    keyed.sort(key=lambda x: x[0])
    return [q for _, q in keyed]


def by_order(qs):
    return sorted(qs, key=lambda q: ORDER.index(q['topic']))


P = spread(ONCE, 11)
S = spread(SONRA, 12)
KT = spread(KAHOOT_TARZI, 13)

exams = []
pi = si = ki = 0
for n in range(3):
    qs = by_order(P[pi:pi + 11] + S[si:si + 9]); pi += 11; si += 9
    exams.append(('fin-genel-%d' % (n + 1), 'fin-genel', 'Bütün dönem · Deneme %d' % (n + 1),
                  '11 vize öncesi + 9 vize sonrası soru.', [emit(q) for q in qs]))
for n in range(3):
    qs = by_order(S[si:si + 20]); si += 20
    exams.append(('fin-sonra-%d' % (n + 1), 'fin-sonra', 'Vize sonrası · Deneme %d' % (n + 1),
                  'Sınıf ve nesne, özel metotlar, hata yakalama, property ve kalıtım.', [emit(q) for q in qs]))
for n in range(3):
    kt = KT[ki:ki + 5]; ki += 5
    qs = by_order(S[si:si + 8]) + by_order(P[pi:pi + 7]); si += 8; pi += 7
    exams.append(('fin-karma-%d' % (n + 1), 'fin-karma', 'Kahoot + karma · Deneme %d' % (n + 1),
                  '5 Kahoot tarzı + 8 vize sonrası + 7 vize öncesi soru.',
                  [emit(q, 'Kahoot tarzı') for q in by_order(kt)] + [emit(q) for q in qs]))

kahoot_tests = []
for kid, title, qs in KAHOOTS:
    kahoot_tests.append((kid, title, [emit(q, 'Kahoot') for q in qs]))

# ---------- final.js ----------
data = {
    'exams': [{'id': i, 'group': g, 'title': t, 'desc': d, 'mode': 'exam', 'label': 'Final modu', 'questions': qs}
              for i, g, t, d, qs in exams],
    'kahoot': [{'id': i, 'group': 'kahoot', 'title': t, 'desc': '%d soru, birebir; şıkların sırası karıştırıldı.' % len(qs),
                'mode': 'practice', 'questions': qs} for i, t, qs in kahoot_tests],
}
here = os.path.dirname(os.path.abspath(__file__))
dst = os.path.join(here, '..', 'final.js')
with open(dst, 'w', encoding='utf-8', newline='\n') as f:
    f.write('/* MBP207 final denemeleri ve hocanın Kahoot soruları. tools/final_build.py üretir, elle değiştirme. */\n')
    f.write('window.FINAL = ' + json.dumps(data, ensure_ascii=False, indent=0) + ';\n')
    # Final testleri listenin başına, soruları konu testlerine eklenir
    f.write('(function () {\n'
            '  var F = window.FINAL, TQ = window.TOPIC_QUESTIONS;\n'
            '  var all = F.exams.concat(F.kahoot);\n'
            '  all.forEach(function (e) { e.questions.forEach(function (q) { (TQ[q.topic] = TQ[q.topic] || []).push(q); }); });\n'
            '  window.EXAMS = all.concat(window.EXAMS);\n'
            '})();\n')

# ---------- özet ----------
print('vize öncesi havuz %d (kullanılan %d), vize sonrası %d (kullanılan %d), Kahoot tarzı %d (kullanılan %d), Kahoot birebir %d'
      % (len(ONCE), pi, len(SONRA), si, len(KAHOOT_TARZI), ki, sum(len(q) for _, _, q in KAHOOTS)))
for i, g, t, d, qs in exams:
    c = collections.Counter(q['topic'] for q in qs)
    print('%-12s %2d soru  %s' % (i, len(qs), ' '.join('%s:%d' % (k, c[k]) for k in ORDER if c[k])))
print('doğru şık dağılımı:', dict(sorted(letters.items())))
used = [json.dumps([q['q'], q.get('code')]) for _, _, _, _, qs in exams for q in qs]
print('denemeler arası ortak soru:', len(used) - len(set(used)))
print('hata 0')
