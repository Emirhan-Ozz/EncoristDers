"""Hocanın Kahoot soruları (6 Kahoot), birebir.
Kahoot dışa aktarımında bozulan yerler düzeltildi: ilk harfin küçülmesi (True → true) ve
__init__ / __str__ alt çizgilerinin silinmesi. Soru metni ve şıklar aynı, sıra aynı.
K(topic, soru, kod, dogru, [yanlislar], aciklama, run=..., chk='out'|'err', err=...)
run: sadece doğrulama için çalıştırılan kod (sitede görünmez)."""
from final_lib import K, C

K1 = [
    K('operator', '`print(7 // 2)` çıktısı nedir?', None, '`3`', ['`1`', '`4`', '`3.5`'],
      '`//` tam bölme: 7 / 2 = 3.5, ondalık atılır → **3**. `%` kalanı verir (1).', run='print(7 // 2)', chk='out'),
    K('temel', '`print("5" + "3")` çıktısı nedir?', None, '`53`', ['`5+3`', '`35`', '`8`'],
      'İkisi de metin: `+` metinleri yan yana ekler → `53`.', run='print("5" + "3")', chk='out'),
    K('temel', '`x = input("Yaş: ")` ile alınan `x` değişkeninin tipi nedir?', None, '`str`', ['`float`', '`int`', '`bool`'],
      '`input()` her zaman **str** döndürür; sayı için `int(input())`.'),
    K('metin', '`ad = "Ece"; print(f"Merhaba {ad}")` çıktısı nedir?', None, '`Merhaba Ece`', ['`Merhaba {ad}`', '`Merhaba ad`', '`Merhaba {Ece}`'],
      'f-string içindeki `{ad}` değişkenin değeriyle değiştirilir.', run='ad = "Ece"; print(f"Merhaba {ad}")', chk='out'),
    K('metin', '`print("python".upper())` çıktısı nedir?', None, '`PYTHON`', ['`python`', '`pYTHON`', '`Python`'],
      '`upper()` bütün harfleri büyütür. Sadece ilk harf için `capitalize()`.', run='print("python".upper())', chk='out'),
    K('operator', '`x = 7; print(x > 5 and x < 10)` çıktısı nedir?', None, '`True`', ['`x>5`', '`None`', '`False`'],
      '7 > 5 True, 7 < 10 True → `and` ikisi de True olunca **True**.', run='x = 7; print(x > 5 and x < 10)', chk='out'),
    K('operator', 'Python\'da "eşit değildir" operatörü hangisidir?', None, '`!=`', ['`~=`', '`<>`', '`=!`'],
      'Eşit değil `!=`, eşit `==`. `<>` Python 3’te yok.'),
    K('dongu', '`for i in range(3): print(i, end=" ")` çıktısı nedir?', None, '`0 1 2`', ['`0 1 2 3`', '`1 2 3`', '`3 2 1`'],
      '`range(3)` 0’dan başlar, 3 **dahil değil** → 0 1 2.', run='for i in range(3): print(i, end=" ")', chk='out'),
    K('liste', '`liste = [10, 20, 30]; print(liste[1])` çıktısı nedir?', None, '`20`', ['`10`', '`30`', '`[20]`'],
      'İndeks 0’dan başlar: [0]=10, **[1]=20**. Tek eleman köşeli parantezsiz yazılır.', run='liste = [10, 20, 30]; print(liste[1])', chk='out'),
    K('sozluk', '`d = {"ad": "Ali", "yas": 20}; print(d["ad"])` çıktısı nedir?', None, '`Ali`', ['`ad`', '`20`', '`yas`'],
      'Sözlükte `d["ad"]` anahtarın **değerini** verir.', run='d = {"ad": "Ali", "yas": 20}; print(d["ad"])', chk='out'),
    K('sozluk', '`d = {"ad": "Ali"}; print(d["soyad"])` hangi hatayı verir?', None, '`KeyError`', ['`IndexError`', '`ValueError`', '`NameError`'],
      'Sözlükte olmayan anahtar köşeli parantezle okunursa **KeyError**. Güvenli yol: `d.get("soyad")`.',
      run='d = {"ad": "Ali"}; print(d["soyad"])', chk='err', err='KeyError'),
    K('fonksiyon', 'Python\'da fonksiyon tanımlamak için hangi anahtar kelime kullanılır?', None, '`def`', ['`let`', '`fun`', '`func`'],
      'Fonksiyon `def ad():` ile tanımlanır.'),
    K('hata', '`int("abc")` satırı hangi hatayı verir?', None, '`ValueError`', ['`TypeError`', '`IndexError`', '`NameError`'],
      'Tip doğru (str) ama **değer** sayıya çevrilemiyor → ValueError.', run='int("abc")', chk='err', err='ValueError'),
    K('sinif', 'Nesne (object) oluşturulurken otomatik çalışan kurucu metot (constructor) hangisidir?', None, '`__init__`', ['`__len__`', '`__str__`', '`__main__`'],
      '`__init__` nesne oluşturulurken kendiliğinden çalışır ve nitelikleri kurar.'),
    K('sinif', 'Örnek metotlarının (instance method) ilk parametresi geleneksel olarak nedir?', None, '`self`', ['`this`', '`obj`', '`me`'],
      'Python’da ilk parametre geleneksel olarak `self`: metodu çağıran nesne.'),
    K('ozel', '`print(nesne)` yazıldığında hangi özel metot (method) çağrılır?', None, '`__str__`', ['`__init__`', '`show`', '`print`'],
      '`print()` nesneyi yazarken `__str__` metodunun döndürdüğü metni kullanır.'),
    K('temel', '`print(int("7") + 3.0)` çıktısı nedir?', None, '`10.0`', ['`73`', '`73.0`', '`10`'],
      '`int("7")` → 7; int + float → **float**: 10.0.', run='print(int("7") + 3.0)', chk='out'),
    K('metin', '`print("a,b,c".split(","))` çıktısı nedir?', None, "`['a', 'b', 'c']`", ["`{'a', 'b', 'c'}`", "`('a', 'b', 'c')`", "`['a,', 'b,', 'c']`"],
      '`split(",")` metni virgülden böler ve **liste** döndürür; ayraç sonuca girmez.', run='print("a,b,c".split(","))', chk='out'),
    K('metin', '`print("kek".replace("k", "t"))` çıktısı nedir?', None, '`tet`', ['`tek`', '`ket`', '`kek`'],
      '`replace` **bütün** "k"leri değiştirir → tet.', run='print("kek".replace("k", "t"))', chk='out'),
    K('kosul', 'if-elif-else zincirinde birden çok koşul True ise ne olur?', None, 'İlk True olan çalışır', ['Tüm True\'lar çalışır', 'Yalnız else çalışır', 'Son True olan çalışır'],
      'Zincir yukarıdan aşağı bakar; ilk True bloğu çalışır, gerisine **bakılmaz**.'),
    K('dongu', '`print(list(range(2, 10, 3)))` çıktısı nedir?', None, '`[2, 5, 8]`', ['`[3, 6, 9]`', '`[5, 8, 10]`', '`[2, 4, 6]`'],
      'Başlangıç 2, 3’er artar, 10 dahil değil: 2, 5, 8.', run='print(list(range(2, 10, 3)))', chk='out'),
    K('dongu', 'Döngü içinde `continue` komutu ne yapar?', None, 'Bu turun kalanını atlar', ['Döngüyü tamamen bitirir', 'Döngüyü baştan başlatır', 'Programı tamamen durdurur'],
      '`continue` bu turu bitirip sıradaki tura geçer; `break` döngüden tamamen çıkar.'),
    K('dongu', '`for i in range(10)` döngüsü, `i == 3` olunca `break` ile kesiliyor. Döngüden sonra `i` kaçtır?', None, '`3`', ['`2`', '`4`', '`10`'],
      '`break` i = 3 iken çalışır; i değişmeden kalır.', run='for i in range(10):\n    if i == 3:\n        break\nprint(i)', chk='out'),
    K('slice', '`liste = [1, 2, 3, 4, 5]; print(liste[1:3])` çıktısı nedir?', None, '`[2, 3]`', ['`[1, 2, 3]`', '`[1, 2]`', '`[2, 3, 4]`'],
      'Dilim [1:3] → indeks 1 ve 2; bitiş (3) **dahil değil**.', run='liste = [1, 2, 3, 4, 5]; print(liste[1:3])', chk='out'),
    K('sozluk', '`stok = {"elma": 5}; print(stok.get("armut", 0))` çıktısı nedir?', None, '`0`', ['`5`', '`None`', 'Hata'],
      '`get(anahtar, varsayılan)` anahtar yoksa hata vermez, varsayılanı (0) döndürür.', run='stok = {"elma": 5}; print(stok.get("armut", 0))', chk='out'),
    K('fonksiyon', '`def topla(a, b=2)` için hangi çağrı hata verir?', None, '`topla()`', ['`topla(5)`', '`topla(5, 1)`', '`topla(a=5)`'],
      '`a` zorunlu parametre (varsayılanı yok); hiç argüman verilmezse **TypeError**.',
      run='def topla(a, b=2):\n    return a + b\ntopla()', chk='err', err='TypeError'),
    K('hata', 'try-except yapısında `finally` bloğu ne zaman çalışır?', None, 'Her durumda çalışır', ['Yalnız hata olunca', 'Yalnız hata yokken', 'Yalnız except sonrası'],
      '`finally` hata olsa da olmasa da **her zaman** çalışır (temizlik, kapanış).'),
    K('hata', 'try bloğunda yalnızca hata OLUŞMADIĞINDA çalışan blok hangisidir?', None, '`else`', ['`raise`', '`elif`', '`except`'],
      'try → hata varsa `except`, **yoksa `else`**, her durumda `finally`.'),
    K('hata', '`raise ValueError("Negatif fiyat")` satırı ne yapar?', None, 'Bilerek hata fırlatır', ['Hatayı yakalar ve geçer', 'Hatayı ekrana yazdırır', 'Uyarı verip devam eder'],
      '`raise` hatayı **bilerek oluşturur**; yakalanmazsa program durur. Yakalamak `except`’in işi.'),
    K('sinif', '`def __init__(self, ad): self.ad = ad` satırında `self.ad` nedir?', None, 'Nitelik (attribute)', ['Parametre (parameter)', 'Kurucu (constructor)', 'Kalıtım (inheritance)'],
      '`self.ad` nesnenin taşıdığı bilgi: **nitelik**. Sağdaki `ad` ise parametre.'),
    K('kalitim', '`@property` dekoratörü (decorator) ne sağlar?', None, 'Metot nitelik gibi okunur', ['Nitelik silinemez hale gelir', 'Metot kurucu gibi çalışır', 'Sınıf kalıtım almaz'],
      '`@property` ile metot parantezsiz okunur: `u.fiyat` (u.fiyat() değil).'),
    K('kalitim', '`class Ogrenci(Kisi):` tanımında `Kisi` nedir?', None, 'Üst sınıf (superclass)', ['Alt sınıf (subclass)', 'Kurucu (constructor)', 'Örnek nesne (instance)'],
      'Parantez içindeki sınıf **üst sınıf**; Ogrenci ondan kalıtım alan alt sınıf.'),
    K('operator', '`x = 0; print(not x or x > 5)` çıktısı nedir?', None, '`True`', ['Hata', '`False`', '`None`'],
      '0 False sayılır → `not 0` True; `or` ilk True’da durur → **True**.', run='x = 0; print(not x or x > 5)', chk='out'),
    K('dongu', '`i = 10` iken: `while i > 0: i -= 3; print(i, end=" ")` çıktısı nedir?', None, '`7 4 1 -2`', ['`7 4 1 0`', '`7 4 1`', '`10 7 4 1`'],
      'Önce azalır sonra yazar: 7, 4, 1; i = 1 iken koşul True → -2 yazılır, sonra döngü biter.',
      run='i = 10\nwhile i > 0:\n    i -= 3\n    print(i, end=" ")', chk='out'),
    K('liste', '`liste = [1, 2]; liste.append([3, 4]); print(len(liste))` çıktısı nedir?', None, '`3`', ['`2`', '`4`', '`5`'],
      '`append` listeyi **tek eleman** olarak ekler: [1, 2, [3, 4]] → 3 eleman.', run='liste = [1, 2]; liste.append([3, 4]); print(len(liste))', chk='out'),
    K('sozluk', '`d = {"a": 1, "b": 2}` iken: `for k, v in d.items(): print(k, v, end=" ")` çıktısı?', None, '`a 1 b 2`', ['`a b 1 2`', '`1 a 2 b`', "`('a', 1)`"],
      '`items()` her turda (anahtar, değer) verir: a 1, sonra b 2.',
      run='d = {"a": 1, "b": 2}\nfor k, v in d.items():\n    print(k, v, end=" ")', chk='out'),
    K('fonksiyon', '`def f(x): print(x * 2)` tanımlı. `y = f(3); print(y)` çıktısı nedir?', None, '`6` ve `None`', ['Yalnız `6`', '`6` ve `6`', '`None` ve `6`'],
      'f içinde print 6 yazar; `return` olmadığı için y = **None**.'),
    K('fonksiyon', '`def ind(f, o=10): return f - f * o / 100` tanımlı. `print(ind(200))` çıktısı?', None, '`180.0`', ['`20.0`', '`200.0`', '`180`'],
      '200 - 200*10/100 = 200 - 20.0 = **180.0** (`/` her zaman float).',
      run='def ind(f, o=10):\n    return f - f * o / 100\nprint(ind(200))', chk='out'),
    K('kalitim', 'Fiyat ayarlayıcısı (setter) negatif değerde `raise ValueError` yapıyor. `k.fiyat = -5` ile ne olur?', None, 'ValueError fırlatılır', ['Fiyat 0 olarak atanır', 'Fiyat None\'a ayarlanır', 'Fiyat -5 olarak atanır'],
      'Setter atamadan önce kontrol eder; `raise` çalışınca atama yapılmaz, hata fırlatılır.'),
    K('kalitim', '`A.__init__` "A" yazar. `B(A).__init__` önce `super().__init__()` çağırıp "B" yazar. `B()` çıktısı?', None, 'A sonra B', ['Yalnız A', 'B sonra A', 'Yalnız B'],
      'Önce `super().__init__()` çalışır (A), sonra B’nin kendi satırı (B).',
      run='class A:\n    def __init__(self):\n        print("A")\nclass B(A):\n    def __init__(self):\n        super().__init__()\n        print("B")\nB()', chk='out', out='A / B'),
]

K2 = [
    K('sinif', 'Sınıf (class) en iyi hangisiyle tanımlanır?', None, 'Nesnelerin üretildiği kalıp (şablon)', ['Bir dosya (module)', 'Bir döngü türü', 'Bir değişkenin değeri'],
      'Sınıf kalıptır; nesneler bu kalıptan üretilir.'),
    K('sinif', 'Nesne (object) nedir?', None, 'Sınıftan üretilmiş somut bir örnek (instance)', ['Bir parametre', 'Sınıfın adı', 'Bir metot (method)'],
      'Nesne, sınıftan üretilen somut örnek: `b = Bisiklet(...)`.'),
    K('sinif', '`b = Bisiklet("Bianchi", 80)` satırında `Bisiklet` ve `b` nedir?', None, 'Bisiklet sınıf (class), b nesne (object)', ['Bisiklet liste, b sözlük', 'Bisiklet nesne, b sınıf', 'İkisi de metot (method)'],
      'Büyük harfle başlayan `Bisiklet` sınıf; çağrılınca üretilen `b` nesne.'),
    K('sinif', 'Nitelik (attribute) nedir?', None, 'Nesnenin taşıdığı bilgi (ör. marka, saat ücreti)', ['Sınıfın adı', 'Nesnenin yapabildiği iş', 'Bir hata türü'],
      'Nitelik = bilgi (`self.marka`); metot = iş (`kirala()`).'),
    K('sinif', 'Metot (method) nedir?', None, 'Sınıfın içinde tanımlı, nesnenin yapabildiği iş', ['Bir dosya (module)', 'Bir değişken türü', 'Nesnenin taşıdığı veri'],
      'Metot sınıfın içindeki fonksiyondur; nesne üzerinden çağrılır.'),
    K('sinif', '`b.marka` ve `b.kirala()` için hangisi doğru?', None, '`b.marka` nitelik (attribute), `b.kirala()` metot (method)', ['İkisi de metot (method)', 'İkisi de nitelik (attribute)', '`b.marka` metot, `b.kirala()` nitelik'],
      'Parantezle çağrılan metottur; parantezsiz okunan nitelik.'),
    K('sinif', 'Kurucu metot (constructor) ne zaman çalışır?', None, 'Nesne oluşturulurken otomatik olarak', ['Yalnız biz elle çağırınca', '`print(b)` yazınca', 'Program bitince'],
      '`Bisiklet("Bianchi", 80)` yazıldığı anda `__init__` kendiliğinden çalışır.'),
    K('sinif', 'Python\'da kurucu metodun (constructor) adı nedir?', None, '`__init__`', ['`constructor()`', '`__str__`', '`create()`'],
      'Kurucu: `__init__` (iki alt çizgi + init + iki alt çizgi).'),
    K('sinif', '`__init__` içinde genellikle ne yapılır?', None, 'Nesnenin nitelikleri (attributes) ilk değerleriyle oluşturulur', ['Nesne ekrana yazdırılır', 'Nesne silinir', 'Kullanıcıdan girdi alınır'],
      '`self.marka = marka` gibi satırlarla nitelikler kurulur.'),
    K('sinif', 'Metotların ilk parametresi olan `self` neyi temsil eder?', None, 'Metodun çağrıldığı nesneyi (instance)', ['Son argümanı', 'Dosyayı (module)', 'Sınıfın (class) kendisini'],
      '`b.kirala()` çağrısında self = **b**.'),
    K('ozel', '`__str__` metodu ne işe yarar?', None, '`print(b)` yazınca nesnenin nasıl görüneceğini belirler', ['Kullanıcıdan metin alır', 'Nitelikleri siler', 'Nesneyi oluşturur'],
      '`__str__` yoksa print `<__main__.Bisiklet object at 0x...>` yazar.'),
    K('ozel', '`__str__` metodu ne yapmalıdır?', None, 'Bir string return etmeli', ['print ile yazdırmalı', 'None döndürmeli', 'Nesneyi silmeli'],
      '`__str__` metni **return** eder; print etmez. Metin dönmezse TypeError.'),
]

K3 = [
    K('fonksiyon', '`def selam(ad): return "Merhaba " + ad` → `print(selam("Ayşe"))` ne yazdırır?', None, '`Merhaba Ayşe`', ['Hata verir', '`selam`', '`Merhaba ad`'],
      'Fonksiyon metni döndürür, print onu yazar.', run='def selam(ad): return "Merhaba " + ad\nprint(selam("Ayşe"))', chk='out'),
    K('fonksiyon', 'Fonksiyonun dışarıya değer vermesini sağlayan anahtar sözcük?', None, '`return`', ['`yield`', '`print`', '`def`'],
      '`return` değeri çağırana geri verir; `print` sadece ekrana yazar.'),
    K('sozluk', '`urunler = {"çay": 30, "kahve": 60}` → `urunler["kahve"]` kaçtır?', None, '`60`', ['`KeyError`', '`"kahve"`', '`30`'],
      'Anahtar "kahve" → değeri 60.', run='urunler = {"çay": 30, "kahve": 60}\nprint(urunler["kahve"])', chk='out'),
    K('sozluk', 'Sözlükte olmayan anahtarı köşeli parantezle okursan ne olur?', None, '`KeyError`', ['`None` döner', '`0` döner', 'Boş string döner'],
      'Köşeli parantez → KeyError; `get()` → None (ya da verilen varsayılan).'),
    K('liste', '`liste = [3, 1, 2]` → `len(liste)` kaçtır?', None, '`3`', ['`2`', '`0`', '`6`'],
      '`len` eleman sayısını verir: 3.'),
    dict(K('liste', 'Tek argüman alıp onu listenin sonuna tek eleman olarak ekleyen metot hangisidir?', None, '`append()`', ['`insert`', '`push()`', '`add()`'],
      '`append(x)` sona ekler. `insert(i, x)` ayrıca konum ister.'), oldSig='Listeye eleman eklemek için hangisi kullanılır?|'),
    K('sozluk', 'İki paralel liste yerine sözlük kullanmanın ana avantajı nedir?', None, 'İlgili veriler bir arada kalır, indeks kaymaz', ['Daha hızlı yazdırır', 'Daha az bellek', 'Sıralama yapar'],
      'Ürün adı ile fiyatı aynı kayıtta: `{"çay": 30}`; iki listenin sırası bozulamaz.'),
]

K4 = [
    K('dongu', '`for i in range(3): print(i)` ne yazdırır?', None, '`0 / 1 / 2`', ['`3`', '`1 / 2 / 3`', '`0 / 1 / 2 / 3`'],
      'range(3) → 0, 1, 2 (alt alta).'),
    K('dongu', '`range(2, 10, 3)` hangi sayıları üretir?', None, '`2 5 8`', ['`2 4 6 8`', '`3 6 9`', '`2 5 8 11`'],
      '2’den başla, 3 ekle, 10’a ulaşmadan dur: 2, 5, 8.'),
    K('dongu', '`while` döngüsü ne zaman durur?', None, 'Koşul False olduğunda', ['10 tekrardan sonra', 'print görünce', 'Hiç durmaz'],
      'while her turdan önce koşula bakar; False olunca biter (ya da `break`).'),
    K('dongu', '`break` ne yapar?', None, 'Döngüden tamamen çıkar', ['Hata fırlatır', 'Programı kapatır', 'Turu atlar, döngü sürer'],
      '`break` döngüyü bitirir; turu atlayan `continue`.'),
    K('dongu', '`x = 0`, ardından `while x < 5: x += 2` çalışınca `x` kaçtır?', None, '`6`', ['`5`', 'Sonsuz döngü', '`4`'],
      '0 → 2 → 4 → 6; 6 < 5 False → durur, x = 6.', run='x = 0\nwhile x < 5:\n    x += 2\nprint(x)', chk='out'),
    K('dongu', 'Kullanıcı geçerli bir sayı girene kadar soru sormanın en yaygın kalıbı hangisidir?', None, '`while True` + `break`', ['`if` + `else`', '`match`', '`for i in range(100)`'],
      'Sonsuz döngü kurulur, geçerli girdi gelince `break` ile çıkılır.'),
    K('dongu', '`for i in range(1, 6)` döngüsünün gövdesinde önce `if i % 2 == 0: continue`, alt satırda `print(i)` var. Çıktı nedir?', None, '`1 / 3 / 5`', ['`2 / 4`', '`1`', '`1 / 2 / 3 / 4 / 5`'],
      'Çiftlerde `continue` print’i atlar; tekler yazılır.'),
    K('dongu', 'İç içe döngüde dış döngü 3, iç döngü 4 tur dönerse iç gövde kaç kez çalışır?', None, '`12`', ['`3`', '`4`', '`7`'],
      'Dışın her turunda iç döngü baştan 4 tur: 3 × 4 = 12.'),
    K('dongu', '`toplam = 0` ile başlayıp `for f in range(1, 4): toplam += f` sonunda toplam kaçtır?', None, '`6`', ['`4`', '`10`', '`3`'],
      '1 + 2 + 3 = 6 (4 dahil değil).', run='toplam = 0\nfor f in range(1, 4):\n    toplam += f\nprint(toplam)', chk='out'),
]

K5 = [
    K('operator', '`x = 7` ise `x % 2 == 1` ne döndürür?', None, '`True`', ['`False`', '`3.5`', '`1`'],
      '7 % 2 = 1; 1 == 1 → True. Karşılaştırma her zaman True/False döndürür.', run='x = 7\nprint(x % 2 == 1)', chk='out'),
    K('kosul', '`x = 5` iken `if x > 3:` → "A", `elif x > 1:` → "B" hangisini yazdırır?', None, '`A`', ['Hiçbiri', '`A` ve `B`', '`B`'],
      'İlk koşul True → A yazılır, elif’e hiç bakılmaz.'),
    K('operator', '`"Zor" == "zor"` ne döndürür?', None, '`False`', ['`"Zor"`', 'Hata verir', '`True`'],
      'Metin karşılaştırması büyük/küçük harfe duyarlıdır.', run='print("Zor" == "zor")', chk='out'),
    K('kosul', '`puan = 85` ise `>= 90` → A, `>= 80` → B, `else` → C zinciri ne yazdırır?', None, '`B`', ['`A`', 'Hem B hem C', '`C`'],
      '85 >= 90 False, 85 >= 80 True → B; zincir burada biter.'),
    K('kosul', 'Hangisi Python\'da geçerli bir koşuldur?', None, '`if 0 < x < 10:`', ['`if 0 < x =< 10:`', '`if 0 < x and < 10:`', '`if 0 < x && x < 10:`'],
      'Python zincir karşılaştırmaya izin verir. `=<` yok (`<=`), `&&` yok (`and`).'),
    K('fonksiyon', '`is_even(n)` yalnızca `return n % 2 == 0` içeriyorsa `is_even(7)` nedir?', None, '`False`', ['`1`', '`None`', '`True`'],
      '7 % 2 = 1; 1 == 0 False.', run='def is_even(n):\n    return n % 2 == 0\nprint(is_even(7))', chk='out'),
    K('kosul', 'Öncesinde `if` olmadan `elif` yazılırsa ne olur?', None, '`SyntaxError`', ['`if` gibi çalışır', 'Atlanır', '`else` gibi çalışır'],
      '`elif` tek başına olamaz; kod hiç çalışmadan **SyntaxError**.'),
    K('operator', '`not True or True` ne döndürür?', None, '`True`', ['`False`', '`None`', 'Hata verir'],
      'Önce `not True` → False; False or True → True.', run='print(not True or True)', chk='out'),
    K('kosul', 'Doğrulama bloğunda `print("Geçersiz")` sonrasındaki `return` silinirse ne olur?', C('''
def main():
    yas = int(input("Yaş: "))
    if yas < 0:
        print("Geçersiz")
        return
    print("Kayıt tamam")
'''), 'Uyarıdan sonra kod çalışmaya devam eder', ['Uyarı yazılmaz', 'Program baştan başlar', 'Program hata verir'],
      '`return` fonksiyondan erken çıkıştır; silinirse uyarıdan sonra alttaki satırlar da çalışır.'),
]

# Kahoot 6: hocanın "böyle çıkabilir" dediği ilk Kahoot (liste, dilim, sözlük, döngü, sınıf). Kod satırları " | " ile
# birleştirilmiş geldi; burada gerçek satırlara açıldı.
O = 'Çıktısı nedir?'
K6 = [
    K('liste', O, 'L = [3, 1, 2]; L.sort(); print(L)', '`[1, 2, 3]`', ['`None`', '`[3, 1, 2]`', 'Hata verir'],
      '`sort()` listeyi **yerinde** sıralar; sonra `L` yazdırılınca sıralı hâli görünür.', chk='out'),
    K('liste', O, 'L = [1, 2, 3]; print(L.sort())', '`None`', ['Hata verir', '`[1, 2, 3]`', '`[3, 2, 1]`'],
      '`sort()` listeyi yerinde değiştirir ve **None döndürür**. Sıralı kopya için `sorted(L)`.', chk='out'),
    K('liste', O, 'L = [1, 2]; L.append([3, 4]); print(len(L))', '`3`', ['Hata verir', '`4`', '`2`'],
      '`append` verilen şeyi **tek eleman** olarak ekler: `[1, 2, [3, 4]]` → 3 eleman.', chk='out'),
    K('liste', O, 'L = [1, 2]; L.extend([3, 4]); print(len(L))', '`4`', ['`2`', 'Hata verir', '`3`'],
      '`extend` elemanları tek tek ekler: `[1, 2, 3, 4]` → 4.', chk='out'),
    K('liste', O, 'L = [5, 6, 7]; print(L.pop())', '`7`', ['`None`', '`5`', '`[5, 6]`'],
      '`pop()` indeks verilmezse **son elemanı** çıkarır ve döndürür.', chk='out'),
    K('liste', O, 'a = [1, 2]; b = a; b.append(3); print(a)', '`[1, 2, 3]`', ['Hata verir', '`[1, 2]`', '`[3]`'],
      '`b = a` kopya yapmaz; iki isim **aynı listeyi** gösterir. `b`’ye eklenen `a`’da da görünür.', chk='out'),
    K('liste', O, 'print([1, 2] * 2)', '`[1, 2, 1, 2]`', ['`[1, 2, 2]`', '`[2, 4]`', 'Hata verir'],
      'Liste × sayı listeyi **tekrarlar**, elemanları çarpmaz.', chk='out'),
    K('liste', O, 'L = [1, 2, 3]; L.remove(2); print(L)', '`[1, 3]`', ['`[3]`', 'Hata verir', '`[1, 2]`'],
      '`remove(2)` indeksi değil **değeri 2 olan** elemanı siler. İndeksle silmek için `pop(i)` / `del`.', chk='out'),
    K('slice', O, 'L = [10, 20, 30, 40, 50]; print(L[1:3])', '`[20, 30]`', ['`[20, 30, 40]`', '`[30]`', '`[10, 20, 30]`'],
      'Başlangıç dahil, bitiş **hariç**: indeks 1 ve 2 → `[20, 30]`.', chk='out'),
    K('slice', O, 'L = [10, 20, 30, 40, 50]; print(L[-2:])', '`[40, 50]`', ['`[10, 20]`', '`[50]`', '`[20, 30, 40, 50]`'],
      '`-2` sondan ikinci eleman; `:` sona kadar → son iki eleman.', chk='out'),
    K('slice', O, 'L = [10, 20, 30, 40, 50]; print(L[::2])', '`[10, 30, 50]`', ['`[20, 40]`', '`[30]`', '`[10, 20]`'],
      'Adım 2: indeks 0, 2, 4.', chk='out'),
    K('slice', O, 'L = [10, 20, 30, 40, 50]; print(L[::-1])', '`[50, 40, 30, 20, 10]`', ['Hata verir', '`[50]`', '`[10, 20, 30, 40, 50]`'],
      'Adım -1 listeyi **ters çevirir**.', chk='out'),
    K('slice', O, 'L = [10, 20, 30, 40, 50]; print(L[:2] + L[3:])', '`[10, 20, 40, 50]`', ['Hata verir', '`[30]`', '`[10, 20, 30, 40, 50]`'],
      '`L[:2]` = [10, 20], `L[3:]` = [40, 50]; birleşince ortadaki 30 atlanır.', chk='out'),
    K('slice', O, 's = "Python"; print(s[1:-1])', '`ytho`', ['`ython`', '`ytho n`', '`pytho`'],
      'İndeks 1’den (y) sondan bire (n hariç) kadar → `ytho`.', chk='out'),
    K('slice', O, 'L = [10, 20, 30]; print(L[10:])', '`[]`', ['`None`', '`IndexError`', '`[30]`'],
      'Dilimleme sınır dışına taşarsa **hata vermez**, boş liste döner. Hata sadece `L[10]` gibi tek indekste olur.', chk='out'),
    K('slice', O, 's = "merhaba"; print(s[::-1][:3])', '`aba`', ['`abr`', '`rem`', '`mer`'],
      'Önce ters: "abahrem"; sonra ilk 3 harf → `aba`. (Kahoot’ta doğru cevap `abr` diye işaretliydi ama Python’da çalıştırınca `aba` çıkıyor; sınavda bu soru gelirse `aba`.)', chk='out'),
    K('sozluk', O, 'd = {"a": 1, "b": 2}; print(d.get("c", 0))', '`0`', ['`None`', '`KeyError`', '`2`'],
      '`get` anahtar yoksa hata vermez, verilen **varsayılanı** (0) döndürür.', chk='out'),
    K('sozluk', 'Bu kod ne yapar?', 'd = {"a": 1}; print(d["b"])', '`KeyError`', ['Boş string yazar', '`0` yazar', '`None` yazar'],
      'Olmayan anahtar köşeli parantezle okunursa **KeyError**.', chk='err', err='KeyError'),
    K('sozluk', O, C('''
d = {"a": 1, "b": 2}
for k in d:
    print(k)
'''), '`a / b`', ['`a 1 / b 2`', 'Hata verir', '`1 / 2`'],
      'Sözlükte `for` **anahtarlar** üzerinde döner; değerler için `d.values()`, ikisi için `d.items()`.', chk='out'),
    K('sozluk', O, 'd = {}; d["x"] = d.get("x", 0) + 1; d["x"] += 1; print(d["x"])', '`2`', ['`1`', '`KeyError`', '`None`'],
      '`get` 0 verir → x = 1; `+= 1` → 2.', chk='out'),
    K('sozluk', O, 'd = {"a": 1, "a": 2}; print(len(d))', '`1`', ['Hata verir', '`2`', '`0`'],
      'Anahtarlar tekildir: ikinci `"a"` ilkinin üzerine yazar → `{"a": 2}`, uzunluk 1.', chk='out'),
    K('sozluk', O, 'd = {"a": 1, "b": 2}; print(list(d.items())[0])', "`('a', 1)`", ["`'a'`", '`1`', "`['a', 1]`"],
      '`items()` (anahtar, değer) **demetleri** verir; ilki `(\'a\', 1)`.', chk='out'),
    K('sozluk', O, 'd = {1: "bir"}; print(d[1.0])', '`bir`', ['`None`', '`1.0`', '`KeyError`'],
      '`1 == 1.0` ve hash’leri aynı, yani sözlükte **aynı anahtar** sayılırlar.', chk='out'),
    K('sozluk', O, 'd = {"a": [1]}; d["a"].append(2); print(d)', "`{'a': [1, 2]}`", ['Hata verir', "`{'a': [1]}`", "`{'a': 2}`"],
      'Değer bir liste; `d["a"]` o listeyi verir ve `append` onu yerinde değiştirir.', chk='out'),
    K('dongu', O, 'for i in range(1, 10, 3): print(i, end=" ")', '`1 4 7`', ['`1 3 5 7 9`', '`3 6 9`', '`1 4 7 10`'],
      '1’den başla, 3’er art, 10 **hariç**: 1, 4, 7.', chk='out'),
    K('dongu', '`range(5)` döngüsünde çift sayılar `continue` ile atlanıp tekler toplanırsa sonuç nedir?', C('''
t = 0
for i in range(5):
    if i % 2 == 0:
        continue
    t += i
print(t)
'''), '`4`', ['`0`', '`6`', '`10`'],
      'range(5) = 0..4; tekler 1 ve 3 → 4.', chk='out'),
    K('dongu', O, C('''
i = 0
while i < 3:
    i += 1
print(i)
'''), '`3`', ['`4`', '`2`', 'Sonsuz döngü'],
      'i 3 olunca koşul False olur ve döngü biter; `print` döngü dışında → 3.', chk='out'),
    K('dongu', O, C('''
for i in range(3):
    pass
else:
    print("bitti")
'''), '`bitti`', ['`0 1 2`', 'Hiçbir şey', 'Hata verir'],
      '`for`’un `else`’i döngü **break olmadan** bitince çalışır. `pass` hiçbir şey yazdırmaz.', chk='out'),
    K('dongu', 'Kaç satır yazılır?', C('''
for i in range(2):
    for j in range(3):
        print(i, j)
'''), '`6`', ['`5`', '`3`', '`9`'],
      'Dış döngü 2 kez × iç döngü 3 kez = 6 satır.'),
    K('dongu', O, 'for i, x in enumerate(["a", "b"], 1): print(i, x)', '`1 a / 2 b`', ['`a 1 / b 2`', 'Hata verir', '`0 a / 1 b`'],
      '`enumerate(..., 1)` saymaya 1’den başlar ve önce sayı, sonra eleman verir.', chk='out'),
    K('dongu', O, 'for a, b in zip([1, 2, 3], [4, 5]): print(a + b)', '`5 / 7`', ['`4 / 5`', '`5 / 7 / 3`', 'Hata verir'],
      '`zip` **kısa olan** liste bitince durur: 1+4, 2+5.', chk='out'),
    K('dongu', O, C('''
L = [1, 2, 3]
for x in L:
    x *= 2
print(L)
'''), '`[1, 2, 3]`', ['`[2, 2, 2]`', '`[2, 4, 6]`', 'Hata verir'],
      '`x` sıradaki nesneye bağlanır. Tam sayılar değişmez. `x *= 2` yeni sonucu `x` değişkenine atar, listedeki değer aynı kalır.', chk='out'),
    K('sinif', O, C('''
class K:
    def __init__(self, ad):
        self.ad = ad
k = K("Ali"); print(k.ad)
'''), '`Ali`', ['`k`', 'Hata verir', '`ad`'],
      '`__init__` gelen "Ali" değerini `self.ad`’a koyar.', chk='out'),
    K('sinif', 'Metotlardaki `self` neyi temsil eder?', None, 'O anki nesnenin kendisini', ['Modülü', 'Sınıfın adını', 'Üst sınıfı'],
      '`self`, metodu çağıran **nesnedir**: `k.selam()` çağrısında `self` = `k`.'),
    K('sinif', O, C('''
class K:
    sayac = 0
a = K(); b = K(); K.sayac += 1; print(b.sayac)
'''), '`1`', ['`0`', '`2`', 'Hata verir'],
      '`sayac` **sınıf niteliği**: bütün nesneler paylaşır. `K.sayac` 1 olunca `b.sayac` da 1.', chk='out'),
    K('kalitim', O, C('''
class A:
    def selam(self): return "A"
class B(A):
    def selam(self): return "B"
print(B().selam())
'''), '`B`', ['Hata verir', '`AB`', '`A`'],
      'Alt sınıf aynı adlı metodu **ezer** (override); B nesnesinde B’nin metodu çalışır.', chk='out'),
    K('ozel', '`__str__` metodu ne zaman otomatik çağrılır?', None, '`print(nesne)` yazılınca', ['Nesne silinince', 'Sınıf tanımlanınca', 'Nesne oluşurken'],
      '`print` ve `str()` nesnenin `__str__`’ini çağırır. Nesne oluşurken çalışan `__init__`’tir.'),
    K('ozel', '`__str__` tanımlanmamış bir sınıfın nesnesi `print` edilirse ne görünür?', None, '`<__main__.K object at 0x...>`', ['Hata verir', '`None`', 'Nitelikler listesi'],
      'Varsayılan gösterim: modül, sınıf adı ve bellek adresi.'),
    K('sinif', O, C('''
class A:
    def __init__(self):
        self.x = 1
a = A(); a.y = 2; print(a.y)
'''), '`2`', ['`AttributeError`', '`None`', '`1`'],
      'Python’da nesneye sonradan da nitelik eklenebilir; `a.y = 2` yeni nitelik oluşturur.', chk='out'),
    K('kalitim', 'Alt sınıfta `super().__init__(ad)` ifadesi ne yapar?', None, 'Üst sınıfın kurucusunu çağırır', ['Yeni sınıf oluşturur', 'Nesneyi siler', 'Niteliği gizler'],
      'Üst sınıfın `__init__`’i çalışır ve onun kurduğu nitelikler (ör. `self.ad`) alt sınıfta da kurulur.'),
]

KAHOOTS = [
    ('k1', 'Kahoot 1 · Bütün dönem', K1),
    ('k2', 'Kahoot 2 · Sınıf ve nesne', K2),
    ('k3', 'Kahoot 3 · Fonksiyon, liste, sözlük', K3),
    ('k4', 'Kahoot 4 · Döngüler', K4),
    ('k5', 'Kahoot 5 · Koşullar', K5),
    ('k6', 'Kahoot 6 · Hocanın yeni Kahoot’u', K6),
]
