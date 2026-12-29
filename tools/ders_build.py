"""motor.js kullanan dersler için ortak derleyici (bnk297, mmat113).
Soru: {topic, q, opts (ilk şık doğru) | onc + dogru, exp, durum?, tablo?, svg?, why?}
Denetler, şıkları karıştırır, doğru cevabı A-E'ye eşit dağıtır, havuzu ortak sorusuz denemelere böler."""
import hashlib, json, random, re
from collections import Counter

ONCUL = ['Yalnız I', 'Yalnız II', 'Yalnız III', 'I ve II', 'I ve III', 'II ve III', 'I, II ve III']


def duz(s):
    return re.sub(r'\W+', ' ', str(s)).strip().lower()


def hazirla(Q, topics, seed, sabit=False):
    """Şıkları karıştırır ve her soruya kalıcı bir anahtar (k) verir. sabit=True: şık sırası sorudan gelir (a ile)."""
    rng = random.Random(seed)
    hatalar, out, gorulen = [], {t: [] for t in topics}, {}
    yer = []
    for n, q in enumerate(Q):
        ad = f"{q['topic']}#{n + 1}: {q['q'][:60]}"
        if q['topic'] not in out:
            hatalar.append('bilinmeyen konu ' + ad); continue
        if q.get('onc'):
            d = q['dogru']
            if d not in ONCUL or len(q['onc']) != 3:
                hatalar.append('öncül ' + ad); continue
            digerleri = [o for o in ONCUL if o != d]
            rng.shuffle(digerleri)
            sec = set(digerleri[:4]) | {d}
            opts = [o for o in ONCUL if o in sec]
            a = opts.index(d)
        else:
            opts = list(q['opts'])
            if len(opts) != 5 or len({duz(o) or o for o in opts}) != 5 and len(set(opts)) != 5:
                hatalar.append('şık sayısı ya da aynı şık ' + ad); continue
            if not yer:
                yer = list(range(5)) ; rng.shuffle(yer)
            a = yer.pop()
            kalan = opts[1:]
            rng.shuffle(kalan)
            opts = kalan[:a] + [q['opts'][0]] + kalan[a:]
        kimlik = json.dumps([q.get('durum'), q.get('tablo'), q.get('svg'), q['q'], q.get('onc')], ensure_ascii=False)
        if kimlik in gorulen:
            hatalar.append('tekrar ' + ad)
        gorulen[kimlik] = 1
        k = q['topic'] + '-' + hashlib.md5(kimlik.encode()).hexdigest()[:7]
        o = {'k': q.get('eski_k') or k}
        for alan in ('durum', 'tablo', 'svg', 'cap'):
            if q.get(alan): o[alan] = q[alan]
        o['q'] = q['q']
        if q.get('onc'): o['onc'] = q['onc']
        o['opts'], o['a'] = opts, a
        if max(len(re.sub(r'[$\\{}]|frac|sqrt|text', '', x)) for x in opts) <= 20: o['kisa'] = 1
        if not q.get('exp'): hatalar.append('açıklama yok ' + ad)
        o['exp'] = q['exp']
        if q.get('why'): o['why'] = {opts.index(x): y for x, y in q['why'].items()}
        out[q['topic']].append(o)
    ks = [o['k'] for l in out.values() for o in l]
    if len(ks) != len(set(ks)): hatalar.append('anahtar çakışması')
    return out, hatalar


def bol(out, n, seed):
    """Havuzu n denemeye böler: her denemede konular eşit oranda, ortak soru yok, sıra karışık ve aynı konu art arda gelmez."""
    rng = random.Random(seed)
    sira = []
    for t, l in out.items():
        l = l[:]; rng.shuffle(l)
        sira += [(t, o['k']) for o in l]
    den = [[] for _ in range(n)]
    for i, x in enumerate(sira): den[i % n].append(x)
    son = []
    for d in den:
        en = None
        for _ in range(400):
            rng.shuffle(d)
            c = sum(d[i][0] == d[i + 1][0] for i in range(len(d) - 1))
            if en is None or c < en[0]: en = (c, d[:])
            if c == 0: break
        son.append([k for _, k in en[1]])
    return son


def rapor(out):
    tum = [o for l in out.values() for o in l]
    normal = [o for o in tum if not o.get('onc') and not o.get('kisa')]
    uzun = sum(len(o['opts'][o['a']]) > max(len(x) for i, x in enumerate(o['opts']) if i != o['a']) for o in normal)
    cok = sum(len(o['opts'][o['a']]) > 1.35 * max(len(x) for i, x in enumerate(o['opts']) if i != o['a']) for o in normal)
    print('soru', len(tum), '| cevap yeri', dict(sorted(Counter(o['a'] for o in tum).items())),
          f'| doğru şık en uzun: {uzun}/{len(normal)}, belirgin uzun: {cok}')


def yaz(yol, **degerler):
    s = '\n'.join(f'window.{k} = {json.dumps(v, ensure_ascii=False, separators=(",", ":"))};' for k, v in degerler.items())
    with open(yol, 'w', encoding='utf-8', newline='\n') as f:
        f.write('/* Bu dosya tools/build.py ile üretilir; elle düzenleme. */\n' + s + '\n')
