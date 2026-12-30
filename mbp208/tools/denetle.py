"""python mbp208/tools/denetle.py → olası soruları, 30 uygulamayı ve özetteki örnek kodları gerçek Bash'te çalıştırır.
Olası sorularda doğru şık bütün denemelerden geçmeli, her yanlış şık en az birinde takılmalı.
Bash: MBP208_BASH ortam değişkeni, Git Bash ya da PATH. "hata: 0" olmalı."""
import os, re, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path
sys.dont_write_bytecode = True
sys.path[:0] = [str(Path(__file__).resolve().parent)]

GIT = Path('C:/Program Files/Git/usr/bin/bash.exe')
BASH = os.environ.get('MBP208_BASH') or (str(GIT) if GIT.exists() else shutil.which('bash'))


def kos(betik, girdi='', arg=(), once='', sure=5):
    """Betiği boş bir klasörde betik.sh olarak çalıştırır, normal çıktıyı döndürür. once: betikten önce aynı kabukta çalışır."""
    with tempfile.TemporaryDirectory(prefix='mbp208-') as k:
        (Path(k) / 'betik.sh').write_text(once.replace('\r', '') + ('\n' if once else '') + betik + '\n', encoding='utf-8', newline='\n')
        ortam = dict(os.environ, LC_ALL='C.UTF-8', PATH='/usr/bin' + os.pathsep + str(Path(BASH).parent) + os.pathsep + os.environ['PATH'])
        try:
            r = subprocess.run([BASH, '-c', 'ulimit -f 200 2>/dev/null; timeout %d bash betik.sh "$@" 2>/dev/null | head -c 4000' % sure, 'x', *arg], cwd=k, env=ortam,
                               input=girdi.encode(), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, timeout=sure + 25)
            return r.stdout.decode('utf-8', 'replace')
        finally:
            for f in Path(k).rglob('*'): os.chmod(f, 0o666 if f.is_file() else 0o777)


def sade(s): return '\n'.join(re.sub(r'\s+', ' ', x).strip() for x in s.strip().split('\n'))
def uyar(bek, cik): return sade(cik) == sade(bek) or re.fullmatch(bek, sade(cik)) is not None


# ---------- cron ----------
def alan(s, n):
    for p in s.split(','):
        p, _, adim = p.partition('/'); a, _, b = p.partition('-')
        if p == '*': a, b = 0, 99
        else: a, b = int(a), int(b or a)
        if a <= n <= b and (n - (0 if p == '*' else a)) % int(adim or 1) == 0: return True
    return False
def cron(satir, t):
    d, s, g, a, h = satir.split()[:5]; hg = t.isoweekday() % 7
    gun = alan(g, t.day) if h == '*' else alan(h, hg) if g == '*' else alan(g, t.day) or alan(h, hg)
    return alan(d, t.minute) and alan(s, t.hour) and alan(a, t.month) and gun
CRON = {
    66: lambda t: (t.hour, t.minute) == (3, 15), 67: lambda t: t.minute % 10 == 0,
    68: lambda t: (t.hour, t.minute) == (8, 0) and t.isoweekday() <= 5,
    69: lambda t: (t.day, t.hour, t.minute) == (1, 0, 30), 70: lambda t: t.minute == 0 and t.hour in (9, 17),
}
def dakikalar():
    from datetime import timedelta
    t = datetime(2027, 1, 1)
    while t < datetime(2027, 7, 1): yield t; t += timedelta(minutes=1)


def olasi_sina(o):
    hata, n = [], 0
    if o['no'] in CRON:
        T = list(dakikalar())
        for i, x in enumerate(o['opts']):
            ayni = all(cron(x, t) == CRON[o['no']](t) for t in T); n += 1
            if ayni != (i == o['a']): hata.append(f"S{o['no']} {'ABCD'[i]} cron: {x}")
        return hata, n
    if isinstance(o['sina'], str): return [], 0
    for i, x in enumerate(o['opts']):
        gecen = 0
        for d in o['sina']:
            kod = (d['yerine'] or o['kod']).replace('____', x)
            c = kos(kod + ('\n' + d['sonra'] if d['sonra'] else ''), d['girdi'], d['arg'], d['once'], 4); n += 1
            ok = uyar(d['bek'], c); gecen += ok
            if i == o['a'] and not ok: hata.append(f"S{o['no']} doğru şık {'ABCD'[i]} beklenen {d['bek']!r} çıkan {c[:200]!r}")
            if i != o['a'] and not ok: break
        if i != o['a'] and gecen == len(o['sina']): hata.append(f"S{o['no']} yanlış şık {'ABCD'[i]} de aynı sonucu veriyor")
    return hata, n


def ekran_coz(u):
    girdi, cikti, soru = [], [], []
    for l in u['ekran'].split('\n'):
        if l.startswith('> '):
            m = re.match(r'> (.*?: )(.*)$', l); soru.append(m[1]); girdi.append(m[2])
        elif not l.startswith(('$ ', '# ')): cikti.append(l)
    return girdi, cikti, soru
def desen(l): return ''.join('(?:' + p[1:-1].rsplit('|', 1)[0] + ')' if p.startswith('{') and p.endswith('}') else re.escape(p) for p in re.split(r'(\{.*\})', re.sub(r'\s+', ' ', l).strip()) if p)
def uyg_sina(u):
    if u['konu'] == 'cron' and u['no'] == 29: return []
    girdi, cikti, soru = ekran_coz(u); kod = u['kod']
    if u['no'] == 30:
        c = kos(kod.replace('/home/ogrenci/', '') + '\nbash -c "' + kod.replace('/home/ogrenci/', '').split('\n', 1)[1].replace('\n', ';') + '"\ngrep -c -i filesystem disk.log')
        return [] if c.strip() == '2' else [f'U30 {c!r}']
    c = kos(kod, '\n'.join(girdi) + '\n', u['arg'], u['once'], 8)
    bek = '\n'.join(desen(l) for l in cikti)
    h = [] if re.fullmatch(bek, sade(c)) else [f"U{u['no']} beklenen {cikti} çıkan {c!r}"]
    for s in soru:
        if s not in kod and s.replace('1. not', '$i. not') not in kod and not re.search(r'\d\. not', s): h.append(f"U{u['no']} soru metni kodda yok: {s}")
    return h


def ornek_sina(x):
    t, b = x
    _, cikti, _ = e = ekran_coz(b); c = kos(b['kod'], '\n'.join(e[0]) + '\n', b['arg'], b['once'], 8)
    return [] if re.fullmatch('\n'.join(desen(l) for l in cikti), sade(c)) else [f"özet/{t} beklenen {cikti} çıkan {c!r}"]


def hepsi():
    from content import T
    from olasi import O
    from uygulama import U
    hata, n = [], 0
    with ThreadPoolExecutor(8) as p:
        for h, k in p.map(olasi_sina, O): hata += h; n += k
        for h in p.map(uyg_sina, U): hata += h; n += 1
        for h in p.map(ornek_sina, [(t['id'], b) for t in T for b in t['blocks'] if b['t'] == 'kod' and 'ekran' in b]): hata += h; n += 1
    elle = [o['no'] for o in O if isinstance(o['sina'], str) and o['no'] not in CRON]
    return hata, n, elle


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    hata, n, elle = hepsi()
    print('\n'.join(hata)); print(f'hata: {len(hata)} | {n} çalıştırma | elle bakılan sorular: {elle}')
    sys.exit(bool(hata))
