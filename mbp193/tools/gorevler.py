"""MBP193 uygulama görevleri. Her çözüm gerçek .NET'te çalıştırılır ve kendi testlerinden geçmek zorundadır.
G(kimlik, puan, konu, ad, metin, çözüm, testler, ipuçları, slayt); D(girdi, var, yok, sira, rastgele): beklenen değerler."""
G_ = []
def D(girdi, v=(), y=(), s=(), r=()):
    d = {'g': [str(x) for x in girdi]}
    if v: d['v'] = [str(x) for x in v]
    if y: d['y'] = [str(x) for x in y]
    if s: d['s'] = [str(x) for x in s]
    if r: d['r'] = list(r)
    return d
def G(id, puan, konu, ad, metin, cozum, testler, ipucu, slayt=None):
    o = dict(id=id, puan=puan, konu=konu.split(), ad=ad, metin=metin.strip().split('\n'), cozum=cozum.strip('\n'), testler=testler, ipucu=ipucu)
    if slayt: o['slayt'] = slayt
    G_.append(o)

# ================================================================ slayttaki uygulamalar
G('dort', 20, 'degisken cikti', 'Dört sayıyı alt alta yaz', '4, 5, 6 ve 7,5 sayılarını **dört ayrı değişkene** ata ve ekrana alt alta yazdır.', '''
int a = 4;
int b = 5;
int c = 6;
double d = 7.5;

Console.WriteLine(a);
Console.WriteLine(b);
Console.WriteLine(c);
Console.WriteLine(d);
''', [D([], s=['4', '5', '6', '7,5'])], ['7,5 tam sayı değil: türü `double` olmalı ve kodda `7.5` yazılmalı.', 'Alt alta yazmak için `Console.WriteLine`.'], 'Sunum 12 · slayt 22')
G('adsoyad', 20, 'degisken cikti', 'Ad, soyad ve yaş', 'Ad, soyad ve yaşı klavyeden **ayrı ayrı değişkenlere** al. Ad ile soyadı yan yana, yaşı bir alt satıra yazdır.', '''
Console.Write("Ad: ");
string ad = Console.ReadLine();
Console.Write("Soyad: ");
string soyad = Console.ReadLine();
Console.Write("Yaş: ");
int yas = Convert.ToInt32(Console.ReadLine());

Console.WriteLine(ad + " " + soyad);
Console.WriteLine(yas);
''', [D(['Elif', 'Kaya', '21'], v=['Elif Kaya', '21']), D(['Can', 'Demir', '34'], v=['Can Demir', '34'])], ['Ad ve soyad `string`, yaş `int`.', 'Araya boşluk koymak için `ad + " " + soyad`.'], 'Sunum 12 · slayt 23')
G('dortislem', 20, 'islem donusum', 'Toplam, fark, çarpım, bölüm', 'Klavyeden iki sayı al. **Toplamını, farkını, çarpımını ve bölümünü** (birinci ile ikinci arasında) hesaplayıp yazdır. Bölüm ondalıklı çıkabilmeli.', '''
Console.Write("1. sayı: ");
double a = Convert.ToDouble(Console.ReadLine());
Console.Write("2. sayı: ");
double b = Convert.ToDouble(Console.ReadLine());

Console.WriteLine("Toplam: " + (a + b));
Console.WriteLine("Fark: " + (a - b));
Console.WriteLine("Çarpım: " + (a * b));
Console.WriteLine("Bölüm: " + (a / b));
''', [D([15, 4], v=['19', '11', '60', '3,75']), D([50, 8], v=['58', '42', '400', '6,25'])], ['İki `int` bölünürse ondalık atılır; değişkenleri `double` yap.', 'Metinle yazarken işlemi paranteze al: `"Toplam: " + (a + b)`.'], 'Sunum 12 · slayt 31')
G('yuzde20', 20, 'islem donusum', 'Sayının %20’si', 'Klavyeden girilen sayının **%20’sini** hesaplayıp yazdır.', '''
Console.Write("Sayı: ");
double sayi = Convert.ToDouble(Console.ReadLine());
double sonuc = sayi * 20 / 100;
Console.WriteLine("%20'si: " + sonuc);
''', [D([350], v=['70']), D([48], v=['9,6'])], ['%20 demek 20 / 100 demektir.', '`20 / 100` tek başına yazılırsa int bölmesi 0 verir; önce sayıyla çarp.'], 'Sunum 12 · slayt 31')
G('kar', 20, 'islem donusum', 'Kârlı satış fiyatı', 'Önce **alış fiyatını**, sonra **kâr yüzdesini** al. Satış fiyatını hesaplayıp yazdır.\nÖrnek: 200 TL, %30 kâr → 260 TL.', '''
Console.Write("Alış fiyatı: ");
double alis = Convert.ToDouble(Console.ReadLine());
Console.Write("Kâr yüzdesi: ");
double yuzde = Convert.ToDouble(Console.ReadLine());

double satis = alis + alis * yuzde / 100;
Console.WriteLine("Satış fiyatı: " + satis);
''', [D([200, 30], v=['260']), D([750, 18], v=['885']), D([125, 30], v=['162,5'])], ['Kâr = alış × yüzde / 100.', 'Satış = alış + kâr.'], 'Sunum 12 · slayt 31')
G('dikdortgen', 20, 'islem', 'Dikdörtgenin alanı ve çevresi', 'Kısa ve uzun kenarı klavyeden al, dikdörtgenin **alanını ve çevresini** yazdır. (Slaytta kenarlar 5 ve 10 olarak verilmiş.)', '''
Console.Write("Kısa kenar: ");
int kisa = Convert.ToInt32(Console.ReadLine());
Console.Write("Uzun kenar: ");
int uzun = Convert.ToInt32(Console.ReadLine());

int alan = kisa * uzun;
int cevre = 2 * (kisa + uzun);
Console.WriteLine("Alan: " + alan);
Console.WriteLine("Çevre: " + cevre);
''', [D([5, 10], v=['50', '30']), D([7, 12], v=['84', '38'])], ['Alan = kısa × uzun.', 'Çevre = 2 × (kısa + uzun); parantezi unutma.'], 'Sunum 12 · slayt 31')
G('daire', 20, 'islem', 'Dairenin alanı', 'Yarıçapı klavyeden al ve dairenin **alanını** yazdır. π için 3.14 kullan.', '''
Console.Write("Yarıçap: ");
double r = Convert.ToDouble(Console.ReadLine());
double alan = 3.14 * r * r;
Console.WriteLine("Alan: " + alan);
''', [D([5], v=['78,5']), D([10], v=['314'])], ['Alan = π × r × r.', 'π ondalıklı olduğu için sonuç `double` tutulmalı.'], 'Sunum 12 · slayt 31')
G('elli', 20, 'kosul', '50’den büyük mü?', 'Kullanıcıdan bir sayı al. 50’den büyükse **“50’den büyük bir değer girişi yaptınız”**, 50’ye eşitse **“Tam olarak 50 girdiniz”**, değilse **“50’den küçük bir sayı girdiniz”** yazdır. Koşulları `if`, `else if` ve `else` ile yaz.', '''
Console.Write("Bir sayı giriniz: ");
int sayi = Convert.ToInt32(Console.ReadLine());
if (sayi > 50)
{
    Console.WriteLine("50'den büyük bir değer girişi yaptınız");
}
else if (sayi == 50)
{
    Console.WriteLine("Tam olarak 50 girdiniz");
}
else
{
    Console.WriteLine("50'den küçük bir sayı girdiniz");
}
''', [D([72], v=['den büyük bir'], y=['den küçük bir', 'olarak 50']), D([50], v=['olarak 50'], y=['den küçük bir', 'den büyük bir']), D([13], v=['den küçük bir'], y=['den büyük bir', 'olarak 50'])], ['Önce `if (sayi > 50)`, sonra `else if (sayi == 50)`, en son `else`.', 'Eşitlik iki eşittirle sorulur: `==`. Tek `=` değer atar.', 'Metnin içindeki kesme işareti sorun çıkarmaz, çift tırnak kullanman yeter.'], 'Sunum 12 · slayt 43')
G('parola', 20, 'kosul', 'Parola doğru mu?', 'Programın içinde bir parola belirle: **ekonomi123**. Kullanıcıdan parola iste; doğruysa **“Şifre Girişi Başarılı”**, değilse **“Hatalı Giriş Yaptınız”** yazdır.', '''
string parola = "ekonomi123";
Console.Write("Parola: ");
string giris = Console.ReadLine();
if (giris == parola)
{
    Console.WriteLine("Şifre Girişi Başarılı");
}
else
{
    Console.WriteLine("Hatalı Giriş Yaptınız");
}
''', [D(['ekonomi123'], v=['Başarılı'], y=['Hatalı']), D(['Ekonomi'], v=['Hatalı'], y=['Başarılı'])], ['Parola metindir, sayıya çevirmene gerek yok.', 'Metinler de `==` ile karşılaştırılır.'], 'Sunum 12 · slayt 44')
G('tekcift', 20, 'kosul islem', 'Tek mi, çift mi?', 'Klavyeden girilen sayının **Tek** mi **Çift** mi olduğunu yazdır.', '''
Console.Write("Sayı: ");
int sayi = Convert.ToInt32(Console.ReadLine());
if (sayi % 2 == 0)
{
    Console.WriteLine("Çift");
}
else
{
    Console.WriteLine("Tek");
}
''', [dict(D([n], v=[dogru], y=[yanlis]), girisSonrasi=True) for n, dogru, yanlis in [(18, 'Çift', 'Tek'), (7, 'Tek', 'Çift'), (0, 'Çift', 'Tek')]], ['2’ye bölümünden kalan 0 ise çifttir: `sayi % 2 == 0`.'], 'Sunum 12 · slayt 45')
G('aralik', 20, 'kosul', '0–100 arasında mı?', 'Kullanıcıdan alınan değer 0 ile 100 arasındaysa (**0 ve 100 dahil**) **“Doğru”**, değilse **“Yanlış”** yazdır.', '''
Console.Write("Değer: ");
int x = Convert.ToInt32(Console.ReadLine());
if (x >= 0 && x <= 100)
{
    Console.WriteLine("Doğru");
}
else
{
    Console.WriteLine("Yanlış");
}
''', [D([55], v=['Doğru'], y=['Yanlış']), D([100], v=['Doğru'], y=['Yanlış']), D([0], v=['Doğru'], y=['Yanlış']), D([101], v=['Yanlış'], y=['Doğru']), D([-3], v=['Yanlış'], y=['Doğru'])], ['İki koşul birden sağlanmalı: `&&`.', '"Dahil" dediği için `>=` ve `<=`.'], 'Sunum 12 · slayt 46')
G('kullanici', 20, 'kosul', 'Kullanıcı adı ve şifre', 'Önce kullanıcı adını, sonra şifreyi al. Kullanıcı adı **ekonomi** ve şifre **1234** ise **“Doğru Giriş”**, değilse **“Kullanıcı adı veya şifre hatalı”** yazdır.', '''
Console.Write("Kullanıcı adı: ");
string ad = Console.ReadLine();
Console.Write("Şifre: ");
string sifre = Console.ReadLine();
if (ad == "ekonomi" && sifre == "1234")
{
    Console.WriteLine("Doğru Giriş");
}
else
{
    Console.WriteLine("Kullanıcı adı veya şifre hatalı");
}
''', [D(['ekonomi', '1234'], v=['Doğru Giriş'], y=['hatalı']), D(['ekonomi', '4321'], v=['hatalı'], y=['Doğru Giriş']), D(['admin', '1234'], v=['hatalı'], y=['Doğru Giriş'])], ['İkisi de doğru olmalı: `&&`.', 'Şifreyi `string` tut; `"1234"` ile karşılaştır.'], 'Sunum 12 · slayt 47')
G('isaret', 20, 'kosul', 'Pozitif, negatif, sıfır', 'Klavyeden girilen sayının **Pozitif**, **Negatif** ya da **Sıfır** olduğunu yazdır.', '''
Console.Write("Sayı: ");
int sayi = Convert.ToInt32(Console.ReadLine());
if (sayi > 0)
{
    Console.WriteLine("Pozitif");
}
else if (sayi < 0)
{
    Console.WriteLine("Negatif");
}
else
{
    Console.WriteLine("Sıfır");
}
''', [D([12], v=['Pozitif'], y=['Negatif', 'Sıfır']), D([-5], v=['Negatif'], y=['Pozitif', 'Sıfır']), D([0], v=['Sıfır'], y=['Pozitif', 'Negatif'])], ['Üç durum var: `if – else if – else`.', 'İki durumu denetleyince geriye yalnız sıfır kalır.'], 'Sunum 12 · slayt 49')
G('harf', 40, 'kosul islem', 'Vize–final ortalaması ve harf notu', 'Önce vize, sonra final notunu al. Ortalama = vizenin **%40’ı** + finalin **%60’ı**. Ortalamayı ve harf notunu yazdır:\n60’ın altı → **Kaldınız**\n60 ve üstü → **DD**\n70 ve üstü → **CC**\n75 ve üstü → **BB**\n80 ve üstü → **AA**', '''
Console.Write("Vize: ");
double vize = Convert.ToDouble(Console.ReadLine());
Console.Write("Final: ");
double final = Convert.ToDouble(Console.ReadLine());

double ort = (2 * vize + 3 * final) / 5.0;
Console.WriteLine("Ortalama: " + ort);

if (ort >= 80)
{
    Console.WriteLine("AA");
}
else if (ort >= 75)
{
    Console.WriteLine("BB");
}
else if (ort >= 70)
{
    Console.WriteLine("CC");
}
else if (ort >= 60)
{
    Console.WriteLine("DD");
}
else
{
    Console.WriteLine("Kaldınız");
}
''', [D([50, 90], v=['74', 'CC'], y=['AA', 'BB', 'DD', 'Kaldınız']), D([90, 85], v=['87', 'AA'], y=['BB', 'CC', 'DD']), D([40, 45], v=['43', 'Kaldınız'], y=['DD', 'AA']), D([6, 96], v=['60', 'DD'], y=['Kaldınız', 'CC']), D([60, 60], v=['60', 'DD'], y=['Kaldınız', 'CC']), D([70, 80], v=['76', 'BB'], y=['AA', 'CC'])],
 ['Ortalama ondalıklı çıkabilir: `double`.', 'En büyük sınırdan başla: `>= 80`, sonra `>= 75` … Böylece üst sınırı yazman gerekmez.', 'Zinciri `else if` ile kur; ayrı ayrı `if` yazarsan birden çok harf çıkar.'], 'Sunum 12 · slayt 50 (slaytta BB aralığı CC ile aynı yazıldığı için burada 75–80 alındı; sınavda hocanın verdiği aralığı kullan)')
G('hesapmak', 40, 'switch islem', 'switch ile hesap makinesi', 'İki sayı ve işlem numarası al: **1** toplama, **2** çıkarma, **3** çarpma, **4** bölme. Sonucu **switch** ile bulup yazdır. Başka bir numara girilirse **“Hatalı Giriş”** yazdır.', '''
Console.Write("1. sayı: ");
double s1 = Convert.ToDouble(Console.ReadLine());
Console.Write("2. sayı: ");
double s2 = Convert.ToDouble(Console.ReadLine());
Console.WriteLine("1.Toplama 2.Çıkarma 3.Çarpma 4.Bölme");
Console.Write("İşlem seçiniz: ");
int islem = Convert.ToInt32(Console.ReadLine());

switch (islem)
{
    case 1:
        Console.WriteLine("Sonuç: " + (s1 + s2));
        break;
    case 2:
        Console.WriteLine("Sonuç: " + (s1 - s2));
        break;
    case 3:
        Console.WriteLine("Sonuç: " + (s1 * s2));
        break;
    case 4:
        Console.WriteLine("Sonuç: " + (s1 / s2));
        break;
    default:
        Console.WriteLine("Hatalı Giriş");
        break;
}
''', [D([48, 15, 1], v=['63']), D([48, 15, 2], v=['33']), D([48, 15, 3], v=['720']), D([45, 6, 4], v=['7,5']), D([48, 15, 9], v=['Hatalı'])], ['Önce iki sayıyı, sonra işlemi oku.', '`switch (islem)` içinde her case’i `break;` ile bitir.', 'Tanımsız seçim için `default`.'], 'Sunum 13 · slayt 4–5')
G('sifiron', 20, 'for', '0’dan 10’a kadar', '0’dan 10’a kadar olan sayıları (**10 dahil**) `for` döngüsüyle yazdır.', '''
for (int i = 0; i <= 10; i++)
{
    Console.WriteLine(i);
}
''', [D([], s=['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], y=['11'])], ['10 dahil olduğu için koşul `i <= 10`.'], 'Sunum 13 · slayt 10')
G('ontoplam', 20, 'for', '0–10 arası toplam', '0’dan 10’a kadar olan sayıların **toplamını** döngüyle bulup yazdır.', '''
int toplam = 0;
for (int i = 0; i <= 10; i++)
{
    toplam = toplam + i;
}
Console.WriteLine("Toplam: " + toplam);
''', [D([], v=['55'])], ['Toplamı döngüden önce 0 yap.', 'Sonucu döngü bittikten sonra bir kez yazdır.'], 'Sunum 13 · slayt 11–12')
G('besaralik', 20, 'while for', 'while ile yavaş sayaç', '0’dan 10’a kadar olan sayıları `while` döngüsüyle, **her birinin arasında 5 saniye bekleyerek** yazdır. (Bu sitede bekleme atlanır, Visual Studio’da gerçekten bekler.)', '''
int i = 0;
while (i <= 10)
{
    Console.WriteLine(i);
    if (i < 10) System.Threading.Thread.Sleep(5000);
    i++;
}
''', [D([], s=['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], y=['11'])], ['`Thread.Sleep` milisaniye ister: 5 saniye = 5000.', '`i++` satırını unutursan döngü bitmez.'], 'Sunum 13 · slayt 20')
G('adettopla', 40, 'for donusum', 'İstenen kadar sayı topla', 'Önce kaç sayı girileceğini sor, sonra o kadar sayıyı klavyeden alıp **toplamını** yazdır.', '''
int toplam = 0;
Console.Write("Kaç sayı toplayacaksınız? ");
int adet = Convert.ToInt32(Console.ReadLine());
for (int i = 1; i <= adet; i++)
{
    Console.Write(i + ". sayıyı giriniz: ");
    int sayi = Convert.ToInt32(Console.ReadLine());
    toplam = toplam + sayi;
}
Console.WriteLine("Toplam: " + toplam);
''', [D([3, 25, 40, 17], v=['82']), D([5, 10, -4, 36, 8, 100], v=['150'])], ['Döngü `adet` kadar dönecek: `i = 1; i <= adet`.', 'Her turda yeni sayı oku ve toplama ekle.', 'Toplamı döngüden önce tanımla.'], 'Sunum 13 · slayt 13–14')
G('tekciftadet', 40, 'for kosul', 'Kaçı tek, kaçı çift?', 'Kullanıcının belirlediği adette sayı al. Bu sayıların **kaçının tek, kaçının çift** olduğunu yazdır.\nÇıktı biçimi: `Tek: 3` ve `Çift: 2`', '''
int cift = 0;
int tek = 0;
Console.Write("Kaç adet sayı gireceksiniz? ");
int adet = Convert.ToInt32(Console.ReadLine());
for (int i = 1; i <= adet; i++)
{
    Console.Write(i + ". sayı: ");
    int sayi = Convert.ToInt32(Console.ReadLine());
    if (sayi % 2 == 0)
    {
        cift++;
    }
    else
    {
        tek++;
    }
}
Console.WriteLine("Tek: " + tek);
Console.WriteLine("Çift: " + cift);
''', [D([5, 11, 24, 37, 48, 95], v=['Tek: 3', 'Çift: 2']), D([4, 10, 20, 31, 40], v=['Tek: 1', 'Çift: 3'])], ['İki ayrı sayaç: `tek` ve `cift`, ikisi de 0’dan başlar.', 'Döngü içinde `sayi % 2 == 0` denetle, uygun sayacı artır.', 'Sonuçları döngüden sonra yazdır.'], 'Sunum 13 · slayt 15–16')
G('doviz', 40, 'while kosul', 'Döviz menüsü', 'Şu menüyü göster: **1 - Dolar Kuru Göster, 2 - Euro Kuru Göster, 3 - Çıkış**.\n1’e basınca `Dolar kuru: 33,20 TL`, 2’ye basınca `Euro kuru: 36,50 TL` yazdır.\n3’e basılana kadar menü yeniden gelsin; 3’te **“Programdan çıkılıyor”** yazıp bitsin.\nBaşka bir sayıda **“Geçersiz seçim yaptınız”** yazdır.', '''
int secim = 0;
while (secim != 3)
{
    Console.WriteLine("====== DÖVİZ MENÜSÜ ======");
    Console.WriteLine("1 - Dolar Kuru Göster");
    Console.WriteLine("2 - Euro Kuru Göster");
    Console.WriteLine("3 - Çıkış");
    Console.Write("Seçiminiz: ");
    secim = Convert.ToInt32(Console.ReadLine());

    if (secim == 1)
    {
        Console.WriteLine("Dolar kuru: 33,20 TL");
    }
    else if (secim == 2)
    {
        Console.WriteLine("Euro kuru: 36,50 TL");
    }
    else if (secim == 3)
    {
        Console.WriteLine("Programdan çıkılıyor...");
    }
    else
    {
        Console.WriteLine("Geçersiz seçim yaptınız!");
    }
    Console.WriteLine();
}
''', [D([1, 2, 3], s=['33,20', '36,50', 'çıkılıyor'], y=['Geçersiz']), D([7, 2, 3], s=['Geçersiz', '36,50', 'çıkılıyor'], y=['33,20'])], ['`secim` değişkenini döngüden önce 0 yap, koşul `secim != 3`.', 'Menü yazıları da döngünün içinde olmalı ki her turda gelsin.', 'Seçimleri `if – else if` ya da `switch` ile ayır.'], 'Sunum 13 · slayt 21–22')
G('faktoriyel', 40, 'while', 'while ile faktöriyel', 'Kullanıcıdan alınan sayının **faktöriyelini** `while` döngüsüyle hesaplayıp yazdır. (5! = 5·4·3·2·1 = 120, 0! = 1) Sayı 0–12 arasında olmalı (sınırlar dahil). Aralık dışında yalnız **“Geçersiz giriş”** yazdır.', '''
Console.Write("Faktöriyeli bulunacak sayı: ");
int sayi = Convert.ToInt32(Console.ReadLine());
if (sayi < 0 || sayi > 12)
{
    Console.WriteLine("Geçersiz giriş");
}
else
{
    int sonuc = 1;
    while (sayi > 1)
    {
        sonuc *= sayi;
        sayi--;
    }
    Console.WriteLine("Sonuç: " + sonuc);
}
''', [D([5], v=['120']), D([7], v=['5040']), D([0], v=['1']), D([12], v=['479001600']), D([13], v=['Geçersiz giriş']), D([-1], v=['Geçersiz giriş'])], ['Çarpım 1’den başlar; 0’dan başlarsa sonuç hep 0 olur.', 'Her turda `sonuc *= sayi` sonra `sayi--`.', 'Koşul `sayi > 1`.'], 'Sunum 13 · slayt 23–24')
G('giris3', 40, 'while kosul', '3 haklı giriş ekranı', '`do – while` kullanarak kullanıcı adı ve şifre iste. Doğrusu **admin** ve **deneme1234**.\nDoğru girişte **“Giriş Başarılı”** yazıp bitir.\nHer hatada kalan hakkı göster: `Kalan hak: 2`\n3. yanlıştan sonra **“Program kilitlendi”** yazıp bitir.', '''
string dogruAd = "admin";
string dogruSifre = "deneme1234";
int hak = 3;
string ad, sifre;

do
{
    Console.Write("Kullanıcı adı: ");
    ad = Console.ReadLine();
    Console.Write("Şifre: ");
    sifre = Console.ReadLine();

    if (ad == dogruAd && sifre == dogruSifre)
    {
        Console.WriteLine("Giriş Başarılı");
        break;
    }
    else
    {
        hak--;
        Console.WriteLine("Hatalı giriş. Kalan hak: " + hak);
    }
} while (hak > 0);

if (hak == 0)
{
    Console.WriteLine("Program kilitlendi");
}
''', [D(['admin', 'deneme1234'], v=['Giriş Başarılı'], y=['kilitlendi', 'Kalan hak: 2']), D(['ali', '1', 'admin', 'deneme1234'], s=['Kalan hak: 2', 'Giriş Başarılı'], y=['kilitlendi', 'Kalan hak: 1']), D(['a', 'b', 'admin', 'x', 'admin', 'deneme'], s=['Kalan hak: 2', 'Kalan hak: 1', 'kilitlendi'], y=['Başarılı'])],
 ['`hak` değişkeni 3’ten başlar, her hatada azalır.', 'Doğru girişte `break;` ile döngüden çık.', 'Koşul `while (hak > 0);` ve sonda `;` var.', 'Kilit mesajını döngüden sonra `hak == 0` ise yazdır.'], 'Sunum 14 · slayt 5–6')
G('tahmin', 40, 'random while kosul', 'Sayı tahmin oyunu', '0–100 arasında (**100 dahil**) rastgele bir sayı üret ve kullanıcı bulana kadar `do – while` ile tahmin iste.\nTahmin büyükse **“Daha küçük değer giriniz”**, küçükse **“Daha büyük değer giriniz”** yazdır.\nBulunca **“Tebrikler”** ve kaçıncı denemede bulunduğunu yazdır.', '''
Random rnd = new Random();
int tutulan = rnd.Next(0, 101);
int tahmin;
int sayac = 0;

do
{
    Console.Write("Tahmininiz: ");
    tahmin = Convert.ToInt32(Console.ReadLine());
    sayac++;

    if (tahmin > tutulan)
    {
        Console.WriteLine("Daha küçük değer giriniz");
    }
    else if (tahmin < tutulan)
    {
        Console.WriteLine("Daha büyük değer giriniz");
    }
} while (tahmin != tutulan);

Console.WriteLine("Tebrikler, " + sayac + ". denemede buldunuz");
''', [D([50, 70, 63], s=['Daha büyük', 'Daha küçük', 'Tebrikler', '3'], r=[63]), D([90, 80, 10, 41], s=['Daha küçük', 'Daha küçük', 'Daha büyük', 'Tebrikler', '4'], r=[41])], ['`rnd.Next(0, 101)`: üst sınır dahil değildir.', 'Sayıyı döngüden **önce** bir kez üret.', '`tahmin` değişkenini `do`’dan önce tanımla, koşul `tahmin != tutulan`.'], 'Sunum 14 · slayt 7–8')
G('dizide', 40, 'dizi kosul', 'Sayı dizide var mı, kaç tane?', 'Şu diziyi tanımla: `{ 1, 2, 5, 0, 9, 3, 4, 7, 7, 7, 7, 1, 5, 8, 9 }`\nKullanıcıdan bir sayı al. Dizide varsa **kaç adet** olduğunu, yoksa **“bulunmamaktadır”** yazdır.', '''
int[] sayilar = { 1, 2, 5, 0, 9, 3, 4, 7, 7, 7, 7, 1, 5, 8, 9 };
int adet = 0;
Console.Write("Bir sayı giriniz: ");
int sayi = Convert.ToInt32(Console.ReadLine());

for (int i = 0; i < sayilar.Length; i++)
{
    if (sayilar[i] == sayi)
    {
        adet++;
    }
}

if (adet == 0)
{
    Console.WriteLine("Sayı dizide bulunmamaktadır");
}
else
{
    Console.WriteLine("Sayı dizide " + adet + " adet var");
}
''', [D([7], v=['4'], y=['bulunmamaktadır']), D([5], v=['2'], y=['bulunmamaktadır']), D([23], v=['bulunmamaktadır'])], ['Sayacı 0’dan başlat, diziyi baştan sona gez.', 'Eşit olan her elemanda sayacı artır.', '“Yok” kararını döngüden **sonra** ver; içeride verirsen her elemanda yazar.'], 'Sunum 14 · slayt 17–18')
G('dizicarp', 20, 'foreach dizi', 'Dizideki sayıların çarpımı', '`{ 1, 5, 6 }` dizisindeki bütün sayıları `foreach` ile çarpıp sonucu yazdır.', '''
int[] sayilar = { 1, 5, 6 };
int sonuc = 1;
foreach (int x in sayilar)
{
    sonuc = sonuc * x;
}
Console.WriteLine("Sonuç: " + sonuc);
''', [D([], v=['30'])], ['Çarpım 1’den başlar.', '`foreach (int x in sayilar)`'], 'Sunum 14 · slayt 20–21')
G('sirala', 20, 'dizi foreach', 'A–Z ve Z–A sıralama', '`{ "muğla", "aydın", "rize", "izmir" }` dizisini önce **A–Z**, sonra **Z–A** sırasıyla alt alta yazdır.', '''
string[] iller = { "muğla", "aydın", "rize", "izmir" };

Array.Sort(iller);
foreach (string x in iller)
{
    Console.WriteLine(x);
}

Array.Reverse(iller);
foreach (string x in iller)
{
    Console.WriteLine(x);
}
''', [D([], s=['aydın', 'izmir', 'muğla', 'rize', 'rize', 'muğla', 'izmir', 'aydın'])], ['`Array.Sort(dizi)` A–Z sıralar.', 'Sıralanmış diziyi `Array.Reverse(dizi)` ters çevirir.'], 'Sunum 14 · slayt 22')
G('sesli', 40, 'foreach dizi', 'Cümledeki sesli harf sayısı', 'Kullanıcının girdiği cümlede **kaç sesli harf** olduğunu bulup yazdır. Sesliler: a, e, ı, i, o, ö, u, ü. Büyük harfler de sayılsın.', '''
char[] sesliler = { 'a', 'e', 'ı', 'i', 'o', 'ö', 'u', 'ü' };
Console.Write("Cümle: ");
string metin = Console.ReadLine().ToLower();
int sayac = 0;

foreach (char harf in metin)
{
    foreach (char s in sesliler)
    {
        if (harf == s)
        {
            sayac++;
        }
    }
}
Console.WriteLine("Sesli harf sayısı: " + sayac);
''', [D(['Bugün hava çok güzel oldu'], v=['9']), D(['Istanbul ve Ankara'], v=['7'])], ['Seslileri `char[]` dizisine koy; harfler tek tırnakla yazılır.', 'Dıştaki döngü cümleyi, içteki seslileri gezer.', 'Büyük harfler için metni önce `.ToLower()` ile küçült.'], 'Sunum 15 · slayt 2–3')
G('ortustu', 40, 'foreach dizi donusum', 'Ortalamanın üstündeki sayılar', 'Kullanıcıdan **10 sayı** alıp diziye koy. Ortalamayı yazdır, ardından **ortalamadan büyük** olan sayıları listele.', '''
int[] sayilar = new int[10];
int toplam = 0;
for (int i = 0; i < sayilar.Length; i++)
{
    Console.Write("Sayı giriniz: ");
    sayilar[i] = Convert.ToInt32(Console.ReadLine());
    toplam = toplam + sayilar[i];
}

double ortalama = (double)toplam / sayilar.Length;
Console.WriteLine("Ortalama: " + ortalama);

foreach (int x in sayilar)
{
    if (x > ortalama)
    {
        Console.WriteLine(x);
    }
}
''', [D([10, 20, 30, 40, 50, 60, 70, 80, 90, 95], s=['54,5', '60', '70', '80', '90', '95'], y=['20', '40', '50']), D([5, 5, 5, 5, 5, 5, 5, 5, 5, 64], s=['10,9', '64'])], ['Sayıları diziye al ve toplamı aynı döngüde biriktir.', 'Ortalama için `(double)toplam / 10`.', 'Karşılaştırma ikinci bir döngüde yapılır; ortalama ancak hepsi girilince bellidir.'], 'Sunum 15 · slayt 4–5')

# ================================================================ yeni 20 puanlıklar
G('sicaklik', 20, 'islem donusum', 'Santigrattan Fahrenhayta', 'Sıcaklığı santigrat olarak al, **Fahrenhayt** karşılığını yazdır. Formül: F = C × 1.8 + 32', '''
Console.Write("Santigrat: ");
double c = Convert.ToDouble(Console.ReadLine());
double f = c * 1.8 + 32;
Console.WriteLine("Fahrenhayt: " + f);
''', [D([25], v=['77']), D(['36,5'], v=['97,7'])], ['Sıcaklık ondalıklı olabilir: `Convert.ToDouble`.', 'Kodda 1.8 noktayla yazılır.'])
G('resit', 20, 'islem kosul', 'Yaş hesabı ve reşitlik', 'Doğum yılını al, 2027 yılına göre **yaşı** hesaplayıp yazdır. 18 ve üzeriyse **“Reşit”**, değilse **“Reşit değil”** yazdır.', '''
Console.Write("Doğum yılı: ");
int yil = Convert.ToInt32(Console.ReadLine());
int yas = 2027 - yil;
Console.WriteLine("Yaş: " + yas);
if (yas >= 18)
{
    Console.WriteLine("Reşit");
}
else
{
    Console.WriteLine("Reşit değil");
}
''', [D([2005], v=['22', 'Reşit'], y=['değil']), D([2009], v=['18', 'Reşit'], y=['değil']), D([2015], v=['12', 'Reşit değil'])], ['Yaş = 2027 − doğum yılı.', '18 de reşittir: `yas >= 18`.'])
G('kdv', 20, 'islem donusum', 'KDV dahil fiyat', 'Ürünün KDV hariç fiyatını al. **%20 KDV tutarını** ve **KDV dahil fiyatı** ayrı satırlarda yazdır.', '''
Console.Write("Fiyat: ");
double fiyat = Convert.ToDouble(Console.ReadLine());
double kdv = fiyat * 20 / 100;
double toplam = fiyat + kdv;
Console.WriteLine("KDV: " + kdv);
Console.WriteLine("Toplam: " + toplam);
''', [D([450], v=['90', '540']), D([1250], v=['250', '1500'])], ['KDV = fiyat × 20 / 100.', 'Toplam = fiyat + KDV.'])
G('dakika', 20, 'islem', 'Dakikayı saat ve dakikaya çevir', 'Toplam dakikayı al, kaç **saat** kaç **dakika** ettiğini yazdır.\nÖrnek: 135 → `2 saat 15 dakika`', '''
Console.Write("Dakika: ");
int toplam = Convert.ToInt32(Console.ReadLine());
int saat = toplam / 60;
int dakika = toplam % 60;
Console.WriteLine(saat + " saat " + dakika + " dakika");
''', [D([135], v=['2 saat 15 dakika']), D([499], v=['8 saat 19 dakika'])], ['`/ 60` saati, `% 60` kalan dakikayı verir.', 'Tam sayı bölmesi istediğin için `int` kullan.'])
G('buyuk', 20, 'kosul', 'Büyük olanı bul', 'İki sayı al ve **büyük olanı** yazdır: `Büyük: 48`. Sayılar eşitse **“Sayılar eşit”** yazdır.', '''
Console.Write("1. sayı: ");
int a = Convert.ToInt32(Console.ReadLine());
Console.Write("2. sayı: ");
int b = Convert.ToInt32(Console.ReadLine());
if (a > b)
{
    Console.WriteLine("Büyük: " + a);
}
else if (b > a)
{
    Console.WriteLine("Büyük: " + b);
}
else
{
    Console.WriteLine("Sayılar eşit");
}
''', [D([48, 31], v=['Büyük: 48'], y=['eşit']), D([12, 57], v=['Büyük: 57'], y=['eşit']), D([20, 20], v=['eşit'], y=['Büyük: 20'])], ['Üç durum var: a büyük, b büyük, eşit.'])
G('rakam', 20, 'islem', 'İki basamaklı sayının rakamları', 'İki basamaklı pozitif bir tam sayı al. **Onlar basamağını, birler basamağını ve rakamların toplamını** yazdır.', '''
Console.Write("İki basamaklı sayı: ");
int sayi = Convert.ToInt32(Console.ReadLine());
int onlar = sayi / 10;
int birler = sayi % 10;
Console.WriteLine("Onlar: " + onlar);
Console.WriteLine("Birler: " + birler);
Console.WriteLine("Toplam: " + (onlar + birler));
''', [D([47], v=['4', '7', '11']), D([95], v=['9', '5', '14'])], ['`47 / 10` → 4, `47 % 10` → 7.', 'Toplamı metinle yazarken paranteze al.'])
G('ciftler', 20, 'for', 'n’ye kadar çift sayılar', 'Kullanıcıdan bir sayı al. 2’den başlayarak o sayıya kadar (**dahil**) **çift sayıları** yazdır.', '''
Console.Write("Sınır: ");
int n = Convert.ToInt32(Console.ReadLine());
for (int i = 2; i <= n; i += 2)
{
    Console.WriteLine(i);
}
''', [D([12], s=['2', '4', '6', '8', '10', '12'], y=['3', '7', '14']), D([7], s=['2', '4', '6'], y=['3', '5', '8'])], ['Döngü 2’den başlayıp ikişer artabilir: `i += 2`.', 'Ya da birer artırıp `i % 2 == 0` denetle.'])
G('gerisayim', 20, 'for', 'Geri sayım', 'Kullanıcının verdiği sayıdan **1’e kadar geriye** say, sonda **“Kalkış!”** yazdır.', '''
Console.Write("Başlangıç: ");
int n = Convert.ToInt32(Console.ReadLine());
for (int i = n; i >= 1; i--)
{
    Console.WriteLine(i);
}
Console.WriteLine("Kalkış!");
''', [D([5], s=['5', '4', '3', '2', '1', 'Kalkış'], y=['0']), D([3], s=['3', '2', '1', 'Kalkış'], y=['4', '0'])], ['Geriye saymak için `i--` ve koşul `i >= 1`.', '“Kalkış!” döngünün dışında, bir kez yazılır.'])
G('ucnot', 20, 'islem donusum', 'Üç notun ortalaması', 'Üç sınav notu al ve **ortalamasını** yazdır. Ortalama ondalıklı çıkabilmeli.', '''
Console.Write("1. not: ");
int n1 = Convert.ToInt32(Console.ReadLine());
Console.Write("2. not: ");
int n2 = Convert.ToInt32(Console.ReadLine());
Console.Write("3. not: ");
int n3 = Convert.ToInt32(Console.ReadLine());
double ort = (n1 + n2 + n3) / 3.0;
Console.WriteLine("Ortalama: " + ort);
''', [D([70, 80, 45], v=['65']), D([61, 72, 80], v=['71'], y=['70']), D([50, 60, 65], v=['58,33'])], ['Önce topla, sonra böl: parantez şart.', '`/ 3` yerine `/ 3.0` yaz; yoksa ondalık atılır.'])
G('carpim', 20, 'for', 'Bir sayının çarpım tablosu', 'Kullanıcının girdiği sayının **1’den 10’a kadar** çarpım tablosunu yazdır.\nSatır biçimi: `7 x 3 = 21`', '''
Console.Write("Sayı: ");
int n = Convert.ToInt32(Console.ReadLine());
for (int i = 1; i <= 10; i++)
{
    Console.WriteLine(n + " x " + i + " = " + (n * i));
}
''', [D([7], v=['7 x 1 = 7', '7 x 3 = 21', '7 x 10 = 70']), D([12], v=['12 x 2 = 24', '12 x 9 = 108'])], ['Çarpan `i`, 1’den 10’a gider.', 'Satırı parça parça birleştir: `n + " x " + i + " = " + (n * i)`.'])
G('mevsim', 20, 'switch', 'Aydan mevsim bulma', 'Ay numarasını (1–12) al, mevsimi **switch** ile yazdır: 12, 1, 2 → **Kış**; 3, 4, 5 → **İlkbahar**; 6, 7, 8 → **Yaz**; 9, 10, 11 → **Sonbahar**. Başka sayıda **“Geçersiz ay”** yazdır.', '''
Console.Write("Ay (1-12): ");
int ay = Convert.ToInt32(Console.ReadLine());
switch (ay)
{
    case 12:
    case 1:
    case 2:
        Console.WriteLine("Kış");
        break;
    case 3:
    case 4:
    case 5:
        Console.WriteLine("İlkbahar");
        break;
    case 6:
    case 7:
    case 8:
        Console.WriteLine("Yaz");
        break;
    case 9:
    case 10:
    case 11:
        Console.WriteLine("Sonbahar");
        break;
    default:
        Console.WriteLine("Geçersiz ay");
        break;
}
''', [D([1], v=['Kış']), D([5], v=['İlkbahar']), D([8], v=['Yaz']), D([10], v=['Sonbahar']), D([13], v=['Geçersiz'])], ['Aynı sonucu veren case’leri alt alta yaz, `break;` en sonda bir kez.'])

# ================================================================ yeni 40 puanlıklar
G('sifiradek', 40, 'while', '0 girilene kadar topla', 'Kullanıcıdan **0 girilene kadar** sayı al. 0 hariç kaç sayı girildiğini, **toplamı** ve **ortalamayı** yazdır.\nÇıktı biçimi: `Adet: 3`, `Toplam: 60`, `Ortalama: 20`', '''
int toplam = 0;
int adet = 0;
Console.Write("Sayı (bitirmek için 0): ");
int sayi = Convert.ToInt32(Console.ReadLine());

while (sayi != 0)
{
    toplam += sayi;
    adet++;
    Console.Write("Sayı (bitirmek için 0): ");
    sayi = Convert.ToInt32(Console.ReadLine());
}

Console.WriteLine("Adet: " + adet);
Console.WriteLine("Toplam: " + toplam);
if (adet > 0)
{
    Console.WriteLine("Ortalama: " + (double)toplam / adet);
}
''', [D([10, 20, 30, 0], v=['Adet: 3', 'Toplam: 60', 'Ortalama: 20']), D([15, 22, 7, 9, 0], v=['Adet: 4', 'Toplam: 53', 'Ortalama: 13,25'])], ['İlk sayıyı döngüden önce al; koşul `sayi != 0`.', 'Döngünün **sonunda** yeni sayıyı oku ki 0 toplama karışmasın.', 'Ortalama için `(double)toplam / adet`.'])
G('dizinot', 40, 'dizi kosul', '5 notun ortalaması ve geçenler', '5 öğrencinin notunu bir diziye al. **Sınıf ortalamasını** ve **60 ve üstü alan kişi sayısını** yazdır.\nÇıktı biçimi: `Ortalama: 62,4` ve `Geçen: 3`', '''
int[] notlar = new int[5];
int toplam = 0;
int gecen = 0;

for (int i = 0; i < notlar.Length; i++)
{
    Console.Write((i + 1) + ". öğrencinin notu: ");
    notlar[i] = Convert.ToInt32(Console.ReadLine());
    toplam += notlar[i];
    if (notlar[i] >= 60)
    {
        gecen++;
    }
}

double ortalama = (double)toplam / notlar.Length;
Console.WriteLine("Ortalama: " + ortalama);
Console.WriteLine("Geçen: " + gecen);
''', [D([45, 60, 82, 73, 52], v=['Ortalama: 62,4', 'Geçen: 3']), D([90, 20, 35, 48, 59], v=['Ortalama: 50,4', 'Geçen: 1'])], ['`int[] notlar = new int[5];` ve `i < notlar.Length`.', 'Toplam ve geçen sayacını aynı döngüde artır.', '60 da geçer: `>= 60`.'])
G('gun', 40, 'switch', 'Gün adı ve hafta sonu', 'Gün numarasını (1–7) al, **switch** ile gün adını yazdır (1 Pazartesi … 7 Pazar). Ardından gün cumartesi ya da pazar ise **“Hafta sonu”**, değilse **“Hafta içi”** yazdır. 1–7 dışında yalnız **“Geçersiz gün”** yazdır.', '''
Console.Write("Gün numarası (1-7): ");
int gun = Convert.ToInt32(Console.ReadLine());

switch (gun)
{
    case 1: Console.WriteLine("Pazartesi"); break;
    case 2: Console.WriteLine("Salı"); break;
    case 3: Console.WriteLine("Çarşamba"); break;
    case 4: Console.WriteLine("Perşembe"); break;
    case 5: Console.WriteLine("Cuma"); break;
    case 6: Console.WriteLine("Cumartesi"); break;
    case 7: Console.WriteLine("Pazar"); break;
    default: Console.WriteLine("Geçersiz gün"); break;
}

if (gun == 6 || gun == 7)
{
    Console.WriteLine("Hafta sonu");
}
else if (gun >= 1 && gun <= 5)
{
    Console.WriteLine("Hafta içi");
}
''', [D([3], v=['Çarşamba', 'Hafta içi'], y=['Hafta sonu', 'Geçersiz']), D([6], v=['Cumartesi', 'Hafta sonu'], y=['Hafta içi']), D([7], v=['Pazar', 'Hafta sonu'], y=['Hafta içi', 'Pazartesi']), D([9], v=['Geçersiz'], y=['Hafta içi', 'Hafta sonu'])], ['Gün adı için switch, hafta içi/sonu için ayrı bir if kullan.', 'Hafta sonu: `gun == 6 || gun == 7`.', 'Geçersiz sayıda ikinci mesaj çıkmamalı; `else if` ile aralığı denetle.'])
G('harfsay', 40, 'foreach kosul', 'Cümlede harf ve kelime sayma', 'Önce bir cümle, sonra bir harf al. Harfin cümlede **kaç kez** geçtiğini ve cümlenin **kaç kelime** olduğunu yazdır. (Kelimeler tek boşlukla ayrılır.)\nÇıktı biçimi: `Harf: 4` ve `Kelime: 3`', '''
Console.Write("Cümle: ");
string cumle = Console.ReadLine();
Console.Write("Harf: ");
char aranan = Convert.ToChar(Console.ReadLine());

int harf = 0;
int kelime = 1;
foreach (char c in cumle)
{
    if (c == aranan)
    {
        harf++;
    }
    if (c == ' ')
    {
        kelime++;
    }
}
Console.WriteLine("Harf: " + harf);
Console.WriteLine("Kelime: " + kelime);
''', [D(['bu araba çok hızlı', 'a'], v=['Harf: 3', 'Kelime: 4']), D(['kitap okumak güzeldir', 'k'], v=['Harf: 3', 'Kelime: 3']), D(['merhaba', 'z'], v=['Harf: 0', 'Kelime: 1'])], ['Harfi `Convert.ToChar(Console.ReadLine())` ile al.', 'Cümleyi `foreach (char c in cumle)` ile gez.', "Kelime sayısı = boşluk sayısı + 1; bu yüzden sayaç 1’den başlar."])
G('asal', 40, 'for kosul', 'Asal sayı kontrolü', 'Kullanıcıdan 1’den büyük bir sayı al. Asalsa **“Asal”**, değilse **“Asal değil”** yazdır.', '''
Console.Write("Sayı: ");
int sayi = Convert.ToInt32(Console.ReadLine());
bool asal = true;

for (int i = 2; i < sayi; i++)
{
    if (sayi % i == 0)
    {
        asal = false;
        break;
    }
}

if (asal)
{
    Console.WriteLine("Asal");
}
else
{
    Console.WriteLine("Asal değil");
}
''', [D([17], v=['Asal'], y=['değil']), D([2], v=['Asal'], y=['değil']), D([21], v=['Asal değil']), D([49], v=['Asal değil'])], ['Asal sayının 1 ve kendisinden başka böleni yoktur; 2’den `sayi - 1`’e kadar dene.', 'Bir `bool asal = true;` tut, bölen bulunca `false` yapıp `break` ile çık.', 'Kararı döngüden sonra ver.'])
G('enbuyuk', 40, 'dizi', 'En büyük eleman ve sırası', '5 sayıyı diziye al. **En büyük sayıyı** ve **kaçıncı sırada** girildiğini (1’den başlayarak) yazdır.\nÇıktı biçimi: `En büyük: 90` ve `Sıra: 3`', '''
int[] sayilar = new int[5];
for (int i = 0; i < sayilar.Length; i++)
{
    Console.Write((i + 1) + ". sayı: ");
    sayilar[i] = Convert.ToInt32(Console.ReadLine());
}

int enBuyuk = sayilar[0];
int sira = 1;
for (int i = 1; i < sayilar.Length; i++)
{
    if (sayilar[i] > enBuyuk)
    {
        enBuyuk = sayilar[i];
        sira = i + 1;
    }
}
Console.WriteLine("En büyük: " + enBuyuk);
Console.WriteLine("Sıra: " + sira);
''', [D([14, 62, 90, 35, 71], v=['En büyük: 90', 'Sıra: 3']), D([-8, -3, -25, -11, -40], v=['En büyük: -3', 'Sıra: 2']), D([55, 20, 31, 9, 40], v=['En büyük: 55', 'Sıra: 1'])], ['En büyüğü 0’dan değil `sayilar[0]`’dan başlat; eksi sayılar da girilebilir.', 'Daha büyüğünü bulunca hem değeri hem `i + 1`’i sakla.'])
G('atm', 40, 'while switch', 'ATM menüsü', 'Bakiye **1000 TL** ile başlasın. Menü: **1** bakiye göster, **2** para çek, **3** para yatır, **4** çıkış. 4’e basılana kadar menü yeniden gelsin.\n2 ve 3’te tutarı sor. Sıfır veya negatif tutarda işlem yapmadan **“Geçersiz tutar”** yazdır. Çekilecek tutar bakiyeden büyükse **“Yetersiz bakiye”** yazdır.\n1’de `Bakiye: 1000`, 4’te **“Çıkış yapıldı”** yazdır.', '''
double bakiye = 1000;
int secim = 0;

while (secim != 4)
{
    Console.WriteLine("1-Bakiye 2-Para Çek 3-Para Yatır 4-Çıkış");
    Console.Write("Seçim: ");
    secim = Convert.ToInt32(Console.ReadLine());

    switch (secim)
    {
        case 1:
            Console.WriteLine("Bakiye: " + bakiye);
            break;
        case 2:
            Console.Write("Çekilecek tutar: ");
            double cek = Convert.ToDouble(Console.ReadLine());
            if (cek <= 0) Console.WriteLine("Geçersiz tutar");
            else if (cek > bakiye)
            {
                Console.WriteLine("Yetersiz bakiye");
            }
            else
            {
                bakiye -= cek;
            }
            break;
        case 3:
            Console.Write("Yatırılacak tutar: ");
            double yatir = Convert.ToDouble(Console.ReadLine());
            if (yatir <= 0) Console.WriteLine("Geçersiz tutar");
            else bakiye += yatir;
            break;
        case 4:
            Console.WriteLine("Çıkış yapıldı");
            break;
        default:
            Console.WriteLine("Geçersiz seçim");
            break;
    }
}
''', [D([1, 2, 300, 1, 4], s=['Bakiye: 1000', 'Bakiye: 700', 'Çıkış yapıldı'], y=['Yetersiz']), D([2, 5000, 3, 250, 1, 4], s=['Yetersiz bakiye', 'Bakiye: 1250', 'Çıkış yapıldı']), D([2, -100, 3, 0, 1, 4], s=['Geçersiz tutar', 'Geçersiz tutar', 'Bakiye: 1000'])], ['`bakiye` ve `secim` döngüden önce tanımlanır.', 'Döngü koşulu `secim != 4`, içeride `switch (secim)`.', 'Para çekmeden önce `cek > bakiye` denetle.'])
G('palindrom', 40, 'dizi foreach', 'Kelimeyi ters çevir, palindrom mu?', 'Bir kelime al, **tersini** yazdır. Tersi kendisiyle aynıysa **“Palindrom”**, değilse **“Palindrom değil”** yazdır. (Küçük harfle girilecek.)', '''
Console.Write("Kelime: ");
string kelime = Console.ReadLine();
string ters = "";

for (int i = kelime.Length - 1; i >= 0; i--)
{
    ters += kelime[i];
}
Console.WriteLine("Tersi: " + ters);

if (kelime == ters)
{
    Console.WriteLine("Palindrom");
}
else
{
    Console.WriteLine("Palindrom değil");
}
''', [D(['kabak'], v=['kabak', 'Palindrom'], y=['değil']), D(['masa'], v=['asam', 'Palindrom değil']), D(['program'], v=['margorp', 'Palindrom değil'])], ['Metnin son indeksi `kelime.Length - 1`.', 'Boş bir `string ters = "";` ile başla, sondan başa harfleri ekle.', 'Sonra iki metni `==` ile karşılaştır.'])
G('fatura', 40, 'kosul islem', 'Kademeli su faturası', 'Tüketimi (m³, tam sayı) al, faturayı hesapla:\nİlk 10 m³ için birim fiyat **20 TL**\n10’dan sonraki, 20’ye kadar olan kısım için **30 TL**\n20’den sonrası için **50 TL**\nSonucu `Fatura: 350` biçiminde yazdır.', '''
Console.Write("Tüketim (m3): ");
int m3 = Convert.ToInt32(Console.ReadLine());
int fatura;

if (m3 <= 10)
{
    fatura = m3 * 20;
}
else if (m3 <= 20)
{
    fatura = 10 * 20 + (m3 - 10) * 30;
}
else
{
    fatura = 10 * 20 + 10 * 30 + (m3 - 20) * 50;
}
Console.WriteLine("Fatura: " + fatura);
''', [D([8], v=['Fatura: 160']), D([15], v=['Fatura: 350']), D([26], v=['Fatura: 800']), D([20], v=['Fatura: 500'])], ['Üç durum için `if – else if – else`.', 'İkinci kademede ilk 10 m³ yine 20 TL’dir: `10 * 20 + (m3 - 10) * 30`.', 'Üçüncüde ilk iki kademe tam dolar: 200 + 300.'])
G('loto', 40, 'random dizi', 'Rastgele sayıları sırala', '1–49 arasında (**49 dahil**) **6 rastgele sayı** üretip diziye koy. Diziyi **küçükten büyüğe** sıralayıp yazdır, ardından toplamını `Toplam: 150` biçiminde yaz.', '''
Random rnd = new Random();
int[] sayilar = new int[6];
int toplam = 0;

for (int i = 0; i < sayilar.Length; i++)
{
    sayilar[i] = rnd.Next(1, 50);
    toplam += sayilar[i];
}

Array.Sort(sayilar);
foreach (int x in sayilar)
{
    Console.Write(x + " ");
}
Console.WriteLine();
Console.WriteLine("Toplam: " + toplam);
''', [D([], s=['3', '12', '18', '25', '41', '49', 'Toplam: 148'], r=[25, 3, 49, 18, 41, 12]), D([], s=['1', '7', '20', '22', '33', '46', 'Toplam: 129'], r=[46, 33, 22, 20, 7, 1])], ['49 dahil olduğu için `rnd.Next(1, 50)`.', '`new Random()` döngünün dışında bir kez yazılır.', 'Sıralama için `Array.Sort(sayilar);`'])
G('maxmin', 40, 'for kosul', 'En büyük ve en küçük sayı', 'Önce kaç sayı girileceğini, sonra sayıları al. Dizi kullanmadan **en büyük** ve **en küçük** sayıyı yazdır.\nÇıktı biçimi: `En büyük: 40` ve `En küçük: -5`', '''
Console.Write("Kaç sayı? ");
int adet = Convert.ToInt32(Console.ReadLine());
int enBuyuk = 0, enKucuk = 0;

for (int i = 1; i <= adet; i++)
{
    Console.Write(i + ". sayı: ");
    int sayi = Convert.ToInt32(Console.ReadLine());
    if (i == 1)
    {
        enBuyuk = sayi;
        enKucuk = sayi;
    }
    if (sayi > enBuyuk)
    {
        enBuyuk = sayi;
    }
    if (sayi < enKucuk)
    {
        enKucuk = sayi;
    }
}
Console.WriteLine("En büyük: " + enBuyuk);
Console.WriteLine("En küçük: " + enKucuk);
''', [D([4, 12, 40, -5, 31], v=['En büyük: 40', 'En küçük: -5']), D([3, 18, 25, 11], v=['En büyük: 25', 'En küçük: 11']), D([3, -9, -4, -30], v=['En büyük: -4', 'En küçük: -30'])], ['İlk girilen sayı hem en büyük hem en küçüktür; `i == 1` iken ikisine de ata.', 'Sonraki her sayıyı ikisiyle de karşılaştır.'])
G('urun', 40, 'dizi foreach', 'Ürün adından fiyat bulma', 'İki dizi tanımla: ürünler `{ "kalem", "defter", "silgi", "çanta" }` ve fiyatlar `{ 15, 60, 10, 450 }`.\nKullanıcıdan ürün adı al. Varsa `Fiyat: 60` biçiminde fiyatını, yoksa **“Ürün bulunamadı”** yazdır.', '''
string[] urunler = { "kalem", "defter", "silgi", "çanta" };
int[] fiyatlar = { 15, 60, 10, 450 };
Console.Write("Ürün adı: ");
string aranan = Console.ReadLine();
bool bulundu = false;

for (int i = 0; i < urunler.Length; i++)
{
    if (urunler[i] == aranan)
    {
        Console.WriteLine("Fiyat: " + fiyatlar[i]);
        bulundu = true;
        break;
    }
}

if (bulundu == false)
{
    Console.WriteLine("Ürün bulunamadı");
}
''', [D(['defter'], v=['Fiyat: 60'], y=['bulunamadı']), D(['çanta'], v=['Fiyat: 450'], y=['bulunamadı']), D(['cetvel'], v=['bulunamadı'], y=['Fiyat: 15', 'Fiyat: 450'])], ['İki dizide aynı indeks aynı ürüne aittir: `urunler[i]` ile `fiyatlar[i]`.', 'İndeks gerektiği için `foreach` değil `for` kullan.', '“Bulunamadı” kararını döngüden sonra bir `bool` ile ver.'])
G('dogrulama', 40, 'while', 'Geçerli not girilene kadar sor', '`do – while` ile kullanıcıdan 0–100 arasında bir not iste. Geçersiz girişte **“Geçersiz not”** yazıp yeniden sor. Geçerli not gelince `Not: 75` ve kaç denemede girildiğini `Deneme: 3` biçiminde yazdır.', '''
int puan;
int deneme = 0;

do
{
    Console.Write("Not (0-100): ");
    puan = Convert.ToInt32(Console.ReadLine());
    deneme++;
    if (puan < 0 || puan > 100)
    {
        Console.WriteLine("Geçersiz not");
    }
} while (puan < 0 || puan > 100);

Console.WriteLine("Not: " + puan);
Console.WriteLine("Deneme: " + deneme);
''', [D([150, -20, 75], s=['Geçersiz', 'Geçersiz', 'Not: 75', 'Deneme: 3']), D([100], v=['Not: 100', 'Deneme: 1'], y=['Geçersiz'])], ['Geçersizlik koşulu `puan < 0 || puan > 100`; burada `||` kullanılır.', 'Aynı koşul döngünün de koşuludur: geçersiz olduğu sürece dön.', 'Değişkeni `do`’dan önce tanımla.'])
G('tersdizi', 40, 'dizi for', 'Diziyi tersten yazdır', '5 sayıyı diziye al. `Array.Reverse` **kullanmadan** girilen sıranın **tersine** göre alt alta yazdır, sonunda **çift olanların toplamını** `Çift toplamı: 30` biçiminde yaz.', '''
int[] sayilar = new int[5];
for (int i = 0; i < sayilar.Length; i++)
{
    Console.Write((i + 1) + ". sayı: ");
    sayilar[i] = Convert.ToInt32(Console.ReadLine());
}

int ciftToplam = 0;
for (int i = sayilar.Length - 1; i >= 0; i--)
{
    Console.WriteLine(sayilar[i]);
    if (sayilar[i] % 2 == 0)
    {
        ciftToplam += sayilar[i];
    }
}
Console.WriteLine("Çift toplamı: " + ciftToplam);
''', [D([11, 24, 35, 46, 57], s=['57', '46', '35', '24', '11', 'Çift toplamı: 70']), D([80, 71, 62, 53, 44], s=['44', '53', '62', '71', '80', 'Çift toplamı: 186'])], ['Son indeksten başla: `i = sayilar.Length - 1; i >= 0; i--`.', 'Aynı döngüde `% 2 == 0` olanları topla.'])
G('vki', 40, 'kosul donusum', 'Vücut kitle indeksi', 'Kiloyu (kg) ve boyu (metre, örneğin 1,75) al. **VKİ = kilo / (boy × boy)**. VKİ’yi ve durumu yazdır:\n18,5’in altı → **Zayıf**\n25’in altı → **Normal**\n30’un altı → **Kilolu**\n30 ve üstü → **Obez**', '''
Console.Write("Kilo (kg): ");
double kilo = Convert.ToDouble(Console.ReadLine());
Console.Write("Boy (m): ");
double boy = Convert.ToDouble(Console.ReadLine());

double vki = kilo / (boy * boy);
Console.WriteLine("VKİ: " + vki);

if (vki < 18.5)
{
    Console.WriteLine("Zayıf");
}
else if (vki < 25)
{
    Console.WriteLine("Normal");
}
else if (vki < 30)
{
    Console.WriteLine("Kilolu");
}
else
{
    Console.WriteLine("Obez");
}
''', [D([72, '1,80'], v=['22,22', 'Normal'], y=['Kilolu', 'Zayıf']), D([45, '1,75'], v=['14,69', 'Zayıf'], y=['Normal']), D([85, '1,75'], v=['27,76', 'Kilolu'], y=['Obez', 'Normal']), D([98, '1,60'], v=['38,28', 'Obez'], y=['Kilolu'])], ['Boy ondalıklıdır, klavyeden **virgülle** girilir: 1,75. Kodda sınır 18.5 noktayla yazılır.', 'Bölmede `boy * boy` paranteze alınmalı.', 'Küçükten büyüğe `<` ile zincir kur.'])
G('zar', 40, 'random while', 'Çift zar gelene kadar at', 'İki zar at (1–6). Her atışta zarları `3 - 5` biçiminde yazdır. **İki zar aynı** gelene kadar devam et; sonunda kaç atış yapıldığını `Atış: 4` biçiminde yaz. `do – while` kullan. Önce birinci, sonra ikinci zarı üret.', '''
Random rnd = new Random();
int zar1, zar2;
int atis = 0;

do
{
    zar1 = rnd.Next(1, 7);
    zar2 = rnd.Next(1, 7);
    atis++;
    Console.WriteLine(zar1 + " - " + zar2);
} while (zar1 != zar2);

Console.WriteLine("Atış: " + atis);
''', [D([], s=['3 - 5', '6 - 1', '4 - 4', 'Atış: 3'], r=[3, 5, 6, 1, 4, 4]), D([], s=['6 - 6', 'Atış: 1'], r=[6, 6])], ['Zar için `rnd.Next(1, 7)`.', 'Koşul “aynı değilse devam”: `while (zar1 != zar2);`', 'Zar değişkenlerini `do`’dan önce tanımla, sayacı her turda artır.'])
G('basamak', 40, 'while islem', 'Basamak sayısı ve toplamı', 'Pozitif bir tam sayı al. `while` ile **kaç basamaklı** olduğunu ve **rakamlarının toplamını** bul.\nÇıktı biçimi: `Basamak: 4` ve `Toplam: 19`', '''
Console.Write("Sayı: ");
int sayi = Convert.ToInt32(Console.ReadLine());
int basamak = 0;
int toplam = 0;

while (sayi > 0)
{
    toplam += sayi % 10;
    sayi = sayi / 10;
    basamak++;
}
Console.WriteLine("Basamak: " + basamak);
Console.WriteLine("Toplam: " + toplam);
''', [D([5923], v=['Basamak: 4', 'Toplam: 19']), D([80406], v=['Basamak: 5', 'Toplam: 18']), D([7], v=['Basamak: 1', 'Toplam: 7'])], ['`sayi % 10` son rakamı verir.', '`sayi = sayi / 10` son rakamı siler.', 'Sayı 0 olana kadar dön.'])
G('tkm', 40, 'random kosul', 'Taş, kağıt, makas', 'Kullanıcı seçim yapsın: **1** taş, **2** kağıt, **3** makas. Bilgisayar 1–3 arasında rastgele seçsin; seçimini `Bilgisayar: 2` biçiminde yazdır.\nSonucu yazdır: **“Kazandınız”**, **“Kaybettiniz”** ya da **“Berabere”**. (Taş makası, makas kağıdı, kağıt taşı yener.)', '''
Console.Write("1-Taş 2-Kağıt 3-Makas: ");
int sen = Convert.ToInt32(Console.ReadLine());
Random rnd = new Random();
int pc = rnd.Next(1, 4);
Console.WriteLine("Bilgisayar: " + pc);

if (sen == pc)
{
    Console.WriteLine("Berabere");
}
else if ((sen == 1 && pc == 3) || (sen == 2 && pc == 1) || (sen == 3 && pc == 2))
{
    Console.WriteLine("Kazandınız");
}
else
{
    Console.WriteLine("Kaybettiniz");
}
''', [D([1], v=['Bilgisayar: 3', 'Kazandınız'], y=['Kaybettiniz', 'Berabere'], r=[3]), D([1], v=['Bilgisayar: 2', 'Kaybettiniz'], y=['Kazandınız', 'Berabere'], r=[2]), D([3], v=['Bilgisayar: 2', 'Kazandınız'], y=['Kaybettiniz'], r=[2]), D([2], v=['Bilgisayar: 2', 'Berabere'], y=['Kazandınız'], r=[2]), D([2], v=['Bilgisayar: 1', 'Kazandınız'], y=['Kaybettiniz'], r=[1])], ['1–3 için `rnd.Next(1, 4)`.', 'Önce beraberliği ele: `sen == pc`.', 'Kazandığın üç durumu `||` ile birleştir, geri kalanı kayıptır.'])
G('market', 40, 'while kosul', 'Market kasası', 'Ürün fiyatlarını **0 girilene kadar** al. Toplam **500 TL ve üzeriyse %10 indirim** uygula.\n`Toplam: 620`, `İndirim: 62` ve `Ödenecek: 558` satırlarını yazdır. İndirim yoksa `İndirim: 0` yaz.', '''
double toplam = 0;
double indirim = 0;
Console.Write("Fiyat (bitirmek için 0): ");
double fiyat = Convert.ToDouble(Console.ReadLine());

while (fiyat != 0)
{
    toplam += fiyat;
    Console.Write("Fiyat (bitirmek için 0): ");
    fiyat = Convert.ToDouble(Console.ReadLine());
}

if (toplam >= 500)
{
    indirim = toplam * 10 / 100;
}
Console.WriteLine("Toplam: " + toplam);
Console.WriteLine("İndirim: " + indirim);
Console.WriteLine("Ödenecek: " + (toplam - indirim));
''', [D([200, 350, 70, 0], v=['Toplam: 620', 'İndirim: 62', 'Ödenecek: 558']), D([120, '45,5', 0], v=['Toplam: 165,5', 'İndirim: 0', 'Ödenecek: 165,5']), D([500, 0], v=['Toplam: 500', 'İndirim: 50', 'Ödenecek: 450'])], ['İlk fiyatı döngüden önce, sonrakileri döngünün sonunda oku.', 'İndirimi döngü bittikten sonra hesapla.', 'İndirim değişkeni 0’dan başlarsa “indirim yok” durumu kendiliğinden doğru çıkar.'])
G('fibonacci', 40, 'dizi for', 'Fibonacci dizisi', 'Kullanıcıdan eleman sayısını al (en az 2). Fibonacci sayılarını (1, 1, 2, 3, 5, 8 …) **diziye** doldurup yan yana yazdır, sonunda toplamını `Toplam: 20` biçiminde yaz. Eleman sayısı 2–44 arasında olmalı (sınırlar dahil). Aralık dışında yalnız **“Geçersiz giriş”** yazdır.', '''
Console.Write("Kaç eleman? ");
int n = Convert.ToInt32(Console.ReadLine());
if (n < 2 || n > 44)
{
    Console.WriteLine("Geçersiz giriş");
}
else
{
    int[] f = new int[n];
    f[0] = 1;
    f[1] = 1;
    for (int i = 2; i < n; i++)
    {
        f[i] = f[i - 1] + f[i - 2];
    }

    int toplam = 0;
    foreach (int x in f)
    {
        Console.Write(x + " ");
        toplam += x;
    }
    Console.WriteLine();
    Console.WriteLine("Toplam: " + toplam);
}
''', [D([6], s=['1', '1', '2', '3', '5', '8', 'Toplam: 20'], y=['13']), D([9], s=['1', '1', '2', '3', '5', '8', '13', '21', '34', 'Toplam: 88'], y=['55']), D([44], v=['Toplam: 1836311902']), D([45], v=['Geçersiz giriş']), D([1], v=['Geçersiz giriş'])], ['İlk iki eleman 1’dir, döngü `i = 2`’den başlar.', 'Her eleman önceki ikisinin toplamıdır: `f[i] = f[i - 1] + f[i - 2];`'])
G('bolunen', 40, 'for kosul', 'Aralıkta 3’e ya da 5’e bölünenler', 'Alt ve üst sınırı al. Bu aralıkta (**sınırlar dahil**) 3’e **ya da** 5’e bölünen sayıların **adedini** ve **toplamını** yazdır.\nÇıktı biçimi: `Adet: 7` ve `Toplam: 60`', '''
Console.Write("Alt sınır: ");
int alt = Convert.ToInt32(Console.ReadLine());
Console.Write("Üst sınır: ");
int ust = Convert.ToInt32(Console.ReadLine());
int adet = 0;
int toplam = 0;

for (int i = alt; i <= ust; i++)
{
    if (i % 3 == 0 || i % 5 == 0)
    {
        adet++;
        toplam += i;
    }
}
Console.WriteLine("Adet: " + adet);
Console.WriteLine("Toplam: " + toplam);
''', [D([1, 15], v=['Adet: 7', 'Toplam: 60']), D([20, 30], v=['Adet: 6', 'Toplam: 147'])], ['Döngü `i = alt`’tan başlar, `i <= ust` ile biter.', '“Ya da” için `||`. 15 gibi ikisine de bölünen sayı bir kez sayılır.'])
G('yildiz', 40, 'for', 'Yıldız üçgeni', 'Satır sayısını al ve **iç içe for** ile üçgeni çiz. 4 için:\n`*`\n`**`\n`***`\n`****`', '''
Console.Write("Satır: ");
int n = Convert.ToInt32(Console.ReadLine());
for (int i = 1; i <= n; i++)
{
    for (int j = 1; j <= i; j++)
    {
        Console.Write("*");
    }
    Console.WriteLine();
}
''', [D([4], v=['*\n**\n***\n****'], y=['*****']), D([6], v=['*\n**\n***\n****\n*****\n******'], y=['*******'])], ['Dıştaki döngü satırları, içteki o satırdaki yıldızları sayar.', 'İçteki döngü `i` kadar döner: `j <= i`.', 'Her satırın sonunda boş bir `Console.WriteLine();`'])
G('us', 40, 'for kosul', 'Üs alma', 'Önce tabanı, sonra üssü (0 ya da pozitif tam sayı) al. `Math.Pow` **kullanmadan** sonucu döngüyle hesapla: `Sonuç: 243`. Sonuç **1000’den büyükse** alt satıra ayrıca **“Büyük sayı”** yazdır. Taban tam sayı, üs 0–31 arasında olmalı ve sonuç int aralığına sığmalı. Aralık dışında yalnız **“Geçersiz giriş”** yazdır.', '''
Console.Write("Taban: ");
int taban = Convert.ToInt32(Console.ReadLine());
Console.Write("Üs: ");
int us = Convert.ToInt32(Console.ReadLine());
double sonuc = 1;
for (int i = 0; i < us && i < 31; i++)
{
    sonuc *= taban;
    if (sonuc < -2147483648.0 || sonuc > 2147483647)
    {
        break;
    }
}
if (us < 0 || us > 31 || sonuc < -2147483648.0 || sonuc > 2147483647)
{
    Console.WriteLine("Geçersiz giriş");
}
else
{
    Console.WriteLine("Sonuç: " + sonuc);
    if (sonuc > 1000)
    {
        Console.WriteLine("Büyük sayı");
    }
}
''', [D([3, 5], v=['Sonuç: 243'], y=['Büyük']), D([2, 12], v=['Sonuç: 4096', 'Büyük sayı']), D([9, 0], v=['Sonuç: 1'], y=['Büyük']), D([10, 9], v=['Sonuç: 1000000000', 'Büyük sayı']), D([2, 31], v=['Geçersiz giriş'])], ['Çarpım 1’den başlar; üs 0 iken döngü hiç dönmez ve sonuç 1 kalır.', 'Ara çarpımı double ile hesapla ve int sınırlarını aşınca dur.'])

GOREV = {g['id']: g for g in G_}; assert len(GOREV) == len(G_)
SINAV = [
 ('Deneme 1', 'sicaklik sifiradek dizinot'), ('Deneme 2', 'resit gun harfsay'), ('Deneme 3', 'kdv asal enbuyuk'), ('Deneme 4', 'dakika atm palindrom'), ('Deneme 5', 'buyuk fatura loto'),
 ('Deneme 6', 'rakam maxmin urun'), ('Deneme 7', 'ciftler dogrulama tersdizi'), ('Deneme 8', 'gerisayim vki zar'), ('Deneme 9', 'ucnot basamak tkm'), ('Deneme 10', 'carpim market fibonacci'),
]
SLAYT_SINAV = [('Slayt denemesi 1', 'dortislem doviz ortustu'), ('Slayt denemesi 2', 'tekcift giris3 sesli'), ('Slayt denemesi 3', 'kar hesapmak dizide'), ('Slayt denemesi 4', 'isaret harf tahmin'), ('Slayt denemesi 5', 'aralik tekciftadet faktoriyel')]
if __name__ == '__main__': print(len(G_), sum(g['puan'] == 20 for g in G_), sum('slayt' in g for g in G_))
