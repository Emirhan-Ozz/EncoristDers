"""MBP205 finali: yeni konuların anlatma soruları ve kod yazma soruları (yazili.py'nin listelerine ekler).
Kod sorusu (kod()): anahtarlar düzenli ifadedir, ağırlıkların toplamı 15. Hocanın puanlaması: vizede 15 puanlık kalıtım
sorusunda extends 10, içerik 5 puandı; burada da puanın çoğu anahtar kelimelerden gelir."""
import re
from yazili import S, SLOTS, q

SLOTS.update({8: 'Generic sınıflar', 9: 'Exception handling', 10: 'List, HashSet, HashMap', 11: 'Spring Boot ve MVC', 12: 'Tasarım desenleri'})
for x in S: x.update(tur='anlat', puan=14)
_eski = len(S)

def kod(slot, id, soru, keys, cevap, kod, out=None):
    assert abs(sum(k[2] for k in keys) - 15) < 1e-9, id
    for k in keys: [re.compile(r) for r in k[1]]
    S.append({'slot': slot, 'id': id, 'q': soru, 'tur': 'kod', 'puan': 15, 'keys': [{'k': k[0], 're': k[1], 'w': k[2]} for k in keys],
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

q(12, 'gof1', 'Tasarım deseni nedir? GoF kimdir ve desenler hangi üç gruba ayrılır? Her gruptan birer örnek veriniz.',
  [('Sık problemlere tekrar kullanılabilir çözüm', ['cozum', 'kalip', 'tekrar kullan'], 2.5),
   ('GoF: Gang of Four, dört yazar', ['gang of four', 'dortlu', 'dort yazar', 'dort kisi'], 2),
   ('Yaratımsal (Singleton, Factory...)', ['yaratimsal', 'creational', 'olusturucu'], 1.5),
   ('Yapısal (Adapter, Facade...)', ['yapisal', 'structural'], 1.5),
   ('Davranışsal (Observer, Strategy...)', ['davranissal', 'behavioral'], 1.5),
   ('Örnek desen adı', ['singleton', 'factory', 'builder', 'adapter', 'facade', 'decorator', 'proxy', 'observer', 'strategy'], 1)],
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

# ======================================================================= kod yazma (15 puan)
MAIN = '\npublic class Main {\n    public static void main(String[] args) {\n        %s\n    }\n}'
kod(1, 'kk1', '`Hayvan` sınıfından **kalıtım alan** bir `Kedi` sınıfı yazınız. `sesCikar()` metodunu Kedi\'ye göre yeniden yazınız.',
  [('extends ile kalıtım', [r'class\s+\w+\s+extends\s+\w+'], 10),
   ('Override: metot alt sınıfta yeniden yazılmış', [r'@Override', r'(void\s+\w+\s*\([^)]*\))[\s\S]*\1'], 3),
   ('Üst sınıf ve metot içeriği', [r'println'], 2)],
  ['Puanın çoğu **`extends`** kelimesinde. Önce üst sınıfı, sonra `class Kedi extends Hayvan` satırını yaz; metodun içi kısa olabilir.'],
  '''class Hayvan {
    void sesCikar() { System.out.println("..."); }
}
class Kedi extends Hayvan {
    @Override
    void sesCikar() { System.out.println("Miyav"); }
}''' + MAIN % 'new Kedi().sesCikar();', 'Miyav')

kod(2, 'kk2', 'Bakiyesi dışarıdan doğrudan değiştirilemeyen bir `Hesap` sınıfı yazınız (**kapsülleme**). Bakiye negatif olamasın.',
  [('private alan', [r'private\s+\w+\s+\w+\s*(=|;)'], 7),
   ('Getter metodu', [r'public\s+\w+\s+get\w+\s*\('], 3),
   ('Setter metodu', [r'public\s+void\s+set\w+\s*\('], 3),
   ('Setter içinde kontrol', [r'if\s*\('], 2)],
  ['Anahtar üçlü: **`private` alan + getter + setter**. Kontrolü (`if`) setter içine yaz.'],
  '''class Hesap {
    private int bakiye = 100;
    public int getBakiye() { return bakiye; }
    public void setBakiye(int bakiye) {
        if (bakiye >= 0) this.bakiye = bakiye;
    }
}''' + MAIN % 'Hesap h = new Hesap(); h.setBakiye(-50); System.out.println(h.getBakiye());', '100')

kod(4, 'kk3', '**Çok biçimliliği** gösteren bir kod yazınız: farklı hayvanları tek listede tutup hepsinin sesini çıkartınız.',
  [('Üst sınıf tipinde referans ya da liste', [r'(List|ArrayList)\s*<\s*\w+\s*>\s*\w+\s*=', r'\b(?!Main\b)([A-Z]\w*)\s+\w+\s*=\s*new\s+(?!\1\b)[A-Z]\w*\s*\(', r'\w+\[\]\s*\w+\s*='], 7),
   ('Alt sınıflar extends (ya da implements) ile', [r'\b(extends|implements)\b'], 4),
   ('Metot alt sınıfta yeniden yazılmış', [r'@Override', r'(void\s+\w+\s*\(\s*\))[\s\S]*\1'], 2),
   ('Aynı çağrı farklı nesnelerde', [r'for\s*\(', r'\w+\.\w+\(\)\s*;'], 2)],
  ['Anahtar satır: **üst sınıf tipi = alt sınıf nesnesi**. `Hayvan h = new Kedi();` ya da `ArrayList<Hayvan>`.'],
  '''import java.util.ArrayList;
class Hayvan { void ses() { System.out.println("..."); } }
class Kedi extends Hayvan { @Override void ses() { System.out.println("Miyav"); } }
class Kopek extends Hayvan { @Override void ses() { System.out.println("Hav"); } }''' + MAIN % '''ArrayList<Hayvan> liste = new ArrayList<>();
        liste.add(new Kedi());
        liste.add(new Kopek());
        for (Hayvan h : liste) h.ses();''', 'Miyav\nHav')

kod(5, 'kk4', 'Soyut bir metodu olan **soyut** `Sekil` sınıfı ve ondan türeyen `Kare` sınıfını yazınız.',
  [('abstract class', [r'abstract\s+class\s+\w+'], 6),
   ('Gövdesiz soyut metot', [r'abstract\s+(?!class)[\w<>]+\s+\w+\s*\([^)]*\)\s*;'], 4),
   ('extends ile türetme', [r'class\s+\w+\s+extends\s+\w+'], 3),
   ('Soyut metot alt sınıfta yazılmış', [r'return', r'println'], 2)],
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
  [('interface', [r'interface\s+\w+'], 6),
   ('implements', [r'class\s+\w+[\w\s]*\bimplements\s+\w+'], 6),
   ('Arayüzde gövdesiz metot', [r'\)\s*;'], 1.5),
   ('Sınıfta metot public yazılmış', [r'public\s+void\s+\w+\s*\('], 1.5)],
  ['İki anahtar kelime: **`interface`** ve **`implements`**. Sınıftaki metodun başına `public` yazmayı unutma, yoksa derlenmez.'],
  '''interface Ucabilir {
    void uc();
}
class Kus implements Ucabilir {
    @Override
    public void uc() { System.out.println("Kus ucuyor"); }
}''' + MAIN % 'new Kus().uc();', 'Kus ucuyor')

kod(7, 'kk6', '`Hayvan` sınıfından kalıtım alan ve **iki arayüzü** birden uygulayan `Ordek` sınıfını yazınız.',
  [('extends (tek üst sınıf)', [r'class\s+\w+\s+extends\s+\w+'], 5),
   ('implements, extends\'ten sonra', [r'extends\s+\w+\s+implements\s+\w+'], 5),
   ('İki arayüz virgülle', [r'implements\s+\w+\s*,\s*\w+'], 3),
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
  [('Sınıf adından sonra <T>', [r'class\s+\w+\s*<\s*[A-Z]\w*\s*>'], 8),
   ('İçeride T tipinin kullanılması', [r'<\s*T\s*>\s*\w+\s*=', r'\bT\s+\w+'], 3),
   ('Kullanırken tip verilmesi: Kutu<Integer>', [r'\w+\s*<\s*(Integer|String|Double|Character|Boolean|Long)\s*>\s*\w+\s*=\s*new'], 4)],
  ['Anahtar kısım **`class Kutu<T>`**. Kullanırken `Kutu<Integer>`; `Kutu<int>` yazılmaz.'],
  '''class Kutu<T> {
    private T eleman;
    public void koy(T eleman) { this.eleman = eleman; }
    public T al() { return eleman; }
}''' + MAIN % '''Kutu<Integer> k = new Kutu<>();
        k.koy(5);
        System.out.println(k.al());''', '5')

kod(9, 'kk8', 'Sıfıra bölme hatasını yakalayan ve her durumda "Bitti" yazan bir kod yazınız.',
  [('try', [r'\btry\s*\{'], 4),
   ('catch (hata türü ile)', [r'catch\s*\(\s*\w*(Exception|Throwable)\s+\w+\s*\)'], 5),
   ('finally', [r'\bfinally\s*\{'], 4),
   ('Bölme işlemi ve mesaj', [r'/\s*\w+'], 2)],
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
  [('extends Exception', [r'extends\s+(Runtime)?Exception'], 6),
   ('throw new', [r'\bthrow\s+new\s+\w+'], 4),
   ('throws (metot başlığında)', [r'\)\s*throws\s+\w+'], 3),
   ('Koşul', [r'if\s*\('], 2)],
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
  [('HashMap<Integer, String> tanımı', [r'Map\s*<\s*\w+\s*,\s*\w+\s*>\s*\w+'], 6),
   ('new HashMap', [r'new\s+HashMap'], 2),
   ('put ile ekleme', [r'\.put\s*\('], 4),
   ('get ile okuma', [r'\.get\s*\('], 3)],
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
  [('ArrayList tanımı', [r'new\s+(ArrayList|LinkedList)\s*<'], 5),
   ('HashSet tanımı', [r'new\s+HashSet\s*<'], 5),
   ('add ile ekleme', [r'\.add\s*\('], 3),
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
  [('@RestController', [r'@(Rest)?Controller'], 5),
   ('@GetMapping ve adres', [r'@(Get|Request)Mapping\s*\(\s*"'], 5),
   ('Repo\'nun Spring\'den alınması', [r'@Autowired', r'private\s+final\s+BookRepo'], 2),
   ('Metot kitapları döndürüyor', [r'findAll\s*\('], 3)],
  ['Anahtarlar işaretlerdir: sınıfın üstünde **`@RestController`**, metodun üstünde **`@GetMapping("/adres")`**.'],
  SPRING)

ANLAT = lambda *s: {'tur': 'anlat', 'slot': list(s)}
KOD = lambda *s: {'tur': 'kod', 'slot': list(s)}
# Rastgele yazılının kalıbı: 5 anlatma (14 puan) + 2 kod yazma (15 puan) = 100
KALIP = [ANLAT(1, 2, 3, 4), ANLAT(5, 6, 7), ANLAT(8, 9, 10), ANLAT(11), ANLAT(12), KOD(1, 2, 4, 5, 6, 7), KOD(8, 9, 10, 11)]
DENEMELER = [
    {'id': 'f1', 'title': 'Final denemesi 1', 'ids': ['pol1', 'kar1', 'exc1', 'spr1', 'gof1', 'kk1', 'kk7']},
    {'id': 'f2', 'title': 'Final denemesi 2', 'ids': ['kap1', 'uml1', 'gen1', 'spr2', 'kargo1', 'kk4', 'kk8']},
    {'id': 'f3', 'title': 'Final denemesi 3', 'ids': ['kal1', 'ara1', 'kol1', 'spr1', 'gof1', 'kk5', 'kk10']},
    {'id': 'f4', 'title': 'Final denemesi 4', 'ids': ['soy2', 'abs1', 'exc2', 'spr2', 'kedi1', 'kk2', 'kk12']},
]
KONU = {'kalitim': 1, 'kapsulleme': 2, 'soyutlama': 3, 'polimorfizm': 4, 'soyut': 5, 'arayuz': 6, 'karsilastirma': 7, 'uml': 7, 'kargo': 7,
        'generic': 8, 'exception': 9, 'koleksiyon': 10, 'spring': 11, 'desen': 12}
for x in S[_eski:]: x.setdefault('tur', 'anlat'); x.setdefault('puan', 14)
