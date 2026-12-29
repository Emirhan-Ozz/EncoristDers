/* MBP205 · Özet: final konuları için kısa özet + sınavda yazılacak boyutta kısa Java örnekleri.
   #ozet · #ozet/<id>
   Örnekler bilerek kısa: tam dosya değil, sadece kavramı gösteren satırlar (main yok). Hepsi stub eklenerek javac ile derlendi. */
(function () {
  'use strict';

  var OZET = [
    {
      id: 'kalitim', title: 'Kalıtım (Inheritance)',
      tanim: 'Bir sınıfın (alt sınıf) başka bir sınıfın (üst sınıf) alan ve metotlarını **miras almasıdır**. Java\'da `extends` ile yapılır.',
      maddeler: [
        'İlişki **"is-a"**: Kedi **bir** Hayvandır.',
        'Ortak kod üst sınıfa bir kez yazılır, **kod tekrarı** azalır.',
        'Java\'da **tek kalıtım**: bir sınıf sadece bir sınıfı extends edebilir.',
        '**Override:** alt sınıf, üst sınıfın metodunu **aynı imzayla** yeniden yazar (`@Override`).',
        '**super:** üst sınıfın yapıcısını `super(...)` ya da metodunu `super.metot()` ile çağırır.'
      ],
      kodlar: [
        { b: 'extends + override', k:
'class Hayvan {\n    void sesCikar() { System.out.println("..."); }\n}\nclass Kedi extends Hayvan {\n    @Override\n    void sesCikar() { System.out.println("Miyav"); }\n}' },
        { b: 'super ile üst yapıcı', k:
'class Hayvan {\n    String isim;\n    Hayvan(String isim) { this.isim = isim; }\n}\nclass Kedi extends Hayvan {\n    Kedi(String isim) { super(isim); }\n}' }
      ]
    },
    {
      id: 'kapsulleme', title: 'Kapsülleme (Encapsulation)',
      tanim: 'Sınıfın verisini `private` yapıp dışarıdan **doğrudan erişimi kapatmak**, erişimi sadece **getter / setter** metotlarıyla kontrollü vermektir.',
      maddeler: [
        'Veri yanlış değer alamaz: kontrol **setter içinde** yapılır.',
        'Erişim belirleyiciler: `public` (+), `protected` (#), default (~), `private` (−).',
        'Setter yazılmazsa alan **salt okunur** olur.',
        'Sadece "private yazmak" değil: **private alan + getter/setter + kontrol** birlikte söylenmeli.'
      ],
      kodlar: [
        { b: 'private alan + getter/setter', k:
'class Hesap {\n    private int bakiye;\n\n    public int getBakiye() { return bakiye; }\n    public void setBakiye(int b) {\n        if (b >= 0) bakiye = b;  // negatif olmaz\n    }\n}' },
        { b: 'dışarıdan kullanım', pre: 'class Hesap { private int bakiye; public int getBakiye(){return bakiye;} public void setBakiye(int b){ if(b>=0) bakiye=b; } }', wrap: true, k:
'Hesap h = new Hesap();\n// h.bakiye = -50;   // HATA: bakiye private\nh.setBakiye(100);\nSystem.out.println(h.getBakiye());   // 100' }
      ]
    },
    {
      id: 'soyutlama', title: 'Soyutlama (Abstraction)',
      tanim: 'Bir nesnenin **ne yaptığını gösterip nasıl yaptığını gizlemektir**. Kullanan kişi sadece gerekli işlemi görür, ayrıntıyla uğraşmaz.',
      maddeler: [
        'Benzetme: arabada gaza basarsın, motorun içini bilmen gerekmez.',
        'Java\'da iki araçla yapılır: **soyut sınıf** (`abstract class`) ve **arayüz** (`interface`).',
        '"Ne yapılacağı" metot imzasıyla verilir, "nasıl" alt sınıfa bırakılır.',
        'Kapsüllemeden farkı: soyutlama ayrıntıyı **göstermez**, kapsülleme veriye **dokundurmaz**.'
      ],
      kodlar: [
        { b: 'arayüz ile: ne / nasıl', k:
'interface Arac {\n    void calis();            // NE yapılacak\n}\nclass Araba implements Arac {\n    public void calis() {    // NASIL (gizli)\n        System.out.println("Motor calisti");\n    }\n}' },
        { b: 'kullanan sadece metodu çağırır', k:
'class Musteri {\n    private int bakiye = 100;\n    public void paraCek(int m) {  // kontrol gizli\n        if (m <= bakiye) bakiye -= m;\n        else System.out.println("Yetersiz Bakiye!");\n    }\n}\n// Main\'de sadece: m.paraCek(50);' }
      ]
    },
    {
      id: 'polimorfizm', title: 'Çok biçimlilik (Polymorphism)',
      tanim: 'Aynı metot çağrısının **farklı nesnelerde farklı davranmasıdır**. Üst sınıf tipindeki referans, alt sınıf nesnesini tutabilir.',
      maddeler: [
        '`Hayvan h = new Kedi();` geçerlidir.',
        'Hangi metodun **çağrılabileceğine** referans tipi, hangi sürümün **çalışacağına** nesnenin gerçek tipi karar verir.',
        '**Çalışma zamanı (dinamik):** override ile.',
        '**Derleme zamanı (statik):** overloading (aynı ad, farklı parametre) ile.'
      ],
      kodlar: [
        { b: 'override ile (dinamik)', pre: 'class Hayvan { void ses(){ System.out.println("..."); } } class Kedi extends Hayvan { void ses(){ System.out.println("Miyav"); } } class Kopek extends Hayvan { void ses(){ System.out.println("Hav"); } }', wrap: true, k:
'Hayvan h = new Kedi();\nh.ses();           // Miyav\nh = new Kopek();\nh.ses();           // Hav  (aynı çağrı, farklı sonuç)' },
        { b: 'overloading ile (statik)', k:
'class Hesapla {\n    int topla(int a, int b) { return a + b; }\n    double topla(double a, double b) { return a + b; }\n}' }
      ]
    },
    {
      id: 'soyut', title: 'Soyut sınıf (Abstract Class)',
      tanim: '`abstract` ile tanımlanan, **kendisinden nesne üretilmeyen**, sadece başka sınıflara **şablon (üst sınıf)** olmak için yazılan sınıftır.',
      maddeler: [
        'Hem **normal** hem **soyut** (gövdesiz) metot içerebilir; alan ve yapıcısı olabilir.',
        'Soyut metot gövdesizdir, `;` ile biter: `abstract void sesCikar();`',
        'Alt sınıf `extends` ile türer ve soyut metotların **hepsini** yazmak zorundadır.',
        '`new Hayvan()` hata verir ama `Hayvan h = new Kedi();` geçerlidir.'
      ],
      kodlar: [
        { b: 'soyut sınıf + alt sınıf', k:
'abstract class Hayvan {\n    void uyu() { System.out.println("Uyuyor"); } // normal\n    abstract void sesCikar();                      // gövdesiz\n}\nclass Kedi extends Hayvan {\n    void sesCikar() { System.out.println("Miyav"); }\n}' },
        { b: 'nesne / referans', pre: 'abstract class Hayvan { abstract void sesCikar(); } class Kedi extends Hayvan { void sesCikar(){} }', wrap: true, k:
'// Hayvan h = new Hayvan();  // HATA: nesne olmaz\nHayvan h = new Kedi();        // geçerli' }
      ]
    },
    {
      id: 'arayuz', title: 'Arayüz (Interface)',
      tanim: 'Bir sınıfın **ne yapabileceğini** bildiren sözleşmedir (yetenek listesi). `interface` ile tanımlanır, sınıflar `implements` ile uygular.',
      maddeler: [
        'Metotlar gövdesizdir (soyut), uygulayan sınıf hepsini `public` olarak yazar.',
        'Alanlar sadece **sabit** olur (`public static final`).',
        'Nesnesi üretilmez, ama referans olabilir.',
        'Bir sınıf **birden çok** arayüz uygulayabilir → Java\'da çoklu kalıtım arayüzlerle sağlanır.',
        'Sıra: önce `extends`, sonra `implements`.'
      ],
      kodlar: [
        { b: 'arayüz + implements', k:
'interface Kosabilir {\n    void kos();\n}\nclass Kedi implements Kosabilir {\n    public void kos() {\n        System.out.println("Kosuyor");\n    }\n}' },
        { b: 'tek üst sınıf, çok arayüz', pre: 'class Hayvan {} interface Kosabilir { void kos(); } interface SesCikarabilir { void sesCikar(); }', k:
'class Kedi extends Hayvan\n        implements Kosabilir, SesCikarabilir {\n    public void kos() { }\n    public void sesCikar() { }\n}' }
      ]
    },
    {
      id: 'uml', title: 'Karşılaştırma ve UML',
      tanim: '**Soyut sınıf** ortak alan ve kod paylaşan sınıflar için ("is-a"), **arayüz** farklı sınıflara ortak bir yetenek kazandırmak için ("can-do") kullanılır. **UML** sınıfları ve ilişkilerini çizen modelleme dilidir.',
      tablo: [
        ['', 'Soyut sınıf', 'Arayüz'],
        ['Anahtar kelime', '`extends`', '`implements`'],
        ['Kaç tane?', 'En fazla **bir**', '**Sınırsız**'],
        ['Metotlar', 'Soyut + normal', 'Soyut (gövdesiz)'],
        ['Alanlar', 'Her türlü', 'Sadece sabit'],
        ['Yapıcı', 'Var', 'Yok'],
        ['Nesne üretilir mi?', 'Hayır', 'Hayır']
      ],
      maddeler: [
        'UML sınıf kutusu 3 bölüm: **ad / alanlar / metotlar**. Önlerinde `+` public, `-` private, `#` protected.',
        'Soyut sınıf adı **italik** ya da `«abstract»`, arayüz `«interface»` yazılır.',
        '**Kalıtım:** düz çizgi + boş üçgen (`extends`). **Gerçekleşme:** kesikli çizgi + boş üçgen (`implements`).',
        '**Bağlantı (has-a):** bir sınıfın içinde başka sınıf tipinde alan olması.'
      ],
      kodlar: [
        { b: 'ne zaman hangisi', k:
'abstract class Hayvan {   // ortak alan + kod\n    String isim;\n    abstract void sesCikar();\n}\ninterface Kosabilir {     // sadece yetenek\n    void kos();\n}\n\n// Robot hayvan değil ama koşabilir:\nclass Robot implements Kosabilir {\n    public void kos() { }\n}' },
        { b: 'UML kutusu ve karşılığı', uml:
'+----------------------+\n|        Hesap         |\n+----------------------+\n| - bakiye : int       |\n+----------------------+\n| + getBakiye() : int  |\n| + paraCek(m : int)   |\n+----------------------+\n\n  Kedi ────▷ Hayvan        kalıtım (extends)\n  Kedi - - -▷ Kosabilir     gerçekleşme (implements)\n  Musteri ───> Hesap        bağlantı (has-a)',
          k: 'class Musteri {\n    private Hesap hesap;   // has-a\n}', pre: 'class Hesap {}' }
      ]
    },
    {
      id: 'generic', title: 'Generic sınıflar',
      tanim: 'Kullanacağı **tipi parametre olarak** alan sınıftır. Tip yerine `<T>` yazılır, gerçek tip nesne oluşturulurken verilir.',
      maddeler: ['**Kod tekrarını** azaltır: `IntKutu` ve `StringKutu` yerine tek `Kutu<T>`.', '**Tip güvenliği:** yanlış tip konursa derleme hatası olur.', 'İlkel tip olmaz: `Kutu<int>` değil `Kutu<Integer>`.'],
      kodlar: [{ b: 'tanım', pre: 'import java.util.ArrayList;', k: 'class Kutu<T> {\n    private T eleman;\n    public void koy(T e) { eleman = e; }\n    public T al() { return eleman; }\n}' },
        { b: 'kullanım', k: 'Kutu<Integer> k = new Kutu<>();\nk.koy(5);\nKutu<String> s = new Kutu<>();\ns.koy("Pazar");' }]
    },
    {
      id: 'exception', title: 'Exception handling',
      tanim: 'Program **çalışırken** oluşan hatayı yakalayıp programın **durmadan devam etmesini** sağlamaktır.',
      maddeler: ['`try`: hata çıkabilecek kod. `catch`: hata olunca çalışır. `finally`: **her durumda** çalışır.', '`throw` hatayı fırlatır, `throws` metodun hata fırlatabileceğini bildirir.', 'Kendi hatan: `class MyException extends Exception`.', 'Genel `Exception` en son `catch`\'e yazılır.'],
      kodlar: [{ b: 'try – catch – finally', k: 'try {\n    System.out.println(5 / 0);\n} catch (ArithmeticException e) {\n    System.out.println("Hata");\n} finally {\n    System.out.println("Bitti");\n}' },
        { b: 'kendi hatan', k: 'class MyException extends Exception { }\n\nvoid dene() throws MyException {\n    throw new MyException();\n}' }]
    },
    {
      id: 'koleksiyon', title: 'List, HashSet, HashMap',
      tanim: 'Birden çok elemanı tutan, **boyutu kendiliğinden büyüyen** hazır sınıflardır.',
      tablo: [['', 'ArrayList', 'HashSet', 'HashMap'], ['Tutar', 'Sıralı liste', 'Benzersiz eleman', 'Anahtar → değer'], ['Tekrar', 'Olur', '**Olmaz**', 'Anahtar tekrar etmez'], ['Ekleme', '`add`', '`add`', '`put`']],
      maddeler: ['Aynı anahtara yeniden `put` yapılırsa değer **güncellenir**.', 'Olmayan anahtar için `get` `null` döndürür.'],
      kodlar: [{ b: 'List ve Set', k: 'List<String> l = new ArrayList<>();\nl.add("Sali"); l.add("Sali");   // 2 eleman\nSet<String> s = new HashSet<>();\ns.add("Sali"); s.add("Sali");   // 1 eleman' },
        { b: 'Map', k: 'Map<Integer, String> m = new HashMap<>();\nm.put(35, "Izmir");\nSystem.out.println(m.get(35));' }]
    },
    {
      id: 'spring', title: 'Spring Boot ve MVC',
      tanim: '**Spring** bir Java framework\'üdür. **Spring Boot** onu hazır ayarlarla ve **gömülü Tomcat** sunucusuyla getirir.',
      maddeler: ['**Model:** veri (`Book`).', '**View:** kullanıcının gördüğü ekran.', '**Controller:** isteği alır, ikisi arasında aracıdır (`BookController`).', '**CRUD:** ekleme, okuma, güncelleme, silme.'],
      kodlar: [{ b: 'controller', k: '@RestController\npublic class BookController {\n    @Autowired\n    private BookRepo bookRepo;\n\n    @GetMapping("/getAllBooks")\n    public List<Book> getAllBooks() {\n        return bookRepo.findAll();\n    }\n}' }]
    },
    {
      id: 'desen', title: 'Tasarım desenleri (GoF)',
      tanim: 'Yazılımda sık karşılaşılan tasarım problemlerine verilmiş **tekrar kullanılabilir çözüm kalıplarıdır**. GoF (Gang of Four), 23 deseni anlatan kitabın dört yazarıdır. Finalde aşağıdaki 5 desenden **1 tanesi** sorulacak (20 puan).',
      tablo: [
        ['Desen', 'Tanımı', 'Ne iş yapar?', 'Örnek', 'Grup'],
        ['Factory (fabrika)', 'Nesne üretmeyi tek yere toplayan desen', 'İstenen **türe göre** doğru sınıftan nesne üretip verir', 'Kargo türüne göre standart / hızlı kargo', 'Yaratımsal'],
        ['Observer (gözlemci)', 'Değişikliği bağlı nesnelere duyuran desen', 'Bir nesne değişince **abonelerine haber** verir', 'YouTube kanalı ve aboneler', 'Davranışsal'],
        ['Strategy (strateji)', 'Aynı işin farklı yollarını ayrı sınıflara koyan desen', 'Algoritmayı **çalışırken değiştirir**', 'Ödeme: kart / nakit', 'Davranışsal'],
        ['Singleton (tek nesne)', 'Sınıftan yalnız bir nesne olmasını sağlayan desen', 'Herkese **aynı nesneyi** verir', 'Program ayarları, veritabanı bağlantısı', 'Yaratımsal'],
        ['Builder (inşa edici)', 'Çok parçalı nesneyi kuran desen', 'Parçaları **adım adım** ekler, sonda `build()` nesneyi verir', 'Hamburger siparişi', 'Yaratımsal']
      ],
      maddeler: [
        'Cevabı dört parçada yaz: **tanım**, **ne iş yapar**, **grup**, **örnek**.',
        '**Yaratımsal:** nesne nasıl oluşturulur (Factory, Singleton, Builder). **Davranışsal:** nesneler nasıl haberleşir, işi nasıl paylaşır (Observer, Strategy). **Yapısal:** sınıflar nasıl birleştirilir (bu 5 desende yok).',
        '**Factory / Builder:** Factory hangi nesnenin üretileceğini seçer, Builder tek nesneyi parça parça kurar.',
        '**Strategy / Observer:** Strategy işin nasıl yapılacağını değiştirir, Observer değişikliği kimin duyacağını yönetir.',
        'Aşağıdaki kodlar anlamak için; kod bölümünde desen kodu yok.'
      ],
      kodlar: [
        { b: 'Factory', pre: 'interface Kargo { } class HizliKargo implements Kargo { } class StandartKargo implements Kargo { }', k:
'class KargoFabrikasi {\n    static Kargo uret(String tur) {\n        if (tur.equals("hizli"))\n            return new HizliKargo();\n        return new StandartKargo();\n    }\n}\n// Kargo k = KargoFabrikasi.uret("hizli");' },
        { b: 'Observer', pre: 'import java.util.*; interface Gozlemci { void haberAl(String video); }', k:
'class Kanal {\n    List<Gozlemci> aboneler = new ArrayList<>();\n    void aboneOl(Gozlemci g) { aboneler.add(g); }\n    void videoYukle(String v) {\n        for (Gozlemci g : aboneler) g.haberAl(v);\n    }\n}' },
        { b: 'Strategy', pre: 'interface OdemeYontemi { void ode(int tutar); }', k:
'class Sepet {\n    OdemeYontemi yontem;          // kart, nakit...\n    void setYontem(OdemeYontemi y) { yontem = y; }\n    void bitir(int tutar) { yontem.ode(tutar); }\n}' },
        { b: 'Singleton', k:
'class Ayarlar {\n    private static Ayarlar nesne;\n    private Ayarlar() { }          // new yapılamaz\n    public static Ayarlar getInstance() {\n        if (nesne == null) nesne = new Ayarlar();\n        return nesne;\n    }\n}' },
        { b: 'Builder (kullanımı)', pre: 'class Hamburger { static class Builder { Builder peynir() { return this; } Builder domates() { return this; } Hamburger build() { return new Hamburger(); } } }', wrap: true, k:
'Hamburger h = new Hamburger.Builder()\n        .peynir()\n        .domates()     // yalnız istediğin parçalar\n        .build();      // hazır nesne' }
      ]
    }
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function md(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
  function hl(c) { return window.VizeHL ? window.VizeHL(c) : esc(c); }

  var CSS = '' +
    '.oz-lead{background:var(--surface-2);border-radius:14px;padding:14px 20px;margin:0 0 16px}' +
    '.oz-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}' +
    '.oz-nav a{text-decoration:none;font-weight:600;font-size:.92rem;line-height:1.4;color:var(--accent);background:var(--accent-soft);border-radius:10px;padding:6px 13px;transition:background .15s}' +
    '.oz-nav a:hover{background:color-mix(in oklab,var(--accent) 24%,var(--surface))}' +
    '.oz-card{background:var(--surface);border-radius:20px;padding:26px 30px 28px;margin:0 0 18px;box-shadow:var(--shadow)}' +
    '.oz-card h2{margin:0 0 12px;display:flex;gap:14px;align-items:center}.oz-card h2 span{flex:none;min-width:38px;height:38px;padding:0 8px;border-radius:12px;background:var(--kapak);color:var(--accent);font:600 1.05rem/38px var(--mono);text-align:center}' +
    '.oz-tanim{margin:0 0 8px;font-size:1.04rem;max-width:76ch}.oz-card ul{margin:0 0 10px;padding-left:1.3rem;max-width:80ch}.oz-card li{margin:.3rem 0}.oz-card li::marker{color:var(--accent)}' +
    '.oz-ex{margin-top:14px;min-width:0}.oz-ex small{display:block;font-weight:600;color:var(--muted);font-size:.88rem;margin-bottom:6px}' +
    '.oz-ex pre{margin:0;white-space:pre;font:.87rem/1.6 var(--mono);background:var(--code-bg);color:var(--code-text);border-radius:14px;padding:14px 18px;overflow:auto}' +
    '.oz-ex pre code{background:none;border:0;padding:0;font:inherit;color:inherit}' +
    '.oz-ex pre.uml{background:var(--surface-2);color:var(--text);margin-bottom:8px}' +
    '.oz-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr));gap:14px}' +
    /* sayfa başı: ders kapağı */
    '.oz-head{position:relative;overflow:hidden;display:flex;align-items:center;gap:12px 20px;flex-wrap:wrap;min-height:150px;margin-bottom:16px;padding:32px 210px 32px 44px;border-radius:24px;background:var(--kapak)}' +
    '.oz-head h1{margin:0;font-size:clamp(2rem,4.4vw,2.75rem);line-height:1.06}.oz-head h1 a{color:inherit;text-decoration:none}' +
    '.oz-head::after{content:"";position:absolute;right:44px;top:50%;width:132px;height:132px;transform:translateY(-50%);background:var(--accent);opacity:.42;-webkit-mask:var(--art) center/contain no-repeat;mask:var(--art) center/contain no-repeat}' +
    '.oz-imp{text-decoration:none;font-weight:600;background:var(--accent);color:var(--on-accent);border-radius:11px;padding:8px 16px;line-height:1.4}.oz-imp:hover,.oz-imp.on{background:color-mix(in oklab,var(--accent) 86%,var(--text));text-decoration:none}' +
    '.oz-img{display:block;width:100%;height:auto;border-radius:14px}' +
    '.oz-not{border-top:1px solid var(--border);padding:18px 0 6px}.oz-not:first-of-type{border-top:0}.oz-not h3{margin:0 0 8px;font-size:1.12rem;color:var(--accent)}' +
    '.oz-fix{font-size:.92rem;color:var(--muted);margin:8px 0 0}.oz-photos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:14px;margin-top:16px}' +
    '.oz-tab{width:100%;border-collapse:separate;border-spacing:0;margin:8px 0 14px;font-size:.95rem;border:1px solid var(--border);border-radius:14px;overflow:hidden}.oz-tab th,.oz-tab td{border-bottom:1px solid var(--border);padding:10px 14px;text-align:left;vertical-align:top}.oz-tab th{background:var(--surface-2)}.oz-tab tr:last-child td{border-bottom:0}' +
    '.fn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(330px,100%),1fr));gap:14px;margin-bottom:18px}.fn-grid .fn{display:flex;flex-direction:column;margin:0;padding:22px 24px}.fn h2{font-size:1.2rem}.fn p{margin:0 0 6px}' +
    '.fn-alt{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:10px}.fn-alt small{color:var(--muted);font-size:.88rem}' +
    '@media (max-width:640px){.oz-head{min-height:0;padding:26px 116px 26px 20px;border-radius:20px}.oz-head::after{right:16px;width:84px;height:84px}.oz-card{padding:20px 18px 22px;border-radius:18px}}' +
    '@media (max-width:560px){.oz-tab.stack,.oz-tab.stack tbody,.oz-tab.stack tr,.oz-tab.stack td{display:block;width:auto}.oz-tab.stack{border:0;border-radius:0}' +
    '.oz-tab.stack tr:first-child{display:none}.oz-tab.stack tr{border:1px solid var(--border);border-radius:14px;margin:0 0 10px;overflow:hidden}' +
    '.oz-tab.stack td{border:0;border-top:1px solid var(--border);padding:9px 14px}.oz-tab.stack td:first-child{border-top:0}' +
    '.oz-tab.stack td.oz-k{background:var(--surface-2)}.oz-tab.stack td[data-label]::before{content:attr(data-label);display:block;font-size:.82rem;font-weight:600;color:var(--muted);margin-bottom:1px}}';


  /* Tahta fotoğrafı (hocanın sınav başlıkları) → tablo */
  var ONEMLI = {
    ust: '`Kedi extends Hayvan implements Kosabilir, SesCikarabilir, Surunebilir` → tek üst sınıf, birden çok arayüz',
    temel: [
      ['Kalıtım (Inheritance)', '↳ **override**', 'UML: düz çizgi + boş üçgen `──▷`'],
      ['Kapsülleme (Encapsulation)', '`public` / `private` / `protected`', 'UML: `+` / `−` / `#`'],
      ['Soyutlama (Abstraction)', 'Ne yaptığını göster, nasıl yaptığını gizle', '`abstract class` ve `interface` ile'],
      ['Çok biçimlilik (Polymorphism)', '`Hayvan h = new Kedi();`', '`ArrayList<Hayvan> liste;`'],
      ['Bağlantı (has-a) · köşedeki çizim', 'Sınıf ──▶ `Random` (ok ile)', '`Random r = new Random();`']
    ],
    cesit: [
      ['Tanım', '`public abstract class ...`', '`public interface ...`'],
      ['UML oku', 'düz çizgi + boş üçgen `──▷`', 'kesikli çizgi + boş üçgen `- - -▷`'],
      ['Nesne', 'Üretilmez', 'Yok'],
      ['Referans', 'Olabilir', 'Var'],
      ['Kullanım', '`extends` ile', '`implements` ile'],
      ['Kaç tane?', 'extends\'e bağlı: bir sınıfın **max bir** üst sınıfı olabilir', 'Bir sınıfın **sınırsız** arayüzü olabilir'],
      ['Metotlar', 'Soyut metot **içerebilir** (normal metot da olur)', 'Tüm metotları **soyuttur** ↳ `private` ve `default` normal metot yazılabilir'],
      ['Erişim', 'Kapsülleme kullanılabilir', 'Her şey `public`'],
      ['Özellikler', 'Her türlü alan', 'Özellikler **SABİT** (`final`)'],
      ['Constructor', '**Var**', '**Yok**']
    ]
  };

  // Telefonda (≤560px) her satır kart olur; hücre başlığı data-label ile gösterilir.
  function table(head, rows, boldFirst) {
    if (boldFirst == null) boldFirst = true;
    return '<table class="oz-tab stack"><tr>' + head.map(function (h) { return '<th>' + md(h) + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) {
        return '<tr>' + r.map(function (c, i) {
          var lab = String(head[i] || '').replace(/[`*]/g, '');
          var first = i === 0 && boldFirst;
          return '<td' + (lab && !first ? ' data-label="' + esc(lab) + '"' : '') + (first ? ' class="oz-k"' : '') + '>' + (first ? '<b>' + md(c) + '</b>' : md(c)) + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</table>';
  }
  /* Final: hocanın tahtaya yazdığı başlıklar. m: tahtada yazanlar, k: sitede bu başlığı anlatan yerler.
     Yeni konu anlatımı eklenince ilgili satıra k yaz; k boşsa kartta "Konu anlatımı henüz eklenmedi" yazar. */
  var FINAL_MODE = true;
  var FINAL = [
    { t: 'Tasarım desenleri (GoF)', m: ['Seçilen 5 desen: **Factory, Observer, Strategy, Singleton, Builder**', 'Finalde **1 tanesi** sorulacak: tanımı ve ne iş yaptığı, 20 puan.'], k: [['#tekrar/desen', 'Konu'], ['#ozet/desen', 'Kısa özet'], ['#test/konu-desen', 'Test'], ['#yazili/konu-12', 'Yazılı']] },
    { t: 'NTP\'nin temel prensipleri', m: ['Kalıtım, çok biçimlilik, soyutlama, kapsülleme'], k: [['#yazili/konu-0', 'Dördü birden'], ['#tekrar/kalitim', 'Kalıtım'], ['#tekrar/polimorfizm', 'Çok biçimlilik'], ['#tekrar/soyutlama', 'Soyutlama'], ['#tekrar/kapsulleme', 'Kapsülleme']] },
    { t: 'Soyut sınıf ve arayüz', m: ['Tahtadaki karşılaştırma tablosu aşağıda.'], k: [['#tekrar/soyut', 'Soyut sınıf'], ['#tekrar/arayuz', 'Arayüz'], ['#tekrar/karsilastirma', 'Farkları'], ['#tekrar/kargo', 'Kargo Projesi']] },
    { t: 'Generic (jenerik) sınıflar', m: ['Örnek: `Kitap<T>`'], k: [['#tekrar/generic', 'Konu'], ['#test/konu-generic', 'Test'], ['#yazili/konu-8', 'Yazılı']] },
    { t: 'Exception handling (hata yakalama)', m: ['`try` – `catch` – `finally`'], k: [['#tekrar/exception', 'Konu'], ['#test/konu-exception', 'Test'], ['#yazili/konu-9', 'Yazılı']] },
    { t: 'List, HashSet, HashMap', m: ['Farkları ve hangisinin ne zaman kullanılacağı'], k: [['#tekrar/koleksiyon', 'Konu'], ['#test/konu-koleksiyon', 'Test'], ['#yazili/konu-10', 'Yazılı']] },
    { t: 'UML', m: ['Sınıf diyagramı'], k: [['#tekrar/uml', 'Konu'], ['#test/konu-uml', 'Test'], ['#yazili/konu-7', 'Yazılı']] },
    { t: 'Spring Boot', m: ['**MVC:** Model (data), View, Controller', '"Spring başka bir şey" · "Tomcat kullandık ama biz seçmedik"'], k: [['#tekrar/spring', 'Konu'], ['#test/konu-spring', 'Test'], ['#yazili/konu-11', 'Yazılı']] }
  ];
  /* Final tahtasındaki tablo, satır satır */
  var TAHTA_TABLO = [
    ['Soyut metot', 'Olabilir', 'Her metot soyut'],
    ['Nesne', 'Üretilmez', 'Üretilmez'],
    ['Referans', 'Olur', 'Olur'],
    ['Ekleme', '`extends`', '`implements`'],
    ['Sayı', '**1 adet**', '**Sınırsız**'],
    ['Kapsülleme', 'Var', 'Yok, her şey `public`'],
    ['Değişken', 'Olur', '**SABİT**']
  ];
  /* Kod sorularında puanın çoğunu getiren kelimeler (tools/final_yazili.py'deki ağırlıklarla aynı mantık) */
  var ANAHTAR = [
    ['Kalıtım', '`class Kedi extends Hayvan`', '`@Override`, `super`'],
    ['Kapsülleme', '`private int bakiye;`', '`getBakiye()`, `setBakiye()`'],
    ['Çok biçimlilik', '`Hayvan h = new Kedi();`', '`ArrayList<Hayvan>`'],
    ['Soyut sınıf', '`abstract class Sekil`', '`abstract double alan();`'],
    ['Arayüz', '`interface Ucabilir`', '`class Kus implements Ucabilir`'],
    ['Generic', '`class Kutu<T>`', '`Kutu<Integer>`'],
    ['Hata yakalama', '`try { } catch (Exception e) { } finally { }`', '`throw new`, `throws`, `extends Exception`'],
    ['Koleksiyonlar', '`HashMap<Integer, String>`', '`put`, `get` · List ve Set için `add`'],
    ['Spring Boot', '`@RestController`', '`@GetMapping("/adres")`, `@Autowired`']
  ];
  function renderFinal(app) {
    document.title = 'Final konuları · MBP205';
    app.innerHTML = '<header class="kapak"><h1>Final konuları</h1><p class="lead">5 Ocak, 14:45. Puanlama: <b>20 tasarım deseni, 40 tanım, 40 kod yazma</b>. Desenlerin kodu sorulmaz. Aşağıda hocanın tahtaya yazdığı 8 başlık var.</p></header>' +
      '<div class="fn-grid">' + FINAL.map(function (f, i) {
        return '<section class="oz-card fn" id="fn-' + (i + 1) + '"><h2><span>' + (i + 1) + '</span>' + esc(f.t) + '</h2>' +
          f.m.map(function (x) { return '<p>' + md(x) + '</p>'; }).join('') +
          '<div class="fn-alt">' + (f.k ? f.k.map(function (l) { return '<a class="btn-link" href="' + l[0] + '">' + esc(l[1]) + '</a>'; }).join('') : '<small>Konu anlatımı henüz eklenmedi</small>') + '</div></section>';
      }).join('') + '</div>' +
      '<section class="oz-card"><h2>Kod sorusunda önce bunları yaz</h2><p class="oz-tanim">Kod sorularında önemli olan içerik değil <b>anahtar kelimeler</b>. Vizede 15 puanlık kalıtım sorusunda <code>extends</code> yazmak 10, içerik 5 puandı.</p>' +
      table(['Konu', 'En önemli kısım', 'Bunları da ekle'], ANAHTAR) + '<p style="margin:0"><a class="btn-link" href="#yazili">Yazılı provada dene</a></p></section>' +
      '<section class="oz-card"><h2>Tahtadaki tablo: soyut sınıf ve arayüz</h2>' + table(['', 'Soyut sınıf', 'Arayüz'], TAHTA_TABLO) + '</section>' +
      '<section class="oz-card"><h2>Tahtanın fotoğrafı</h2><a href="assets/tahta-final.webp" target="_blank" rel="noopener"><img class="oz-img" loading="lazy" src="assets/tahta-final.webp" alt="Hocanın final tahtası: tasarım desenleri, NTP prensipleri, soyut sınıf ve arayüz, generic, exception handling, List/HashSet/HashMap, UML, Spring Boot MVC"></a>' +
      '<p class="oz-fix">Büyütmek için fotoğrafa tıkla.</p></section>';
    var m = /^#onemli\/(\d+)/.exec(location.hash), el = m && document.getElementById('fn-' + m[1]);
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }
  /* Konular sayfasının iki görünümü: ayrıntılı anlatım (#tekrar) ve kısa özet (#ozet) */
  function gorunum(simdi) {
    return '<nav class="gorunum" aria-label="Görünüm">' + [['tekrar', 'Ayrıntılı anlatım'], ['ozet', 'Kısa özet']].map(function (x) {
      return '<a href="#' + x[0] + '"' + (x[0] === simdi ? ' class="on" aria-current="page"' : '') + '>' + x[1] + '</a>';
    }).join('') + '</nav>';
  }
  function head(active) {
    if (active === 'onemli') return '<div class="oz-head"><h1>! ÖNEMLİ !</h1><a class="oz-imp" href="#ozet">Özet →</a></div>';
    return '<div class="oz-head"><h1>Özet</h1><a class="oz-imp" href="#onemli">! ÖNEMLİ !</a></div>';
  }
  function renderOnemli(app) {
    document.title = '! ÖNEMLİ ! · MBP205';
    app.innerHTML = head('onemli') +
      '<div class="oz-lead"><b>Hocanın tahtası:</b> sınavdaki 7 soru bu başlıklardan gelecek. Fotoğraf aşağıda, yazıları tablolara çevirdim.</div>' +
      '<section class="oz-card"><h2><span>★</span>Tahtanın en üst satırı</h2><p class="oz-tanim">' + md(ONEMLI.ust) + '</p></section>' +
      '<section class="oz-card"><h2><span>1</span>NTP\'nin temelleri</h2>' + table(['Başlık', 'Tahtadaki not', 'Ek'], ONEMLI.temel) + '</section>' +
      '<section class="oz-card"><h2><span>2</span>Sınıf çeşitleri: Soyut sınıf ve Arayüz</h2>' + table(['', 'Soyut sınıf (Abstract Class)', 'Arayüz (Interface)'], ONEMLI.cesit) + '</section>' +
      '<section class="oz-card"><h2><span>📷</span>Tahtanın fotoğrafı</h2><a href="assets/tahta.jpg" target="_blank" rel="noopener"><img class="oz-img" src="assets/tahta.jpg" alt="Hocanın tahtası: NTP temelleri, sınıf çeşitleri, arayüz"></a>' +
      '<p style="color:var(--muted);font-size:.88rem;margin:6px 0 0">Büyütmek için fotoğrafa tıkla.</p></section>' +
      renderNotlar();
    window.scrollTo(0, 0);
  }


  /* El yazısı ders notları (2 sayfa) → metin. Kodda "sout" System.out.println olarak yazıldı, bariz yazım hataları düzeltildi. */
  var NOTLAR = [
    { t: 'Kalıtım', m: ['Miras alma: alt sınıf üst sınıfın özellik ve metotlarını alır.', '`extends` anahtar kelimesi', '**Override:** alt sınıf metodu aynı imzayla yeniden yazar.', 'Örnek → Hayvan / Tavşan', 'Kod tekrarını azaltır / yeniden kullanım', '`super` ile üst sınıfa erişim'],
      k: 'class Tavsan extends Hayvan {\n    @Override\n    public void kos() {\n        super.kos();\n        System.out.println("Tavsan zipladi!");\n    }\n}' },
    { t: 'Kapsülleme', m: ['Alanlar `private` (−)', 'Getter / Setter kullanılır.', '`public` / `protected` (+ ve #)', 'Örnek: setter içinde kontrol (`bakiye >= 0` vb.)', 'Veriyi gizleme / erişimi engelleme'],
      k: 'private int bakiye = 100;\n\npublic int getBakiye() {\n    return bakiye;\n}\npublic void setBakiye(int bakiye) {\n    if (bakiye >= 0) {\n        this.bakiye = bakiye;\n    }\n}', not: 'Notta getter\'ın adı "setBakiye" yazılmış; doğrusu `getBakiye()`.' },
    { t: 'Soyutlama', m: ['**Ne** yaptığını gösterip **nasıl** yaptığını gizlemek', 'Sadece gerekli olanı göstererek', 'Araba örneği', '`System.out.println(...);` komutu Java örneği! (nasıl yazdırdığını bilmeden kullanırız)'],
      k: 'class Araba {\n    public void gazaBas() {           // kullanıcı bunu görür (NE)\n        yakitPuskurt();\n        System.out.println("Araba hizlandi");\n    }\n    private void yakitPuskurt() {     // gizli detay (NASIL)\n        System.out.println("Motora yakit puskurtuldu");\n    }\n}' },
    { t: 'Çok biçimlilik', m: ['Aynı referansın / çağrının farklı davranması', 'Üst sınıf referansı alt sınıf nesnesini tutar', 'ArrayList ile farklı alt sınıflar tek listede', 'Override ile birlikte çalışır.'],
      k: 'Hayvan h = new Kedi();\nh.sesCikar();\n\nHayvan[] hayvanlar = { new Kedi(), new Kopek() };\nfor (Hayvan x : hayvanlar) x.sesCikar();', not: 'Notta döngü `for (Hayvan x : in hayvanlar)` yazılmış; Java\'da `in` yok, doğrusu `for (Hayvan x : hayvanlar)`.' },
    { t: 'Soyut sınıf', m: ['Referans olabilir', '`extends` ile kullanılır, tek üst sınıf', 'Soyut metot içerebilir, alt sınıf yazmak zorunda', 'Normal metot / kapsülleme olabilir.', 'Nesne üretilemez.', 'Constructor vardır.'],
      k: 'abstract class Hayvan {\n    public abstract void kos();   // gövde yok, sadece NE yapılacağı belli\n}\nclass Kedi extends Hayvan {\n    @Override\n    public void kos() { System.out.println("Kedi kosuyor!"); }  // NASIL\'ı burada\n}' },
    { t: 'Arayüz', m: ['`implements` ile kullanılır', 'Nesne üretilmez, constructor yok', 'Metotlar soyut, her şey `public`', 'Alanlar sabit (`final`)', 'Sınıfın ne yapabileceğini gösteren sözleşme', 'Birden çok arayüz olabilir.'] },
    { t: 'Soyut sınıf / Arayüz farkı', tab: [
        ['Soyut sınıf', 'Arayüz'],
        ['`extends`', '`implements`'],
        ['En fazla **bir** üst sınıf', '**Sınırsız** arayüz uygulanabilir'],
        ['Constructor **var**', 'Constructor **yok**'],
        ['Soyut ve normal metot var', 'Metotlar soyut, alanlar sabit (`final`)'],
        ['`private` / `protected` (kapsülleme)', 'Her şey `public`']
      ], m: ['**İkisinde de** nesne üretilmez, **ikisi de** referans olur.'] }
  ];
  function renderNotlar() {
    return '<section class="oz-card"><h2><span>✎</span>Ders notları (el yazısından)</h2>' +
      '<p style="color:var(--muted);font-size:.9rem;margin:0 0 10px">İki sayfalık el yazısı notun metne çevrilmiş hali. Kodlardaki <code>sout</code> kısaltması <code>System.out.println</code> olarak yazıldı.</p>' +
      NOTLAR.map(function (n) {
        return '<div class="oz-not"><h3>' + esc(n.t) + '</h3>' +
          (n.tab ? table(n.tab[0], n.tab.slice(1), false) : '') +
          '<ul>' + n.m.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>' +
          (n.k ? '<div class="oz-ex"><pre class="code">' + hl(n.k) + '</pre></div>' : '') +
          (n.not ? '<p class="oz-fix">✱ ' + md(n.not) + '</p>' : '') + '</div>';
      }).join('') +
      '<div class="oz-photos"><a href="assets/not1.jpg" target="_blank" rel="noopener"><img class="oz-img" src="assets/not1.jpg" alt="El yazısı not, sayfa 1: kalıtım, kapsülleme, soyutlama"></a>' +
      '<a href="assets/not2.jpg" target="_blank" rel="noopener"><img class="oz-img" src="assets/not2.jpg" alt="El yazısı not, sayfa 2: çok biçimlilik, soyut sınıf, arayüz"></a></div>' +
      '<p style="color:var(--muted);font-size:.88rem;margin:6px 0 0">Büyütmek için fotoğrafa tıkla.</p></section>';
  }

  function render(app, arg) {
    if (!document.getElementById('oz-css')) { var st = document.createElement('style'); st.id = 'oz-css'; st.textContent = CSS; document.head.appendChild(st); }
    /* Final modu: ÖNEMLİ sayfası artık yeni tahta. Eski (vize) tahtası ve el yazısı notlar silinmedi, gizli: FINAL_MODE = false yapınca geri gelir. */
    if (arg === 'onemli') return FINAL_MODE ? renderFinal(app) : (location.hash !== '#onemli' ? location.replace('#onemli') : renderOnemli(app));
    document.title = 'Kısa özet · MBP205';
    app.innerHTML = '<header class="kapak"><h1>Konular</h1><p class="lead">Her konu için kısa tanım, birkaç madde ve kâğıda yazılacak boyda örnek kod.</p>' + gorunum('ozet') + '</header>' +
      '<nav class="oz-nav">' + OZET.map(function (t, i) { return '<a href="#ozet/' + t.id + '">' + (i + 1) + '. ' + esc(t.title) + '</a>'; }).join('') + '</nav>' +
      OZET.map(function (t, i) {
        return '<section class="oz-card" id="oz-' + t.id + '"><h2><span>' + (i + 1) + '</span>' + esc(t.title) + '</h2>' +
          '<p class="oz-tanim">' + md(t.tanim) + '</p>' +
          (t.tablo ? table(t.tablo[0], t.tablo.slice(1), true) : '') +
          '<ul>' + t.maddeler.map(function (m) { return '<li>' + md(m) + '</li>'; }).join('') + '</ul>' +
          '<div class="oz-grid">' + t.kodlar.map(function (k) {
            return '<div class="oz-ex"><small>Örnek · ' + esc(k.b) + '</small>' +
              (k.uml ? '<pre class="uml">' + esc(k.uml) + '</pre>' : '') +
              '<pre class="code">' + hl(k.k) + '</pre></div>';
          }).join('') + '</div></section>';
      }).join('');
    if (arg) { var el = document.getElementById('oz-' + arg); if (el) { el.scrollIntoView({ block: 'start' }); return; } }
    window.scrollTo(0, 0);
  }

  window.OZET = OZET;
  window.OZET_ONEMLI = ONEMLI;
  window.OZET_NOTLAR = NOTLAR;
  window.OZET_FINAL = FINAL;
  window.Ozet = { render: render, gorunum: gorunum };
})();
