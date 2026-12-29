"""MBP205 final konuları: Kargo Projesi, generic, exception, koleksiyonlar, Spring Boot, tasarım desenleri.
Kaynak: hocanın H9, H10_1, H10_2, H12 kodları, Kargo Projesi.pdf ve final tahtası. content.py'nin listelerine ekler."""
from content import T, TRAPS, TOPIC_RULES, add, h, p, ul, code, table, trap, tip, low

# ======================================================================= Kargo
add('kargo', 'Kargo Projesi: soyut sınıf ve arayüz birlikte', 'Kargo Projesi.pdf',
    p('Hocanın verdiği proje, kendi cümlesiyle **"soyut sınıf ve arayüzleri daha iyi kavramak"** için. Bir şirketin **Standart** ve **Hızlı** kargoları var; ortak bilgileri aynı, **ücret hesaplama** ve **teslimat** türe göre değişiyor.'),
    table(['Parça', 'Türü', 'Neden?'],
          ['`Gonderi`', 'soyut sınıf', 'Ortak alanlar (`takipNo`, `agirlik`, `ucret`...) ve ortak kod burada; "gönderi" diye tek başına bir nesne olmaz'],
          ['`Sigortalanabilir`', 'arayüz', 'Yetenek: sigorta yapılabilir. Ücretler **sabit**: standart 100, hızlı 500'],
          ['`TeslimEdilebilir`', 'arayüz', 'Yetenek: teslim edilebilir'],
          ['`StandartKargo`, `HizliKargo`', 'normal sınıf', '`extends Gonderi`; soyut metotları yazar'],
          ['`Sistem`', 'normal sınıf', '`ArrayList<Gonderi>` tutar, menüyü çalıştırır; `Main` yalnız `baslat()` çağırır']),
    code('''interface Sigortalanabilir {
    double standartSigortaUcreti = 100;    // sabit (public static final)
    double hizliSigortaUcreti = 500;
    void sigortaIslemiYap();
}
interface TeslimEdilebilir {
    void teslimEt();
}
abstract class Gonderi implements Sigortalanabilir, TeslimEdilebilir {
    protected String takipNo;
    protected double agirlik, ucret;
    protected boolean teslimDurumu = false;
    public Gonderi(String takipNo, double agirlik) {
        this.takipNo = takipNo;
        this.agirlik = agirlik;
        this.ucret = ucretHesapla();       // hangi sürüm? nesnenin türüne göre
    }
    public abstract double ucretHesapla(); // her tür kendi hesabını yazar
}
class StandartKargo extends Gonderi {
    public StandartKargo(String takipNo, double agirlik) { super(takipNo, agirlik); }
    @Override public double ucretHesapla() { return agirlik * 25; }
    @Override public void sigortaIslemiYap() { ucret += standartSigortaUcreti; }
    @Override public void teslimEt() { teslimDurumu = true; }
}
class HizliKargo extends Gonderi {
    public HizliKargo(String takipNo, double agirlik) { super(takipNo, agirlik); }
    @Override public double ucretHesapla() { return agirlik * 40; }
    @Override public void sigortaIslemiYap() { ucret += hizliSigortaUcreti; }
    @Override public void teslimEt() { teslimDurumu = true; }
}
public class Main {
    public static void main(String[] args) {
        Gonderi[] kargolar = { new StandartKargo("S3452", 2), new HizliKargo("H7659", 2) };
        for (Gonderi g : kargolar) {
            g.sigortaIslemiYap();
            System.out.println(g.takipNo + " : " + g.ucret);
        }
    }
}''', 'S3452 : 150.0\nH7659 : 580.0', run=True),
    ul('**Kalıtım:** `StandartKargo extends Gonderi`',
       '**Kapsülleme:** alanlar `protected`, `Sistem` içindeki liste `private`',
       '**Soyutlama:** `ucretHesapla()` ne yapılacağını söyler, nasılını alt sınıf yazar',
       '**Çok biçimlilik:** `ArrayList<Gonderi>` iki kargo türünü birlikte tutar'),
    tip('Bu proje dört prensibi ve iki sınıf çeşidini birden içeriyor. "Örnek vererek açıklayınız" sorularında hazır örnek olarak kullan.'),
    trap('Soyut sınıf arayüzü uygularken metotları yazmak **zorunda değildir**: `Gonderi` içinde `teslimEt()` yok. Zorunluluk ilk **normal** alt sınıfa geçer.'))

# ======================================================================= Generic
add('generic', 'Generic (jenerik) sınıflar', 'H9 · IntKutu, StringKutu, Kutu<T>',
    p('**Generic sınıf:** içinde kullanacağı **tipi sonradan**, nesne oluşturulurken alan sınıftır. Tip yerine `<T>` yazılır; `T` bir **tip parametresidir** (Type).'),
    p('**Neden gerekli?** Derste önce sayılar için `IntKutu`, sonra kelimeler için `StringKutu` yazıldı. İki sınıfın kodu aynıydı, yalnız tip farklıydı. `Kutu<T>` ikisinin yerini tek sınıfla alır.'),
    code('''import java.util.ArrayList;

class Kutu<T> {
    ArrayList<T> liste = new ArrayList<>();

    public void kutuyaKoy(T eleman) {
        liste.add(eleman);
    }
    public T ilkiniAl() {
        return liste.get(0);
    }
    public void kutuyuGor() {
        liste.forEach(System.out::println);
    }
}
public class Main {
    public static void main(String[] args) {
        Kutu<Integer> sayilar = new Kutu<>();
        sayilar.kutuyaKoy(5);
        sayilar.kutuyaKoy(7);
        Kutu<String> gunler = new Kutu<>();
        gunler.kutuyaKoy("Pazartesi");

        sayilar.kutuyuGor();
        String gun = gunler.ilkiniAl();   // tip dönüşümü gerekmez
        System.out.println(gun);
    }
}''', '5\n7\nPazartesi', run=True),
    ul('**Kod tekrarı azalır:** tek sınıf her tiple çalışır.',
       '**Tip güvenliği:** `Kutu<Integer>` içine `"Ali"` koyarsan hata **derleme anında** çıkar.',
       '**Dönüşüm (cast) gerekmez:** `ilkiniAl()` doğrudan `String` verir.'),
    p('`ArrayList<String>`, `HashMap<Integer,String>` de generic sınıflardır; yani generic\'i zaten kullanıyordun.'),
    p('**Tipi sınırlamak:** `class Kutu<T extends Number>` yazılırsa `T` yalnız sayı tipleri olabilir (`Integer`, `Double`). Hocanın kodunda bu kısım yorum satırı olarak duruyor.'),
    trap('`T` yerine **ilkel tip yazılamaz**: `Kutu<int>` hatalı, `Kutu<Integer>` doğru. (`int` → `Integer`, `double` → `Double`)'),
    tip('Kod sorusunda anahtar kısım sınıf adından sonraki **`<T>`** ve kullanırken yazılan **`<Integer>`** gibi tiptir. Tahtadaki örnek: `Kitap<T>`.'))

# ======================================================================= Exception
add('exception', 'Exception handling (hata yakalama)', 'H10_1 · try, catch, finally, throw, throws',
    p('**Exception (istisna):** program **çalışırken** oluşan hatadır (sıfıra bölme, dizi sınırını aşma gibi). Yakalanmazsa program o satırda **durur**. **Exception handling**, hatayı yakalayıp programın devam etmesini sağlamaktır.'),
    table(['Anahtar kelime', 'Görevi'],
          ['`try`', 'Hata çıkabilecek kod buraya yazılır'],
          ['`catch`', 'Hata olursa çalışır; hangi hatayı yakaladığı parantezde yazar'],
          ['`finally`', 'Hata olsa da olmasa da **her durumda** çalışır'],
          ['`throw`', 'Hatayı **fırlatır**: `throw new Exception("Bir hata!");`'],
          ['`throws`', 'Metodun hata fırlatabileceğini **bildirir**: `void dene() throws Exception`']),
    code('''public class Main {
    public static void main(String[] args) {
        int x = 5, y = 0;
        try {
            System.out.println(x / y);
            System.out.println("TRY devam ediyor!");   // buraya gelinmez
        } catch (ArithmeticException a) {
            System.out.println(a.getMessage());
            System.out.println("Islem hatasi olustu");
        } catch (Exception e) {
            System.out.println("Bir hata meydana geldi");
        } finally {
            System.out.println("FINALLY Blogu!");
        }
        System.out.println("Merhaba!");                // program devam eder
    }
}''', '/ by zero\nIslem hatasi olustu\nFINALLY Blogu!\nMerhaba!', run=True),
    ul('Hata çıkınca `try` içinde **kalan satırlar atlanır**, uygun `catch` çalışır.',
       'Birden çok `catch` varsa yalnız **ilk uyan** çalışır.',
       '`Exception` bütün hataların üst sınıfıdır, bu yüzden **en sona** yazılır.'),
    p('**Kendi hatanı yazmak:** `Exception` sınıfından kalıtım alman yeter. Derste `MyException` boş bir sınıf olarak yazıldı.'),
    code('''class YetersizBakiyeException extends Exception {
    public YetersizBakiyeException(String mesaj) {
        super(mesaj);
    }
}
public class Main {
    static void paraCek(int bakiye, int miktar) throws YetersizBakiyeException {
        if (miktar > bakiye) {
            throw new YetersizBakiyeException("Yetersiz Bakiye!");
        }
        System.out.println("Para cekildi");
    }
    public static void main(String[] args) {
        try {
            paraCek(100, 50);
            paraCek(100, 500);
        } catch (YetersizBakiyeException e) {
            System.out.println(e.getMessage());
        }
    }
}''', 'Para cekildi\nYetersiz Bakiye!', run=True),
    table(['Hata', 'Ne zaman?'],
          ['`ArithmeticException`', 'Tam sayıyı sıfıra bölme: `5 / 0`'],
          ['`ArrayIndexOutOfBoundsException`', '10 elemanlı dizide `dizi[15]`'],
          ['`NullPointerException`', '`null` olan değişkenin metodunu çağırma'],
          ['`NumberFormatException`', 'Sayı olmayan metni çevirme: `Integer.parseInt("abc")`']),
    trap('**`throw`** hatayı fırlatır (metodun **içinde**), **`throws`** haber verir (metodun **başlığında**). En çok karıştırılan yer.'),
    trap('`catch (Exception e)` en üste yazılırsa altındaki `catch (ArithmeticException a)` hiç çalışamayacağı için **derleme hatası** olur.'),
    tip('Kod sorusunda önce iskeleti yaz: `try { } catch (Exception e) { } finally { }`. Puanın çoğu bu kelimelerden gelir.'))

# ======================================================================= Koleksiyonlar
add('koleksiyon', 'List, HashSet, HashMap', 'H10_2 · Java koleksiyonları',
    p('**Koleksiyonlar**, birden çok elemanı tutan hazır sınıflardır. Diziden farkları: **boyutları kendiliğinden büyür** ve `add`, `remove`, `contains` gibi hazır metotları vardır. Hepsi `java.util` paketindedir.'),
    table(['', 'List', 'Set', 'Map'],
          ['Sık kullanılan sınıf', '`ArrayList`, `LinkedList`', '`HashSet`', '`HashMap`'],
          ['Ne tutar?', 'Sıralı eleman listesi', 'Benzersiz elemanlar (küme)', '**Anahtar → değer** ikilileri'],
          ['Aynı eleman tekrar eklenir mi?', '**Evet**', '**Hayır**, `add` `false` döner', 'Anahtar tekrar edemez, değer edebilir'],
          ['Sıra', 'Ekleme sırası korunur', 'Garanti edilmez', 'Garanti edilmez'],
          ['Ekleme', '`add(eleman)`', '`add(eleman)`', '`put(anahtar, değer)`'],
          ['Okuma', '`get(index)`', 'Döngüyle, `contains`', '`get(anahtar)`']),
    code('''import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> liste = new ArrayList<>();
        liste.add("Sali");
        liste.add("Sali");                       // tekrar eklenebilir
        System.out.println("Liste : " + liste.size());

        Set<String> kume = new HashSet<>();
        kume.add("2022");
        boolean kontrol = kume.add("2022");      // zaten var
        System.out.println("Eklendi : " + (kontrol ? "Evet" : "Hayir"));

        Map<Integer, String> map = new HashMap<>();
        map.put(35, "Izmir");
        map.put(6, "Ankara");
        map.put(35, "Izmir (Yeni Giris)");       // aynı anahtar: günceller
        System.out.println("35 plaka : " + map.get(35));
        System.out.println("Kayit : " + map.size());
    }
}''', 'Liste : 2\nEklendi : Hayir\n35 plaka : Izmir (Yeni Giris)\nKayit : 2', run=True),
    p('**Map üzerinde döngü:** `entrySet()` her kaydı anahtar ve değeriyle verir.'),
    code('''for (Map.Entry<Integer, String> kayit : map.entrySet()) {
    System.out.println(kayit.getKey() + " nolu plaka : " + kayit.getValue());
}'''),
    ul('`List` ve `Set` ve `Map` **arayüzdür**; `ArrayList`, `HashSet`, `HashMap` onları uygulayan **sınıflardır**. Bu yüzden `List<String> l = new ArrayList<>();` yazılır (çok biçimlilik).',
       '`ArrayList` ve `LinkedList` aynı şekilde kullanılır, iç yapıları farklıdır (dizi / bağlı liste).'),
    trap('`map.get(99)` gibi olmayan anahtar `null` döndürür. Sonucun metodunu çağırırsan `NullPointerException` alırsın.'),
    trap('Kendi sınıfını `HashSet`\'e koyacaksan `equals()` ve `hashCode()` metotlarını **override etmelisin**; yoksa aynı içerikli iki nesne farklı sayılır.'),
    tip('Hangisini seçeyim? Sıra ve tekrar önemliyse **List**, tekrar istemiyorsan **HashSet**, bir bilgiyle başka bilgiye ulaşacaksan (plaka → şehir) **HashMap**.'))

# ======================================================================= Spring Boot
add('spring', 'Spring Boot ve MVC', 'H12 · H12Database, H12DBCRUD · final tahtası',
    p('**Spring**, Java ile büyük uygulamalar (özellikle web) geliştirmek için kullanılan bir **framework**\'tür. **Spring Boot** ise Spring\'in üzerine kurulu, **ayarları kendisi yapan** hâlidir: proje hemen çalışır.'),
    p('Tahtadaki not: **"Spring başka bir şey"** ve **"Örneğin Tomcat kullandık ama biz seçmedik"**. Yani web sunucusu olan Tomcat\'i biz kurup ayarlamadık, Spring Boot **hazır getirdi**.'),
    table(['', 'Spring', 'Spring Boot'],
          ['Nedir?', 'Framework\'ün kendisi', 'Spring\'i kolay kullanmayı sağlayan katman'],
          ['Ayarlar', 'Çoğunu sen yaparsın', 'Otomatik yapılandırma (auto-configuration)'],
          ['Sunucu', 'Ayrıca kurulur', '**Gömülü Tomcat** ile gelir'],
          ['Bağımlılıklar', 'Tek tek seçilir', '`starter` paketleriyle toplu gelir']),
    p('**MVC (Model – View – Controller)**, uygulamayı üç göreve ayıran yapıdır:'),
    table(['Parça', 'Görevi', 'H12 projesinde'],
          ['**Model**', 'Veri', '`Book` sınıfı (`id`, `title`, `author`)'],
          ['**View**', 'Kullanıcının gördüğü ekran', 'Ayrı bir ekran yok; sonuç JSON olarak döner'],
          ['**Controller**', 'İsteği alır, model ile view arasında bağ kurar', '`BookController`']),
    p('Tahtadaki çizimde Controller **ortadadır**: Model ve View birbiriyle doğrudan konuşmaz, ikisi de Controller ile haberleşir.'),
    code('''@Entity                                  // MODEL: veritabanında tablo olur
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String title;
    private String author;
}

@Repository                              // veritabanı işlemleri hazır gelir
public interface BookRepo extends JpaRepository<Book, Long> { }

@RestController                          // CONTROLLER: istekleri karşılar
public class BookController {
    @Autowired
    private BookRepo bookRepo;

    @GetMapping("/getBookById/{id}")
    public ResponseEntity<Book> getBookById(@PathVariable Long id) {
        Optional<Book> bookData = bookRepo.findById(id);
        if (bookData.isPresent()) {
            return new ResponseEntity<>(bookData.get(), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @PostMapping("/addBook")
    public ResponseEntity<Book> addBook(@RequestBody Book book) {
        return new ResponseEntity<>(bookRepo.save(book), HttpStatus.CREATED);
    }
}'''),
    table(['İşaret (annotation)', 'Anlamı'],
          ['`@SpringBootApplication`', 'Uygulamanın başladığı sınıf'],
          ['`@RestController`', 'Web isteklerini karşılayan sınıf'],
          ['`@GetMapping` / `@PostMapping` / `@DeleteMapping`', 'Hangi adrese, hangi tür istekle çalışacağı'],
          ['`@Entity`, `@Id`', 'Veritabanı tablosu olan sınıf ve anahtarı'],
          ['`@Repository`', 'Veritabanına erişen katman'],
          ['`@Autowired`', 'Nesneyi biz `new` ile üretmeyiz, Spring verir'],
          ['`@PathVariable` / `@RequestBody`', 'Adresteki değer / isteğin gövdesindeki veri']),
    table(['CRUD', 'Anlamı', 'Derste kullanılan istek'],
          ['**C**reate', 'Ekleme', '`POST /addBook`'],
          ['**R**ead', 'Okuma', '`GET /getAllBooks`, `GET /getBookById/1`'],
          ['**U**pdate', 'Güncelleme', '`POST /updateBookById/1`'],
          ['**D**elete', 'Silme', '`DELETE /deleteBookById/2`']),
    p('Projede veritabanı olarak **H2** kullanıldı: bellekte çalışır, uygulama kapanınca veriler silinir.'),
    trap('`BookRepo` bir **arayüzdür** ve içi boştur. `findAll`, `findById`, `save`, `deleteById` metotları `JpaRepository`\'den kalıtımla gelir.'),
    low('Hocanın komut dosyasında güncelleme adresi `/updateBook/1` yazıyor; koddaki doğru adres `/updateBookById/1`. Komutu öyle denersen 404 alırsın.'))

# ======================================================================= Tasarım desenleri
add('desen', 'Tasarım desenleri (GoF)', 'Factory, Observer, Strategy, Singleton, Builder · genel bilgi (hocanın sunumu elimizde yok)',
    p('**Tasarım deseni (design pattern):** yazılımda sık karşılaşılan tasarım problemlerine verilmiş, **denenmiş ve tekrar kullanılabilir çözümdür**. Hazır kod değil, bir **çözüm kalıbıdır**.'),
    p('**GoF = Gang of Four (dörtlü çete):** 1994\'te 23 deseni anlatan "Design Patterns" kitabını yazan dört kişi: Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides.'),
    tip('Finalde bu 5 desenden **1 tanesi** sorulacak: **20 puan**, tanımı ve ne iş yaptığı. Cevabı dört parçada yaz: **tanım**, **ne iş yapar**, **hangi grupta**, **bir örnek**. Kod bölümünde desen kodu yok; buradaki kodlar yalnız anlamak için.'),
    table(['Grup', 'Neyle ilgilenir?', 'Seçilen 5 desenden'],
          ['**Yaratımsal** (Creational)', 'Nesnenin nasıl **oluşturulacağı**', 'Factory, Singleton, Builder'],
          ['**Yapısal** (Structural)', 'Sınıf ve nesnelerin nasıl **birleştirileceği**', '(yok)'],
          ['**Davranışsal** (Behavioral)', 'Nesnelerin nasıl **haberleşeceği**, işi nasıl paylaşacağı', 'Observer, Strategy']),
    table(['Desen', 'Ne iş yapar?', 'Akılda kalsın'],
          ['**Factory**', 'Nesneyi üretir: hangi sınıftan üretileceğine fabrika karar verir', 'Sipariş verirsin, fabrika üretir'],
          ['**Observer**', 'Bir nesne değişince abonelerine haber verir', 'YouTube kanalı ve aboneler'],
          ['**Strategy**', 'Bir işin yapılış yolunu çalışırken değiştirir', 'Ödeme: kart mı, nakit mi?'],
          ['**Singleton**', 'Sınıftan yalnız bir nesne olmasını sağlar', 'Okulun tek müdürü'],
          ['**Builder**', 'Çok parçalı nesneyi adım adım kurar', 'Hamburgeri malzeme seçerek hazırlatmak']),

    h('1. Factory (Fabrika) · yaratımsal'),
    p('**Tanım:** nesne üretme işini (`new`) tek bir yere, **fabrikaya** toplayan desendir. Kullanan kod "bana hızlı kargo ver" der; hangi sınıfın üretildiğini bilmek zorunda kalmaz.'),
    ul('**Ne iş yapar?** İstenen türe göre doğru sınıftan nesne üretip **ortak üst tiple** (arayüz ya da üst sınıf) geri verir.',
       '**Neden?** `new` satırları koda dağılmaz. Yeni bir tür eklenince yalnız fabrika değişir, onu kullanan kod değişmez.',
       '**Örnek:** kargo türüne göre `StandartKargo` ya da `HizliKargo` üretmek.'),
    code('''interface Kargo { int ucret(); }
class StandartKargo implements Kargo { public int ucret() { return 25; } }
class HizliKargo implements Kargo { public int ucret() { return 40; } }

class KargoFabrikasi {
    public static Kargo uret(String tur) {         // üretim tek yerde
        if (tur.equals("hizli")) return new HizliKargo();
        return new StandartKargo();
    }
}
public class Main {
    public static void main(String[] args) {
        Kargo k = KargoFabrikasi.uret("hizli");    // sınıf adı geçmiyor
        System.out.println(k.ucret());
    }
}''', '40', run=True),
    low('Kitaptaki tam adı **Factory Method**: üretim kararı alt sınıflara bırakılır. Yukarıdaki tek sınıflı hâli en sade biçimidir (Simple Factory). "Abstract Factory" ise ayrı bir desendir.'),

    h('2. Observer (Gözlemci) · davranışsal'),
    p('**Tanım:** bir nesnenin durumu değişince, ona **abone olan** bütün nesnelere **kendiliğinden haber verilmesini** sağlayan desendir. İlişki **bire çoktur**: bir yayıncı, birçok abone.'),
    ul('**Yayıncı (subject):** abone listesini tutar; değişiklik olunca hepsine haber verir.',
       '**Gözlemci (observer):** abone olan nesnedir; haber gelince kendi işini yapar.',
       '**Neden?** Aboneler "değişti mi?" diye sürekli sormaz. Yayıncı aboneleri yalnız arayüzünden tanır; abone ekleyip çıkarmak yayıncının kodunu değiştirmez.',
       '**Örnek:** YouTube kanalına video gelince abonelere bildirim gitmesi; butona tıklanınca dinleyicilerin çalışması.'),
    code('''import java.util.ArrayList;

interface Gozlemci { void haberAl(String video); }

class Abone implements Gozlemci {
    private String isim;
    public Abone(String isim) { this.isim = isim; }
    public void haberAl(String video) {
        System.out.println(isim + " : " + video);
    }
}
class Kanal {                                      // yayıncı (subject)
    private ArrayList<Gozlemci> aboneler = new ArrayList<>();
    public void aboneOl(Gozlemci g) { aboneler.add(g); }
    public void videoYukle(String video) {
        for (Gozlemci g : aboneler) g.haberAl(video);   // hepsine haber
    }
}
public class Main {
    public static void main(String[] args) {
        Kanal kanal = new Kanal();
        kanal.aboneOl(new Abone("Ali"));
        kanal.aboneOl(new Abone("Ayse"));
        kanal.videoYukle("Java dersi");
    }
}''', 'Ali : Java dersi\nAyse : Java dersi', run=True),

    h('3. Strategy (Strateji) · davranışsal'),
    p('**Tanım:** aynı işi farklı yollarla yapan **algoritmaları ayrı sınıflara** koyup, hangisinin kullanılacağını **program çalışırken** seçmeyi sağlayan desendir.'),
    ul('**Ne iş yapar?** İşin yapılış yolunu değiştirir; işi isteyen sınıf aynı kalır.',
       '**Neden?** Her seçenek için uzayan `if – else` zinciri biter. Yeni yöntem eklemek için yeni bir sınıf yazmak yeter.',
       '**Örnek:** alışverişte kart ya da nakit ödeme; haritada araba ya da yürüyüş rotası.'),
    code('''interface OdemeYontemi { void ode(int tutar); }
class KartlaOde implements OdemeYontemi {
    public void ode(int tutar) { System.out.println("Kart : " + tutar); }
}
class NakitOde implements OdemeYontemi {
    public void ode(int tutar) { System.out.println("Nakit : " + tutar); }
}
class Sepet {
    private OdemeYontemi yontem;                   // seçilen strateji
    public void setYontem(OdemeYontemi y) { yontem = y; }
    public void bitir(int tutar) { yontem.ode(tutar); }
}
public class Main {
    public static void main(String[] args) {
        Sepet s = new Sepet();
        s.setYontem(new KartlaOde());
        s.bitir(100);
        s.setYontem(new NakitOde());               // çalışırken değişti
        s.bitir(50);
    }
}''', 'Kart : 100\nNakit : 50', run=True),

    h('4. Singleton (Tek nesne) · yaratımsal'),
    p('**Tanım:** bir sınıftan **yalnız bir nesne** oluşmasını sağlayan ve bu nesneye **her yerden aynı noktadan** ulaştıran desendir.'),
    ul('**Nasıl sağlar?** Yapıcı `private` olur (dışarıdan `new` yapılamaz), tek nesne `static` alanda durur, `getInstance()` hep onu verir.',
       '**Neden?** Program boyunca ortak kullanılan şeyin ikinci kopyası oluşmaz; herkes aynı bilgiyi görür.',
       '**Örnek:** program ayarları, veritabanı bağlantısı, kayıt (log) tutucu.'),
    code('''class Ayarlar {
    private static Ayarlar nesne;          // tek nesne burada tutulur
    private Ayarlar() { }                  // dışarıdan new yapılamaz
    public static Ayarlar getInstance() {
        if (nesne == null) nesne = new Ayarlar();
        return nesne;
    }
}
public class Main {
    public static void main(String[] args) {
        Ayarlar a = Ayarlar.getInstance();
        Ayarlar b = Ayarlar.getInstance();
        System.out.println(a == b);
    }
}''', 'true', run=True),

    h('5. Builder (İnşa edici) · yaratımsal'),
    p('**Tanım:** çok parçalı, karmaşık bir nesneyi **adım adım** kuran desendir. Parçalar tek tek eklenir, en sonda `build()` nesneyi verir.'),
    ul('**Ne iş yapar?** Nesnenin kurulmasını nesnenin kendisinden ayırır; aynı adımlarla farklı ürünler çıkar.',
       '**Neden?** `new Hamburger(true, false, true, 2)` gibi uzun ve okunmayan yapıcılardan kurtarır. İstemediğin parçayı hiç yazmazsın.',
       '**Örnek:** hamburger siparişi, parçaları seçilen bilgisayar.'),
    code('''class Hamburger {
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
        Hamburger h = new Hamburger.Builder().peynir().domates().build();
        System.out.println(h);
    }
}''', 'Ekmek, kofte, peynir, domates', run=True),

    h('Karıştırılanlar'),
    table(['Soru', 'Cevap'],
          ['Factory mi, Builder mı?', 'Factory **hangi nesnenin** üretileceğini seçer, nesneyi tek seferde verir. Builder **tek bir nesneyi** parça parça kurar.'],
          ['Strategy mi, Observer mı?', 'Strategy işin **nasıl yapılacağını** değiştirir. Observer değişikliği **kimlerin duyacağını** yönetir.'],
          ['Strategy mi, Factory mi?', 'Strategy **davranış** seçer, Factory **nesne** üretir.'],
          ['Singleton mı, Factory mi?', 'Singleton hep **aynı** nesneyi verir. Factory istenen türden nesne üretir.']),
    trap('Üç yaratımsal desen: **Factory, Singleton, Builder**. İki davranışsal desen: **Observer, Strategy**. Bu beşin içinde yapısal desen yok.'),

    h('GoF\'un bütün desenleri'),
    low('Buradan sonrası seçilen 5 desenin dışında kalıyor; vaktin azsa atla. GoF kitabında 5 yaratımsal, 7 yapısal, 11 davranışsal, toplam **23** desen var.'),
    table(['Yaratımsal', 'Bir cümlede'],
          ['**Singleton**', 'Sınıftan yalnız **bir** nesne olur, herkes onu kullanır'],
          ['**Factory Method**', 'Hangi nesnenin üretileceğine alt sınıf karar verir'],
          ['Abstract Factory', 'Birbiriyle uyumlu nesne **ailelerini** üretir'],
          ['**Builder**', 'Karmaşık nesneyi **adım adım** kurar'],
          ['Prototype', 'Var olan nesneyi **kopyalayarak** yenisini üretir']),
    table(['Yapısal', 'Bir cümlede'],
          ['Adapter', 'Uyumsuz iki arayüzü birlikte çalıştırır (priz dönüştürücü)'],
          ['Bridge', 'Soyutlama ile uygulamayı ayırır, ikisi bağımsız değişir'],
          ['Composite', 'Tek nesne ile grubu aynı şekilde kullandırır (dosya–klasör)'],
          ['Decorator', 'Nesneye çalışırken **yeni özellik** ekler (kahveye süt eklemek)'],
          ['Facade', 'Karmaşık sistemin önüne **basit bir kapı** koyar'],
          ['Flyweight', 'Ortak veriyi paylaştırıp bellek kazandırır'],
          ['Proxy', 'Asıl nesnenin yerine geçen **vekil**; erişimi denetler']),
    table(['Davranışsal', 'Bir cümlede'],
          ['**Observer**', 'Bir nesne değişince **abonelerine haber** verir'],
          ['**Strategy**', 'Algoritmayı çalışırken **değiştirmeyi** sağlar (ödeme yöntemi)'],
          ['State', 'Nesnenin durumu değişince davranışı da değişir'],
          ['Command', 'İsteği nesneye çevirir (geri al / yinele)'],
          ['Iterator', 'Koleksiyonu iç yapısını göstermeden gezer'],
          ['Template Method', 'Adımların sırası üst sınıfta, ayrıntısı alt sınıfta'],
          ['Chain of Responsibility', 'İstek, işleyecek olanı bulana kadar zincirde ilerler'],
          ['Mediator', 'Nesneler birbiriyle değil **aracıyla** konuşur'],
          ['Memento', 'Eski durumu saklayıp geri yükler'],
          ['Visitor', 'Sınıfı değiştirmeden yeni işlem ekler'],
          ['Interpreter', 'Basit bir dilin kurallarını yorumlar']))

TRAPS += [
    {'t': '`throw` hatayı fırlatır (metodun içinde), `throws` haber verir (metodun başlığında).', 'topic': 'exception'},
    {'t': '`finally` hata olsa da olmasa da çalışır. `catch (Exception e)` en sona yazılır.', 'topic': 'exception'},
    {'t': 'Generic\'te ilkel tip olmaz: `Kutu<int>` değil `Kutu<Integer>`.', 'topic': 'generic'},
    {'t': 'List tekrar kabul eder, Set etmez. Map\'te aynı anahtara `put` eski değeri **günceller**.', 'topic': 'koleksiyon'},
    {'t': 'List\'e ve Set\'e `add`, Map\'e `put` ile eklenir.', 'topic': 'koleksiyon'},
    {'t': 'Spring framework\'tür; Spring Boot onu **hazır ayarlarla** ve gömülü Tomcat ile getirir.', 'topic': 'spring'},
    {'t': 'MVC\'de Model veri, View ekran, Controller ikisinin arasındaki aracıdır.', 'topic': 'spring'},
    {'t': 'Factory **hangi nesnenin** üretileceğini seçer, Builder **tek nesneyi** adım adım kurar.', 'topic': 'desen'},
    {'t': 'Factory, Singleton, Builder **yaratımsal**; Observer, Strategy **davranışsal**.', 'topic': 'desen'},
]
TOPIC_RULES.update({
    'kargo': 'Kargo: ortak alan ve kod soyut sınıf Gonderi\'de, yetenekler Sigortalanabilir ve TeslimEdilebilir arayüzlerinde. StandartKargo ve HizliKargo extends Gonderi ile türer, soyut metotları yazar.',
    'generic': 'Generic sınıf tipi parametre olarak alır: class Kutu<T>. Kullanırken Kutu<Integer> gibi tip yazılır, ilkel tip olmaz. Kod tekrarını azaltır, tip hatasını derlemede yakalar.',
    'exception': 'try hatalı olabilecek kod, catch hata olunca, finally her durumda çalışır. throw fırlatır, throws bildirir. Kendi hatan: extends Exception. Genel Exception en son catch.',
    'koleksiyon': 'List sıralı ve tekrarlı, Set benzersiz, Map anahtar–değer. List ve Set add, Map put/get kullanır. Aynı anahtara put günceller.',
    'spring': 'Spring framework, Spring Boot onun hazır ayarlı hâli (gömülü Tomcat). MVC: Model veri, View ekran, Controller aracı. @RestController, @GetMapping, @Entity, JpaRepository.',
    'desen': 'Factory nesne üretimini tek yerde toplar. Observer değişikliği abonelere haber verir. Strategy algoritmayı çalışırken değiştirir. Singleton tek nesne sağlar. Builder nesneyi adım adım kurar. Factory, Singleton, Builder yaratımsal; Observer, Strategy davranışsal.',
})
