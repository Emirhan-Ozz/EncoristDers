"""sorular1.txt + sorular2.txt + sorular3.txt -> ../questions.js   (py -3 misg101/tools/build.py)

Biçim:  == id | Test başlığı      yeni test (20 soru)
        #konu                     (denemelerde) sonraki soruların konusu
        ? soru metni @görsel      görsel isteğe bağlı: assets/isaret/<görsel>.webp
        @id eski_kimlik            soru metni değiştiğinde ilerlemeyi korur
        + doğru şık   - yanlış şık (3 tane)   ! açıklama
Şık yerleri burada karıştırılır; her testte A/B/C/D eşit dağılır.
"""
import hashlib, json, random, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
YASAK = re.compile(r'slayt|föy|\blab\b|derste|hocan|tahtada', re.I)

tests, hata = [], []
for ad in ('sorular1.txt', 'sorular2.txt', 'sorular3.txt'):
    for no, satir in enumerate((HERE / ad).read_text(encoding='utf-8').splitlines(), 1):
        s = satir.strip()
        if not s:
            continue
        yer = f'{ad}:{no}'
        if s.startswith('== '):
            tid, baslik = [x.strip() for x in s[3:].split('|')]
            tests.append({'id': tid, 'title': baslik, 'qs': []})
            konu = tid
        elif s[0] == '#':
            konu = s[1:]
        elif s[0] == '?':
            m = re.match(r'^(.*?)(?:\s@(\w+))?$', s[2:])
            q = {'topic': konu, 'q': m[1], 'img': m[2], 'ok': [], 'bad': [], 'exp': '', 'yer': yer}
            tests[-1]['qs'].append(q)
        elif re.fullmatch(r'@id [0-9a-f]{8}', s):
            q['id'] = s[4:]
        elif s[0] == '+':
            q['ok'].append(s[2:])
        elif s[0] == '-':
            q['bad'].append(s[2:])
        elif s[0] == '!':
            q['exp'] = s[2:]
        else:
            hata.append(f'{yer}: anlaşılmayan satır')

konular = [t['id'] for t in tests if not t['id'].startswith('deneme')]
gorulen, uzun, cikti = {}, 0, []
for t in tests:
    if len(t['qs']) != 20:
        hata.append(f"{t['id']}: {len(t['qs'])} soru (20 olmalı)")
    r = random.Random('isg-' + t['id'])
    while True:  # aynı harf art arda 3 kez gelmesin
        yerler = [i % 4 for i in range(len(t['qs']))]
        r.shuffle(yerler)
        if not any(yerler[i] == yerler[i + 1] == yerler[i + 2] for i in range(len(yerler) - 2)):
            break
    out = []
    for q, a in zip(t['qs'], yerler):
        y = q['yer']
        siklar = q['ok'] + q['bad']
        if len(q['ok']) != 1 or len(q['bad']) != 3 or len(set(siklar)) != 4:
            hata.append(f'{y}: 1 doğru + 3 farklı yanlış şık olmalı')
            continue
        if not q['exp']:
            hata.append(f'{y}: açıklama yok')
        if q['topic'] not in konular:
            hata.append(f"{y}: bilinmeyen konu {q['topic']}")
        if q['img'] and not (ROOT / 'assets/isaret' / (q['img'] + '.webp')).exists():
            hata.append(f"{y}: görsel yok {q['img']}")
        metin = ' '.join([q['q'], q['exp']] + siklar)
        if YASAK.search(metin):
            hata.append(f'{y}: soru kendi içinde çözülmüyor: {YASAK.search(metin)[0]}')
        if metin.count('**') % 2:
            hata.append(f'{y}: kapanmamış **')
        key = q['q'].lower() + '|' + (q['img'] or '')
        if key in gorulen:
            hata.append(f'{y}: {gorulen[key]} ile aynı soru')
        gorulen[key] = y
        uzun += len(q['ok'][0]) > max(map(len, q['bad']))
        r.shuffle(q['bad'])
        opts = q['bad'][:]
        opts.insert(a, q['ok'][0])
        d = {'id': q.get('id') or hashlib.md5(key.encode()).hexdigest()[:8], 'topic': q['topic'], 'q': q['q'], 'opts': opts, 'a': a, 'exp': q['exp']}
        if q['img']:
            d['img'] = q['img']
        out.append(d)
    cikti.append({'id': t['id'], 'title': t['title'], 'qs': out})

ids = [q['id'] for t in cikti for q in t['qs']]
if len(set(ids)) != len(ids): hata.append('Tekrarlanan soru kimliği')
if hata:
    sys.exit('\n'.join(hata))
js = '/* tools/build.py üretir; elle değiştirme. */\nwindow.ISG = ' + json.dumps(cikti, ensure_ascii=False, separators=(',', ':')) + ';\n'
(ROOT / 'questions.js').write_text(js, encoding='utf-8', newline='\n')
n = sum(len(t['qs']) for t in cikti)
print(f'{len(cikti)} test, {n} soru; doğru şık en uzun olan: %{100 * uzun // n}')
