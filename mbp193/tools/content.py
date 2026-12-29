"""MBP193 konu özetleri: dört sunumun sırasıyla. K(...) blokları derlemede gerçek .NET'te çalıştırılır, çıktısı oradan yazılır."""
P = lambda x: {'t': 'p', 'text': x}
H = lambda x: {'t': 'h', 'text': x}
UL = lambda *x: {'t': 'ul', 'items': list(x)}
OL = lambda *x: {'t': 'ol', 'items': list(x)}
TB = lambda head, *rows: {'t': 'table', 'head': head, 'rows': [list(r) for r in rows]}
TRAP = lambda x: {'t': 'trap', 'text': x}
TIP = lambda x: {'t': 'tip', 'text': x}
LOW = lambda x: {'t': 'low', 'text': x}
def K(kod, girdi=(), cap='', rastgele=()):
    return {'t': 'kod', 'kod': kod.strip('\n'), 'girdi': list(girdi), 'cap': cap, 'rastgele': list(rastgele)}
def KS(kod, cap=''):  # yalnız kalıp, çalışmaz
    return {'t': 'kod', 'kod': kod.strip('\n'), 'cap': cap, 'kalip': 1}

T = [
 dict(id='algo', title='Algoritma, C# ve Visual Studio', src='Sunum 12 · slayt 2–11', blocks=[
  P('**Algoritma**, bir problemi çözmek için izlenen sıralı ve mantıklı adımların tümüdür. Bir başlangıcı ve bir sonu vardır, her adımda yapılacak iş açıkça bellidir. Programlama dili değildir; dile yol gösterir.'),
  TB(['Akış şeması şekli', 'Anlamı', 'C# karşılığı'],
     ['Elips', 'Başla / Bitir', '`Main` bloğunun başı ve sonu'],
     ['Paralelkenar', 'Veri girişi', '`Console.ReadLine()`'],
     ['Dikdörtgen', 'İşlem, atama', '`sonuc = a + b;`'],
     ['Eşkenar dörtgen', 'Karar (evet / hayır)', '`if`, `switch`'],
     ['Altı dalgalı kutu', 'Ekran çıktısı', '`Console.WriteLine()`']),
  UL('**C#**: Microsoft’un geliştirdiği, nesne yönelimli, açık kaynak dil. C ve C++ dillerinden türemiştir.',
     '**Derleyici (compiler)**: Yazdığın kaynak kodu makine diline (0 ve 1) çevirir; çevirirken hataları bulup bildirir.',
     '**Visual Studio**: Kod yazma, çalıştırma, hata ayıklama ve arayüz tasarlamayı bir arada sunan geliştirme ortamı (IDE).'),
  H('Her sorunun iskeleti'),
  P('Uygulama sorularının neredeyse hepsi aynı dört adımla çözülür. Önce bunu yorum satırı olarak yaz, sonra altını doldur.'),
  K('''
// 1. Değişkenleri tanımla
int a, b, toplam;
// 2. Klavyeden al
Console.Write("1. sayı: ");
a = Convert.ToInt32(Console.ReadLine());
Console.Write("2. sayı: ");
b = Convert.ToInt32(Console.ReadLine());
// 3. Hesapla
toplam = a + b;
// 4. Ekrana yaz
Console.WriteLine("Toplam: " + toplam);
''', ['12', '30'], 'Gir → hesapla → yaz kalıbı'),
  TIP('Visual Studio’da **Konsol Uygulaması** (Console App) açılır. Kod `static void Main(string[] args)` satırının altındaki `{ }` arasına yazılır, **Ctrl + F5** ile çalıştırılır. Bu sitedeki kodlar da o iki parantezin arasına girer.'),
 ]),

 dict(id='cikti', title='Ekrana yazma, klavyeden okuma', src='Sunum 12 · slayt 12–15, 37–38', blocks=[
  P('**Metot**, belli bir işi yapan hazır kod topluluğudur. Ekran ve klavye için `Console` sınıfının metotları kullanılır.'),
  TB(['Metot', 'Ne yapar?'],
     ['`Console.Write(x)`', 'Yazar, aynı satırda kalır'],
     ['`Console.WriteLine(x)`', 'Yazar, alt satıra geçer'],
     ['`Console.ReadLine()`', 'Enter’a kadar yazılan satırı **string** olarak verir'],
     ['`Console.Read()`', 'Yalnız ilk karakteri, **sayı kodu** olarak okur'],
     ['`Console.ReadKey()`', 'Bir tuş bekler; pencere hemen kapanmasın diye sona konur']),
  K('''
Console.Write(1);
Console.Write(2);
Console.WriteLine();
Console.WriteLine(1);
Console.Write(2);
''', cap='Write ile WriteLine farkı'),
  K('''
string ad;
Console.Write("Adınızı giriniz: ");
ad = Console.ReadLine();
Console.WriteLine("Merhaba " + ad);
''', ['Ayşe'], 'Klavyeden metin almak'),
  UL('`"\\n"` alt satıra geçirir, `"\\t"` sekme bırakır.', 'Metinle değeri `+` birleştirir: `"Sonuç: " + 25`.'),
  TRAP('Slayttan ya da Word’den kopyalanan eğik tırnak (“ ”) hata verir. Klavyedeki düz tırnağı (`"`) kullan.'),
 ]),

 dict(id='degisken', title='Değişkenler ve türleri', src='Sunum 12 · slayt 16–23', blocks=[
  P('**Değişken**, bellekte değer tutan adı olan bir kutudur. Önce türü, sonra adı yazılır: `int yas = 20;` Aynı türden birkaçı virgülle ayrılır: `int a, b, c;`'),
  TB(['Tür', 'Ne tutar?', 'Boyut', 'Örnek'],
     ['`int`', 'Tam sayı (yaklaşık ±2,1 milyar)', '4 bayt', '`int sayi = 5;`'],
     ['`float`', 'Ondalıklı sayı', '4 bayt', '`float x = 5.9f;`'],
     ['`double`', 'Ondalıklı sayı, daha hassas', '8 bayt', '`double x = 5.9;`'],
     ['`decimal`', 'Ondalıklı sayı, para için', '16 bayt', '`decimal x = 5.9m;`'],
     ['`string`', 'Metin', 'değişir', '`string s = "Ali";`'],
     ['`char`', 'Tek karakter', '2 bayt', "`char c = 'a';`"],
     ['`bool`', 'Doğru / yanlış', '1 bayt', '`bool b = true;`']),
  TRAP('Slaytta `float sayi = 5,9;` yazıyor ama bu satır derlenmez. **Kodun içinde** ondalık ayırıcı noktadır ve float `f`, decimal `m` ister: `5.9f`, `5.9m`.'),
  TIP('Klavyeden girerken tam tersi: Türkçe Windows’ta ondalık sayı **virgülle** yazılır (`7,5`). Noktayla `7.5` yazarsan program onu 75 okur. Ekrana da 7,5 diye yazılır.'),
  K('''
int a = 4, b = 5, c = 6;
double d = 7.5;
Console.WriteLine(a);
Console.WriteLine(b);
Console.WriteLine(c);
Console.WriteLine(d);
''', cap='Dört sayı, alt alta'),
  H('Ad verme kuralları'),
  UL('C# büyük/küçük harfe duyarlıdır: `deneme` ile `Deneme` farklıdır.', 'Rakamla başlayamaz: `sayi1` olur, `1sayi` olmaz.', 'Boşluk olmaz. Birden çok kelimede **camelCase**: `ogrenciNotu`.', 'Türkçe karakter önerilmez; ad işini anlatmalı.'),
  TRAP('Tanımlanan değişkene değer vermeden okumak derleme hatasıdır. Toplam ve sayaçlara baştan `0`, çarpıma `1` ver.'),
 ]),

 dict(id='islem', title='Operatörler ve açıklama satırı', src='Sunum 12 · slayt 24–33', blocks=[
  TB(['Operatör', 'İş', 'Örnek', 'Sonuç'],
     ['`+`', 'Sayılarda toplama', '`4 + 5`', '9'], ['`+`', 'Metinde birleştirme', '`"Sonuc:" + 25`', 'Sonuc:25'],
     ['`-`  `*`', 'Çıkarma, çarpma', '`8 - 4`, `4 * 5`', '4, 20'],
     ['`/`', 'Bölme', '`9 / 3`', '3'], ['`%`', 'Mod: bölümden **kalan**', '`9 % 5`', '4']),
  P('**Öncelik**: parantez → `*  /  %` (soldan sağa) → `+  -`.'),
  K('''
Console.WriteLine(8 * 2 / 4 + 1);
Console.WriteLine((5 + 4) / 3);
Console.WriteLine(8 % 2 + 1);
Console.WriteLine(8 * 2 % 5);
''', cap='Slayttaki öncelik örnekleri'),
  TRAP('İki `int` bölünürse sonuç da `int` olur, ondalık kısım **atılır**: `7 / 2` → 3. Ondalıklı sonuç için sayılardan biri double olmalı: `7 / 2.0` → 3,5.'),
  K('''
int a = 7, b = 2;
Console.WriteLine(a / b);
Console.WriteLine((double)a / b);
Console.WriteLine("Toplam: " + a + b);
Console.WriteLine("Toplam: " + (a + b));
''', cap='Bölme ve metinle toplama tuzağı'),
  H('Sınavlık kalıplar'),
  TB(['İstenen', 'Yazılışı'],
     ['Sayının %20’si', '`sayi * 20 / 100` ya da `sayi * 0.20`'],
     ['%30 kârla satış', '`alis + alis * 30 / 100`'],
     ['Dikdörtgen', 'alan `a * b`, çevre `2 * (a + b)`'],
     ['Daire', 'alan `Math.PI * r * r`, çevre `2 * Math.PI * r`'],
     ['Son basamak / kalan basamaklar', '`sayi % 10` / `sayi / 10`'],
     ['Çift mi?', '`sayi % 2 == 0`']),
  P('**Açıklama satırı** çalışmaz, kodu anlatır: tek satır için `//`, birden çok satır için `/* ... */`.'),
 ]),

 dict(id='donusum', title='Tür dönüşümleri', src='Sunum 12 · slayt 34–38', blocks=[
  P('`Console.ReadLine()` her zaman **string** verir. Sayıyla işlem yapmak için önce çevirmek gerekir.'),
  TB(['Hedef', 'Convert ile', 'Parse ile'],
     ['int', '`Convert.ToInt32(x)`', '`int.Parse(x)`'], ['double', '`Convert.ToDouble(x)`', '`double.Parse(x)`'], ['decimal', '`Convert.ToDecimal(x)`', '`decimal.Parse(x)`'],
     ['char', '`Convert.ToChar(x)`', '`char.Parse(x)`'], ['bool', '`Convert.ToBoolean(x)`', '`bool.Parse(x)`'], ['string', '`Convert.ToString(x)`', '`x.ToString()`']),
  K('''
string a = "1";
string b = "2";
Console.WriteLine(a + b);
int x = Convert.ToInt32(a);
int y = int.Parse(b);
Console.WriteLine(x + y);
''', cap='Metinde + birleştirir, sayıda toplar'),
  K('''
Console.WriteLine("Lütfen sınav notunu giriniz:");
int not1 = Convert.ToInt32(Console.ReadLine());
Console.WriteLine("Notun 5 fazlası: " + (not1 + 5));
''', ['70'], 'Klavyeden sayı almak'),
  TIP('Ezberlenecek satır budur: `int sayi = Convert.ToInt32(Console.ReadLine());` Ondalık girilecekse `double sayi = Convert.ToDouble(Console.ReadLine());`'),
  TRAP('Slayttaki `Convert.ToInt16` yalnız 32.767’ye kadar çalışır, büyük sayıda program çöker. `ToInt32` kullan.'),
  TRAP('`(int)7.9` ondalığı **atar** (7), `Convert.ToInt32(7.9)` **yuvarlar** (8). `(int)"5"` ise hiç derlenmez.'),
 ]),

 dict(id='kosul', title='if – else ve koşullar', src='Sunum 12 · slayt 39–50', blocks=[
  TB(['İlişkisel', 'Anlamı', 'Mantıksal', 'Anlamı'],
     ['`==`', 'eşit', '`&&`', 've: ikisi de doğru olmalı'], ['`!=`', 'eşit değil', '`||`', 'veya: biri yeter'],
     ['`<`  `>`', 'küçük, büyük', '`!`', 'değil: tersine çevirir'], ['`<=`  `>=`', 'küçük eşit, büyük eşit', '', '']),
  KS('''
if (koşul1)
{
    // koşul1 doğruysa
}
else if (koşul2)
{
    // koşul1 yanlış, koşul2 doğruysa
}
else
{
    // hiçbiri doğru değilse
}
''', 'Yazım kalıbı'),
  K('''
Console.Write("Bir sayı giriniz: ");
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
''', ['-4'], 'Pozitif, negatif, sıfır'),
  K('''
Console.Write("Sayı: ");
int x = Convert.ToInt32(Console.ReadLine());
if (x >= 0 && x <= 100)
    Console.WriteLine("Doğru");
else
    Console.WriteLine("Yanlış");
''', ['100'], 'Aralık kontrolü (0 ve 100 dahil)'),
  TRAP('Karşılaştırma `==`, atama `=` ile yapılır. `if (x = 5)` derlenmez. Matematikteki `0 < x < 100` de yazılmaz: `x > 0 && x < 100`.'),
  TRAP('`if (koşul);` satırının sonuna `;` koyarsan if boşa biter, altındaki blok **her zaman** çalışır.'),
  TIP('Aralık sorularını (harf notu, kademeli ücret) **büyükten küçüğe** sırala: `if (ort >= 80) … else if (ort >= 70) … else if (ort >= 60) … else`. Böylece üst sınırı yazmana gerek kalmaz.'),
  P('Tek satırlık gövdede `{ }` zorunlu değildir; iki satır olduğunda zorunludur. Sınavda hep parantez kullanmak daha güvenlidir.'),
 ]),

 dict(id='switch', title='switch – case', src='Sunum 13 · slayt 2–5', blocks=[
  P('Tek bir değişkenin **belirli değerlerine** göre dallanırken `if` zinciri yerine kullanılır. Menü soruları için idealdir.'),
  UL('`case`: beklenen değer. Eşleşen case’in altı çalışır.', '`break`: switch’ten çıkarır; aynı gövdeyi paylaşan etiketler arasına yazılmaz. Metottan return ile de çıkılabilir.', '`default`: hiçbiri tutmazsa çalışır, `else` gibidir.'),
  K('''
Console.Write("1. sayı: ");
int s1 = Convert.ToInt32(Console.ReadLine());
Console.Write("2. sayı: ");
int s2 = Convert.ToInt32(Console.ReadLine());
Console.WriteLine("1.Toplama 2.Çıkarma 3.Çarpma 4.Bölme");
Console.Write("İşlem: ");
int islem = Convert.ToInt32(Console.ReadLine());

switch (islem)
{
    case 1:
        Console.WriteLine(s1 + s2);
        break;
    case 2:
        Console.WriteLine(s1 - s2);
        break;
    case 3:
        Console.WriteLine(s1 * s2);
        break;
    case 4:
        Console.WriteLine((double)s1 / s2);
        break;
    default:
        Console.WriteLine("Hatalı giriş");
        break;
}
''', ['9', '2', '4'], 'Dört işlem'),
  K('''
int ay = 1;
switch (ay)
{
    case 12:
    case 1:
    case 2:
        Console.WriteLine("Kış");
        break;
    default:
        Console.WriteLine("Kış değil");
        break;
}
''', cap='Aynı işi yapan case’ler alt alta yazılır'),
  TRAP('case değeri değişkenle aynı türden olur: `int` için `case 1:`, `string` için `case "Pzt":`, `char` için `case \'+\':`. case satırı `;` ile değil `:` ile biter.'),
  TRAP('case aralık kontrolü için uygun değildir. "50’den büyükse" gibi sorularda `if` kullan.'),
 ]),

 dict(id='for', title='Artırma, for döngüsü, break – continue', src='Sunum 13 · slayt 6–18', blocks=[
  TB(['Artırma (üçü aynı)', 'Azaltma (üçü aynı)'], ['`sayi = sayi + 1;`', '`sayi = sayi - 1;`'], ['`sayi += 1;`', '`sayi -= 1;`'], ['`sayi++;`', '`sayi--;`']),
  P('Döngü, tekrar eden işi yaptırır. **Kaç kez döneceği belliyse** `for` kullanılır. Üç bölümü `;` ile ayrılır:'),
  KS('''
for (int i = 0; i < 10; i++)
{
    // başlangıç ; koşul ; her turdan sonra
}
'''),
  K('''
for (int i = 0; i <= 10; i++)
{
    Console.Write(i + " ");
}
''', cap='0’dan 10’a kadar (10 dahil)'),
  K('''
int toplam = 0;
for (int i = 0; i <= 10; i++)
{
    toplam = toplam + i;
}
Console.WriteLine(toplam);
''', cap='Toplam kalıbı: dışarıda 0, içeride ekle, sonda yaz'),
  K('''
int cift = 0, tek = 0;
Console.Write("Kaç sayı gireceksiniz? ");
int adet = Convert.ToInt32(Console.ReadLine());
for (int i = 1; i <= adet; i++)
{
    Console.Write(i + ". sayı: ");
    int sayi = Convert.ToInt32(Console.ReadLine());
    if (sayi % 2 == 0)
        cift++;
    else
        tek++;
}
Console.WriteLine("Tek: " + tek);
Console.WriteLine("Çift: " + cift);
''', ['4', '3', '8', '5', '7'], 'Sayaç kalıbı: tek ve çift adedi'),
  TRAP('`i < 10` on kez döner (0–9), `i <= 10` on bir kez (0–10). Soruda "dahil" yazıp yazmadığına bak.'),
  TRAP('Toplam ya da sayaç döngünün **içinde** tanımlanırsa her turda sıfırlanır. Dışarıda tanımla, sonucu da döngüden sonra yaz.'),
  H('break ve continue'),
  K('''
for (int i = 1; i <= 10; i++)
{
    if (i == 3) continue; // yalnız bu turu atla
    if (i == 6) break;    // döngüyü bitir
    Console.Write(i + " ");
}
''', cap='break bitirir, continue sıradaki tura geçer'),
  P('`Thread.Sleep(1000);` programı 1000 milisaniye (1 saniye) bekletir. Uzun yazılışı `System.Threading.Thread.Sleep(1000);` her projede çalışır.'),
 ]),

 dict(id='while', title='while ve do – while', src='Sunum 13 · slayt 19–24, Sunum 14 · slayt 3–6', blocks=[
  P('**Kaç kez döneceği belli değilse** (0 girilene kadar, doğru bilene kadar, çıkış seçilene kadar) `while` ya da `do – while` kullanılır.'),
  TB(['', '`while`', '`do – while`'], ['Koşula ne zaman bakar?', 'Girmeden önce', 'Turun sonunda'], ['En az kaç kez çalışır?', '0', '**1**'], ['Yazımı', '`while (koşul) { }`', '`do { } while (koşul);`']),
  K('''
int i = 0;
while (i <= 10)
{
    Console.Write(i + " ");
    i++;
}
''', cap='for’daki üç bölüm while’da ayrı satırlardadır'),
  K('''
Console.Write("Sayı: ");
int sayi = Convert.ToInt32(Console.ReadLine());
int sonuc = 1;
while (sayi > 1)
{
    sonuc *= sayi;
    sayi--;
}
Console.WriteLine("Sonuç: " + sonuc);
''', ['5'], 'Faktöriyel: çarpım 1’den başlar'),
  K('''
int secim = 0;
while (secim != 3)
{
    Console.WriteLine("1-Dolar 2-Euro 3-Çıkış");
    Console.Write("Seçiminiz: ");
    secim = Convert.ToInt32(Console.ReadLine());
    if (secim == 1)
        Console.WriteLine("Dolar kuru: 33,20 TL");
    else if (secim == 2)
        Console.WriteLine("Euro kuru: 36,50 TL");
    else if (secim == 3)
        Console.WriteLine("Çıkılıyor...");
    else
        Console.WriteLine("Geçersiz seçim!");
}
''', ['1', '5', '3'], 'Menü kalıbı: çıkış seçilene kadar'),
  K('''
int hak = 3;
string sifre;
do
{
    Console.Write("Şifre: ");
    sifre = Console.ReadLine();
    if (sifre == "1234")
    {
        Console.WriteLine("Giriş başarılı");
        break;
    }
    hak--;
    Console.WriteLine("Hatalı. Kalan hak: " + hak);
} while (hak > 0);

if (hak == 0)
    Console.WriteLine("Hesap kilitlendi");
''', ['abc', '1234'], 'Hak kalıbı: 3 yanlışta kilitle'),
  TRAP('Döngünün içinde koşulu değiştiren satır (`i++`, yeni `ReadLine`) yoksa döngü **sonsuza** girer.'),
  TRAP('`do { } while (koşul);` sonunda `;` ister, `while (koşul)` satırı ise istemez. `do` içinde kullanılıp koşulda sorulan değişken dışarıda tanımlanmalı.'),
 ]),

 dict(id='random', title='Rastgele sayı ve tahmin oyunu', src='Sunum 14 · slayt 2, 7–8', blocks=[
  TB(['Yazılışı', 'Ürettiği aralık'], ['`rnd.Next()`', '0 ve üzeri herhangi bir tam sayı'], ['`rnd.Next(50)`', '0 – 49 (50 dahil **değil**)'], ['`rnd.Next(10, 100)`', '10 – 99 (100 dahil **değil**)'], ['`rnd.Next(1, 7)`', '1 – 6: zar'], ['`rnd.Next(0, 101)`', '0 – 100 (100 dahil)']),
  K('''
Random rnd = new Random();
int zar = rnd.Next(1, 7);
Console.WriteLine("Zar: " + zar);
''', cap='Zar atmak', rastgele=[4]),
  K('''
Random rnd = new Random();
int tutulan = rnd.Next(1, 50);
int tahmin, sayac = 0;
do
{
    Console.Write("Tahmin: ");
    tahmin = Convert.ToInt32(Console.ReadLine());
    sayac++;
    if (tahmin > tutulan)
        Console.WriteLine("Daha küçük değer giriniz");
    else if (tahmin < tutulan)
        Console.WriteLine("Daha büyük değer giriniz");
} while (tahmin != tutulan);
Console.WriteLine("Tebrikler, " + sayac + ". denemede buldunuz");
''', ['25', '40', '32'], 'Sayı tahmin oyunu', [32]),
  TRAP('Üst sınır hiçbir zaman gelmez. "1–100 arası, 100 dahil" için `Next(1, 101)` yaz.'),
  TRAP('`new Random()` döngünün dışında **bir kez** yazılır, içeride yalnız `Next` çağrılır. Tutulan sayı da döngüden önce üretilir; yoksa her tahminde değişir.'),
 ]),

 dict(id='dizi', title='Diziler', src='Sunum 14 · slayt 9–18, 22', blocks=[
  P('**Dizi**, aynı türden çok sayıda değeri tek ad altında tutar. Elemanlara **indeks** ile ulaşılır ve indeks **0’dan** başlar.'),
  TB(['İş', 'Yazılışı'], ['Boyunu vererek tanımla', '`int[] sayilar = new int[5];`'], ['Değerleriyle tanımla', '`int[] sayilar = { 1, 4, 5 };`'], ['Eleman yaz / oku', '`sayilar[0] = 10;`  `int x = sayilar[0];`'], ['Eleman sayısı', '`sayilar.Length`'], ['Son eleman', '`sayilar[sayilar.Length - 1]`'], ['Sırala (küçük → büyük, A → Z)', '`Array.Sort(sayilar);`'], ['Ters çevir', '`Array.Reverse(sayilar);`'], ['Temizle (dizi, başlangıç indeksi, adet)', '`Array.Clear(sayilar, 1, 2);`']),
  K('''
int[] sayilar = new int[3];
for (int i = 0; i < sayilar.Length; i++)
{
    Console.Write((i + 1) + ". sayı: ");
    sayilar[i] = Convert.ToInt32(Console.ReadLine());
}
Console.WriteLine("İlk: " + sayilar[0]);
Console.WriteLine("Son: " + sayilar[sayilar.Length - 1]);
''', ['15', '27', '8'], 'Diziyi klavyeden doldurmak'),
  K('''
int[] sayilar = { 1, 2, 5, 0, 9, 7, 7, 7, 5 };
int adet = 0;
Console.Write("Aranan: ");
int aranan = Convert.ToInt32(Console.ReadLine());
for (int i = 0; i < sayilar.Length; i++)
{
    if (sayilar[i] == aranan)
        adet++;
}
if (adet == 0)
    Console.WriteLine("Dizide yok");
else
    Console.WriteLine(adet + " adet var");
''', ['7'], 'Arama kalıbı: bulduğunu say, sonra karar ver'),
  K('''
int[] d = { 12, 45, 7, 30 };
int enBuyuk = d[0];
for (int i = 1; i < d.Length; i++)
{
    if (d[i] > enBuyuk)
        enBuyuk = d[i];
}
Console.WriteLine("En büyük: " + enBuyuk);
''', cap='En büyük kalıbı: ilk elemanla başla'),
  K('''
int[] dizi = { 50, 63, 64, 75 };
Array.Clear(dizi, 1, 2);
Console.WriteLine(dizi[0] + " " + dizi[1] + " " + dizi[2] + " " + dizi[3]);
string[] iller = { "rize", "aydın", "muğla", "izmir" };
Array.Sort(iller);
Console.WriteLine(iller[0] + " " + iller[3]);
Array.Reverse(iller);
Console.WriteLine(iller[0] + " " + iller[3]);
''', cap='Clear, Sort, Reverse'),
  TRAP('5 elemanlı dizinin indeksleri 0–4’tür. `i <= dizi.Length` son turda dizinin dışına çıkar ve program çöker; `i < dizi.Length` yaz.'),
  TRAP('En büyüğü ararken `int enBuyuk = 0;` ile başlarsan bütün sayılar eksi olduğunda sonuç yanlış çıkar. `d[0]` ile başla.'),
 ]),

 dict(id='foreach', title='foreach ve metin üzerinde gezinme', src='Sunum 14 · slayt 19–22, Sunum 15', blocks=[
  P('`foreach`, dizinin elemanlarını baştan sona **sırayla** verir; indeksle uğraşılmaz. Yalnız okumak içindir: elemanı değiştirmek ya da indeksi bilmek gerekiyorsa `for` kullan.'),
  K('''
int[] sayilar = { 1, 5, 6 };
int sonuc = 1;
foreach (int x in sayilar)
{
    sonuc = sonuc * x;
}
Console.WriteLine("Sonuç: " + sonuc);
''', cap='Dizideki sayıların çarpımı'),
  P('**Metin de karakter dizisidir**: `foreach (char c in metin)` harfleri tek tek verir, `metin[0]` ilk harf, `metin.Length` harf sayısıdır.'),
  K('''
char[] sesliler = { 'a', 'e', 'ı', 'i', 'o', 'ö', 'u', 'ü' };
Console.Write("Cümle: ");
string metin = Console.ReadLine().ToLower();
int sayac = 0;
foreach (char harf in metin)
{
    foreach (char s in sesliler)
    {
        if (harf == s)
            sayac++;
    }
}
Console.WriteLine("Sesli harf: " + sayac);
''', ['Merhaba Dünya'], 'Sesli harf sayısı (iç içe foreach)'),
  K('''
int[] sayilar = new int[4];
int toplam = 0;
for (int i = 0; i < sayilar.Length; i++)
{
    Console.Write("Sayı: ");
    sayilar[i] = Convert.ToInt32(Console.ReadLine());
    toplam += sayilar[i];
}
double ortalama = (double)toplam / sayilar.Length;
Console.WriteLine("Ortalama: " + ortalama);
foreach (int x in sayilar)
{
    if (x > ortalama)
        Console.WriteLine(x);
}
''', ['10', '20', '30', '45'], 'Ortalamanın üstündekiler: önce hepsini al, sonra ikinci kez gez'),
  TRAP('Slaytta ortalama `int` tutulmuş; ondalık kısmı atar. `(double)toplam / sayilar.Length` doğru sonucu verir.'),
  TRAP('Ortalama, sayılar bitmeden bilinemez. Bu yüzden sayıları diziye alıp ortalamadan **sonra** ikinci bir döngüyle karşılaştırman gerekir.'),
  TIP('Slayttaki sesli harf çözümü büyük harfleri saymaz. Metni önce `.ToLower()` ile küçült.'),
 ]),
]

TRAPS = [
 dict(topic='donusum', t='Console.ReadLine() metin verir. Sayısal toplama için girdiyi sayıya çevir. Tam sayılarda örneğin Convert.ToInt32 veya int.Parse kullanabilirsin.'),
 dict(topic='islem', t='`int / int` ondalığı atar: `7 / 2` → 3. Ortalama ve oran sorularında `double` kullan.'),
 dict(topic='degisken', t='Kodda ondalık **nokta** (`7.5`), klavyeden girişte **virgül** (`7,5`).'),
 dict(topic='kosul', t='Eşitlik `==`, atama `=`. Aralık `x >= 0 && x <= 100` diye yazılır.'),
 dict(topic='kosul', t='`if (...)`, `for (...)` ve `while (...)` satırının sonuna `;` konmaz.'),
 dict(topic='switch', t='Birden çok case aynı gövdeyi paylaşabilir. Gövdenin sonunda genellikle break kullanılır. Metottan return ile çıkmak da mümkündür.'),
 dict(topic='for', t='"Dahil" ifadesine bak: `i < 10` ile `i <= 10` farklı sayıda döner.'),
 dict(topic='for', t='Toplam ve sayaç döngüden **önce** tanımlanır, sonuç döngüden **sonra** yazılır.'),
 dict(topic='while', t='Koşulu değiştiren satır unutulursa döngü sonsuza girer.'),
 dict(topic='while', t='`do – while` en az bir kez çalışır ve sonunda `;` vardır.'),
 dict(topic='random', t='`Next(1, 7)` 1–6 verir: üst sınır dahil değildir.'),
 dict(topic='dizi', t='Dizi indeksi 0’dan başlar, son indeks `Length - 1`’dir.'),
 dict(topic='foreach', t='Metnin içinde gezerken tek harf `char` türündedir ve tek tırnakla karşılaştırılır.'),
 dict(topic='islem', t='`"Toplam: " + a + b` sayıları yan yana yazar; parantez koy: `(a + b)`.'),
]
