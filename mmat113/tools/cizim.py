"""Küçük SVG çizimleri. Renkler tema değişkenlerinden gelir; açık ve koyu temada kendiliğinden uyar."""
A, M, X, R, S = 'var(--accent)', 'var(--muted)', 'var(--text)', 'var(--rose)', 'var(--surface-2)'

def tr(v):
    return (f'{v:g}').replace('.', ',').replace('-', '−')

def svg(w, h, ic, ad):
    return f'<svg viewBox="0 0 {w} {h}" role="img" aria-label="{ad}">{ic}</svg>'

def yazi(x, y, t, boy=15, renk=X, yer='middle', ek=''):
    return f'<text x="{x:g}" y="{y:g}" font-size="{boy}" fill="{renk}" text-anchor="{yer}"{ek}>{t}</text>'

def venn(a='A', b='B', sa='', o='', sb='', dis='', boya='', E=False):
    """boya: 'a','o','b' bölgelerinden boyanacaklar (ör. 'ao')."""
    c1, c2, r, w, h = (118, 92), (188, 92), 62, 306, 184
    import hashlib
    kid = 'v' + hashlib.md5(repr((a, b, sa, o, sb, dis, boya, E)).encode()).hexdigest()[:6]
    ic = ''
    d = f'M153 {92 - 51.18:.2f}A{r} {r} 0 0 1 153 {92 + 51.18:.2f}A{r} {r} 0 0 1 153 {92 - 51.18:.2f}z'
    sol = f'M153 {92 - 51.18:.2f}A{r} {r} 0 1 0 153 {92 + 51.18:.2f}A{r} {r} 0 0 1 153 {92 - 51.18:.2f}z'
    sag = f'M153 {92 - 51.18:.2f}A{r} {r} 0 1 1 153 {92 + 51.18:.2f}A{r} {r} 0 0 0 153 {92 - 51.18:.2f}z'
    for k, p in (('a', sol), ('o', d), ('b', sag)):
        if k in boya: ic += f'<path d="{p}" fill="{A}" fill-opacity=".38"/>'
    ic += ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{c}" stroke-width="2.5"/>' for (x, y), c in ((c1, A), (c2, R)))
    if E: ic += f'<rect x="8" y="6" width="290" height="172" rx="12" fill="none" stroke="{M}" stroke-width="2"/>' + yazi(24, 28, 'E', 16, M)
    ic += yazi(70, 34, a, 17, A) + yazi(236, 34, b, 17, R)
    for x, t in ((88, sa), (153, o), (218, sb)):
        ic += yazi(x, 98, t, 17)
    if dis != '': ic += yazi(276, 166, dis, 17)
    return svg(w, h, ic, f'{a} ve {b} kümelerinin Venn şeması')

def sutun(et, d, birim='', baslik='', bitisik=False, deger=False):
    n, w, h, x0, y0 = len(et), 360, 210, 40, 170
    mx = max(d); en = (w - x0 - 10) / n
    adim = next(k for k in (1, 2, 5, 10, 20, 50, 100) if mx / k <= 6)
    ust = adim * -(-mx // adim)
    ic = ''
    for k in range(0, int(ust) + 1, adim):
        y = y0 - 140 * k / ust
        ic += f'<path d="M{x0} {y:.1f}H{w - 6}" stroke="{M}" stroke-opacity=".28"/>' + yazi(x0 - 8, y + 5, k, 13, M, 'end')
    for i, (e, v) in enumerate(zip(et, d)):
        bos = 1 if bitisik else en * .18
        hh = 140 * v / ust
        ic += f'<rect x="{x0 + i * en + bos:.1f}" y="{y0 - hh:.1f}" width="{en - 2 * bos:.1f}" height="{hh:.1f}" rx="{0 if bitisik else 4}" fill="{A}" fill-opacity=".78"/>'
        if deger: ic += yazi(x0 + (i + .5) * en, y0 - hh - 5, v, 13)
        ic += yazi(x0 + (i + .5) * en, y0 + 20, e, 13 if n < 7 else 11.5)
    ic += yazi(x0 - 30, 16, birim, 13, M, 'start') + (yazi((w + x0) / 2, 206, baslik, 13, M) if baslik else '')
    return svg(w, h, ic, 'Sütun grafiği: ' + ', '.join(f'{e} {v}' for e, v in zip(et, d)))

def cizgi(et, d, birim=''):
    n, w, h, x0, y0 = len(et), 360, 200, 40, 164
    mx = max(d); adim = next(k for k in (1, 2, 5, 10, 20, 50, 100) if mx / k <= 6); ust = adim * -(-mx // adim)
    ic = ''
    for k in range(0, int(ust) + 1, adim):
        y = y0 - 138 * k / ust
        ic += f'<path d="M{x0} {y:.1f}H{w - 6}" stroke="{M}" stroke-opacity=".28"/>' + yazi(x0 - 8, y + 5, k, 13, M, 'end')
    P = [(x0 + 24 + i * (w - x0 - 56) / (n - 1), y0 - 138 * v / ust) for i, v in enumerate(d)]
    ic += f'<path d="M{"L".join(f"{x:.1f} {y:.1f}" for x, y in P)}" fill="none" stroke="{A}" stroke-width="3" stroke-linejoin="round"/>'
    ic += ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="{A}"/>' + yazi(x, y0 + 20, e, 13) for (x, y), e in zip(P, et)) + yazi(10, 14, birim, 13, M, 'start')
    return svg(w, h, ic, 'Çizgi grafiği: ' + ', '.join(f'{e} {v}' for e, v in zip(et, d)))

def daire(et, aci, etiket=None):
    from math import sin, cos, radians
    ic, a = '', -90
    ton = [100, 62, 38, 20, 80]
    for i, (e, d) in enumerate(zip(et, aci)):
        b = a + d
        p = [(100 + 82 * cos(radians(t)), 96 + 82 * sin(radians(t))) for t in (a, b)]
        ic += f'<path d="M100 96L{p[0][0]:.1f} {p[0][1]:.1f}A82 82 0 {int(d > 180)} 1 {p[1][0]:.1f} {p[1][1]:.1f}z" fill="color-mix(in oklab, {A} {ton[i]}%, {S})" stroke="var(--surface)" stroke-width="2.5"/>'
        y = 44 + i * 30
        ic += f'<rect x="206" y="{y - 13}" width="16" height="16" rx="4" fill="color-mix(in oklab, {A} {ton[i]}%, {S})"/>' + yazi(230, y, f'{e}: {(etiket or [str(x) + "°" for x in aci])[i]}', 15, X, 'start')
        a = b
    return svg(360, 192, ic, 'Daire grafiği: ' + ', '.join(f'{e} {d}' for e, d in zip(et, etiket or [str(x) + ' derece' for x in aci])))

def eksen(x0, x1, y0, y1, egriler=(), noktalar=(), w=300, h=None):
    """egriler: (fonksiyon, renk) ya da ((f, a, b), renk). noktalar: (x, y, etiket, dx, dy)."""
    u = (w - 24) / (x1 - x0); h = h or round((y1 - y0) * u + 24)
    v = (h - 24) / (y1 - y0)
    X_ = lambda x: 12 + (x - x0) * u
    Y_ = lambda y: h - 12 - (y - y0) * v
    ic = ''.join(f'<path d="M{X_(i):.1f} 8V{h - 8}" stroke="{M}" stroke-opacity=".16"/>' for i in range(x0, x1 + 1) if i)
    ic += ''.join(f'<path d="M8 {Y_(j):.1f}H{w - 8}" stroke="{M}" stroke-opacity=".16"/>' for j in range(y0, y1 + 1) if j)
    ic += f'<path d="M6 {Y_(0):.1f}H{w - 6}M{X_(0):.1f} {h - 6}V6" stroke="{M}" stroke-width="2"/>' + yazi(w - 10, Y_(0) - 8, 'x', 15, M) + yazi(X_(0) + 13, 18, 'y', 15, M)
    for f, r in egriler:
        a, b = x0, x1
        if isinstance(f, tuple): f, a, b = f
        parca, L = [], []
        for i in range(161):
            x = a + (b - a) * i / 160; y = f(x)
            if y0 <= y <= y1: L.append(f'{X_(x):.1f} {Y_(y):.1f}')
            elif L: parca.append(L); L = []
        parca.append(L)
        ic += ''.join(f'<path d="M{"L".join(p)}" fill="none" stroke="{r}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' for p in parca if len(p) > 1)
    for x, y, t, dx, dy in noktalar:
        ic += f'<circle cx="{X_(x):.1f}" cy="{Y_(y):.1f}" r="5" fill="{X}"/>' + (yazi(X_(x) + dx, Y_(y) + dy, t, 14) if t else '')
    return svg(w, h, ic, 'Koordinat düzleminde grafik' + (': ' + ', '.join(t for *_, t, _, _ in noktalar if t) if noktalar else ''))

def ucgen(dik1, dik2, hip, aci='x', ters=False):
    """Dik üçgen: dik1 düşey, dik2 yatay kenar; açı sağ altta."""
    ic = f'<path d="M40 150H230L40 26z" fill="{A}" fill-opacity=".14" stroke="{A}" stroke-width="3" stroke-linejoin="round"/><path d="M40 134h16v16" fill="none" stroke="{M}" stroke-width="2"/><path d="M192 150A38 38 0 0 1 198 129" fill="none" stroke="{R}" stroke-width="3"/>'
    ic += yazi(174, 142, aci, 16, R) + yazi(24, 94, dik1, 16) + yazi(135, 172, dik2, 16) + yazi(146, 78, hip, 16)
    return svg(260, 184, ic, f'Dik üçgen: dik kenarlar {dik1} ve {dik2}, hipotenüs {hip}')

def aralik(a, b, ka, kb, x0=-5, x1=5):
    """Sayı doğrusunda aralık; ka/kb: uç dahil mi. a ya da b None ise ışın."""
    u = 300 / (x1 - x0); X_ = lambda x: 20 + (x - x0) * u
    ic = f'<path d="M8 34H332" stroke="{M}" stroke-width="2"/>' + ''.join(f'<path d="M{X_(i):.1f} 28v12" stroke="{M}" stroke-width="2"/>' + yazi(X_(i), 60, tr(i), 13, M) for i in range(x0, x1 + 1))
    s, e = (8 if a is None else X_(a)), (332 if b is None else X_(b))
    ic += f'<path d="M{s:.1f} 34H{e:.1f}" stroke="{A}" stroke-width="6"/>'
    for v, k in ((a, ka), (b, kb)):
        if v is not None: ic += f'<circle cx="{X_(v):.1f}" cy="34" r="7" fill="{A if k else "var(--surface)"}" stroke="{A}" stroke-width="3"/>'
    return svg(340, 70, ic, 'Sayı doğrusunda aralık')
