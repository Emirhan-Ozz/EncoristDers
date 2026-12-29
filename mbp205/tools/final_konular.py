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
add('spring', 'Spring, Spring Boot ve MVC', 'H12 · H12Database, H12DBCRUD · final tahtası · Spring tanımı genel bilgi',
    tip('Spring ve Spring Boot\'tan **tanım** beklenir, kod değil: ikisi nedir, ne yapar, farkları ne; MVC\'nin üç parçası.'),
    h('Spring'),
    ul('**Nedir?** Java ile büyük uygulamalar geliştirmek için kullanılan, açık kaynaklı bir **framework**\'tür (hazır çatı).',
       '**Ne yapar?** Uygulamadaki nesneleri **üretir, saklar ve birbirine bağlar**; sen yalnız kendi işinin kodunu yazarsın. Spring\'in yönettiği nesneye **bean** denir.',
       '**Nerede kullanılır?** Web siteleri ve servislerinde, banka ve alışveriş sistemi gibi kurumsal uygulamalarda, veritabanıyla çalışan projelerde.'),
    table(['Spring\'in iki temel fikri', 'Anlamı'],
          ['**IoC** (Inversion of Control)', 'Nesne üretme ve yönetme işi bizden alınıp Spring\'e verilir: kontrol tersine döner'],
          ['**DI** (Dependency Injection)', 'Bir sınıfın ihtiyaç duyduğu nesne içeride `new` ile üretilmez, **dışarıdan verilir**. H12\'de `@Autowired` bunu yapıyor']),
    h('Spring Boot'),
    ul('**Nedir?** Spring\'in **üzerine kurulu**, Spring projelerini hızlıca başlatmayı sağlayan araçtır. Spring\'in yerine geçmez, onu kullanır.',
       '**Ne yapar?** Ayarların çoğunu **kendisi yapar** (otomatik yapılandırma), Tomcat sunucusunu **hazır getirir**, gerekli kütüphaneleri `starter` paketleriyle toplar.',
       '**Nerede kullanılır?** Hızla ayağa kalkması istenen web uygulamaları ve servislerde. Derste H12 kitap projesi böyle yazıldı.'),
    p('Tahtadaki not: **"Spring başka bir şey"** ve **"Örneğin Tomcat kullandık ama biz seçmedik"**. Yani web sunucusu olan Tomcat\'i biz kurup ayarlamadık, Spring Boot **hazır getirdi**.'),
    table(['', 'Spring', 'Spring Boot'],
          ['Nedir?', 'Framework\'ün kendisi', 'Spring\'i kolay kullanmayı sağlayan katman'],
          ['Ayarlar', 'Çoğunu sen yaparsın', 'Otomatik yapılandırma (auto-configuration)'],
          ['Sunucu', 'Ayrıca kurulur', '**Gömülü Tomcat** ile gelir'],
          ['Bağımlılıklar', 'Tek tek seçilir', '`starter` paketleriyle toplu gelir']),
    h('MVC'),
    p('**MVC (Model – View – Controller)**, uygulamayı üç göreve ayıran yapıdır:'),
    table(['Parça', 'Görevi', 'H12 projesinde'],
          ['**Model**', 'Veri', '`Book` sınıfı (`id`, `title`, `author`)'],
          ['**View**', 'Kullanıcının gördüğü ekran', 'Ayrı bir ekran yok; sonuç JSON olarak döner'],
          ['**Controller**', 'İsteği alır, model ile view arasında bağ kurar', '`BookController`']),
    p('Tahtadaki çizimde Controller **ortadadır**: Model ve View birbiriyle doğrudan konuşmaz, ikisi de Controller ile haberleşir.'),
    h('H12 projesindeki hâli'),
    low('Bu bölüm derste yazılan kodu anlamak için; finalde Spring kodu beklenmiyor.'),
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
add('desen', 'Tasarım desenleri (GoF)', 'Factory, Observer, Strategy, Singleton, Builder · genel bilgi',
    p('**Tasarım deseni (design pattern):** yazılımda sık karşılaşılan tasarım problemlerine verilmiş, **denenmiş ve tekrar kullanılabilir çözümdür**. Hazır kod değil, bir **çözüm kalıbıdır**.'),
    p('**GoF = Gang of Four (dörtlü çete):** 1994\'te 23 deseni anlatan "Design Patterns" kitabını yazan dört kişi: Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides.'),
    tip('Finalde bu 5 desenden **1 tanesi** sorulacak (20 puan). Üç şeyi yazman yeterli: **ne olduğu**, **ne yaptığı**, **nerede kullanıldığı**. Desen kodu sorulmaz.'),
    table(['Desen', 'Ne iş yapar?', 'Akılda kalsın'],
          ['**Factory**', 'İstenen türe göre nesneyi üretip verir', 'Sipariş verirsin, fabrika üretir'],
          ['**Observer**', 'Bir nesne değişince abonelerine haber verir', 'YouTube kanalı ve aboneler'],
          ['**Strategy**', 'Bir işin yapılış yolunu çalışırken değiştirir', 'Ödeme: kart mı, nakit mi?'],
          ['**Singleton**', 'Sınıftan yalnız bir nesne olmasını sağlar', 'Okulun tek müdürü'],
          ['**Builder**', 'Çok parçalı nesneyi adım adım kurar', 'Malzemesini seçtiğin hamburger']),

    h('1. Factory (Fabrika)'),
    ul('**Nedir?** Nesne üretme işini (`new`) tek bir yerde, **fabrikada** toplayan tasarım desenidir.',
       '**Ne yapar?** İstenen **türe göre** doğru sınıftan nesne üretip verir. Nesneyi isteyen kod hangi sınıfın üretildiğini bilmek zorunda kalmaz; yeni tür eklenince yalnız fabrika değişir.',
       '**Nerede kullanılır?** Hangi türden nesne gerekeceğinin program çalışırken belli olduğu yerlerde: kargo türü (standart / hızlı), oyunda düşman ve karakter üretme, belge türü (PDF / Word).'),

    h('2. Observer (Gözlemci)'),
    ul('**Nedir?** Bir nesnedeki değişikliği, ona **abone olan** bütün nesnelere duyuran tasarım desenidir. İlişki bire çoktur: bir yayıncı, birçok abone.',
       '**Ne yapar?** Yayıncı abone listesini tutar; durumu değişince listedeki **herkese kendiliğinden haber verir**. Aboneler "değişti mi?" diye sürekli sormaz.',
       '**Nerede kullanılır?** Bildirim ve olay sistemlerinde: YouTube aboneliği, fiyatı düşen ürün için mesaj, butona tıklanınca çalışan kodlar.'),

    h('3. Strategy (Strateji)'),
    ul('**Nedir?** Aynı işi farklı yollarla yapan **algoritmaları ayrı sınıflara** koyan tasarım desenidir.',
       '**Ne yapar?** Hangi yolun kullanılacağını program **çalışırken seçmeyi ve değiştirmeyi** sağlar. Uzayan `if – else` zinciri gerekmez; yeni yol için yeni bir sınıf yazılır.',
       '**Nerede kullanılır?** Bir işin birden çok yapılış yolu olan yerlerde: ödeme yöntemi (kart / nakit), haritada rota (araba / yürüyüş), sıralama yöntemi.'),

    h('4. Singleton (Tek nesne)'),
    ul('**Nedir?** Bir sınıftan **yalnız bir nesne** oluşmasını sağlayan tasarım desenidir.',
       '**Ne yapar?** Her isteyene **aynı nesneyi** verir, ikinci bir kopya oluşmasını engeller. Böylece herkes aynı bilgiyi görür.',
       '**Nerede kullanılır?** Programda tek olması gereken ortak şeylerde: program ayarları, veritabanı bağlantısı, kayıt (log) tutucu.'),

    h('5. Builder (İnşa edici)'),
    ul('**Nedir?** Çok parçalı, karmaşık bir nesneyi **adım adım** kuran tasarım desenidir.',
       '**Ne yapar?** İstenen parçalar tek tek eklenir, en sonda hazır nesne verilir. Çok parametreli, okunması zor yapıcılardan kurtarır.',
       '**Nerede kullanılır?** Çoğu isteğe bağlı parçası olan nesnelerde: hamburger siparişi, parçaları seçilen bilgisayar, bölümleri seçilen rapor.'),

    h('Karıştırılanlar'),
    table(['Soru', 'Cevap'],
          ['Factory mi, Builder mı?', 'Factory **hangi nesnenin** üretileceğini seçer, nesneyi tek seferde verir. Builder **tek bir nesneyi** parça parça kurar.'],
          ['Strategy mi, Observer mı?', 'Strategy işin **nasıl yapılacağını** değiştirir. Observer değişikliği **kimlerin duyacağını** yönetir.'],
          ['Singleton mı, Factory mi?', 'Singleton hep **aynı** nesneyi verir. Factory istenen türden nesne üretir.']),

    h('Gruplar ve GoF\'un bütün desenleri'),
    low('Buradan sonrası tanım sorusu için şart değil; vaktin azsa atla. GoF kitabında 5 yaratımsal, 7 yapısal, 11 davranışsal, toplam **23** desen var.'),
    table(['Grup', 'Neyle ilgilenir?', 'Seçilen 5 desenden'],
          ['**Yaratımsal** (Creational)', 'Nesnenin nasıl **oluşturulacağı**', 'Factory, Singleton, Builder'],
          ['**Yapısal** (Structural)', 'Sınıf ve nesnelerin nasıl **birleştirileceği**', '(yok)'],
          ['**Davranışsal** (Behavioral)', 'Nesnelerin nasıl **haberleşeceği**', 'Observer, Strategy']),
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
          ['Interpreter', 'Basit bir dilin kurallarını yorumlar']),
    p('Desenlerin koda nasıl döküldüğünü merak edersen en kısa örnek **Singleton**:'),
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
}''', 'true', run=True))

TRAPS += [
    {'t': '`throw` hatayı fırlatır (metodun içinde), `throws` haber verir (metodun başlığında).', 'topic': 'exception'},
    {'t': '`finally` hata olsa da olmasa da çalışır. `catch (Exception e)` en sona yazılır.', 'topic': 'exception'},
    {'t': 'Generic\'te ilkel tip olmaz: `Kutu<int>` değil `Kutu<Integer>`.', 'topic': 'generic'},
    {'t': 'List tekrar kabul eder, Set etmez. Map\'te aynı anahtara `put` eski değeri **günceller**.', 'topic': 'koleksiyon'},
    {'t': 'List\'e ve Set\'e `add`, Map\'e `put` ile eklenir.', 'topic': 'koleksiyon'},
    {'t': 'Spring framework\'tür; Spring Boot onu **hazır ayarlarla** ve gömülü Tomcat ile getirir.', 'topic': 'spring'},
    {'t': 'MVC\'de Model veri, View ekran, Controller ikisinin arasındaki aracıdır.', 'topic': 'spring'},
    {'t': 'Spring Boot, Spring\'in yerine geçmez; **üzerine kuruludur**.', 'topic': 'spring'},
    {'t': 'Factory **hangi nesnenin** üretileceğini seçer, Builder **tek nesneyi** adım adım kurar.', 'topic': 'desen'},
    {'t': 'Factory, Singleton, Builder **yaratımsal**; Observer, Strategy **davranışsal**.', 'topic': 'desen'},
]
TOPIC_RULES.update({
    'kargo': 'Kargo: ortak alan ve kod soyut sınıf Gonderi\'de, yetenekler Sigortalanabilir ve TeslimEdilebilir arayüzlerinde. StandartKargo ve HizliKargo extends Gonderi ile türer, soyut metotları yazar.',
    'generic': 'Generic sınıf tipi parametre olarak alır: class Kutu<T>. Kullanırken Kutu<Integer> gibi tip yazılır, ilkel tip olmaz. Kod tekrarını azaltır, tip hatasını derlemede yakalar.',
    'exception': 'try hatalı olabilecek kod, catch hata olunca, finally her durumda çalışır. throw fırlatır, throws bildirir. Kendi hatan: extends Exception. Genel Exception en son catch.',
    'koleksiyon': 'List sıralı ve tekrarlı, Set benzersiz, Map anahtar–değer. List ve Set add, Map put/get kullanır. Aynı anahtara put günceller.',
    'spring': 'Spring, nesneleri üretip birbirine bağlayan bir Java framework\'ü. Spring Boot onun üzerine kurulu, hazır ayarlı hâli (gömülü Tomcat). MVC: Model veri, View ekran, Controller aracı. @RestController, @GetMapping, @Entity, JpaRepository.',
    'desen': 'Factory nesne üretimini tek yerde toplar. Observer değişikliği abonelere haber verir. Strategy algoritmayı çalışırken değiştirir. Singleton tek nesne sağlar. Builder nesneyi adım adım kurar. Factory, Singleton, Builder yaratımsal; Observer, Strategy davranışsal.',
})
