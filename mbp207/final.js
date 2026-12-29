/* MBP207 final denemeleri ve hocanın Kahoot soruları. tools/final_build.py üretir, elle değiştirme. */
window.FINAL = {
"exams": [
{
"id": "fin-genel-1",
"group": "fin-genel",
"title": "Bütün dönem · Deneme 1",
"desc": "11 vize öncesi + 9 vize sonrası soru.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "temel",
"q": "`print(type(3.0))` çıktısı nedir?",
"opts": [
"`<class 'float'>`",
"`<class 'str'>`",
"`3.0`",
"`<class 'int'>`"
],
"a": 0,
"exp": "Noktalı sayı float’tır (değeri tam olsa da).",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "metin",
"q": "Ekranda ne görünür?",
"opts": [
"`Ali Ali Ali`",
"`Ali3`",
"Hata verir",
"`AliAliAli`"
],
"a": 3,
"exp": "Metin × sayı metni o kadar kez yan yana yazar.",
"fin": 1,
"pts": 5,
"code": "print(\"Ali\" * 3)"
},
{
"type": "mc",
"topic": "operator",
"q": "`print(17 % 5)` çıktısı nedir?",
"opts": [
"`3`",
"`3.4`",
"`2`",
"`12`"
],
"a": 2,
"exp": "`%` kalanı verir: 17 = 5 × 3 + **2**.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"`C`",
"`B`",
"`A`",
"`A` ve `B`"
],
"a": 1,
"exp": "İlk koşulda x > 5 False → and False; ikinci koşul True → B.",
"fin": 1,
"pts": 5,
"code": "x = 4\nif x % 2 == 0 and x > 5:\n    print(\"A\")\nelif x % 2 == 0:\n    print(\"B\")\nelse:\n    print(\"C\")"
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"Hiçbir şey",
"`Geçersiz ay`",
"Hata verir",
"`Kış`"
],
"a": 1,
"exp": "\"13\" hiçbir case’e uymaz → `case _`.",
"fin": 1,
"pts": 5,
"code": "ay = \"13\"\nmatch ay:\n    case \"12\" | \"1\" | \"2\":\n        print(\"Kış\")\n    case \"6\" | \"7\" | \"8\":\n        print(\"Yaz\")\n    case _:\n        print(\"Geçersiz ay\")"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`10`",
"`2.5`",
"`10.0`"
],
"a": 3,
"exp": "Oran verilmedi → 20: 50 × 20 / 100 = 10.0.",
"fin": 1,
"pts": 5,
"code": "def kdv(fiyat, oran=20):\n    return fiyat * oran / 100\n\nprint(kdv(50))"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Ekranda ne görünür?",
"opts": [
"`Merhaba`",
"`Merhaba isim`",
"`Merhaba Kullanıcı`",
"Hata verir"
],
"a": 2,
"exp": "Argüman verilmeyince varsayılan değer kullanılır.",
"fin": 1,
"pts": 5,
"code": "def selamla(isim=\"Kullanıcı\"):\n    print(f\"Merhaba {isim}\")\n\nselamla()"
},
{
"type": "mc",
"topic": "dongu",
"q": "Ekranda ne görünür?",
"opts": [
"`10`",
"`15`",
"`5`",
"`4`"
],
"a": 0,
"exp": "0 + 1 + 2 + 3 + 4 = 10.",
"fin": 1,
"pts": 5,
"code": "toplam = 0\nfor i in range(5):\n    toplam = toplam + i\nprint(toplam)"
},
{
"type": "mc",
"topic": "dongu",
"q": "Ekranda ne görünür?",
"opts": [
"`3`",
"`6`",
"`12`",
"`15`"
],
"a": 2,
"exp": "3 atlanır: 1 + 2 + 4 + 5 = 12.",
"fin": 1,
"pts": 5,
"code": "toplam = 0\nfor i in range(1, 6):\n    if i == 3:\n        continue\n    toplam += i\nprint(toplam)"
},
{
"type": "mc",
"topic": "liste",
"q": "Ekranda ne görünür?",
"opts": [
"`['Kahve', 'Boyoz']`",
"`['Çay', 'Boyoz']`",
"`['Boyoz', 'Gevrek']`",
"`['Çay', 'Kahve']`"
],
"a": 1,
"exp": "`pop()` sondakini (Gevrek), `pop(1)` indeks 1’i (Kahve) siler.",
"fin": 1,
"pts": 5,
"code": "urunler = [\"Çay\", \"Kahve\", \"Boyoz\", \"Gevrek\"]\nurunler.pop()\nurunler.pop(1)\nprint(urunler)"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Ekranda ne görünür?",
"opts": [
"`çay kahve`",
"`('çay', 15) ('kahve', 45)`",
"`çay 15 kahve 45`",
"`15 45`"
],
"a": 0,
"exp": "Sözlük üzerinde for **anahtarları** verir.",
"fin": 1,
"pts": 5,
"code": "urunler = {\"çay\": 15, \"kahve\": 45}\nfor u in urunler:\n    print(u, end=\" \")"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`Pamuk`",
"`5`",
"`Boncuk`",
"`Tekir`"
],
"a": 3,
"exp": "En büyük yaşlı nesne aranır (5 → Tekir); yazılan `en.ad`.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nkediler = [Kedi(\"Pamuk\", 1), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 3)]\nen = kediler[0]\nfor k in kediler:\n    if k.yas > en.yas:\n        en = k\nprint(en.ad)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`1 0`",
"`1 1`",
"`0 0`",
"`0 1`"
],
"a": 0,
"exp": "Her nesnenin kendi nitelikleri vardır; `a` artınca `b` etkilenmez.",
"fin": 1,
"pts": 5,
"code": "class Sayac:\n    def __init__(self):\n        self.deger = 0\n\n    def artir(self):\n        self.deger += 1\n\na = Sayac()\nb = Sayac()\na.artir()\nprint(a.deger, b.deger)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`Kalem None`",
"Hata verir",
"`Kalem 0`",
"`Kalem 100`"
],
"a": 3,
"exp": "`fiyat` verilmediği için varsayılan değer (100) kullanılır.",
"fin": 1,
"pts": 5,
"code": "class Urun:\n    def __init__(self, ad, fiyat=100):\n        self.ad = ad\n        self.fiyat = fiyat\n\nu = Urun(\"Kalem\")\nprint(u.ad, u.fiyat)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Tekir yok / Zeytin yok / 2`",
"`Tekir gitti / 1`",
"`Tekir gitti / Zeytin yok / 1`",
"`Tekir gitti / Zeytin gitti / 0`"
],
"a": 2,
"exp": "Tekir bulunur, silinir, `return` ile çıkılır; Zeytin bulunamaz, döngü bitince \"yok\" yazılır.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5)]\n\n    def sahiplendir(self, ad):\n        for kedi in self.kediler:\n            if kedi.ad == ad:\n                self.kediler.remove(kedi)\n                print(ad, \"gitti\")\n                return\n        print(ad, \"yok\")\n\nb = Barinak()\nb.sahiplendir(\"Tekir\")\nb.sahiplendir(\"Zeytin\")\nprint(len(b.kediler))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`AttributeError` hatası verir",
"`TypeError` hatası verir",
"`False` yazar",
"`True` yazar"
],
"a": 1,
"exp": "`__lt__` yoksa Python iki nesneyi `<` ile karşılaştıramaz → **TypeError**.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nprint(Kedi(\"Pamuk\", 3) < Kedi(\"Tekir\", 5))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`2`",
"`0`",
"`1`",
"`ValueError` hatası verir"
],
"a": 2,
"exp": "`remove` silinecek elemanı `__eq__` ile bulur; ad \"Tekir\" eşleşir ve silinir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __eq__(self, other):\n        return self.ad == other.ad\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5)]\nkediler.remove(Kedi(\"Tekir\", 0))\nprint(len(kediler))"
},
{
"type": "mc",
"topic": "hata",
"q": "`print(\"5\" + 3)` hangi hatayı verir?",
"opts": [
"`NameError`",
"`TypeError`",
"`ValueError`",
"`SyntaxError`"
],
"a": 1,
"exp": "Metin ile sayı `+` ile toplanamaz: **tip** uyuşmazlığı → TypeError.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`None 101`",
"`AttributeError` hatası verir",
"`101 Ali`",
"`Ali 101`"
],
"a": 3,
"exp": "`super().__init__(ad)` üst sınıfın kurucusunu çalıştırır, `ad` niteliği kurulur.",
"fin": 1,
"pts": 5,
"code": "class Kisi:\n    def __init__(self, ad):\n        self.ad = ad\n\nclass Ogrenci(Kisi):\n    def __init__(self, ad, no):\n        super().__init__(ad)\n        self.no = no\n\no = Ogrenci(\"Ali\", 101)\nprint(o.ad, o.no)"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Kalıtımda alt sınıf (subclass) üst sınıftan neyi alır?",
"opts": [
"Nitelik ve metotlarını",
"Sadece `__str__` metodunu",
"Hiçbir şeyi",
"Sadece adını"
],
"a": 0,
"exp": "Alt sınıf üst sınıfın bütün metotlarını kullanabilir, isterse yeniden yazar.",
"fin": 1,
"pts": 5
}
]
},
{
"id": "fin-genel-2",
"group": "fin-genel",
"title": "Bütün dönem · Deneme 2",
"desc": "11 vize öncesi + 9 vize sonrası soru.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "metin",
"q": "`print(len(\"Merhaba\"))` çıktısı nedir?",
"opts": [
"`8`",
"`7`",
"`Merhaba`",
"`6`"
],
"a": 1,
"exp": "`len` metindeki karakter sayısını verir.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"`False`",
"`Dolu`",
"Hata verir",
"`Boş`"
],
"a": 3,
"exp": "Boş metin koşulda False sayılır.",
"fin": 1,
"pts": 5,
"code": "metin = \"\"\nif metin:\n    print(\"Dolu\")\nelse:\n    print(\"Boş\")"
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"`Tamam`",
"Hata verir",
"`Geçersiz`",
"Hiçbir şey"
],
"a": 2,
"exp": "\"Orta\" ikisine de eşit değil → parantez False → `not` ile True.",
"fin": 1,
"pts": 5,
"code": "zorluk = \"Orta\"\nif not (zorluk == \"Zor\" or zorluk == \"Kolay\"):\n    print(\"Geçersiz\")\nelse:\n    print(\"Tamam\")"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Ekranda ne görünür?",
"opts": [
"`10`",
"`7`",
"Hata verir",
"`(7, 10)`"
],
"a": 0,
"exp": "İki değer döner; sırayla x = 7, y = 10.",
"fin": 1,
"pts": 5,
"code": "def islem(a, b):\n    return a + b, a * b\n\nx, y = islem(2, 5)\nprint(y)"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Ekranda ne görünür?",
"opts": [
"`1 / A`",
"`A / 1`",
"`1`",
"`None`"
],
"a": 2,
"exp": "`return` fonksiyonu bitirir; altındaki satır hiç çalışmaz.",
"fin": 1,
"pts": 5,
"code": "def f():\n    return 1\n    print(\"A\")\n\nprint(f())"
},
{
"type": "mc",
"topic": "dongu",
"q": "Ekranda ne görünür?",
"opts": [
"`12 9`",
"`12 16`",
"`9 12`",
"`21 0`"
],
"a": 0,
"exp": "Çiftler 0+2+4+6 = 12, tekler 1+3+5 = 9.",
"fin": 1,
"pts": 5,
"code": "cift = 0\ntek = 0\nfor i in range(7):\n    if i % 2 == 0:\n        cift += i\n    else:\n        tek += i\nprint(cift, tek)"
},
{
"type": "mc",
"topic": "dongu",
"q": "Ekranda ne görünür?",
"opts": [
"`3`",
"`5`",
"Sonsuz döngü",
"`4`"
],
"a": 3,
"exp": "n 4 olunca break; döngüden sonra n = 4.",
"fin": 1,
"pts": 5,
"code": "n = 0\nwhile True:\n    n += 1\n    if n == 4:\n        break\nprint(n)"
},
{
"type": "mc",
"topic": "liste",
"q": "Ekranda ne görünür?",
"opts": [
"`36`",
"`45`",
"`103`",
"`98`"
],
"a": 1,
"exp": "Negatif indeks sondan sayar: -1 = 103, -2 = 45.",
"fin": 1,
"pts": 5,
"code": "gunler = [12, 32, 45, 98, 36, 45, 103]\nprint(gunler[-2])"
},
{
"type": "mc",
"topic": "slice",
"q": "Ekranda ne görünür?",
"opts": [
"`[18, 21, 19]`",
"`[24, 26, 23]`",
"`[26, 23, 20]`",
"`[23, 20]`"
],
"a": 2,
"exp": "Son üç eleman.",
"fin": 1,
"pts": 5,
"code": "sicaklik = [18, 21, 19, 24, 26, 23, 20]\nprint(sicaklik[-3:])"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Ekranda ne görünür?",
"opts": [
"`120`",
"`3`",
"Hata verir",
"`4`"
],
"a": 3,
"exp": "Olmayan anahtara atama yeni kayıt ekler.",
"fin": 1,
"pts": 5,
"code": "urunler = {\"çay\": 15, \"kahve\": 45, \"tost\": 70}\nurunler[\"kek\"] = 120\nprint(len(urunler))"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Ekranda ne görünür?",
"opts": [
"`False`",
"`çay`",
"Hata verir",
"`True`"
],
"a": 0,
"exp": "`in` sözlükte **anahtarlara** bakar; 15 bir değer.",
"fin": 1,
"pts": 5,
"code": "urunler = {\"çay\": 15, \"kahve\": 45}\nprint(15 in urunler)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`120.0` yazar",
"`NameError` hatası verir",
"`AttributeError` hatası verir",
"`TypeError` hatası verir"
],
"a": 1,
"exp": "Sınıfın içindeki metot `self.` olmadan çağrılamaz; `kdv` diye bir fonksiyon yok → **NameError**.",
"fin": 1,
"pts": 5,
"code": "class Fatura:\n    def __init__(self, tutar):\n        self.tutar = tutar\n\n    def kdv(self):\n        return self.tutar * 0.2\n\n    def toplam(self):\n        return self.tutar + kdv()\n\nprint(Fatura(100).toplam())"
},
{
"type": "mc",
"topic": "sinif",
"q": "Python'da sınıf tanımlamak için hangi anahtar sözcük kullanılır?",
"opts": [
"`object`",
"`class`",
"`new`",
"`def`"
],
"a": 1,
"exp": "Sınıf `class Ad:` ile, fonksiyon/metot `def` ile tanımlanır.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`4`",
"`31`",
"`3`",
"Hata verir"
],
"a": 0,
"exp": "Nitelik dışarıdan da değiştirilebilir; yas sayı olduğu için 3 + 1 = 4.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nk = Kedi(\"Pamuk\", 3)\nk.yas = k.yas + 1\nprint(k.yas)"
},
{
"type": "mc",
"topic": "ozel",
"q": "`==`, `in` ve `list.remove()` iki nesneyi karşılaştırırken hangi özel metodu kullanır?",
"opts": [
"`__lt__`",
"`__str__`",
"`__getitem__`",
"`__eq__`"
],
"a": 3,
"exp": "`__eq__` = equal (==). \"Bu ikisi aynı mı?\" sorusunun cevabı.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Boncuk Boncuk`",
"`Boncuk Pamuk`",
"`Pamuk Boncuk`",
"`Pamuk Pamuk`"
],
"a": 2,
"exp": "`sorted()` **yeni** liste döndürür; asıl liste değişmez.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\n    def __lt__(self, other):\n        return self.yas < other.yas\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 1)]\nsirali = sorted(kediler)\nprint(kediler[0].ad, sirali[0].ad)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Pamuk (3 yaşında)`",
"`Tekir (5 yaşında)`",
"`5`",
"`TypeError` hatası verir"
],
"a": 1,
"exp": "`b[i]` yazınca `__getitem__` çağrılır; indeks 1 → Tekir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5)]\n\n    def __getitem__(self, i):\n        return self.kediler[i]\n\nb = Barinak()\nprint(b[1])"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"Hiçbir şey",
"`Hata / Başarılı`",
"`Başarılı`",
"`Hata`"
],
"a": 3,
"exp": "Hata olduğu için `else` çalışmaz.",
"fin": 1,
"pts": 5,
"code": "try:\n    int(\"x\")\nexcept ValueError:\n    print(\"Hata\")\nelse:\n    print(\"Başarılı\")"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`Sonuç 0 / Bitti`",
"`Sıfır`",
"`Sıfır / Bitti`",
"`Sıfır / Sonuç / Bitti`"
],
"a": 2,
"exp": "Hata var → except çalışır, `else` atlanır; `finally` yine çalışır.",
"fin": 1,
"pts": 5,
"code": "try:\n    x = 10 / 0\nexcept ZeroDivisionError:\n    print(\"Sıfır\")\nelse:\n    print(\"Sonuç\", x)\nfinally:\n    print(\"Bitti\")"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`Miyav ...`",
"`... Miyav`",
"`Miyav Miyav`",
"`... ...`"
],
"a": 0,
"exp": "Alt sınıf metodu yeniden yazarsa (override) kendi sürümü çalışır; üst sınıf etkilenmez.",
"fin": 1,
"pts": 5,
"code": "class Hayvan:\n    def ses(self):\n        return \"...\"\n\nclass Kedi(Hayvan):\n    def ses(self):\n        return \"Miyav\"\n\nprint(Kedi().ses(), Hayvan().ses())"
}
]
},
{
"id": "fin-genel-3",
"group": "fin-genel",
"title": "Bütün dönem · Deneme 3",
"desc": "11 vize öncesi + 9 vize sonrası soru.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "metin",
"q": "Ekranda ne görünür?",
"opts": [
"`2.33`",
"`2.3`",
"`2`",
"`2.333`"
],
"a": 0,
"exp": "`:.2f` virgülden sonra 2 basamak gösterir.",
"fin": 1,
"pts": 5,
"code": "z = 7 / 3\nprint(f\"{z:.2f}\")"
},
{
"type": "mc",
"topic": "operator",
"q": "`print(2 ** 3)` çıktısı nedir?",
"opts": [
"`6`",
"`9`",
"`8`",
"`5`"
],
"a": 2,
"exp": "`**` üs alma: 2³ = 8.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"`Ankara`",
"`Listede yok`",
"`İzmir`",
"Hiçbir şey"
],
"a": 1,
"exp": "Hiçbir case eşleşmezse `case _` çalışır.",
"fin": 1,
"pts": 5,
"code": "plaka = \"34\"\nmatch plaka:\n    case \"35\" | \"35.5\":\n        print(\"İzmir\")\n    case \"06\":\n        print(\"Ankara\")\n    case _:\n        print(\"Listede yok\")"
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"`100.00`",
"`80.00`",
"`120.00`",
"`150.00`"
],
"a": 3,
"exp": "3.5 saat → 150; indirim için saat <= 3 gerektiğinden indirim yok.",
"fin": 1,
"pts": 5,
"code": "saat = 3.5\nkart = \"e\"\nif saat <= 1:\n    ucret = 50\nelif saat <= 3:\n    ucret = 100\nelse:\n    ucret = 150\nif kart == \"e\" and saat <= 3:\n    ucret = ucret * 0.8\nprint(f\"{ucret:.2f}\")"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`NameError` hatası verir",
"`0` yazar",
"`5` yazar",
"`None` yazar"
],
"a": 0,
"exp": "Fonksiyon içindeki değişken **yerel**dir; dışarıdan görülmez.",
"fin": 1,
"pts": 5,
"code": "def hesapla():\n    sonuc = 5\n\nhesapla()\nprint(sonuc)"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Ekranda ne görünür?",
"opts": [
"`20`",
"`2000`",
"`20.0`",
"`40.0`"
],
"a": 2,
"exp": "Oran verildiği için varsayılan (20) kullanılmaz: 200 × 10 / 100 = 20.0.",
"fin": 1,
"pts": 5,
"code": "def kdv(fiyat, oran=20):\n    return fiyat * oran / 100\n\nprint(kdv(200, 10))"
},
{
"type": "mc",
"topic": "dongu",
"q": "Ekranda ne görünür?",
"opts": [
"`9`",
"`3`",
"`4`",
"`10`"
],
"a": 1,
"exp": "a = 1, 4, 7 için döner (3 tur); 10 olunca durur.",
"fin": 1,
"pts": 5,
"code": "a = 1\nsayac = 0\nwhile a < 10:\n    sayac += 1\n    a += 3\nprint(sayac)"
},
{
"type": "mc",
"topic": "dongu",
"q": "Ekranda ne görünür?",
"opts": [
"`abc`",
"`A B C`",
"`A / B / C`",
"`ABC`"
],
"a": 3,
"exp": "Metin üzerinde for her harfi verir; `end=\"\"` boşluksuz yan yana yazar.",
"fin": 1,
"pts": 5,
"code": "for harf in \"abc\":\n    print(harf.upper(), end=\"\")"
},
{
"type": "mc",
"topic": "liste",
"q": "Ekranda ne görünür?",
"opts": [
"`[1, 2, 3] [1, 2, 3]`",
"`None [1, 2, 3]`",
"`[3, 1, 2] [1, 2, 3]`",
"`[3, 1, 2] [3, 1, 2]`"
],
"a": 2,
"exp": "`sorted` yeni liste döndürür; asıl liste değişmez.",
"fin": 1,
"pts": 5,
"code": "s = [3, 1, 2]\nt = sorted(s)\nprint(s, t)"
},
{
"type": "mc",
"topic": "liste",
"q": "Ekranda ne görünür?",
"opts": [
"`2 3`",
"`2 2`",
"`2 [2]`",
"`1 2`"
],
"a": 1,
"exp": "`count` kaç kez geçtiğini, `index` ilk konumunu verir (0’dan sayılır).",
"fin": 1,
"pts": 5,
"code": "urunler = [\"Çay\", \"Kahve\", \"Boyoz\", \"Gevrek\", \"Çay\"]\nprint(urunler.count(\"Çay\"), urunler.index(\"Boyoz\"))"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Ekranda ne görünür?",
"opts": [
"`None`",
"`0`",
"`KeyError` hatası verir",
"`b`"
],
"a": 0,
"exp": "`get` anahtar yoksa hata vermez, None döndürür.",
"fin": 1,
"pts": 5,
"code": "d = {\"a\": 1}\nprint(d.get(\"b\"))"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`1`",
"`0`",
"Hata verir",
"`3`"
],
"a": 3,
"exp": "Her turda yeni bir nesne üretilip listeye eklenir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nkediler = []\nfor ad in [\"Pamuk\", \"Tekir\", \"Boncuk\"]:\n    kediler.append(Kedi(ad, 1))\nprint(len(kediler))"
},
{
"type": "mc",
"topic": "sinif",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`Ad: ad` yazar",
"`NameError` hatası verir",
"`Ad: Pamuk` yazar",
"`AttributeError` hatası verir"
],
"a": 1,
"exp": "Başka metotta `ad` parametresi yok; nitelik `self.ad` ile okunmalı → **NameError**.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def bilgi(self):\n        return \"Ad: \" + ad\n\nprint(Kedi(\"Pamuk\").bilgi())"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`True`",
"`False`",
"Hata verir",
"`Kedi`"
],
"a": 0,
"exp": "`isinstance(nesne, Sınıf)` nesnenin o sınıftan olup olmadığını söyler.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nk = Kedi(\"Pamuk\", 3)\nprint(isinstance(k, Kedi))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`3`",
"`9`",
"`3.0`"
],
"a": 3,
"exp": "9 / 3 = 3.0; `/` her zaman float döndürür.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 1)]\n\n    def ortalama_yas(self):\n        toplam = 0\n        for kedi in self.kediler:\n            toplam += kedi.yas\n        return toplam / len(self.kediler)\n\nprint(Barinak().ortalama_yas())"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`{self.ad} - {self.yas}`",
"Hata verir",
"`Tekir - 5`",
"`Tekir 5`"
],
"a": 2,
"exp": "f-string ile dönen metin print’te görünür.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return f\"{self.ad} - {self.yas}\"\n\nprint(Kedi(\"Tekir\", 5))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"Yalnız `Pamuk` yazar",
"`None` yazar",
"Hiçbir şey yazmaz",
"`Pamuk` yazar, sonra `TypeError` hatası verir"
],
"a": 3,
"exp": "`__str__` metni **return etmeli**. print ile yazıp None döndürünce Python TypeError verir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def __str__(self):\n        print(self.ad)\n\nk = Kedi(\"Pamuk\")\nprint(k)"
},
{
"type": "mc",
"topic": "hata",
"q": "`float(\"3,5\")` ne yapar?",
"opts": [
"`3,5` döndürür",
"`ValueError` hatası verir",
"`3.5` döndürür",
"`TypeError` hatası verir"
],
"a": 1,
"exp": "Python ondalık ayırıcı olarak **nokta** bekler; virgüllü metin → ValueError.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`Sonuç 5.0`",
"`Sıfır / Bitti`",
"`Sonuç 5.0 / Bitti`",
"`Sonuç 5 / Bitti`"
],
"a": 2,
"exp": "Hata yok → `else` çalışır; `finally` her durumda çalışır. 10 / 2 = 5.0.",
"fin": 1,
"pts": 5,
"code": "try:\n    x = 10 / 2\nexcept ZeroDivisionError:\n    print(\"Sıfır\")\nelse:\n    print(\"Sonuç\", x)\nfinally:\n    print(\"Bitti\")"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`TypeError` hatası verir",
"`50` yazar",
"`None` yazar",
"`AttributeError` hatası verir"
],
"a": 0,
"exp": "`u.fiyat` zaten 50 (int); `50()` çağrılamaz → **TypeError**. Property parantezsiz okunur.",
"fin": 1,
"pts": 5,
"code": "class Urun:\n    def __init__(self, fiyat):\n        self._fiyat = fiyat\n\n    @property\n    def fiyat(self):\n        return self._fiyat\n\nu = Urun(50)\nprint(u.fiyat())"
}
]
},
{
"id": "fin-sonra-1",
"group": "fin-sonra",
"title": "Vize sonrası · Deneme 1",
"desc": "Sınıf ve nesne, özel metotlar, hata yakalama, property ve kalıtım.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`1`",
"`2`",
"Hata verir",
"`0`"
],
"a": 1,
"exp": "Her `artir()` çağrısı aynı nesnenin `deger` niteliğini 1 artırır: 0 → 1 → 2.",
"fin": 1,
"pts": 5,
"code": "class Sayac:\n    def __init__(self):\n        self.deger = 0\n\n    def artir(self):\n        self.deger += 1\n\ns = Sayac()\ns.artir()\ns.artir()\nprint(s.deger)"
},
{
"type": "mc",
"topic": "sinif",
"q": "`Kedi` sınıfı `__init__(self, ad, yas)` ile tanımlı. Nesne oluşturmanın doğru yazımı hangisidir?",
"opts": [
"`Kedi k = Kedi(\"Pamuk\", 3)`",
"`k = new Kedi(\"Pamuk\", 3)`",
"`k = Kedi(self, \"Pamuk\", 3)`",
"`k = Kedi(\"Pamuk\", 3)`"
],
"a": 3,
"exp": "Python’da `new` yok; `self` elle verilmez, Python kendisi gönderir.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`None`",
"`True`",
"`False`",
"`45`"
],
"a": 2,
"exp": "Karşılaştırma True/False döndürür: 45 >= 50 → False.",
"fin": 1,
"pts": 5,
"code": "class Ogrenci:\n    def __init__(self, ad, notu):\n        self.ad = ad\n        self.notu = notu\n\n    def gecti_mi(self):\n        return self.notu >= 50\n\nprint(Ogrenci(\"Ali\", 45).gecti_mi())"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`Miyav / None`",
"`Miyav / Miyav`",
"`Miyav`",
"`None`"
],
"a": 0,
"exp": "Metot yazdırır ama `return` etmez → x = None.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def ses(self):\n        print(\"Miyav\")\n\nk = Kedi()\nx = k.ses()\nprint(x)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`TypeError` hatası verir",
"`Merhaba` yazar",
"`NameError` hatası verir",
"`None` yazar"
],
"a": 0,
"exp": "`s.yaz()` nesneyi otomatik olarak ilk argüman (self) gönderir; metotta `self` yok → **TypeError**.",
"fin": 1,
"pts": 5,
"code": "class Selam:\n    def yaz():\n        print(\"Merhaba\")\n\ns = Selam()\ns.yaz()"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`<class 'object'>`",
"`Pamuk`",
"`<class '__main__.Kedi'>`",
"`<class 'str'>`"
],
"a": 2,
"exp": "Nesnenin tipi kendi sınıfıdır (`__main__` ana dosya demek).",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nk = Kedi(\"Pamuk\", 3)\nprint(type(k))"
},
{
"type": "mc",
"topic": "sinif",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`Pamuk` yazar",
"Yaş 0 kabul edilir, `Pamuk` yazar",
"`AttributeError` hatası verir",
"`TypeError` hatası verir"
],
"a": 3,
"exp": "`__init__` iki değer bekliyor (ad, yas); eksik argüman → **TypeError**, nesne hiç oluşmaz.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nk = Kedi(\"Pamuk\")\nprint(k.ad)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`AttributeError` hatası verir",
"`TypeError` hatası verir",
"`1` yazar",
"`0` yazar"
],
"a": 1,
"exp": "`__len__` yok; Python Barinak nesnesinin uzunluğunu bilmez → **TypeError**. `len(b.kediler)` çalışırdı.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = []\n\nb = Barinak()\nb.kediler.append(Kedi(\"Pamuk\", 3))\nprint(len(b))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Bir `Barinak` nesnesinin `Kedi` nesnelerini kendi içindeki bir listede tutmasına ne denir?",
"opts": [
"Kalıtım (inheritance)",
"Dilimleme (slice)",
"Kurucu (constructor)",
"Kompozisyon (composition)"
],
"a": 3,
"exp": "Bir nesnenin başka nesneleri **içermesi** kompozisyondur (\"sahiptir\" ilişkisi).",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`3 90`",
"`2 90`",
"`3 Ece`",
"`TypeError` hatası verir"
],
"a": 0,
"exp": "`len(s)` → `__len__`, `s[\"Ece\"]` → `__getitem__`; içeride sözlük kullanılıyor.",
"fin": 1,
"pts": 5,
"code": "class Sinif:\n    def __init__(self):\n        self.notlar = {\"Ali\": 70, \"Ece\": 90, \"Can\": 50}\n\n    def __len__(self):\n        return len(self.notlar)\n\n    def __getitem__(self, ad):\n        return self.notlar[ad]\n\ns = Sinif()\nprint(len(s), s[\"Ece\"])"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Pamuk zaten var! / 1`",
"`Pamuk zaten var! / 2`",
"`2`",
"`1`"
],
"a": 2,
"exp": "`__eq__` yok: iki ayrı nesne \"aynı\" sayılmaz, uyarı çıkmaz, ikisi de eklenir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = []\n\n    def ekle(self, kedi):\n        if kedi in self.kediler:\n            print(kedi.ad, \"zaten var!\")\n            return\n        self.kediler.append(kedi)\n\nb = Barinak()\nb.ekle(Kedi(\"Pamuk\", 3))\nb.ekle(Kedi(\"Pamuk\", 3))\nprint(len(b.kediler))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`3`",
"`5`",
"Hata verir",
"`1`"
],
"a": 1,
"exp": "`str(nesne)` de `__str__`’i çağırır: \"Pamuk\" → 5 harf.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def __str__(self):\n        return self.ad\n\ns = str(Kedi(\"Pamuk\"))\nprint(len(s))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`True`",
"`False`",
"Hata verir",
"`0`"
],
"a": 0,
"exp": "`in` her elemanı `==` ile, yani `__eq__` ile karşılaştırır; \"Pamuk\" adlı kedi var.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __eq__(self, other):\n        return self.ad == other.ad\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5)]\nprint(Kedi(\"Pamuk\", 1) in kediler)"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`Son`",
"`Yok`",
"`Yok / Son`",
"`2 / Son`"
],
"a": 2,
"exp": "İndeks 2 yok (0 ve 1 var) → IndexError yakalanır; finally her durumda çalışır.",
"fin": 1,
"pts": 5,
"code": "liste = [1, 2]\ntry:\n    print(liste[2])\nexcept IndexError:\n    print(\"Yok\")\nfinally:\n    print(\"Son\")"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`Devam / Yakalandı`",
"`Yakalandı`",
"`Geçerli / Devam`",
"`Geçerli / Yakalandı`"
],
"a": 1,
"exp": "`raise` fonksiyonu orada keser; try’daki \"Devam\" da atlanır, except çalışır.",
"fin": 1,
"pts": 5,
"code": "def kontrol(n):\n    if n < 0:\n        raise ValueError(\"Negatif\")\n    print(\"Geçerli\")\n\ntry:\n    kontrol(-1)\n    print(\"Devam\")\nexcept ValueError:\n    print(\"Yakalandı\")"
},
{
"type": "mc",
"topic": "hata",
"q": "Kullanıcı sırayla `abc` ve `12` yazarsa ekranda ne görünür?",
"opts": [
"`abcabc`",
"`24`",
"`Tekrar / Tekrar / 24`",
"`Tekrar / 24`"
],
"a": 3,
"exp": "\"abc\" ValueError → \"Tekrar\", döngü sürer; \"12\" geçerli → break; 12 × 2 = 24.",
"fin": 1,
"pts": 5,
"code": "while True:\n    try:\n        n = int(input(\"Sayı: \"))\n        break\n    except ValueError:\n        print(\"Tekrar\")\nprint(n * 2)"
},
{
"type": "mc",
"topic": "hata",
"q": "`print(10 / 0)` hangi hatayı verir?",
"opts": [
"`TypeError`",
"`NameError`",
"`ZeroDivisionError`",
"`ValueError`"
],
"a": 2,
"exp": "Sıfıra bölme → ZeroDivisionError.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`Öğrenci: Ece`",
"`Kişi: Ece`",
"`Kişi: Ece / Öğrenci: Ece`"
],
"a": 1,
"exp": "Nesne Ogrenci olduğu için alt sınıfın `__str__`’i kullanılır.",
"fin": 1,
"pts": 5,
"code": "class Kisi:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def __str__(self):\n        return \"Kişi: \" + self.ad\n\nclass Ogrenci(Kisi):\n    def __str__(self):\n        return \"Öğrenci: \" + self.ad\n\nprint(Ogrenci(\"Ece\"))"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`Negatif fiyat / 50`",
"`Negatif fiyat / 0`",
"`-5`",
"`Negatif fiyat / -5`"
],
"a": 0,
"exp": "Setter hata fırlatınca atama yapılmaz; fiyat eski değerinde (50) kalır.",
"fin": 1,
"pts": 5,
"code": "class Urun:\n    def __init__(self, fiyat):\n        self._fiyat = fiyat\n\n    @property\n    def fiyat(self):\n        return self._fiyat\n\n    @fiyat.setter\n    def fiyat(self, deger):\n        if deger < 0:\n            raise ValueError(\"Negatif fiyat\")\n        self._fiyat = deger\n\nu = Urun(50)\ntry:\n    u.fiyat = -5\nexcept ValueError as e:\n    print(e)\nprint(u.fiyat)"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`TypeError` hatası verir",
"`None` yazar",
"`Ali` yazar",
"`AttributeError` hatası verir"
],
"a": 3,
"exp": "Alt sınıf kendi `__init__`’ini yazınca üst sınıfınki **kendiliğinden çalışmaz**; `super().__init__(ad)` unutulmuş.",
"fin": 1,
"pts": 5,
"code": "class Kisi:\n    def __init__(self, ad):\n        self.ad = ad\n\nclass Ogrenci(Kisi):\n    def __init__(self, ad, no):\n        self.no = no\n\no = Ogrenci(\"Ali\", 101)\nprint(o.ad)"
}
]
},
{
"id": "fin-sonra-2",
"group": "fin-sonra",
"title": "Vize sonrası · Deneme 2",
"desc": "Sınıf ve nesne, özel metotlar, hata yakalama, property ve kalıtım.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`Ali`",
"`90`",
"`KeyError` hatası verir",
"`Ece`"
],
"a": 3,
"exp": "Sözlükten nesne alınır, sonra niteliği okunur.",
"fin": 1,
"pts": 5,
"code": "class Ogrenci:\n    def __init__(self, ad, notu):\n        self.ad = ad\n        self.notu = notu\n\nsinif = {\"101\": Ogrenci(\"Ali\", 70), \"102\": Ogrenci(\"Ece\", 90)}\nprint(sinif[\"102\"].ad)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`1 1`",
"`1 0`",
"`0 1`",
"`0 0`"
],
"a": 1,
"exp": "Liste `__init__` içinde kurulduğu için her sepetin listesi ayrıdır.",
"fin": 1,
"pts": 5,
"code": "class Sepet:\n    def __init__(self):\n        self.urunler = []\n\n    def ekle(self, urun):\n        self.urunler.append(urun)\n\ns1 = Sepet()\ns2 = Sepet()\ns1.ekle(\"Elma\")\nprint(len(s1.urunler), len(s2.urunler))"
},
{
"type": "mc",
"topic": "sinif",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`AttributeError` hatası verir",
"Boş satır yazar",
"`KeyError` hatası verir",
"`None` yazar"
],
"a": 0,
"exp": "Nesnede olmayan nitelik okunursa **AttributeError** (sözlükteki KeyError’ın nesnedeki karşılığı).",
"fin": 1,
"pts": 5,
"code": "class Kitap:\n    def __init__(self, ad):\n        self.ad = ad\n\nk = Kitap(\"Sefiller\")\nprint(k.yazar)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`180.0`",
"`100`",
"`212.0`",
"`212`"
],
"a": 2,
"exp": "100 × 9 / 5 + 32 = 212.0 (`/` float verir).",
"fin": 1,
"pts": 5,
"code": "class Termometre:\n    def __init__(self, derece):\n        self.derece = derece\n\n    def fahrenheit(self):\n        return self.derece * 9 / 5 + 32\n\nprint(Termometre(100).fahrenheit())"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`2`",
"Hata verir",
"`('Boncuk', 2)`",
"`Boncuk`"
],
"a": 0,
"exp": "Metot iki değer döndürür; sırayla `ad` ve `yas` değişkenlerine açılır.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def bilgi(self):\n        return self.ad, self.yas\n\nad, yas = Kedi(\"Boncuk\", 2).bilgi()\nprint(yas)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`12`",
"`7`",
"`None`"
],
"a": 1,
"exp": "Metot nesnenin niteliklerini `self` ile kullanır: 3 × 4 = 12.",
"fin": 1,
"pts": 5,
"code": "class Dikdortgen:\n    def __init__(self, en, boy):\n        self.en = en\n        self.boy = boy\n\n    def alan(self):\n        return self.en * self.boy\n\nd = Dikdortgen(3, 4)\nprint(d.alan())"
},
{
"type": "mc",
"topic": "ozel",
"q": "`min()`, `max()` ve `sorted()` iki nesneyi karşılaştırırken hangi özel metodu kullanır?",
"opts": [
"`__len__`",
"`__eq__`",
"`__str__`",
"`__lt__`"
],
"a": 3,
"exp": "`__lt__` = less than (<). Sıralama \"hangisi küçük?\" sorusuyla yapılır.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Tekir (5 yaşında)`",
"`1`",
"`Boncuk (1 yaşında)`",
"`Pamuk (3 yaşında)`"
],
"a": 2,
"exp": "`min()` nesneleri `__lt__` ile (yaşa göre) karşılaştırır; sonucu `__str__` ile yazılır.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\n    def __lt__(self, other):\n        return self.yas < other.yas\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 1)]\nprint(min(kediler))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`True`",
"Hata verir",
"`Pamuk`",
"`False`"
],
"a": 0,
"exp": "`<` operatörü `__lt__`’i çağırır: 3 < 5 → True.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\n    def __lt__(self, other):\n        return self.yas < other.yas\n\nprint(Kedi(\"Pamuk\", 3) < Kedi(\"Tekir\", 5))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"Hiçbir şey olmaz",
"`ValueError` hatası verir",
"`KeyError` hatası verir",
"Tekir silinir"
],
"a": 1,
"exp": "`__eq__` yok; yeni nesne listede bulunamaz → `list.remove` **ValueError** verir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5)]\nkediler.remove(Kedi(\"Tekir\", 5))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Sınıfta `__str__` tanımlı **değilken** `print(k)` ne yazar?",
"opts": [
"Bütün niteliklerini",
"`None`",
"Nesnenin türünü ve bellek adresini (`<__main__.Kedi object at 0x...>`)",
"Boş satır"
],
"a": 2,
"exp": "Python nesneyi nasıl yazacağını bilmez; tür + bellek adresi gösterir.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Pamuk (3 yaşında)`",
"`5`",
"`Boncuk (1 yaşında)`",
"`Tekir (5 yaşında)`"
],
"a": 3,
"exp": "`max()` da `__lt__` kullanır: en yaşlı Tekir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\n    def __lt__(self, other):\n        return self.yas < other.yas\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 1)]\nprint(max(kediler))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`TypeError` hatası verir",
"`IndexError` hatası verir",
"`KeyError` hatası verir",
"`Pamuk` yazar"
],
"a": 0,
"exp": "`__getitem__` yok; nesne köşeli parantezle okunamaz → **TypeError**.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = [Kedi(\"Pamuk\", 3)]\n\nb = Barinak()\nprint(b[0].ad)"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`None`",
"`KeyError` hatası verir",
"`Menüde yok`",
"`0`"
],
"a": 2,
"exp": "Olmayan anahtar KeyError verir; except yakalayıp mesajı yazar.",
"fin": 1,
"pts": 5,
"code": "menu = {\"çay\": 15, \"kahve\": 45}\ntry:\n    print(menu[\"kek\"])\nexcept KeyError:\n    print(\"Menüde yok\")"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`0`",
"`ValueError`",
"`inf`",
"`Bölen 0 olamaz`"
],
"a": 3,
"exp": "`raise` ile fırlatılan hata yakalanır; `print(e)` hata mesajını yazar.",
"fin": 1,
"pts": 5,
"code": "def bol(a, b):\n    if b == 0:\n        raise ValueError(\"Bölen 0 olamaz\")\n    return a / b\n\ntry:\n    print(bol(4, 0))\nexcept ValueError as e:\n    print(e)"
},
{
"type": "mc",
"topic": "hata",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"Hiçbir şey olmaz",
"`ValueError` hatası verir (yakalanmaz)",
"`ZeroDivisionError` hatası verir",
"`Sıfır` yazar"
],
"a": 1,
"exp": "except sadece ZeroDivisionError’ı yakalar; oluşan hata ValueError → program durur.",
"fin": 1,
"pts": 5,
"code": "try:\n    int(\"x\")\nexcept ZeroDivisionError:\n    print(\"Sıfır\")"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`B / A`",
"`A`",
"`A / B`",
"`B`"
],
"a": 0,
"exp": "Satırlar yazıldığı sırayla çalışır: önce \"B\", sonra `super()` ile A’nın kurucusu.",
"fin": 1,
"pts": 5,
"code": "class A:\n    def __init__(self):\n        print(\"A\")\n\nclass B(A):\n    def __init__(self):\n        print(\"B\")\n        super().__init__()\n\nB()"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`, öğrenciyim`",
"Hata verir",
"`Ben Ali, öğrenciyim`",
"`Ben Ali`"
],
"a": 2,
"exp": "`super().tanit()` üst sınıfın metodunu çalıştırır, alt sınıf sonuna ekleme yapar.",
"fin": 1,
"pts": 5,
"code": "class Kisi:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def tanit(self):\n        return \"Ben \" + self.ad\n\nclass Ogrenci(Kisi):\n    def tanit(self):\n        return super().tanit() + \", öğrenciyim\"\n\nprint(Ogrenci(\"Ali\").tanit())"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`None`",
"`Ben Pamuk`",
"Hata verir",
"`Ben`"
],
"a": 1,
"exp": "Alt sınıf üst sınıfın `__init__` ve metotlarını kalıtımla alır.",
"fin": 1,
"pts": 5,
"code": "class Hayvan:\n    def __init__(self, ad):\n        self.ad = ad\n\n    def tanit(self):\n        return \"Ben \" + self.ad\n\nclass Kedi(Hayvan):\n    pass\n\nprint(Kedi(\"Pamuk\").tanit())"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`3`",
"`6`",
"`TypeError` hatası verir",
"`9`"
],
"a": 3,
"exp": "Kare, üst sınıfın kurucusunu en = boy = 3 ile çağırır; `alan()` kalıtımla gelir: 3 × 3.",
"fin": 1,
"pts": 5,
"code": "class Dikdortgen:\n    def __init__(self, en, boy):\n        self.en = en\n        self.boy = boy\n\n    def alan(self):\n        return self.en * self.boy\n\nclass Kare(Dikdortgen):\n    def __init__(self, kenar):\n        super().__init__(kenar, kenar)\n\nprint(Kare(3).alan())"
}
]
},
{
"id": "fin-sonra-3",
"group": "fin-sonra",
"title": "Vize sonrası · Deneme 3",
"desc": "Sınıf ve nesne, özel metotlar, hata yakalama, property ve kalıtım.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`0`",
"`2`",
"`1`"
],
"a": 3,
"exp": "`b = a` yeni nesne üretmez; ikisi **aynı** nesneyi gösterir.",
"fin": 1,
"pts": 5,
"code": "class Sayac:\n    def __init__(self):\n        self.deger = 0\n\n    def artir(self):\n        self.deger += 1\n\na = Sayac()\nb = a\nb.artir()\nprint(a.deger)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`BB`",
"`BA`",
"`AA`",
"`FF`"
],
"a": 1,
"exp": "82 >= 90 değil, 82 >= 80 → BA; ilk True’da return ile çıkılır.",
"fin": 1,
"pts": 5,
"code": "class Ogrenci:\n    def __init__(self, ad, ortalama):\n        self.ad = ad\n        self.ortalama = ortalama\n\n    def harf(self):\n        if self.ortalama >= 90:\n            return \"AA\"\n        elif self.ortalama >= 80:\n            return \"BA\"\n        elif self.ortalama >= 70:\n            return \"BB\"\n        return \"FF\"\n\nprint(Ogrenci(\"Ayşe\", 82).harf())"
},
{
"type": "mc",
"topic": "sinif",
"q": "`k`, `Kedi` sınıfından bir nesne ve sınıfta `def miyavla(self):` metodu var. `k.miyavla()` çağrısı hangisiyle aynı işi yapar?",
"opts": [
"`Kedi.miyavla(k)`",
"`k.miyavla(k)`",
"`Kedi.miyavla()`",
"`miyavla(Kedi)`"
],
"a": 0,
"exp": "`k.metot()` yazınca Python nesneyi `self` olarak gönderir: `Kedi.miyavla(k)`.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "sinif",
"q": "`def __init__(self, ad): self.ad = ad` satırında eşittirin **sağındaki** `ad` nedir?",
"opts": [
"Sınıfın adı",
"Nesnenin niteliği",
"`__init__`'e gelen parametre",
"Bir metot"
],
"a": 2,
"exp": "Soldaki `self.ad` nitelik, sağdaki `ad` dışarıdan gelen parametre.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`k.ad k.yas yaşında`",
"`Tekir 5 yaşında`",
"Hata verir",
"`{k.ad} {k.yas} yaşında`"
],
"a": 1,
"exp": "f-string içinde nitelikler de yazılabilir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nk = Kedi(\"Tekir\", 5)\nprint(f\"{k.ad} {k.yas} yaşında\")"
},
{
"type": "mc",
"topic": "sinif",
"q": "`d.alan()` bir metot. `print(d.alan)` (parantezsiz) yazılırsa ne olur?",
"opts": [
"Alan hesaplanıp yazılır",
"`None` yazılır",
"Metot çalışmaz; metodun kendisi (`<bound method ...>`) yazılır",
"`SyntaxError` verir"
],
"a": 2,
"exp": "Parantez yoksa metot **çağrılmaz**; Python metodun kendisini gösterir.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`3`",
"`153`",
"`9`"
],
"a": 3,
"exp": "Döngü her nesnenin `yas` niteliğini toplar: 1 + 5 + 3 = 9.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nkediler = [Kedi(\"Pamuk\", 1), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 3)]\ntoplam = 0\nfor k in kediler:\n    toplam += k.yas\nprint(toplam)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Pamuk Tekir`",
"`IndexError` hatası verir",
"`Pamuk`",
"`TypeError` hatası verir"
],
"a": 0,
"exp": "`__getitem__` olan nesne üzerinde `for` ile dolaşılabilir; liste bitince döngü kendisi durur.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5)]\n\n    def __getitem__(self, i):\n        return self.kediler[i]\n\nfor k in Barinak():\n    print(k.ad, end=\" \")"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Pamuk (3 yaşında)`",
"Hata verir",
"`Kedi(Pamuk, 3)`",
"`<__main__.Kedi object at 0x...>`"
],
"a": 0,
"exp": "`print` nesneyi yazarken `__str__`’in döndürdüğü metni kullanır.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\nprint(Kedi(\"Pamuk\", 3))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`1`",
"`0`",
"`2`",
"Hata verir"
],
"a": 2,
"exp": "`len(nesne)` sınıfın `__len__` metodunu çağırır.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = []\n\n    def ekle(self, kedi):\n        self.kediler.append(kedi)\n\n    def __len__(self):\n        return len(self.kediler)\n\nb = Barinak()\nb.ekle(Kedi(\"Pamuk\", 3))\nb.ekle(Kedi(\"Tekir\", 5))\nprint(len(b))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`5`",
"`Tekir`",
"`Pamuk`",
"`Boncuk`"
],
"a": 1,
"exp": "`max()` nesneyi döndürür; `.ad` ile adı okunur.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\n    def __lt__(self, other):\n        return self.yas < other.yas\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 1)]\nprint(max(kediler).ad)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`2`",
"`Pamuk zaten var! / 3`",
"`3`",
"`Pamuk zaten var! / 2`"
],
"a": 3,
"exp": "`in`, `__eq__` ile adlara bakar; ikinci Pamuk eklenmez ve uyarı yazılır.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __eq__(self, other):\n        return self.ad == other.ad\n\nclass Barinak:\n    def __init__(self):\n        self.kediler = []\n\n    def ekle(self, kedi):\n        if kedi in self.kediler:\n            print(kedi.ad, \"zaten var!\")\n            return\n        self.kediler.append(kedi)\n\nb = Barinak()\nb.ekle(Kedi(\"Pamuk\", 3))\nb.ekle(Kedi(\"Tekir\", 5))\nb.ekle(Kedi(\"Pamuk\", 3))\nprint(len(b.kediler))"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Pamuk Tekir Boncuk`",
"Hata verir",
"`Boncuk Pamuk Tekir`",
"`Tekir Pamuk Boncuk`"
],
"a": 3,
"exp": "`reverse=True` sıralamayı ters çevirir: yaşlıdan gence.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\n    def __lt__(self, other):\n        return self.yas < other.yas\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 1)]\nfor k in sorted(kediler, reverse=True):\n    print(k.ad, end=\" \")"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`Kedi: Pamuk`",
"`Kedi: Pamuk (3 yaşında)`",
"`Kedi: <__main__.Kedi object>`",
"`Kedi: {k}`"
],
"a": 1,
"exp": "f-string içine konan nesne de `__str__` ile metne çevrilir.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\nk = Kedi(\"Pamuk\", 3)\nprint(f\"Kedi: {k}\")"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`B / A`",
"`A / B`",
"`A`",
"`B`"
],
"a": 0,
"exp": "`finally` return’den önce bile çalışır: önce B yazılır, sonra dönen A yazdırılır.",
"fin": 1,
"pts": 5,
"code": "def f():\n    try:\n        return \"A\"\n    finally:\n        print(\"B\")\n\nprint(f())"
},
{
"type": "mc",
"topic": "hata",
"q": "Hiç tanımlanmamış bir değişken yazdırılırsa (`print(sonuc)`) hangi hata oluşur?",
"opts": [
"`AttributeError`",
"`KeyError`",
"`NameError`",
"`ValueError`"
],
"a": 2,
"exp": "Python o adı tanımıyor → NameError.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`Tamam / Sayı değil`",
"`Sayı değil`",
"`Tamam`",
"`ValueError` hatası verir"
],
"a": 1,
"exp": "Hata `int(\"12a\")` satırında olur; try’ın kalanı atlanır, except çalışır.",
"fin": 1,
"pts": 5,
"code": "try:\n    x = int(\"12a\")\n    print(\"Tamam\")\nexcept ValueError:\n    print(\"Sayı değil\")"
},
{
"type": "mc",
"topic": "hata",
"q": "`liste = [1, 2, 3]; print(liste[5])` hangi hatayı verir?",
"opts": [
"`IndexError`",
"`KeyError`",
"`ValueError`",
"`TypeError`"
],
"a": 0,
"exp": "Listede olmayan indeks → IndexError (sözlükte olmayan anahtar → KeyError).",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`12`",
"`<bound method ...>`",
"`20`"
],
"a": 3,
"exp": "Property her okunduğunda yeniden hesaplanır: 5 × 4 = 20.",
"fin": 1,
"pts": 5,
"code": "class Dikdortgen:\n    def __init__(self, en, boy):\n        self.en = en\n        self.boy = boy\n\n    @property\n    def alan(self):\n        return self.en * self.boy\n\nd = Dikdortgen(3, 4)\nd.en = 5\nprint(d.alan)"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`<bound method ...>`",
"`None`",
"`50`",
"Hata verir"
],
"a": 2,
"exp": "`@property` sayesinde metot parantezsiz, nitelik gibi okunur.",
"fin": 1,
"pts": 5,
"code": "class Urun:\n    def __init__(self, fiyat):\n        self._fiyat = fiyat\n\n    @property\n    def fiyat(self):\n        return self._fiyat\n\nu = Urun(50)\nprint(u.fiyat)"
}
]
},
{
"id": "fin-karma-1",
"group": "fin-karma",
"title": "Kahoot + karma · Deneme 1",
"desc": "5 Kahoot tarzı + 8 vize sonrası + 7 vize öncesi soru.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "metin",
"q": "`print(\"x-y-z\".split(\"-\"))` çıktısı nedir?",
"opts": [
"`('x', 'y', 'z')`",
"`xyz`",
"`['x-', 'y-', 'z']`",
"`['x', 'y', 'z']`"
],
"a": 3,
"exp": "`split` ayraçtan böler, liste döndürür.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "operator",
"q": "`print(9 // 2)` çıktısı nedir?",
"opts": [
"`5`",
"`4`",
"`4.5`",
"`1`"
],
"a": 1,
"exp": "`//` tam bölme: 4.5’in ondalığı atılır.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "dongu",
"q": "`i = 12` iken: `while i > 0: i -= 5; print(i, end=\" \")` çıktısı nedir?",
"opts": [
"`7 2 0`",
"`12 7 2`",
"`7 2 -3`",
"`7 2`"
],
"a": 2,
"exp": "Önce azalt sonra yaz: 7, 2; i = 2 iken koşul True → -3 de yazılır.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "dongu",
"q": "`for i in range(10)` döngüsü, `i == 6` olunca `break` ile kesiliyor. Döngüden sonra `i` kaçtır?",
"opts": [
"`6`",
"`9`",
"`5`",
"`7`"
],
"a": 0,
"exp": "break i = 6 iken çalışır.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "sozluk",
"q": "`stok = {\"elma\": 5, \"armut\": 0}; print(stok.get(\"kiraz\", -1))` çıktısı nedir?",
"opts": [
"`KeyError` hatası verir",
"`None`",
"`0`",
"`-1`"
],
"a": 3,
"exp": "Anahtar yok → verilen varsayılan (-1).",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`-50`",
"`Yetersiz / 150`",
"`Yetersiz / -50`",
"`150`"
],
"a": 1,
"exp": "100 + 50 = 150; 200 > 150 olduğu için \"Yetersiz\" yazılır ve bakiye değişmez.",
"fin": 1,
"pts": 5,
"code": "class Hesap:\n    def __init__(self, bakiye):\n        self.bakiye = bakiye\n\n    def yatir(self, miktar):\n        self.bakiye += miktar\n\n    def cek(self, miktar):\n        if miktar > self.bakiye:\n            print(\"Yetersiz\")\n        else:\n            self.bakiye -= miktar\n\nh = Hesap(100)\nh.yatir(50)\nh.cek(200)\nprint(h.bakiye)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`Pamuk 3`",
"`ad yas`",
"`Kedi Pamuk 3`",
"`3 Pamuk`"
],
"a": 0,
"exp": "Nitelikler nesne üzerinden okunur: `k.ad` → Pamuk, `k.yas` → 3.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nk = Kedi(\"Pamuk\", 3)\nprint(k.ad, k.yas)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Bir sınıftan kaç nesne üretilebilir?",
"opts": [
"Yalnız bir",
"Nitelik sayısı kadar",
"İstenildiği kadar",
"En fazla iki"
],
"a": 2,
"exp": "Sınıf kalıptır; her çağrı (`Kedi(...)`) yeni bir nesne üretir.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`False`",
"`1`",
"`True`",
"Hata verir"
],
"a": 0,
"exp": "`__eq__` yok: yeni oluşturulan nesne listedeki nesnelerden hiçbiriyle **aynı nesne** değil.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5)]\nprint(Kedi(\"Pamuk\", 3) in kediler)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`Tekir Pamuk Boncuk`",
"`Boncuk Pamuk Tekir`",
"`Pamuk Tekir Boncuk`"
],
"a": 2,
"exp": "`sorted()` `__lt__`’e göre küçükten büyüğe (gençten yaşlıya) sıralar.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" (\" + str(self.yas) + \" yaşında)\"\n\n    def __lt__(self, other):\n        return self.yas < other.yas\n\nkediler = [Kedi(\"Pamuk\", 3), Kedi(\"Tekir\", 5), Kedi(\"Boncuk\", 1)]\nfor k in sorted(kediler):\n    print(k.ad, end=\" \")"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`0`",
"`Geçersiz`",
"`inf`",
"`ZeroDivisionError` hatası verir"
],
"a": 1,
"exp": "Parantezle birden çok hata türü aynı except’te yakalanabilir.",
"fin": 1,
"pts": 5,
"code": "try:\n    print(5 / 0)\nexcept (ValueError, ZeroDivisionError):\n    print(\"Geçersiz\")"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`ValueError` hatası verir",
"Fiyat 80 olur",
"Fiyat 50 kalır, hata çıkmaz",
"`AttributeError` hatası verir"
],
"a": 3,
"exp": "Setter tanımlanmamış property **salt okunur**dur; atama → AttributeError.",
"fin": 1,
"pts": 5,
"code": "class Urun:\n    def __init__(self, fiyat):\n        self._fiyat = fiyat\n\n    @property\n    def fiyat(self):\n        return self._fiyat\n\nu = Urun(50)\nu.fiyat = 80"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`True True`",
"`True False`",
"`False True`",
"`False False`"
],
"a": 0,
"exp": "Alt sınıftan nesne, üst sınıfın da bir örneği sayılır.",
"fin": 1,
"pts": 5,
"code": "class Hayvan:\n    pass\n\nclass Kedi(Hayvan):\n    pass\n\nk = Kedi()\nprint(isinstance(k, Kedi), isinstance(k, Hayvan))"
},
{
"type": "mc",
"topic": "temel",
"q": "`print(int(3.9))` çıktısı nedir?",
"opts": [
"`3.9`",
"Hata verir",
"`4`",
"`3`"
],
"a": 3,
"exp": "`int()` ondalığı **keser**, yuvarlamaz.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "metin",
"q": "Ekranda ne görünür?",
"opts": [
"`AYŞE YILMAZ`",
"`Ayşe Yılmaz`",
"`Ayşe yılmaz`",
"`  Ayşe Yılmaz `"
],
"a": 1,
"exp": "`strip()` baş/son boşlukları siler, `title()` her kelimenin ilk harfini büyütür.",
"fin": 1,
"pts": 5,
"code": "ad = \"  ayşe yılmaz \"\nprint(ad.strip().title())"
},
{
"type": "mc",
"topic": "operator",
"q": "`print(10 / 4)` çıktısı nedir?",
"opts": [
"`2.0`",
"`2`",
"`2.5`",
"`3`"
],
"a": 2,
"exp": "`/` her zaman float döndürür: 2.5. Tam bölme `//` olsaydı 2.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Ekranda ne görünür?",
"opts": [
"`None`",
"`x`",
"`5`",
"Hata verir"
],
"a": 0,
"exp": "`return` yoksa fonksiyon None döndürür.",
"fin": 1,
"pts": 5,
"code": "def f():\n    x = 5\n\nprint(f())"
},
{
"type": "mc",
"topic": "dongu",
"q": "`print(list(range(5, 1)))` çıktısı nedir?",
"opts": [
"Hata verir",
"`[]`",
"`[5, 4, 3, 2]`",
"`[1, 2, 3, 4]`"
],
"a": 1,
"exp": "Adım varsayılan +1; 5’ten 1’e artarak gidilemez → boş.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "slice",
"q": "Ekranda ne görünür?",
"opts": [
"`[21, 19]`",
"`[18, 19, 26, 20]`",
"`[21, 24]`",
"`[21, 24, 23]`"
],
"a": 3,
"exp": "İndeks 1’den başla, 2’şer atla: 1, 3, 5.",
"fin": 1,
"pts": 5,
"code": "sicaklik = [18, 21, 19, 24, 26, 23, 20]\nprint(sicaklik[1::2])"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Ekranda ne görünür?",
"opts": [
"`9`",
"`KeyError` hatası verir",
"`95`",
"`50`"
],
"a": 2,
"exp": "İç içe sözlük: önce öğrenci, sonra sınav anahtarı.",
"fin": 1,
"pts": 5,
"code": "notlar = {\"Burak\": {\"Vize\": 50, \"Final\": 95},\n          \"Yeşim\": {\"Vize\": 10, \"Final\": 9}}\nprint(notlar[\"Burak\"][\"Final\"])"
}
]
},
{
"id": "fin-karma-2",
"group": "fin-karma",
"title": "Kahoot + karma · Deneme 2",
"desc": "5 Kahoot tarzı + 8 vize sonrası + 7 vize öncesi soru.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "temel",
"q": "`print(\"4\" + \"6\")` çıktısı nedir?",
"opts": [
"`46`",
"`4+6`",
"`10`",
"`64`"
],
"a": 0,
"exp": "İki metin yan yana eklenir.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "metin",
"q": "`print(\"kod\".upper())` çıktısı nedir?",
"opts": [
"`kod`",
"`kOD`",
"`Kod`",
"`KOD`"
],
"a": 3,
"exp": "`upper()` bütün harfleri büyütür.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "operator",
"q": "`x = 12; print(x > 5 and x < 10)` çıktısı nedir?",
"opts": [
"`True`",
"`False`",
"`x>5`",
"`None`"
],
"a": 1,
"exp": "12 < 10 False → and False.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "dongu",
"q": "`for i in range(4): print(i, end=\" \")` çıktısı nedir?",
"opts": [
"`0 1 2 3 4`",
"`3 2 1 0`",
"`0 1 2 3`",
"`1 2 3 4`"
],
"a": 2,
"exp": "range(4) → 0, 1, 2, 3.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "liste",
"q": "`liste = [5, 15, 25]; print(liste[2])` çıktısı nedir?",
"opts": [
"`[25]`",
"`15`",
"`5`",
"`25`"
],
"a": 3,
"exp": "İndeks 2 → üçüncü eleman.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "sinif",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`0` yazar",
"`5` yazar",
"`AttributeError` hatası verir",
"`None` yazar"
],
"a": 2,
"exp": "`x = 5` sadece `__init__` içinde yerel değişken; nitelik olması için `self.x = 5` gerekir.",
"fin": 1,
"pts": 5,
"code": "class A:\n    def __init__(self):\n        x = 5\n\na = A()\nprint(a.x)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`5`",
"`15`",
"`0`",
"`10`"
],
"a": 1,
"exp": "İlk çağrı varsayılanla 10, ikincisi 5 ekler: 15.",
"fin": 1,
"pts": 5,
"code": "class Oyuncu:\n    def __init__(self, ad):\n        self.ad = ad\n        self.puan = 0\n\n    def puan_ekle(self, p=10):\n        self.puan += p\n\no = Oyuncu(\"Ali\")\no.puan_ekle()\no.puan_ekle(5)\nprint(o.puan)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`True`",
"`False`",
"Hata verir",
"`None`"
],
"a": 0,
"exp": "`__eq__` sadece adlara bakıyor; adlar aynı → True (yaş önemsiz).",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __eq__(self, other):\n        return self.ad == other.ad\n\na = Kedi(\"Pamuk\", 3)\nb = Kedi(\"Pamuk\", 5)\nprint(a == b)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`False`",
"`True`",
"`None`"
],
"a": 1,
"exp": "`__eq__` adlar aynı diye True verir; `!=` bunun tersini döndürür → False.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __eq__(self, other):\n        return self.ad == other.ad\n\na = Kedi(\"Pamuk\", 3)\nb = Kedi(\"Pamuk\", 7)\nprint(a != b)"
},
{
"type": "mc",
"topic": "ozel",
"q": "Ekranda ne görünür?",
"opts": [
"`True`",
"`None`",
"Hata verir",
"`False`"
],
"a": 3,
"exp": "`__eq__` yokken `==` iki nesnenin **aynı nesne** olup olmadığına bakar; bunlar ayrı nesneler.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\na = Kedi(\"Pamuk\", 3)\nb = Kedi(\"Pamuk\", 3)\nprint(a == b)"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`1 / 2 / 3`",
"`1 / 2`",
"`1 / 3`",
"`3`"
],
"a": 2,
"exp": "Hatadan önceki satır çalışır (1); hatadan sonraki try satırları atlanır.",
"fin": 1,
"pts": 5,
"code": "try:\n    print(\"1\")\n    x = int(\"a\")\n    print(\"2\")\nexcept ValueError:\n    print(\"3\")"
},
{
"type": "mc",
"topic": "hata",
"q": "Ekranda ne görünür?",
"opts": [
"`Hata: int olmalı`",
"`True`",
"`Hata: Exception`",
"`False`"
],
"a": 0,
"exp": "3.5 int değil → raise; except mesajı yazar.",
"fin": 1,
"pts": 5,
"code": "def tek_mi(sayi):\n    if not isinstance(sayi, int):\n        raise Exception(\"int olmalı\")\n    return sayi % 2 == 1\n\ntry:\n    print(tek_mi(3.5))\nexcept Exception as e:\n    print(\"Hata:\", e)"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Ekranda ne görünür?",
"opts": [
"`50`",
"`130`",
"`80`",
"`ValueError` hatası verir"
],
"a": 2,
"exp": "`u.fiyat = 80` setter’ı çalıştırır; 80 geçerli → atanır.",
"fin": 1,
"pts": 5,
"code": "class Urun:\n    def __init__(self, fiyat):\n        self._fiyat = fiyat\n\n    @property\n    def fiyat(self):\n        return self._fiyat\n\n    @fiyat.setter\n    def fiyat(self, deger):\n        if deger < 0:\n            raise ValueError(\"Negatif fiyat\")\n        self._fiyat = deger\n\nu = Urun(50)\nu.fiyat = 80\nprint(u.fiyat)"
},
{
"type": "mc",
"topic": "metin",
"q": "Ekranda ne görünür?",
"opts": [
"` ali@mail.com `",
"`Ali@Mail.COM`",
"`ALI@MAIL.COM`",
"`ali@mail.com`"
],
"a": 3,
"exp": "`strip()` boşlukları siler, `lower()` hepsini küçültür.",
"fin": 1,
"pts": 5,
"code": "eposta = \" Ali@Mail.COM \"\nprint(eposta.strip().lower())"
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"`BA`",
"`BB`",
"`AA`",
"`BA` ve `BB`"
],
"a": 0,
"exp": "Sınır değer: 80 <= 80 True → BA. `< 80` olan BB koşulu False.",
"fin": 1,
"pts": 5,
"code": "score = 80\nif 90 <= score <= 100:\n    print(\"AA\")\nelif 80 <= score < 90:\n    print(\"BA\")\nelif 70 <= score < 80:\n    print(\"BB\")\nelse:\n    print(\"FF\")"
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"`B`",
"`A / B`",
"`A`",
"Hiçbir şey"
],
"a": 1,
"exp": "İki **ayrı** if var (elif değil); ikisi de kontrol edilir.",
"fin": 1,
"pts": 5,
"code": "x = 10\nif x > 5:\n    print(\"A\")\nif x > 8:\n    print(\"B\")"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`-8`",
"`8`",
"`12`"
],
"a": 2,
"exp": "Adıyla verilen argümanlarda sıra önemsiz: a = 10, b = 2.",
"fin": 1,
"pts": 5,
"code": "def fark(a, b):\n    return a - b\n\nprint(fark(b=2, a=10))"
},
{
"type": "mc",
"topic": "dongu",
"q": "`for i in range(10, 0, -3): print(i, end=\" \")` çıktısı nedir?",
"opts": [
"`9 6 3`",
"`10 7 4 1`",
"`10 7 4`",
"`10 7 4 1 0`"
],
"a": 1,
"exp": "10’dan geriye 3’er: 10, 7, 4, 1; 0’a ulaşmadan durur.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "liste",
"q": "Ekranda ne görünür?",
"opts": [
"`12`",
"`98`",
"`4`",
"Hata verir"
],
"a": 0,
"exp": "-len(liste) = -4 → ilk eleman.",
"fin": 1,
"pts": 5,
"code": "gunler = [12, 32, 45, 98]\nprint(gunler[-len(gunler)])"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Ekranda ne görünür?",
"opts": [
"`35 3`",
"`15 3`",
"`20 4`",
"`20 3`"
],
"a": 3,
"exp": "Var olan anahtara atama değeri **değiştirir**, yeni kayıt eklemez.",
"fin": 1,
"pts": 5,
"code": "urunler = {\"çay\": 15, \"kahve\": 45, \"tost\": 70}\nurunler[\"çay\"] = 20\nprint(urunler[\"çay\"], len(urunler))"
}
]
},
{
"id": "fin-karma-3",
"group": "fin-karma",
"title": "Kahoot + karma · Deneme 3",
"desc": "5 Kahoot tarzı + 8 vize sonrası + 7 vize öncesi soru.",
"mode": "exam",
"label": "Final modu",
"questions": [
{
"type": "mc",
"topic": "temel",
"q": "`print(int(\"4\") + 2.0)` çıktısı nedir?",
"opts": [
"`6.0`",
"`6`",
"`42.0`",
"`42`"
],
"a": 0,
"exp": "int + float → float.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "metin",
"q": "`print(\"elma\".replace(\"a\", \"e\"))` çıktısı nedir?",
"opts": [
"`emle`",
"`elme`",
"`elma`",
"`alma`"
],
"a": 1,
"exp": "Sadece \"a\" harfi \"e\" olur.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "`def ind(f, o=20): return f - f * o / 100` tanımlı. `print(ind(150))` çıktısı?",
"opts": [
"`150.0`",
"`30.0`",
"`120`",
"`120.0`"
],
"a": 3,
"exp": "150 - 150 × 20 / 100 = 150 - 30.0 = 120.0.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "dongu",
"q": "`x = 0`, ardından `while x < 7: x += 3` çalışınca `x` kaçtır?",
"opts": [
"`7`",
"Sonsuz döngü",
"`9`",
"`6`"
],
"a": 2,
"exp": "0 → 3 → 6 → 9; 9 < 7 False.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "slice",
"q": "`liste = [1, 2, 3, 4, 5, 6]; print(liste[2:5])` çıktısı nedir?",
"opts": [
"`[2, 3, 4]`",
"`[3, 4, 5, 6]`",
"`[3, 4, 5]`",
"`[2, 3, 4, 5]`"
],
"a": 2,
"exp": "İndeks 2, 3, 4; 5 dahil değil.",
"fin": 1,
"pts": 5,
"src": "Kahoot tarzı"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`3`",
"`2`",
"`1`",
"`130`"
],
"a": 1,
"exp": "80 ve 50 koşulu sağlar (50 >= 50 True).",
"fin": 1,
"pts": 5,
"code": "class Ogrenci:\n    def __init__(self, ad, notu):\n        self.ad = ad\n        self.notu = notu\n\nliste = [Ogrenci(\"Ali\", 45), Ogrenci(\"Ece\", 80), Ogrenci(\"Can\", 50)]\nsayac = 0\nfor o in liste:\n    if o.notu >= 50:\n        sayac += 1\nprint(sayac)"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`120.0`",
"Hata verir",
"`120`",
"`20.0`"
],
"a": 0,
"exp": "Metot başka metodu `self.kdv()` ile çağırır: 100 + 20.0 = 120.0 (float).",
"fin": 1,
"pts": 5,
"code": "class Fatura:\n    def __init__(self, tutar):\n        self.tutar = tutar\n\n    def kdv(self):\n        return self.tutar * 0.2\n\n    def toplam(self):\n        return self.tutar + self.kdv()\n\nprint(Fatura(100).toplam())"
},
{
"type": "mc",
"topic": "sinif",
"q": "Ekranda ne görünür?",
"opts": [
"`Elma Armut`",
"`['Armut']`",
"`['Armut', 'Elma']`",
"`['Elma', 'Armut']`"
],
"a": 3,
"exp": "Nitelik bir liste olabilir; `append` sona ekler.",
"fin": 1,
"pts": 5,
"code": "class Sepet:\n    def __init__(self):\n        self.urunler = []\n\n    def ekle(self, urun):\n        self.urunler.append(urun)\n\ns = Sepet()\ns.ekle(\"Elma\")\ns.ekle(\"Armut\")\nprint(s.urunler)"
},
{
"type": "mc",
"topic": "ozel",
"q": "`nesne[0]` yazılınca sınıfın hangi metodu çalışır?",
"opts": [
"`__eq__`",
"`__getitem__`",
"`__len__`",
"`__init__`"
],
"a": 1,
"exp": "Köşeli parantezle okuma `__getitem__(self, i)` ile yapılır.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "ozel",
"q": "`len(nesne)` yazılınca sınıfın hangi metodu çalışır?",
"opts": [
"`__init__`",
"`__getitem__`",
"`__str__`",
"`__len__`"
],
"a": 3,
"exp": "`len()` → `__len__`, `nesne[i]` → `__getitem__`, `print()` → `__str__`.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "ozel",
"q": "Bu kod çalışınca ne olur?",
"opts": [
"`TypeError` hatası verir",
"`Pamuk` yazar",
"`ValueError` hatası verir",
"`Pamuk 3` yazar"
],
"a": 0,
"exp": "Metin + sayı birleştirilemez; `str(self.yas)` gerekir → **TypeError**.",
"fin": 1,
"pts": 5,
"code": "class Kedi:\n    def __init__(self, ad, yas):\n        self.ad = ad\n        self.yas = yas\n\n    def __str__(self):\n        return self.ad + \" \" + self.yas\n\nprint(Kedi(\"Pamuk\", 3))"
},
{
"type": "mc",
"topic": "hata",
"q": "`raise Exception(\"Lütfen int değer giriniz\")` satırı **try dışında** çalışırsa ne olur?",
"opts": [
"Fonksiyon `None` döndürür",
"Satır atlanır",
"Program hata mesajıyla durur",
"Mesaj yazılır, program devam eder"
],
"a": 2,
"exp": "Yakalanmayan hata programı durdurur ve mesajı gösterir.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "kalitim",
"q": "`fiyat` property’si için ayarlayıcı (setter) yazarken hangi dekoratör kullanılır?",
"opts": [
"`@setter`",
"`@fiyat.setter`",
"`@property.setter`",
"`@fiyat.property`"
],
"a": 1,
"exp": "Önce `@property def fiyat`, sonra aynı adla `@fiyat.setter def fiyat(self, deger)`.",
"fin": 1,
"pts": 5
},
{
"type": "mc",
"topic": "operator",
"q": "Ekranda ne görünür?",
"opts": [
"`13`",
"`10`",
"`11`",
"`16`"
],
"a": 3,
"exp": "5 + 3 = 8, sonra 8 × 2 = 16.",
"fin": 1,
"pts": 5,
"code": "x = 5\nx += 3\nx *= 2\nprint(x)"
},
{
"type": "mc",
"topic": "kosul",
"q": "Ekranda ne görünür?",
"opts": [
"`BA`",
"`FF`",
"`BB`",
"`AA`"
],
"a": 2,
"exp": "75 sadece 70–80 aralığına uyar.",
"fin": 1,
"pts": 5,
"code": "score = 75\nif score >= 90 and score <= 100:\n    print(\"AA\")\nelif score >= 80 and score < 90:\n    print(\"BA\")\nelif score >= 70 and score < 80:\n    print(\"BB\")\nelse:\n    print(\"FF\")"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Ekranda ne görünür?",
"opts": [
"`Merhaba`",
"Hiçbir şey",
"`None`",
"`NameError` hatası verir"
],
"a": 0,
"exp": "`main()` en sonda çağrıldığında `selam` artık tanımlıdır; tanım sırası sorun olmaz.",
"fin": 1,
"pts": 5,
"code": "def main():\n    selam()\n\ndef selam():\n    print(\"Merhaba\")\n\nmain()"
},
{
"type": "mc",
"topic": "dongu",
"q": "Ekranda ne görünür?",
"opts": [
"`5`",
"`3`",
"`4527`",
"`4`"
],
"a": 3,
"exp": "Her turda son basamak atılır: 452, 45, 4, 0 → 4 tur.",
"fin": 1,
"pts": 5,
"code": "sayi = 4527\nbasamak = 0\nwhile sayi > 0:\n    sayi //= 10\n    basamak += 1\nprint(basamak)"
},
{
"type": "mc",
"topic": "liste",
"q": "Ekranda ne görünür?",
"opts": [
"`a 1 b 2`",
"`1 2 a b`",
"`1 a 2 b`",
"`0 a 1 b`"
],
"a": 2,
"exp": "`start=1` saymaya 1’den başlatır.",
"fin": 1,
"pts": 5,
"code": "for i, x in enumerate([\"a\", \"b\"], start=1):\n    print(i, x, end=\" \")"
},
{
"type": "mc",
"topic": "slice",
"q": "Ekranda ne görünür?",
"opts": [
"`80.0`",
"`240`",
"`80`",
"`68.83`"
],
"a": 0,
"exp": "İlk üç not 80, 90, 70 → toplam 240 / 3 = 80.0.",
"fin": 1,
"pts": 5,
"code": "notlar = [80, 90, 70, 46, 95, 32]\nilk = notlar[0:3]\nprint(sum(ilk) / len(ilk))"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Ekranda ne görünür?",
"opts": [
"Hata verir",
"`190`",
"`175`",
"`50`"
],
"a": 1,
"exp": "1 indeksindeki ikinci eleman 35’ten 50’ye çıkar: 95 + 50 + 45 = 190.",
"fin": 1,
"pts": 5,
"code": "notlar = {\"Arda\": [95, 35, 45]}\nnotlar[\"Arda\"][1] = 50\nprint(sum(notlar[\"Arda\"]))"
}
]
}
],
"kahoot": [
{
"id": "k1",
"group": "kahoot",
"title": "Kahoot 1 · Bütün dönem",
"desc": "40 soru, birebir; şıkların sırası karıştırıldı.",
"mode": "practice",
"questions": [
{
"type": "mc",
"topic": "operator",
"q": "`print(7 // 2)` çıktısı nedir?",
"opts": [
"`3`",
"`3.5`",
"`1`",
"`4`"
],
"a": 0,
"exp": "`//` tam bölme: 7 / 2 = 3.5, ondalık atılır → **3**. `%` kalanı verir (1).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "temel",
"q": "`print(\"5\" + \"3\")` çıktısı nedir?",
"opts": [
"`5+3`",
"`53`",
"`8`",
"`35`"
],
"a": 1,
"exp": "İkisi de metin: `+` metinleri yan yana ekler → `53`.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "temel",
"q": "`x = input(\"Yaş: \")` ile alınan `x` değişkeninin tipi nedir?",
"opts": [
"`bool`",
"`int`",
"`str`",
"`float`"
],
"a": 2,
"exp": "`input()` her zaman **str** döndürür; sayı için `int(input())`.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "metin",
"q": "`ad = \"Ece\"; print(f\"Merhaba {ad}\")` çıktısı nedir?",
"opts": [
"`Merhaba {Ece}`",
"`Merhaba ad`",
"`Merhaba {ad}`",
"`Merhaba Ece`"
],
"a": 3,
"exp": "f-string içindeki `{ad}` değişkenin değeriyle değiştirilir.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "metin",
"q": "`print(\"python\".upper())` çıktısı nedir?",
"opts": [
"`python`",
"`Python`",
"`PYTHON`",
"`pYTHON`"
],
"a": 2,
"exp": "`upper()` bütün harfleri büyütür. Sadece ilk harf için `capitalize()`.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "operator",
"q": "`x = 7; print(x > 5 and x < 10)` çıktısı nedir?",
"opts": [
"`x>5`",
"`None`",
"`False`",
"`True`"
],
"a": 3,
"exp": "7 > 5 True, 7 < 10 True → `and` ikisi de True olunca **True**.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "operator",
"q": "Python'da \"eşit değildir\" operatörü hangisidir?",
"opts": [
"`!=`",
"`<>`",
"`=!`",
"`~=`"
],
"a": 0,
"exp": "Eşit değil `!=`, eşit `==`. `<>` Python 3’te yok.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`for i in range(3): print(i, end=\" \")` çıktısı nedir?",
"opts": [
"`0 1 2 3`",
"`0 1 2`",
"`3 2 1`",
"`1 2 3`"
],
"a": 1,
"exp": "`range(3)` 0’dan başlar, 3 **dahil değil** → 0 1 2.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "`liste = [10, 20, 30]; print(liste[1])` çıktısı nedir?",
"opts": [
"`10`",
"`20`",
"`[20]`",
"`30`"
],
"a": 1,
"exp": "İndeks 0’dan başlar: [0]=10, **[1]=20**. Tek eleman köşeli parantezsiz yazılır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "`d = {\"ad\": \"Ali\", \"yas\": 20}; print(d[\"ad\"])` çıktısı nedir?",
"opts": [
"`20`",
"`yas`",
"`Ali`",
"`ad`"
],
"a": 2,
"exp": "Sözlükte `d[\"ad\"]` anahtarın **değerini** verir.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "`d = {\"ad\": \"Ali\"}; print(d[\"soyad\"])` hangi hatayı verir?",
"opts": [
"`KeyError`",
"`ValueError`",
"`IndexError`",
"`NameError`"
],
"a": 0,
"exp": "Sözlükte olmayan anahtar köşeli parantezle okunursa **KeyError**. Güvenli yol: `d.get(\"soyad\")`.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Python'da fonksiyon tanımlamak için hangi anahtar kelime kullanılır?",
"opts": [
"`func`",
"`let`",
"`fun`",
"`def`"
],
"a": 3,
"exp": "Fonksiyon `def ad():` ile tanımlanır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "hata",
"q": "`int(\"abc\")` satırı hangi hatayı verir?",
"opts": [
"`ValueError`",
"`IndexError`",
"`TypeError`",
"`NameError`"
],
"a": 0,
"exp": "Tip doğru (str) ama **değer** sayıya çevrilemiyor → ValueError.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Nesne (object) oluşturulurken otomatik çalışan kurucu metot (constructor) hangisidir?",
"opts": [
"`__str__`",
"`__len__`",
"`__init__`",
"`__main__`"
],
"a": 2,
"exp": "`__init__` nesne oluşturulurken kendiliğinden çalışır ve nitelikleri kurar.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Örnek metotlarının (instance method) ilk parametresi geleneksel olarak nedir?",
"opts": [
"`me`",
"`obj`",
"`this`",
"`self`"
],
"a": 3,
"exp": "Python’da ilk parametre geleneksel olarak `self`: metodu çağıran nesne.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "ozel",
"q": "`print(nesne)` yazıldığında hangi özel metot (method) çağrılır?",
"opts": [
"`show`",
"`__str__`",
"`print`",
"`__init__`"
],
"a": 1,
"exp": "`print()` nesneyi yazarken `__str__` metodunun döndürdüğü metni kullanır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "temel",
"q": "`print(int(\"7\") + 3.0)` çıktısı nedir?",
"opts": [
"`10`",
"`73`",
"`10.0`",
"`73.0`"
],
"a": 2,
"exp": "`int(\"7\")` → 7; int + float → **float**: 10.0.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "metin",
"q": "`print(\"a,b,c\".split(\",\"))` çıktısı nedir?",
"opts": [
"`('a', 'b', 'c')`",
"`['a', 'b', 'c']`",
"`{'a', 'b', 'c'}`",
"`['a,', 'b,', 'c']`"
],
"a": 1,
"exp": "`split(\",\")` metni virgülden böler ve **liste** döndürür; ayraç sonuca girmez.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "metin",
"q": "`print(\"kek\".replace(\"k\", \"t\"))` çıktısı nedir?",
"opts": [
"`ket`",
"`tek`",
"`kek`",
"`tet`"
],
"a": 3,
"exp": "`replace` **bütün** \"k\"leri değiştirir → tet.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kosul",
"q": "if-elif-else zincirinde birden çok koşul True ise ne olur?",
"opts": [
"İlk True olan çalışır",
"Yalnız else çalışır",
"Tüm True'lar çalışır",
"Son True olan çalışır"
],
"a": 0,
"exp": "Zincir yukarıdan aşağı bakar; ilk True bloğu çalışır, gerisine **bakılmaz**.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`print(list(range(2, 10, 3)))` çıktısı nedir?",
"opts": [
"`[2, 4, 6]`",
"`[5, 8, 10]`",
"`[2, 5, 8]`",
"`[3, 6, 9]`"
],
"a": 2,
"exp": "Başlangıç 2, 3’er artar, 10 dahil değil: 2, 5, 8.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Döngü içinde `continue` komutu ne yapar?",
"opts": [
"Döngüyü baştan başlatır",
"Programı tamamen durdurur",
"Döngüyü tamamen bitirir",
"Bu turun kalanını atlar"
],
"a": 3,
"exp": "`continue` bu turu bitirip sıradaki tura geçer; `break` döngüden tamamen çıkar.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`for i in range(10)` döngüsü, `i == 3` olunca `break` ile kesiliyor. Döngüden sonra `i` kaçtır?",
"opts": [
"`4`",
"`3`",
"`2`",
"`10`"
],
"a": 1,
"exp": "`break` i = 3 iken çalışır; i değişmeden kalır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "`liste = [1, 2, 3, 4, 5]; print(liste[1:3])` çıktısı nedir?",
"opts": [
"`[2, 3]`",
"`[1, 2]`",
"`[2, 3, 4]`",
"`[1, 2, 3]`"
],
"a": 0,
"exp": "Dilim [1:3] → indeks 1 ve 2; bitiş (3) **dahil değil**.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "`stok = {\"elma\": 5}; print(stok.get(\"armut\", 0))` çıktısı nedir?",
"opts": [
"`0`",
"`None`",
"Hata",
"`5`"
],
"a": 0,
"exp": "`get(anahtar, varsayılan)` anahtar yoksa hata vermez, varsayılanı (0) döndürür.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "`def topla(a, b=2)` için hangi çağrı hata verir?",
"opts": [
"`topla(a=5)`",
"`topla(5)`",
"`topla()`",
"`topla(5, 1)`"
],
"a": 2,
"exp": "`a` zorunlu parametre (varsayılanı yok); hiç argüman verilmezse **TypeError**.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "hata",
"q": "try-except yapısında `finally` bloğu ne zaman çalışır?",
"opts": [
"Yalnız hata olunca",
"Yalnız hata yokken",
"Yalnız except sonrası",
"Her durumda çalışır"
],
"a": 3,
"exp": "`finally` hata olsa da olmasa da **her zaman** çalışır (temizlik, kapanış).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "hata",
"q": "try bloğunda yalnızca hata OLUŞMADIĞINDA çalışan blok hangisidir?",
"opts": [
"`raise`",
"`else`",
"`elif`",
"`except`"
],
"a": 1,
"exp": "try → hata varsa `except`, **yoksa `else`**, her durumda `finally`.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "hata",
"q": "`raise ValueError(\"Negatif fiyat\")` satırı ne yapar?",
"opts": [
"Hatayı ekrana yazdırır",
"Bilerek hata fırlatır",
"Hatayı yakalar ve geçer",
"Uyarı verip devam eder"
],
"a": 1,
"exp": "`raise` hatayı **bilerek oluşturur**; yakalanmazsa program durur. Yakalamak `except`’in işi.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "`def __init__(self, ad): self.ad = ad` satırında `self.ad` nedir?",
"opts": [
"Nitelik (attribute)",
"Kalıtım (inheritance)",
"Kurucu (constructor)",
"Parametre (parameter)"
],
"a": 0,
"exp": "`self.ad` nesnenin taşıdığı bilgi: **nitelik**. Sağdaki `ad` ise parametre.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kalitim",
"q": "`@property` dekoratörü (decorator) ne sağlar?",
"opts": [
"Metot kurucu gibi çalışır",
"Nitelik silinemez hale gelir",
"Sınıf kalıtım almaz",
"Metot nitelik gibi okunur"
],
"a": 3,
"exp": "`@property` ile metot parantezsiz okunur: `u.fiyat` (u.fiyat() değil).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kalitim",
"q": "`class Ogrenci(Kisi):` tanımında `Kisi` nedir?",
"opts": [
"Kurucu (constructor)",
"Alt sınıf (subclass)",
"Üst sınıf (superclass)",
"Örnek nesne (instance)"
],
"a": 2,
"exp": "Parantez içindeki sınıf **üst sınıf**; Ogrenci ondan kalıtım alan alt sınıf.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "operator",
"q": "`x = 0; print(not x or x > 5)` çıktısı nedir?",
"opts": [
"`True`",
"Hata",
"`None`",
"`False`"
],
"a": 0,
"exp": "0 False sayılır → `not 0` True; `or` ilk True’da durur → **True**.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`i = 10` iken: `while i > 0: i -= 3; print(i, end=\" \")` çıktısı nedir?",
"opts": [
"`7 4 1 0`",
"`10 7 4 1`",
"`7 4 1 -2`",
"`7 4 1`"
],
"a": 2,
"exp": "Önce azalır sonra yazar: 7, 4, 1; i = 1 iken koşul True → -2 yazılır, sonra döngü biter.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "`liste = [1, 2]; liste.append([3, 4]); print(len(liste))` çıktısı nedir?",
"opts": [
"`5`",
"`3`",
"`2`",
"`4`"
],
"a": 1,
"exp": "`append` listeyi **tek eleman** olarak ekler: [1, 2, [3, 4]] → 3 eleman.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "`d = {\"a\": 1, \"b\": 2}` iken: `for k, v in d.items(): print(k, v, end=\" \")` çıktısı?",
"opts": [
"`('a', 1)`",
"`1 a 2 b`",
"`a b 1 2`",
"`a 1 b 2`"
],
"a": 3,
"exp": "`items()` her turda (anahtar, değer) verir: a 1, sonra b 2.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "`def f(x): print(x * 2)` tanımlı. `y = f(3); print(y)` çıktısı nedir?",
"opts": [
"`None` ve `6`",
"Yalnız `6`",
"`6` ve `6`",
"`6` ve `None`"
],
"a": 3,
"exp": "f içinde print 6 yazar; `return` olmadığı için y = **None**.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "`def ind(f, o=10): return f - f * o / 100` tanımlı. `print(ind(200))` çıktısı?",
"opts": [
"`20.0`",
"`180`",
"`180.0`",
"`200.0`"
],
"a": 2,
"exp": "200 - 200*10/100 = 200 - 20.0 = **180.0** (`/` her zaman float).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Fiyat ayarlayıcısı (setter) negatif değerde `raise ValueError` yapıyor. `k.fiyat = -5` ile ne olur?",
"opts": [
"Fiyat 0 olarak atanır",
"ValueError fırlatılır",
"Fiyat None'a ayarlanır",
"Fiyat -5 olarak atanır"
],
"a": 1,
"exp": "Setter atamadan önce kontrol eder; `raise` çalışınca atama yapılmaz, hata fırlatılır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kalitim",
"q": "`A.__init__` \"A\" yazar. `B(A).__init__` önce `super().__init__()` çağırıp \"B\" yazar. `B()` çıktısı?",
"opts": [
"A sonra B",
"Yalnız B",
"B sonra A",
"Yalnız A"
],
"a": 0,
"exp": "Önce `super().__init__()` çalışır (A), sonra B’nin kendi satırı (B).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
}
]
},
{
"id": "k2",
"group": "kahoot",
"title": "Kahoot 2 · Sınıf ve nesne",
"desc": "12 soru, birebir; şıkların sırası karıştırıldı.",
"mode": "practice",
"questions": [
{
"type": "mc",
"topic": "sinif",
"q": "Sınıf (class) en iyi hangisiyle tanımlanır?",
"opts": [
"Bir döngü türü",
"Bir değişkenin değeri",
"Nesnelerin üretildiği kalıp (şablon)",
"Bir dosya (module)"
],
"a": 2,
"exp": "Sınıf kalıptır; nesneler bu kalıptan üretilir.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Nesne (object) nedir?",
"opts": [
"Sınıfın adı",
"Bir parametre",
"Bir metot (method)",
"Sınıftan üretilmiş somut bir örnek (instance)"
],
"a": 3,
"exp": "Nesne, sınıftan üretilen somut örnek: `b = Bisiklet(...)`.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "`b = Bisiklet(\"Bianchi\", 80)` satırında `Bisiklet` ve `b` nedir?",
"opts": [
"Bisiklet sınıf (class), b nesne (object)",
"İkisi de metot (method)",
"Bisiklet liste, b sözlük",
"Bisiklet nesne, b sınıf"
],
"a": 0,
"exp": "Büyük harfle başlayan `Bisiklet` sınıf; çağrılınca üretilen `b` nesne.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Nitelik (attribute) nedir?",
"opts": [
"Sınıfın adı",
"Nesnenin taşıdığı bilgi (ör. marka, saat ücreti)",
"Nesnenin yapabildiği iş",
"Bir hata türü"
],
"a": 1,
"exp": "Nitelik = bilgi (`self.marka`); metot = iş (`kirala()`).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Metot (method) nedir?",
"opts": [
"Bir değişken türü",
"Bir dosya (module)",
"Nesnenin taşıdığı veri",
"Sınıfın içinde tanımlı, nesnenin yapabildiği iş"
],
"a": 3,
"exp": "Metot sınıfın içindeki fonksiyondur; nesne üzerinden çağrılır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "`b.marka` ve `b.kirala()` için hangisi doğru?",
"opts": [
"İkisi de metot (method)",
"`b.marka` nitelik (attribute), `b.kirala()` metot (method)",
"İkisi de nitelik (attribute)",
"`b.marka` metot, `b.kirala()` nitelik"
],
"a": 1,
"exp": "Parantezle çağrılan metottur; parantezsiz okunan nitelik.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Kurucu metot (constructor) ne zaman çalışır?",
"opts": [
"Nesne oluşturulurken otomatik olarak",
"`print(b)` yazınca",
"Program bitince",
"Yalnız biz elle çağırınca"
],
"a": 0,
"exp": "`Bisiklet(\"Bianchi\", 80)` yazıldığı anda `__init__` kendiliğinden çalışır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Python'da kurucu metodun (constructor) adı nedir?",
"opts": [
"`create()`",
"`__str__`",
"`__init__`",
"`constructor()`"
],
"a": 2,
"exp": "Kurucu: `__init__` (iki alt çizgi + init + iki alt çizgi).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "`__init__` içinde genellikle ne yapılır?",
"opts": [
"Nesne ekrana yazdırılır",
"Nesne silinir",
"Nesnenin nitelikleri (attributes) ilk değerleriyle oluşturulur",
"Kullanıcıdan girdi alınır"
],
"a": 2,
"exp": "`self.marka = marka` gibi satırlarla nitelikler kurulur.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Metotların ilk parametresi olan `self` neyi temsil eder?",
"opts": [
"Sınıfın (class) kendisini",
"Metodun çağrıldığı nesneyi (instance)",
"Son argümanı",
"Dosyayı (module)"
],
"a": 1,
"exp": "`b.kirala()` çağrısında self = **b**.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "ozel",
"q": "`__str__` metodu ne işe yarar?",
"opts": [
"`print(b)` yazınca nesnenin nasıl görüneceğini belirler",
"Nitelikleri siler",
"Kullanıcıdan metin alır",
"Nesneyi oluşturur"
],
"a": 0,
"exp": "`__str__` yoksa print `<__main__.Bisiklet object at 0x...>` yazar.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "ozel",
"q": "`__str__` metodu ne yapmalıdır?",
"opts": [
"None döndürmeli",
"print ile yazdırmalı",
"Nesneyi silmeli",
"Bir string return etmeli"
],
"a": 3,
"exp": "`__str__` metni **return** eder; print etmez. Metin dönmezse TypeError.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
}
]
},
{
"id": "k3",
"group": "kahoot",
"title": "Kahoot 3 · Fonksiyon, liste, sözlük",
"desc": "7 soru, birebir; şıkların sırası karıştırıldı.",
"mode": "practice",
"questions": [
{
"type": "mc",
"topic": "fonksiyon",
"q": "`def selam(ad): return \"Merhaba \" + ad` → `print(selam(\"Ayşe\"))` ne yazdırır?",
"opts": [
"`Merhaba ad`",
"`selam`",
"Hata verir",
"`Merhaba Ayşe`"
],
"a": 3,
"exp": "Fonksiyon metni döndürür, print onu yazar.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "Fonksiyonun dışarıya değer vermesini sağlayan anahtar sözcük?",
"opts": [
"`return`",
"`yield`",
"`print`",
"`def`"
],
"a": 0,
"exp": "`return` değeri çağırana geri verir; `print` sadece ekrana yazar.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "`urunler = {\"çay\": 30, \"kahve\": 60}` → `urunler[\"kahve\"]` kaçtır?",
"opts": [
"`30`",
"`60`",
"`\"kahve\"`",
"`KeyError`"
],
"a": 1,
"exp": "Anahtar \"kahve\" → değeri 60.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Sözlükte olmayan anahtarı köşeli parantezle okursan ne olur?",
"opts": [
"`None` döner",
"`0` döner",
"`KeyError`",
"Boş string döner"
],
"a": 2,
"exp": "Köşeli parantez → KeyError; `get()` → None (ya da verilen varsayılan).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "`liste = [3, 1, 2]` → `len(liste)` kaçtır?",
"opts": [
"`3`",
"`6`",
"`2`",
"`0`"
],
"a": 0,
"exp": "`len` eleman sayısını verir: 3.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "Tek argüman alıp onu listenin sonuna tek eleman olarak ekleyen metot hangisidir?",
"opts": [
"`push()`",
"`append()`",
"`add()`",
"`insert`"
],
"a": 1,
"exp": "`append(x)` sona ekler. `insert(i, x)` ayrıca konum ister.",
"fin": 1,
"pts": 5,
"src": "Kahoot",
"oldSig": "Listeye eleman eklemek için hangisi kullanılır?|"
},
{
"type": "mc",
"topic": "sozluk",
"q": "İki paralel liste yerine sözlük kullanmanın ana avantajı nedir?",
"opts": [
"Sıralama yapar",
"Daha az bellek",
"Daha hızlı yazdırır",
"İlgili veriler bir arada kalır, indeks kaymaz"
],
"a": 3,
"exp": "Ürün adı ile fiyatı aynı kayıtta: `{\"çay\": 30}`; iki listenin sırası bozulamaz.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
}
]
},
{
"id": "k4",
"group": "kahoot",
"title": "Kahoot 4 · Döngüler",
"desc": "9 soru, birebir; şıkların sırası karıştırıldı.",
"mode": "practice",
"questions": [
{
"type": "mc",
"topic": "dongu",
"q": "`for i in range(3): print(i)` ne yazdırır?",
"opts": [
"`1 / 2 / 3`",
"`3`",
"`0 / 1 / 2`",
"`0 / 1 / 2 / 3`"
],
"a": 2,
"exp": "range(3) → 0, 1, 2 (alt alta).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`range(2, 10, 3)` hangi sayıları üretir?",
"opts": [
"`3 6 9`",
"`2 4 6 8`",
"`2 5 8`",
"`2 5 8 11`"
],
"a": 2,
"exp": "2’den başla, 3 ekle, 10’a ulaşmadan dur: 2, 5, 8.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`while` döngüsü ne zaman durur?",
"opts": [
"Koşul False olduğunda",
"10 tekrardan sonra",
"print görünce",
"Hiç durmaz"
],
"a": 0,
"exp": "while her turdan önce koşula bakar; False olunca biter (ya da `break`).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`break` ne yapar?",
"opts": [
"Hata fırlatır",
"Turu atlar, döngü sürer",
"Programı kapatır",
"Döngüden tamamen çıkar"
],
"a": 3,
"exp": "`break` döngüyü bitirir; turu atlayan `continue`.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`x = 0`, ardından `while x < 5: x += 2` çalışınca `x` kaçtır?",
"opts": [
"`4`",
"`6`",
"`5`",
"Sonsuz döngü"
],
"a": 1,
"exp": "0 → 2 → 4 → 6; 6 < 5 False → durur, x = 6.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Kullanıcı geçerli bir sayı girene kadar soru sormanın en yaygın kalıbı hangisidir?",
"opts": [
"`for i in range(100)`",
"`if` + `else`",
"`match`",
"`while True` + `break`"
],
"a": 3,
"exp": "Sonsuz döngü kurulur, geçerli girdi gelince `break` ile çıkılır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`for i in range(1, 6)` döngüsünün gövdesinde önce `if i % 2 == 0: continue`, alt satırda `print(i)` var. Çıktı nedir?",
"opts": [
"`1 / 3 / 5`",
"`1`",
"`2 / 4`",
"`1 / 2 / 3 / 4 / 5`"
],
"a": 0,
"exp": "Çiftlerde `continue` print’i atlar; tekler yazılır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "İç içe döngüde dış döngü 3, iç döngü 4 tur dönerse iç gövde kaç kez çalışır?",
"opts": [
"`7`",
"`12`",
"`3`",
"`4`"
],
"a": 1,
"exp": "Dışın her turunda iç döngü baştan 4 tur: 3 × 4 = 12.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`toplam = 0` ile başlayıp `for f in range(1, 4): toplam += f` sonunda toplam kaçtır?",
"opts": [
"`3`",
"`4`",
"`6`",
"`10`"
],
"a": 2,
"exp": "1 + 2 + 3 = 6 (4 dahil değil).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
}
]
},
{
"id": "k5",
"group": "kahoot",
"title": "Kahoot 5 · Koşullar",
"desc": "9 soru, birebir; şıkların sırası karıştırıldı.",
"mode": "practice",
"questions": [
{
"type": "mc",
"topic": "operator",
"q": "`x = 7` ise `x % 2 == 1` ne döndürür?",
"opts": [
"`True`",
"`False`",
"`1`",
"`3.5`"
],
"a": 0,
"exp": "7 % 2 = 1; 1 == 1 → True. Karşılaştırma her zaman True/False döndürür.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kosul",
"q": "`x = 5` iken `if x > 3:` → \"A\", `elif x > 1:` → \"B\" hangisini yazdırır?",
"opts": [
"Hiçbiri",
"`A`",
"`A` ve `B`",
"`B`"
],
"a": 1,
"exp": "İlk koşul True → A yazılır, elif’e hiç bakılmaz.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "operator",
"q": "`\"Zor\" == \"zor\"` ne döndürür?",
"opts": [
"`True`",
"Hata verir",
"`False`",
"`\"Zor\"`"
],
"a": 2,
"exp": "Metin karşılaştırması büyük/küçük harfe duyarlıdır.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kosul",
"q": "`puan = 85` ise `>= 90` → A, `>= 80` → B, `else` → C zinciri ne yazdırır?",
"opts": [
"Hem B hem C",
"`C`",
"`A`",
"`B`"
],
"a": 3,
"exp": "85 >= 90 False, 85 >= 80 True → B; zincir burada biter.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kosul",
"q": "Hangisi Python'da geçerli bir koşuldur?",
"opts": [
"`if 0 < x =< 10:`",
"`if 0 < x and < 10:`",
"`if 0 < x && x < 10:`",
"`if 0 < x < 10:`"
],
"a": 3,
"exp": "Python zincir karşılaştırmaya izin verir. `=<` yok (`<=`), `&&` yok (`and`).",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "fonksiyon",
"q": "`is_even(n)` yalnızca `return n % 2 == 0` içeriyorsa `is_even(7)` nedir?",
"opts": [
"`False`",
"`True`",
"`1`",
"`None`"
],
"a": 0,
"exp": "7 % 2 = 1; 1 == 0 False.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kosul",
"q": "Öncesinde `if` olmadan `elif` yazılırsa ne olur?",
"opts": [
"Atlanır",
"`if` gibi çalışır",
"`SyntaxError`",
"`else` gibi çalışır"
],
"a": 2,
"exp": "`elif` tek başına olamaz; kod hiç çalışmadan **SyntaxError**.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "operator",
"q": "`not True or True` ne döndürür?",
"opts": [
"`False`",
"`True`",
"`None`",
"Hata verir"
],
"a": 1,
"exp": "Önce `not True` → False; False or True → True.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kosul",
"q": "Doğrulama bloğunda `print(\"Geçersiz\")` sonrasındaki `return` silinirse ne olur?",
"opts": [
"Program baştan başlar",
"Uyarı yazılmaz",
"Program hata verir",
"Uyarıdan sonra kod çalışmaya devam eder"
],
"a": 3,
"exp": "`return` fonksiyondan erken çıkıştır; silinirse uyarıdan sonra alttaki satırlar da çalışır.",
"fin": 1,
"pts": 5,
"code": "def main():\n    yas = int(input(\"Yaş: \"))\n    if yas < 0:\n        print(\"Geçersiz\")\n        return\n    print(\"Kayıt tamam\")",
"src": "Kahoot"
}
]
},
{
"id": "k6",
"group": "kahoot",
"title": "Kahoot 6 · Hocanın yeni Kahoot’u",
"desc": "40 soru, birebir; şıkların sırası karıştırıldı.",
"mode": "practice",
"questions": [
{
"type": "mc",
"topic": "liste",
"q": "Çıktısı nedir?",
"opts": [
"`None`",
"`[1, 2, 3]`",
"`[3, 1, 2]`",
"Hata verir"
],
"a": 1,
"exp": "`sort()` listeyi **yerinde** sıralar; sonra `L` yazdırılınca sıralı hâli görünür.",
"fin": 1,
"pts": 5,
"code": "L = [3, 1, 2]; L.sort(); print(L)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "Çıktısı nedir?",
"opts": [
"`None`",
"`[3, 2, 1]`",
"`[1, 2, 3]`",
"Hata verir"
],
"a": 0,
"exp": "`sort()` listeyi yerinde değiştirir ve **None döndürür**. Sıralı kopya için `sorted(L)`.",
"fin": 1,
"pts": 5,
"code": "L = [1, 2, 3]; print(L.sort())",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`2`",
"`3`",
"`4`"
],
"a": 2,
"exp": "`append` verilen şeyi **tek eleman** olarak ekler: `[1, 2, [3, 4]]` → 3 eleman.",
"fin": 1,
"pts": 5,
"code": "L = [1, 2]; L.append([3, 4]); print(len(L))",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`4`",
"`3`",
"`2`"
],
"a": 1,
"exp": "`extend` elemanları tek tek ekler: `[1, 2, 3, 4]` → 4.",
"fin": 1,
"pts": 5,
"code": "L = [1, 2]; L.extend([3, 4]); print(len(L))",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "Çıktısı nedir?",
"opts": [
"`7`",
"`5`",
"`[5, 6]`",
"`None`"
],
"a": 0,
"exp": "`pop()` indeks verilmezse **son elemanı** çıkarır ve döndürür.",
"fin": 1,
"pts": 5,
"code": "L = [5, 6, 7]; print(L.pop())",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`[3]`",
"`[1, 2]`",
"`[1, 2, 3]`"
],
"a": 3,
"exp": "`b = a` kopya yapmaz; iki isim **aynı listeyi** gösterir. `b`’ye eklenen `a`’da da görünür.",
"fin": 1,
"pts": 5,
"code": "a = [1, 2]; b = a; b.append(3); print(a)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`[1, 2, 2]`",
"`[1, 2, 1, 2]`",
"`[2, 4]`"
],
"a": 2,
"exp": "Liste × sayı listeyi **tekrarlar**, elemanları çarpmaz.",
"fin": 1,
"pts": 5,
"code": "print([1, 2] * 2)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "liste",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`[3]`",
"`[1, 3]`",
"`[1, 2]`"
],
"a": 2,
"exp": "`remove(2)` indeksi değil **değeri 2 olan** elemanı siler. İndeksle silmek için `pop(i)` / `del`.",
"fin": 1,
"pts": 5,
"code": "L = [1, 2, 3]; L.remove(2); print(L)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "Çıktısı nedir?",
"opts": [
"`[20, 30]`",
"`[20, 30, 40]`",
"`[10, 20, 30]`",
"`[30]`"
],
"a": 0,
"exp": "Başlangıç dahil, bitiş **hariç**: indeks 1 ve 2 → `[20, 30]`.",
"fin": 1,
"pts": 5,
"code": "L = [10, 20, 30, 40, 50]; print(L[1:3])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "Çıktısı nedir?",
"opts": [
"`[10, 20]`",
"`[20, 30, 40, 50]`",
"`[50]`",
"`[40, 50]`"
],
"a": 3,
"exp": "`-2` sondan ikinci eleman; `:` sona kadar → son iki eleman.",
"fin": 1,
"pts": 5,
"code": "L = [10, 20, 30, 40, 50]; print(L[-2:])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "Çıktısı nedir?",
"opts": [
"`[20, 40]`",
"`[10, 30, 50]`",
"`[30]`",
"`[10, 20]`"
],
"a": 1,
"exp": "Adım 2: indeks 0, 2, 4.",
"fin": 1,
"pts": 5,
"code": "L = [10, 20, 30, 40, 50]; print(L[::2])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "Çıktısı nedir?",
"opts": [
"`[50]`",
"`[50, 40, 30, 20, 10]`",
"`[10, 20, 30, 40, 50]`",
"Hata verir"
],
"a": 1,
"exp": "Adım -1 listeyi **ters çevirir**.",
"fin": 1,
"pts": 5,
"code": "L = [10, 20, 30, 40, 50]; print(L[::-1])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "Çıktısı nedir?",
"opts": [
"`[10, 20, 30, 40, 50]`",
"`[30]`",
"Hata verir",
"`[10, 20, 40, 50]`"
],
"a": 3,
"exp": "`L[:2]` = [10, 20], `L[3:]` = [40, 50]; birleşince ortadaki 30 atlanır.",
"fin": 1,
"pts": 5,
"code": "L = [10, 20, 30, 40, 50]; print(L[:2] + L[3:])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "Çıktısı nedir?",
"opts": [
"`pytho`",
"`ytho n`",
"`ytho`",
"`ython`"
],
"a": 2,
"exp": "İndeks 1’den (y) sondan bire (n hariç) kadar → `ytho`.",
"fin": 1,
"pts": 5,
"code": "s = \"Python\"; print(s[1:-1])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "Çıktısı nedir?",
"opts": [
"`[]`",
"`None`",
"`[30]`",
"`IndexError`"
],
"a": 0,
"exp": "Dilimleme sınır dışına taşarsa **hata vermez**, boş liste döner. Hata sadece `L[10]` gibi tek indekste olur.",
"fin": 1,
"pts": 5,
"code": "L = [10, 20, 30]; print(L[10:])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "slice",
"q": "Çıktısı nedir?",
"opts": [
"`aba`",
"`rem`",
"`abr`",
"`mer`"
],
"a": 0,
"exp": "Önce ters: \"abahrem\"; sonra ilk 3 harf → `aba`. (Kahoot’ta doğru cevap `abr` diye işaretliydi ama Python’da çalıştırınca `aba` çıkıyor; sınavda bu soru gelirse `aba`.)",
"fin": 1,
"pts": 5,
"code": "s = \"merhaba\"; print(s[::-1][:3])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Çıktısı nedir?",
"opts": [
"`None`",
"`KeyError`",
"`2`",
"`0`"
],
"a": 3,
"exp": "`get` anahtar yoksa hata vermez, verilen **varsayılanı** (0) döndürür.",
"fin": 1,
"pts": 5,
"code": "d = {\"a\": 1, \"b\": 2}; print(d.get(\"c\", 0))",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Bu kod ne yapar?",
"opts": [
"`0` yazar",
"`None` yazar",
"`KeyError`",
"Boş string yazar"
],
"a": 2,
"exp": "Olmayan anahtar köşeli parantezle okunursa **KeyError**.",
"fin": 1,
"pts": 5,
"code": "d = {\"a\": 1}; print(d[\"b\"])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Çıktısı nedir?",
"opts": [
"`1 / 2`",
"`a / b`",
"Hata verir",
"`a 1 / b 2`"
],
"a": 1,
"exp": "Sözlükte `for` **anahtarlar** üzerinde döner; değerler için `d.values()`, ikisi için `d.items()`.",
"fin": 1,
"pts": 5,
"code": "d = {\"a\": 1, \"b\": 2}\nfor k in d:\n    print(k)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Çıktısı nedir?",
"opts": [
"`None`",
"`1`",
"`2`",
"`KeyError`"
],
"a": 2,
"exp": "`get` 0 verir → x = 1; `+= 1` → 2.",
"fin": 1,
"pts": 5,
"code": "d = {}; d[\"x\"] = d.get(\"x\", 0) + 1; d[\"x\"] += 1; print(d[\"x\"])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`0`",
"`2`",
"`1`"
],
"a": 3,
"exp": "Anahtarlar tekildir: ikinci `\"a\"` ilkinin üzerine yazar → `{\"a\": 2}`, uzunluk 1.",
"fin": 1,
"pts": 5,
"code": "d = {\"a\": 1, \"a\": 2}; print(len(d))",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Çıktısı nedir?",
"opts": [
"`1`",
"`('a', 1)`",
"`['a', 1]`",
"`'a'`"
],
"a": 1,
"exp": "`items()` (anahtar, değer) **demetleri** verir; ilki `('a', 1)`.",
"fin": 1,
"pts": 5,
"code": "d = {\"a\": 1, \"b\": 2}; print(list(d.items())[0])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Çıktısı nedir?",
"opts": [
"`bir`",
"`None`",
"`KeyError`",
"`1.0`"
],
"a": 0,
"exp": "`1 == 1.0` ve hash’leri aynı, yani sözlükte **aynı anahtar** sayılırlar.",
"fin": 1,
"pts": 5,
"code": "d = {1: \"bir\"}; print(d[1.0])",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sozluk",
"q": "Çıktısı nedir?",
"opts": [
"`{'a': [1, 2]}`",
"`{'a': 2}`",
"Hata verir",
"`{'a': [1]}`"
],
"a": 0,
"exp": "Değer bir liste; `d[\"a\"]` o listeyi verir ve `append` onu yerinde değiştirir.",
"fin": 1,
"pts": 5,
"code": "d = {\"a\": [1]}; d[\"a\"].append(2); print(d)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Çıktısı nedir?",
"opts": [
"`1 3 5 7 9`",
"`1 4 7 10`",
"`1 4 7`",
"`3 6 9`"
],
"a": 2,
"exp": "1’den başla, 3’er art, 10 **hariç**: 1, 4, 7.",
"fin": 1,
"pts": 5,
"code": "for i in range(1, 10, 3): print(i, end=\" \")",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "`range(5)` döngüsünde çift sayılar `continue` ile atlanıp tekler toplanırsa sonuç nedir?",
"opts": [
"`6`",
"`4`",
"`0`",
"`10`"
],
"a": 1,
"exp": "range(5) = 0..4; tekler 1 ve 3 → 4.",
"fin": 1,
"pts": 5,
"code": "t = 0\nfor i in range(5):\n    if i % 2 == 0:\n        continue\n    t += i\nprint(t)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Çıktısı nedir?",
"opts": [
"Sonsuz döngü",
"`4`",
"`2`",
"`3`"
],
"a": 3,
"exp": "i 3 olunca koşul False olur ve döngü biter; `print` döngü dışında → 3.",
"fin": 1,
"pts": 5,
"code": "i = 0\nwhile i < 3:\n    i += 1\nprint(i)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Çıktısı nedir?",
"opts": [
"`bitti`",
"`0 1 2`",
"Hiçbir şey",
"Hata verir"
],
"a": 0,
"exp": "`for`’un `else`’i döngü **break olmadan** bitince çalışır. `pass` hiçbir şey yazdırmaz.",
"fin": 1,
"pts": 5,
"code": "for i in range(3):\n    pass\nelse:\n    print(\"bitti\")",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Kaç satır yazılır?",
"opts": [
"`9`",
"`3`",
"`6`",
"`5`"
],
"a": 2,
"exp": "Dış döngü 2 kez × iç döngü 3 kez = 6 satır.",
"fin": 1,
"pts": 5,
"code": "for i in range(2):\n    for j in range(3):\n        print(i, j)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`a 1 / b 2`",
"`0 a / 1 b`",
"`1 a / 2 b`"
],
"a": 3,
"exp": "`enumerate(..., 1)` saymaya 1’den başlar ve önce sayı, sonra eleman verir.",
"fin": 1,
"pts": 5,
"code": "for i, x in enumerate([\"a\", \"b\"], 1): print(i, x)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`5 / 7`",
"`5 / 7 / 3`",
"`4 / 5`"
],
"a": 1,
"exp": "`zip` **kısa olan** liste bitince durur: 1+4, 2+5.",
"fin": 1,
"pts": 5,
"code": "for a, b in zip([1, 2, 3], [4, 5]): print(a + b)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "dongu",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`[1, 2, 3]`",
"`[2, 2, 2]`",
"`[2, 4, 6]`"
],
"a": 1,
"exp": "`x` sıradaki nesneye bağlanır. Tam sayılar değişmez. `x *= 2` yeni sonucu `x` değişkenine atar, listedeki değer aynı kalır.",
"fin": 1,
"pts": 5,
"code": "L = [1, 2, 3]\nfor x in L:\n    x *= 2\nprint(L)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Çıktısı nedir?",
"opts": [
"Hata verir",
"`ad`",
"`Ali`",
"`k`"
],
"a": 2,
"exp": "`__init__` gelen \"Ali\" değerini `self.ad`’a koyar.",
"fin": 1,
"pts": 5,
"code": "class K:\n    def __init__(self, ad):\n        self.ad = ad\nk = K(\"Ali\"); print(k.ad)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Metotlardaki `self` neyi temsil eder?",
"opts": [
"Üst sınıfı",
"Modülü",
"Sınıfın adını",
"O anki nesnenin kendisini"
],
"a": 3,
"exp": "`self`, metodu çağıran **nesnedir**: `k.selam()` çağrısında `self` = `k`.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Çıktısı nedir?",
"opts": [
"`1`",
"Hata verir",
"`0`",
"`2`"
],
"a": 0,
"exp": "`sayac` **sınıf niteliği**: bütün nesneler paylaşır. `K.sayac` 1 olunca `b.sayac` da 1.",
"fin": 1,
"pts": 5,
"code": "class K:\n    sayac = 0\na = K(); b = K(); K.sayac += 1; print(b.sayac)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Çıktısı nedir?",
"opts": [
"`AB`",
"`B`",
"`A`",
"Hata verir"
],
"a": 1,
"exp": "Alt sınıf aynı adlı metodu **ezer** (override); B nesnesinde B’nin metodu çalışır.",
"fin": 1,
"pts": 5,
"code": "class A:\n    def selam(self): return \"A\"\nclass B(A):\n    def selam(self): return \"B\"\nprint(B().selam())",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "ozel",
"q": "`__str__` metodu ne zaman otomatik çağrılır?",
"opts": [
"`print(nesne)` yazılınca",
"Nesne oluşurken",
"Sınıf tanımlanınca",
"Nesne silinince"
],
"a": 0,
"exp": "`print` ve `str()` nesnenin `__str__`’ini çağırır. Nesne oluşurken çalışan `__init__`’tir.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "ozel",
"q": "`__str__` tanımlanmamış bir sınıfın nesnesi `print` edilirse ne görünür?",
"opts": [
"Nitelikler listesi",
"Hata verir",
"`<__main__.K object at 0x...>`",
"`None`"
],
"a": 2,
"exp": "Varsayılan gösterim: modül, sınıf adı ve bellek adresi.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
},
{
"type": "mc",
"topic": "sinif",
"q": "Çıktısı nedir?",
"opts": [
"`AttributeError`",
"`None`",
"`1`",
"`2`"
],
"a": 3,
"exp": "Python’da nesneye sonradan da nitelik eklenebilir; `a.y = 2` yeni nitelik oluşturur.",
"fin": 1,
"pts": 5,
"code": "class A:\n    def __init__(self):\n        self.x = 1\na = A(); a.y = 2; print(a.y)",
"src": "Kahoot"
},
{
"type": "mc",
"topic": "kalitim",
"q": "Alt sınıfta `super().__init__(ad)` ifadesi ne yapar?",
"opts": [
"Üst sınıfın kurucusunu çağırır",
"Nesneyi siler",
"Yeni sınıf oluşturur",
"Niteliği gizler"
],
"a": 0,
"exp": "Üst sınıfın `__init__`’i çalışır ve onun kurduğu nitelikler (ör. `self.ad`) alt sınıfta da kurulur.",
"fin": 1,
"pts": 5,
"src": "Kahoot"
}
]
}
]
};
(function () {
  var F = window.FINAL, TQ = window.TOPIC_QUESTIONS;
  var all = F.exams.concat(F.kahoot);
  all.forEach(function (e) { e.questions.forEach(function (q) { (TQ[q.topic] = TQ[q.topic] || []).push(q); }); });
  window.EXAMS = all.concat(window.EXAMS);
})();
