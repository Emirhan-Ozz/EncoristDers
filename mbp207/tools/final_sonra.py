"""Vize sonrası soru havuzu: sınıf ve nesne, özel metotlar (__str__, __eq__, __lt__, __len__, __getitem__),
kompozisyon, hata yakalama (try/except/else/finally, raise), @property ve kalıtım.
Kaynak: hocanın Kedi Barınağı çözüm kodu ve Kahoot'lar. Her soru kendi kodunu taşır."""
from final_lib import Q, C

OUT = 'out'
ERR = 'err'

KEDI = '''class Kedi:
    def __init__(self, ad, yas):
        self.ad = ad
        self.yas = yas
'''
KEDI_STR = KEDI + '''
    def __str__(self):
        return self.ad + " (" + str(self.yas) + " yaşında)"
'''
KEDI_EQ = KEDI + '''
    def __eq__(self, other):
        return self.ad == other.ad
'''
KEDI_LT = KEDI_STR + '''
    def __lt__(self, other):
        return self.yas < other.yas
'''

SONRA = [
    # ---------------- Sınıf ve nesne ----------------
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
k = Kedi("Pamuk", 3)
print(k.ad, k.yas)'''), '`Pamuk 3`', ['`ad yas`', '`Kedi Pamuk 3`', '`3 Pamuk`'],
      'Nitelikler nesne üzerinden okunur: `k.ad` → Pamuk, `k.yas` → 3.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Sayac:
    def __init__(self):
        self.deger = 0

    def artir(self):
        self.deger += 1

s = Sayac()
s.artir()
s.artir()
print(s.deger)'''), '`2`', ['`0`', '`1`', 'Hata verir'],
      'Her `artir()` çağrısı aynı nesnenin `deger` niteliğini 1 artırır: 0 → 1 → 2.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Sayac:
    def __init__(self):
        self.deger = 0

    def artir(self):
        self.deger += 1

a = Sayac()
b = Sayac()
a.artir()
print(a.deger, b.deger)'''), '`1 0`', ['`1 1`', '`0 0`', '`0 1`'],
      'Her nesnenin kendi nitelikleri vardır; `a` artınca `b` etkilenmez.', chk=OUT),
    Q('sinif', 'Bu kod çalışınca ne olur?', C('''
class Selam:
    def yaz():
        print("Merhaba")

s = Selam()
s.yaz()'''), '`TypeError` hatası verir', ['`Merhaba` yazar', '`None` yazar', '`NameError` hatası verir'],
      '`s.yaz()` nesneyi otomatik olarak ilk argüman (self) gönderir; metotta `self` yok → **TypeError**.', chk=ERR, err='TypeError'),
    Q('sinif', 'Bu kod çalışınca ne olur?', C('''
class Kitap:
    def __init__(self, ad):
        self.ad = ad

k = Kitap("Sefiller")
print(k.yazar)'''), '`AttributeError` hatası verir', ['`KeyError` hatası verir', '`None` yazar', 'Boş satır yazar'],
      'Nesnede olmayan nitelik okunursa **AttributeError** (sözlükteki KeyError’ın nesnedeki karşılığı).', chk=ERR, err='AttributeError'),
    Q('sinif', 'Bu kod çalışınca ne olur?', C(KEDI + '''
k = Kedi("Pamuk")
print(k.ad)'''), '`TypeError` hatası verir', ['`Pamuk` yazar', 'Yaş 0 kabul edilir, `Pamuk` yazar', '`AttributeError` hatası verir'],
      '`__init__` iki değer bekliyor (ad, yas); eksik argüman → **TypeError**, nesne hiç oluşmaz.', chk=ERR, err='TypeError'),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Urun:
    def __init__(self, ad, fiyat=100):
        self.ad = ad
        self.fiyat = fiyat

u = Urun("Kalem")
print(u.ad, u.fiyat)'''), '`Kalem 100`', ['Hata verir', '`Kalem None`', '`Kalem 0`'],
      '`fiyat` verilmediği için varsayılan değer (100) kullanılır.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Dikdortgen:
    def __init__(self, en, boy):
        self.en = en
        self.boy = boy

    def alan(self):
        return self.en * self.boy

d = Dikdortgen(3, 4)
print(d.alan())'''), '`12`', ['`7`', '`None`', 'Hata verir'],
      'Metot nesnenin niteliklerini `self` ile kullanır: 3 × 4 = 12.', chk=OUT),
    Q('sinif', '`d.alan()` bir metot. `print(d.alan)` (parantezsiz) yazılırsa ne olur?', None,
      'Metot çalışmaz; metodun kendisi (`<bound method ...>`) yazılır', ['Alan hesaplanıp yazılır', '`None` yazılır', '`SyntaxError` verir'],
      'Parantez yoksa metot **çağrılmaz**; Python metodun kendisini gösterir.'),
    Q('sinif', 'Bu kod çalışınca ne olur?', C('''
class A:
    def __init__(self):
        x = 5

a = A()
print(a.x)'''), '`AttributeError` hatası verir', ['`5` yazar', '`None` yazar', '`0` yazar'],
      '`x = 5` sadece `__init__` içinde yerel değişken; nitelik olması için `self.x = 5` gerekir.', chk=ERR, err='AttributeError'),
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
k = Kedi("Pamuk", 3)
k.yas = k.yas + 1
print(k.yas)'''), '`4`', ['`3`', 'Hata verir', '`31`'],
      'Nitelik dışarıdan da değiştirilebilir; yas sayı olduğu için 3 + 1 = 4.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Hesap:
    def __init__(self, bakiye):
        self.bakiye = bakiye

    def yatir(self, miktar):
        self.bakiye += miktar

    def cek(self, miktar):
        if miktar > self.bakiye:
            print("Yetersiz")
        else:
            self.bakiye -= miktar

h = Hesap(100)
h.yatir(50)
h.cek(200)
print(h.bakiye)'''), '`Yetersiz / 150`', ['`-50`', '`150`', '`Yetersiz / -50`'],
      '100 + 50 = 150; 200 > 150 olduğu için "Yetersiz" yazılır ve bakiye değişmez.', chk=OUT),
    Q('sinif', 'Python\'da sınıf tanımlamak için hangi anahtar sözcük kullanılır?', None, '`class`', ['`def`', '`object`', '`new`'],
      'Sınıf `class Ad:` ile, fonksiyon/metot `def` ile tanımlanır.'),
    Q('sinif', '`Kedi` sınıfı `__init__(self, ad, yas)` ile tanımlı. Nesne oluşturmanın doğru yazımı hangisidir?', None,
      '`k = Kedi("Pamuk", 3)`', ['`k = new Kedi("Pamuk", 3)`', '`Kedi k = Kedi("Pamuk", 3)`', '`k = Kedi(self, "Pamuk", 3)`'],
      'Python’da `new` yok; `self` elle verilmez, Python kendisi gönderir.'),
    Q('sinif', '`k`, `Kedi` sınıfından bir nesne ve sınıfta `def miyavla(self):` metodu var. `k.miyavla()` çağrısı hangisiyle aynı işi yapar?', None,
      '`Kedi.miyavla(k)`', ['`Kedi.miyavla()`', '`miyavla(Kedi)`', '`k.miyavla(k)`'],
      '`k.metot()` yazınca Python nesneyi `self` olarak gönderir: `Kedi.miyavla(k)`.'),
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
kediler = [Kedi("Pamuk", 1), Kedi("Tekir", 5), Kedi("Boncuk", 3)]
toplam = 0
for k in kediler:
    toplam += k.yas
print(toplam)'''), '`9`', ['`3`', 'Hata verir', '`153`'],
      'Döngü her nesnenin `yas` niteliğini toplar: 1 + 5 + 3 = 9.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
kediler = [Kedi("Pamuk", 1), Kedi("Tekir", 5), Kedi("Boncuk", 3)]
en = kediler[0]
for k in kediler:
    if k.yas > en.yas:
        en = k
print(en.ad)'''), '`Tekir`', ['`Pamuk`', '`Boncuk`', '`5`'],
      'En büyük yaşlı nesne aranır (5 → Tekir); yazılan `en.ad`.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Fatura:
    def __init__(self, tutar):
        self.tutar = tutar

    def kdv(self):
        return self.tutar * 0.2

    def toplam(self):
        return self.tutar + self.kdv()

print(Fatura(100).toplam())'''), '`120.0`', ['`120`', '`20.0`', 'Hata verir'],
      'Metot başka metodu `self.kdv()` ile çağırır: 100 + 20.0 = 120.0 (float).', chk=OUT),
    Q('sinif', 'Bu kod çalışınca ne olur?', C('''
class Fatura:
    def __init__(self, tutar):
        self.tutar = tutar

    def kdv(self):
        return self.tutar * 0.2

    def toplam(self):
        return self.tutar + kdv()

print(Fatura(100).toplam())'''), '`NameError` hatası verir', ['`120.0` yazar', '`TypeError` hatası verir', '`AttributeError` hatası verir'],
      'Sınıfın içindeki metot `self.` olmadan çağrılamaz; `kdv` diye bir fonksiyon yok → **NameError**.', chk=ERR, err='NameError'),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Sayac:
    def __init__(self):
        self.deger = 0

    def artir(self):
        self.deger += 1

a = Sayac()
b = a
b.artir()
print(a.deger)'''), '`1`', ['`0`', 'Hata verir', '`2`'],
      '`b = a` yeni nesne üretmez; ikisi **aynı** nesneyi gösterir.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
k = Kedi("Tekir", 5)
print(f"{k.ad} {k.yas} yaşında")'''), '`Tekir 5 yaşında`', ['`{k.ad} {k.yas} yaşında`', '`k.ad k.yas yaşında`', 'Hata verir'],
      'f-string içinde nitelikler de yazılabilir.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
kediler = []
for ad in ["Pamuk", "Tekir", "Boncuk"]:
    kediler.append(Kedi(ad, 1))
print(len(kediler))'''), '`3`', ['`1`', '`0`', 'Hata verir'],
      'Her turda yeni bir nesne üretilip listeye eklenir.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Oyuncu:
    def __init__(self, ad):
        self.ad = ad
        self.puan = 0

    def puan_ekle(self, p=10):
        self.puan += p

o = Oyuncu("Ali")
o.puan_ekle()
o.puan_ekle(5)
print(o.puan)'''), '`15`', ['`10`', '`5`', '`0`'],
      'İlk çağrı varsayılanla 10, ikincisi 5 ekler: 15.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Kedi:
    def ses(self):
        print("Miyav")

k = Kedi()
x = k.ses()
print(x)'''), '`Miyav / None`', ['`Miyav / Miyav`', '`None`', '`Miyav`'],
      'Metot yazdırır ama `return` etmez → x = None.', chk=OUT),
    Q('sinif', 'Bir sınıftan kaç nesne üretilebilir?', None, 'İstenildiği kadar', ['Yalnız bir', 'En fazla iki', 'Nitelik sayısı kadar'],
      'Sınıf kalıptır; her çağrı (`Kedi(...)`) yeni bir nesne üretir.'),
    Q('sinif', '`def __init__(self, ad): self.ad = ad` satırında eşittirin **sağındaki** `ad` nedir?', None,
      '`__init__`\'e gelen parametre', ['Nesnenin niteliği', 'Sınıfın adı', 'Bir metot'],
      'Soldaki `self.ad` nitelik, sağdaki `ad` dışarıdan gelen parametre.'),
    Q('sinif', 'Bu kod çalışınca ne olur?', C('''
class Kedi:
    def __init__(self, ad):
        self.ad = ad

    def bilgi(self):
        return "Ad: " + ad

print(Kedi("Pamuk").bilgi())'''), '`NameError` hatası verir', ['`Ad: Pamuk` yazar', '`Ad: ad` yazar', '`AttributeError` hatası verir'],
      'Başka metotta `ad` parametresi yok; nitelik `self.ad` ile okunmalı → **NameError**.', chk=ERR, err='NameError'),
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
k = Kedi("Pamuk", 3)
print(isinstance(k, Kedi))'''), '`True`', ['`False`', '`Kedi`', 'Hata verir'],
      '`isinstance(nesne, Sınıf)` nesnenin o sınıftan olup olmadığını söyler.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
k = Kedi("Pamuk", 3)
print(type(k))'''), "`<class '__main__.Kedi'>`", ["`<class 'object'>`", '`Pamuk`', "`<class 'str'>`"],
      'Nesnenin tipi kendi sınıfıdır (`__main__` ana dosya demek).', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Ogrenci:
    def __init__(self, ad, notu):
        self.ad = ad
        self.notu = notu

sinif = {"101": Ogrenci("Ali", 70), "102": Ogrenci("Ece", 90)}
print(sinif["102"].ad)'''), '`Ece`', ['`Ali`', '`90`', '`KeyError` hatası verir'],
      'Sözlükten nesne alınır, sonra niteliği okunur.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Sepet:
    def __init__(self):
        self.urunler = []

    def ekle(self, urun):
        self.urunler.append(urun)

s = Sepet()
s.ekle("Elma")
s.ekle("Armut")
print(s.urunler)'''), "`['Elma', 'Armut']`", ["`['Armut', 'Elma']`", '`Elma Armut`', "`['Armut']`"],
      'Nitelik bir liste olabilir; `append` sona ekler.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Sepet:
    def __init__(self):
        self.urunler = []

    def ekle(self, urun):
        self.urunler.append(urun)

s1 = Sepet()
s2 = Sepet()
s1.ekle("Elma")
print(len(s1.urunler), len(s2.urunler))'''), '`1 0`', ['`1 1`', '`0 0`', '`0 1`'],
      'Liste `__init__` içinde kurulduğu için her sepetin listesi ayrıdır.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Ogrenci:
    def __init__(self, ad, notu):
        self.ad = ad
        self.notu = notu

    def gecti_mi(self):
        return self.notu >= 50

print(Ogrenci("Ali", 45).gecti_mi())'''), '`False`', ['`True`', '`45`', '`None`'],
      'Karşılaştırma True/False döndürür: 45 >= 50 → False.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Ogrenci:
    def __init__(self, ad, notu):
        self.ad = ad
        self.notu = notu

liste = [Ogrenci("Ali", 45), Ogrenci("Ece", 80), Ogrenci("Can", 50)]
sayac = 0
for o in liste:
    if o.notu >= 50:
        sayac += 1
print(sayac)'''), '`2`', ['`1`', '`3`', '`130`'],
      '80 ve 50 koşulu sağlar (50 >= 50 True).', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C('''
class Ogrenci:
    def __init__(self, ad, ortalama):
        self.ad = ad
        self.ortalama = ortalama

    def harf(self):
        if self.ortalama >= 90:
            return "AA"
        elif self.ortalama >= 80:
            return "BA"
        elif self.ortalama >= 70:
            return "BB"
        return "FF"

print(Ogrenci("Ayşe", 82).harf())'''), '`BA`', ['`AA`', '`BB`', '`FF`'],
      '82 >= 90 değil, 82 >= 80 → BA; ilk True’da return ile çıkılır.', chk=OUT),
    Q('sinif', 'Ekranda ne görünür?', C(KEDI + '''
    def bilgi(self):
        return self.ad, self.yas

ad, yas = Kedi("Boncuk", 2).bilgi()
print(yas)'''), '`2`', ['`Boncuk`', "`('Boncuk', 2)`", 'Hata verir'],
      'Metot iki değer döndürür; sırayla `ad` ve `yas` değişkenlerine açılır.', chk=OUT),

    Q('sinif', 'Ekranda ne görünür?', C('''
class Termometre:
    def __init__(self, derece):
        self.derece = derece

    def fahrenheit(self):
        return self.derece * 9 / 5 + 32

print(Termometre(100).fahrenheit())'''), '`212.0`', ['`212`', '`100`', '`180.0`'],
      '100 × 9 / 5 + 32 = 212.0 (`/` float verir).', chk=OUT),

    # ---------------- Özel metotlar ve kompozisyon ----------------
    Q('ozel', 'Ekranda ne görünür?', C('''
class Sinif:
    def __init__(self):
        self.notlar = {"Ali": 70, "Ece": 90, "Can": 50}

    def __len__(self):
        return len(self.notlar)

    def __getitem__(self, ad):
        return self.notlar[ad]

s = Sinif()
print(len(s), s["Ece"])'''), '`3 90`', ['`3 Ece`', '`2 90`', '`TypeError` hatası verir'],
      '`len(s)` → `__len__`, `s["Ece"]` → `__getitem__`; içeride sözlük kullanılıyor.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_STR + '''
print(Kedi("Pamuk", 3))'''), '`Pamuk (3 yaşında)`', ['`<__main__.Kedi object at 0x...>`', '`Kedi(Pamuk, 3)`', 'Hata verir'],
      '`print` nesneyi yazarken `__str__`’in döndürdüğü metni kullanır.', chk=OUT),
    Q('ozel', 'Sınıfta `__str__` tanımlı **değilken** `print(k)` ne yazar?', None,
      'Nesnenin türünü ve bellek adresini (`<__main__.Kedi object at 0x...>`)', ['Bütün niteliklerini', 'Boş satır', '`None`'],
      'Python nesneyi nasıl yazacağını bilmez; tür + bellek adresi gösterir.'),
    Q('ozel', 'Bu kod çalışınca ne olur?', C('''
class Kedi:
    def __init__(self, ad):
        self.ad = ad

    def __str__(self):
        print(self.ad)

k = Kedi("Pamuk")
print(k)'''), '`Pamuk` yazar, sonra `TypeError` hatası verir', ['Yalnız `Pamuk` yazar', '`None` yazar', 'Hiçbir şey yazmaz'],
      '`__str__` metni **return etmeli**. print ile yazıp None döndürünce Python TypeError verir.', chk=ERR, err='TypeError', pre='Pamuk'),
    Q('ozel', 'Ekranda ne görünür?', C('''
class Kedi:
    def __init__(self, ad, yas):
        self.ad = ad
        self.yas = yas

    def __str__(self):
        return f"{self.ad} - {self.yas}"

print(Kedi("Tekir", 5))'''), '`Tekir - 5`', ['`Tekir 5`', '`{self.ad} - {self.yas}`', 'Hata verir'],
      'f-string ile dönen metin print’te görünür.', chk=OUT),
    Q('ozel', 'Bu kod çalışınca ne olur?', C('''
class Kedi:
    def __init__(self, ad, yas):
        self.ad = ad
        self.yas = yas

    def __str__(self):
        return self.ad + " " + self.yas

print(Kedi("Pamuk", 3))'''), '`TypeError` hatası verir', ['`Pamuk 3` yazar', '`Pamuk` yazar', '`ValueError` hatası verir'],
      'Metin + sayı birleştirilemez; `str(self.yas)` gerekir → **TypeError**.', chk=ERR, err='TypeError'),
    Q('ozel', 'Ekranda ne görünür?', C('''
class Kedi:
    def __init__(self, ad):
        self.ad = ad

    def __str__(self):
        return self.ad

s = str(Kedi("Pamuk"))
print(len(s))'''), '`5`', ['`1`', '`3`', 'Hata verir'],
      '`str(nesne)` de `__str__`’i çağırır: "Pamuk" → 5 harf.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI + '''
a = Kedi("Pamuk", 3)
b = Kedi("Pamuk", 3)
print(a == b)'''), '`False`', ['`True`', 'Hata verir', '`None`'],
      '`__eq__` yokken `==` iki nesnenin **aynı nesne** olup olmadığına bakar; bunlar ayrı nesneler.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_EQ + '''
a = Kedi("Pamuk", 3)
b = Kedi("Pamuk", 5)
print(a == b)'''), '`True`', ['`False`', 'Hata verir', '`None`'],
      '`__eq__` sadece adlara bakıyor; adlar aynı → True (yaş önemsiz).', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_EQ + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5)]
print(Kedi("Pamuk", 1) in kediler)'''), '`True`', ['`False`', 'Hata verir', '`0`'],
      '`in` her elemanı `==` ile, yani `__eq__` ile karşılaştırır; "Pamuk" adlı kedi var.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5)]
print(Kedi("Pamuk", 3) in kediler)'''), '`False`', ['`True`', 'Hata verir', '`1`'],
      '`__eq__` yok: yeni oluşturulan nesne listedeki nesnelerden hiçbiriyle **aynı nesne** değil.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_EQ + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5)]
kediler.remove(Kedi("Tekir", 0))
print(len(kediler))'''), '`1`', ['`2`', '`ValueError` hatası verir', '`0`'],
      '`remove` silinecek elemanı `__eq__` ile bulur; ad "Tekir" eşleşir ve silinir.', chk=OUT),
    Q('ozel', 'Bu kod çalışınca ne olur?', C(KEDI + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5)]
kediler.remove(Kedi("Tekir", 5))'''), '`ValueError` hatası verir', ['Tekir silinir', 'Hiçbir şey olmaz', '`KeyError` hatası verir'],
      '`__eq__` yok; yeni nesne listede bulunamaz → `list.remove` **ValueError** verir.', chk=ERR, err='ValueError'),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_LT + '''
print(Kedi("Pamuk", 3) < Kedi("Tekir", 5))'''), '`True`', ['`False`', 'Hata verir', '`Pamuk`'],
      '`<` operatörü `__lt__`’i çağırır: 3 < 5 → True.', chk=OUT),
    Q('ozel', 'Bu kod çalışınca ne olur?', C(KEDI + '''
print(Kedi("Pamuk", 3) < Kedi("Tekir", 5))'''), '`TypeError` hatası verir', ['`True` yazar', '`False` yazar', '`AttributeError` hatası verir'],
      '`__lt__` yoksa Python iki nesneyi `<` ile karşılaştıramaz → **TypeError**.', chk=ERR, err='TypeError'),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_LT + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5), Kedi("Boncuk", 1)]
print(min(kediler))'''), '`Boncuk (1 yaşında)`', ['`Pamuk (3 yaşında)`', '`Tekir (5 yaşında)`', '`1`'],
      '`min()` nesneleri `__lt__` ile (yaşa göre) karşılaştırır; sonucu `__str__` ile yazılır.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_LT + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5), Kedi("Boncuk", 1)]
print(max(kediler))'''), '`Tekir (5 yaşında)`', ['`Boncuk (1 yaşında)`', '`Pamuk (3 yaşında)`', '`5`'],
      '`max()` da `__lt__` kullanır: en yaşlı Tekir.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_LT + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5), Kedi("Boncuk", 1)]
for k in sorted(kediler):
    print(k.ad, end=" ")'''), '`Boncuk Pamuk Tekir`', ['`Pamuk Tekir Boncuk`', '`Tekir Pamuk Boncuk`', 'Hata verir'],
      '`sorted()` `__lt__`’e göre küçükten büyüğe (gençten yaşlıya) sıralar.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_LT + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5), Kedi("Boncuk", 1)]
sirali = sorted(kediler)
print(kediler[0].ad, sirali[0].ad)'''), '`Pamuk Boncuk`', ['`Boncuk Boncuk`', '`Pamuk Pamuk`', '`Boncuk Pamuk`'],
      '`sorted()` **yeni** liste döndürür; asıl liste değişmez.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_LT + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5), Kedi("Boncuk", 1)]
for k in sorted(kediler, reverse=True):
    print(k.ad, end=" ")'''), '`Tekir Pamuk Boncuk`', ['`Boncuk Pamuk Tekir`', '`Pamuk Tekir Boncuk`', 'Hata verir'],
      '`reverse=True` sıralamayı ters çevirir: yaşlıdan gence.', chk=OUT),
    Q('ozel', '`min()`, `max()` ve `sorted()` iki nesneyi karşılaştırırken hangi özel metodu kullanır?', None, '`__lt__`', ['`__eq__`', '`__str__`', '`__len__`'],
      '`__lt__` = less than (<). Sıralama "hangisi küçük?" sorusuyla yapılır.'),
    Q('ozel', '`==`, `in` ve `list.remove()` iki nesneyi karşılaştırırken hangi özel metodu kullanır?', None, '`__eq__`', ['`__lt__`', '`__str__`', '`__getitem__`'],
      '`__eq__` = equal (==). "Bu ikisi aynı mı?" sorusunun cevabı.'),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI + '''
class Barinak:
    def __init__(self):
        self.kediler = []

    def ekle(self, kedi):
        self.kediler.append(kedi)

    def __len__(self):
        return len(self.kediler)

b = Barinak()
b.ekle(Kedi("Pamuk", 3))
b.ekle(Kedi("Tekir", 5))
print(len(b))'''), '`2`', ['`0`', 'Hata verir', '`1`'],
      '`len(nesne)` sınıfın `__len__` metodunu çağırır.', chk=OUT),
    Q('ozel', 'Bu kod çalışınca ne olur?', C(KEDI + '''
class Barinak:
    def __init__(self):
        self.kediler = []

b = Barinak()
b.kediler.append(Kedi("Pamuk", 3))
print(len(b))'''), '`TypeError` hatası verir', ['`1` yazar', '`0` yazar', '`AttributeError` hatası verir'],
      '`__len__` yok; Python Barinak nesnesinin uzunluğunu bilmez → **TypeError**. `len(b.kediler)` çalışırdı.', chk=ERR, err='TypeError'),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_STR + '''
class Barinak:
    def __init__(self):
        self.kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5)]

    def __getitem__(self, i):
        return self.kediler[i]

b = Barinak()
print(b[1])'''), '`Tekir (5 yaşında)`', ['`Pamuk (3 yaşında)`', '`TypeError` hatası verir', '`5`'],
      '`b[i]` yazınca `__getitem__` çağrılır; indeks 1 → Tekir.', chk=OUT),
    Q('ozel', 'Bu kod çalışınca ne olur?', C(KEDI + '''
class Barinak:
    def __init__(self):
        self.kediler = [Kedi("Pamuk", 3)]

b = Barinak()
print(b[0].ad)'''), '`TypeError` hatası verir', ['`Pamuk` yazar', '`IndexError` hatası verir', '`KeyError` hatası verir'],
      '`__getitem__` yok; nesne köşeli parantezle okunamaz → **TypeError**.', chk=ERR, err='TypeError'),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI + '''
class Barinak:
    def __init__(self):
        self.kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5)]

    def __getitem__(self, i):
        return self.kediler[i]

for k in Barinak():
    print(k.ad, end=" ")'''), '`Pamuk Tekir`', ['`TypeError` hatası verir', '`Pamuk`', '`IndexError` hatası verir'],
      '`__getitem__` olan nesne üzerinde `for` ile dolaşılabilir; liste bitince döngü kendisi durur.', chk=OUT),
    Q('ozel', '`len(nesne)` yazılınca sınıfın hangi metodu çalışır?', None, '`__len__`', ['`__getitem__`', '`__str__`', '`__init__`'],
      '`len()` → `__len__`, `nesne[i]` → `__getitem__`, `print()` → `__str__`.'),
    Q('ozel', '`nesne[0]` yazılınca sınıfın hangi metodu çalışır?', None, '`__getitem__`', ['`__len__`', '`__init__`', '`__eq__`'],
      'Köşeli parantezle okuma `__getitem__(self, i)` ile yapılır.'),
    Q('ozel', 'Bir `Barinak` nesnesinin `Kedi` nesnelerini kendi içindeki bir listede tutmasına ne denir?', None, 'Kompozisyon (composition)', ['Kalıtım (inheritance)', 'Kurucu (constructor)', 'Dilimleme (slice)'],
      'Bir nesnenin başka nesneleri **içermesi** kompozisyondur ("sahiptir" ilişkisi).'),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_EQ + '''
class Barinak:
    def __init__(self):
        self.kediler = []

    def ekle(self, kedi):
        if kedi in self.kediler:
            print(kedi.ad, "zaten var!")
            return
        self.kediler.append(kedi)

b = Barinak()
b.ekle(Kedi("Pamuk", 3))
b.ekle(Kedi("Tekir", 5))
b.ekle(Kedi("Pamuk", 3))
print(len(b.kediler))'''), '`Pamuk zaten var! / 2`', ['`3`', '`2`', '`Pamuk zaten var! / 3`'],
      '`in`, `__eq__` ile adlara bakar; ikinci Pamuk eklenmez ve uyarı yazılır.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI + '''
class Barinak:
    def __init__(self):
        self.kediler = []

    def ekle(self, kedi):
        if kedi in self.kediler:
            print(kedi.ad, "zaten var!")
            return
        self.kediler.append(kedi)

b = Barinak()
b.ekle(Kedi("Pamuk", 3))
b.ekle(Kedi("Pamuk", 3))
print(len(b.kediler))'''), '`2`', ['`Pamuk zaten var! / 1`', '`1`', '`Pamuk zaten var! / 2`'],
      '`__eq__` yok: iki ayrı nesne "aynı" sayılmaz, uyarı çıkmaz, ikisi de eklenir.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI + '''
class Barinak:
    def __init__(self):
        self.kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5), Kedi("Boncuk", 1)]

    def ortalama_yas(self):
        toplam = 0
        for kedi in self.kediler:
            toplam += kedi.yas
        return toplam / len(self.kediler)

print(Barinak().ortalama_yas())'''), '`3.0`', ['`3`', '`9`', 'Hata verir'],
      '9 / 3 = 3.0; `/` her zaman float döndürür.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI + '''
class Barinak:
    def __init__(self):
        self.kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5)]

    def sahiplendir(self, ad):
        for kedi in self.kediler:
            if kedi.ad == ad:
                self.kediler.remove(kedi)
                print(ad, "gitti")
                return
        print(ad, "yok")

b = Barinak()
b.sahiplendir("Tekir")
b.sahiplendir("Zeytin")
print(len(b.kediler))'''), '`Tekir gitti / Zeytin yok / 1`', ['`Tekir gitti / Zeytin gitti / 0`', '`Tekir gitti / 1`', '`Tekir yok / Zeytin yok / 2`'],
      'Tekir bulunur, silinir, `return` ile çıkılır; Zeytin bulunamaz, döngü bitince "yok" yazılır.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_STR + '''
k = Kedi("Pamuk", 3)
print(f"Kedi: {k}")'''), '`Kedi: Pamuk (3 yaşında)`', ['`Kedi: {k}`', '`Kedi: <__main__.Kedi object>`', '`Kedi: Pamuk`'],
      'f-string içine konan nesne de `__str__` ile metne çevrilir.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_EQ + '''
a = Kedi("Pamuk", 3)
b = Kedi("Pamuk", 7)
print(a != b)'''), '`False`', ['`True`', 'Hata verir', '`None`'],
      '`__eq__` adlar aynı diye True verir; `!=` bunun tersini döndürür → False.', chk=OUT),
    Q('ozel', 'Ekranda ne görünür?', C(KEDI_LT + '''
kediler = [Kedi("Pamuk", 3), Kedi("Tekir", 5), Kedi("Boncuk", 1)]
print(max(kediler).ad)'''), '`Tekir`', ['`Boncuk`', '`Pamuk`', '`5`'],
      '`max()` nesneyi döndürür; `.ad` ile adı okunur.', chk=OUT),

    # ---------------- Hata yakalama ----------------
    Q('hata', 'Ekranda ne görünür?', C('''
try:
    x = int("12a")
    print("Tamam")
except ValueError:
    print("Sayı değil")'''), '`Sayı değil`', ['`Tamam`', '`Tamam / Sayı değil`', '`ValueError` hatası verir'],
      'Hata `int("12a")` satırında olur; try’ın kalanı atlanır, except çalışır.', chk=OUT),
    Q('hata', 'Ekranda ne görünür?', C('''
try:
    x = 10 / 2
except ZeroDivisionError:
    print("Sıfır")
else:
    print("Sonuç", x)
finally:
    print("Bitti")'''), '`Sonuç 5.0 / Bitti`', ['`Sonuç 5 / Bitti`', '`Sonuç 5.0`', '`Sıfır / Bitti`'],
      'Hata yok → `else` çalışır; `finally` her durumda çalışır. 10 / 2 = 5.0.', chk=OUT),
    Q('hata', 'Ekranda ne görünür?', C('''
try:
    x = 10 / 0
except ZeroDivisionError:
    print("Sıfır")
else:
    print("Sonuç", x)
finally:
    print("Bitti")'''), '`Sıfır / Bitti`', ['`Sıfır`', '`Sonuç 0 / Bitti`', '`Sıfır / Sonuç / Bitti`'],
      'Hata var → except çalışır, `else` atlanır; `finally` yine çalışır.', chk=OUT),
    Q('hata', '`print(10 / 0)` hangi hatayı verir?', None, '`ZeroDivisionError`', ['`ValueError`', '`TypeError`', '`NameError`'],
      'Sıfıra bölme → ZeroDivisionError.', run='print(10 / 0)', chk=ERR, err='ZeroDivisionError'),
    Q('hata', '`print("5" + 3)` hangi hatayı verir?', None, '`TypeError`', ['`ValueError`', '`NameError`', '`SyntaxError`'],
      'Metin ile sayı `+` ile toplanamaz: **tip** uyuşmazlığı → TypeError.', run='print("5" + 3)', chk=ERR, err='TypeError'),
    Q('hata', '`liste = [1, 2, 3]; print(liste[5])` hangi hatayı verir?', None, '`IndexError`', ['`KeyError`', '`ValueError`', '`TypeError`'],
      'Listede olmayan indeks → IndexError (sözlükte olmayan anahtar → KeyError).', run='liste = [1, 2, 3]; print(liste[5])', chk=ERR, err='IndexError'),
    Q('hata', 'Hiç tanımlanmamış bir değişken yazdırılırsa (`print(sonuc)`) hangi hata oluşur?', None, '`NameError`', ['`ValueError`', '`KeyError`', '`AttributeError`'],
      'Python o adı tanımıyor → NameError.', run='print(sonuc)', chk=ERR, err='NameError'),
    Q('hata', 'Ekranda ne görünür?', C('''
try:
    int("x")
except Exception:
    print("Genel")
except ValueError:
    print("Değer")'''), '`Genel`', ['`Değer`', '`Genel / Değer`', '`ValueError` hatası verir'],
      'except blokları sırayla denenir; `Exception` bütün hataları yakaladığı için ilk o çalışır.', chk=OUT),
    Q('hata', 'Ekranda ne görünür?', C('''
def bol(a, b):
    if b == 0:
        raise ValueError("Bölen 0 olamaz")
    return a / b

try:
    print(bol(4, 0))
except ValueError as e:
    print(e)'''), '`Bölen 0 olamaz`', ['`ValueError`', '`0`', '`inf`'],
      '`raise` ile fırlatılan hata yakalanır; `print(e)` hata mesajını yazar.', chk=OUT),
    Q('hata', 'Ekranda ne görünür?', C('''
def kontrol(n):
    if n < 0:
        raise ValueError("Negatif")
    print("Geçerli")

try:
    kontrol(-1)
    print("Devam")
except ValueError:
    print("Yakalandı")'''), '`Yakalandı`', ['`Geçerli / Devam`', '`Devam / Yakalandı`', '`Geçerli / Yakalandı`'],
      '`raise` fonksiyonu orada keser; try’daki "Devam" da atlanır, except çalışır.', chk=OUT),
    Q('hata', '`raise Exception("Lütfen int değer giriniz")` satırı **try dışında** çalışırsa ne olur?', None,
      'Program hata mesajıyla durur', ['Mesaj yazılır, program devam eder', 'Satır atlanır', 'Fonksiyon `None` döndürür'],
      'Yakalanmayan hata programı durdurur ve mesajı gösterir.'),
    Q('hata', 'Ekranda ne görünür?', C('''
def tek_mi(sayi):
    if not isinstance(sayi, int):
        raise Exception("int olmalı")
    return sayi % 2 == 1

try:
    print(tek_mi(3.5))
except Exception as e:
    print("Hata:", e)'''), '`Hata: int olmalı`', ['`False`', '`True`', '`Hata: Exception`'],
      '3.5 int değil → raise; except mesajı yazar.', chk=OUT),
    Q('hata', 'Kullanıcı sırayla `abc` ve `12` yazarsa ekranda ne görünür?', C('''
while True:
    try:
        n = int(input("Sayı: "))
        break
    except ValueError:
        print("Tekrar")
print(n * 2)'''), '`Tekrar / 24`', ['`24`', '`Tekrar / Tekrar / 24`', '`abcabc`'],
      '"abc" ValueError → "Tekrar", döngü sürer; "12" geçerli → break; 12 × 2 = 24.', chk=OUT, inp=['abc', '12']),
    Q('hata', 'Ekranda ne görünür?', C('''
def f():
    try:
        return "A"
    finally:
        print("B")

print(f())'''), '`B / A`', ['`A / B`', '`A`', '`B`'],
      '`finally` return’den önce bile çalışır: önce B yazılır, sonra dönen A yazdırılır.', chk=OUT),
    Q('hata', 'Bu kod çalışınca ne olur?', C('''
try:
    int("x")
except ZeroDivisionError:
    print("Sıfır")'''), '`ValueError` hatası verir (yakalanmaz)', ['`Sıfır` yazar', 'Hiçbir şey olmaz', '`ZeroDivisionError` hatası verir'],
      'except sadece ZeroDivisionError’ı yakalar; oluşan hata ValueError → program durur.', chk=ERR, err='ValueError'),
    Q('hata', 'Ekranda ne görünür?', C('''
try:
    int("x")
except ValueError:
    print("Hata")
else:
    print("Başarılı")'''), '`Hata`', ['`Başarılı`', '`Hata / Başarılı`', 'Hiçbir şey'],
      'Hata olduğu için `else` çalışmaz.', chk=OUT),
    Q('hata', 'Ekranda ne görünür?', C('''
try:
    print(5 / 0)
except (ValueError, ZeroDivisionError):
    print("Geçersiz")'''), '`Geçersiz`', ['`0`', '`inf`', '`ZeroDivisionError` hatası verir'],
      'Parantezle birden çok hata türü aynı except’te yakalanabilir.', chk=OUT),
    Q('hata', 'Ekranda ne görünür?', C('''
menu = {"çay": 15, "kahve": 45}
try:
    print(menu["kek"])
except KeyError:
    print("Menüde yok")'''), '`Menüde yok`', ['`None`', '`0`', '`KeyError` hatası verir'],
      'Olmayan anahtar KeyError verir; except yakalayıp mesajı yazar.', chk=OUT),
    Q('hata', 'Ekranda ne görünür?', C('''
try:
    print("1")
    x = int("a")
    print("2")
except ValueError:
    print("3")'''), '`1 / 3`', ['`1 / 2 / 3`', '`3`', '`1 / 2`'],
      'Hatadan önceki satır çalışır (1); hatadan sonraki try satırları atlanır.', chk=OUT),
    Q('hata', 'Ekranda ne görünür?', C('''
liste = [1, 2]
try:
    print(liste[2])
except IndexError:
    print("Yok")
finally:
    print("Son")'''), '`Yok / Son`', ['`2 / Son`', '`Yok`', '`Son`'],
      'İndeks 2 yok (0 ve 1 var) → IndexError yakalanır; finally her durumda çalışır.', chk=OUT),
    Q('hata', '`float("3,5")` ne yapar?', None, '`ValueError` hatası verir', ['`3.5` döndürür', '`3,5` döndürür', '`TypeError` hatası verir'],
      'Python ondalık ayırıcı olarak **nokta** bekler; virgüllü metin → ValueError.', run='float("3,5")', chk=ERR, err='ValueError'),

    # ---------------- @property ve kalıtım ----------------
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Urun:
    def __init__(self, fiyat):
        self._fiyat = fiyat

    @property
    def fiyat(self):
        return self._fiyat

u = Urun(50)
print(u.fiyat)'''), '`50`', ['Hata verir', '`<bound method ...>`', '`None`'],
      '`@property` sayesinde metot parantezsiz, nitelik gibi okunur.', chk=OUT),
    Q('kalitim', 'Bu kod çalışınca ne olur?', C('''
class Urun:
    def __init__(self, fiyat):
        self._fiyat = fiyat

    @property
    def fiyat(self):
        return self._fiyat

u = Urun(50)
print(u.fiyat())'''), '`TypeError` hatası verir', ['`50` yazar', '`AttributeError` hatası verir', '`None` yazar'],
      '`u.fiyat` zaten 50 (int); `50()` çağrılamaz → **TypeError**. Property parantezsiz okunur.', chk=ERR, err='TypeError'),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Urun:
    def __init__(self, fiyat):
        self._fiyat = fiyat

    @property
    def fiyat(self):
        return self._fiyat

    @fiyat.setter
    def fiyat(self, deger):
        if deger < 0:
            raise ValueError("Negatif fiyat")
        self._fiyat = deger

u = Urun(50)
u.fiyat = 80
print(u.fiyat)'''), '`80`', ['`50`', '`ValueError` hatası verir', '`130`'],
      '`u.fiyat = 80` setter’ı çalıştırır; 80 geçerli → atanır.', chk=OUT),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Urun:
    def __init__(self, fiyat):
        self._fiyat = fiyat

    @property
    def fiyat(self):
        return self._fiyat

    @fiyat.setter
    def fiyat(self, deger):
        if deger < 0:
            raise ValueError("Negatif fiyat")
        self._fiyat = deger

u = Urun(50)
try:
    u.fiyat = -5
except ValueError as e:
    print(e)
print(u.fiyat)'''), '`Negatif fiyat / 50`', ['`Negatif fiyat / -5`', '`-5`', '`Negatif fiyat / 0`'],
      'Setter hata fırlatınca atama yapılmaz; fiyat eski değerinde (50) kalır.', chk=OUT),
    Q('kalitim', 'Bu kod çalışınca ne olur?', C('''
class Urun:
    def __init__(self, fiyat):
        self._fiyat = fiyat

    @property
    def fiyat(self):
        return self._fiyat

u = Urun(50)
u.fiyat = 80'''), '`AttributeError` hatası verir', ['Fiyat 80 olur', 'Fiyat 50 kalır, hata çıkmaz', '`ValueError` hatası verir'],
      'Setter tanımlanmamış property **salt okunur**dur; atama → AttributeError.', chk=ERR, err='AttributeError'),
    Q('kalitim', '`fiyat` property’si için ayarlayıcı (setter) yazarken hangi dekoratör kullanılır?', None, '`@fiyat.setter`', ['`@setter`', '`@property.setter`', '`@fiyat.property`'],
      'Önce `@property def fiyat`, sonra aynı adla `@fiyat.setter def fiyat(self, deger)`.'),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Dikdortgen:
    def __init__(self, en, boy):
        self.en = en
        self.boy = boy

    @property
    def alan(self):
        return self.en * self.boy

d = Dikdortgen(3, 4)
d.en = 5
print(d.alan)'''), '`20`', ['`12`', '`<bound method ...>`', 'Hata verir'],
      'Property her okunduğunda yeniden hesaplanır: 5 × 4 = 20.', chk=OUT),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Hayvan:
    def __init__(self, ad):
        self.ad = ad

    def tanit(self):
        return "Ben " + self.ad

class Kedi(Hayvan):
    pass

print(Kedi("Pamuk").tanit())'''), '`Ben Pamuk`', ['Hata verir', '`Ben`', '`None`'],
      'Alt sınıf üst sınıfın `__init__` ve metotlarını kalıtımla alır.', chk=OUT),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Hayvan:
    def ses(self):
        return "..."

class Kedi(Hayvan):
    def ses(self):
        return "Miyav"

print(Kedi().ses(), Hayvan().ses())'''), '`Miyav ...`', ['`... ...`', '`Miyav Miyav`', '`... Miyav`'],
      'Alt sınıf metodu yeniden yazarsa (override) kendi sürümü çalışır; üst sınıf etkilenmez.', chk=OUT),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Kisi:
    def __init__(self, ad):
        self.ad = ad

class Ogrenci(Kisi):
    def __init__(self, ad, no):
        super().__init__(ad)
        self.no = no

o = Ogrenci("Ali", 101)
print(o.ad, o.no)'''), '`Ali 101`', ['`101 Ali`', '`AttributeError` hatası verir', '`None 101`'],
      '`super().__init__(ad)` üst sınıfın kurucusunu çalıştırır, `ad` niteliği kurulur.', chk=OUT),
    Q('kalitim', 'Bu kod çalışınca ne olur?', C('''
class Kisi:
    def __init__(self, ad):
        self.ad = ad

class Ogrenci(Kisi):
    def __init__(self, ad, no):
        self.no = no

o = Ogrenci("Ali", 101)
print(o.ad)'''), '`AttributeError` hatası verir', ['`Ali` yazar', '`None` yazar', '`TypeError` hatası verir'],
      'Alt sınıf kendi `__init__`’ini yazınca üst sınıfınki **kendiliğinden çalışmaz**; `super().__init__(ad)` unutulmuş.', chk=ERR, err='AttributeError'),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Hayvan:
    pass

class Kedi(Hayvan):
    pass

k = Kedi()
print(isinstance(k, Kedi), isinstance(k, Hayvan))'''), '`True True`', ['`True False`', '`False True`', '`False False`'],
      'Alt sınıftan nesne, üst sınıfın da bir örneği sayılır.', chk=OUT),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class A:
    def __init__(self):
        print("A")

class B(A):
    def __init__(self):
        print("B")
        super().__init__()

B()'''), '`B / A`', ['`A / B`', '`B`', '`A`'],
      'Satırlar yazıldığı sırayla çalışır: önce "B", sonra `super()` ile A’nın kurucusu.', chk=OUT),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Dikdortgen:
    def __init__(self, en, boy):
        self.en = en
        self.boy = boy

    def alan(self):
        return self.en * self.boy

class Kare(Dikdortgen):
    def __init__(self, kenar):
        super().__init__(kenar, kenar)

print(Kare(3).alan())'''), '`9`', ['`6`', '`3`', '`TypeError` hatası verir'],
      'Kare, üst sınıfın kurucusunu en = boy = 3 ile çağırır; `alan()` kalıtımla gelir: 3 × 3.', chk=OUT),
    Q('kalitim', 'Kalıtımda alt sınıf (subclass) üst sınıftan neyi alır?', None, 'Nitelik ve metotlarını', ['Sadece adını', 'Hiçbir şeyi', 'Sadece `__str__` metodunu'],
      'Alt sınıf üst sınıfın bütün metotlarını kullanabilir, isterse yeniden yazar.'),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Kisi:
    def __init__(self, ad):
        self.ad = ad

    def __str__(self):
        return "Kişi: " + self.ad

class Ogrenci(Kisi):
    def __str__(self):
        return "Öğrenci: " + self.ad

print(Ogrenci("Ece"))'''), '`Öğrenci: Ece`', ['`Kişi: Ece`', '`Kişi: Ece / Öğrenci: Ece`', 'Hata verir'],
      'Nesne Ogrenci olduğu için alt sınıfın `__str__`’i kullanılır.', chk=OUT),
    Q('kalitim', 'Ekranda ne görünür?', C('''
class Kisi:
    def __init__(self, ad):
        self.ad = ad

    def tanit(self):
        return "Ben " + self.ad

class Ogrenci(Kisi):
    def tanit(self):
        return super().tanit() + ", öğrenciyim"

print(Ogrenci("Ali").tanit())'''), '`Ben Ali, öğrenciyim`', ['`Ben Ali`', '`, öğrenciyim`', 'Hata verir'],
      '`super().tanit()` üst sınıfın metodunu çalıştırır, alt sınıf sonuna ekleme yapar.', chk=OUT),
]
