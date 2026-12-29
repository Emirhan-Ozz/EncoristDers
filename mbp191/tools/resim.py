"""python mbp191/tools/resim.py  →  mbp191/resim/<tema>/*.svg
Şablonların resimleri. Hepsi burada çizilir, dışarıdan fotoğraf alınmaz. Çizimler 200×200 kutudadır; ürün resmi 300×240, kapak 1200×500."""
from pathlib import Path

HEDEF = Path(__file__).resolve().parents[1] / 'resim'
C = lambda x, y, r, f, ek='': f"<circle cx='{x}' cy='{y}' r='{r}' fill='{f}' {ek}/>"
E = lambda x, y, a, b, f, ek='': f"<ellipse cx='{x}' cy='{y}' rx='{a}' ry='{b}' fill='{f}' {ek}/>"
Y = lambda d, f, ek='': f"<path d='{d}' fill='{f}' {ek}/>"
S = lambda d, c, w=5: f"<path d='{d}' fill='none' stroke='{c}' stroke-width='{w}' stroke-linecap='round' stroke-linejoin='round'/>"
D = lambda x, y, w, h, f, r=0, ek='': f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='{r}' fill='{f}' {ek}/>"
G = lambda ic, t: f"<g transform='{t}'>{ic}</g>"


def kitap(kapak, sirt, motif):
    return D(48, 24, 110, 152, '#f4ead8', 5) + D(42, 20, 110, 152, kapak, 6) + D(42, 20, 16, 152, sirt, 6) + motif


def saksi(renk, koyu):
    return Y('M62 132h76l-9 48a8 8 0 0 1-8 7H79a8 8 0 0 1-8-7z', renk) + D(56, 122, 88, 18, koyu, 5)


def yaprak(x, y, a, b, f='#3f8f56', d='#2f7244'):  # x,y dibi, a boy, b açı
    return G(Y(f'M0 0C{-a * .42} {-a * .3} {-a * .34} {-a * .82} 0 {-a}C{a * .34} {-a * .82} {a * .42} {-a * .3} 0 0z', f) + S(f'M0 0V{-a * .8}', d, 3), f'translate({x} {y}) rotate({b})')


yuz = lambda x1, x2, y, r=6: C(x1, y, r, '#2b2320') + C(x2, y, r, '#2b2320') + C(x1 + 2, y - 2, 2, '#fff') + C(x2 + 2, y - 2, 2, '#fff')
simit_susam = ''.join(f"<ellipse cx='{x}' cy='{y}' rx='4.5' ry='2.6' fill='#f8e3b4' transform='rotate({a} {x} {y})'/>" for x, y, a in
                      [(100, 36, 0), (130, 44, 40), (154, 66, 70), (163, 98, 95), (154, 132, 120), (130, 156, 150), (100, 164, 5), (69, 156, 30), (46, 133, 60), (37, 100, 90), (46, 68, 120), (70, 45, 150), (114, 52, 60), (146, 86, 10), (143, 116, 45), (114, 148, 80), (84, 149, 20), (56, 114, 0), (56, 84, 60), (85, 51, 100)])

CIZIM = {
 'firin': dict(zemin=('#e9c79c', '#c98f58'), koyu=('#241711', '#6b4326'), l={
  'kruvasan': E(100, 152, 78, 14, '#7a4a22', "opacity='.28'") + Y('M22 128C18 74 58 34 104 36c44 2 76 36 74 84-1 14-18 18-24 6-8-17-26-28-50-28-26 0-42 12-50 32-6 14-30 14-32-2z', '#dc9342') +
              Y('M60 56c-14 14-16 40-6 74 6-14 14-24 26-29C70 86 64 72 60 56zM104 36c-12 16-14 40-10 62 14-1 24 0 34 5 4-24-6-50-24-67zM150 58c-2 18-8 36-12 50 8 5 13 11 16 18 6 12 23 8 24-6 0-26-10-47-28-62z', '#c2762c') +
              S('M40 84c6-16 16-27 28-34M88 44c10-3 20-3 28-1M160 82c4 8 6 16 6 24', '#f3bd77', 6),
  'cheesecake': E(100, 148, 86, 26, '#fff') + E(100, 146, 66, 18, '#e8e4de') + Y('M44 88v46c0 14 25 24 56 24s56-10 56-24V88z', '#f0c98a') + Y('M44 88v20c10 10 16-2 26 6s16 8 28 2 18 4 28-2 18 0 30-10V88z', '#a65a22') +
                E(100, 88, 56, 23, '#7c3d15') + E(96, 84, 40, 14, '#94501f'),
  'kahve': C(100, 104, 84, '#f3ede4') + C(100, 104, 70, '#e3d9cb') + D(150, 92, 42, 24, '#6d3b1f', 12) + C(100, 104, 56, '#7b4526') + C(100, 104, 46, '#a9693a') +
           Y('M100 136c-30-20-36-36-28-46 8-9 22-6 28 6 6-12 20-15 28-6 8 10 2 26-28 46z', '#f6e6cf') + Y('M100 122c-16-11-19-20-15-25 5-5 12-3 15 4 3-7 10-9 15-4 4 5 1 14-15 25z', '#a9693a'),
  'simit': f"<circle cx='100' cy='100' r='53' fill='none' stroke='#8c4a1b' stroke-width='38'/><circle cx='100' cy='98' r='53' fill='none' stroke='#c67a33' stroke-width='32'/>" + simit_susam}),
 'kitap': dict(zemin=('#cfdcea', '#8fa9c6'), koyu=('#131c2b', '#3b557a'), l={
  'roman': kitap('#b8433f', '#8f2f2d', Y('M105 116c-26-18-32-32-25-42 8-9 20-6 25 5 5-11 17-14 25-5 7 10 1 24-25 42z', '#f6d9c9') + D(74, 136, 62, 7, '#f6d9c9', 3)),
  'polisiye': kitap('#2a3a55', '#1a263a', "<circle cx='98' cy='82' r='24' fill='#9fc0e2' fill-opacity='.35' stroke='#e8c15a' stroke-width='9'/>" + S('M116 101l20 22', '#e8c15a', 11) + D(74, 142, 62, 7, '#e8c15a', 3)),
  'siir': kitap('#4d8a6a', '#376b50', S('M78 126C90 90 108 66 138 50', '#f2ecd8', 5) + Y('M88 108c-6-30 14-56 50-60-4 32-20 56-50 60z', '#f2ecd8') + D(74, 142, 62, 7, '#f2ecd8', 3)),
  'cocuk': kitap('#e7a83a', '#c08322', Y('M105 50l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z', '#fff4d6') + D(74, 142, 62, 7, '#fff4d6', 3))}),
 'saksi': dict(zemin=('#dcebd6', '#9cc3a0'), koyu=('#122118', '#3d6e4e'), l={
  'monstera': S('M100 124V70M100 124L62 84M100 124l38-42', '#2f7244', 5) + yaprak(100, 92, 78, 0) + yaprak(70, 98, 68, -48, '#4ba067') + yaprak(130, 98, 70, 46, '#56ab71') + yaprak(84, 122, 48, -78, '#2f7f4a') + yaprak(118, 122, 48, 76, '#2f7f4a') + saksi('#d0744a', '#b45f39'),
  'kaktus': D(78, 30, 44, 100, '#4c9a63', 22) + S('M52 66v16a16 16 0 0 0 16 16h16M150 52v18a16 16 0 0 1-16 16h-16', '#4c9a63', 19) + S('M92 46v72M108 46v72', '#8fcf9c', 3) + C(100, 28, 11, '#ef7fa0') + C(100, 28, 4.5, '#ffd76a') + saksi('#e9e2d6', '#d2c8b8'),
  'orkide': S('M100 126C92 88 104 56 134 36M100 126c4-24 0-44-20-62', '#5c8f4e', 5) + ''.join(G(''.join(G(E(0, -13, 9, 13, '#e59ad1'), f'rotate({a})') for a in range(0, 360, 72)) + C(0, 0, 6, '#f8d54e'), f'translate({x} {y}) scale({s})') for x, y, s in [(134, 38, 1.15), (108, 62, 1), (78, 60, 1.05), (112, 98, .8)]) + yaprak(94, 126, 46, -64) + yaprak(106, 126, 46, 62) + saksi('#5a7fb0', '#466894'),
  'sukulent': ''.join(yaprak(100, 122, 62, a, '#7fc0a2', '#5fa386') for a in (-82, 82, -56, 56)) + ''.join(yaprak(100, 122, 72, a, '#98d2b6', '#74b899') for a in (-30, 30)) + yaprak(100, 122, 78, 0, '#b4e2cb', '#8accab') + saksi('#8b6fae', '#735894')}),
 'rota': dict(zemin=('#bfe1ee', '#6fb3cf'), koyu=('#0c2230', '#2f7592'), l={
  'kapadokya': C(152, 48, 18, '#ffd97a') + Y('M10 176l26-70 14 22 18-46 24 62 16-28 22 36 18-26 42 50z', '#c9966a') + Y('M10 176l30-34 26 34zM96 176l26-26 24 26z', '#b07f55') + Y('M58 52a34 34 0 0 1 68 0c0 20-20 34-26 46H84c-6-12-26-26-26-46z', '#e5533d') + Y('M80 52c0-18 4-30 12-34 8 4 12 16 12 34 0 18-4 32-8 46h-8c-4-14-8-28-8-46z', '#ffe2b0') + D(83, 104, 18, 13, '#7a4a22', 3),
  'deniz': C(146, 56, 24, '#ffd45e') + Y('M8 118q23-16 46 0t46 0 46 0 46 0v62H8z', '#2f8fc0') + Y('M8 142q23-14 46 0t46 0 46 0 46 0v38H8z', '#1f6f9e') + Y('M62 112h78l-14 22H78z', '#fff') + D(98, 44, 5, 68, '#7a4a22') + Y('M94 48v58H56zM107 58v48h34z', '#f5f1e6'),
  'dag': Y('M6 172l62-112 34 60 24-38 68 90z', '#5c7f8e') + Y('M68 60l22 39-13 9-10-8-9 10-14-5zM126 82l19 25-13 5-7-6-8 6-7-5z', '#fff') + Y('M6 172c30-22 60-22 94-10s64 6 94-6v24H6z', '#4d8a5c') + Y('M44 164l13-34 13 34zM150 166l12-32 12 32z', '#2f6a42') + C(40, 48, 15, '#ffd97a'),
  'kule': C(48, 58, 18, '#ffd97a') + D(78, 86, 46, 90, '#d9c3a0', 3) + D(72, 78, 58, 14, '#bfa57c', 3) + D(82, 56, 38, 24, '#d9c3a0') + Y('M76 58L101 14l25 44z', '#5a7fb0') + ''.join(D(x, y, 9, 16, '#5b4630', 4) for x, y in [(89, 104), (106, 104), (89, 132), (106, 132), (97, 61)]) + D(14, 176, 172, 8, '#7fae8a', 4) + D(24, 132, 40, 44, '#e9ddc8', 3) + Y('M18 134l26-20 26 20z', '#c4553f') + D(138, 124, 42, 52, '#e9ddc8', 3) + Y('M132 126l27-22 27 22z', '#c4553f')}),
 'pati': dict(zemin=('#ffe1cf', '#f3ab8b'), koyu=('#2a1916', '#a2593f'), l={
  'kopek': Y('M50 60C24 56 16 92 26 124c8 16 26 10 30-6zM150 60c26-4 34 32 24 64-8 16-26 10-30-6z', '#8a5632') + E(100, 104, 58, 60, '#c98a55') + E(100, 128, 32, 28, '#f7e6d4') + yuz(78, 122, 92) + E(100, 116, 11, 8, '#2b2320') + S('M100 124v10M86 134q14 12 28 0', '#2b2320', 4) + Y('M92 141h16v10a8 8 0 0 1-16 0z', '#ef7f8d'),
  'kedi': Y('M46 100L44 34l38 26zM154 100l2-66-38 26z', '#6f7784') + Y('M54 78l-1-28 20 14zM146 78l1-28-20 14z', '#f3b2b8') + E(100, 108, 60, 54, '#8b94a2') + yuz(77, 123, 100, 8) + Y('M92 118h16l-8 9z', '#f08a96') + S('M100 127v7M86 138q7 5 14-4 7 9 14 4', '#2b2320', 3.5) + S('M30 112l28 5M32 134l27-7M170 112l-28 5M168 134l-27-7', '#eef1f5', 3),
  'kus': S('M20 168h160', '#8a5632', 9) + S('M92 150v16M112 150v16', '#d98a2e', 5) + Y('M52 104c0-36 22-62 54-62 30 0 48 22 48 50 0 36-22 62-54 62-30 0-48-20-48-50z', '#4c9fd6') + Y('M62 104c6 34 28 50 54 48-34 12-60-14-54-48z', '#357fb3') + Y('M96 82c26 0 44 14 44 34-22 10-46-4-44-34z', '#7fc4ef') + yuz(126, 126, 74, 7) + Y('M150 78l26 8-24 10z', '#f3a83a') + E(120, 128, 18, 20, '#fff', "opacity='.35'"),
  'tavsan': E(76, 48, 14, 40, '#f6f1ec', "transform='rotate(-8 76 48)'") + E(124, 48, 14, 40, '#f6f1ec', "transform='rotate(8 124 48)'") + E(76, 50, 7, 28, '#f3b2b8', "transform='rotate(-8 76 50)'") + E(124, 50, 7, 28, '#f3b2b8', "transform='rotate(8 124 50)'") + E(100, 122, 54, 50, '#f6f1ec') + yuz(78, 122, 114) + Y('M92 126h16l-8 8z', '#f08a96') + D(93, 143, 14, 13, '#fff', 3, "stroke='#d8cfc6' stroke-width='2'") + S('M86 141q14 7 28 0', '#2b2320', 3) + C(64, 132, 8, '#f8cdd0') + C(136, 132, 8, '#f8cdd0')}),
 'spor': dict(zemin=('#d8d3f2', '#9d92d6'), koyu=('#15122b', '#5446a8'), l={
  'dambil': G(D(50, 90, 100, 20, '#aeb4c2', 5) + D(28, 56, 24, 88, '#2f3344', 8) + D(148, 56, 24, 88, '#2f3344', 8) + D(10, 72, 20, 56, '#454b61', 7) + D(170, 72, 20, 56, '#454b61', 7) + D(33, 64, 5, 72, '#6d5fd0', 2) + D(162, 64, 5, 72, '#6d5fd0', 2), 'rotate(-24 100 100)'),
  'kettlebell': "<path d='M70 76C62 30 138 30 130 76' fill='none' stroke='#454b61' stroke-width='17' stroke-linecap='round'/>" + C(100, 120, 54, '#2f3344') + C(100, 120, 28, '#6d5fd0') + D(82, 114, 36, 11, '#fff', 4) + D(66, 164, 68, 12, '#454b61', 6) + S('M62 100q6-14 18-20', '#6b728c', 6),
  'yoga': D(14, 160, 172, 14, '#e2688c', 7) + C(100, 44, 19, '#e9b58c') + Y('M80 34q20-24 40 0l-4 6H84z', '#5b3a29') + Y('M76 76q24-14 48 0l6 56H70z', '#6d5fd0') + S('M80 82l-30 44M120 82l30 44', '#e9b58c', 12) + Y('M36 158c0-20 40-30 64-30s64 10 64 30c0 8-30 4-64 4s-64 4-64-4z', '#383052') + S('M70 150q30 12 60 0', '#544a78', 4),
  'top': C(100, 104, 72, '#e2688c') + Y('M100 32c30 20 42 48 42 72s-12 52-42 72c-30-20-42-48-42-72s12-52 42-72z', '#ee86a5') + S('M29 96q71 30 142 0M30 118q70 28 140 0', '#c64e74', 4) + E(74, 66, 16, 10, '#fff', "opacity='.5' transform='rotate(-32 74 66)'")}),
}
IKILI = {'firin': [('kahvalti', 'kahve', 'kruvasan'), ('tatli', 'cheesecake', 'kahve')], 'kitap': [('set1', 'roman', 'siir'), ('set2', 'polisiye', 'cocuk')], 'saksi': [('ikili1', 'kaktus', 'sukulent'), ('ikili2', 'monstera', 'orkide')],
         'rota': [('kapadokya-dag', 'kapadokya', 'dag'), ('deniz-kule', 'deniz', 'kule')], 'pati': [('kopek-kedi', 'kopek', 'kedi'), ('kus-tavsan', 'kus', 'tavsan')], 'spor': [('guc', 'dambil', 'kettlebell'), ('esneklik', 'yoga', 'top')]}


def svg(w, h, renk, ic, yatay=False):
    g = "x1='0' y1='0' x2='1' y2='.15'" if yatay else "x1='0' y1='0' x2='.6' y2='1'"
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}'><defs><linearGradient id='z' {g}><stop offset='{.35 if yatay else 0}' stop-color='{renk[0]}'/><stop offset='1' stop-color='{renk[1]}'/></linearGradient></defs>"
            f"<rect width='{w}' height='{h}' fill='url(#z)'/>{ic}</svg>\n")


def yaz():
    n = 0
    for tema, t in CIZIM.items():
        k = HEDEF / tema; k.mkdir(parents=True, exist_ok=True); L = t['l']; ad = list(L)
        dos = {a: svg(300, 240, t['zemin'], E(150, 214, 92, 10, '#000', "opacity='.12'") + G(c, 'translate(56 24) scale(.94)')) for a, c in L.items()}
        for a, b, c in IKILI[tema]:
            dos[a] = svg(300, 240, t['zemin'][::-1], G(L[b], 'translate(8 20) scale(.74)') + G(L[c], 'translate(138 74) scale(.76)'))
        isik = ''.join(C(x, y, r, '#fff', f"opacity='{o}'") for x, y, r, o in [(690, 90, 60, .05), (1120, 70, 90, .07), (800, 430, 110, .05), (1010, 250, 230, .06)])
        dos['kapak'] = svg(1200, 500, t['koyu'], isik + G(L[ad[2]], 'translate(890 30) scale(1.25)') + G(L[ad[1]], 'translate(700 60) scale(.95)') + G(L[ad[3]], 'translate(690 275) scale(.9)') + G(L[ad[0]], 'translate(880 235) scale(1.3)'), True)
        dos['zemin'] = svg(1200, 500, t['koyu'], isik + G(L[ad[0]], 'translate(960 260) scale(1.1)') + G(L[ad[1]], 'translate(985 35) scale(.95)') + G(L[ad[2]], 'translate(35 40) scale(.95)') + G(L[ad[3]], 'translate(25 275) scale(1)'), True)  # yazısı ortada olan banner
        for a, s in dos.items():
            (k / f'{a}.svg').write_text(s, encoding='utf-8', newline='\n'); n += 1
    print(n, 'resim')


if __name__ == '__main__':
    yaz()
