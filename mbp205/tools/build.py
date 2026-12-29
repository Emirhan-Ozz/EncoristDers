"""python3 build.py → ../content.js, ../questions.js, ../yazili-data.js
Doğrulama: özet kodları (run) ve yazılı model kodları javac ile derlenip çalıştırılır, çıktılar karşılaştırılır;
test sorularında 'java' alanı olanların çıktısı doğru şıkla eşleşmeli; model cevaplar kendi anahtarlarından ≥ 8/10 almalı."""
import json, os, re, subprocess, sys, tempfile, random, shutil
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from content import T as TOPICS, TRAPS, TOPIC_RULES
import yazili, qs
import final_konular, final_sorular, final_yazili   # final konuları: yukarıdaki listelere ekler

bad = 0
def err(*a):
    global bad
    bad += 1
    print('✗', *a)

# Derlenen kodlar geçici klasörde saklanır: değişmeyen kod sonraki build'de yeniden derlenmez (silmek güvenli)
CACHE = os.path.join(tempfile.gettempdir(), 'mbp205-java-onbellek.json')
SURUM = subprocess.run(['javac', '-version'], capture_output=True, text=True).stdout.strip()
try: _cache = {k: tuple(v) for k, v in json.load(open(CACHE, encoding='utf8')).get(SURUM, {}).items()}
except (OSError, ValueError): _cache = {}
def run_java(src):
    if src in _cache: return _cache[src]
    d = tempfile.mkdtemp(prefix='j205')
    try:
        open(os.path.join(d, 'Main.java'), 'w').write(src)
        c = subprocess.run(['javac', '-encoding', 'UTF-8', '-nowarn', 'Main.java'], cwd=d, capture_output=True, text=True)
        if c.returncode: r = ('DERLEME', c.stderr.strip().splitlines()[0] if c.stderr.strip() else '?')
        else:
            x = subprocess.run(['java', '-Dfile.encoding=UTF-8', '-cp', d, 'Main'], cwd=d, capture_output=True, text=True, timeout=20)
            r = ('OK', x.stdout.rstrip('\n')) if x.returncode == 0 else ('HATA', x.stderr.strip().splitlines()[0])
    finally:
        shutil.rmtree(d, ignore_errors=True)
    _cache[src] = r
    return r

# ---------------- özet kodları
for t in TOPICS:
    for b in t['blocks']:
        if b['t'] == 'code' and b.pop('run', False):
            st, out = run_java(b['code'])
            if st != 'OK': err('özet', t['id'], st, out)
            elif 'out' in b and out != b['out']: err('özet çıktı', t['id'], repr(out), '≠', repr(b['out']))

# ---------------- yazılı: kod + puanlama anahtarı
MAP = str.maketrans('çğıöşüâîû', 'cgiosuaiu')
def tokens(s): return [w for w in re.sub(r'[^a-z0-9]+', ' ', str(s).replace('İ', 'i').replace('I', 'ı').lower().translate(MAP)).split()]
def lev(a, b):
    d = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, cb in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (ca != cb))
    return d[-1]
def wmatch(t, p, multi):
    if p.isdigit(): return t == p
    if len(p) <= 3 and not multi: return t == p
    if t.startswith(p): return True
    return len(p) >= 6 and any(lev(t[:L], p) <= 1 for L in range(len(p) - 1, len(p) + 2))
def phrase_in(toks, ph):
    return bool(ph) and any(all(wmatch(toks[i + j], ph[j], len(ph) > 1) for j in range(len(ph))) for i in range(len(toks) - len(ph) + 1))
def grade(q, text):
    if q['tur'] == 'kod':
        t = re.sub(r'//.*|/\*[\s\S]*?\*/', '', text)
        ok = [any(re.search(x, t) for x in k['re']) for k in q['keys']]
        return sum(k['w'] for k, o in zip(q['keys'], ok) if o), [k['k'] for k, o in zip(q['keys'], ok) if not o]
    toks = tokens(text)
    def hit(a):
        return re.search(a[3:], text, re.I) if a.startswith('re:') else phrase_in(toks, tokens(a))
    ok = [any(hit(a) for a in k['any']) for k in q['keys']]
    return sum(k['w'] for k, o in zip(q['keys'], ok) if o), [k['k'] for k, o in zip(q['keys'], ok) if not o]

for q in yazili.S:
    st, out = ('OK', q['out']) if q['slot'] == 11 or not q['kod'] else run_java(q['kod'])   # Spring kodu javac ile tek başına derlenmez
    if st != 'OK': err('yazılı kod', q['id'], st, out)
    elif q['out'] is not None and out != q['out']: err('yazılı çıktı', q['id'], repr(out), '≠', repr(q['out']))
    for k in q['keys']:
        for a in k.get('any', []):
            if not tokens(a): err('boş anahtar ifadesi', q['id'], repr(a))
    tam = sum(k['w'] for k in q['keys'])
    sc, miss = grade(q, q['kod'] if q['tur'] == 'kod' else ' '.join(q['cevap']) + '\n' + q['kod'])
    if sc < tam * (1 if q['tur'] == 'kod' else .8): err('model cevap düşük puan', q['id'], sc, miss)
    # alakasız cevap düşük almalı
    sc2, _ = grade(q, 'Bu konu çok önemlidir ve sınavda sorulabilir. Ben bu konuyu çalıştım ve iyi biliyorum diye düşünüyorum.')
    if sc2 > 2: err('alakasız cevap yüksek puan', q['id'], sc2)
ids = {q['id']: q for q in yazili.S}
assert len(ids) == len(yazili.S)
# Genel sınav: tahtadaki 8 başlığın her birinden tek soru, 20 desen + 40 tanım + 40 kod; desen ve Spring kodu sorulmaz
DAGILIM, gorulen = {'desen': 20, 'anlat': 40, 'kod': 40}, set()
for d in final_yazili.DENEMELER:
    s = Counter()
    for i in d['ids']: s[ids[i]['tur']] += ids[i]['puan']
    if s != DAGILIM: err('sınav dağılımı', d['id'], dict(s))
    if sorted(ids[i]['bas'] for i in d['ids']) != sorted(final_yazili.KALIP['tanim'] + ['desen']): err('sınav bütün başlıkları kapsamıyor', d['id'])
    if gorulen & set(d['ids']): err('sınavlar arası ortak soru', d['id'], gorulen & set(d['ids']))
    gorulen |= set(d['ids'])
for q in yazili.S:
    if q['tur'] == 'kod' and q['bas'] not in final_yazili.KALIP['kod']: err('kod sorulmayan başlık', q['id'])
# Bir desenin model cevabı başka desenin sorusundan yarıdan çok almamalı
DS = [q for q in yazili.S if q['tur'] == 'desen']
for a in DS:
    for b in DS:
        if a['id'][:3] != b['id'][:3]:
            sc, _ = grade(a, ' '.join(b['cevap']))
            if sc > 10: err('yanlış desen yüksek puan', a['id'], '←', b['id'], sc)

# ---------------- test soruları
tids = [t['id'] for t in TOPICS]
TQ = {t: [] for t in tids}
for n, (tid, d) in enumerate(qs.Q):
    e = qs.verify(d, run_java)
    for x in e: err('soru', tid, (d.get('q') or d.get('title'))[:60], x)
    d = qs.shuffled(d, n * 7919 + 13)
    out = {k: v for k, v in d.items() if k not in ('chk',)}
    if out['type'] == 'code': out['blanks'] = [{'ans': b, 'cs': True} for b in out['blanks']]
    TQ[tid].append(out)
assert {tid for tid, _ in qs.Q} <= set(tids)
TAHTA = [qs.shuffled(dict(d, topic=d['topic']), 991 + i) for i, d in enumerate(qs.TAHTA)]
for d in qs.TAHTA:
    for x in qs.verify(d, run_java): err('tahta', d['q'][:60], x)
TAHTA = [{k: v for k, v in d.items() if k != 'chk'} for d in TAHTA]

DESEN_TEST = [qs.shuffled(d, 613 + i * 37) for i, d in enumerate(final_sorular.DESEN_TEST)]
for d in final_sorular.DESEN_TEST:
    for x in qs.verify(d, run_java): err('desen testi', d['q'], x)
DESEN_TEST = [{k: v for k, v in d.items() if k != 'chk'} for d in DESEN_TEST]

# Karma sınav: 1 desen (4 soru, 20) + bütün konular: 8'i tanım testi (40), 2'si kod tamamlama (40). sec: bölüm başlığı (assets/app.js)
KONULAR = [['kalitim'], ['kapsulleme'], ['soyutlama'], ['polimorfizm'], ['soyut', 'arayuz', 'karsilastirma'], ['generic'], ['exception'], ['koleksiyon'], ['uml'], ['spring']]
def karma(alt, kodlu, seed, used):
    r = random.Random(seed); sel = [dict(q, sec='desen') for q in DESEN_TEST if q['alt'] == alt]
    def al(sec, konu, uygun):
        q = r.choice([q for t in konu for q in TQ[t] if uygun(q) and id(q) not in used]); used.add(id(q)); return dict(q, sec=sec)
    sel += [al('tanim', k, lambda q: q['type'] == 'mc' and 'code' not in q) for k in KONULAR if k[0] not in kodlu]
    sel += [al('kod', k, lambda q: q['type'] == 'code') for k in KONULAR if k[0] in kodlu]
    assert len(sel) == 14
    return sel
used = set()
EXAMS = [
    {'id': 'tahta', 'title': 'Temel kurallar', 'group': 'hoca', 'mode': 'practice', 'featured': True,
     'desc': 'Final tahtasındaki 8 başlığın temel kuralları.', 'questions': TAHTA},
    {'id': 'desenler', 'title': '5 desen çalışma testi', 'group': 'hoca', 'mode': 'practice', 'featured': True,
     'desc': 'Factory, Observer, Strategy, Singleton, Builder: nedir, ne yapar, nerede kullanılır.', 'questions': DESEN_TEST},
    {'id': 'karma1', 'title': 'Genel sınav 1', 'desc': 'Bütün konular + 1 desen: 20 desen, 40 tanım, 40 kod.', 'questions': karma('factory', ['kalitim', 'generic'], 1, used)},
    {'id': 'karma2', 'title': 'Genel sınav 2', 'desc': 'Bütün konular + 1 desen: 20 desen, 40 tanım, 40 kod.', 'questions': karma('observer', ['soyut', 'exception'], 2, used)},
    {'id': 'karma3', 'title': 'Genel sınav 3', 'desc': 'Bütün konular + 1 desen: 20 desen, 40 tanım, 40 kod.', 'questions': karma('strategy', ['kapsulleme', 'koleksiyon'], 3, used)},
]
total = sum(len(v) for v in TQ.values()) + len(TAHTA) + len(DESEN_TEST)
course = {
    'id': 'mbp205', 'lang': 'java', 'storeKey': 'mbp205-best', 'themeKey': 'mbp205-theme',
    'points': {'mc': 5, 'fill': 5, 'code': 20},
    'sinav': {'konular': KONULAR, 'kod': 2, 'desen': 'desenler', 'count': 14},
    'randomTitle': 'Rastgele genel sınav',
    'randomDesc': 'Bütün konular + 1 desen: 20 desen, 40 tanım, 40 kod. Az gördüğün sorular önce gelir.',
    'reviewTitle': 'Konular',
    'reviewLead': 'Başlığa dokun, konu açılsın. Örnekler derste yazdığımız kodlardan; hepsi derlenip çalıştırılarak kontrol edildi.',
    'testLead': '%d soru. Önce **Temel kurallar** ve **5 desen çalışma testi**ni çöz, sonra konu testleri ve genel sınavlarla devam et.' % total,
    'hocaTitle': 'Buradan başla',
    'hocaNote': 'Bütün konuların temel kuralları ve 5 tasarım deseni. Her soru anında kontrol edilir.',
    'codeDesc': 'extends, implements, super, abstract ve @Override kalıplarını boşluk doldurarak tekrar et.',
    'trapsLead': 'Sınavda en çok karıştırılan noktalar.',
}
EXAM_FORMAT = []  # final biçimi belli olunca: [{'range','what','big','small'}] ve course'a 'formatTitle'
J = lambda x: json.dumps(x, ensure_ascii=False, indent=1)
dest = os.path.join(HERE, '..')
open(os.path.join(dest, 'content.js'), 'w', encoding='utf8').write(
    '/* MBP205 Nesne Tabanlı Programlama II · konu özetleri. tools/build.py ile üretildi. */\n'
    'window.COURSE = ' + J(course) + ';\nwindow.EXAM_FORMAT = ' + J(EXAM_FORMAT) + ';\nwindow.TRAPS = ' + J(TRAPS) +
    ';\nwindow.TOPICS = ' + J(TOPICS) + ';\nwindow.TOPIC_RULES = ' + J(TOPIC_RULES) + ';\n')
open(os.path.join(dest, 'questions.js'), 'w', encoding='utf8').write(
    '/* MBP205 test soruları. tools/build.py ile üretildi. */\nwindow.EXAMS = ' + J(EXAMS) + ';\nwindow.TOPIC_QUESTIONS = ' + J(TQ) + ';\nwindow.EXTRA_CODE = [];\n')
open(os.path.join(dest, 'yazili-data.js'), 'w', encoding='utf8').write(
    '/* MBP205 yazılı prova: açık uçlu sorular, anahtar kavramlar, model cevaplar. tools/build.py ile üretildi. */\nwindow.YAZILI = ' +
    J({'slots': yazili.SLOTS, 'sorular': yazili.S, 'denemeler': final_yazili.DENEMELER, 'calisma': final_yazili.CALISMA, 'kalip': final_yazili.KALIP, 'konu': final_yazili.KONU}) + ';\n')
print('hata', bad, '| konu soruları', {t: len(TQ[t]) for t in tids}, '| tahta', len(TAHTA), '| yazılı', len(yazili.S),
      '| tür', Counter(q['type'] for v in TQ.values() for q in v), '| doğru şık', Counter(q['a'] for v in TQ.values() for q in v if q['type'] == 'mc'))
json.dump({SURUM: _cache}, open(CACHE, 'w', encoding='utf8'), ensure_ascii=False)
sys.exit(1 if bad else 0)
