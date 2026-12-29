"""MBP205 final konularının test soruları (qs.py'nin listelerine ekler)."""
from qs import topic, mc, fill, code, tahta, M

U = 'import java.util.*;\n'

# =================================================================== kargo
topic('kargo')
mc('Kargo Projesi\'nde `Gonderi` neden soyut sınıf yapılmıştır?', ['Ortak alan ve kodu tutar, tek başına nesnesi anlamsızdır', 'Daha hızlı çalışması için', 'Arayüz uygulayabilmek için zorunlu olduğundan', 'private alan kullanabilmek için', 'main metodunu içerdiği için'], 0, 'Her kargo ya standart ya hızlıdır; "gönderi" yalnız ortak şablondur.')
mc('`Sigortalanabilir` arayüzündeki `double standartSigortaUcreti = 100;` için hangisi doğrudur?', ['Sabittir, değeri değiştirilemez', 'Her kargoda farklı değer alır', 'private bir alandır', 'Yapıcıda değer verilmelidir', 'Setter ile değiştirilir'], 0, 'Arayüz alanları kendiliğinden public static final olur.')
mc('`Gonderi implements TeslimEdilebilir` yazıyor ama içinde `teslimEt()` metodu yok. Neden hata olmaz?', ['Gonderi soyuttur; metodu alt sınıflar yazar', 'Arayüz metotları yazılmak zorunda değildir', 'teslimEt() default metottur', 'Hata olur, kod derlenmez', 'Metot private olduğu için'], 0, 'Zorunluluk ilk normal (soyut olmayan) alt sınıfa geçer.')
mc('`StandartKargo` yapıcısındaki `super(takipNo, agirlik);` ne yapar?', ['Gonderi\'nin yapıcısını çağırır', 'Yeni bir HizliKargo üretir', 'Arayüzün metodunu çağırır', 'Takip numarasını yazdırır', 'Listeye kargo ekler'], 0, 'Ortak alanlar üst sınıfın yapıcısında doldurulur.')
mc('Standart ve hızlı kargoların `ArrayList<Gonderi> kargolar` listesinde birlikte tutulması hangi prensiptir?', ['Çok biçimlilik', 'Kapsülleme', 'Aşırı yükleme', 'Exception handling', 'Composition'], 0, 'Üst sınıf tipindeki liste alt sınıf nesnelerini tutar.')
fill('Boşluğu doldurun: `Gonderi` iki arayüzü uygulasın.', 'abstract class Gonderi ____ Sigortalanabilir, TeslimEdilebilir { }', ['implements'], 'Arayüzler implements ile uygulanır.',
     java='interface Sigortalanabilir { }\ninterface TeslimEdilebilir { }\nabstract class Gonderi ____ Sigortalanabilir, TeslimEdilebilir { }\n' + M(''))

# =================================================================== generic
topic('generic')
KUTU = 'class Kutu<T> {\n    ArrayList<T> liste = new ArrayList<>();\n    void koy(T e) { liste.add(e); }\n    T al() { return liste.get(0); }\n}\n'
mc('Generic (jenerik) sınıf nedir?', ['Kullanacağı tipi parametre olarak alan sınıf', 'Nesnesi üretilemeyen sınıf', 'Sadece sabit içeren sınıf', 'Birden çok üst sınıfı olan sınıf', 'Ana metodu olmayan sınıf'], 0, 'Tip, nesne oluşturulurken belirlenir: `Kutu<Integer>`.', why={1: 'Bu soyut sınıfın özelliğidir.'})
mc('`class Kutu<T>` tanımında `T` neyi gösterir?', ['Tip parametresini', 'Sınıfın üst sınıfını', 'Bir arayüzü', 'Tam sayı değişkenini', 'Yapıcının adını'], 0, 'T = Type. Kullanırken yerine gerçek tip yazılır.')
mc('Derste `IntKutu` ve `StringKutu` yerine `Kutu<T>` yazılmasının sebebi nedir?', ['Aynı kodu her tip için tekrar yazmamak', 'Programın daha az bellek kullanması', 'Kalıtımı engellemek', 'Hataları yakalamak', 'Metotları private yapmak'], 0, 'İki sınıfın kodu aynıydı, yalnız tip farklıydı.')
mc('Hangisi doğru bir kullanımdır?', ['Kutu<Integer> k = new Kutu<>();', 'Kutu<int> k = new Kutu<>();', 'Kutu k<Integer> = new Kutu();', 'Kutu[Integer] k = new Kutu[];', 'Kutu(Integer) k = new Kutu();'], 0, 'İlkel tip yazılamaz, sarmalayıcı sınıf (Integer) kullanılır.', why={1: 'int ilkel tiptir, generic tip olamaz.'})
mc('Bu kod için hangisi doğrudur?', ['Derleme hatası verir', 'Çalışır, listeye ekler', 'Çalışırken hata verir', '"Ali" sayıya çevrilir', 'Hiçbir şey yapmaz'], 0, 'Tip güvenliği: `Kutu<Integer>` yalnız Integer kabul eder.', code='Kutu<Integer> k = new Kutu<>();\nk.koy("Ali");',
   java=U + KUTU + M('Kutu<Integer> k = new Kutu<>();\nk.koy("Ali");'), kind='nocompile')
gunler = mc('Ekrana ne yazar?', ['Pazar', 'T', 'null', 'Kutu', '0'], 0, 'T yerine String geldi, al() ilk elemanı String olarak döndürür.', code=KUTU + '\n' + 'Kutu<String> k = new Kutu<>();\nk.koy("Pazar");\nk.koy("Sali");\nString s = k.al();\nSystem.out.println(s);',
   java=U + KUTU + M('Kutu<String> k = new Kutu<>();\nk.koy("Pazar");\nk.koy("Sali");\nString s = k.al();\nSystem.out.println(s);'))
gunler['oldSig'] = gunler['q'] + '|' + gunler['code'][len(KUTU) + 1:]
mc('`class Kutu<T extends Number>` ne anlama gelir?', ['T yalnız sayı tipleri olabilir', 'Kutu, Number sınıfından kalıtım alır', 'T her tip olabilir', 'Kutu en fazla bir sayı tutar', 'T yalnız String olabilir'], 0, 'Tip sınırlanır: Integer ve Double olur, String olmaz.')
mc('Hangisi generic kullanımının faydası **değildir**?', ['Programın internete bağlanması', 'Kod tekrarını azaltması', 'Tip hatasını derlemede yakalaması', 'Tip dönüşümü gerektirmemesi', 'Aynı sınıfın farklı tiplerle kullanılması'], 0, 'Diğer dördü generic\'in temel faydalarıdır.')
fill('Boşluğu doldurun: sınıf tip parametresi alsın.', 'class Kitap____ {\n    T icerik;\n}', ['<T>'], 'Tip parametresi sınıf adından sonra <T> ile yazılır.', java='class Kitap____ {\n    T icerik;\n}\n' + M(''))
fill('Boşluğu doldurun: `int` değer tutacak bir kutu oluşturun.', 'Kutu<____> k = new Kutu<>();\nk.koy(5);', ['Integer'], 'int yerine sarmalayıcı sınıfı Integer yazılır.', java=U + KUTU + M('Kutu<____> k = new Kutu<>();\nk.koy(5);'), whyFill={'int': 'İlkel tipler generic tip olamaz.'})
code('Generic sınıf', 'Her tiple çalışan Kutu sınıfını tamamlayın.', '''import java.util.ArrayList;
class Kutu{{1}} {
    ArrayList<{{2}}> liste = new ArrayList<>();
    public void kutuyaKoy({{3}} eleman) {
        liste.add(eleman);
    }
}
public class Main {
    public static void main(String[] args) {
        Kutu<{{4}}> k = new Kutu<>();
        k.kutuyaKoy("Pazartesi");
        System.out.println(k.liste.size());
    }
}''', [['<T>'], ['T'], ['T'], ['String']], ['Tip parametresi sınıf adından sonra.', 'Liste de aynı tipi tutar.', 'Parametrenin tipi T.', 'Kelime konduğu için String.'], expect='1')

# =================================================================== exception
topic('exception')
mc('Exception handling ne işe yarar?', ['Çalışma sırasında oluşan hatayı yakalayıp programın devam etmesini sağlar', 'Yazım hatalarını düzeltir', 'Programı hızlandırır', 'Sınıfları soyut yapar', 'Kodu şifreler'], 0, 'try–catch ile hata kontrol altına alınır.')
mc('`finally` bloğu ne zaman çalışır?', ['Hata olsa da olmasa da', 'Yalnız hata olursa', 'Yalnız hata olmazsa', 'Yalnız catch yoksa', 'Program kapanınca'], 0, 'Her durumda çalışır; dosya kapatma gibi işler için uygundur.')
B = 'int x = 5, y = 0;\ntry {\n    System.out.println(x / y);\n    System.out.println("A");\n} catch (ArithmeticException e) {\n    System.out.println("B");\n} finally {\n    System.out.println("C");\n}\nSystem.out.println("D");'
mc('Ekrana sırayla ne yazar?', ['B / C / D', 'A / B / C / D', 'B / C', 'A / C / D', 'C / D'], 0, 'Hata çıkınca try\'ın kalanı atlanır (A yok), catch ve finally çalışır, program devam eder.', code=B, java=M(B))
B2 = B.replace('y = 0', 'y = 5')
mc('Bu kez `y = 5`. Ekrana sırayla ne yazar?', ['1 / A / C / D', '1 / A / B / C / D', '1 / A / D', 'B / C / D', '1 / C / D'], 0, 'Hata yok: try sonuna kadar gider, catch atlanır, finally yine çalışır.', code=B2, java=M(B2))
mc('`throw` ile `throws` arasındaki fark nedir?', ['throw hatayı fırlatır, throws metodun hata fırlatabileceğini bildirir', 'İkisi aynıdır', 'throws hatayı yakalar, throw yazdırır', 'throw sınıflarda, throws arayüzlerde kullanılır', 'throw yalnız finally içinde yazılır'], 0, 'throw metodun içinde, throws metodun başlığında.')
mc('Kendi hata sınıfımızı nasıl yazarız?', ['class MyException extends Exception', 'class MyException implements Exception', 'interface MyException', 'class MyException throws Exception', 'abstract Exception MyException'], 0, 'Exception bir sınıftır, kalıtım extends ile yapılır.', why={1: 'Exception arayüz değil sınıftır.'})
mc('10 elemanlı dizide `dizi[15]` okunursa hangi hata oluşur?', ['ArrayIndexOutOfBoundsException', 'ArithmeticException', 'NullPointerException', 'NumberFormatException', 'ClassNotFoundException'], 0, 'Dizinin sınırı aşılır.')
C = 'try {\n    System.out.println(5 / 0);\n} catch (Exception e) {\n    System.out.println("Genel");\n} catch (ArithmeticException a) {\n    System.out.println("Aritmetik");\n}'
mc('Bu kod için hangisi doğrudur?', ['Derleme hatası: genel catch önce yazılmış', '"Genel" yazar', '"Aritmetik" yazar', 'İkisini de yazar', 'Hiçbir şey yazmaz'], 0, 'Exception her hatayı yakalar, altındaki catch\'e hiç sıra gelmez. Özelden genele yazılır.', code=C, java=M(C), kind='nocompile')
mc('`e.getMessage()` ne verir?', ['Hatanın açıklama metnini', 'Hatanın satır numarasını', 'Hatanın sınıfını', 'Hatanın oluştuğu saati', 'Hata sayısını'], 0, 'Örneğin 5 / 0 için "/ by zero".')
fill('Boşluğu doldurun: hatayı yakalayan blok.', 'try {\n    int s = 5 / 0;\n} ____ (ArithmeticException e) {\n    System.out.println("Hata");\n}', ['catch'], 'try içindeki hatayı catch yakalar.', java=M('try {\n    int s = 5 / 0;\n} ____ (ArithmeticException e) {\n    System.out.println("Hata");\n}'))
fill('Boşluğu doldurun: metot hata fırlatabileceğini bildirsin.', 'static void dene() ____ Exception {\n    throw new Exception("Bir hata!");\n}', ['throws'], 'Metodun başlığında throws yazılır.', java='public class Main {\n    static void dene() ____ Exception {\n        throw new Exception("Bir hata!");\n    }\n    public static void main(String[] args) { }\n}', whyFill={'throw': 'throw metodun içinde, hatayı fırlatırken yazılır.'})
code('try – catch – finally', 'Sıfıra bölme hatasını yakalayan kodu tamamlayın.', '''public class Main {
    public static void main(String[] args) {
        {{1}} {
            System.out.println(10 / 0);
        } {{2}} ({{3}} e) {
            System.out.println("Hata olustu");
        } {{4}} {
            System.out.println("Bitti");
        }
    }
}''', [['try'], ['catch'], ['ArithmeticException', 'Exception', 'RuntimeException'], ['finally']], ['Hata çıkabilecek kod try içinde.', 'Hatayı catch yakalar.', 'Sıfıra bölme ArithmeticException verir; genel Exception da olur.', 'Her durumda çalışan blok finally.'], expect='Hata olustu / Bitti')

# =================================================================== koleksiyon
topic('koleksiyon')
def ck(s): return U + M(s)
mc('Aynı elemanı birden çok kez tutabilen koleksiyon hangisidir?', ['ArrayList', 'HashSet', 'HashMap\'in anahtarları', 'Set', 'Hiçbiri'], 0, 'List tekrar kabul eder, Set etmez.')
s = 'HashSet<String> kume = new HashSet<>();\nkume.add("2021");\nkume.add("2022");\nSystem.out.println(kume.add("2022"));\nSystem.out.println(kume.size());'
mc('Ekrana sırayla ne yazar?', ['false / 2', 'true / 3', 'true / 2', 'false / 3', '2022 / 2'], 0, '"2022" zaten var: add false döner, küme büyümez.', code=s, java=ck(s))
s = 'HashMap<Integer, String> map = new HashMap<>();\nmap.put(35, "Izmir");\nmap.put(35, "Izmir (Yeni)");\nSystem.out.println(map.get(35));\nSystem.out.println(map.size());'
mc('Ekrana sırayla ne yazar?', ['Izmir (Yeni) / 1', 'Izmir / 1', 'Izmir / 2', 'Izmir (Yeni) / 2', 'null / 0'], 0, 'Anahtar benzersizdir; aynı anahtara put eski değeri günceller.', code=s, java=ck(s))
mc('HashMap\'e eleman hangi metotla eklenir?', ['put(anahtar, değer)', 'add(anahtar, değer)', 'insert(anahtar, değer)', 'push(değer)', 'set(anahtar)'], 0, 'add List ve Set içindir.', why={1: 'add yalnız List ve Set\'te var.'})
mc('Plaka numarasından şehir adına ulaşmak için en uygun yapı hangisidir?', ['HashMap<Integer, String>', 'HashSet<String>', 'ArrayList<Integer>', 'LinkedList<String>', 'int[]'], 0, 'Anahtar (plaka) → değer (şehir).')
mc('Bir sınıftaki öğrenci numaralarını **tekrarsız** tutmak için en uygun yapı hangisidir?', ['HashSet', 'ArrayList', 'LinkedList', 'Dizi', 'String'], 0, 'Set her elemandan bir tane tutar.')
mc('`List<String> l = new ArrayList<>();` ifadesinde `List` ve `ArrayList` nedir?', ['List arayüz, ArrayList onu uygulayan sınıf', 'İkisi de arayüz', 'List sınıf, ArrayList arayüz', 'İkisi de soyut sınıf', 'List metot, ArrayList sınıf'], 0, 'Üst tip referans, alt tip nesne: çok biçimlilik.')
s = 'HashMap<Integer, String> map = new HashMap<>();\nmap.put(6, "Ankara");\nSystem.out.println(map.get(99));'
mc('Ekrana ne yazar?', ['null', 'Ankara', '0', '99', 'false'], 0, 'Anahtar yoksa get null döndürür.', code=s, java=ck(s))
mc('Kendi `Ogrenci` sınıfımızın nesnelerini HashSet\'te doğru karşılaştırmak için hangi metotlar override edilmelidir?', ['equals() ve hashCode()', 'toString() ve main()', 'get() ve set()', 'add() ve remove()', 'compare() ve print()'], 0, 'Hocanın kod notu: "equals ve hashCode metotlarının override edilmesi lazım".')
mc('Dizi yerine ArrayList kullanmanın temel avantajı nedir?', ['Boyutu eleman eklendikçe büyür', 'Yalnız sayı tutar', 'Tekrarlı elemanı engeller', 'Anahtarla erişilir', 'Hiç hata vermez'], 0, 'Dizinin boyutu oluşturulurken sabitlenir.')
fill('Boşluğu doldurun: listeye eleman ekleyin.', 'ArrayList<String> gunler = new ArrayList<>();\ngunler.____("Sali");', ['add'], 'List ve Set\'e add ile eklenir.', java=ck('ArrayList<String> gunler = new ArrayList<>();\ngunler.____("Sali");'))
code('HashMap', 'Plaka–şehir kaydını tamamlayın.', '''import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        {{1}}<Integer, String> sehirler = new HashMap<>();
        sehirler.{{2}}(35, "Izmir");
        sehirler.put(6, "Ankara");
        System.out.println(sehirler.{{3}}(35));
        System.out.println(sehirler.{{4}}());
    }
}''', [['HashMap'], ['put'], ['get'], ['size']], ['Anahtar–değer yapısı.', 'Map\'e put ile eklenir.', 'Anahtarla okunur.', 'Kayıt sayısı size().'], expect='Izmir / 2')

# =================================================================== spring
topic('spring')
mc('Spring nedir?', ['Java ile büyük uygulamalar geliştirmek için kullanılan bir framework', 'Java\'nın içindeki bir döngü çeşidi', 'Tomcat\'in veritabanı', 'Yalnız ekran tasarlayan bir program', 'UML çizim aracı'], 0, 'Framework: üzerine kendi kodunu yazdığın hazır çatı.')
mc('Spring framework\'ün temel işi nedir?', ['Uygulamadaki nesneleri üretip birbirine bağlamak', 'Java kodunu C#\'a çevirmek', 'Derleme hatalarını düzeltmek', 'Sınıf diyagramı çizmek', 'Dizileri sıralamak'], 0, 'Nesneleri biz tek tek `new` ile üretip bağlamayız, Spring yapar.')
mc('Dependency Injection (bağımlılık enjeksiyonu) ne demektir?', ['Sınıfın ihtiyaç duyduğu nesnenin dışarıdan verilmesi', 'Bir sınıfın iki sınıftan birden kalıtım alması', 'Hatanın metot dışına fırlatılması', 'Nesnenin bütün alanlarının public yapılması', 'Projeye virüs taraması eklenmesi'], 0, 'H12\'de `@Autowired` ile BookRepo nesnesini Spring verdi.')
mc('Spring\'deki IoC (Inversion of Control) fikri neyi anlatır?', ['Nesne üretme ve yönetme işinin Spring\'e bırakılmasını', 'Döngünün sondan başa çalışmasını', 'Alt sınıfın üst sınıfa dönüşmesini', 'İstemci ile sunucunun yer değiştirmesini', 'try bloğunun catch\'ten sonra çalışmasını'], 0, 'Kontrol bizden framework\'e geçer: tersine çevrilir.')
mc('Spring\'in ürettiği ve yönettiği nesneye ne ad verilir?', ['Bean', 'Token', 'Thread', 'Generic', 'Entry'], 0, 'Bean\'leri Spring üretir, saklar ve gereken yere verir.')
mc('Spring en çok nerede kullanılır?', ['Web uygulamaları ve kurumsal sistemlerde', 'Fotoğraf düzenlemede', 'İşletim sistemi çekirdeği yazmada', 'Mikrodenetleyici programlamada', 'Metin belgesi biçimlendirmede'], 0, 'Banka, alışveriş sitesi, web servisi gibi büyük projelerde.')
mc('Spring Boot yerine düz Spring kullansaydık ne değişirdi?', ['Ayarların ve sunucunun çoğunu biz hazırlardık', 'Java yerine başka bir dil yazardık', 'Nesne kullanamazdık', 'Controller yazamazdık', 'Veritabanına hiç bağlanamazdık'], 0, 'Spring Boot otomatik yapılandırma ve gömülü Tomcat getirir; işi yapan yine Spring\'dir.')
mc('Spring Boot için hangisi doğrudur?', ['Spring\'i hazır ayarlarla kolayca kullanmayı sağlar', 'Spring ile hiçbir ilgisi yoktur', 'Bir programlama dilidir', 'Bir veritabanıdır', 'Java\'nın eski adıdır'], 0, 'Spring framework\'tür; Spring Boot onun üzerine kuruludur.')
mc('Derste "Tomcat kullandık ama biz seçmedik" denmesinin sebebi nedir?', ['Spring Boot\'un Tomcat\'i hazır (gömülü) getirmesi', 'Tomcat\'in Java\'nın parçası olması', 'Tomcat\'in bir veritabanı olması', 'Tomcat\'in Windows ile gelmesi', 'Projede hiç sunucu olmaması'], 0, 'Otomatik yapılandırma sunucuyu da ayarlar.')
mc('MVC\'nin açılımı nedir?', ['Model – View – Controller', 'Main – Variable – Class', 'Method – Value – Code', 'Model – Version – Control', 'Map – View – Collection'], 0, 'Veri – ekran – aradaki denetleyici.')
mc('MVC\'de **veriyi** temsil eden parça hangisidir?', ['Model', 'View', 'Controller', 'Tomcat', 'Repository adresi'], 0, 'Tahtada: Model (data).')
mc('MVC\'de kullanıcıdan gelen isteği alıp Model ile View arasında bağ kuran parça hangisidir?', ['Controller', 'Model', 'View', 'Entity', 'H2'], 0, 'Tahtadaki çizimde Controller ortadadır.')
mc('H12 kitap projesinde `Book` sınıfı MVC\'nin hangi parçasıdır?', ['Model', 'View', 'Controller', 'Sunucu', 'Hiçbiri'], 0, '@Entity ile veritabanı tablosuna karşılık gelir.')
mc('`@GetMapping("/getAllBooks")` ne sağlar?', ['Bu adrese gelen GET isteğinde metodun çalışmasını', 'Kitapların silinmesini', 'Veritabanının kurulmasını', 'Sınıfın soyut olmasını', 'Metodun private olmasını'], 0, 'GET okuma isteğidir.')
mc('CRUD hangi işlemlerin kısaltmasıdır?', ['Create, Read, Update, Delete', 'Copy, Run, Undo, Debug', 'Class, Return, Use, Data', 'Create, Return, Upload, Download', 'Connect, Read, Use, Disconnect'], 0, 'Ekleme, okuma, güncelleme, silme.')
mc('`interface BookRepo extends JpaRepository<Book, Long>` içi boşken `bookRepo.findAll()` nasıl çalışır?', ['Metotlar JpaRepository\'den gelir', 'Çalışmaz, derleme hatası verir', 'Metodu Book sınıfı yazar', 'Tomcat yazar', 'main metodu içinde tanımlıdır'], 0, 'findAll, findById, save, deleteById hazır gelir.')
mc('`@Autowired` ne işe yarar?', ['Nesneyi new ile üretmek yerine Spring\'in vermesini sağlar', 'Metodu otomatik siler', 'Sınıfı sabit yapar', 'Hataları yakalar', 'Portu değiştirir'], 0, 'BookController, BookRepo\'yu new yapmadan kullanır.')
fill('Boşluğu doldurun: web isteklerini karşılayan sınıfın işareti.', '@____\npublic class BookController { }', ['RestController', 'Controller'], 'Derste @RestController kullanıldı.')
fill('Boşluğu doldurun: kitap ekleme isteği.', '@____("/addBook")\npublic ResponseEntity<Book> addBook(@RequestBody Book book) { ... }', ['PostMapping'], 'Ekleme POST isteğiyle yapılır.')

# =================================================================== desen
topic('desen')
mc('Tasarım deseni nedir?', ['Sık karşılaşılan tasarım problemlerine tekrar kullanılabilir çözüm kalıbı', 'Hazır bir Java kütüphanesi', 'Ekran tasarımı programı', 'Bir programlama dili', 'Veritabanı tablosu'], 0, 'Hazır kod değil, çözüm kalıbıdır.')
mc('GoF (Gang of Four) kimlerdir?', ['23 deseni anlatan kitabın dört yazarı', 'Java\'yı geliştiren ekip', 'Dört temel prensibin adı', 'Spring Boot\'un kurucuları', 'Dört sınıf çeşidi'], 0, 'Gamma, Helm, Johnson, Vlissides.')
mc('GoF desenleri hangi üç gruba ayrılır?', ['Yaratımsal, yapısal, davranışsal', 'Soyut, somut, genel', 'Public, private, protected', 'Model, view, controller', 'Liste, küme, harita'], 0, 'Creational, structural, behavioral.', why={3: 'Bu MVC\'dir.'})
mc('Nesnenin **nasıl oluşturulacağıyla** ilgilenen desen grubu hangisidir?', ['Yaratımsal', 'Yapısal', 'Davranışsal', 'Soyut', 'Jenerik'], 0, 'Singleton, Factory Method, Builder bu gruptadır.')
mc('Uyumsuz iki arayüzü birlikte çalıştıran desen hangisidir?', ['Adapter', 'Singleton', 'Memento', 'State', 'Builder'], 0, 'Priz dönüştürücü gibi; yapısal gruptadır.')
# --- durumdan deseni bul
mc('Kargo programında türü verince doğru kargo nesnesini üreten **tek bir yer** isteniyor. Hangi desen uygundur?', ['Factory', 'Singleton', 'Observer', 'Strategy', 'Builder'], 0, 'İstenen türe göre nesne üretmek fabrikanın işidir.', why={4: 'Builder tür seçmez, tek nesneyi adım adım kurar.'})
mc('Bir nesne değiştiğinde abonelerine haber veren desen hangisidir?', ['Observer', 'Singleton', 'Builder', 'Facade', 'Prototype'], 0, 'Yayıncı değişir, gözlemciler haber alır.')
mc('Ürünün fiyatı düşünce onu takip eden bütün kullanıcılara mesaj gidiyor. Hangi desen kullanılmıştır?', ['Observer', 'Factory', 'Strategy', 'Singleton', 'Builder'], 0, 'Ürün yayıncı, kullanıcılar gözlemcidir.')
mc('Haritada rota; araba, yürüyüş ya da bisiklet seçimine göre başka türlü hesaplanıyor ve seçim **çalışırken** değişiyor. Hangi desen uygundur?', ['Strategy', 'Observer', 'Singleton', 'Builder', 'Factory'], 0, 'Her hesaplama yolu ayrı bir stratejidir.', why={4: 'Factory nesne üretir; burada istenen, işin yapılış yolunu değiştirmek.'})
mc('Bir sınıftan yalnız **bir** nesne oluşmasını sağlayan desen hangisidir?', ['Singleton', 'Observer', 'Adapter', 'Decorator', 'Strategy'], 0, 'Her isteyene aynı nesne verilir.')
mc('Bütün sınıflar aynı veritabanı bağlantısını kullanmalı, ikincisi oluşmamalı. Hangi desen uygundur?', ['Singleton', 'Builder', 'Observer', 'Factory', 'Strategy'], 0, 'Tek nesne, herkes için ortak.')
mc('`Bilgisayar` nesnesinin çoğu isteğe bağlı 10 parçası var. Yalnız istenen parçaları ekleyerek kurmak için hangi desen uygundur?', ['Builder', 'Observer', 'Strategy', 'Singleton', 'Factory'], 0, 'Adım adım, isteğe göre kurma işi Builder\'ındır.', why={4: 'Factory hangi türün üretileceğini seçer, parçaları tek tek eklemez.'})
# --- faydaları ve farkları
mc('Factory kullanılan programa yeni bir ürün türü ekleniyor. Nesneyi isteyen kodda ne değişir?', ['Bir şey değişmez; yeni sınıf yazılır, fabrikaya eklenir', 'Bütün `new` satırları tek tek düzeltilir', 'Bütün eski ürün sınıfları silinir', 'Kod her ürün için yeniden yazılır', 'Ürünlerin hepsi tek nesneye çevrilir'], 0, 'Üretim tek yerde olduğu için değişiklik de tek yerdedir.')
mc('Observer deseninde yayıncı ile gözlemciler arasındaki ilişki nasıldır?', ['Bire çok: bir yayıncı, birçok gözlemci', 'Bire bir: her yayıncıya tek gözlemci', 'Gözlemci yayıncının alt sınıfıdır', 'Aralarında hiçbir ilişki yoktur', 'Yayıncı gözlemcinin içinde tanımlanır'], 0, 'Bir değişiklik bütün abonelere duyurulur.')
mc('Strategy kullanmak hangi sorunu azaltır?', ['Her seçenek için uzayan if–else zincirini', 'Bellekte birden çok nesne bulunmasını', 'Sınıfların paketlere ayrılmasını', 'Hataların catch ile yakalanmasını', 'Arayüzlerin gövdesiz metot içermesini'], 0, 'Yeni seçenek için yeni sınıf yazılır, eski koda dokunulmaz.')
mc('Builder deseni en çok hangi sorunu çözer?', ['Çok parametreli, okunması zor yapıcıları', 'Programın çalışırken hata vermesini', 'Aynı nesnenin herkesçe paylaşılmasını', 'Abonelere geç haber gitmesini', 'Arayüzün birden çok sınıfta kullanılmasını'], 0, '`new Hamburger(true, false, true, 2)` yerine adları belli adımlar yazılır.')
mc('Factory ile Builder arasındaki fark nedir?', ['Factory hangi nesnenin üretileceğini seçer, Builder tek nesneyi adım adım kurar', 'Factory davranışsal, Builder yapısal gruptadır', 'Factory tek nesne üretir, Builder abonelere haber verir', 'Factory arayüzle, Builder yalnız ilkel tiplerle çalışır', 'İkisi aynı desenin iki adıdır'], 0, 'İkisi de nesne üretmekle ilgilidir ama işleri farklıdır.')
# --- gruplar
mc('Hangi üçlünün **hepsi** yaratımsal desendir?', ['Factory, Singleton, Builder', 'Observer, Strategy, State', 'Factory, Observer, Builder', 'Singleton, Strategy, Adapter', 'Builder, Facade, Observer'], 0, 'Üçü de nesnenin nasıl oluşturulacağıyla ilgilenir.')
mc('Observer ve Strategy hangi gruptadır?', ['Davranışsal', 'Yaratımsal', 'Yapısal', 'Biri yaratımsal, biri yapısal', 'Hiçbiri; GoF deseni değiller'], 0, 'Nesnelerin nasıl haberleştiği ve işi nasıl paylaştığıyla ilgilenirler.')

# =================================================================== temel kurallar (final tahtası)
tahta('Hata olsa da olmasa da çalışan blok hangisidir?', ['finally', 'catch', 'try', 'throws'], 0, 'finally her durumda çalışır.', 'exception')
tahta('`Kutu<T>` içindeki `T` nedir?', ['Tip parametresi', 'Üst sınıf', 'Sabit', 'Arayüz'], 0, 'Kullanırken yerine Integer, String gibi tip yazılır.', 'generic')
tahta('Tekrar eden elemanı kabul etmeyen yapı hangisidir?', ['HashSet', 'ArrayList', 'LinkedList', 'Dizi'], 0, 'Set her elemandan bir tane tutar.', 'koleksiyon')
tahta('Anahtar–değer ikilisi tutan yapı hangisidir?', ['HashMap', 'HashSet', 'ArrayList', 'LinkedList'], 0, 'put(anahtar, değer), get(anahtar).', 'koleksiyon')
tahta('MVC\'de Model ile View arasındaki parça hangisidir?', ['Controller', 'Class', 'Code', 'Collection'], 0, 'Model – View – Controller.', 'spring')
tahta('Tomcat\'i projeye hazır getiren hangisidir?', ['Spring Boot', 'JVM', 'HashMap', 'UML'], 0, 'Gömülü sunucu Spring Boot ile gelir.', 'spring')
tahta('Spring ile Spring Boot arasındaki ilişki nedir?', ['Spring framework\'tür, Spring Boot onun üzerine kuruludur', 'İkisi birbirinden bağımsız iki dildir', 'Spring Boot eskidir, yerine Spring gelmiştir', 'Spring, Spring Boot\'un içindeki sunucudur'], 0, 'Spring Boot, Spring\'i hazır ayarlarla kullandırır.', 'spring')
tahta('GoF neyin kısaltmasıdır?', ['Gang of Four', 'Group of Functions', 'Graph of Files', 'Generic Object Factory'], 0, 'Dörtlü çete: tasarım desenleri kitabının yazarları.', 'desen')

# =================================================================== 5 desen çalışma testi: nedir, ne yapar, nerede kullanılır, örnek
# Her soruda şıklar beş desenin aynı satırıdır. Genel sınavlar bunlardan tek bir desenin 4 sorusunu alır (alt = desen).
DESENLER = {
    'Factory': ('Nesne üretme işini tek bir yerde toplayan desendir', 'İstenen türe göre doğru sınıftan nesne üretip verir', 'Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde',
                'Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi'),
    'Observer': ('Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir', 'Durum değişince listedeki bütün abonelere haber verir', 'Bildirim ve olay sistemlerinde',
                 'Kanala video yüklenince bütün takipçilere bildirim gitmesi'),
    'Strategy': ('Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir', 'İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar', 'Bir işin birden çok yapılış yolu olan yerlerde',
                 'Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması'),
    'Singleton': ('Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir', 'Her isteyene aynı nesneyi verir, ikincisini oluşturmaz', 'Programda tek olması gereken ortak nesnelerde',
                  'Bütün programın aynı ayar nesnesini kullanması'),
    'Builder': ('Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir', 'Parçaları adım adım ekler, sonda hazır nesneyi verir', 'Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde',
                'Hamburgerin malzemeleri tek tek seçilerek hazırlanması'),
}
DESEN_TEST = []
for _i, _s in enumerate(['**%s** deseni nedir?', '**%s** deseni ne iş yapar?', '**%s** deseni nerede kullanılır?', 'Hangisi **%s** desenine örnektir?']):
    for _d, _v in DESENLER.items():
        mc(_s % _d, [_v[_i]] + [v[_i] for k, v in DESENLER.items() if k != _d], 0, '%s: %s. Örnek: %s.' % (_d, _v[1][0].lower().replace('i̇', 'i') + _v[1][1:], _v[3][0].lower() + _v[3][1:]),
           why={j + 1: 'Bu %s deseni.' % k for j, k in enumerate(k for k in DESENLER if k != _d)}, to=DESEN_TEST)['alt'] = _d.lower()
