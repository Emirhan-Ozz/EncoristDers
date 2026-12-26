"""Şıkları sayıya, ifadeye, aralığa ya da kümeye çevirip kontrol ifadesiyle karşılaştırır.
kontrol: 'E:ifade' (x, y, a, b içinde özdeşlik), 'K:koşul' (x için çözüm bölgesi), True/False veren Python ifadesi (metin şıklar)
ya da sayı/küme veren Python ifadesi. Doğru şık (ilk) tutmalı, yanlış şıklar tutmamalı."""
import math, random, re, statistics, itertools
from fractions import Fraction as Fr

NS = {k: getattr(math, k) for k in ('sqrt', 'pi', 'gcd', 'lcm', 'factorial', 'comb', 'perm', 'prod', 'inf')}
NS.update(Fr=Fr, C=math.comb, P=math.perm, f_=math.factorial, it=itertools, st=statistics, abs=abs, re=re,
          sind=lambda d: math.sin(math.radians(d)), cosd=lambda d: math.cos(math.radians(d)), tand=lambda d: math.tan(math.radians(d)),
          asal=lambda n: n > 1 and all(n % k for k in range(2, int(n ** .5) + 1)),
          kok=lambda a, b, c: sorted([(-b - math.sqrt(b * b - 4 * a * c)) / (2 * a), (-b + math.sqrt(b * b - 4 * a * c)) / (2 * a)]),
          say=lambda s: sum(1 for _ in s), cbrt=math.cbrt)

def py(t):
    t = t.strip().replace('−', '-')
    if re.fullmatch(r'%?-?\d{1,3}(\.\d{3})+( ?[a-zA-Zçğıöşü²]+)?', t): t = t.replace('.', '')
    t = re.sub(r'^%', '', t)
    t = re.sub(r'\s*\\deg', '', t)
    t = re.sub(r'\\text\{\s*veya\s*\}', ' or ', t)
    t = re.sub(r'(?<=\d)\s*(TL|gün|saat|km|kg|m|cm|kişi|yıl|puan|kat)$', '', t)
    t = re.sub(r'^y=|=0$', '', t)
    for _ in range(4):
        t = re.sub(r'\\frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}', r'((\1)/(\2))', t)
        t = re.sub(r'\\sqrt\[3\]\{([^{}]*)\}', r'cbrt(\1)', t)
        t = re.sub(r'\\sqrt\{([^{}]*)\}', r'sqrt(\1)', t)
    t = re.sub(r'\^\{([^{}]*)\}', r'**(\1)', t).replace('^', '**')
    t = t.replace('\\pi', 'pi').replace('\\cdot', '*').replace('\\le', '<=').replace('\\ge', '>=').replace('\\infty', 'inf')
    t = re.sub(r'(?<=\d),(?=\d)', '.', t)
    t = re.sub(r'\|([^|]*)\|', r'abs(\1)', t)
    for ad, k in (('abs', 'Ⓐ'), ('sqrt', 'Ⓢ'), ('cbrt', 'Ⓒ'), ('pi', 'Π'), (' or ', '∨')): t = t.replace(ad, k)
    t = re.sub(r'(?<=[\dxyab)Π])\s*(?=[ⒶⓈⒸΠxyab(])', '*', t)
    for ad, k in (('abs', 'Ⓐ'), ('sqrt', 'Ⓢ'), ('cbrt', 'Ⓒ'), ('pi', 'Π'), (' or ', '∨')): t = t.replace(k, ad)
    return t

def kume(o):
    o = o.strip()
    if o == r'\emptyset': return frozenset()
    if o == r'\R': return 'R'
    m = re.fullmatch(r'\\\{(.*)\\\}', o)
    if not m: return None
    return frozenset(e if re.search(r'[a-z]', e) else float(eval(py(e), dict(NS))) for e in map(str.strip, m[1].split(', ')))

def bolge(o):
    o = o.strip(); parcalar = [p.strip() for p in o.split(r'\cup')]
    if all(re.fullmatch(r'[\[(].*, .*[\])]', p) for p in parcalar):
        L = []
        for p in parcalar:
            a, b = (eval(py(u), dict(NS)) for u in p[1:-1].split(', '))
            L.append((a, b, p[0] == '[', p[-1] == ']'))
        return lambda x: any((a < x or k and a == x) and (x < b or l and x == b) for a, b, k, l in L)
    if o == r'\R': return lambda x: True
    if o == r'\emptyset': return lambda x: False
    e = compile(py(o), o, 'eval')
    return lambda x: bool(eval(e, dict(NS, x=x)))

XS = [k / 4 for k in range(-120, 121)]
R = random.Random(5)
NK = [dict(x=R.uniform(-3, 2.9), y=R.uniform(1, 4), a=R.uniform(1, 4), b=R.uniform(-4, -1)) for _ in range(6)]

def ayni(u, v): return abs(u - v) < 1e-6 * max(1, abs(v))

def denetle(opts, kontrol):
    """None: tamam; metin: hata"""
    if kontrol.startswith('E:'):
        h = [eval(kontrol[2:], dict(NS, **n)) for n in NK]
        tut = [all(ayni(eval(py(o), dict(NS, **n)), v) for n, v in zip(NK, h)) for o in opts]
    elif kontrol.startswith('K:'):
        h = [bool(eval(kontrol[2:], dict(NS, x=x))) for x in XS]
        tut = [[bolge(o)(x) for x in XS] == h for o in opts]
    else:
        v = eval(kontrol, dict(NS))
        if isinstance(v, bool): return None if v else 'kontrol False'
        if isinstance(v, (set, frozenset)):
            v = frozenset(e if isinstance(e, str) else float(e) for e in v)
            tut = [kume(o) == v for o in opts]
        else:
            tut = [ayni(float(eval(py(o), dict(NS))), float(v)) for o in opts]
    return None if tut == [True] + [False] * 4 else f'tutanlar {tut}'
