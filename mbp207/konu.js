/* tools/konu_build.py üretir, elle düzenleme. Sonuçların hepsi Python ile çalıştırılarak yazıldı. */
(function () {
  var K = {
    temel: [
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`int(\"7\")`", "`7`", "metin → tam sayı"], ["`float(\"3.5\")`", "`3.5`", "metin → ondalıklı"], ["`str(7)`", "`'7'`", "sayı → metin"], ["`int(3.9)`", "`3`", "yuvarlamaz, keser"], ["`int(\"3.5\")`", "**ValueError**", "önce `float` gerekir"], ["`\"5\" + \"3\"`", "`'53'`", "metinler yan yana eklenir"], ["`\"5\" + 3`", "**TypeError**", "metin + sayı olmaz"], ["`\"5\" * 3`", "`'555'`", "metni tekrarlar"], ["`int(\"7\") + 3.0`", "`10.0`", "int + float = float"], ["`type(3.0)`", "`<class 'float'>`", ""]]},
      {"t": "table", "head": ["Komut", "Ekranda", "Not"], "rows": [["`print(\"a\", \"b\", 20)`", "`a b 20`", "virgül araya boşluk koyar"], ["`print(\"a\", end=\" \"); print(\"b\")`", "`a b`", "`end` alt satıra geçirmez"], ["`print(\"a\", \"b\", sep=\"-\")`", "`a-b`", ""]]},
      {"t": "trap", "text": "`input()` hep **str** verir. Sayı lazımsa `int(input())` ya da `float(input())`."}
    ],
    metin: [
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`\" Ali Can \".strip()`", "`'Ali Can'`", "baştaki ve sondaki boşluk gider"], ["`\"ali can\".title()`", "`'Ali Can'`", "her kelime büyük başlar"], ["`\"ali can\".capitalize()`", "`'Ali can'`", "yalnız ilk harf büyük"], ["`\"kod\".upper()`", "`'KOD'`", ""], ["`\"KOD\".lower()`", "`'kod'`", ""], ["`\"kek\".replace(\"k\", \"t\")`", "`'tet'`", "hepsini değiştirir"], ["`\"a,b,c\".split(\",\")`", "`['a', 'b', 'c']`", "metin → liste"], ["`\"-\".join([\"a\", \"b\"])`", "`'a-b'`", "liste → metin"], ["`len(\"Merhaba\")`", "`7`", ""], ["`\"ali\" in \"kalite\"`", "`True`", ""]]},
      {"t": "code", "code": "ad = \"Ece\"\nx = 7 / 3"},
      {"t": "table", "head": ["f-string", "Değeri", "Not"], "rows": [["`f\"Merhaba {ad}\"`", "`'Merhaba Ece'`", ""], ["`f\"{x:.2f}\"`", "`'2.33'`", "2 basamak"], ["`f\"{2.5:.0f}\"`", "`'2'`", ".5 çift sayıya yuvarlanır"], ["`f\"{3.5:.0f}\"`", "`'4'`", ""]]},
      {"t": "trap", "text": "Metotlar metni değiştirmez, yenisini verir: `ad.upper()` tek başına işe yaramaz, `ad = ad.upper()` yaz."},
      {"t": "tip", "text": "Zincir soldan sağa okunur: `ad.strip().title()` önce boşluğu siler, sonra büyütür."}
    ],
    operator: [
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`6 / 3`", "`2.0`", "bölme hep float"], ["`17 // 5`", "`3`", "tam bölme"], ["`17 % 5`", "`2`", "kalan"], ["`2 ** 3`", "`8`", "üs"], ["`7 != 5`", "`True`", "eşit değil"], ["`\"Zor\" == \"zor\"`", "`False`", "büyük küçük harf fark eder"], ["`0 < 5 < 10`", "`True`", "zincir geçerli"]]},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`True and False`", "`False`", "ikisi de doğru olmalı"], ["`True or False`", "`True`", "biri yeter"], ["`not True or True`", "`True`", "önce `not`"], ["`True or False and False`", "`True`", "`and`, `or`dan önce"]]},
      {"t": "tip", "text": "Öncelik: `not` → `and` → `or`. Çift mi? `n % 2 == 0`. Son basamak: `n % 10`."},
      {"t": "trap", "text": "`=` atar, `==` karşılaştırır. `x += 2` ile `x = x + 2` aynıdır."}
    ],
    kosul: [
      {"t": "code", "code": "puan = 85\nif puan >= 90:\n    print(\"A\")\nelif puan >= 80:\n    print(\"B\")      # ilk doğru dal çalışır\nelif puan >= 50:\n    print(\"C\")      # bu da doğru ama bakılmaz\nelse:\n    print(\"F\")", "out": "B"},
      {"t": "code", "code": "ay = \"1\"\nmatch ay:\n    case \"12\" | \"1\" | \"2\":   # | = veya\n        print(\"Kış\")\n    case _:                  # hiçbiri tutmazsa\n        print(\"Geçersiz\")", "out": "Kış"},
      {"t": "table", "head": ["if için", "Sayılır", "Not"], "rows": [["`bool(\"\")`", "`False`", "boş metin"], ["`bool(0)`", "`False`", ""], ["`bool([])`", "`False`", "boş liste"], ["`bool(\"0\")`", "`True`", "dolu metin"]]},
      {"t": "trap", "text": "Alt alta iki `if` birbirinden bağımsızdır, ikisi de çalışabilir. `if` + `elif` ise tek dal çalıştırır."},
      {"t": "tip", "text": "`elif` ve `else` tek başına olmaz: **SyntaxError**. `input` metin verdiği için `case \"1\"` tırnaklı yazılır."}
    ],
    fonksiyon: [
      {"t": "code", "code": "def topla(a, b=2):\n    return a + b\n\ndef yaz(x):\n    print(x * 2)\n\ndef ikisi(a, b):\n    return a + b, a * b"},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`topla(5)`", "`7`", "`b` varsayılan: 2"], ["`topla(5, 1)`", "`6`", ""], ["`topla(b=1, a=9)`", "`10`", "adıyla verince sıra önemsiz"], ["`topla()`", "**TypeError**", "`a` zorunlu"], ["`ikisi(2, 5)`", "`(7, 10)`", "iki değer = demet"]]},
      {"t": "code", "code": "def yaz(x):\n    print(x * 2)\n\ny = yaz(3)      # print ekrana yazar\nprint(y)        # return yoksa None", "out": "6\nNone"},
      {"t": "tip", "text": "`return` fonksiyonu bitirir, altındaki satır çalışmaz. İki değeri ayrı almak için: `x, y = ikisi(2, 5)`."},
      {"t": "trap", "text": "Fonksiyonun içinde doğan değişken dışarıda yoktur: **NameError**."}
    ],
    dongu: [
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`list(range(4))`", "`[0, 1, 2, 3]`", "0’dan başlar, 4 yok"], ["`list(range(1, 4))`", "`[1, 2, 3]`", "bitiş dahil değil"], ["`list(range(2, 10, 3))`", "`[2, 5, 8]`", "üçer atlar"], ["`list(range(10, 0, -3))`", "`[10, 7, 4, 1]`", "geri sayar"], ["`list(range(5, 1))`", "`[]`", "adım yok, boş"], ["`list(enumerate([\"a\", \"b\"], 1))`", "`[(1, 'a'), (2, 'b')]`", "sıra + değer, 1’den başlar"], ["`list(zip([1, 2, 3], [4, 5]))`", "`[(1, 4), (2, 5)]`", "kısa olan bitince durur"]]},
      {"t": "table", "head": ["Komut", "Ne yapar"], "rows": [["`break`", "döngüden çıkar"], ["`continue`", "bu turun kalanını atlar"], ["`pass`", "hiçbir şey yapmaz"], ["döngünün `else`’i", "`break` olmadıysa sonda çalışır"]]},
      {"t": "code", "code": "i = 10\nwhile i > 0:\n    i -= 3\n    print(i, end=\" \")   # önce azalt, sonra yaz: eksiye düşer", "out": "7 4 1 -2 "},
      {"t": "code", "code": "while True:                 # doğru girilene kadar sor\n    try:\n        n = int(input(\"Sayı: \"))\n        break\n    except ValueError:\n        print(\"Tekrar\")\nprint(n * 2)", "out": "Sayı: abc\nTekrar\nSayı: 12\n24"},
      {"t": "tip", "text": "Kâğıtta tablo yap: her tur için `i` ve `toplam`. İç içe döngüde tur sayıları çarpılır: 3 × 4 = 12."},
      {"t": "trap", "text": "`for x in L: x *= 2` listeyi değiştirmez. `break` ile çıkınca `i` son değerinde kalır."}
    ],
    liste: [
      {"t": "code", "code": "L = [3, 1, 2]"},
      {"t": "table", "head": ["Komut", "L artık", "Not"], "rows": [["`L.append(9)`", "`[3, 1, 2, 9]`", "sona tek eleman"], ["`L.append([8, 9])`", "`[3, 1, 2, [8, 9]]`", "liste de tek eleman sayılır"], ["`L.extend([8, 9])`", "`[3, 1, 2, 8, 9]`", "tek tek ekler"], ["`L.insert(1, 9)`", "`[3, 9, 1, 2]`", "1. indekse"], ["`L[0] = 7`", "`[7, 1, 2]`", ""], ["`L.pop()`", "`[3, 1]`", "sondakini siler ve verir"], ["`L.pop(0)`", "`[1, 2]`", "indeksle siler"], ["`L.remove(3)`", "`[1, 2]`", "değerle siler, ilk bulduğunu"], ["`L.sort()`", "`[1, 2, 3]`", "yerinde sıralar"], ["`L.reverse()`", "`[2, 1, 3]`", ""]]},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`L[0]`", "`3`", ""], ["`L[-1]`", "`2`", "son eleman"], ["`L[3]`", "**IndexError**", "indeks 0, 1, 2"], ["`len(L)`", "`3`", ""], ["`sum(L)`", "`6`", ""], ["`max(L)`", "`3`", ""], ["`sorted(L)`", "`[1, 2, 3]`", "yeni liste, L aynı kalır"], ["`L.sort()`", "`None`", "L sıralanır ama değeri yok"], ["`L.pop()`", "`2`", "silinen elemanı verir"], ["`L.index(3)`", "`0`", "3 kaçıncı indekste"], ["`[1, 2, 1].count(1)`", "`2`", "kaç tane var"], ["`1 in L`", "`True`", ""], ["`[1, 2] * 2`", "`[1, 2, 1, 2]`", ""], ["`[1, 2] + [3]`", "`[1, 2, 3]`", ""]]},
      {"t": "trap", "text": "`b = a` kopya değildir, ikisi aynı listedir: `b.append(3)` yapınca `a` da değişir. Kopya: `b = a[:]`."},
      {"t": "tip", "text": "`append` ile `len` 1 artar, `extend` ile eklenen eleman sayısı kadar."}
    ],
    slice: [
      {"t": "code", "code": "L = [10, 20, 30, 40, 50]\n#     0   1   2   3   4\n#    -5  -4  -3  -2  -1"},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`L[1:3]`", "`[20, 30]`", "3 dahil değil"], ["`L[:2]`", "`[10, 20]`", "ilk iki"], ["`L[3:]`", "`[40, 50]`", "3’ten sona"], ["`L[-2:]`", "`[40, 50]`", "son iki"], ["`L[:-1]`", "`[10, 20, 30, 40]`", "sonuncu hariç"], ["`L[::2]`", "`[10, 30, 50]`", "ikişer"], ["`L[1::2]`", "`[20, 40]`", "1’den ikişer"], ["`L[::-1]`", "`[50, 40, 30, 20, 10]`", "ters"], ["`L[:2] + L[3:]`", "`[10, 20, 40, 50]`", "2. indeks atıldı"], ["`L[10:]`", "`[]`", "dilim taşarsa hata yok"], ["`L[10]`", "**IndexError**", "tek indeks taşarsa hata"]]},
      {"t": "table", "head": ["Metinde de aynı", "Değeri", "Not"], "rows": [["`\"Python\"[1:-1]`", "`'ytho'`", ""], ["`\"Python\"[:2]`", "`'Py'`", ""], ["`\"merhaba\"[::-1]`", "`'abahrem'`", ""], ["`\"merhaba\"[::-1][:3]`", "`'aba'`", "önce ters, sonra ilk üç"]]},
      {"t": "tip", "text": "`L[a:b]` içinde **b − a** eleman vardır. Kalıp: `[başla:dur:adım]`."}
    ],
    sozluk: [
      {"t": "code", "code": "d = {\"çay\": 15,\n     \"kahve\": 45}"},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`d[\"çay\"]`", "`15`", ""], ["`d[\"kek\"]`", "**KeyError**", "olmayan anahtar"], ["`d.get(\"kek\")`", "`None`", "hata vermez"], ["`d.get(\"kek\", 0)`", "`0`", "yoksa 0"], ["`\"çay\" in d`", "`True`", "anahtara bakar"], ["`15 in d`", "`False`", "değere bakmaz"], ["`15 in d.values()`", "`True`", ""], ["`len(d)`", "`2`", ""], ["`list(d)`", "`['çay', 'kahve']`", ""], ["`list(d.values())`", "`[15, 45]`", ""], ["`list(d.items())`", "`[('çay', 15), ('kahve', 45)]`", ""]]},
      {"t": "table", "head": ["Komut", "d artık", "Not"], "rows": [["`d[\"kek\"] = 120`", "`{'çay': 15, 'kahve': 45, 'kek': 120}`", "yoksa ekler"], ["`d[\"çay\"] = 20`", "`{'çay': 20, 'kahve': 45}`", "varsa değiştirir"], ["`d[\"çay\"] += 1`", "`{'çay': 16, 'kahve': 45}`", ""], ["`del d[\"çay\"]`", "`{'kahve': 45}`", ""], ["`d.pop(\"kahve\")`", "`{'çay': 15}`", "siler ve değerini verir"]]},
      {"t": "code", "code": "d = {\"çay\": 15,\n     \"kahve\": 45}\nfor k in d:                 # anahtarlar\n    print(k, end=\" \")\nprint()\nfor k, v in d.items():      # anahtar + değer\n    print(k, v, end=\" \")", "out": "çay kahve \nçay 15 kahve 45 "},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`{\"a\": 1, \"a\": 2}`", "`{'a': 2}`", "aynı anahtar: sonuncu kalır"], ["`{1: \"bir\"}[1.0]`", "`'bir'`", "`1 == 1.0`"], ["`{\"Ece\": {\"Final\": 95}}[\"Ece\"][\"Final\"]`", "`95`", "iç içe: soldan sağa"], ["`{\"Can\": [70, 80]}[\"Can\"][1]`", "`80`", ""]]},
      {"t": "code", "code": "d = {\"a\": [1]}\nd[\"a\"].append(2)            # değer liste olabilir\nprint(d)", "out": "{'a': [1, 2]}"},
      {"t": "tip", "text": "Sayma kalıbı: `d[x] = d.get(x, 0) + 1`."}
    ],
    sinif: [
      {"t": "code", "code": "class Kedi:\n    def __init__(self, ad, yas=1):\n        self.ad = ad\n        self.yas = yas\n\n    def buyu(self):\n        self.yas += 1\n\n    def bilgi(self):\n        return self.ad + \" \" + str(self.yas)\n\nk = Kedi(\"Pamuk\", 3)"},
      {"t": "table", "head": ["Kodda", "Adı"], "rows": [["`Kedi`", "sınıf (class): kalıp"], ["`k`", "nesne (object, instance): kalıptan çıkan örnek"], ["`k.ad`", "nitelik (attribute): taşıdığı bilgi"], ["`k.bilgi()`", "metot (method): yapabildiği iş"], ["`__init__`", "kurucu (constructor): nesne doğarken kendiliğinden çalışır"], ["`self`", "metodun çağrıldığı nesne"], ["`self.ad = ad`", "solda nitelik, sağda gelen parametre"]]},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`k.ad`", "`'Pamuk'`", ""], ["`k.bilgi()`", "`'Pamuk 3'`", ""], ["`Kedi.bilgi(k)`", "`'Pamuk 3'`", "`k.bilgi()` ile aynı"], ["`Kedi(\"Tekir\").yas`", "`1`", "varsayılan 1"], ["`Kedi()`", "**TypeError**", "`ad` eksik"], ["`k.renk`", "**AttributeError**", "böyle nitelik yok"], ["`k.buyu()`", "`None`", "`return` yok"], ["`isinstance(k, Kedi)`", "`True`", ""]]},
      {"t": "code", "code": "class Kedi:\n    def __init__(self, ad, yas=1):\n        self.ad = ad\n        self.yas = yas\n\na = Kedi(\"Pamuk\", 3)\nb = a                    # yeni nesne değil, aynısı\nb.yas = 9\nc = Kedi(\"Pamuk\", 3)     # ayrı nesne\nprint(a.yas, c.yas)", "out": "9 3"},
      {"t": "table", "head": ["Komut", "Ekranda", "Not"], "rows": [["`k.yas = 7; print(k.yas)`", "`7`", "dışarıdan değişir"], ["`k.renk = \"gri\"; print(k.renk)`", "`gri`", "dışarıdan yeni nitelik de eklenir"]]},
      {"t": "code", "code": "class K:\n    sayac = 0            # sınıf niteliği: hepsi paylaşır\na = K()\nb = K()\nK.sayac += 1\nprint(a.sayac, b.sayac)", "out": "1 1"},
      {"t": "code", "code": "class Kedi:\n    def __init__(self, ad, yas=1):\n        self.ad = ad\n        self.yas = yas\n\nkediler = [Kedi(\"Pamuk\", 1), Kedi(\"Tekir\", 5)]\ntoplam = 0\nfor k in kediler:        # k her turda bir nesne\n    toplam += k.yas\nprint(toplam, kediler[1].ad)", "out": "6 Tekir"},
      {"t": "trap", "text": "Metodun içinde `self.` unutulursa **NameError** (`ad` değil `self.ad`). `def yaz():` yazıp `self` koymazsan çağırınca **TypeError**."},
      {"t": "tip", "text": "Parantez yoksa metot çalışmaz: `print(k.bilgi)` ekrana `<bound method ...>` yazar."}
    ],
    ozel: [
      {"t": "table", "head": ["Sen yazarsın", "Python çağırır", "Metot yoksa"], "rows": [["`print(k)`, `str(k)`, `f\"{k}\"`", "`__str__`", "yoksa: `<__main__.Kedi object at 0x...>`"], ["`a == b`, `k in liste`, `liste.remove(k)`", "`__eq__`", "yoksa: aynı nesne mi diye bakar"], ["`a < b`, `min`, `max`, `sorted`", "`__lt__`", "yoksa: **TypeError**"], ["`len(b)`", "`__len__`", "yoksa: **TypeError**"], ["`b[0]`, `for k in b`", "`__getitem__`", "yoksa: **TypeError**"]]},
      {"t": "code", "code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n    def __str__(self):\n        return f\"{self.ad} ({self.yas})\"\n    def __eq__(self, other):\n        return self.ad == other.ad\n    def __lt__(self, other):\n        return self.yas < other.yas\n\na = Kedi(\"Pamuk\", 3)\nb = Kedi(\"Tekir\", 5)"},
      {"t": "table", "head": ["Komut", "Ekranda", "Not"], "rows": [["`print(a)`", "`Pamuk (3)`", ""], ["`print(a == Kedi(\"Pamuk\", 9))`", "`True`", "yalnız ada bakıyor"], ["`print(a < b)`", "`True`", ""], ["`print(max([a, b]))`", "`Tekir (5)`", "yaşa göre"], ["`print(min([a, b]).ad)`", "`Pamuk`", ""], ["`print(Kedi(\"Tekir\", 0) in [a, b])`", "`True`", "`in` de `__eq__` kullanır"]]},
      {"t": "code", "code": "# K sınıfında yalnız __init__ var\nx = K(\"Pamuk\", 3)\ny = K(\"Pamuk\", 3)"},
      {"t": "table", "head": ["Komut", "Ekranda", "Not"], "rows": [["`print(x)`", "`<__main__.K object at 0x...>`", "`__str__` yok"], ["`print(x == y)`", "`False`", "bilgiler aynı, nesneler ayrı"], ["`print(x < y)`", "**TypeError**", ""], ["`print(len(x))`", "**TypeError**", ""]]},
      {"t": "p", "text": "**Kompozisyon:** bir nesnenin içinde başka nesneler tutması."},
      {"t": "code", "code": "class Barinak:\n    def __init__(self):\n        self.kediler = []\n    def ekle(self, k):\n        self.kediler.append(k)\n    def __len__(self):\n        return len(self.kediler)\n    def __getitem__(self, i):\n        return self.kediler[i]\n\nb = Barinak()\nb.ekle(\"Pamuk\")\nb.ekle(\"Tekir\")\nprint(len(b), b[0])\nfor k in b:\n    print(k, end=\" \")", "out": "2 Pamuk\nPamuk Tekir "},
      {"t": "trap", "text": "`__str__` metin **return** etmeli. İçinde `print` varsa önce o yazar, sonra **TypeError** gelir."}
    ],
    hata: [
      {"t": "table", "head": ["Kod", "Hata", "Not"], "rows": [["`int(\"abc\")`", "**ValueError**", "değer uygun değil"], ["`float(\"3,5\")`", "**ValueError**", "virgül olmaz"], ["`\"5\" + 3`", "**TypeError**", "türler uyuşmuyor"], ["`10 / 0`", "**ZeroDivisionError**", ""], ["`[1, 2][5]`", "**IndexError**", "listede indeks yok"], ["`{\"a\": 1}[\"b\"]`", "**KeyError**", "sözlükte anahtar yok"], ["`sonuc`", "**NameError**", "tanımsız ad"], ["`\"ali\".yas`", "**AttributeError**", "böyle nitelik yok"]]},
      {"t": "table", "head": ["Blok", "Ne zaman çalışır"], "rows": [["`try`", "hep başlar, hata çıkınca kalanı atlanır"], ["`except`", "hata uyuyorsa"], ["`else`", "hata hiç çıkmadıysa"], ["`finally`", "her durumda, `return` olsa bile"]]},
      {"t": "code", "code": "def bol(a, b):\n    try:\n        x = a / b\n    except ZeroDivisionError:\n        print(\"Sıfır\", end=\" \")\n    else:\n        print(x, end=\" \")\n    finally:\n        print(\"Bitti\")\n\nbol(10, 2)\nbol(10, 0)", "out": "5.0 Bitti\nSıfır Bitti"},
      {"t": "code", "code": "def kontrol(n):\n    if n < 0:\n        raise ValueError(\"Negatif\")   # bilerek hata fırlat\n    print(\"Geçerli\")\n\ntry:\n    kontrol(-1)\n    print(\"Devam\")                    # atlanır\nexcept ValueError as e:\n    print(\"Hata:\", e)", "out": "Hata: Negatif"},
      {"t": "tip", "text": "Birden çok tür: `except (ValueError, TypeError):`. Hepsi: `except Exception:`."},
      {"t": "trap", "text": "`except` türü uymuyorsa hata yakalanmaz, program o hatayla durur."}
    ],
    kalitim: [
      {"t": "p", "text": "`@property`: metot, nitelik gibi **parantezsiz** okunur."},
      {"t": "code", "code": "class Urun:\n    def __init__(self, fiyat):\n        self._fiyat = fiyat\n\n    @property\n    def fiyat(self):              # okurken\n        return self._fiyat\n\n    @fiyat.setter\n    def fiyat(self, deger):       # atarken\n        if deger < 0:\n            raise ValueError(\"Negatif\")\n        self._fiyat = deger\n\nu = Urun(50)"},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`u.fiyat`", "`50`", ""], ["`u.fiyat()`", "**TypeError**", "sayı çağrılmaz"]]},
      {"t": "table", "head": ["Komut", "Ekranda", "Not"], "rows": [["`u.fiyat = 80; print(u.fiyat)`", "`80`", "setter çalışır"], ["`u.fiyat = -5`", "**ValueError**", "atama yapılmaz, 50 kalır"]]},
      {"t": "code", "code": "class Kare:\n    def __init__(self, k):\n        self.k = k\n\n    @property\n    def alan(self):\n        return self.k ** 2\n\ns = Kare(3)"},
      {"t": "table", "head": ["Komut", "Ekranda", "Not"], "rows": [["`print(s.alan)`", "`9`", ""], ["`s.alan = 20`", "**AttributeError**", "setter yok, atanamaz"]]},
      {"t": "p", "text": "**Kalıtım:** alt sınıf, üst sınıfın nitelik ve metotlarını alır."},
      {"t": "code", "code": "class Kisi:\n    def __init__(self, ad):\n        self.ad = ad\n    def tanit(self):\n        return \"Ben \" + self.ad\n\nclass Ogrenci(Kisi):              # Kisi üst, Ogrenci alt sınıf\n    def __init__(self, ad, no):\n        super().__init__(ad)      # üst kurucu adı kurar\n        self.no = no\n    def tanit(self):              # aynı ad: alttaki kazanır\n        return super().tanit() + \", öğrenciyim\"\n\no = Ogrenci(\"Ali\", 101)\nprint(o.ad, o.no)\nprint(o.tanit())\nprint(isinstance(o, Kisi))", "out": "Ali 101\nBen Ali, öğrenciyim\nTrue"},
      {"t": "code", "code": "class A:\n    def __init__(self):\n        print(\"A\", end=\" \")\n\nclass B(A):\n    def __init__(self):\n        super().__init__()        # önce A, sonra B\n        print(\"B\")\n\nB()", "out": "A B"},
      {"t": "trap", "text": "Alt sınıf kendi `__init__`’ini yazıp `super().__init__(ad)` çağırmazsa `o.ad` hiç oluşmaz: **AttributeError**."},
      {"t": "tip", "text": "Alt sınıf boşsa (`pass`) her şey üstten gelir, kurucu da."}
    ],
    hatalar: [
      {"t": "table", "head": ["Hata", "Tek cümleyle"], "rows": [["`SyntaxError`", "yazım bozuk, program hiç başlamaz"], ["`IndentationError`", "girinti (satır başı boşluğu) yanlış"], ["`NameError`", "böyle bir **ad** yok"], ["`TypeError`", "**tür** bu işe uymuyor"], ["`ValueError`", "tür doğru, **değer** uygun değil"], ["`IndexError`", "listede ya da metinde o **sıra** yok"], ["`KeyError`", "sözlükte o **anahtar** yok"], ["`AttributeError`", "noktadan sonraki **nitelik / metot** yok"], ["`ZeroDivisionError`", "sıfıra bölme"]]},
      {"t": "p", "text": "**SyntaxError ve IndentationError**"},
      {"t": "table", "head": ["Kod", "Sonuç", "Not"], "rows": [["`if x = 5: print(x)`", "**SyntaxError**", "`==` olmalı"], ["`print(\"A\"`", "**SyntaxError**", "parantez kapanmamış"], ["`if True print(\"A\")`", "**SyntaxError**", "`:` unutulmuş"], ["`2ad = \"Ali\"`", "**SyntaxError**", "ad rakamla başlamaz"], ["`class = 5`", "**SyntaxError**", "`class` ayrılmış sözcük"]]},
      {"t": "code", "code": "if True:\nprint(\"A\")  # girinti yok", "out": "IndentationError"},
      {"t": "trap", "text": "SyntaxError varsa üstteki doğru satırlar da çalışmaz. Öbür hatalarda önceki satırlar ekrana yazılır, sonra program durur."},
      {"t": "p", "text": "**NameError**"},
      {"t": "table", "head": ["Kod", "Sonuç", "Not"], "rows": [["`print(sayi)`", "**NameError**", "hiç tanımlanmadı"], ["`ad = \"Ali\"; print(Ad)`", "**NameError**", "büyük küçük harf"], ["`print(Merhaba)`", "**NameError**", "tırnak yok"], ["`prnt(\"A\")`", "**NameError**", "yanlış yazılmış fonksiyon"], ["`print(x); x = 5`", "**NameError**", "önce yazdırıldı, sonra tanımlandı"]]},
      {"t": "code", "code": "x = 5\ndef f():\n    x += 1   # x yerel sayılır\nf()", "out": "UnboundLocalError"},
      {"t": "p", "text": "**TypeError**"},
      {"t": "table", "head": ["Kod", "Sonuç", "Not"], "rows": [["`\"5\" + 3`", "**TypeError**", "metin + sayı"], ["`\"5\" - 3`", "**TypeError**", ""], ["`\"3\" > 2`", "**TypeError**", "metin ile sayı karşılaştırma"], ["`len(5)`", "**TypeError**", "sayının uzunluğu yok"], ["`for i in 5: print(i)`", "**TypeError**", "`range(5)` olmalı"], ["`[1, 2][\"0\"]`", "**TypeError**", "indeks tam sayı olmalı"], ["`x = 5; x()`", "**TypeError**", "sayı çağrılmaz"], ["`s = \"ali\"; s[0] = \"A\"`", "**TypeError**", "metin yerinde değişmez"], ["`[3, \"a\"].sort()`", "**TypeError**", "karışık tür sıralanmaz"], ["`L = [1].append(2); L[0]`", "**TypeError**", "`append` → `None`"], ["`int([5])`", "**TypeError**", "liste sayıya çevrilmez"]]},
      {"t": "code", "code": "def topla(a, b):\n    return a + b\ntopla(1)  # eksik argüman", "out": "TypeError"},
      {"t": "p", "text": "**ValueError**"},
      {"t": "table", "head": ["Kod", "Sonuç", "Not"], "rows": [["`int(\"abc\")`", "**ValueError**", ""], ["`int(\"3.5\")`", "**ValueError**", "`int(3.5)` ise çalışır"], ["`int(\"\")`", "**ValueError**", "boş metin"], ["`float(\"3,5\")`", "**ValueError**", "nokta olmalı"], ["`[1, 2].remove(5)`", "**ValueError**", "listede 5 yok"], ["`[1, 2].index(5)`", "**ValueError**", "adı index, hatası Value"], ["`a, b = [1, 2, 3]`", "**ValueError**", "2 ad, 3 değer"]]},
      {"t": "p", "text": "**IndexError, KeyError, AttributeError**"},
      {"t": "code", "code": "L = [10, 20, 30]\nd = {\"ad\": \"Ali\"}"},
      {"t": "table", "head": ["Kod", "Sonuç", "Not"], "rows": [["`L[3]`", "**IndexError**", "son indeks 2"], ["`L[-4]`", "**IndexError**", "en çok -3"], ["`[].pop()`", "**IndexError**", "boş liste"], ["`\"Ali\"[5]`", "**IndexError**", ""], ["`d[\"yas\"]`", "**KeyError**", ""], ["`d[0]`", "**KeyError**", "sözlükte sıra no yok"], ["`del d[\"yas\"]`", "**KeyError**", ""], ["`d[\"yas\"] += 1`", "**KeyError**", "önce okur"], ["`d.ad`", "**AttributeError**", "`d[\"ad\"]` olmalı"], ["`L.add(5)`", "**AttributeError**", "`append` olmalı"], ["`L.len()`", "**AttributeError**", "`len(L)` olmalı"], ["`None.upper()`", "**AttributeError**", "`None` dönen sonuçta çok olur"]]},
      {"t": "p", "text": "**Sınıf ve nesnede**"},
      {"t": "code", "code": "class Kitap:\n    def __init__(self, ad):\n        self.ad = ad\n    def goster(self):\n        print(ad)\n    def yaz():\n        print(\"A\")\n    @property\n    def kod(self):\n        return 7\n\nclass Roman(Kitap):\n    def __init__(self, no):\n        self.no = no\n\nk = Kitap(\"Sefiller\")"},
      {"t": "table", "head": ["Kod", "Sonuç", "Not"], "rows": [["`k.renk`", "**AttributeError**", "böyle nitelik yok"], ["`Kitap()`", "**TypeError**", "`ad` verilmedi"], ["`k.goster()`", "**NameError**", "içeride `self.ad` olmalı"], ["`k.yaz()`", "**TypeError**", "metotta `self` yok"], ["`k.kod()`", "**TypeError**", "property parantezsiz okunur"], ["`k.kod = 9`", "**AttributeError**", "setter yok"], ["`len(k)`", "**TypeError**", "`__len__` yok"], ["`k < k`", "**TypeError**", "`__lt__` yok"], ["`k[0]`", "**TypeError**", "`__getitem__` yok"], ["`Roman(5).ad`", "**AttributeError**", "`super().__init__` çağrılmadı"]]},
      {"t": "p", "text": "**ZeroDivisionError ve daha seyrek görülenler**"},
      {"t": "table", "head": ["Kod", "Sonuç", "Not"], "rows": [["`5 / 0`", "**ZeroDivisionError**", ""], ["`5 // 0`", "**ZeroDivisionError**", ""], ["`5 % 0`", "**ZeroDivisionError**", ""], ["`sum([]) / len([])`", "**ZeroDivisionError**", "boş listenin ortalaması"], ["`import maht`", "**ModuleNotFoundError**", "modül adı yanlış"], ["`from math import topla`", "**ImportError**", "modülde böyle ad yok"], ["`open(\"yok.txt\")`", "**FileNotFoundError**", "dosya yok"], ["`assert 5 < 3`", "**AssertionError**", "koşul yanlış çıktı"], ["`f = lambda: f(); f()`", "**RecursionError**", "kendini durmadan çağırır"], ["`2.0 ** 5000`", "**OverflowError**", "sonuç float’a sığmaz"]]},
      {"t": "p", "text": "**Karıştırılanlar:** aynı görünen iki satır, farklı sonuç"},
      {"t": "code", "code": "L = [1, 2, 3]\nd = {\"a\": 1}"},
      {"t": "table", "head": ["Kod", "Sonuç", "Not"], "rows": [["`int(\"a\")`", "**ValueError**", "metin ama değeri kötü"], ["`int([1])`", "**TypeError**", "türü kötü"], ["`L[9]`", "**IndexError**", "sıra yok"], ["`L[\"a\"]`", "**TypeError**", "indeks metin olamaz"], ["`d[\"b\"]`", "**KeyError**", "anahtar"], ["`d.b`", "**AttributeError**", "nitelik"], ["`b`", "**NameError**", "ad"], ["`L.index(9)`", "**ValueError**", "değer bulunamadı"], ["`L.pop(9)`", "**IndexError**", "sıra bulunamadı"]]},
      {"t": "p", "text": "**Hata vermeyenler**"},
      {"t": "table", "head": ["Yazım", "Değeri", "Not"], "rows": [["`L[9:]`", "`[]`", "dilim taşınca boş liste"], ["`d.get(\"b\")`", "`None`", ""], ["`\"5\" * 3`", "`'555'`", "metin tekrarlanır"], ["`\"3\" == 3`", "`False`", "eşitlik sorulabilir"], ["`\"abc\".find(\"z\")`", "`-1`", "`index` olsaydı ValueError"], ["`int(3.9)`", "`3`", ""], ["`True + 1`", "`2`", ""]]},
      {"t": "tip", "text": "Önce sor: yazım mı bozuk (**Syntax**), ad mı yok (**Name**), tür mü uymuyor (**Type**), tür tamam da değer mi kötü (**Value**)?"},
      {"t": "tip", "text": "Parantez türü ipucu verir: listede `[ ]` → **Index**, sözlükte `[ ]` → **Key**, nokta → **Attribute**."}
    ]
  };
  window.TOPICS.forEach(function (t) { t.blocks = K[t.id] || []; });
  window.TRAPS = [
    {"topic": "temel", "t": "`\"5\" + \"3\"` toplamaz, `53` metnini verir"},
    {"topic": "operator", "t": "`6 / 3` sonucu `2` değil `2.0`"},
    {"topic": "dongu", "t": "`range(1, 4)` ve `L[1:4]` içinde 4 yoktur"},
    {"topic": "liste", "t": "`print(L.sort())` ekrana `None` yazar"},
    {"topic": "liste", "t": "`b = a` kopya değildir, `b` değişince `a` da değişir"},
    {"topic": "fonksiyon", "t": "`return` yoksa fonksiyonun değeri `None`"},
    {"topic": "slice", "t": "`L[10:]` boş liste, `L[10]` ise IndexError"},
    {"topic": "sozluk", "t": "`in` sözlükte anahtara bakar; `get` hata yerine `None` verir"},
    {"topic": "sinif", "t": "`__init__` içinde `self.` yoksa nitelik oluşmaz"},
    {"topic": "ozel", "t": "`__eq__` yoksa bilgileri aynı iki nesne eşit değildir"},
    {"topic": "hata", "t": "`finally`, `return`’den bile önce yazar"},
    {"topic": "kalitim", "t": "`@property` parantezle çağrılmaz: `u.fiyat()` TypeError"}
  ];
})();
