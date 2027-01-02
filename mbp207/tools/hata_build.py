# -*- coding: utf-8 -*-
"""MBP207 "Hata türleri" testi (40 soru) → ../hatalar.js      Çalıştır: py -3 -X utf8 mbp207/tools/hata_build.py

Hocanın Kahoot biçimi: kısa kod, dört kısa şık. Her kod gerçek Python ile çalıştırılır; çıkan hata
(ve hatadan önce ekrana yazılan) doğru şıkla aynı değilse dosya yazılmaz. Konusu konu_build.py'de (KONU['hatalar']).
Hatalar gerçek sınıfıyla karşılaştırılır: IndentationError sorusunda SyntaxError, UnboundLocalError
sorusunda NameError yanlış şık olamaz (üst sınıf oldukları için onlar da doğru sayılır)."""
import builtins, collections, contextlib, io, json, os, random, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from final_lib import norm  # noqa: E402
from final_kahoot import KAHOOTS  # noqa: E402
from final_once import ONCE, KAHOOT_TARZI  # noqa: E402
from final_sonra import SONRA  # noqa: E402

SORU = []


def kos(kod, inp=()):
    sira, buf = iter(inp), io.StringIO()
    g = {'__name__': '__main__', 'input': lambda *a: next(sira)}
    with contextlib.redirect_stdout(buf):
        try:
            exec(compile(kod, '<soru>', 'exec'), g)
        except Exception as e:  # noqa: BLE001
            return norm(buf.getvalue()), type(e)
    return norm(buf.getvalue()), None


def E(kod, hata, yanlis, acik, once='', ok=None, q=None, inp=()):
    """Kod `hata` vermeli; hatadan önce ekranda `once` görünmeli."""
    o, h = kos(kod, inp)
    tur = getattr(builtins, hata)
    assert h is tur, (kod, h)
    assert o == once, (kod, o)
    for y in yanlis:
        for ad in re.findall(r'\w+Error', y):
            # aynı hata adı yalnız "ekranda ne görünür" kısmı farklıysa yanlış şıkta olabilir
            assert ok or not issubclass(tur, getattr(builtins, ad)), (kod, y)
    hepsi = all(re.fullmatch(r'`\w+Error`', y) for y in yanlis)
    ekle(q or ('Bu kod hangi hatayı verir?' if hepsi else 'Bu kod ne yapar?'), kod, ok or '`%s`' % hata, yanlis, acik, hata)


def S(q, kur, hata, dogru, yanlis, acik):
    """Şıkları kod olan soru: yalnız doğru şık `hata` vermeli (None: yalnız doğru şık hatasız)."""
    for s in [dogru] + yanlis:
        h = kos(kur + '\n' + s)[1]
        tutar = (h is None) if hata is None else (h is not None and issubclass(h, getattr(builtins, hata)))
        assert tutar == (s is dogru), (q, s, h)
    ekle(q, kur or None, '`%s`' % dogru, ['`%s`' % y for y in yanlis], acik, hata or 'hatasız')


def ekle(q, kod, ok, yanlis, acik, tur):
    assert len(yanlis) == 3 and len({ok, *yanlis}) == 4, (q, kod)
    SORU.append(dict(q=q, code=kod, ok=ok, bad=yanlis, exp=acik, tur=tur))


# ---------------------------------------------------------------- SyntaxError, IndentationError
E('x = 5\nif x = 5: print(x)', 'SyntaxError', ['`NameError`', '`TypeError`', '`5` yazar'],
  'Karşılaştırma `==` ile yapılır. `if` içinde `=` yazım hatasıdır → **SyntaxError**.')
E('print("A")\nprint("B"', 'SyntaxError', ['`A` yazar, sonra `SyntaxError`', '`A` yazar, sonra `NameError`', '`A / B` yazar'],
  'Parantez kapanmamış. **SyntaxError** program başlamadan bulunur, bu yüzden `A` bile yazılmaz.', ok='Hiç yazmadan `SyntaxError`')
E('2ad = "Ali"; print(2ad)', 'SyntaxError', ['`NameError`', '`ValueError`', '`Ali` yazar'],
  'Değişken adı rakamla başlayamaz → **SyntaxError**.')
E('if True:\nprint("A")', 'IndentationError', ['`NameError`', '`TypeError`', '`A` yazar'],
  '`:` sonrasındaki satır içeriden başlamalı. Girinti yok → **IndentationError** (SyntaxError’ın bir türü).')

# ---------------------------------------------------------------- NameError, UnboundLocalError
E('ad = "Ali"; print(Ad)', 'NameError', ['`AttributeError`', '`KeyError`', '`Ali` yazar'],
  'Büyük küçük harf fark eder: `ad` var, `Ad` yok → **NameError**.')
E('print(Merhaba)', 'NameError', ['`SyntaxError`', '`ValueError`', '`Merhaba` yazar'],
  'Tırnak olmayınca Python `Merhaba` adında bir değişken arar, bulamaz → **NameError**.')
E('print(toplam); toplam = 10', 'NameError', ['`ValueError`', '`10` yazar', '`None` yazar'],
  'Satırlar sırayla çalışır. Yazdırma anında `toplam` henüz yok → **NameError**.')
E('x = 5\ndef f():\n    x += 1\n    print(x)\nf()', 'UnboundLocalError', ['`TypeError`', '`6` yazar', '`5` yazar'],
  'Fonksiyonda `x`’e atama olduğu için `x` yerel sayılır, ama değeri yok → **UnboundLocalError** (NameError’ın bir türü).')

# ---------------------------------------------------------------- TypeError
E('yas = "20"; print(yas + 1)', 'TypeError', ['`ValueError`', '`21` yazar', '`201` yazar'],
  'Metin ile sayı `+` ile toplanmaz → **TypeError**. Doğrusu `int(yas) + 1`.')
E('print(len(5))', 'TypeError', ['`ValueError`', '`AttributeError`', '`1` yazar'],
  'Sayının uzunluğu olmaz; `len` metin, liste, sözlük ister → **TypeError**.')
E('L = [1, 2, 3]; print(L["0"])', 'TypeError', ['`IndexError`', '`KeyError`', '`1` yazar'],
  'Liste indeksi tam sayı olmalı; `"0"` metin → **TypeError**.')
E('s = "ali"; s[0] = "A"; print(s)', 'TypeError', ['`IndexError`', '`ValueError`', '`Ali` yazar'],
  'Metnin harfi yerinde değiştirilemez → **TypeError**. Listede olsaydı çalışırdı.')
E('def topla(a, b): return a + b\nprint(topla(1, 2, 3))', 'TypeError', ['`ValueError`', '`6` yazar', '`3` yazar'],
  'İki parametreye üç değer gönderildi. Eksik ya da fazla argüman → **TypeError**.')
E('for i in 5: print(i)', 'TypeError', ['`ValueError`', '`0 / 1 / 2 / 3 / 4` yazar', '`5` yazar'],
  'Sayının üzerinde dönülmez → **TypeError**. Doğrusu `range(5)`.')
E('print("3" > 2)', 'TypeError', ['`ValueError`', '`True` yazar', '`False` yazar'],
  'Metin ile sayı `<` `>` ile karşılaştırılamaz → **TypeError**. (`"3" == 3` hata vermez, `False` olur.)')
E('L = [1, 2].append(3); print(L[0])', 'TypeError', ['`IndexError`', '`AttributeError`', '`1` yazar'],
  '`append` `None` döndürür, yani `L` artık `None`. `None[0]` → **TypeError**.')

# ---------------------------------------------------------------- ValueError
E('print(int("3.5"))', 'ValueError', ['`TypeError`', '`3` yazar', '`4` yazar'],
  'Tür uygun (metin) ama içindeki **değer** tam sayı değil → **ValueError**. `int(3.5)` ise 3 verir.')
E('print([10, 20].index(30))', 'ValueError', ['`IndexError`', '`-1` yazar', '`None` yazar'],
  'Adı `index` ama aranan **değer** bulunamadığı için **ValueError**. -1 veren, metindeki `find`.')
E('a, b = [1, 2, 3]', 'ValueError', ['`TypeError`', '`IndexError`', '`SyntaxError`'],
  'İki değişkene üç değer dağıtılamaz; sayı tutmuyor → **ValueError**.')
E('x = int(input())', 'ValueError', ['`TypeError`', '`NameError`', '`SyntaxError`'],
  '`input()` metin verir; `"on"` sayıya çevrilemeyen bir değer → **ValueError**.',
  q='Kullanıcı `on` yazarsa bu kod hangi hatayı verir?', inp=['on'])

# ---------------------------------------------------------------- IndexError
E('L = [10, 20, 30]; print(L[3])', 'IndexError', ['`KeyError`', '`30` yazar', '`None` yazar'],
  'Üç elemanın indeksleri 0, 1, 2. Üçüncü indeks yok → **IndexError**.')
E('L = []; L.pop()', 'IndexError', ['`ValueError`', '`KeyError`', '`AttributeError`'],
  'Boş listeden eleman çıkarılamaz → **IndexError**.')
E('L = [1, 2]\nfor i in range(3):\n    print(L[i])', 'IndexError',
  ['Hiç yazmadan `IndexError`', '`1 / 2` yazar, sonra `KeyError`', '`1 / 2` yazar, hatasız biter'],
  'i = 0 ve 1 çalışır, i = 2 olunca **IndexError**. Hatadan önceki satırlar ekranda kalır.',
  once='1 / 2', ok='`1 / 2` yazar, sonra `IndexError`')

# ---------------------------------------------------------------- KeyError
E('d = {"a": 1, "b": 2}; print(d[0])', 'KeyError', ['`IndexError`', '`1` yazar', '`a` yazar'],
  'Sözlükte sıra numarası yoktur; `0` bir **anahtar** olarak aranır, bulunamaz → **KeyError**.')
E('d = {"x": 5}; del d["y"]', 'KeyError', ['`ValueError`', '`NameError`', '`AttributeError`'],
  'Olmayan anahtar silinemez → **KeyError**.')
E('d = {"Ali": 90}; d["Veli"] += 5; print(d["Veli"])', 'KeyError', ['`NameError`', '`5` yazar', '`95` yazar'],
  '`+=` önce eski değeri okur; `"Veli"` yok → **KeyError**. `d["Veli"] = 5` olsaydı eklerdi.')

# ---------------------------------------------------------------- AttributeError
E('L = [1, 2]; L.add(3)', 'AttributeError', ['`TypeError`', '`NameError`', '`ValueError`'],
  'Listede `add` diye bir metot yok → **AttributeError**. Doğrusu `append`.')
E('d = {"ad": "Ali"}; print(d.ad)', 'AttributeError', ['`KeyError`', '`NameError`', '`Ali` yazar'],
  'Noktayla **nitelik** aranır → **AttributeError**. Anahtar köşeli parantezle okunur: `d["ad"]`.')
E('ad = print("Ali"); ad.upper()', 'AttributeError',
  ['`Ali` yazar, sonra `TypeError`', '`ALI` yazar', '`Ali` yazar, hatasız biter'],
  '`print` ekrana yazar ama `None` döndürür. `None`’ın `upper` metodu yok → **AttributeError**.',
  once='Ali', ok='`Ali` yazar, sonra `AttributeError`')

# ---------------------------------------------------------------- ZeroDivisionError
E('print(7 % 0)', 'ZeroDivisionError', ['`ValueError`', '`0` yazar', '`7` yazar'],
  '`/`, `//` ve `%` üçü de sıfırla çalışmaz → **ZeroDivisionError**.')
E('L = []; print(sum(L) / len(L))', 'ZeroDivisionError', ['`IndexError`', '`ValueError`', '`0` yazar'],
  'Boş listede `len(L)` 0’dır; ortalama alırken sıfıra bölünür → **ZeroDivisionError**.')

# ---------------------------------------------------------------- Sınıf ve nesnede
E('class Araba:\n    def __init__(self, marka):\n        self.marka = marka\na = Araba("Fiat"); print(a.renk)', 'AttributeError',
  ['`NameError`', '`KeyError`', '`None` yazar'],
  'Nesnede `renk` diye bir nitelik kurulmadı → **AttributeError**.')
E('class Araba:\n    def __init__(self, marka):\n        self.marka = marka\na = Araba(); print(a.marka)', 'TypeError',
  ['`AttributeError`', '`NameError`', '`None` yazar'],
  '`__init__` bir `marka` bekliyor, verilmedi. Eksik argüman → **TypeError**, nesne hiç oluşmaz.')
E('class Oda:\n    @property\n    def alan(self):\n        return 20\no = Oda(); o.alan = 30', 'AttributeError',
  ['`TypeError`', '`NameError`', '`ValueError`'],
  'Setter yazılmamış property yalnız okunur, atanamaz → **AttributeError**.')
E('class Daire:\n    def __init__(self, r):\n        self.r = r\n    def cap(self):\n        return 2 * r\nprint(Daire(5).cap())', 'NameError',
  ['`AttributeError`', '`TypeError`', '`10` yazar'],
  'Metot içinde `r` diye bir ad yok, `self.r` var → **NameError**.')
E('class Kutu:\n    def ac():\n        print("Açıldı")\nk = Kutu(); k.ac()', 'TypeError',
  ['`NameError`', '`AttributeError`', '`Açıldı` yazar'],
  '`k.ac()` nesneyi kendiliğinden gönderir ama metotta `self` yok → **TypeError**.')

# ---------------------------------------------------------------- Şıkları kod olanlar
S('Hangisi `TypeError` verir?', '', 'TypeError', '"5" - 3', ['"5" * 3', 'int("5a")', '[1][2]'],
  '`"5" - 3` → **TypeError**. `"5" * 3` çalışır (`555`), `int("5a")` ValueError, `[1][2]` IndexError verir.')
S('Hangisi `ValueError` verir?', '', 'ValueError', 'float("üç")', ['float([3])', '"3" + 3', '3 / 0'],
  '`"üç"` metin ama değeri sayı değil → **ValueError**. `float([3])` ve `"3" + 3` TypeError, `3 / 0` ZeroDivisionError.')
S('Hangisi `IndexError` verir?', 'L = [1, 2, 3]', 'IndexError', 'L[-4]', ['L[-3]', 'L[5:]', 'L.index(7)'],
  'Eksi indeks en çok -3 olabilir; `L[-4]` → **IndexError**. `L[5:]` boş liste verir, `L.index(7)` ValueError.')
S('Hangisi hata **vermez**?', 'd = {"a": 1}', None, 'd.get("b")', ['d["b"]', 'd.b', 'b'],
  '`get` anahtar yoksa `None` verir. `d["b"]` KeyError, `d.b` AttributeError, `b` NameError.')

# ---------------------------------------------------------------- Toplu kontrol
assert len(SORU) == 40, len(SORU)
sade = lambda q: re.sub(r'\s+', '', (q['q'] + '|' + (q['code'] or ''))).lower()
imza = lambda q: (q['q'] + '|' + (q['code'] or ''))[:160]  # app.js'teki sig()
eski = ONCE + KAHOOT_TARZI + SONRA + [q for _, _, qs in KAHOOTS for q in qs]
metinler = ' '.join(re.sub(r'\s+', '', q['q'] + '|' + (q['code'] or '')) for q in eski)
assert len({imza(q) for q in SORU}) == 40
for q in SORU:
    assert imza(q) not in {imza(e) for e in eski} and sade(q) not in {sade(e) for e in eski}, q
    k = re.sub(r'\s+', '', q['code'] or '')
    assert len(k) < 14 or k not in metinler, ('kod başka soruda var', q['code'])

# Karışık sıra: aynı hata arka arkaya gelmesin
R = random.Random(207)
while True:
    R.shuffle(SORU)
    if all(a['tur'] != b['tur'] for a, b in zip(SORU, SORU[1:])):
        break
torba, harf, cikti = [], collections.Counter(), []
for q in SORU:
    if not torba:
        torba = R.sample(range(4), 4)  # doğru şıkkın yeri eşit dağılır
    a, y = torba.pop(), R.sample(q['bad'], 3)
    harf['ABCD'[a]] += 1
    o = {'type': 'mc', 'topic': 'hatalar', 'q': q['q'], 'opts': y[:a] + [q['ok']] + y[a:], 'a': a, 'exp': q['exp'], 'fin': 1}
    if q['code']:
        o['code'] = q['code']
    cikti.append(o)

hedef = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'hatalar.js')
with open(hedef, 'w', encoding='utf-8', newline='\n') as f:
    f.write('/* tools/hata_build.py üretir, elle düzenleme. Bütün kodlar Python ile çalıştırılarak doğrulandı. */\n')
    f.write('window.TOPIC_QUESTIONS.hatalar = [\n' + ',\n'.join(json.dumps(o, ensure_ascii=False) for o in cikti) + '\n];\n')
print(len(SORU), 'soru', dict(collections.Counter(q['tur'] for q in SORU).most_common()), dict(sorted(harf.items())))
