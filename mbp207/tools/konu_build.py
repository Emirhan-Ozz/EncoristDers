# -*- coding: utf-8 -*-
"""MBP207 konu anlatımı → ../konu.js      Çalıştır: py -3 mbp207/tools/konu_build.py

Kural: anlatım en az, gösterim en çok. Tablolardaki sonuçlar ve kod çıktıları elle yazılmaz;
her satır burada gerçek Python ile çalıştırılır, hata veriyorsa hatanın adı yazılır.

deger(kur, satirlar)  ifade → değeri            satır: 'ifade' ya da ('ifade', 'not')
sonra(kur, bak, ...)  komut → `bak`ın yeni hâli  satır: 'komut' ya da ('komut', 'not')
yazar(kur, satirlar)  komut → ekranda görünen
kod(metin)            kod bloğu + çıktısı
bozuk(metin, hata)    kod bloğu + verdiği hatanın adı
"""
import contextlib, io, json, os, re

KONU, TUZAK = {}, []


def kos(metin, girdi=()):
    """Kodu çalıştırır; (ekran çıktısı, ortam, hata adı) döndürür."""
    g, cikti, sira = {'__name__': '__main__'}, io.StringIO(), iter(girdi)

    def sor(istem=''):
        v = next(sira)
        print(istem + v)
        return v
    g['input'] = sor
    hata = None
    with contextlib.redirect_stdout(cikti):
        try:
            exec(compile(metin, '<konu>', 'exec'), g)
        except Exception as e:
            hata = type(e).__name__
    return cikti.getvalue().rstrip('\n'), g, hata


def c(s):
    assert '`' not in s, s
    return '`' + s + '`'


def tablo(bas, satirlar, hesap):
    ciftler = [(s, '') if isinstance(s, str) else s for s in satirlar]
    notlu = any(n for _, n in ciftler)
    rows = [[c(s), hesap(s)] + ([n] if notlu else []) for s, n in ciftler]
    return {'t': 'table', 'head': bas + (['Not'] if notlu else []), 'rows': rows}


def deger(kur, satirlar, bas=('Yazım', 'Değeri')):
    def h(s):
        _, g, hata = kos(kur + '\n_v = (' + s + ')')
        return '**' + hata + '**' if hata else c(repr(g['_v']))
    return tablo(list(bas), satirlar, h)


def sonra(kur, bak, satirlar):
    def h(s):
        _, g, hata = kos(kur + '\n' + s)
        return '**' + hata + '**' if hata else c(repr(g[bak]))
    return tablo(['Komut', bak + ' artık'], satirlar, h)


def yazar(kur, satirlar, bas=('Komut', 'Ekranda')):
    def h(s):
        o, _, hata = kos(kur + '\n' + s)
        parca = [c(re.sub(r'0x[0-9A-Fa-f]+', '0x...', x)) for x in o.split('\n') if x]
        return ' '.join(parca + (['**' + hata + '**'] if hata else []))
    return tablo(list(bas), satirlar, h)


def kod(metin, girdi=()):
    metin = metin.strip('\n')
    o, _, hata = kos(metin, girdi)
    assert not hata, (hata, metin)
    return {'t': 'code', 'code': metin, 'out': o}


def bozuk(metin, beklenen):
    metin = metin.strip('\n')
    o, _, hata = kos(metin)
    assert hata == beklenen, (hata, metin)
    return {'t': 'code', 'code': metin, 'out': (o + '\n' if o else '') + hata}


def elle(bas, satirlar): return {'t': 'table', 'head': bas, 'rows': satirlar}
def p(s): return {'t': 'p', 'text': s}
def ipucu(s): return {'t': 'tip', 'text': s}
def tuzak(s): return {'t': 'trap', 'text': s}
def kur(s): return {'t': 'code', 'code': s}


def son_bakis(konu, kodu, beklenen, metin):
    """Baştaki tuzak listesi: kodu çalıştırıp beklenen çıktıyı/hatayı doğrular."""
    o, _, hata = kos(kodu)
    assert (hata or o) == beklenen, (kodu, o, hata)
    TUZAK.append({'topic': konu, 't': metin})


# ------------------------------------------------------------------ 1. Temeller
KONU['temel'] = [
    deger('', [
        ('int("7")', 'metin → tam sayı'),
        ('float("3.5")', 'metin → ondalıklı'),
        ('str(7)', 'sayı → metin'),
        ('int(3.9)', 'yuvarlamaz, keser'),
        ('int("3.5")', 'önce `float` gerekir'),
        ('"5" + "3"', 'metinler yan yana eklenir'),
        ('"5" + 3', 'metin + sayı olmaz'),
        ('"5" * 3', 'metni tekrarlar'),
        ('int("7") + 3.0', 'int + float = float'),
        ('type(3.0)', ''),
    ]),
    yazar('', [
        ('print("a", "b", 20)', 'virgül araya boşluk koyar'),
        ('print("a", end=" "); print("b")', '`end` alt satıra geçirmez'),
        ('print("a", "b", sep="-")', ''),
    ]),
    tuzak('`input()` hep **str** verir. Sayı lazımsa `int(input())` ya da `float(input())`.'),
]

# ------------------------------------------------------------------ 2. Metin
KONU['metin'] = [
    deger('', [
        ('" Ali Can ".strip()', 'baştaki ve sondaki boşluk gider'),
        ('"ali can".title()', 'her kelime büyük başlar'),
        ('"ali can".capitalize()', 'yalnız ilk harf büyük'),
        '"kod".upper()', '"KOD".lower()',
        ('"kek".replace("k", "t")', 'hepsini değiştirir'),
        ('"a,b,c".split(",")', 'metin → liste'),
        ('"-".join(["a", "b"])', 'liste → metin'),
        'len("Merhaba")', '"ali" in "kalite"',
    ]),
    kur('ad = "Ece"\nx = 7 / 3'),
    deger('x = 7 / 3\nad = "Ece"', [
        ('f"Merhaba {ad}"', ''),
        ('f"{x:.2f}"', '2 basamak'),
        ('f"{2.5:.0f}"', '.5 çift sayıya yuvarlanır'),
        ('f"{3.5:.0f}"', ''),
    ], ('f-string', 'Değeri')),
    tuzak('Metotlar metni değiştirmez, yenisini verir: `ad.upper()` tek başına işe yaramaz, `ad = ad.upper()` yaz.'),
    ipucu('Zincir soldan sağa okunur: `ad.strip().title()` önce boşluğu siler, sonra büyütür.'),
]

# ------------------------------------------------------------------ 3. Operatörler
KONU['operator'] = [
    deger('', [
        ('6 / 3', 'bölme hep float'),
        ('17 // 5', 'tam bölme'), ('17 % 5', 'kalan'), ('2 ** 3', 'üs'),
        ('7 != 5', 'eşit değil'), ('"Zor" == "zor"', 'büyük küçük harf fark eder'),
        ('0 < 5 < 10', 'zincir geçerli'),
    ]),
    deger('', [
        ('True and False', 'ikisi de doğru olmalı'),
        ('True or False', 'biri yeter'),
        ('not True or True', 'önce `not`'),
        ('True or False and False', '`and`, `or`dan önce'),
    ]),
    ipucu('Öncelik: `not` → `and` → `or`. Çift mi? `n % 2 == 0`. Son basamak: `n % 10`.'),
    tuzak('`=` atar, `==` karşılaştırır. `x += 2` ile `x = x + 2` aynıdır.'),
]

# ------------------------------------------------------------------ 4. Koşul
KONU['kosul'] = [
    kod('''
puan = 85
if puan >= 90:
    print("A")
elif puan >= 80:
    print("B")      # ilk doğru dal çalışır
elif puan >= 50:
    print("C")      # bu da doğru ama bakılmaz
else:
    print("F")
'''),
    kod('''
ay = "1"
match ay:
    case "12" | "1" | "2":   # | = veya
        print("Kış")
    case _:                  # hiçbiri tutmazsa
        print("Geçersiz")
'''),
    deger('', [('bool("")', 'boş metin'), ('bool(0)', ''), ('bool([])', 'boş liste'), ('bool("0")', 'dolu metin')],
          ('if için', 'Sayılır')),
    tuzak('Alt alta iki `if` birbirinden bağımsızdır, ikisi de çalışabilir. `if` + `elif` ise tek dal çalıştırır.'),
    ipucu('`elif` ve `else` tek başına olmaz: **SyntaxError**. `input` metin verdiği için `case "1"` tırnaklı yazılır.'),
]

# ------------------------------------------------------------------ 5. Fonksiyon
FON = '''def topla(a, b=2):
    return a + b

def yaz(x):
    print(x * 2)

def ikisi(a, b):
    return a + b, a * b'''
KONU['fonksiyon'] = [
    kur(FON),
    deger(FON, [
        ('topla(5)', '`b` varsayılan: 2'), ('topla(5, 1)', ''),
        ('topla(b=1, a=9)', 'adıyla verince sıra önemsiz'),
        ('topla()', '`a` zorunlu'),
        ('ikisi(2, 5)', 'iki değer = demet'),
    ]),
    kod(FON.split('\n\n')[1] + '''

y = yaz(3)      # print ekrana yazar
print(y)        # return yoksa None'''),
    ipucu('`return` fonksiyonu bitirir, altındaki satır çalışmaz. İki değeri ayrı almak için: `x, y = ikisi(2, 5)`.'),
    tuzak('Fonksiyonun içinde doğan değişken dışarıda yoktur: **NameError**.'),
]

# ------------------------------------------------------------------ 6. Döngü
KONU['dongu'] = [
    deger('', [
        ('list(range(4))', '0’dan başlar, 4 yok'), ('list(range(1, 4))', 'bitiş dahil değil'),
        ('list(range(2, 10, 3))', 'üçer atlar'), ('list(range(10, 0, -3))', 'geri sayar'),
        ('list(range(5, 1))', 'adım yok, boş'),
        ('list(enumerate(["a", "b"], 1))', 'sıra + değer, 1’den başlar'),
        ('list(zip([1, 2, 3], [4, 5]))', 'kısa olan bitince durur'),
    ]),
    elle(['Komut', 'Ne yapar'], [
        ['`break`', 'döngüden çıkar'], ['`continue`', 'bu turun kalanını atlar'],
        ['`pass`', 'hiçbir şey yapmaz'], ['döngünün `else`’i', '`break` olmadıysa sonda çalışır'],
    ]),
    kod('''
i = 10
while i > 0:
    i -= 3
    print(i, end=" ")   # önce azalt, sonra yaz: eksiye düşer
'''),
    kod('''
while True:                 # doğru girilene kadar sor
    try:
        n = int(input("Sayı: "))
        break
    except ValueError:
        print("Tekrar")
print(n * 2)
''', ['abc', '12']),
    ipucu('Kâğıtta tablo yap: her tur için `i` ve `toplam`. İç içe döngüde tur sayıları çarpılır: 3 × 4 = 12.'),
    tuzak('`for x in L: x *= 2` listeyi değiştirmez. `break` ile çıkınca `i` son değerinde kalır.'),
]

# ------------------------------------------------------------------ 7. Liste
KONU['liste'] = [
    kur('L = [3, 1, 2]'),
    sonra('L = [3, 1, 2]', 'L', [
        ('L.append(9)', 'sona tek eleman'), ('L.append([8, 9])', 'liste de tek eleman sayılır'),
        ('L.extend([8, 9])', 'tek tek ekler'), ('L.insert(1, 9)', '1. indekse'),
        ('L[0] = 7', ''), ('L.pop()', 'sondakini siler ve verir'), ('L.pop(0)', 'indeksle siler'),
        ('L.remove(3)', 'değerle siler, ilk bulduğunu'), ('L.sort()', 'yerinde sıralar'), ('L.reverse()', ''),
    ]),
    deger('L = [3, 1, 2]', [
        'L[0]', ('L[-1]', 'son eleman'), ('L[3]', 'indeks 0, 1, 2'), 'len(L)', 'sum(L)', 'max(L)',
        ('sorted(L)', 'yeni liste, L aynı kalır'), ('L.sort()', 'L sıralanır ama değeri yok'),
        ('L.pop()', 'silinen elemanı verir'),
        ('L.index(3)', '3 kaçıncı indekste'), ('[1, 2, 1].count(1)', 'kaç tane var'),
        '1 in L', '[1, 2] * 2', '[1, 2] + [3]',
    ]),
    tuzak('`b = a` kopya değildir, ikisi aynı listedir: `b.append(3)` yapınca `a` da değişir. Kopya: `b = a[:]`.'),
    ipucu('`append` ile `len` 1 artar, `extend` ile eklenen eleman sayısı kadar.'),
]

# ------------------------------------------------------------------ 8. Dilim
KONU['slice'] = [
    kur('L = [10, 20, 30, 40, 50]\n#     0   1   2   3   4\n#    -5  -4  -3  -2  -1'),
    deger('L = [10, 20, 30, 40, 50]', [
        ('L[1:3]', '3 dahil değil'), ('L[:2]', 'ilk iki'), ('L[3:]', '3’ten sona'),
        ('L[-2:]', 'son iki'), ('L[:-1]', 'sonuncu hariç'), ('L[::2]', 'ikişer'),
        ('L[1::2]', '1’den ikişer'), ('L[::-1]', 'ters'), ('L[:2] + L[3:]', '2. indeks atıldı'),
        ('L[10:]', 'dilim taşarsa hata yok'), ('L[10]', 'tek indeks taşarsa hata'),
    ]),
    deger('', ['"Python"[1:-1]', '"Python"[:2]', '"merhaba"[::-1]', ('"merhaba"[::-1][:3]', 'önce ters, sonra ilk üç')],
          ('Metinde de aynı', 'Değeri')),
    ipucu('`L[a:b]` içinde **b − a** eleman vardır. Kalıp: `[başla:dur:adım]`.'),
]

# ------------------------------------------------------------------ 9. Sözlük
D = 'd = {"çay": 15,\n     "kahve": 45}'
KONU['sozluk'] = [
    kur(D),
    deger(D, [
        'd["çay"]', ('d["kek"]', 'olmayan anahtar'), ('d.get("kek")', 'hata vermez'),
        ('d.get("kek", 0)', 'yoksa 0'), ('"çay" in d', 'anahtara bakar'), ('15 in d', 'değere bakmaz'),
        ('15 in d.values()', ''), 'len(d)', 'list(d)', 'list(d.values())', 'list(d.items())',
    ]),
    sonra(D, 'd', [
        ('d["kek"] = 120', 'yoksa ekler'), ('d["çay"] = 20', 'varsa değiştirir'),
        ('d["çay"] += 1', ''), ('del d["çay"]', ''), ('d.pop("kahve")', 'siler ve değerini verir'),
    ]),
    kod(D + '''
for k in d:                 # anahtarlar
    print(k, end=" ")
print()
for k, v in d.items():      # anahtar + değer
    print(k, v, end=" ")
'''),
    deger('', [
        ('{"a": 1, "a": 2}', 'aynı anahtar: sonuncu kalır'), ('{1: "bir"}[1.0]', '`1 == 1.0`'),
        ('{"Ece": {"Final": 95}}["Ece"]["Final"]', 'iç içe: soldan sağa'), ('{"Can": [70, 80]}["Can"][1]', ''),
    ]),
    kod('''
d = {"a": [1]}
d["a"].append(2)            # değer liste olabilir
print(d)
'''),
    ipucu('Sayma kalıbı: `d[x] = d.get(x, 0) + 1`.'),
]

# ------------------------------------------------------------------ 11. Sınıf
KEDI = '''class Kedi:
    def __init__(self, ad, yas=1):
        self.ad = ad
        self.yas = yas

    def buyu(self):
        self.yas += 1

    def bilgi(self):
        return self.ad + " " + str(self.yas)'''
KONU['sinif'] = [
    kur(KEDI + '\n\nk = Kedi("Pamuk", 3)'),
    elle(['Kodda', 'Adı'], [
        ['`Kedi`', 'sınıf (class): kalıp'], ['`k`', 'nesne (object, instance): kalıptan çıkan örnek'],
        ['`k.ad`', 'nitelik (attribute): taşıdığı bilgi'], ['`k.bilgi()`', 'metot (method): yapabildiği iş'],
        ['`__init__`', 'kurucu (constructor): nesne doğarken kendiliğinden çalışır'],
        ['`self`', 'metodun çağrıldığı nesne'],
        ['`self.ad = ad`', 'solda nitelik, sağda gelen parametre'],
    ]),
    deger(KEDI + '\nk = Kedi("Pamuk", 3)', [
        'k.ad', 'k.bilgi()', ('Kedi.bilgi(k)', '`k.bilgi()` ile aynı'), ('Kedi("Tekir").yas', 'varsayılan 1'),
        ('Kedi()', '`ad` eksik'), ('k.renk', 'böyle nitelik yok'),
        ('k.buyu()', '`return` yok'), ('isinstance(k, Kedi)', ''),
    ]),
    kod(KEDI.split('\n\n')[0] + '''

a = Kedi("Pamuk", 3)
b = a                    # yeni nesne değil, aynısı
b.yas = 9
c = Kedi("Pamuk", 3)     # ayrı nesne
print(a.yas, c.yas)'''),
    yazar(KEDI + '\nk = Kedi("Pamuk", 3)', [
        ('k.yas = 7; print(k.yas)', 'dışarıdan değişir'), ('k.renk = "gri"; print(k.renk)', 'dışarıdan yeni nitelik de eklenir')]),
    kod('''
class K:
    sayac = 0            # sınıf niteliği: hepsi paylaşır
a = K()
b = K()
K.sayac += 1
print(a.sayac, b.sayac)
'''),
    kod(KEDI.split('\n\n')[0] + '''

kediler = [Kedi("Pamuk", 1), Kedi("Tekir", 5)]
toplam = 0
for k in kediler:        # k her turda bir nesne
    toplam += k.yas
print(toplam, kediler[1].ad)'''),
    tuzak('Metodun içinde `self.` unutulursa **NameError** (`ad` değil `self.ad`). `def yaz():` yazıp `self` koymazsan çağırınca **TypeError**.'),
    ipucu('Parantez yoksa metot çalışmaz: `print(k.bilgi)` ekrana `<bound method ...>` yazar.'),
]

# ------------------------------------------------------------------ 12. Özel metotlar
OZEL = '''class Kedi:
    def __init__(self, ad, yas):
        self.ad = ad
        self.yas = yas
    def __str__(self):
        return f"{self.ad} ({self.yas})"
    def __eq__(self, other):
        return self.ad == other.ad
    def __lt__(self, other):
        return self.yas < other.yas'''
OK = OZEL + '\na = Kedi("Pamuk", 3)\nb = Kedi("Tekir", 5)'
BOS = OZEL.split('\n    def __str__')[0].replace('Kedi', 'K') + '\nx = K("Pamuk", 3)\ny = K("Pamuk", 3)'
KONU['ozel'] = [
    elle(['Sen yazarsın', 'Python çağırır', 'Metot yoksa'], [
        ['`print(k)`, `str(k)`, `f"{k}"`', '`__str__`', 'yoksa: `<__main__.Kedi object at 0x...>`'],
        ['`a == b`, `k in liste`, `liste.remove(k)`', '`__eq__`', 'yoksa: aynı nesne mi diye bakar'],
        ['`a < b`, `min`, `max`, `sorted`', '`__lt__`', 'yoksa: **TypeError**'],
        ['`len(b)`', '`__len__`', 'yoksa: **TypeError**'],
        ['`b[0]`, `for k in b`', '`__getitem__`', 'yoksa: **TypeError**'],
    ]),
    kur(OZEL + '\n\na = Kedi("Pamuk", 3)\nb = Kedi("Tekir", 5)'),
    yazar(OK, [
        'print(a)', ('print(a == Kedi("Pamuk", 9))', 'yalnız ada bakıyor'), 'print(a < b)',
        ('print(max([a, b]))', 'yaşa göre'), ('print(min([a, b]).ad)', ''),
        ('print(Kedi("Tekir", 0) in [a, b])', '`in` de `__eq__` kullanır'),
    ]),
    kur('# K sınıfında yalnız __init__ var\nx = K("Pamuk", 3)\ny = K("Pamuk", 3)'),
    yazar(BOS, [('print(x)', '`__str__` yok'), ('print(x == y)', 'bilgiler aynı, nesneler ayrı'),
                'print(x < y)', 'print(len(x))']),
    p('**Kompozisyon:** bir nesnenin içinde başka nesneler tutması.'),
    kod('''
class Barinak:
    def __init__(self):
        self.kediler = []
    def ekle(self, k):
        self.kediler.append(k)
    def __len__(self):
        return len(self.kediler)
    def __getitem__(self, i):
        return self.kediler[i]

b = Barinak()
b.ekle("Pamuk")
b.ekle("Tekir")
print(len(b), b[0])
for k in b:
    print(k, end=" ")
'''),
    tuzak('`__str__` metin **return** etmeli. İçinde `print` varsa önce o yazar, sonra **TypeError** gelir.'),
]

# ------------------------------------------------------------------ 13. Hata
KONU['hata'] = [
    deger('', [
        ('int("abc")', 'değer uygun değil'), ('float("3,5")', 'virgül olmaz'), ('"5" + 3', 'türler uyuşmuyor'),
        ('10 / 0', ''), ('[1, 2][5]', 'listede indeks yok'), ('{"a": 1}["b"]', 'sözlükte anahtar yok'),
        ('sonuc', 'tanımsız ad'), ('"ali".yas', 'böyle nitelik yok'),
    ], ('Kod', 'Hata')),
    elle(['Blok', 'Ne zaman çalışır'], [
        ['`try`', 'hep başlar, hata çıkınca kalanı atlanır'], ['`except`', 'hata uyuyorsa'],
        ['`else`', 'hata hiç çıkmadıysa'], ['`finally`', 'her durumda, `return` olsa bile'],
    ]),
    kod('''
def bol(a, b):
    try:
        x = a / b
    except ZeroDivisionError:
        print("Sıfır", end=" ")
    else:
        print(x, end=" ")
    finally:
        print("Bitti")

bol(10, 2)
bol(10, 0)
'''),
    kod('''
def kontrol(n):
    if n < 0:
        raise ValueError("Negatif")   # bilerek hata fırlat
    print("Geçerli")

try:
    kontrol(-1)
    print("Devam")                    # atlanır
except ValueError as e:
    print("Hata:", e)
'''),
    ipucu('Birden çok tür: `except (ValueError, TypeError):`. Hepsi: `except Exception:`.'),
    tuzak('`except` türü uymuyorsa hata yakalanmaz, program o hatayla durur.'),
]

# ------------------------------------------------------------------ 14. Property ve kalıtım
URUN = '''class Urun:
    def __init__(self, fiyat):
        self._fiyat = fiyat

    @property
    def fiyat(self):              # okurken
        return self._fiyat

    @fiyat.setter
    def fiyat(self, deger):       # atarken
        if deger < 0:
            raise ValueError("Negatif")
        self._fiyat = deger'''
SALT = '''class Kare:
    def __init__(self, k):
        self.k = k

    @property
    def alan(self):
        return self.k ** 2

s = Kare(3)'''
KISI = '''class Kisi:
    def __init__(self, ad):
        self.ad = ad
    def tanit(self):
        return "Ben " + self.ad

class Ogrenci(Kisi):              # Kisi üst, Ogrenci alt sınıf
    def __init__(self, ad, no):
        super().__init__(ad)      # üst kurucu adı kurar
        self.no = no
    def tanit(self):              # aynı ad: alttaki kazanır
        return super().tanit() + ", öğrenciyim"'''
KONU['kalitim'] = [
    p('`@property`: metot, nitelik gibi **parantezsiz** okunur.'),
    kur(URUN + '\n\nu = Urun(50)'),
    deger(URUN + '\nu = Urun(50)', ['u.fiyat', ('u.fiyat()', 'sayı çağrılmaz')]),
    yazar(URUN + '\nu = Urun(50)', [
        ('u.fiyat = 80; print(u.fiyat)', 'setter çalışır'), ('u.fiyat = -5', 'atama yapılmaz, 50 kalır')]),
    kur(SALT),
    yazar(SALT, [('print(s.alan)', ''), ('s.alan = 20', 'setter yok, atanamaz')]),
    p('**Kalıtım:** alt sınıf, üst sınıfın nitelik ve metotlarını alır.'),
    kod(KISI + '''

o = Ogrenci("Ali", 101)
print(o.ad, o.no)
print(o.tanit())
print(isinstance(o, Kisi))'''),
    kod('''
class A:
    def __init__(self):
        print("A", end=" ")

class B(A):
    def __init__(self):
        super().__init__()        # önce A, sonra B
        print("B")

B()
'''),
    tuzak('Alt sınıf kendi `__init__`’ini yazıp `super().__init__(ad)` çağırmazsa `o.ad` hiç oluşmaz: **AttributeError**.'),
    ipucu('Alt sınıf boşsa (`pass`) her şey üstten gelir, kurucu da.'),
]

# ------------------------------------------------------------------ Hata türleri (renkli, ayrı konu; testi hata_build.py)
def hatalar(satirlar, kur=''): return yazar(kur, satirlar, ('Kod', 'Sonuç'))


HATA_SINIF = '''class Kitap:
    def __init__(self, ad):
        self.ad = ad
    def goster(self):
        print(ad)
    def yaz():
        print("A")
    @property
    def kod(self):
        return 7

class Roman(Kitap):
    def __init__(self, no):
        self.no = no

k = Kitap("Sefiller")'''
KONU['hatalar'] = [
    elle(['Hata', 'Tek cümleyle'], [
        ['`SyntaxError`', 'yazım bozuk, program hiç başlamaz'],
        ['`IndentationError`', 'girinti (satır başı boşluğu) yanlış'],
        ['`NameError`', 'böyle bir **ad** yok'],
        ['`TypeError`', '**tür** bu işe uymuyor'],
        ['`ValueError`', 'tür doğru, **değer** uygun değil'],
        ['`IndexError`', 'listede ya da metinde o **sıra** yok'],
        ['`KeyError`', 'sözlükte o **anahtar** yok'],
        ['`AttributeError`', 'noktadan sonraki **nitelik / metot** yok'],
        ['`ZeroDivisionError`', 'sıfıra bölme'],
    ]),
    p('**SyntaxError ve IndentationError**'),
    hatalar([
        ('if x = 5: print(x)', '`==` olmalı'), ('print("A"', 'parantez kapanmamış'),
        ('if True print("A")', '`:` unutulmuş'), ('2ad = "Ali"', 'ad rakamla başlamaz'),
        ('class = 5', '`class` ayrılmış sözcük'),
    ]),
    bozuk('if True:\nprint("A")  # girinti yok', 'IndentationError'),
    tuzak('SyntaxError varsa üstteki doğru satırlar da çalışmaz. Öbür hatalarda önceki satırlar ekrana yazılır, sonra program durur.'),
    p('**NameError**'),
    hatalar([
        ('print(sayi)', 'hiç tanımlanmadı'), ('ad = "Ali"; print(Ad)', 'büyük küçük harf'),
        ('print(Merhaba)', 'tırnak yok'), ('prnt("A")', 'yanlış yazılmış fonksiyon'),
        ('print(x); x = 5', 'önce yazdırıldı, sonra tanımlandı'),
    ]),
    bozuk('x = 5\ndef f():\n    x += 1   # x yerel sayılır\nf()', 'UnboundLocalError'),
    p('**TypeError**'),
    hatalar([
        ('"5" + 3', 'metin + sayı'), ('"5" - 3', ''), ('"3" > 2', 'metin ile sayı karşılaştırma'),
        ('len(5)', 'sayının uzunluğu yok'), ('for i in 5: print(i)', '`range(5)` olmalı'),
        ('[1, 2]["0"]', 'indeks tam sayı olmalı'), ('x = 5; x()', 'sayı çağrılmaz'),
        ('s = "ali"; s[0] = "A"', 'metin yerinde değişmez'), ('[3, "a"].sort()', 'karışık tür sıralanmaz'),
        ('L = [1].append(2); L[0]', '`append` → `None`'), ('int([5])', 'liste sayıya çevrilmez'),
    ]),
    bozuk('def topla(a, b):\n    return a + b\ntopla(1)  # eksik argüman', 'TypeError'),
    p('**ValueError**'),
    hatalar([
        ('int("abc")', ''), ('int("3.5")', '`int(3.5)` ise çalışır'), ('int("")', 'boş metin'), ('float("3,5")', 'nokta olmalı'),
        ('[1, 2].remove(5)', 'listede 5 yok'), ('[1, 2].index(5)', 'adı index, hatası Value'),
        ('a, b = [1, 2, 3]', '2 ad, 3 değer'),
    ]),
    p('**IndexError, KeyError, AttributeError**'),
    kur('L = [10, 20, 30]\nd = {"ad": "Ali"}'),
    hatalar([
        ('L[3]', 'son indeks 2'), ('L[-4]', 'en çok -3'), ('[].pop()', 'boş liste'), ('"Ali"[5]', ''),
        ('d["yas"]', ''), ('d[0]', 'sözlükte sıra no yok'), ('del d["yas"]', ''), ('d["yas"] += 1', 'önce okur'),
        ('d.ad', '`d["ad"]` olmalı'), ('L.add(5)', '`append` olmalı'), ('L.len()', '`len(L)` olmalı'),
        ('None.upper()', '`None` dönen sonuçta çok olur'),
    ], 'L = [10, 20, 30]\nd = {"ad": "Ali"}'),
    p('**Sınıf ve nesnede**'),
    kur(HATA_SINIF),
    hatalar([
        ('k.renk', 'böyle nitelik yok'), ('Kitap()', '`ad` verilmedi'), ('k.goster()', 'içeride `self.ad` olmalı'),
        ('k.yaz()', 'metotta `self` yok'), ('k.kod()', 'property parantezsiz okunur'), ('k.kod = 9', 'setter yok'),
        ('len(k)', '`__len__` yok'), ('k < k', '`__lt__` yok'), ('k[0]', '`__getitem__` yok'),
        ('Roman(5).ad', '`super().__init__` çağrılmadı'),
    ], HATA_SINIF),
    p('**ZeroDivisionError ve daha seyrek görülenler**'),
    hatalar([
        ('5 / 0', ''), ('5 // 0', ''), ('5 % 0', ''), ('sum([]) / len([])', 'boş listenin ortalaması'),
        ('import maht', 'modül adı yanlış'), ('from math import topla', 'modülde böyle ad yok'),
        ('open("yok.txt")', 'dosya yok'), ('assert 5 < 3', 'koşul yanlış çıktı'),
        ('f = lambda: f(); f()', 'kendini durmadan çağırır'), ('2.0 ** 5000', 'sonuç float’a sığmaz'),
    ]),
    p('**Karıştırılanlar:** aynı görünen iki satır, farklı sonuç'),
    kur('L = [1, 2, 3]\nd = {"a": 1}'),
    hatalar([
        ('int("a")', 'metin ama değeri kötü'), ('int([1])', 'türü kötü'),
        ('L[9]', 'sıra yok'), ('L["a"]', 'indeks metin olamaz'),
        ('d["b"]', 'anahtar'), ('d.b', 'nitelik'), ('b', 'ad'),
        ('L.index(9)', 'değer bulunamadı'), ('L.pop(9)', 'sıra bulunamadı'),
    ], 'L = [1, 2, 3]\nd = {"a": 1}'),
    p('**Hata vermeyenler**'),
    deger('L = [1, 2, 3]\nd = {"a": 1}', [
        ('L[9:]', 'dilim taşınca boş liste'), ('d.get("b")', ''), ('"5" * 3', 'metin tekrarlanır'), ('"3" == 3', 'eşitlik sorulabilir'),
        ('"abc".find("z")', '`index` olsaydı ValueError'), ('int(3.9)', ''), ('True + 1', ''),
    ]),
    ipucu('Önce sor: yazım mı bozuk (**Syntax**), ad mı yok (**Name**), tür mü uymuyor (**Type**), tür tamam da değer mi kötü (**Value**)?'),
    ipucu('Parantez türü ipucu verir: listede `[ ]` → **Index**, sözlükte `[ ]` → **Key**, nokta → **Attribute**.'),
]

# ------------------------------------------------------------------ Son bakış
son_bakis('temel', 'print("5" + "3")', '53', '`"5" + "3"` toplamaz, `53` metnini verir')
son_bakis('operator', 'print(6 / 3)', '2.0', '`6 / 3` sonucu `2` değil `2.0`')
son_bakis('dongu', 'print(list(range(1, 4)))', '[1, 2, 3]', '`range(1, 4)` ve `L[1:4]` içinde 4 yoktur')
son_bakis('liste', 'L = [2, 1]\nprint(L.sort())', 'None', '`print(L.sort())` ekrana `None` yazar')
son_bakis('liste', 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)', '[1, 2, 3]', '`b = a` kopya değildir, `b` değişince `a` da değişir')
son_bakis('fonksiyon', 'def f():\n    x = 5\nprint(f())', 'None', '`return` yoksa fonksiyonun değeri `None`')
son_bakis('slice', 'L = [1]\nprint(L[10:])', '[]', '`L[10:]` boş liste, `L[10]` ise IndexError')
son_bakis('sozluk', 'd = {"a": 1}\nprint(1 in d, d.get("b"))', 'False None', '`in` sözlükte anahtara bakar; `get` hata yerine `None` verir')
son_bakis('sinif', 'class A:\n    def __init__(self):\n        x = 5\nprint(A().x)', 'AttributeError', '`__init__` içinde `self.` yoksa nitelik oluşmaz')
son_bakis('ozel', 'class A:\n    pass\nprint(A() == A())', 'False', '`__eq__` yoksa bilgileri aynı iki nesne eşit değildir')
son_bakis('hata', 'def f():\n    try:\n        return "A"\n    finally:\n        print("B")\nprint(f())', 'B\nA', '`finally`, `return`’den bile önce yazar')
son_bakis('kalitim', URUN + '\nUrun(5).fiyat()', 'TypeError', '`@property` parantezle çağrılmaz: `u.fiyat()` TypeError')

hedef = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'konu.js')
j = lambda x: json.dumps(x, ensure_ascii=False)
with open(hedef, 'w', encoding='utf-8', newline='\n') as f:
    f.write('/* tools/konu_build.py üretir, elle düzenleme. Sonuçların hepsi Python ile çalıştırılarak yazıldı. */\n')
    f.write('(function () {\n  var K = {\n' + ',\n'.join('    %s: [\n      %s\n    ]' % (k, ',\n      '.join(map(j, v))) for k, v in KONU.items()) + '\n  };\n')
    f.write('  window.TOPICS.forEach(function (t) { t.blocks = K[t.id] || []; });\n')
    f.write('  window.TRAPS = [\n    ' + ',\n    '.join(map(j, TUZAK)) + '\n  ];\n})();\n')

for k, v in KONU.items():
    print('\n#', k)
    for b in v:
        for r in b.get('rows', []): print('  ', ' | '.join(r))
        if b.get('out'): print('   >', b['out'].replace('\n', ' ⏎ '))
