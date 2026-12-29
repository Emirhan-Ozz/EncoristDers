"""MBP205 finali: tanım, tasarım deseni ve kod yazma soruları (yazili.py'nin listelerine ekler).
Genel sınav = tahtadaki 8 başlığın her birinden bir soru: 1 desen (20) + 5 tanım (8) + 2 kod (20) = 20 + 40 + 40.
Desenlerin ve Spring'in kodu sorulmaz, tanımı sorulur.
Kod sorusu (kod()): anahtarlar düzenli ifadedir, ağırlıkların toplamı 20. Hocanın puanlaması: vizede 15 puanlık kalıtım
sorusunda extends 10, içerik 5 puandı; burada da puanın çoğu anahtar kelimelerden gelir."""
import re
from yazili import S, SLOTS, q

SLOTS.update({0: 'Dört temel prensip', 8: 'Generic sınıflar', 9: 'Exception handling', 10: 'List, HashSet, HashMap', 11: 'Spring, Spring Boot ve MVC', 12: 'Tasarım desenleri'})

def kod(slot, id, soru, keys, cevap, kod, out=None):
    assert abs(sum(k[2] for k in keys) - 20) < 1e-9, id
    for k in keys: [re.compile(r) for r in k[1]]
    S.append({'slot': slot, 'id': id, 'q': soru, 'tur': 'kod', 'puan': 20, 'keys': [{'k': k[0], 're': k[1], 'w': k[2]} for k in keys],
              'cevap': cevap, 'kod': kod.strip('\n'), 'out': out})

# ======================================================================= anlatma
q(7, 'kargo1', 'Standart ve hızlı kargoları olan bir şirket için sistem tasarlıyorsunuz. Neyi soyut sınıf, neyi arayüz yaparsınız? Nedenleriyle açıklayınız.',
  [('Soyut sınıf: Gonderi (ortak alanlar ve kod)', ['gonderi', 'soyut sinif', 'abstract'], 2.5),
   ('Ortak bilgiler: takip no, ağırlık, ücret', ['takip', 'agirlik', 'ortak'], 1.5),
   ('Arayüz: sigortalanabilir / teslim edilebilir (yetenek)', ['arayuz', 'interface', 'sigortalanabilir', 'teslim edilebilir'], 2.5),
   ('Standart ve hızlı kargo extends ile türer', ['extends', 'kalitim', 'miras', 'turer'], 2),
   ('Ücret hesaplama türe göre değişir (override)', ['ucret hesap', 'ucrethesapla', 'override', 'farkli hesap', 'kendi hesab'], 1.5)],
  ['**Soyut sınıf: `Gonderi`.** Bütün kargoların takip numarası, ağırlığı ve ücreti ortaktır; bu alanlar bir kez burada yazılır. "Gönderi" tek başına üretilmez, kargo ya standart ya hızlıdır; bu yüzden soyuttur.',
   '**Arayüzler: `Sigortalanabilir`, `TeslimEdilebilir`.** Bunlar ortak veri değil **yetenek** bildirir. İleride kargo olmayan bir sınıf da sigortalanabilir.',
   '`StandartKargo` ve `HizliKargo`, `extends Gonderi` ile türer. `ucretHesapla()` soyut metottur, her tür kendi hesabını **override** ederek yazar.'],
  '''interface TeslimEdilebilir { void teslimEt(); }
abstract class Gonderi implements TeslimEdilebilir {
    protected double agirlik;
    public Gonderi(double agirlik) { this.agirlik = agirlik; }
    public abstract double ucretHesapla();
}
class StandartKargo extends Gonderi {
    public StandartKargo(double agirlik) { super(agirlik); }
    @Override public double ucretHesapla() { return agirlik * 25; }
    @Override public void teslimEt() { System.out.println("Standart kargo teslim edildi."); }
}
public class Main {
    public static void main(String[] args) {
        Gonderi g = new StandartKargo(4);
        System.out.println(g.ucretHesapla());
        g.teslimEt();
    }
}''', '100.0\nStandart kargo teslim edildi.')

q(0, 'ntp1', 'Nesne tabanlı programlamanın dört temel prensibini birer cümleyle açıklayınız ve her birine Java\'dan kısa bir örnek veriniz.',
  [('Kalıtım: üst sınıfın özelliklerini miras alma (extends)', ['kalitim', 'miras', 'extends', 'inheritance'], 2),
   ('Kapsülleme: veriyi private yapıp getter / setter ile erişim', ['kapsulleme', 'private', 'getter', 'encapsulation'], 2),
   ('Soyutlama: ne yaptığını gösterip nasıl yaptığını gizleme', ['soyutlama', 'abstraction', 'nasil yaptigi'], 2),
   ('Çok biçimlilik: aynı çağrı, farklı davranış', ['cok bicimlilik', 'polimorfizm', 'polymorphism', 'farkli davran'], 2),
   ('Her birine örnek (Hayvan–Kedi, bakiye...)', ['hayvan', 'kedi', 'bakiye', 'ornegin', 'mesela', 'ornek'], 2)],
  ['• **Kalıtım:** alt sınıf, üst sınıfın alan ve metotlarını **miras alır**: `class Kedi extends Hayvan`. • **Kapsülleme:** veri `private` yapılır, erişim **getter / setter** ile verilir: `private int bakiye;`. • **Soyutlama:** **ne** yapıldığı gösterilir, **nasıl** yapıldığı gizlenir: `abstract class` ve `interface`. • **Çok biçimlilik:** aynı çağrı farklı nesnelerde **farklı davranır**: `Hayvan h = new Kedi(); h.ses();`'],
  '''abstract class Hayvan {                       // soyutlama
    private String isim;                      // kapsülleme
    public Hayvan(String isim) { this.isim = isim; }
    public String getIsim() { return isim; }
    public abstract String ses();
}
class Kedi extends Hayvan {                   // kalıtım
    public Kedi() { super("Tekir"); }
    public String ses() { return "Miyav"; }
}
public class Main {
    public static void main(String[] args) {
        Hayvan h = new Kedi();                // çok biçimlilik
        System.out.println(h.getIsim() + " : " + h.ses());
    }
}''', 'Tekir : Miyav')

q(7, 'uml2', 'Bir sınıfın UML kutusunu çiziniz ya da tarif ediniz: `private` bir `bakiye` alanı ve `public` bir `paraCek` metodu olsun. Kalıtım ve arayüz uygulama okları nasıl çizilir?',
  [('Kutu üç bölüm: ad, özellikler, metotlar', ['uc bolum', 'uce ayri', 'ad ozellik', 'sinif adi', 'ustte', 'ortada', 'altta'], 2.5),
   ('Eksi: private alan (- bakiye : int)', ['eksi', 'bakiye int', 'private'], 2),
   ('Artı: public metot (+ paraCek)', ['arti', 'paracek', 'public'], 2),
   ('Kalıtım: düz çizgi + içi boş üçgen', ['duz cizgi', 'bos ucgen', 'ici bos'], 2),
   ('Arayüz: kesikli çizgi + içi boş üçgen', ['kesikli'], 1.5)],
  ['Sınıf kutusu **üç bölümdür**: üstte **sınıf adı** (`Hesap`), ortada **özellikler** (`- bakiye : int`), altta **metotlar** (`+ paraCek(miktar : int) : void`). `-` **private**, `+` **public**, `#` protected demektir; tip, iki noktadan sonra yazılır.',
   '**Kalıtım** alt sınıftan üst sınıfa **düz çizgi + içi boş üçgen** ile, **arayüz uygulama** sınıftan arayüze **kesikli çizgi + içi boş üçgen** ile çizilir.'],
  '''class Hesap {                              // Hesap
    private int bakiye = 100;             // - bakiye : int
    public void paraCek(int miktar) {     // + paraCek(miktar : int) : void
        if (miktar <= bakiye) bakiye -= miktar;
        System.out.println(bakiye);
    }
}
public class Main {
    public static void main(String[] args) {
        new Hesap().paraCek(30);
    }
}''', '70')

q(7, 'uml3', 'UML\'de aggregation ile composition arasındaki fark nedir? Nasıl çizilirler? Birer örnek veriniz.',
  [('İkisi de parça–bütün ilişkisi', ['parca', 'butun'], 2),
   ('Aggregation: zayıf bağ, bütün yok olsa da parça kalır', ['zayif', 'kalir', 'surdur', 'varligini', 'bagimsiz'], 2.5),
   ('Composition: güçlü bağ, bütün yok olunca parça da yok olur', ['guclu', 'yok olur', 'beraber yok', 'birlikte yok'], 2.5),
   ('Çizim: içi boş elmas / içi dolu elmas', ['elmas'], 1.5),
   ('Örnek: araba–tekerlek, insan–kalp', ['tekerlek', 'kalp', 'araba', 'insan', 'oda', 'ornegin'], 1.5)],
  ['İkisi de **parça–bütün** ilişkisidir; fark bağın gücündedir.',
   '• **Aggregation:** **zayıf** bağdır, bütün yok olsa da parça **kalır**. **İçi boş elmasla** çizilir. Örnek: araba–tekerlek. • **Composition:** **güçlü** bağdır, bütün yok olunca parça da **yok olur**. **İçi dolu elmasla** çizilir. Örnek: insan–kalp.',
   'Elmas, bütün olan sınıfın tarafına konur.'],
  '''class Kalp { }
class Insan {
    private Kalp kalp = new Kalp();                       // composition: içeride üretilir
}
class Tekerlek { }
class Araba {
    private Tekerlek tekerlek;
    public Araba(Tekerlek t) { tekerlek = t; }            // aggregation: dışarıdan gelir
}
public class Main {
    public static void main(String[] args) {
        Tekerlek t = new Tekerlek();
        Araba a = new Araba(t);
        a = null;                                         // araba gitti, tekerlek duruyor
        System.out.println(t != null);
    }
}''', 'true')

q(7, 'uml4', '"is-a" ve "has-a" ilişkileri ne demektir? UML\'de nasıl çizilir, Java\'da nasıl yazılır? Birer örnek veriniz.',
  [('is-a: kalıtım, "bir ...dır"', ['kalitim', 'extends', 'miras'], 2.5),
   ('is-a çizimi: düz çizgi + içi boş üçgen', ['ucgen'], 2),
   ('has-a: sahiplik, sınıfın içinde başka sınıftan alan', ['sahip', 'alan', 'icinde'], 2.5),
   ('has-a çizimi: ok (association)', ['ok ile', 'duz ok', 'acik ok', 'association', 'baglanti'], 1.5),
   ('Örnek: Kedi–Hayvan, Müşteri–Hesap', ['kedi', 'hayvan', 'musteri', 'hesap', 'karakter', 'random', 'araba'], 1.5)],
  ['• **is-a (kalıtım):** "Kedi **bir** Hayvandır". Java\'da `extends` ile yazılır, UML\'de alt sınıftan üst sınıfa **düz çizgi + içi boş üçgen** ile çizilir. • **has-a (sahiplik):** "Müşterinin bir hesabı **vardır**". Java\'da sınıfın **içinde** başka sınıf tipinde bir **alan** olarak yazılır, UML\'de **ok ile** çizilir (association / bağlantı).'],
  '''class Hayvan { }
class Kedi extends Hayvan { }             // is-a
class Hesap { int bakiye = 100; }
class Musteri {
    Hesap hesap = new Hesap();            // has-a
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Kedi() instanceof Hayvan);
        System.out.println(new Musteri().hesap.bakiye);
    }
}''', 'true\n100')

q(8, 'gen1', 'Generic (jenerik) sınıf nedir, neden kullanılır? Bir örnekle açıklayınız.',
  [('Tipi parametre olarak alan sınıf', ['tip parametre', 'tipi parametre', 'tipi sonradan', 'tur parametre', 'parametre olarak', 'farkli tip', 'her tip'], 3),
   ('Kod tekrarını azaltır', ['tekrar', 'tek sinif', 'ayni kod'], 2),
   ('Tip güvenliği: hata derlemede çıkar', ['tip guven', 'derleme', 'yanlis tip', 'guvenli'], 2),
   ('Kullanım: Kutu<Integer>, Kutu<String>', ['integer', 'string', 'arraylist'], 1.5),
   ('Örnek sınıf (Kutu<T>, Kitap<T>)', ['kutu', 'kitap', 'class'], 1.5)],
  ['**Generic sınıf**, kullanacağı tipi **parametre olarak** alan sınıftır. Tip yerine `<T>` yazılır, gerçek tip nesne oluşturulurken verilir: `Kutu<Integer>`, `Kutu<String>`.',
   '**Neden?** Generic olmasaydı sayı için `IntKutu`, kelime için `StringKutu` gibi aynı kodu tekrar yazardık. Ayrıca **tip güvenliği** sağlar: `Kutu<Integer>` içine kelime koymak derleme hatası verir. İlkel tip kullanılamaz (`int` yerine `Integer`).'],
  '''class Kitap<T> {
    private T icerik;
    public Kitap(T icerik) { this.icerik = icerik; }
    public T getIcerik() { return icerik; }
}
public class Main {
    public static void main(String[] args) {
        Kitap<String> a = new Kitap<>("Roman");
        Kitap<Integer> b = new Kitap<>(2026);
        System.out.println(a.getIcerik() + " " + b.getIcerik());
    }
}''', 'Roman 2026')

q(8, 'gen2', '`class Kutu<T>` tanımındaki `T` nedir? `Kutu<Integer>` içine metin konursa ne olur, neden `Kutu<int>` yazılamaz? Açıklayınız.',
  [('T: tip parametresi, yerine gerçek tip gelir', ['tip parametre', 'tipi parametre', 'gercek tip', 'yerine', 'type'], 3),
   ('Metin konursa derleme hatası', ['derleme', 'derlenmez', 'compile'], 2.5),
   ('Buna tip güvenliği denir', ['tip guven', 'guvenli', 'guvenlig'], 1.5),
   ('int ilkel tiptir, generic\'te yazılamaz', ['ilkel', 'primitive'], 2),
   ('Yerine sarmalayıcı sınıf: Integer', ['sarmalayici', 'wrapper', 'integer yaz', 'integer kullan'], 1)],
  ['`T` bir **tip parametresidir**. Sınıf yazılırken tip belli değildir; nesne oluşturulurken `T` yerine **gerçek tip** gelir: `Kutu<Integer>`, `Kutu<String>`.',
   '`Kutu<Integer>` içine `"Ali"` koymak **derleme hatası** verir. Yanlış tip program çalışmadan yakalandığı için buna **tip güvenliği** denir.',
   '`int` **ilkel** tiptir, generic ise yalnız sınıf tipi kabul eder. Bu yüzden **sarmalayıcı** sınıf yazılır: `int` için `Integer`, `double` için `Double`.'],
  '''class Kutu<T> {
    private T eleman;
    public void koy(T e) { eleman = e; }
    public T al() { return eleman; }
}
public class Main {
    public static void main(String[] args) {
        Kutu<Integer> k = new Kutu<>();
        k.koy(5);
        // k.koy("Ali");   // derleme hatası
        System.out.println(k.al() + 1);
    }
}''', '6')

q(8, 'gen3', '`ArrayList<String>` neden generic bir sınıftır? `class Kutu<T extends Number>` yazılırsa ne değişir? Açıklayınız.',
  [('ArrayList tutacağı tipi < > içinde alır', ['tutacagi tip', 'tipi parametre', 'tip parametre', 'tipi al', 'icinde yaz', 'tipi belirt', 'eleman tip'], 3),
   ('Yalnız o tipte eleman konabilir', ['yalniz string', 'sadece string', 'baska tip', 'yalniz o tip', 'sadece o tip', 'derleme'], 2.5),
   ('extends Number: tip sınırlanır', ['sinirla', 'sinirlandir', 'kisitla'], 2.5),
   ('Yalnız sayı tipleri olur: Integer, Double', ['sayi', 'integer', 'double'], 2)],
  ['`ArrayList`, **tutacağı tipi** `< >` içinde aldığı için generic bir sınıftır: `ArrayList<String>` yalnız `String`, `ArrayList<Integer>` yalnız `Integer` tutar. Başka tip koymak derleme hatası verir. `HashMap<Integer, String>` de generic\'tir ve iki tip alır.',
   '`class Kutu<T extends Number>` yazılırsa tip **sınırlanır**: `T` yerine yalnız **sayı** tipleri (`Integer`, `Double`) gelebilir, `Kutu<String>` derlenmez.'],
  '''class Kutu<T extends Number> {
    private T sayi;
    public Kutu(T sayi) { this.sayi = sayi; }
    public double ikiKati() { return sayi.doubleValue() * 2; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Kutu<Integer>(5).ikiKati());
        // new Kutu<String>("Ali");   // derleme hatası
    }
}''', '10.0')

q(9, 'exc1', 'Exception handling nedir? `try`, `catch` ve `finally` bloklarının görevlerini örnekle açıklayınız.',
  [('Çalışırken oluşan hatayı yakalama, program durmaz', ['calisma', 'calisirken', 'yakala', 'devam', 'durma', 'cokme'], 2.5),
   ('try: hata çıkabilecek kod', ['try'], 2),
   ('catch: hata olunca çalışır', ['catch'], 2),
   ('finally: her durumda çalışır', ['her durumda', 'her zaman', 'olsa da olmasa', 'her kosulda', 'finally'], 2),
   ('Örnek: sıfıra bölme / dizi sınırı', ['sifir', 'arithmetic', 'dizi', 'arrayindex', 'numberformat'], 1.5)],
  ['**Exception**, program çalışırken oluşan hatadır (sıfıra bölme gibi). **Exception handling**, bu hatayı yakalayıp programın durmadan devam etmesini sağlar.',
   '• **try:** hata çıkabilecek kod buraya yazılır. • **catch:** hata oluşursa çalışır, hatanın türü parantezde yazar. • **finally:** hata olsa da olmasa da **her durumda** çalışır.',
   'Hata çıktığında `try` içinde kalan satırlar atlanır.'],
  '''public class Main {
    public static void main(String[] args) {
        try {
            System.out.println(5 / 0);
        } catch (ArithmeticException e) {
            System.out.println("Hata: " + e.getMessage());
        } finally {
            System.out.println("Bitti");
        }
    }
}''', 'Hata: / by zero\nBitti')

q(9, 'exc2', '`throw` ile `throws` arasındaki fark nedir? Kendi hata sınıfınızı nasıl oluşturursunuz? Örnekle açıklayınız.',
  [('throw: hatayı fırlatır', ['throw'], 2.5),
   ('throws: metodun hata fırlatabileceğini bildirir', ['throws'], 2.5),
   ('throw metodun içinde, throws başlığında', ['icinde', 'basliginda', 'imza', 'bildir', 'haber'], 1.5),
   ('Kendi hatası: extends Exception', ['extends exception', 'exceptiondan', 'exception sinif', 'kalitim'], 2.5),
   ('Fırlatılan hata try–catch ile yakalanır', ['catch', 'yakala'], 1)],
  ['`throw` hatayı **fırlatır** ve metodun **içinde** yazılır: `throw new MyException();`. `throws` ise metodun **başlığında** yazılır, bu metodun hata fırlatabileceğini **bildirir**; çağıran taraf hatayı `try–catch` ile yakalar.',
   'Kendi hata sınıfımızı `Exception` sınıfından kalıtım alarak yazarız: `class MyException extends Exception`.'],
  '''class MyException extends Exception {
    public MyException(String mesaj) { super(mesaj); }
}
public class Main {
    static void dene() throws MyException {
        throw new MyException("Bir hata!");
    }
    public static void main(String[] args) {
        try {
            dene();
        } catch (MyException e) {
            System.out.println(e.getMessage());
        }
    }
}''', 'Bir hata!')

q(9, 'exc3', 'Exception (istisna) nedir? Sık görülen üç hata türünü ve ne zaman oluştuklarını yazınız. Birden çok `catch` varsa sıraları nasıl olmalıdır?',
  [('Program çalışırken oluşan hata', ['calisirken', 'calisma zaman', 'calisma an'], 2),
   ('ArithmeticException: sıfıra bölme', ['arithmetic', 'sifira bol'], 2),
   ('ArrayIndexOutOfBounds: dizi sınırını aşma', ['arrayindex', 'dizi sinir', 'dizinin sinir', 'dizide olmayan'], 2),
   ('NullPointer ya da NumberFormat', ['nullpointer', 'numberformat', 'null'], 2),
   ('Sıra: özelden genele, Exception en sonda', ['ozelden genele', 'en son', 'sona yaz', 'en alta'], 2)],
  ['**Exception**, program **çalışırken** oluşan hatadır; yakalanmazsa program durur.',
   '• **ArithmeticException:** tam sayı sıfıra bölününce. • **ArrayIndexOutOfBoundsException:** dizinin sınırı aşılınca. • **NullPointerException:** `null` olan değişkenin metodu çağrılınca. • **NumberFormatException:** sayı olmayan metin sayıya çevrilince.',
   'Birden çok `catch` **özelden genele** yazılır. `Exception` hepsini yakaladığı için **en sonda** olmalıdır; başa yazılırsa kod derlenmez.'],
  '''public class Main {
    public static void main(String[] args) {
        try {
            int[] dizi = new int[10];
            dizi[15] = 1;
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Dizi siniri asildi");
        } catch (Exception e) {
            System.out.println("Baska bir hata");
        }
    }
}''', 'Dizi siniri asildi')

q(10, 'kol1', 'List, HashSet ve HashMap arasındaki farkları açıklayınız. Her birini hangi durumda kullanırsınız?',
  [('List: sıralı, tekrar eden eleman olabilir', ['list', 'arraylist'], 2),
   ('List tekrar kabul eder, sıra korunur', ['tekrar edebilir', 'tekrar eklen', 'tekrarli', 'sirali', 'sira', 'ayni eleman'], 1.5),
   ('HashSet: benzersiz elemanlar', ['benzersiz', 'tekrarsiz', 'unique', 'bir tane', 'tekrar etmez', 'tekrar edemez'], 2.5),
   ('HashMap: anahtar–değer', ['anahtar', 'key', 'value', 'deger'], 2.5),
   ('Kullanım örneği (plaka–şehir gibi)', ['plaka', 'sehir', 'ogrenci', 'ornegin', 'mesela', 'numara'], 1.5)],
  ['• **List (ArrayList):** elemanları **sırayla** tutar, aynı eleman **tekrar** eklenebilir; `get(index)` ile okunur. Örneğin alışveriş listesi. • **HashSet:** her elemandan **bir tane** tutar (benzersiz); aynı eleman eklenince `add` `false` döner. Örneğin okul numaraları. • **HashMap:** **anahtar–değer** ikilisi tutar; `put` ile eklenir, `get(anahtar)` ile okunur. Örneğin plaka → şehir.',
   'HashMap\'te aynı anahtara yeniden `put` yapılırsa eski değer güncellenir.'],
  '''import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> liste = new ArrayList<>();
        liste.add("Sali");
        liste.add("Sali");
        Set<String> kume = new HashSet<>(liste);
        Map<Integer, String> map = new HashMap<>();
        map.put(35, "Izmir");
        System.out.println(liste.size() + " " + kume.size() + " " + map.get(35));
    }
}''', '2 1 Izmir')

q(10, 'kol2', 'HashMap nedir? `put` ve `get` metotları ne yapar, aynı anahtar ikinci kez eklenirse ne olur? Örnekle açıklayınız.',
  [('Anahtar–değer ikilisi tutar', ['anahtar', 'key'], 3),
   ('put ile eklenir', ['put'], 1.5),
   ('get ile anahtardan değer okunur', ['get'], 1.5),
   ('Aynı anahtar: eski değer güncellenir', ['guncelle', 'uzerine yaz', 'eski deger', 'yerine gec', 'degisir'], 2.5),
   ('Örnek: plaka–şehir', ['plaka', 'sehir', 'numara', 'ogrenci', 'sozluk', 'telefon'], 1.5)],
  ['**HashMap**, verileri **anahtar → değer** ikilisi olarak tutan hazır sınıftır. `put(anahtar, değer)` ekler, `get(anahtar)` o anahtarın değerini verir; anahtar yoksa `null` döner.',
   'Anahtar tekrar etmez. **Aynı anahtar** yeniden eklenirse yeni kayıt açılmaz, eski değer **güncellenir**. Örneğin plaka → şehir: `map.put(35, "Izmir")`.'],
  '''import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        HashMap<Integer, String> map = new HashMap<>();
        map.put(35, "Izmir");
        map.put(35, "Izmir (Yeni)");
        System.out.println(map.get(35) + " " + map.size());
    }
}''', 'Izmir (Yeni) 1')

q(10, 'kol3', 'ArrayList nedir? Diziden farkları nelerdir? `List<String> l = new ArrayList<>();` satırında `List` ve `ArrayList` nedir?',
  [('ArrayList: sıralı eleman listesi', ['liste', 'sirali', 'sira'], 2),
   ('Boyutu kendiliğinden büyür', ['buyur', 'boyutu degis', 'dinamik', 'boyut'], 3),
   ('Hazır metotlar: add, get, remove, size', ['add', 'remove', 'size', 'hazir metot'], 2),
   ('List arayüz, ArrayList onu uygulayan sınıf', ['arayuz', 'interface', 'uygulayan'], 3)],
  ['**ArrayList**, elemanları **sırayla** tutan hazır listedir; aynı eleman tekrar eklenebilir.',
   'Dizinin **boyutu** oluşturulurken belirlenir ve değişmez, ArrayList eleman eklendikçe **kendiliğinden büyür**. Ayrıca `add`, `get`, `remove`, `size` gibi hazır metotları vardır.',
   '`List` bir **arayüzdür**, `ArrayList` onu uygulayan **sınıftır**. Üst tipteki referans alt tipin nesnesini tutar; bu da çok biçimliliktir.'],
  '''import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> l = new ArrayList<>();
        l.add("Sali");
        l.add("Cuma");
        l.remove("Sali");
        System.out.println(l.size() + " " + l.get(0));
    }
}''', '1 Cuma')

q(10, 'kol4', 'HashSet nedir? Aynı eleman ikinci kez eklenirse ne olur? List yerine ne zaman HashSet kullanırsınız?',
  [('Benzersiz eleman tutan küme', ['benzersiz', 'kume', 'tekrarsiz', 'tekrar etmeyen'], 3),
   ('İkinci kez eklenmez, add false döner', ['eklenmez', 'false', 'kabul etmez', 'eklemez'], 3),
   ('Sıra garanti edilmez', ['sira'], 1.5),
   ('Kullanım: tekrar istenmeyen yerler (okul numarası gibi)', ['numara', 'tekrar isten', 'e posta', 'kimlik', 'plaka', 'ogrenci'], 2.5)],
  ['**HashSet**, her elemandan **yalnız bir tane** tutan kümedir (benzersiz elemanlar). Elemanların sırası garanti edilmez.',
   'Var olan eleman yeniden eklenirse küme **değişmez, eklenmez**; `add` metodu `false` döndürür.',
   '**Tekrar istenmeyen** yerlerde kullanılır, örneğin okul numaraları. Sıra ya da tekrar önemliyse List seçilir.'],
  '''import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        HashSet<String> kume = new HashSet<>();
        kume.add("2022");
        System.out.println(kume.add("2022") + " " + kume.size());
    }
}''', 'false 1')

SPRING = '''@RestController
public class BookController {
    @Autowired
    private BookRepo bookRepo;

    @GetMapping("/getAllBooks")
    public List<Book> getAllBooks() {
        return bookRepo.findAll();
    }
}'''
q(11, 'spr1', 'MVC nedir? Model, View ve Controller\'ın görevlerini açıklayıp bir örnek veriniz.',
  [('Uygulamayı üç parçaya ayıran yapı', ['uc parca', 'uce ayir', 'uc bolum', 'uc katman', 'ayir', 'mimari', 'yapi'], 1.5),
   ('Model: veri', ['model'], 2),
   ('View: kullanıcının gördüğü ekran', ['view'], 2),
   ('Controller: isteği alır, ikisi arasında aracıdır', ['controller'], 2),
   ('Model = veri, View = ekran açıklaması', ['veri', 'data', 'ekran', 'arayuz', 'gorunum', 'gorunen'], 1),
   ('Örnek: Book, BookController', ['book', 'kitap', 'ornegin', 'mesela'], 1.5)],
  ['**MVC**, uygulamayı üç parçaya ayıran bir yapıdır. • **Model:** veriyi temsil eder. • **View:** kullanıcının gördüğü ekrandır. • **Controller:** kullanıcıdan gelen isteği alır, Model ile View arasında **aracılık** eder.',
   'Model ve View doğrudan konuşmaz, ikisi de Controller ile haberleşir. Böylece ekran değişince veri kodu değişmez.',
   'Örneğin derste yazılan kitap projesinde `Book` **Model**, `BookController` **Controller**\'dır; sonuç JSON olarak döndüğü için ayrı bir View yazılmadı.'],
  SPRING)

q(11, 'spr2', 'Spring ile Spring Boot arasındaki fark nedir? "Tomcat kullandık ama biz seçmedik" cümlesini açıklayınız.',
  [('Spring: Java framework\'ü', ['framework', 'cati', 'altyapi'], 2.5),
   ('Spring Boot: Spring\'in hazır ayarlı hâli', ['hazir', 'kolay', 'uzerine kurulu', 'uzerine'], 2.5),
   ('Otomatik yapılandırma', ['otomatik', 'kendisi ayarla', 'kendiliginden', 'auto', 'yapilandir'], 2),
   ('Tomcat: web sunucusu', ['sunucu', 'server'], 1.5),
   ('Tomcat gömülü gelir', ['gomulu', 'icinde gel', 'hazir gel', 'embedded', 'beraber gel', 'birlikte gel'], 1.5)],
  ['**Spring**, Java ile web uygulaması gibi büyük projeler yazmak için kullanılan bir **framework**\'tür; ayarlarının çoğunu geliştirici yapar. **Spring Boot**, Spring\'in **üzerine kurulu**, ayarları **otomatik yapılandıran** hazır hâlidir.',
   '**Tomcat** bir web **sunucusudur**. Projemiz Tomcat üzerinde çalıştı ama biz kurmadık ve seçmedik; Spring Boot onu **gömülü** olarak hazır getirdi.'],
  '''@SpringBootApplication
public class H12DbcrudApplication {
    public static void main(String[] args) {
        SpringApplication.run(H12DbcrudApplication.class, args);   // gömülü Tomcat başlar
    }
}''')

q(11, 'spr3', 'Spring nedir, ne iş yapar, nerede kullanılır?',
  [('Ne olduğu: Java framework\'ü (hazır çatı)', ['framework', 'cati'], 3.5),
   ('Ne yaptığı: nesneleri üretir, yönetir, birbirine bağlar', ['nesneleri uret', 'nesneleri yonet', 'nesneleri', 'bagla', 'bean', 'dependency', 'ioc', 'bagimlilik'], 3.5),
   ('Nerede: web uygulamaları, kurumsal ve büyük projeler', ['web', 'kurumsal', 'buyuk proje', 'buyuk uygulama', 'banka', 'servis'], 3)],
  ['**Spring**, Java ile büyük uygulamalar geliştirmek için kullanılan açık kaynaklı bir **framework**\'tür (hazır çatı).',
   '**Ne yapar?** Uygulamadaki **nesneleri üretir, yönetir ve birbirine bağlar**; bu nesnelere **bean** denir. Geliştirici yalnız kendi işinin kodunu yazar.',
   '**Nerede kullanılır?** **Web** uygulamaları ve servislerinde, banka ve alışveriş sistemi gibi kurumsal projelerde.'],
  '')

q(11, 'spr4', 'Spring Boot nedir, ne iş yapar, nerede kullanılır?',
  [('Ne olduğu: Spring\'in üzerine kurulu, onu kolay kullandırır', ['uzerine', 'springi kolay', 'kolaylastir', 'springi hizli', 'hazir hali', 'kolay kullan'], 3),
   ('Ne yaptığı: ayarları otomatik yapar', ['otomatik', 'kendisi yap', 'kendiliginden', 'hazir ayar', 'auto'], 3),
   ('Tomcat sunucusunu hazır (gömülü) getirir', ['tomcat', 'gomulu', 'sunucu'], 2),
   ('Nerede: web uygulaması ve servisleri', ['web', 'servis', 'rest', 'api', 'site'], 2)],
  ['**Spring Boot**, Spring\'in **üzerine kurulu**, Spring projelerini kolay ve hızlı başlatmayı sağlayan araçtır. Spring\'in yerine geçmez.',
   '**Ne yapar?** Ayarların çoğunu **otomatik** yapar, **Tomcat** sunucusunu gömülü getirir, gerekli kütüphaneleri `starter` paketleriyle toplar.',
   '**Nerede kullanılır?** Hızla çalışır hâle gelmesi istenen **web** uygulamaları ve servislerde. Derste kitap projesi (H12) Spring Boot ile yazıldı.'],
  '')

q(11, 'spr5', 'Spring\'deki dependency injection (bağımlılık enjeksiyonu) ve IoC ne demektir? Kısaca açıklayınız.',
  [('DI: ihtiyaç duyulan nesne dışarıdan verilir', ['disaridan', 'spring ver', 'springin ver', 'enjekte'], 3.5),
   ('new ile kendimiz üretmeyiz', ['new'], 2),
   ('IoC: nesne üretme / yönetme işi Spring\'e bırakılır', ['springe birak', 'springe ver', 'springe gec', 'kontrol', 'frameworke', 'tersine'], 3),
   ('Örnek: @Autowired ile BookRepo', ['autowired', 'bookrepo', 'ornegin', 'mesela', 'controller'], 1.5)],
  ['**Dependency injection**, bir sınıfın ihtiyaç duyduğu nesneyi içeride `new` ile üretmemesi, nesnenin ona **dışarıdan verilmesidir**.',
   '**IoC (Inversion of Control)**, nesneleri üretme ve yönetme **kontrolünün** bizden alınıp Spring\'e bırakılmasıdır; kontrol tersine döner. Dependency injection bunun yoludur.',
   '**Örneğin** derste `BookController`, `BookRepo` nesnesini `new` yazmadan, `@Autowired` ile Spring\'den aldı.'],
  '')

# ======================================================================= tasarım desenleri (20 puan)
# Yalnız tanım istenir: ne olduğu (7), ne yaptığı (7), nerede kullanıldığı (6). gof1 genel sorudur, sınavlara girmez.
def desen(id, soru, keys, cevap, kod='', out=None):
    assert abs(sum(k[2] for k in keys) - 20) < 1e-9, id
    S.append({'slot': 12, 'id': id, 'q': soru, 'tur': 'anlat' if id == 'gof1' else 'desen', 'puan': 20,
              'keys': [{'k': k[0], 'any': k[1], 'w': k[2]} for k in keys], 'cevap': cevap, 'kod': kod.strip('\n'), 'out': out})
def desen3(id, ad, nedir, yapar, nerede, cevap):
    desen(id, '**%s** tasarım deseni nedir, ne iş yapar, nerede kullanılır?' % ad,
          [('Ne olduğu: ' + nedir[0], nedir[1], 7), ('Ne yaptığı: ' + yapar[0], yapar[1], 7), ('Nerede kullanıldığı: ' + nerede[0], nerede[1], 6)], cevap)

desen('gof1', 'Tasarım deseni nedir? GoF kimdir ve desenler hangi üç gruba ayrılır? Her gruptan birer örnek veriniz.',
  [('Sık problemlere tekrar kullanılabilir çözüm', ['cozum', 'kalip', 'tekrar kullan'], 5),
   ('GoF: Gang of Four, dört yazar', ['gang of four', 'dortlu', 'dort yazar', 'dort kisi'], 4),
   ('Yaratımsal (Singleton, Factory...)', ['yaratimsal', 'creational', 'olusturucu'], 3),
   ('Yapısal (Adapter, Facade...)', ['yapisal', 'structural'], 3),
   ('Davranışsal (Observer, Strategy...)', ['davranissal', 'behavioral'], 3),
   ('Örnek desen adı', ['singleton', 'factory', 'builder', 'adapter', 'facade', 'decorator', 'proxy', 'observer', 'strategy'], 2)],
  ['**Tasarım deseni**, yazılımda sık karşılaşılan tasarım problemlerine verilmiş, **tekrar kullanılabilir çözüm** kalıbıdır. **GoF (Gang of Four / dörtlü çete)**, 23 deseni anlatan kitabın dört yazarıdır.',
   '• **Yaratımsal:** nesnenin nasıl oluşturulacağı (Singleton, Factory Method). • **Yapısal:** sınıfların nasıl birleştirileceği (Adapter, Facade). • **Davranışsal:** nesnelerin nasıl haberleşeceği (Observer, Strategy).'],
  '''class Ayarlar {
    private static Ayarlar nesne;
    private Ayarlar() { }
    public static Ayarlar getInstance() {
        if (nesne == null) nesne = new Ayarlar();
        return nesne;
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(Ayarlar.getInstance() == Ayarlar.getInstance());
    }
}''', 'true')

desen3('fac1', 'Factory (fabrika)',
  ('nesne üretme işini tek yerde toplar', ['nesne uret', 'nesne olustur', 'uretme isi', 'uretimi', 'uretim isi', 'nesnenin uretil', 'nesnenin olustur']),
  ('istenen türe göre doğru nesneyi verir', ['ture gore', 'turune gore', 'tipe gore', 'tipine gore', 'istenen tur', 'istedigimiz tur', 'hangi sinif', 'hangi nesne', 'dogru sinif', 'dogru nesne']),
  ('türün çalışırken belli olduğu yerler (kargo, oyun karakteri, belge türü)', ['kargo', 'oyun', 'karakter', 'dusman', 'belge', 'pizza', 'arac', 'araba', 'hayvan', 'sekil', 'urun']),
  ['**Nedir?** Factory, **nesne üretme işini** (`new`) tek bir yerde, fabrikada toplayan tasarım desenidir.',
   '**Ne yapar?** İstenen **türe göre** doğru sınıftan nesne üretip verir. Nesneyi isteyen kod hangi sınıfın üretildiğini bilmek zorunda kalmaz.',
   '**Nerede kullanılır?** Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde: **kargo** türü (standart / hızlı), oyunda karakter üretme, belge türü (PDF / Word).'])
desen3('obs1', 'Observer (gözlemci)',
  ('bir nesnedeki değişikliği bağlı nesnelere duyurur', ['degisince', 'degistiginde', 'degisiklik', 'degisirse', 'durumu degis']),
  ('abonelere kendiliğinden haber verir', ['haber ver', 'haber gid', 'haberdar', 'bildirim', 'bildirir', 'haber gonder', 'duyur']),
  ('bildirim ve olay sistemleri (YouTube, haber, buton)', ['youtube', 'kanal', 'haber sitesi', 'buton', 'dergi', 'hava durumu', 'bildirim sistem', 'olay sistem', 'fiyat', 'borsa', 'instagram', 'sosyal medya']),
  ['**Nedir?** Observer, bir nesnedeki **değişikliği** ona **abone** olan bütün nesnelere duyuran tasarım desenidir.',
   '**Ne yapar?** Yayıncı nesne abone listesini tutar; durumu değişince listedeki herkese kendiliğinden **haber verir**. Aboneler sürekli "değişti mi?" diye sormaz.',
   '**Nerede kullanılır?** Bildirim ve olay sistemlerinde: **YouTube** aboneliği, fiyatı düşen ürün için mesaj, buton tıklaması.'])
desen3('str1', 'Strategy (strateji)',
  ('aynı işin farklı yollarını (algoritmaları) ayrı sınıflara koyar', ['algoritma', 'farkli yol', 'farkli yontem', 'ayri sinif', 'yapilis yolu', 'farkli sekil']),
  ('hangisinin kullanılacağını çalışırken seçtirir / değiştirir', ['calisirken', 'calisma zaman', 'calisma an', 'secilir', 'secebil', 'secmey', 'degistirilir', 'degistirilebil', 'degistirebil', 'degistirmey', 'birbirinin yerine']),
  ('birden çok yapılış yolu olan işler (ödeme, rota, sıralama)', ['odeme', 'kart', 'nakit', 'rota', 'siralama', 'harita', 'navigasyon', 'indirim']),
  ['**Nedir?** Strategy, aynı işi farklı yollarla yapan **algoritmaları ayrı sınıflara** koyan tasarım desenidir.',
   '**Ne yapar?** Hangi yolun kullanılacağını program **çalışırken seçmeyi** ve değiştirmeyi sağlar. Uzayan `if – else` zinciri gerekmez.',
   '**Nerede kullanılır?** Bir işin birden çok yapılış yolu olan yerlerde: **ödeme** yöntemi (kart / nakit), haritada rota (araba / yürüyüş), sıralama yöntemi.'])
desen3('sin1', 'Singleton (tek nesne)',
  ('bir sınıftan yalnız bir nesne olur', ['tek nesne', 'tek bir nesne', 'yalniz bir', 'yalnizca bir', 'sadece bir', 'sadece tek', 'bir nesne olus', 'bir nesne uret', 'bir tane nesne', 'en fazla bir', 'tek ornek']),
  ('herkese aynı nesneyi verir, ikincisini engeller', ['ayni nesne', 'her yerden', 'herkes', 'ikinci', 'getinstance', 'engelle', 'ortak kullan', 'ayni ornek']),
  ('tek olması gereken ortak şeyler (ayarlar, veritabanı bağlantısı, log)', ['ayar', 'veritabani', 'veri tabani', 'log', 'yazici', 'baglanti']),
  ['**Nedir?** Singleton, bir sınıftan **yalnız bir nesne** oluşmasını sağlayan tasarım desenidir.',
   '**Ne yapar?** Her isteyene **aynı nesneyi** verir, **ikinci** bir kopya oluşmasını engeller. Böylece herkes aynı bilgiyi görür.',
   '**Nerede kullanılır?** Programda tek olması gereken ortak şeylerde: program **ayarları**, veritabanı bağlantısı, kayıt (log) tutucu.'])
desen3('bui1', 'Builder (inşa edici)',
  ('çok parçalı, karmaşık nesneyi kurar', ['karmasik', 'cok parca', 'cok parametre', 'parcali', 'cok ozellik']),
  ('parçaları adım adım ekler, sonda hazır nesneyi verir', ['adim adim', 'parca parca', 'tek tek', 'sira ile', 'asama asama', 'build']),
  ('çoğu isteğe bağlı parçalı nesneler (hamburger, bilgisayar, rapor)', ['hamburger', 'pizza', 'bilgisayar', 'ev', 'araba', 'rapor', 'siparis']),
  ['**Nedir?** Builder, çok parçalı, **karmaşık** bir nesneyi kurmaya yarayan tasarım desenidir.',
   '**Ne yapar?** İstenen parçaları **adım adım** ekler, en sonda hazır nesneyi verir. Çok parametreli, okunması zor yapıcılardan kurtarır.',
   '**Nerede kullanılır?** Çoğu isteğe bağlı parçası olan nesnelerde: **hamburger** siparişi, parçaları seçilen bilgisayar, bölümleri seçilen rapor.'])

# ======================================================================= kod yazma (20 puan)
MAIN = '\npublic class Main {\n    public static void main(String[] args) {\n        %s\n    }\n}'
kod(1, 'kk1', '`Hayvan` sınıfından **kalıtım alan** bir `Kedi` sınıfı yazınız. `sesCikar()` metodunu Kedi\'ye göre yeniden yazınız.',
  [('extends ile kalıtım', [r'class\s+\w+\s+extends\s+\w+'], 13),
   ('Override: metot alt sınıfta yeniden yazılmış', [r'@Override', r'(void\s+\w+\s*\([^)]*\))[\s\S]*\1'], 4),
   ('Üst sınıf ve metot içeriği', [r'println'], 3)],
  ['Puanın çoğu **`extends`** kelimesinde. Önce üst sınıfı, sonra `class Kedi extends Hayvan` satırını yaz; metodun içi kısa olabilir.'],
  '''class Hayvan {
    void sesCikar() { System.out.println("..."); }
}
class Kedi extends Hayvan {
    @Override
    void sesCikar() { System.out.println("Miyav"); }
}''' + MAIN % 'new Kedi().sesCikar();', 'Miyav')

kod(2, 'kk2', 'Bakiyesi dışarıdan doğrudan değiştirilemeyen bir `Hesap` sınıfı yazınız (**kapsülleme**). Bakiye negatif olamasın.',
  [('private alan', [r'private\s+\w+\s+\w+\s*(=|;)'], 9),
   ('Getter metodu', [r'public\s+\w+\s+get\w+\s*\('], 4),
   ('Setter metodu', [r'public\s+void\s+set\w+\s*\('], 4),
   ('Setter içinde kontrol', [r'if\s*\('], 3)],
  ['Anahtar üçlü: **`private` alan + getter + setter**. Kontrolü (`if`) setter içine yaz.'],
  '''class Hesap {
    private int bakiye = 100;
    public int getBakiye() { return bakiye; }
    public void setBakiye(int bakiye) {
        if (bakiye >= 0) this.bakiye = bakiye;
    }
}''' + MAIN % 'Hesap h = new Hesap(); h.setBakiye(-50); System.out.println(h.getBakiye());', '100')

kod(4, 'kk3', '**Çok biçimliliği** gösteren bir kod yazınız: farklı hayvanları tek listede tutup hepsinin sesini çıkartınız.',
  [('Üst sınıf tipinde referans ya da liste', [r'(List|ArrayList)\s*<\s*\w+\s*>\s*\w+\s*=', r'\b(?!Main\b)([A-Z]\w*)\s+\w+\s*=\s*new\s+(?!\1\b)[A-Z]\w*\s*\(', r'\w+\[\]\s*\w+\s*='], 9),
   ('Alt sınıflar extends (ya da implements) ile', [r'\b(extends|implements)\b'], 5),
   ('Metot alt sınıfta yeniden yazılmış', [r'@Override', r'(void\s+\w+\s*\(\s*\))[\s\S]*\1'], 3),
   ('Aynı çağrı farklı nesnelerde', [r'for\s*\(', r'\w+\.\w+\(\)\s*;'], 3)],
  ['Anahtar satır: **üst sınıf tipi = alt sınıf nesnesi**. `Hayvan h = new Kedi();` ya da `ArrayList<Hayvan>`.'],
  '''import java.util.ArrayList;
class Hayvan { void ses() { System.out.println("..."); } }
class Kedi extends Hayvan { @Override void ses() { System.out.println("Miyav"); } }
class Kopek extends Hayvan { @Override void ses() { System.out.println("Hav"); } }''' + MAIN % '''ArrayList<Hayvan> liste = new ArrayList<>();
        liste.add(new Kedi());
        liste.add(new Kopek());
        for (Hayvan h : liste) h.ses();''', 'Miyav\nHav')

kod(5, 'kk4', 'Soyut bir metodu olan **soyut** `Sekil` sınıfı ve ondan türeyen `Kare` sınıfını yazınız.',
  [('abstract class', [r'abstract\s+(?:public\s+)?class\s+\w+'], 8),
   ('Gövdesiz soyut metot', [r'abstract\s+(?:(?:public|protected)\s+)?(?!class)[\w<>]+\s+\w+\s*\([^)]*\)\s*;'], 5),
   ('extends ile türetme', [r'class\s+\w+\s+extends\s+\w+'], 4),
   ('Soyut metot alt sınıfta yazılmış', [r'return', r'println'], 3)],
  ['İki yerde **`abstract`** var: sınıfta ve metotta. Soyut metot **gövdesizdir**, `;` ile biter.'],
  '''abstract class Sekil {
    public abstract double alan();
}
class Kare extends Sekil {
    double kenar = 3;
    @Override
    public double alan() { return kenar * kenar; }
}''' + MAIN % 'Sekil s = new Kare(); System.out.println(s.alan());', '9.0')

kod(6, 'kk5', '`Ucabilir` adında bir **arayüz** ve onu uygulayan `Kus` sınıfını yazınız.',
  [('interface', [r'interface\s+\w+'], 8),
   ('implements', [r'class\s+\w+[\w\s]*\bimplements\s+\w+'], 8),
   ('Arayüzde gövdesiz metot', [r'\)\s*;'], 2),
   ('Sınıfta metot public yazılmış', [r'public\s+void\s+\w+\s*\('], 2)],
  ['İki anahtar kelime: **`interface`** ve **`implements`**. Sınıftaki metodun başına `public` yazmayı unutma, yoksa derlenmez.'],
  '''interface Ucabilir {
    void uc();
}
class Kus implements Ucabilir {
    @Override
    public void uc() { System.out.println("Kus ucuyor"); }
}''' + MAIN % 'new Kus().uc();', 'Kus ucuyor')

kod(7, 'kk6', '`Hayvan` sınıfından kalıtım alan ve **iki arayüzü** birden uygulayan `Ordek` sınıfını yazınız.',
  [('extends (tek üst sınıf)', [r'class\s+\w+\s+extends\s+\w+'], 7),
   ('implements, extends\'ten sonra', [r'extends\s+\w+\s+implements\s+\w+'], 7),
   ('İki arayüz virgülle', [r'implements\s+\w+\s*,\s*\w+'], 4),
   ('Arayüzlerin tanımı ve metotlar', [r'interface\s+\w+'], 2)],
  ['Sıra: önce **`extends`** (bir tane), sonra **`implements`** (virgülle istediğin kadar).'],
  '''class Hayvan { }
interface Ucabilir { void uc(); }
interface Yuzebilir { void yuz(); }
class Ordek extends Hayvan implements Ucabilir, Yuzebilir {
    public void uc()  { System.out.println("Ordek ucuyor"); }
    public void yuz() { System.out.println("Ordek yuzuyor"); }
}''' + MAIN % 'Ordek o = new Ordek(); o.uc(); o.yuz();', 'Ordek ucuyor\nOrdek yuzuyor')

kod(8, 'kk7', 'Her tipte eleman tutabilen **generic** bir `Kutu` sınıfı yazınız ve bir sayı kutusu oluşturunuz.',
  [('Sınıf adından sonra <T>', [r'class\s+\w+\s*<\s*[A-Z]\w*\s*>'], 11),
   ('İçeride tip parametresinin kullanılması', [r'class\s+\w+\s*<\s*(\w+)\s*>[^}]*\b\1\b'], 4),
   ('Kullanırken tip verilmesi: Kutu<Integer>', [r'\w+\s*<\s*(Integer|String|Double|Character|Boolean|Long)\s*>\s*\w+\s*=\s*new', r'\bvar\s+\w+\s*=\s*new\s+Kutu\s*<\s*Integer\s*>'], 5)],
  ['Anahtar kısım **`class Kutu<T>`**. Kullanırken `Kutu<Integer>`; `Kutu<int>` yazılmaz.'],
  '''class Kutu<T> {
    private T eleman;
    public void koy(T eleman) { this.eleman = eleman; }
    public T al() { return eleman; }
}''' + MAIN % '''Kutu<Integer> k = new Kutu<>();
        k.koy(5);
        System.out.println(k.al());''', '5')

kod(9, 'kk8', 'Sıfıra bölme hatasını yakalayan ve her durumda "Bitti" yazan bir kod yazınız.',
  [('try', [r'\btry\s*\{'], 5),
   ('catch (hata türü ile)', [r'catch\s*\(\s*\w*(Exception|Throwable)\s+\w+\s*\)'], 7),
   ('finally', [r'\bfinally\s*\{'], 5),
   ('Bölme işlemi ve mesaj', [r'/\s*\w+'], 3)],
  ['İskeleti önce yaz: **`try { } catch (Exception e) { } finally { }`**. İçerik sonra.'],
  '''public class Main {
    public static void main(String[] args) {
        try {
            System.out.println(10 / 0);
        } catch (ArithmeticException e) {
            System.out.println("Sifira bolunemez");
        } finally {
            System.out.println("Bitti");
        }
    }
}''', 'Sifira bolunemez\nBitti')

kod(9, 'kk9', 'Kendi hata sınıfınızı yazınız ve yaş 18\'den küçükse bu hatayı **fırlatan** bir metot oluşturunuz.',
  [('extends Exception', [r'extends\s+(Runtime)?Exception'], 8),
   ('throw new', [r'\bthrow\s+new\s+\w+'], 5),
   ('throws veya denetimsiz istisna', [r'\)\s*throws\s+\w+', r'class\s+(\w+)\s+extends\s+RuntimeException\b[\s\S]*\bthrow\s+new\s+\1\b'], 4),
   ('Koşul', [r'if\s*\('], 3)],
  ['`Exception` alt sınıfını `throw new` ile fırlatıp metotta `throws` ile bildiririz. `RuntimeException` alt sınıfında bildirim isteğe bağlıdır.'],
  '''class YasHatasi extends Exception {
    public YasHatasi(String mesaj) { super(mesaj); }
}
public class Main {
    static void kontrol(int yas) throws YasHatasi {
        if (yas < 18) throw new YasHatasi("Yas kucuk!");
        System.out.println("Uygun");
    }
    public static void main(String[] args) {
        try {
            kontrol(20);
            kontrol(15);
        } catch (YasHatasi e) {
            System.out.println(e.getMessage());
        }
    }
}''', 'Uygun\nYas kucuk!')

kod(10, 'kk10', 'Plaka kodu ile şehir adını tutan bir **HashMap** oluşturunuz, iki kayıt ekleyip birini ekrana yazdırınız.',
  [('HashMap<Integer, String> tanımı', [r'Map\s*<\s*\w+\s*,\s*\w+\s*>\s*\w+'], 8),
   ('new HashMap', [r'new\s+HashMap'], 3),
   ('put ile ekleme', [r'\.put\s*\('], 5),
   ('get ile okuma', [r'\.get\s*\('], 4)],
  ['Anahtarlar: **`HashMap<Integer, String>`**, **`put`**, **`get`**. `add` yalnız List ve Set içindir.'],
  '''import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        HashMap<Integer, String> sehirler = new HashMap<>();
        sehirler.put(35, "Izmir");
        sehirler.put(6, "Ankara");
        System.out.println(sehirler.get(35));
    }
}''', 'Izmir')

kod(10, 'kk11', 'Bir **List** ve bir **HashSet** oluşturup ikisine de aynı kelimeyi iki kez ekleyiniz, eleman sayılarını yazdırınız.',
  [('ArrayList tanımı', [r'new\s+(ArrayList|LinkedList)\s*<'], 7),
   ('HashSet tanımı', [r'new\s+HashSet\s*<'], 7),
   ('add ile ekleme', [r'\.add\s*\('], 4),
   ('size ile sayı', [r'\.size\s*\('], 2)],
  ['Sonuç listede 2, kümede 1 çıkar: **Set tekrarı kabul etmez**.'],
  '''import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> liste = new ArrayList<>();
        Set<String> kume = new HashSet<>();
        liste.add("Java"); liste.add("Java");
        kume.add("Java");  kume.add("Java");
        System.out.println(liste.size() + " " + kume.size());
    }
}''', '2 1')

kod(8, 'kk12', 'Generic bir `Kitap<T>` sınıfı yazınız: `T` tipinde bir alanı, yapıcısı ve getter metodu olsun. Biri `String`, biri `Integer` tutan iki kitap oluşturunuz.',
  [('Sınıf adından sonra <T>', [r'class\s+\w+\s*<\s*[A-Z]\w*\s*>'], 9),
   ('T tipinde alan', [r'\bT\s+\w+\s*;'], 3),
   ('T döndüren getter', [r'\bT\s+\w+\s*\(\s*\)'], 3),
   ('İki farklı tiple kullanım', [r'<\s*String\s*>[\s\S]*<\s*Integer\s*>', r'<\s*Integer\s*>[\s\S]*<\s*String\s*>'], 5)],
  ['Tahtadaki örnek bu: **`class Kitap<T>`**. Aynı sınıf iki farklı tiple kullanılıyor; generic\'in faydası burada görünür.'],
  '''class Kitap<T> {
    private T bilgi;
    public Kitap(T bilgi) { this.bilgi = bilgi; }
    public T getBilgi() { return bilgi; }
}''' + MAIN % '''Kitap<String> a = new Kitap<>("Roman");
        Kitap<Integer> b = new Kitap<>(2026);
        System.out.println(a.getBilgi() + " " + b.getBilgi());''', 'Roman 2026')

# Tahtadaki 8 başlık. Genel sınav her birinden bir soru sorar: desen, 5 tanım, 2 kod.
BASLIK = {0: 'ntp', 1: 'ntp', 2: 'ntp', 3: 'ntp', 4: 'ntp', 5: 'soyut', 6: 'soyut', 7: 'uml', 8: 'generic', 9: 'exception', 10: 'koleksiyon', 11: 'spring', 12: 'desen'}
for x in S:
    x.setdefault('tur', 'anlat'); x.setdefault('puan', 8)
    x['bas'] = 'soyut' if x['id'] in ('kar1', 'kargo1', 'kk6') else BASLIK[x['slot']]
# Rastgele sınav: kod başlıklarından 2'si kod, kalan 5 başlık tanım olarak sorulur
KALIP = {'tanim': ['ntp', 'soyut', 'generic', 'exception', 'koleksiyon', 'uml', 'spring'], 'kod': ['ntp', 'soyut', 'generic', 'exception', 'koleksiyon']}
DENEMELER = [   # her desen bir sınavda; sınavlar arasında ortak soru yok
    {'id': 'final1', 'title': 'Final denemesi 1', 'ids': ['fac1', 'kar1', 'exc1', 'kol1', 'uml1', 'spr3', 'kk1', 'kk7']},
    {'id': 'final2', 'title': 'Final denemesi 2', 'ids': ['obs1', 'pol1', 'gen1', 'kol2', 'uml2', 'spr1', 'kk5', 'kk8']},
    {'id': 'final3', 'title': 'Final denemesi 3', 'ids': ['str1', 'abs1', 'gen2', 'exc2', 'uml3', 'spr4', 'kk2', 'kk10']},
    {'id': 'final4', 'title': 'Final denemesi 4', 'ids': ['sin1', 'ntp1', 'exc3', 'kol3', 'uml4', 'spr2', 'kk4', 'kk12']},
    {'id': 'final5', 'title': 'Final denemesi 5', 'ids': ['bui1', 'ara1', 'gen3', 'kol4', 'kedi1', 'spr5', 'kk3', 'kk9']},
]
CALISMA = {'id': 'desenler', 'title': '5 desen çalışması', 'ids': ['fac1', 'obs1', 'str1', 'sin1', 'bui1']}   # 5 × 20 = 100
KONU = {'kalitim': 1, 'kapsulleme': 2, 'soyutlama': 3, 'polimorfizm': 4, 'soyut': 5, 'arayuz': 6, 'karsilastirma': 7, 'uml': 7, 'kargo': 7,
        'generic': 8, 'exception': 9, 'koleksiyon': 10, 'spring': 11, 'desen': 12}
