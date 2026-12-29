"""İş listesini gerçek PHP'de (php) ve php.js'te (js) çalıştırır, farkları (farklar) verir.
İş: {kaynak, dosyalar?, get?, post?, method?, bak?: [değişken adları]}. PHP yolu: MBP281_PHP, yoksa PATH, yoksa C:/xampp/php/php.exe."""
import json, os, re, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
BU = Path(__file__).resolve().parent
PHP = os.environ.get('MBP281_PHP') or shutil.which('php') or 'C:/xampp/php/php.exe'

def _tek(kok, i, p):
    d = kok / str(i); d.mkdir()
    for ad, ic in (p.get('dosyalar') or {}).items(): (d / ad).write_text(ic, encoding='utf-8', newline='')
    (d / 'index.php').write_text(p['kaynak'], encoding='utf-8', newline='')
    (d / '_is.json').write_text(json.dumps({k: p[k] for k in ('get', 'post', 'method', 'bak') if k in p}), encoding='utf-8')
    r = subprocess.run([PHP, '-d', 'display_errors=0', '-d', 'log_errors=0', '-d', 'precision=14', '-d', 'opcache.enable_cli=0', str(BU / 'calistir.php'), str(d)], capture_output=True, timeout=60)
    s = d / '_son.json'
    return json.loads(s.read_text(encoding='utf-8')) if s.exists() else {'hata': ['ÇÖKTÜ', (r.stdout + r.stderr).decode('utf-8', 'replace')[:500], 0]}

def php(isler):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t, ThreadPoolExecutor(8) as h:
        return list(h.map(lambda x: _tek(Path(t), *x), enumerate(isler)))

K = "const P=require(process.argv[1]);let s='';process.stdin.on('data',d=>s+=d).on('end',()=>process.stdout.write(JSON.stringify(JSON.parse(s).map(p=>{const r=P.calistir(p.kaynak,p);const g={};(p.bak||[]).forEach(a=>{g[a]=r.var_(a)?r.deger(a):null});return{cikti:r.cikti,uyari:r.uyari.map(u=>[u.m,u.l]),hata:r.hata&&[r.hata.tur,r.hata.mesaj,r.hata.satir],deger:g,dosyalar:r.dosyalar,kod:r.kod,konum:r.konum}}))))"
def js(isler):
    r = subprocess.run(['node', '-e', K, str(BU.parent / 'php.js')], input=json.dumps(isler), capture_output=True, text=True, encoding='utf-8')
    if r.returncode: sys.exit(r.stderr[:3000])
    return json.loads(r.stdout)

def farklar(isler, yazim=False):
    """[(sıra, alan, php, js)]; yazım hatasında yalnız ikisinin de hata vermesi beklenir"""
    P, S, o = php(isler), js(isler), []
    for i, (p, s) in enumerate(zip(P, S)):
        ph, sh = p.get('hata'), s['hata']
        if ph and sh and sh[0] == 'yazim' and ph[0] in ('ParseError', 'Fatal'): continue
        if ph and sh and ph[0] == sh[0] and re.sub(r'(, called)? in \S+ on line \d+', '', ph[1]) == sh[1]: ph = sh = None
        if ph or sh: o.append((i, 'hata', ph, sh)); continue
        for a in ('cikti', 'uyari', 'deger', 'dosyalar', 'kod'):
            if a == 'cikti': p[a] = p[a].replace('\r\n', '\n')
            if (p.get(a) or s[a]) and p.get(a) != s[a]: o.append((i, a, p.get(a), s[a]))
    return o, P, S
