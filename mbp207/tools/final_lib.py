"""Final soru bankası için ortak yardımcılar ve gerçek Python ile doğrulama."""
import builtins
import contextlib
import io
import re
import textwrap


def C(code):
    """Çok satırlı kodun baş/son boş satırlarını ve girintisini temizler."""
    return textwrap.dedent(code).strip('\n')


def K(topic, q, code, ok, bad, exp, run=None, chk=None, err=None, inp=None, out=None, pre=None):
    """Bir test sorusu. ok: doğru şık; bad: 3 yanlış şık.
    chk='out': kod (ya da run) çalıştırılınca çıktı doğru şıkla (ya da out ile) aynı olmalı.
    chk='err': kod err türünde hata vermeli; pre verilirse hatadan önceki çıktı da o olmalı."""
    return dict(topic=topic, q=q, code=code, ok=ok, bad=list(bad), exp=exp, run=run, chk=chk,
                err=err, inp=inp, out=out, pre=pre)


Q = K  # deneme soruları da aynı biçimde


def strip_bt(s):
    s = s.strip()
    if len(s) >= 2 and s[0] == '`' and s[-1] == '`' and s.count('`') == 2:
        return s[1:-1]
    return s


def norm(out):
    """Çok satırlı çıktı tek satıra: satırlar ' / ' ile birleşir, satır sonu boşlukları atılır."""
    lines = [l.rstrip() for l in out.rstrip('\n').split('\n')]
    return ' / '.join(lines)


def run_code(code, inp=None):
    feed = list(inp or [])

    def fake_input(prompt=''):
        if not feed:
            raise RuntimeError('girdi bitti')
        return feed.pop(0)

    g = {'__name__': '__main__', '__builtins__': builtins, 'input': fake_input}
    buf = io.StringIO()
    exc = None
    with contextlib.redirect_stdout(buf):
        try:
            exec(compile(code, '<soru>', 'exec'), g)
        except SyntaxError as e:
            exc = 'SyntaxError'
        except Exception as e:  # noqa: BLE001
            exc = type(e).__name__
    return buf.getvalue(), exc


BANNED = re.compile(r'föy|foy\b|lab ?\d|lab\b|görev \d|ödev|derste|Barınak föy|önceki (kod|soru)|aynı program|yukarıdaki soru', re.I)


def check(q, where):
    """Hata listesi döndürür (boşsa soru sağlam)."""
    errs = []
    opts = [q['ok']] + q['bad']
    if len(q['bad']) != 3:
        errs.append('3 yanlış şık olmalı')
    if len(set(o.strip() for o in opts)) != len(opts):
        errs.append('şıklar tekrar ediyor: %r' % opts)
    if BANNED.search(q['q']):
        errs.append('soru dışarıya atıf yapıyor: ' + q['q'])
    code = q['run'] or q['code']
    if q['chk'] == 'out':
        out, exc = run_code(code, q['inp'])
        if exc:
            errs.append('kod hata verdi: %s' % exc)
        else:
            got = norm(out)
            want = q['out'] if q['out'] is not None else strip_bt(q['ok'])
            if got != want:
                errs.append('çıktı %r, doğru şık %r' % (got, want))
            if q['out'] is None:
                for b in q['bad']:
                    if strip_bt(b) == got:
                        errs.append('yanlış şık da aynı çıktıyı veriyor: %r' % b)
    elif q['chk'] == 'err':
        out, exc = run_code(code, q['inp'])
        if exc != q['err']:
            errs.append('beklenen hata %s, alınan %s' % (q['err'], exc))
        if 'Error' in q['ok'] and q['err'] not in q['ok']:
            errs.append('doğru şıkta hata adı yok')
        for b in q['bad']:
            if q['err'] in b:
                errs.append('yanlış şıkta da %s var' % q['err'])
        if q['pre'] is not None and norm(out) != q['pre']:
            errs.append('hatadan önceki çıktı %r, beklenen %r' % (norm(out), q['pre']))
    elif q['code'] and q['chk'] is None and q.get('need_chk'):
        errs.append('kontrolsüz kod sorusu')
    return ['%s: %s' % (where, e) for e in errs]
