"""MBP205 finali: tanım, tasarım deseni ve kod yazma soruları (yazili.py'nin listelerine ekler).
Deneme = 1 desen (20) + 4 tanım (10) + 2 kod (20): 20 desen + 40 tanım + 40 kod. Desenlerin kodu sorulmaz.
Kod sorusu (kod()): anahtarlar düzenli ifadedir, ağırlıkların toplamı 20. Hocanın puanlaması: vizede 15 puanlık kalıtım
sorusunda extends 10, içerik 5 puandı; burada da puanın çoğu anahtar kelimelerden gelir."""
import re
from yazili import S, SLOTS, q

SLOTS.update({0: 'Dört temel prensip', 8: 'Generic sınıflar', 9: 'Exception handling', 10: 'List, HashSet, HashMap', 11: 'Spring Boot ve MVC', 12: 'Tasarım desenleri'})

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

# ======================================================================= tasarım desenleri (20 puan)
# Kimlik: desenin ilk üç harfi + sıra (fac1); 1 = tanım sorusu, 2 = durumdan deseni bulma. gof1 genel sorudur, rastgele denemeye girmez.
def desen(id, soru, keys, cevap, kod, out=None):
    assert abs(sum(k[2] for k in keys) - 20) < 1e-9, id
    S.append({'slot': 12, 'id': id, 'q': soru, 'tur': 'anlat' if id == 'gof1' else 'desen', 'puan': 20,
              'keys': [{'k': k[0], 'any': k[1], 'w': k[2]} for k in keys], 'cevap': cevap, 'kod': kod.strip('\n'), 'out': out})
YARATIMSAL = ('Grup: yaratımsal', ['yaratimsal', 'creational'], 2)
DAVRANISSAL = ('Grup: davranışsal', ['davranissal', 'behavioral'], 2)

desen( 'gof1', 'Tasarım deseni nedir? GoF kimdir ve desenler hangi üç gruba ayrılır? Her gruptan birer örnek veriniz.',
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

FAC = """interface Kargo { int ucret(); }
class StandartKargo implements Kargo { public int ucret() { return 25; } }
class HizliKargo implements Kargo { public int ucret() { return 40; } }
class KargoFabrikasi {
    public static Kargo uret(String tur) {
        if (tur.equals("hizli")) return new HizliKargo();
        return new StandartKargo();
    }
}
public class Main {
    public static void main(String[] args) {
        Kargo k = KargoFabrikasi.uret("hizli");
        System.out.println(k.ucret());
    }
}"""
desen('fac1', '**Factory (fabrika)** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.',
  [('Tanım: nesne üretme işini tek yere (fabrikaya) toplar', ['nesne uret', 'nesne olustur', 'uretme isi', 'uretimi', 'uretim isi', 'nesnenin uretil', 'nesnenin olustur'], 6),
   ('Ne iş yapar: istenen türe göre doğru sınıftan nesne verir', ['ture gore', 'turune gore', 'istenen tur', 'hangi sinif', 'hangi nesne', 'dogru sinif', 'dogru nesne'], 5),
   ('Kullanan kod üretilen sınıfı bilmez, ortak üst tiple çalışır', ['bilmez', 'bilmeden', 'bilmesi gerek', 'bilmek zorunda', 'ust tip', 'arayuz', 'ust sinif'], 3),
   YARATIMSAL,
   ('Örnek: kargo, araç, pizza fabrikası gibi', ['kargo', 'pizza', 'arac', 'araba', 'hayvan', 'sekil', 'ornegin', 'mesela'], 4)],
  ['**Factory**, **nesne üretme işini** (`new`) tek bir yerde, fabrikada toplayan **yaratımsal** bir tasarım desenidir.',
   '**Ne iş yapar?** İstenen **türe göre** doğru sınıftan nesne üretir ve ortak üst tiple (arayüz ya da üst sınıf) geri verir. Kullanan kod hangi sınıfın üretildiğini **bilmek zorunda kalmaz**. Yeni bir tür eklenince yalnız fabrika değişir.',
   '**Örneğin** kargo programında `KargoFabrikasi.uret("hizli")` çağrısı `HizliKargo`, başka bir tür istenince `StandartKargo` nesnesi verir.'],
  FAC, '40')
desen('fac2', 'Bir oyunda "kedi", "köpek", "kuş" gibi bir ad verilince o hayvanın nesnesi üretilecek; oyunun geri kalanı sınıf adlarını bilmeyecek. Hangi tasarım desenini kullanırsınız? Bu desenin ne iş yaptığını ve faydasını açıklayınız.',
  [('Desenin adı: Factory (fabrika)', ['factory', 'fabrika'], 7),
   ('Ne iş yapar: türe göre nesne üretir', ['ture gore', 'turune gore', 'ada gore', 'adina gore', 'nesne uret', 'nesne olustur', 'nesnesini uret', 'nesnesini olustur'], 5),
   ('Üretim (new) tek yerde toplanır', ['tek yer', 'tek bir yer', 'bir yerde', 'dagilmaz'], 3),
   ('Fayda: yeni tür eklemek kolay, kullanan kod değişmez', ['yeni tur', 'yeni hayvan', 'yeni bir', 'degismez', 'kolay'], 3),
   YARATIMSAL],
  ['Uygun desen **Factory**\'dir (fabrika); **yaratımsal** gruptadır.',
   'Fabrikaya hayvanın adı verilir, o da **ada göre** doğru sınıftan **nesne üretip** ortak `Hayvan` tipiyle geri verir. Böylece `new Kedi()`, `new Kopek()` satırları koda dağılmaz, üretim **tek bir yerde** toplanır.',
   '**Faydası:** oyuna **yeni bir hayvan** eklenince sınıfı yazılır ve yalnız fabrikaya eklenir; oyunun geri kalanı **değişmez**.'],
  """interface Hayvan { String ses(); }
class Kedi implements Hayvan { public String ses() { return "Miyav"; } }
class Kopek implements Hayvan { public String ses() { return "Hav"; } }
class HayvanFabrikasi {
    public static Hayvan uret(String ad) {
        if (ad.equals("kedi")) return new Kedi();
        return new Kopek();
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(HayvanFabrikasi.uret("kedi").ses());
    }
}""", 'Miyav')

desen('obs1', '**Observer (gözlemci)** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.',
  [('Tanım: bir nesne değişince ona bağlı nesneler haber alır', ['degisince', 'degistiginde', 'degisiklik', 'degisirse', 'durumu degis'], 5),
   ('Ne iş yapar: abonelere kendiliğinden haber verir', ['haber ver', 'haber gid', 'haberdar', 'bildirim', 'bildirir', 'haber gonder', 'duyur'], 6),
   ('Parçalar: yayıncı (subject) ve gözlemciler / aboneler', ['abone', 'gozlemci', 'subject', 'yayinci'], 3),
   DAVRANISSAL,
   ('Örnek: YouTube kanalı, haber sitesi, buton tıklaması', ['youtube', 'kanal', 'haber sitesi', 'buton', 'dergi', 'hava durumu', 'ornegin', 'mesela'], 4)],
  ['**Observer**, bir nesnenin durumu **değişince** ona **abone** olan bütün nesnelere kendiliğinden **haber verilmesini** sağlayan **davranışsal** bir tasarım desenidir. İlişki bire çoktur.',
   '**Ne iş yapar?** Yayıncı (subject) abone listesini tutar. Bir değişiklik olunca listedeki her gözlemciye (observer) haber verir; gözlemci de kendi işini yapar. Aboneler "değişti mi?" diye sürekli sormak zorunda kalmaz.',
   '**Örneğin** bir YouTube kanalına video yüklenince bütün abonelere bildirim gider: kanal yayıncı, aboneler gözlemcidir.'],
  """import java.util.ArrayList;
interface Gozlemci { void haberAl(String video); }
class Abone implements Gozlemci {
    public void haberAl(String video) { System.out.println("Yeni video: " + video); }
}
class Kanal {
    private ArrayList<Gozlemci> aboneler = new ArrayList<>();
    public void aboneOl(Gozlemci g) { aboneler.add(g); }
    public void videoYukle(String video) {
        for (Gozlemci g : aboneler) g.haberAl(video);
    }
}
public class Main {
    public static void main(String[] args) {
        Kanal k = new Kanal();
        k.aboneOl(new Abone());
        k.videoYukle("Java dersi");
    }
}""", 'Yeni video: Java dersi')
desen('obs2', 'Bir mağaza uygulamasında ürünün fiyatı düşünce, o ürünü takip eden bütün kullanıcılara mesaj gidecek. Hangi tasarım desenini kullanırsınız? Bu desenin parçalarını ve ne iş yaptığını açıklayınız.',
  [('Desenin adı: Observer (gözlemci)', ['observer', 'gozlemci'], 7),
   ('Yayıncı (subject): ürün, takipçi listesini tutar', ['subject', 'yayinci', 'liste'], 4),
   ('Gözlemciler: takip eden kullanıcılar', ['kullanici', 'abone', 'takipci', 'takip eden'], 3),
   ('Ne iş yapar: değişince hepsine haber verir', ['haber ver', 'haber gid', 'haberdar', 'bildirim', 'mesaj gid', 'mesaj gonder', 'hepsine'], 4),
   DAVRANISSAL],
  ['Uygun desen **Observer**\'dır (gözlemci); **davranışsal** gruptadır.',
   '• **Yayıncı (subject):** üründür; kendisini takip edenlerin **listesini** tutar. • **Gözlemciler (observer):** ürünü takip eden **kullanıcılardır**.',
   '**Ne iş yapar?** Fiyat değişince ürün, listedeki gözlemcilerin **hepsine haber verir**. Yeni bir kullanıcı takibe başlarsa yalnız listeye eklenir, ürünün kodu değişmez.'],
  """import java.util.ArrayList;
interface Gozlemci { void haberAl(int fiyat); }
class Kullanici implements Gozlemci {
    public void haberAl(int fiyat) { System.out.println("Fiyat dustu: " + fiyat); }
}
class Urun {
    private ArrayList<Gozlemci> takipciler = new ArrayList<>();
    public void takipEt(Gozlemci g) { takipciler.add(g); }
    public void fiyatDegisti(int fiyat) {
        for (Gozlemci g : takipciler) g.haberAl(fiyat);
    }
}
public class Main {
    public static void main(String[] args) {
        Urun u = new Urun();
        u.takipEt(new Kullanici());
        u.takipEt(new Kullanici());
        u.fiyatDegisti(80);
    }
}""", 'Fiyat dustu: 80\nFiyat dustu: 80')

desen('str1', '**Strategy (strateji)** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.',
  [('Tanım: aynı işi yapan algoritmalar ayrı sınıflara konur', ['algoritma', 'farkli yol', 'farkli yontem', 'ayri sinif', 'yapilis yolu'], 6),
   ('Ne iş yapar: hangisinin kullanılacağı çalışırken seçilir / değişir', ['calisirken', 'calisma zaman', 'calisma an', 'secilir', 'secile', 'secmey', 'degistirilir', 'degistirilebil', 'degistirebil', 'degistirmey', 'birbirinin yerine'], 5),
   ('Ortak arayüz; if–else zinciri biter', ['arayuz', 'interface', 'if else', 'else'], 3),
   DAVRANISSAL,
   ('Örnek: ödeme yöntemi, rota seçimi, sıralama', ['odeme', 'kart', 'nakit', 'rota', 'siralama', 'harita', 'ornegin', 'mesela'], 4)],
  ['**Strategy**, aynı işi farklı yollarla yapan **algoritmaları ayrı sınıflara** koyan **davranışsal** bir tasarım desenidir.',
   '**Ne iş yapar?** Hangi algoritmanın kullanılacağını program **çalışırken** seçmeyi ve değiştirmeyi sağlar. Algoritmalar ortak bir **arayüzü** uygular, bu yüzden biri çıkarılıp yerine öteki konabilir. Uzun `if – else` zinciri gerekmez.',
   '**Örneğin** alışverişte ödeme yöntemi: `KartlaOde` ve `NakitOde` birer stratejidir, kullanıcı hangisini seçerse sepet onu çalıştırır.'],
  """interface OdemeYontemi { void ode(int tutar); }
class KartlaOde implements OdemeYontemi {
    public void ode(int tutar) { System.out.println("Kart : " + tutar); }
}
class NakitOde implements OdemeYontemi {
    public void ode(int tutar) { System.out.println("Nakit : " + tutar); }
}
class Sepet {
    private OdemeYontemi yontem;
    public void setYontem(OdemeYontemi y) { yontem = y; }
    public void bitir(int tutar) { yontem.ode(tutar); }
}
public class Main {
    public static void main(String[] args) {
        Sepet s = new Sepet();
        s.setYontem(new KartlaOde());
        s.bitir(100);
        s.setYontem(new NakitOde());
        s.bitir(50);
    }
}""", 'Kart : 100\nNakit : 50')
desen('str2', 'Harita uygulamasında rota; araba, yürüyüş ya da bisiklet seçimine göre farklı hesaplanıyor ve kullanıcı seçimini istediği an değiştirebiliyor. Hangi tasarım desenini kullanırsınız? Ne iş yaptığını ve faydasını açıklayınız.',
  [('Desenin adı: Strategy (strateji)', ['strategy', 'strateji'], 7),
   ('Her hesaplama yolu ayrı bir sınıf / algoritma', ['ayri sinif', 'ayri bir sinif', 'algoritma', 'birer sinif'], 4),
   ('Ne iş yapar: çalışırken seçilir ve değiştirilir', ['calisirken', 'calisma zaman', 'calisma an', 'secilen', 'secilir', 'secile', 'secmey', 'degistirilir', 'degistirilebil', 'degistirebil', 'degistirmey', 'birbirinin yerine'], 4),
   ('Fayda: if–else biter, yeni yöntem eklemek kolay', ['if else', 'else', 'yeni yontem', 'yeni sinif', 'yeni bir', 'kolay'], 3),
   DAVRANISSAL],
  ['Uygun desen **Strategy**\'dir (strateji); **davranışsal** gruptadır.',
   'Araba, yürüyüş ve bisiklet hesapları ortak bir arayüzü uygulayan **ayrı sınıflar** olur; her biri bir **algoritmadır**. Harita, seçilen stratejiyi kullanır ve kullanıcı seçimini değiştirince strateji de **çalışırken değiştirilir**.',
   '**Faydası:** uzun `if – else` zinciri gerekmez. Otobüs rotası istenirse **yeni bir sınıf** yazmak yeter, eski hesaplara dokunulmaz.'],
  """interface Rota { int dakika(int km); }
class Araba implements Rota { public int dakika(int km) { return km * 2; } }
class Yuruyus implements Rota { public int dakika(int km) { return km * 12; } }
class Harita {
    private Rota rota;
    public void setRota(Rota r) { rota = r; }
    public int sure(int km) { return rota.dakika(km); }
}
public class Main {
    public static void main(String[] args) {
        Harita h = new Harita();
        h.setRota(new Araba());
        System.out.println(h.sure(5));
        h.setRota(new Yuruyus());
        System.out.println(h.sure(5));
    }
}""", '10\n60')

SIN = """class Ayarlar {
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
}"""
desen('sin1', '**Singleton** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.',
  [('Tanım: sınıftan yalnız bir nesne oluşur', ['tek nesne', 'tek bir nesne', 'yalniz bir', 'yalnizca bir', 'sadece bir', 'sadece tek', 'bir nesne olus', 'bir nesne uret', 'bir tane nesne', 'en fazla bir', 'tek ornek', 'ikinci nesne'], 7),
   ('Ne iş yapar: herkes aynı nesneye tek noktadan ulaşır', ['ayni nesne', 'her yerden', 'tek nokta', 'ayni nokta', 'ortak kullan', 'herkes'], 4),
   ('Nasıl: private yapıcı, static getInstance()', ['private', 'getinstance', 'static'], 3),
   YARATIMSAL,
   ('Örnek: ayarlar, veritabanı bağlantısı, log', ['ayar', 'veritabani', 'veri tabani', 'log', 'yazici', 'ornegin', 'mesela'], 4)],
  ['**Singleton**, bir sınıftan **yalnız bir nesne** oluşmasını sağlayan **yaratımsal** bir tasarım desenidir.',
   '**Ne iş yapar?** Programın her yerinden **aynı nesneye** tek noktadan ulaşılır; ikinci bir kopya oluşmaz. Bunun için yapıcı `private` yapılır (dışarıdan `new` yazılamaz), tek nesne `static` alanda tutulur ve `getInstance()` metodu hep onu verir.',
   '**Örneğin** program ayarları ya da veritabanı bağlantısı bir tanedir; bütün sınıflar aynısını kullanır.'],
  SIN, 'true')
desen('sin2', 'Bir programda bütün sınıflar aynı veritabanı bağlantısını kullanmalı, ikinci bir bağlantı nesnesi oluşmamalı. Hangi tasarım desenini kullanırsınız? Bunun nasıl sağlandığını açıklayınız.',
  [('Desenin adı: Singleton', ['singleton'], 7),
   ('Sınıftan yalnız bir nesne olur', ['tek nesne', 'tek bir nesne', 'yalniz bir', 'yalnizca bir', 'sadece bir', 'sadece tek', 'bir nesne olus', 'bir nesne uret', 'bir tane nesne', 'en fazla bir', 'tek ornek', 'ikinci nesne', 'ikinci bir'], 4),
   ('Yapıcı private: dışarıdan new yapılamaz', ['private', 'new yap', 'new yaz', 'new ile'], 4),
   ('static getInstance() hep aynı nesneyi verir', ['getinstance', 'static', 'ayni nesne'], 3),
   YARATIMSAL],
  ['Uygun desen **Singleton**\'dır; **yaratımsal** gruptadır. Sınıftan **yalnız bir nesne** olmasını sağlar.',
   '**Nasıl sağlanır?** • Yapıcı `private` yapılır, böylece dışarıdan `new` **yazılamaz**. • Tek nesne sınıfın içinde `static` bir alanda tutulur. • `getInstance()` metodu nesne yoksa üretir, varsa **aynı nesneyi** verir.',
   'Bütün sınıflar `Baglanti.getInstance()` ile aynı bağlantıyı kullanır.'],
  SIN.replace('Ayarlar', 'Baglanti'), 'true')

desen('bui1', '**Builder (inşa edici)** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.',
  [('Tanım: çok parçalı / karmaşık nesneyi kurar', ['karmasik', 'cok parca', 'cok parametre', 'parcali', 'parcalar'], 5),
   ('Ne iş yapar: adım adım, istenen parçalar eklenerek kurulur', ['adim adim', 'parca parca', 'tek tek', 'sirayla', 'asama asama'], 6),
   ('Uzun yapıcılardan kurtarır; sonda build() nesneyi verir', ['build', 'yapici', 'constructor', 'okunma', 'okunakli'], 3),
   YARATIMSAL,
   ('Örnek: hamburger, bilgisayar, ev kurma', ['hamburger', 'pizza', 'bilgisayar', 'ev', 'araba', 'ornegin', 'mesela'], 4)],
  ['**Builder**, çok parçalı, **karmaşık** bir nesneyi **adım adım** kuran **yaratımsal** bir tasarım desenidir.',
   '**Ne iş yapar?** İstenen parçalar tek tek eklenir, en sonda `build()` metodu hazır nesneyi verir. Böylece `new Hamburger(true, false, true, 2)` gibi çok parametreli ve okunmayan **yapıcılara** gerek kalmaz; istenmeyen parça hiç yazılmaz.',
   '**Örneğin** hamburger siparişinde peynir ve domates eklenir, turşu eklenmez; sonunda istenen hamburger hazır olur.'],
  """class Hamburger {
    private String icindekiler;
    private Hamburger(String i) { icindekiler = i; }
    public String toString() { return icindekiler; }
    static class Builder {
        private String liste = "Ekmek, kofte";
        public Builder peynir() { liste += ", peynir"; return this; }
        public Builder domates() { liste += ", domates"; return this; }
        public Hamburger build() { return new Hamburger(liste); }
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Hamburger.Builder().peynir().domates().build());
    }
}""", 'Ekmek, kofte, peynir, domates')
desen('bui2', '`Bilgisayar` sınıfının yapıcısı RAM, disk, ekran kartı, kasa gibi çoğu isteğe bağlı 10 parametre alıyor; kod okunmuyor. Hangi tasarım desenini kullanırsınız? Ne iş yaptığını açıklayıp Factory deseninden farkını yazınız.',
  [('Desenin adı: Builder (inşa edici)', ['builder', 'insa edici'], 7),
   ('Ne iş yapar: nesneyi adım adım kurar', ['adim adim', 'parca parca', 'tek tek', 'asama asama'], 5),
   ('Yalnız istenen parçalar eklenir, sonda build()', ['istenen parca', 'istedigi parca', 'istenmeyen', 'build', 'istege bagli'], 3),
   ('Factory farkı: o hangi nesnenin üretileceğini seçer', ['hangi nesne', 'hangi sinif', 'hangi tur', 'ture gore', 'tek seferde', 'tek adimda'], 3),
   YARATIMSAL],
  ['Uygun desen **Builder**\'dır (inşa edici); **yaratımsal** gruptadır.',
   '**Ne iş yapar?** Nesneyi **adım adım** kurar: `ram(16)`, `disk(512)` gibi adımlarla yalnız **istenen parçalar** eklenir, sonda `build()` hazır nesneyi verir. Hangi değerin ne olduğu koddan okunur.',
   '**Factory\'den farkı:** Factory **hangi nesnenin** üretileceğini seçer ve onu tek seferde verir. Builder ise tek bir nesneyi parçalarını seçerek kurar.'],
  """class Bilgisayar {
    private int ram, disk;
    private Bilgisayar(int ram, int disk) { this.ram = ram; this.disk = disk; }
    public String toString() { return ram + " GB RAM, " + disk + " GB disk"; }
    static class Builder {
        private int ram = 8, disk = 256;
        public Builder ram(int r) { ram = r; return this; }
        public Builder disk(int d) { disk = d; return this; }
        public Bilgisayar build() { return new Bilgisayar(ram, disk); }
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Bilgisayar.Builder().ram(16).build());
    }
}""", '16 GB RAM, 256 GB disk')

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
  [('abstract class', [r'abstract\s+class\s+\w+'], 8),
   ('Gövdesiz soyut metot', [r'abstract\s+(?!class)[\w<>]+\s+\w+\s*\([^)]*\)\s*;'], 5),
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
   ('İçeride T tipinin kullanılması', [r'<\s*T\s*>\s*\w+\s*=', r'\bT\s+\w+'], 4),
   ('Kullanırken tip verilmesi: Kutu<Integer>', [r'\w+\s*<\s*(Integer|String|Double|Character|Boolean|Long)\s*>\s*\w+\s*=\s*new'], 5)],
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
   ('throws (metot başlığında)', [r'\)\s*throws\s+\w+'], 4),
   ('Koşul', [r'if\s*\('], 3)],
  ['Üç anahtar: **`extends Exception`**, **`throw new`**, **`throws`**.'],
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

kod(11, 'kk12', 'Bütün kitapları listeleyen bir Spring Boot **controller** sınıfı yazınız (`BookRepo` hazır).',
  [('@RestController', [r'@(Rest)?Controller'], 7),
   ('@GetMapping ve adres', [r'@(Get|Request)Mapping\s*\(\s*"'], 7),
   ('Repo\'nun Spring\'den alınması', [r'@Autowired', r'private\s+final\s+BookRepo'], 2),
   ('Metot kitapları döndürüyor', [r'findAll\s*\('], 4)],
  ['Anahtarlar işaretlerdir: sınıfın üstünde **`@RestController`**, metodun üstünde **`@GetMapping("/adres")`**.'],
  SPRING)

TANIM = lambda *s: {'tur': 'anlat', 'slot': list(s)}
KOD = lambda *s: {'tur': 'kod', 'slot': list(s)}
DESEN = {'tur': 'desen', 'slot': [12]}
# Rastgele deneme: 1 desen (20) + 4 tanım (10) + 2 kod (20). Tanım ve kod tahtadaki öteki 7 başlıktan gelir.
KALIP = [DESEN, TANIM(0, 1, 2, 3, 4), TANIM(5, 6, 7), TANIM(8, 9, 10), TANIM(7, 11), KOD(1, 2, 4, 5, 6, 7), KOD(8, 9, 10, 11)]
DENEMELER = [   # her desen bir denemede; tanım soruları denemeler arasında tekrar etmez
    {'id': 'final1', 'title': 'Final denemesi 1', 'ids': ['fac1', 'pol1', 'kar1', 'exc1', 'spr1', 'kk1', 'kk7']},
    {'id': 'final2', 'title': 'Final denemesi 2', 'ids': ['obs1', 'kap1', 'abs1', 'gen1', 'uml1', 'kk5', 'kk8']},
    {'id': 'final3', 'title': 'Final denemesi 3', 'ids': ['str1', 'kal1', 'ara1', 'kol1', 'spr2', 'kk4', 'kk9']},
    {'id': 'final4', 'title': 'Final denemesi 4', 'ids': ['sin1', 'soy1', 'ara2', 'exc2', 'uml2', 'kk2', 'kk10']},
    {'id': 'final5', 'title': 'Final denemesi 5', 'ids': ['bui1', 'ntp1', 'abs2', 'gen2', 'kedi1', 'kk3', 'kk12']},
]
KONU = {'kalitim': 1, 'kapsulleme': 2, 'soyutlama': 3, 'polimorfizm': 4, 'soyut': 5, 'arayuz': 6, 'karsilastirma': 7, 'uml': 7, 'kargo': 7,
        'generic': 8, 'exception': 9, 'koleksiyon': 10, 'spring': 11, 'desen': 12}
for x in S: x.setdefault('tur', 'anlat'); x.setdefault('puan', 10)
