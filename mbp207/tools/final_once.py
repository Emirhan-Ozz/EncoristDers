"""Vize öncesi soru havuzu (temeller, metin, operatörler, koşullar, fonksiyonlar, döngüler,
listeler/slice, sözlükler) ve Kahoot tarzı sorular (hocanın Kahoot sorularının sayı ve şıkları değişmiş hali).
Kaynak: hocanın ders kodları. Her soru kendi kodunu taşır."""
from final_lib import Q, C

OUT = 'out'
ERR = 'err'

ONCE = [
    # ---------------- Temeller, metin, operatörler ----------------
    Q('operator', '`print(17 % 5)` çıktısı nedir?', None, '`2`', ['`3`', '`3.4`', '`12`'],
      '`%` kalanı verir: 17 = 5 × 3 + **2**.', run='print(17 % 5)', chk=OUT),
    Q('operator', '`print(2 ** 3)` çıktısı nedir?', None, '`8`', ['`6`', '`9`', '`5`'],
      '`**` üs alma: 2³ = 8.', run='print(2 ** 3)', chk=OUT),
    Q('operator', '`print(10 / 4)` çıktısı nedir?', None, '`2.5`', ['`2`', '`2.0`', '`3`'],
      '`/` her zaman float döndürür: 2.5. Tam bölme `//` olsaydı 2.', run='print(10 / 4)', chk=OUT),
    Q('metin', 'Ekranda ne görünür?', C('''
z = 7 / 3
print(f"{z:.2f}")'''), '`2.33`', ['`2.3`', '`2.333`', '`2`'],
      '`:.2f` virgülden sonra 2 basamak gösterir.', chk=OUT),
    Q('metin', 'Ekranda ne görünür?', C('''
ad = "  ayşe yılmaz "
print(ad.strip().title())'''), '`Ayşe Yılmaz`', ['`Ayşe yılmaz`', '`AYŞE YILMAZ`', '`  Ayşe Yılmaz `'],
      '`strip()` baş/son boşlukları siler, `title()` her kelimenin ilk harfini büyütür.', chk=OUT),
    Q('metin', 'Ekranda ne görünür?', C('''
print("Ali" * 3)'''), '`AliAliAli`', ['`Ali Ali Ali`', '`Ali3`', 'Hata verir'],
      'Metin × sayı metni o kadar kez yan yana yazar.', chk=OUT),
    Q('temel', '`print(int(3.9))` çıktısı nedir?', None, '`3`', ['`4`', '`3.9`', 'Hata verir'],
      '`int()` ondalığı **keser**, yuvarlamaz.', run='print(int(3.9))', chk=OUT),
    Q('temel', '`print(type(3.0))` çıktısı nedir?', None, "`<class 'float'>`", ["`<class 'int'>`", "`<class 'str'>`", '`3.0`'],
      'Noktalı sayı float’tır (değeri tam olsa da).', run='print(type(3.0))', chk=OUT),
    Q('operator', 'Ekranda ne görünür?', C('''
x = 5
x += 3
x *= 2
print(x)'''), '`16`', ['`11`', '`13`', '`10`'],
      '5 + 3 = 8, sonra 8 × 2 = 16.', chk=OUT),
    Q('metin', 'Ekranda ne görünür?', C('''
eposta = " Ali@Mail.COM "
print(eposta.strip().lower())'''), '`ali@mail.com`', ['`Ali@Mail.COM`', '` ali@mail.com `', '`ALI@MAIL.COM`'],
      '`strip()` boşlukları siler, `lower()` hepsini küçültür.', chk=OUT),
    Q('metin', '`print(len("Merhaba"))` çıktısı nedir?', None, '`7`', ['`6`', '`8`', '`Merhaba`'],
      '`len` metindeki karakter sayısını verir.', run='print(len("Merhaba"))', chk=OUT),

    # ---------------- Koşullar ve match ----------------
    Q('kosul', 'Ekranda ne görünür?', C('''
plaka = "34"
match plaka:
    case "35" | "35.5":
        print("İzmir")
    case "06":
        print("Ankara")
    case _:
        print("Listede yok")'''), '`Listede yok`', ['`İzmir`', '`Ankara`', 'Hiçbir şey'],
      'Hiçbir case eşleşmezse `case _` çalışır.', chk=OUT),
    Q('kosul', 'Ekranda ne görünür?', C('''
score = 75
if score >= 90 and score <= 100:
    print("AA")
elif score >= 80 and score < 90:
    print("BA")
elif score >= 70 and score < 80:
    print("BB")
else:
    print("FF")'''), '`BB`', ['`BA`', '`FF`', '`AA`'],
      '75 sadece 70–80 aralığına uyar.', chk=OUT),
    Q('kosul', 'Ekranda ne görünür?', C('''
score = 80
if 90 <= score <= 100:
    print("AA")
elif 80 <= score < 90:
    print("BA")
elif 70 <= score < 80:
    print("BB")
else:
    print("FF")'''), '`BA`', ['`BB`', '`AA`', '`BA` ve `BB`'],
      'Sınır değer: 80 <= 80 True → BA. `< 80` olan BB koşulu False.', chk=OUT),
    Q('kosul', 'Ekranda ne görünür?', C('''
x = 4
if x % 2 == 0 and x > 5:
    print("A")
elif x % 2 == 0:
    print("B")
else:
    print("C")'''), '`B`', ['`A`', '`C`', '`A` ve `B`'],
      'İlk koşulda x > 5 False → and False; ikinci koşul True → B.', chk=OUT),
    Q('kosul', 'Ekranda ne görünür?', C('''
zorluk = "Orta"
if not (zorluk == "Zor" or zorluk == "Kolay"):
    print("Geçersiz")
else:
    print("Tamam")'''), '`Geçersiz`', ['`Tamam`', 'Hiçbir şey', 'Hata verir'],
      '"Orta" ikisine de eşit değil → parantez False → `not` ile True.', chk=OUT),
    Q('kosul', 'Ekranda ne görünür?', C('''
ay = "13"
match ay:
    case "12" | "1" | "2":
        print("Kış")
    case "6" | "7" | "8":
        print("Yaz")
    case _:
        print("Geçersiz ay")'''), '`Geçersiz ay`', ['`Kış`', 'Hata verir', 'Hiçbir şey'],
      '"13" hiçbir case’e uymaz → `case _`.', chk=OUT),
    Q('kosul', 'Ekranda ne görünür?', C('''
metin = ""
if metin:
    print("Dolu")
else:
    print("Boş")'''), '`Boş`', ['`Dolu`', 'Hata verir', '`False`'],
      'Boş metin koşulda False sayılır.', chk=OUT),
    Q('kosul', 'Ekranda ne görünür?', C('''
x = 10
if x > 5:
    print("A")
if x > 8:
    print("B")'''), '`A / B`', ['`A`', '`B`', 'Hiçbir şey'],
      'İki **ayrı** if var (elif değil); ikisi de kontrol edilir.', chk=OUT),
    Q('kosul', 'Ekranda ne görünür?', C('''
saat = 3.5
kart = "e"
if saat <= 1:
    ucret = 50
elif saat <= 3:
    ucret = 100
else:
    ucret = 150
if kart == "e" and saat <= 3:
    ucret = ucret * 0.8
print(f"{ucret:.2f}")'''), '`150.00`', ['`120.00`', '`80.00`', '`100.00`'],
      '3.5 saat → 150; indirim için saat <= 3 gerektiğinden indirim yok.', chk=OUT),

    # ---------------- Fonksiyonlar ----------------
    Q('fonksiyon', 'Ekranda ne görünür?', C('''
def kdv(fiyat, oran=20):
    return fiyat * oran / 100

print(kdv(200, 10))'''), '`20.0`', ['`40.0`', '`20`', '`2000`'],
      'Oran verildiği için varsayılan (20) kullanılmaz: 200 × 10 / 100 = 20.0.', chk=OUT),
    Q('fonksiyon', 'Ekranda ne görünür?', C('''
def kdv(fiyat, oran=20):
    return fiyat * oran / 100

print(kdv(50))'''), '`10.0`', ['`10`', '`2.5`', 'Hata verir'],
      'Oran verilmedi → 20: 50 × 20 / 100 = 10.0.', chk=OUT),
    Q('fonksiyon', 'Ekranda ne görünür?', C('''
def fark(a, b):
    return a - b

print(fark(b=2, a=10))'''), '`8`', ['`-8`', 'Hata verir', '`12`'],
      'Adıyla verilen argümanlarda sıra önemsiz: a = 10, b = 2.', chk=OUT),
    Q('fonksiyon', 'Ekranda ne görünür?', C('''
def islem(a, b):
    return a + b, a * b

x, y = islem(2, 5)
print(y)'''), '`10`', ['`7`', "`(7, 10)`", 'Hata verir'],
      'İki değer döner; sırayla x = 7, y = 10.', chk=OUT),
    Q('fonksiyon', 'Ekranda ne görünür?', C('''
def f():
    x = 5

print(f())'''), '`None`', ['`5`', '`x`', 'Hata verir'],
      '`return` yoksa fonksiyon None döndürür.', chk=OUT),
    Q('fonksiyon', 'Ekranda ne görünür?', C('''
def f():
    return 1
    print("A")

print(f())'''), '`1`', ['`A / 1`', '`1 / A`', '`None`'],
      '`return` fonksiyonu bitirir; altındaki satır hiç çalışmaz.', chk=OUT),
    Q('fonksiyon', 'Bu kod çalışınca ne olur?', C('''
def hesapla():
    sonuc = 5

hesapla()
print(sonuc)'''), '`NameError` hatası verir', ['`5` yazar', '`None` yazar', '`0` yazar'],
      'Fonksiyon içindeki değişken **yerel**dir; dışarıdan görülmez.', chk=ERR, err='NameError'),
    Q('fonksiyon', 'Ekranda ne görünür?', C('''
def main():
    selam()

def selam():
    print("Merhaba")

main()'''), '`Merhaba`', ['`NameError` hatası verir', 'Hiçbir şey', '`None`'],
      '`main()` en sonda çağrıldığında `selam` artık tanımlıdır; tanım sırası sorun olmaz.', chk=OUT),
    Q('fonksiyon', 'Ekranda ne görünür?', C('''
def selamla(isim="Kullanıcı"):
    print(f"Merhaba {isim}")

selamla()'''), '`Merhaba Kullanıcı`', ['`Merhaba`', '`Merhaba isim`', 'Hata verir'],
      'Argüman verilmeyince varsayılan değer kullanılır.', chk=OUT),

    # ---------------- Döngüler ----------------
    Q('dongu', '`for i in range(10, 0, -3): print(i, end=" ")` çıktısı nedir?', None, '`10 7 4 1`', ['`10 7 4 1 0`', '`10 7 4`', '`9 6 3`'],
      '10’dan geriye 3’er: 10, 7, 4, 1; 0’a ulaşmadan durur.', run='for i in range(10, 0, -3): print(i, end=" ")', chk=OUT),
    Q('dongu', 'Ekranda ne görünür?', C('''
toplam = 0
for i in range(5):
    toplam = toplam + i
print(toplam)'''), '`10`', ['`15`', '`5`', '`4`'],
      '0 + 1 + 2 + 3 + 4 = 10.', chk=OUT),
    Q('dongu', 'Ekranda ne görünür?', C('''
a = 1
sayac = 0
while a < 10:
    sayac += 1
    a += 3
print(sayac)'''), '`3`', ['`4`', '`9`', '`10`'],
      'a = 1, 4, 7 için döner (3 tur); 10 olunca durur.', chk=OUT),
    Q('dongu', 'Ekranda ne görünür?', C('''
for sira in range(1, 3):
    for k in range(1, 4):
        print(sira * k, end=" ")'''), '`1 2 3 2 4 6`', ['`1 2 3`', '`1 2 2 4 3 6`', '`2 4 6`'],
      'Dış döngü 1 ve 2; her biri için iç döngü 1, 2, 3.', chk=OUT),
    Q('dongu', 'Ekranda ne görünür?', C('''
cift = 0
tek = 0
for i in range(7):
    if i % 2 == 0:
        cift += i
    else:
        tek += i
print(cift, tek)'''), '`12 9`', ['`9 12`', '`12 16`', '`21 0`'],
      'Çiftler 0+2+4+6 = 12, tekler 1+3+5 = 9.', chk=OUT),
    Q('dongu', 'Ekranda ne görünür?', C('''
n = 0
while True:
    n += 1
    if n == 4:
        break
print(n)'''), '`4`', ['`3`', '`5`', 'Sonsuz döngü'],
      'n 4 olunca break; döngüden sonra n = 4.', chk=OUT),
    Q('dongu', '`print(list(range(5, 1)))` çıktısı nedir?', None, '`[]`', ['`[5, 4, 3, 2]`', '`[1, 2, 3, 4]`', 'Hata verir'],
      'Adım varsayılan +1; 5’ten 1’e artarak gidilemez → boş.', run='print(list(range(5, 1)))', chk=OUT),
    Q('dongu', 'Ekranda ne görünür?', C('''
toplam = 0
for i in range(1, 6):
    if i == 3:
        continue
    toplam += i
print(toplam)'''), '`12`', ['`15`', '`3`', '`6`'],
      '3 atlanır: 1 + 2 + 4 + 5 = 12.', chk=OUT),
    Q('dongu', 'Ekranda ne görünür?', C('''
for harf in "abc":
    print(harf.upper(), end="")'''), '`ABC`', ['`A B C`', '`abc`', '`A / B / C`'],
      'Metin üzerinde for her harfi verir; `end=""` boşluksuz yan yana yazar.', chk=OUT),
    Q('dongu', 'Ekranda ne görünür?', C('''
sayi = 4527
basamak = 0
while sayi > 0:
    sayi //= 10
    basamak += 1
print(basamak)'''), '`4`', ['`3`', '`5`', '`4527`'],
      'Her turda son basamak atılır: 452, 45, 4, 0 → 4 tur.', chk=OUT),

    # ---------------- Listeler ve slice ----------------
    Q('liste', 'Ekranda ne görünür?', C('''
gunler = [12, 32, 45, 98, 36, 45, 103]
print(gunler[-2])'''), '`45`', ['`36`', '`103`', '`98`'],
      'Negatif indeks sondan sayar: -1 = 103, -2 = 45.', chk=OUT),
    Q('liste', 'Ekranda ne görünür?', C('''
gunler = [12, 32, 45, 98]
print(gunler[-len(gunler)])'''), '`12`', ['`98`', 'Hata verir', '`4`'],
      '-len(liste) = -4 → ilk eleman.', chk=OUT),
    Q('slice', 'Ekranda ne görünür?', C('''
sicaklik = [18, 21, 19, 24, 26, 23, 20]
print(sicaklik[1::2])'''), '`[21, 24, 23]`', ['`[18, 19, 26, 20]`', '`[21, 19]`', '`[21, 24]`'],
      'İndeks 1’den başla, 2’şer atla: 1, 3, 5.', chk=OUT),
    Q('slice', 'Ekranda ne görünür?', C('''
sicaklik = [18, 21, 19, 24, 26, 23, 20]
print(sicaklik[-3:])'''), '`[26, 23, 20]`', ['`[23, 20]`', '`[18, 21, 19]`', '`[24, 26, 23]`'],
      'Son üç eleman.', chk=OUT),
    Q('liste', 'Ekranda ne görünür?', C('''
urunler = ["Çay", "Kahve", "Boyoz", "Gevrek", "Çay"]
print(urunler.count("Çay"), urunler.index("Boyoz"))'''), '`2 2`', ['`2 3`', '`1 2`', '`2 [2]`'],
      '`count` kaç kez geçtiğini, `index` ilk konumunu verir (0’dan sayılır).', chk=OUT),
    Q('liste', 'Ekranda ne görünür?', C('''
urunler = ["Çay", "Kahve", "Boyoz", "Gevrek"]
urunler.pop()
urunler.pop(1)
print(urunler)'''), "`['Çay', 'Boyoz']`", ["`['Kahve', 'Boyoz']`", "`['Çay', 'Kahve']`", "`['Boyoz', 'Gevrek']`"],
      '`pop()` sondakini (Gevrek), `pop(1)` indeks 1’i (Kahve) siler.', chk=OUT),
    Q('liste', 'Ekranda ne görünür?', C('''
for i, x in enumerate(["a", "b"], start=1):
    print(i, x, end=" ")'''), '`1 a 2 b`', ['`0 a 1 b`', '`a 1 b 2`', '`1 2 a b`'],
      '`start=1` saymaya 1’den başlatır.', chk=OUT),
    Q('liste', 'Ekranda ne görünür?', C('''
s = [3, 1, 2]
t = sorted(s)
print(s, t)'''), '`[3, 1, 2] [1, 2, 3]`', ['`[1, 2, 3] [1, 2, 3]`', '`[3, 1, 2] [3, 1, 2]`', '`None [1, 2, 3]`'],
      '`sorted` yeni liste döndürür; asıl liste değişmez.', chk=OUT),
    Q('slice', 'Ekranda ne görünür?', C('''
notlar = [80, 90, 70, 46, 95, 32]
ilk = notlar[0:3]
print(sum(ilk) / len(ilk))'''), '`80.0`', ['`80`', '`68.83`', '`240`'],
      'İlk üç not 80, 90, 70 → toplam 240 / 3 = 80.0.', chk=OUT),

    # ---------------- Sözlükler ----------------
    Q('sozluk', 'Ekranda ne görünür?', C('''
urunler = {"çay": 15, "kahve": 45, "tost": 70}
urunler["kek"] = 120
print(len(urunler))'''), '`4`', ['`3`', '`120`', 'Hata verir'],
      'Olmayan anahtara atama yeni kayıt ekler.', chk=OUT),
    Q('sozluk', 'Ekranda ne görünür?', C('''
urunler = {"çay": 15, "kahve": 45}
for u in urunler:
    print(u, end=" ")'''), '`çay kahve`', ['`15 45`', '`çay 15 kahve 45`', "`('çay', 15) ('kahve', 45)`"],
      'Sözlük üzerinde for **anahtarları** verir.', chk=OUT),
    Q('sozluk', 'Ekranda ne görünür?', C('''
notlar = {"Burak": {"Vize": 50, "Final": 95},
          "Yeşim": {"Vize": 10, "Final": 9}}
print(notlar["Burak"]["Final"])'''), '`95`', ['`50`', '`9`', '`KeyError` hatası verir'],
      'İç içe sözlük: önce öğrenci, sonra sınav anahtarı.', chk=OUT),
    Q('sozluk', 'Ekranda ne görünür?', C('''
notlar = {"Arda": [95, 35, 45]}
notlar["Arda"][1] = 50
print(sum(notlar["Arda"]))'''), '`190`', ['`175`', '`50`', 'Hata verir'],
      '1 indeksindeki ikinci eleman 35’ten 50’ye çıkar: 95 + 50 + 45 = 190.', chk=OUT),
    Q('sozluk', 'Ekranda ne görünür?', C('''
urunler = {"çay": 15, "kahve": 45}
print(15 in urunler)'''), '`False`', ['`True`', '`çay`', 'Hata verir'],
      '`in` sözlükte **anahtarlara** bakar; 15 bir değer.', chk=OUT),
    Q('sozluk', 'Ekranda ne görünür?', C('''
urunler = {"çay": 15, "kahve": 45, "tost": 70}
urunler["çay"] = 20
print(urunler["çay"], len(urunler))'''), '`20 3`', ['`20 4`', '`15 3`', '`35 3`'],
      'Var olan anahtara atama değeri **değiştirir**, yeni kayıt eklemez.', chk=OUT),
    Q('sozluk', 'Ekranda ne görünür?', C('''
d = {"a": 1}
print(d.get("b"))'''), '`None`', ['`KeyError` hatası verir', '`0`', '`b`'],
      '`get` anahtar yoksa hata vermez, None döndürür.', chk=OUT),
]

# Kahoot tarzı: hocanın Kahoot sorularının sayıları ve şıkları değişmiş hali
KAHOOT_TARZI = [
    Q('operator', '`print(9 // 2)` çıktısı nedir?', None, '`4`', ['`4.5`', '`5`', '`1`'],
      '`//` tam bölme: 4.5’in ondalığı atılır.', run='print(9 // 2)', chk=OUT),
    Q('temel', '`print("4" + "6")` çıktısı nedir?', None, '`46`', ['`10`', '`4+6`', '`64`'],
      'İki metin yan yana eklenir.', run='print("4" + "6")', chk=OUT),
    Q('metin', '`print("kod".upper())` çıktısı nedir?', None, '`KOD`', ['`kod`', '`Kod`', '`kOD`'],
      '`upper()` bütün harfleri büyütür.', run='print("kod".upper())', chk=OUT),
    Q('operator', '`x = 12; print(x > 5 and x < 10)` çıktısı nedir?', None, '`False`', ['`True`', '`x>5`', '`None`'],
      '12 < 10 False → and False.', run='x = 12; print(x > 5 and x < 10)', chk=OUT),
    Q('dongu', '`for i in range(4): print(i, end=" ")` çıktısı nedir?', None, '`0 1 2 3`', ['`1 2 3 4`', '`0 1 2 3 4`', '`3 2 1 0`'],
      'range(4) → 0, 1, 2, 3.', run='for i in range(4): print(i, end=" ")', chk=OUT),
    Q('liste', '`liste = [5, 15, 25]; print(liste[2])` çıktısı nedir?', None, '`25`', ['`15`', '`5`', '`[25]`'],
      'İndeks 2 → üçüncü eleman.', run='liste = [5, 15, 25]; print(liste[2])', chk=OUT),
    Q('temel', '`print(int("4") + 2.0)` çıktısı nedir?', None, '`6.0`', ['`6`', '`42`', '`42.0`'],
      'int + float → float.', run='print(int("4") + 2.0)', chk=OUT),
    Q('metin', '`print("x-y-z".split("-"))` çıktısı nedir?', None, "`['x', 'y', 'z']`", ["`['x-', 'y-', 'z']`", "`('x', 'y', 'z')`", '`xyz`'],
      '`split` ayraçtan böler, liste döndürür.', run='print("x-y-z".split("-"))', chk=OUT),
    Q('metin', '`print("elma".replace("a", "e"))` çıktısı nedir?', None, '`elme`', ['`alma`', '`elma`', '`emle`'],
      'Sadece "a" harfi "e" olur.', run='print("elma".replace("a", "e"))', chk=OUT),
    Q('dongu', '`print(list(range(1, 10, 4)))` çıktısı nedir?', None, '`[1, 5, 9]`', ['`[1, 4, 8]`', '`[4, 8]`', '`[1, 5, 9, 13]`'],
      '1’den 4’er: 1, 5, 9 (10 dahil değil).', run='print(list(range(1, 10, 4)))', chk=OUT),
    Q('dongu', '`for i in range(10)` döngüsü, `i == 6` olunca `break` ile kesiliyor. Döngüden sonra `i` kaçtır?', None, '`6`', ['`5`', '`7`', '`9`'],
      'break i = 6 iken çalışır.', run='for i in range(10):\n    if i == 6:\n        break\nprint(i)', chk=OUT),
    Q('slice', '`liste = [1, 2, 3, 4, 5, 6]; print(liste[2:5])` çıktısı nedir?', None, '`[3, 4, 5]`', ['`[2, 3, 4, 5]`', '`[3, 4, 5, 6]`', '`[2, 3, 4]`'],
      'İndeks 2, 3, 4; 5 dahil değil.', run='liste = [1, 2, 3, 4, 5, 6]; print(liste[2:5])', chk=OUT),
    Q('dongu', '`i = 12` iken: `while i > 0: i -= 5; print(i, end=" ")` çıktısı nedir?', None, '`7 2 -3`', ['`7 2`', '`12 7 2`', '`7 2 0`'],
      'Önce azalt sonra yaz: 7, 2; i = 2 iken koşul True → -3 de yazılır.', run='i = 12\nwhile i > 0:\n    i -= 5\n    print(i, end=" ")', chk=OUT),
    Q('fonksiyon', '`def ind(f, o=20): return f - f * o / 100` tanımlı. `print(ind(150))` çıktısı?', None, '`120.0`', ['`30.0`', '`120`', '`150.0`'],
      '150 - 150 × 20 / 100 = 150 - 30.0 = 120.0.', run='def ind(f, o=20):\n    return f - f * o / 100\nprint(ind(150))', chk=OUT),
    Q('dongu', '`x = 0`, ardından `while x < 7: x += 3` çalışınca `x` kaçtır?', None, '`9`', ['`6`', '`7`', 'Sonsuz döngü'],
      '0 → 3 → 6 → 9; 9 < 7 False.', run='x = 0\nwhile x < 7:\n    x += 3\nprint(x)', chk=OUT),
    Q('sozluk', '`stok = {"elma": 5, "armut": 0}; print(stok.get("kiraz", -1))` çıktısı nedir?', None, '`-1`', ['`0`', '`None`', '`KeyError` hatası verir'],
      'Anahtar yok → verilen varsayılan (-1).', run='stok = {"elma": 5, "armut": 0}; print(stok.get("kiraz", -1))', chk=OUT),
]
