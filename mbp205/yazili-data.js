/* MBP205 yazılı prova: açık uçlu sorular, anahtar kavramlar, model cevaplar. tools/build.py ile üretildi. */
window.YAZILI = {
 "slots": {
  "1": "Kalıtım",
  "2": "Kapsülleme",
  "3": "Soyutlama",
  "4": "Çok biçimlilik",
  "5": "Soyut sınıf",
  "6": "Arayüz",
  "7": "Karşılaştırma ve UML",
  "0": "Dört temel prensip",
  "8": "Generic sınıflar",
  "9": "Exception handling",
  "10": "List, HashSet, HashMap",
  "11": "Spring Boot ve MVC",
  "12": "Tasarım desenleri"
 },
 "sorular": [
  {
   "slot": 1,
   "id": "kal1",
   "q": "Kalıtım (inheritance) nedir? Java'da nasıl yapılır? Override kavramıyla birlikte bir örnekle açıklayınız.",
   "keys": [
    {
     "k": "Miras alma: alt sınıf üst sınıfın özellik ve metotlarını alır",
     "any": [
      "miras",
      "devral",
      "ozelliklerini al",
      "metotlarini al",
      "ust sinif",
      "alt sinif",
      "parent",
      "child"
     ],
     "w": 2
    },
    {
     "k": "extends anahtar kelimesi",
     "any": [
      "extends"
     ],
     "w": 2
    },
    {
     "k": "Override: alt sınıf metodu aynı imzayla yeniden yazar",
     "any": [
      "override",
      "ezme",
      "ezer",
      "yeniden yaz",
      "ustune yaz"
     ],
     "w": 2
    },
    {
     "k": "Kod tekrarını azaltır / yeniden kullanım",
     "any": [
      "tekrar",
      "yeniden kullan",
      "ortak kod",
      "tekrar kullan"
     ],
     "w": 1
    },
    {
     "k": "super ile üst sınıfa erişim",
     "any": [
      "super"
     ],
     "w": 1
    },
    {
     "k": "Örnek: sınıf adlarıyla (Hayvan–Tavsan, Karakter–Vampir...)",
     "any": [
      "class",
      "hayvan",
      "karakter",
      "insan",
      "tavsan",
      "kedi",
      "vampir"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Kalıtım**, bir sınıfın (alt sınıf / child) başka bir sınıfın (üst sınıf / parent) özelliklerini ve metotlarını **miras almasıdır**. Ortak kod üst sınıfa bir kez yazılır, alt sınıflar tekrar yazmadan kullanır; bu kod tekrarını azaltır. İlişki \"is-a\" ilişkisidir: Tavşan **bir** Hayvandır.",
    "Java'da `extends` anahtar kelimesiyle yapılır ve bir sınıf **sadece bir** sınıftan kalıtım alabilir.",
    "**Override (ezme):** alt sınıf, üst sınıftan gelen bir metodu **aynı ad ve parametrelerle** yeniden yazarak kendine özel davranış verir. `@Override` etiketi kullanılır. `super.kos()` ile üst sınıfın sürümü de çağrılabilir.",
    "Örnekte `Tavsan` hiçbir alan yazmadan `konum` alanını alır ve `kos()` metodunu ezer."
   ],
   "kod": "class Hayvan {\n    public int konum = 6;\n    public void kos() {\n        System.out.println(\"Hayvan kosuyor\");\n    }\n}\nclass Tavsan extends Hayvan {\n    @Override\n    public void kos() {\n        super.kos();\n        System.out.println(\"Tavsan zipladi!\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Tavsan t = new Tavsan();\n        t.kos();\n        System.out.println(t.konum);\n    }\n}",
   "out": "Hayvan kosuyor\nTavsan zipladi!\n6",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 1,
   "id": "kal2",
   "q": "\"Is-a\" ilişkisi ne demektir? Kalıtımda `super` anahtar kelimesinin iki kullanımını örnek vererek açıklayınız.",
   "keys": [
    {
     "k": "is-a: alt sınıf bir üst sınıf türüdür (\"Vampir bir Karakterdir\")",
     "any": [
      "is a",
      "bir hayvandir",
      "bir karakterdir",
      "bir insandir",
      "turudur",
      "bir turu"
     ],
     "w": 2
    },
    {
     "k": "Kalıtım / extends",
     "any": [
      "extends",
      "kalitim",
      "miras",
      "inheritance"
     ],
     "w": 2
    },
    {
     "k": "super(...): üst sınıfın yapıcısını çağırır",
     "any": [
      "super(",
      "ust sinifin yapici",
      "ust sinifin constructor",
      "yapiciyi cagir",
      "constructor cagir"
     ],
     "w": 2
    },
    {
     "k": "super.metot(): üst sınıfın metodunu çağırır",
     "any": [
      "super.",
      "ust sinifin metod",
      "ust sinifin kos",
      "super kos",
      "super bilgigoster"
     ],
     "w": 2
    },
    {
     "k": "super yapıcının ilk satırında olmalı",
     "any": [
      "ilk satir",
      "en basta",
      "ilk sirada",
      "ilk komut"
     ],
     "w": 1
    },
    {
     "k": "Örnek kod",
     "any": [
      "class",
      "public"
     ],
     "w": 1
    }
   ],
   "cevap": [
    "**Is-a** ilişkisi kalıtımı anlatır: alt sınıf, üst sınıfın bir türüdür. \"Vampir **bir** Karakterdir\", \"Tavşan **bir** Hayvandır\". Java'da `extends` ile kurulur.",
    "`super` üst sınıfa erişmek için kullanılır: **1)** `super(...)` üst sınıfın **yapıcısını** çağırır ve alt sınıf yapıcısının **ilk satırında** olmalıdır. Hocanın oyununda `Vampir()` yapıcısı `super(100, 60, 20, 20)` ile Karakter'in can, saldırı, savunma, kritik değerlerini verir. **2)** `super.metot()` üst sınıftaki metodun **ezilmeden önceki** sürümünü çağırır: `AnaKarakter`, `bilgiGoster()`'i ezip önce ASCII resmini çizer, sonra `super.bilgiGoster()` ile ortak bilgileri yazar."
   ],
   "kod": "class Karakter {\n    private int can;\n    public Karakter(int can) {\n        this.can = can;\n    }\n    public void bilgiGoster() {\n        System.out.println(\"Can : \" + can);\n    }\n}\nclass Vampir extends Karakter {\n    public Vampir() {\n        super(100);                    // 1) üst sınıfın yapıcısı\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"( o  o )\");\n        super.bilgiGoster();           // 2) üst sınıfın metodu\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Vampir().bilgiGoster();\n    }\n}",
   "out": "( o  o )\nCan : 100",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 1,
   "id": "kal3",
   "q": "Overloading (aşırı yükleme) ile overriding (ezme) arasındaki farkı örnekle açıklayınız.",
   "keys": [
    {
     "k": "Overloading: aynı ad, farklı parametre",
     "any": [
      "farkli parametre",
      "parametre sayisi",
      "parametre tipi",
      "parametreleri farkli",
      "parametre listesi"
     ],
     "w": 2
    },
    {
     "k": "Overloading aynı sınıf içinde",
     "any": [
      "ayni sinif",
      "ayni sinifta",
      "sinif icinde"
     ],
     "w": 1
    },
    {
     "k": "Overriding: alt sınıfta aynı imza ile yeniden yazma",
     "any": [
      "alt sinif",
      "ayni imza",
      "ayni parametre",
      "yeniden yaz",
      "ust sinif"
     ],
     "w": 2
    },
    {
     "k": "Overriding kalıtım gerektirir / @Override",
     "any": [
      "override",
      "kalitim",
      "extends"
     ],
     "w": 2
    },
    {
     "k": "Derleme zamanı – çalışma zamanı farkı",
     "any": [
      "derleme",
      "calisma zaman",
      "compile",
      "runtime"
     ],
     "w": 1
    },
    {
     "k": "Örnek (yapıcılar ya da kos())",
     "any": [
      "hayvan(",
      "kos",
      "class",
      "public"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Overloading (aşırı yükleme):** **aynı sınıf içinde** aynı adı taşıyan ama **parametre sayısı ya da tipi farklı** metot veya yapıcılar yazmaktır. Hangisinin çalışacağı derleme zamanında argümanlara bakılarak seçilir. Örnek: `Hayvan()` ve `Hayvan(int konum)` yapıcıları.",
    "**Overriding (ezme):** **kalıtım** varken alt sınıfın, üst sınıftaki metodu **aynı ad ve aynı parametrelerle** yeniden yazmasıdır; `@Override` ile işaretlenir. Hangisinin çalışacağı çalışma zamanında nesnenin tipine bakılarak belirlenir. Örnek: `Tavsan`'ın `kos()` metodunu ezmesi."
   ],
   "kod": "class Hayvan {\n    public int konum;\n    public Hayvan() { konum = 6; }                     // overloading\n    public Hayvan(int konum) { this.konum = konum; }   // overloading\n    public void kos() { System.out.println(\"Hayvan kosuyor\"); }\n}\nclass Tavsan extends Hayvan {\n    @Override\n    public void kos() { System.out.println(\"Tavsan zipliyor\"); }   // overriding\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new Hayvan().konum + \" \" + new Hayvan(20).konum);\n        Hayvan h = new Tavsan();\n        h.kos();\n    }\n}",
   "out": "6 20\nTavsan zipliyor",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 2,
   "id": "kap1",
   "q": "Kapsülleme (encapsulation) nedir? Erişim belirleyicileri (public, private, protected) ve UML'deki simgeleriyle birlikte bir örnek veriniz.",
   "keys": [
    {
     "k": "Veriyi gizleme / dışarıdan doğrudan erişimi engelleme",
     "any": [
      "gizle",
      "erisimi engel",
      "disaridan eris",
      "dogrudan eris",
      "koru",
      "kisitla"
     ],
     "w": 2
    },
    {
     "k": "Alanlar private",
     "any": [
      "private"
     ],
     "w": 2
    },
    {
     "k": "Getter / setter metotları",
     "any": [
      "getter",
      "setter",
      "get",
      "set",
      "getbakiye",
      "setbakiye"
     ],
     "w": 2
    },
    {
     "k": "public / protected açıklaması",
     "any": [
      "public",
      "protected",
      "alt sinif",
      "her yerden"
     ],
     "w": 1
    },
    {
     "k": "UML simgeleri + − #",
     "any": [
      "arti",
      "eksi",
      "diyez",
      "simge",
      "uml"
     ],
     "w": 1
    },
    {
     "k": "Örnek: setter içinde kontrol (bakiye >= 0 vb.)",
     "any": [
      "bakiye",
      "if",
      "kontrol",
      "negatif"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Kapsülleme**, bir sınıfın verilerini dışarıdan **doğrudan erişime kapatıp** sadece sınıfın izin verdiği metotlarla erişilmesini sağlamaktır. Alanlar `private` yapılır, okumak için **getter**, değiştirmek için **setter** yazılır. Setter içinde kontrol konarak verinin yanlış değer alması engellenir.",
    "**Erişim belirleyiciler:** `public` (UML'de **+**) her yerden erişilir; `private` (**−**) sadece sınıfın içinden; `protected` (**#**) aynı paket ve alt sınıflardan; hiçbir şey yazılmazsa (default, **~**) aynı paketten.",
    "Örnek: banka müşterisinin `bakiye` alanı private; `setBakiye()` negatif değeri reddediyor, bu yüzden bakiye hiçbir zaman eksiye düşmüyor."
   ],
   "kod": "class Insan {\n    private int bakiye = 100;            // - bakiye : int\n    public int getBakiye() {             // + getBakiye() : int\n        return bakiye;\n    }\n    public void setBakiye(int bakiye) {  // + setBakiye(bakiye : int) : void\n        if (bakiye >= 0) {\n            this.bakiye = bakiye;\n        }\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Insan m = new Insan();\n        m.setBakiye(-50);\n        System.out.println(m.getBakiye());\n        m.setBakiye(300);\n        System.out.println(m.getBakiye());\n    }\n}",
   "out": "100\n300",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 2,
   "id": "kap2",
   "q": "Bir alanı `private` yapmak neden önemlidir? Getter ve setter metotlarını banka hesabı örneğiyle açıklayınız.",
   "keys": [
    {
     "k": "Yanlış / geçersiz değer atanmasını engeller",
     "any": [
      "yanlis deger",
      "gecersiz",
      "negatif",
      "hatali",
      "istenmeyen"
     ],
     "w": 2
    },
    {
     "k": "Dışarıdan doğrudan değiştirilemez",
     "any": [
      "dogrudan",
      "disaridan",
      "erisilemez",
      "degistirilemez"
     ],
     "w": 2
    },
    {
     "k": "Getter: değeri okur / döndürür",
     "any": [
      "getter",
      "get",
      "okur",
      "dondurur",
      "return"
     ],
     "w": 2
    },
    {
     "k": "Setter: kontrollü değiştirir",
     "any": [
      "setter",
      "set",
      "kontrol",
      "if"
     ],
     "w": 2
    },
    {
     "k": "Örnek: bakiye / paraCek",
     "any": [
      "bakiye",
      "paracek",
      "para cek",
      "paraekle",
      "hesap"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Alan `public` olsaydı herkes `m.bakiye = -500;` yazabilirdi. `private` yapınca alan **dışarıdan doğrudan değiştirilemez**, sadece sınıfın metotlarıyla erişilir. Böylece veri **geçersiz değer** alamaz.",
    "**Getter** (`getBakiye()`) alanın değerini **döndürür**, **setter** (`setBakiye()`) değeri **kontrol ederek** değiştirir. Hocanın örneğinde `paraCek()` önce bakiyenin yetip yetmediğine bakar, yetmezse \"Yetersiz Bakiye!\" yazar. Müşteri numarasının setter'ı yoktur: dışarıdan sadece okunur."
   ],
   "kod": "class Musteri {\n    private int bakiye = 100;\n    public int getBakiye() { return bakiye; }\n    private void setBakiye(int b) { if (b >= 0) bakiye = b; }\n    public void paraCek(int miktar) {\n        if (miktar <= getBakiye()) setBakiye(getBakiye() - miktar);\n        else System.out.println(\"Yetersiz Bakiye!\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Musteri m = new Musteri();\n        m.paraCek(30);\n        m.paraCek(500);\n        System.out.println(m.getBakiye());\n        // m.bakiye = -500;   derleme hatası\n    }\n}",
   "out": "Yetersiz Bakiye!\n70",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 2,
   "id": "kap3",
   "q": "`protected` erişim belirleyicisi ne işe yarar? Kalıtımla ilişkisini bir örnekle açıklayınız.",
   "keys": [
    {
     "k": "protected: aynı paket + alt sınıflardan erişilir",
     "any": [
      "alt sinif",
      "ayni paket",
      "miras alan",
      "tureyen"
     ],
     "w": 3
    },
    {
     "k": "private'tan farkı: alt sınıf erişebilir",
     "any": [
      "private",
      "erisemez",
      "erisebilir"
     ],
     "w": 2
    },
    {
     "k": "Kalıtım / extends ile kullanım",
     "any": [
      "extends",
      "kalitim",
      "miras"
     ],
     "w": 2
    },
    {
     "k": "UML'de # (diyez)",
     "any": [
      "diyez",
      "uml",
      "simge"
     ],
     "w": 1
    },
    {
     "k": "Örnek (noOlustur, Calisan/Musteri)",
     "any": [
      "nooluştur",
      "noolustur",
      "calisan",
      "musteri",
      "class",
      "override"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "`protected` üyeler sınıfın kendisi, **aynı paketteki** sınıflar ve **alt sınıflar** tarafından erişilebilir; dışarıdaki diğer sınıflardan gizlidir. `private`'tan farkı alt sınıfın da erişebilmesidir. UML'de **#** ile gösterilir.",
    "Hocanın örneğinde (H4_1) `Insan` sınıfında `protected String noOlustur()` var. `Calisan` ve `Musteri` bu sınıftan **extends** ile türeyip metodu override ediyor: çalışan numarası \"C\" ile, müşteri numarası \"M\" ile başlıyor."
   ],
   "kod": "class Insan {\n    protected String noOlustur() { return \"?\"; }\n    public void bilgiGoster() { System.out.println(noOlustur()); }\n}\nclass Calisan extends Insan {\n    @Override\n    protected String noOlustur() { return \"C1234\"; }\n}\nclass Musteri extends Insan {\n    @Override\n    protected String noOlustur() { return \"M123456\"; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Calisan().bilgiGoster();\n        new Musteri().bilgiGoster();\n    }\n}",
   "out": "C1234\nM123456",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 3,
   "id": "soy1",
   "q": "Soyutlama (abstraction) nedir? Günlük hayattan ve Java'dan birer örnekle açıklayınız.",
   "keys": [
    {
     "k": "Ne yaptığını gösterip nasıl yaptığını gizlemek",
     "any": [
      "nasil yapt",
      "ne yapt",
      "ayrinti",
      "detay",
      "gizle",
      "karmasik"
     ],
     "w": 3
    },
    {
     "k": "Sadece gerekli olanı göstermek",
     "any": [
      "gerekli",
      "onemli",
      "sadece"
     ],
     "w": 1
    },
    {
     "k": "Günlük hayat örneği (araba, ATM, kumanda...)",
     "any": [
      "araba",
      "atm",
      "kumanda",
      "telefon",
      "direksiyon",
      "banka"
     ],
     "w": 2
    },
    {
     "k": "abstract class / interface ile yapılır",
     "any": [
      "abstract",
      "soyut sinif",
      "interface",
      "arayuz"
     ],
     "w": 2
    },
    {
     "k": "Java örneği",
     "any": [
      "class",
      "paracek",
      "kos",
      "public",
      "void"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Soyutlama**, bir nesnenin **ne yaptığını** gösterip **nasıl yaptığını** gizlemektir. Kullanıcı sadece gerekli olanı görür, karmaşık ayrıntılarla uğraşmaz.",
    "**Günlük hayat:** araba sürerken direksiyon, gaz ve frenle ilgileniriz; motorun içinde ne olduğunu bilmemiz gerekmez. ATM'de \"para çek\" düğmesine basarız, banka sisteminin bakiyeyi nasıl güncellediğini görmeyiz.",
    "**Java:** hocanın banka örneğinde `Main` sadece `m.paraCek(50)` çağırır; bakiye kontrolü sınıfın içinde gizlidir. Java'da soyutlama **abstract class** ve **interface** ile yapılır: `abstract void kos();` \"her hayvan koşar\" der, nasıl koşacağını alt sınıf belirler."
   ],
   "kod": "abstract class Hayvan {\n    public abstract void kos();          // ne yapılacağı\n}\nclass Kedi extends Hayvan {\n    @Override\n    public void kos() {                  // nasıl yapılacağı\n        System.out.println(\"Kedi kosuyor!\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan h = new Kedi();\n        h.kos();\n    }\n}",
   "out": "Kedi kosuyor!",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 3,
   "id": "soy2",
   "q": "Soyutlama ile kapsülleme arasındaki farkı açıklayınız. İkisini aynı örnek üzerinde gösteriniz.",
   "keys": [
    {
     "k": "Soyutlama: karmaşıklığı / ayrıntıyı gizler, ne yaptığını gösterir",
     "any": [
      "ayrinti",
      "detay",
      "karmasik",
      "nasil",
      "ne yapt"
     ],
     "w": 3
    },
    {
     "k": "Kapsülleme: veriyi korur, erişimi kısıtlar",
     "any": [
      "veriyi koru",
      "erisim",
      "private",
      "koru"
     ],
     "w": 3
    },
    {
     "k": "Soyutlama abstract/interface ile",
     "any": [
      "abstract",
      "interface",
      "arayuz",
      "soyut sinif"
     ],
     "w": 1
    },
    {
     "k": "Kapsülleme getter/setter ile",
     "any": [
      "getter",
      "setter",
      "get",
      "set"
     ],
     "w": 1
    },
    {
     "k": "Ortak örnek (banka, karakter...)",
     "any": [
      "bakiye",
      "banka",
      "paracek",
      "karakter",
      "class"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Soyutlama** tasarım düzeyindedir: nesnenin **ne yaptığını** gösterir, **nasıl** yaptığını gizler. Abstract class ve interface ile yapılır.",
    "**Kapsülleme** uygulama düzeyindedir: nesnenin **verisini korur**, alanları `private` yapıp **getter/setter** ile kontrollü erişim verir.",
    "Banka örneğinde ikisi birlikte: kullanıcı sadece `paraCek()` çağırır, içeride ne olduğunu görmez (**soyutlama**); `bakiye` alanı private olduğu için kimse `m.bakiye = -500` yazamaz (**kapsülleme**)."
   ],
   "kod": "class Musteri {\n    private int bakiye = 100;                 // kapsülleme: veri korunuyor\n    public void paraCek(int miktar) {         // soyutlama: kullanıcı sadece bunu bilir\n        if (miktar <= bakiye) bakiye -= miktar;\n        else System.out.println(\"Yetersiz Bakiye!\");\n    }\n    public int getBakiye() { return bakiye; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Musteri m = new Musteri();\n        m.paraCek(40);\n        System.out.println(m.getBakiye());\n    }\n}",
   "out": "60",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 3,
   "id": "soy3",
   "q": "Hocanın derste yazdırdığı oyun projesinde (Karakter, Vampir, Oyun) soyutlama nasıl kullanılmıştır? Örnekle açıklayınız.",
   "keys": [
    {
     "k": "Main sadece Oyun'u başlatır, ayrıntılar gizli",
     "any": [
      "main",
      "baslat",
      "gizli",
      "bilmez",
      "gormez"
     ],
     "w": 3
    },
    {
     "k": "saldir() çağrılır, hesap içerde",
     "any": [
      "saldir",
      "savun",
      "hesap",
      "hasar"
     ],
     "w": 2
    },
    {
     "k": "Soyutlama tanımı: ne / nasıl",
     "any": [
      "ne yapt",
      "nasil",
      "ayrinti",
      "detay",
      "karmasik"
     ],
     "w": 3
    },
    {
     "k": "Örnek kod",
     "any": [
      "class",
      "new oyun",
      "oyun",
      "public"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Soyutlama, ne yapıldığını gösterip **nasıl** yapıldığını gizlemektir. Oyunda `Main` sadece `new Oyun().baslat();` yazar; düşmanların rastgele seçilmesi, savaş döngüsü, seviye atlama `Oyun` sınıfının içinde gizlidir.",
    "Aynı şekilde `mc.saldir(dusman)` çağrısı yapan kod, saldırı puanının rastgele hesaplanmasını, kritik vuruşu ve düşmanın `savun()` ile savunmasını bilmez; bunlar `Karakter` sınıfının içinde kalır."
   ],
   "kod": "class Karakter {\n    private int can = 100;\n    private int savun() { return 20; }               // ayrıntı gizli\n    public void saldir(Karakter dusman) {            // kullanıcı sadece bunu bilir\n        int hasar = 50 - dusman.savun();\n        dusman.can -= hasar;\n        System.out.println(hasar + \" hasar verildi\");\n    }\n    public int getCan() { return can; }\n}\nclass Oyun {\n    public void baslat() {\n        Karakter mc = new Karakter(), dusman = new Karakter();\n        mc.saldir(dusman);\n        System.out.println(\"Dusman can: \" + dusman.getCan());\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Oyun().baslat();\n    }\n}",
   "out": "30 hasar verildi\nDusman can: 70",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 4,
   "id": "pol1",
   "q": "Çok biçimlilik (polymorphism) nedir? `Hayvan h = new Kedi();` ifadesini ve `ArrayList<Hayvan>` kullanımını açıklayarak örnek veriniz.",
   "keys": [
    {
     "k": "Aynı referans/çağrının farklı nesnelerde farklı davranması",
     "any": [
      "farkli davran",
      "farkli bicim",
      "cok bicim",
      "farkli sekil",
      "farkli calis"
     ],
     "w": 3
    },
    {
     "k": "Üst sınıf referansı alt sınıf nesnesini tutar",
     "any": [
      "ust sinif",
      "ust tip",
      "referans",
      "alt sinif nesne"
     ],
     "w": 2
    },
    {
     "k": "Override ile birlikte çalışır",
     "any": [
      "override",
      "ezme",
      "ezer"
     ],
     "w": 2
    },
    {
     "k": "ArrayList ile farklı alt sınıflar tek listede",
     "any": [
      "arraylist",
      "liste",
      "list"
     ],
     "w": 1
    },
    {
     "k": "Örnek kod",
     "any": [
      "new kedi",
      "hayvan h",
      "for",
      "class"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Çok biçimlilik**, aynı tipteki bir referansın ya da aynı metot çağrısının **farklı nesnelerde farklı davranmasıdır**.",
    "`Hayvan h = new Kedi();` ifadesinde referans **üst sınıf** (Hayvan) tipinde, nesne **alt sınıf** (Kedi) tipindedir. `h.kos()` çağrılınca Kedi'nin **override** ettiği metot çalışır. Tersi (`Kedi k = new Hayvan();`) olmaz.",
    "`ArrayList<Hayvan>` içine Kedi, Köpek gibi farklı alt sınıflar konabilir; döngüde hepsine aynı `sesCikar()` çağrılır, her biri kendi sesini çıkarır. Hocanın oyununda `ArrayList<Karakter>` içine Vampir, Elf, Ejderha konup `bilgiGoster()` çağrılıyordu."
   ],
   "kod": "import java.util.ArrayList;\n\nabstract class Hayvan {\n    public abstract void sesCikar();\n}\nclass Kedi extends Hayvan {\n    @Override public void sesCikar() { System.out.println(\"Miyav\"); }\n}\nclass Kopek extends Hayvan {\n    @Override public void sesCikar() { System.out.println(\"Hav\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan h = new Kedi();\n        h.sesCikar();\n        ArrayList<Hayvan> liste = new ArrayList<>();\n        liste.add(new Kopek());\n        liste.add(new Kedi());\n        for (Hayvan x : liste) x.sesCikar();\n    }\n}",
   "out": "Miyav\nHav\nMiyav",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 4,
   "id": "pol2",
   "q": "`Insan insan2 = new Musteri(\"Veli\");` satırından sonra `insan2.bakiyeGoster();` neden çağrılamaz? Çok biçimlilikte referans tipi ile nesne tipinin rolünü açıklayınız.",
   "keys": [
    {
     "k": "Çağrılabilecek metotlar referans tipine göre belirlenir",
     "any": [
      "referans tip",
      "referansin tip",
      "degiskenin tip",
      "insan tipinde",
      "insan sinifinda yok"
     ],
     "w": 3
    },
    {
     "k": "Çalışacak sürüm nesnenin gerçek tipine göre",
     "any": [
      "nesnenin tip",
      "gercek tip",
      "calisma zaman",
      "musteri nesne"
     ],
     "w": 3
    },
    {
     "k": "bakiyeGoster Insan sınıfında yok",
     "any": [
      "bakiyegoster",
      "insanda yok",
      "insan sinifinda",
      "tanimli degil"
     ],
     "w": 2
    },
    {
     "k": "Çözüm: Musteri tipinde referans (ya da cast)",
     "any": [
      "musteri m",
      "cast",
      "donustur",
      "musteri tipinde"
     ],
     "w": 1
    },
    {
     "k": "Örnek",
     "any": [
      "class",
      "new musteri",
      "bilgigoster"
     ],
     "w": 1
    }
   ],
   "cevap": [
    "Çok biçimlilikte **hangi metotların çağrılabileceğine referansın tipi** karar verir (derleme zamanı). `insan2`'nin tipi `Insan`'dır ve `Insan` sınıfında `bakiyeGoster()` **tanımlı değildir**; bu yüzden derleyici hata verir (hocanın notu: \"çağıramazsınız!\").",
    "**Hangi sürümün çalışacağına ise nesnenin gerçek tipi** karar verir (çalışma zamanı). `insan2.bilgiGoster()` çağrılabilir ve Musteri'nin override ettiği sürüm çalışır.",
    "Çözüm: `Musteri m = new Musteri(\"Ayse\"); m.bakiyeGoster();` ya da `((Musteri) insan2).bakiyeGoster();` (tip dönüşümü)."
   ],
   "kod": "class Insan {\n    public void bilgiGoster() { System.out.println(\"Insan\"); }\n}\nclass Musteri extends Insan {\n    @Override public void bilgiGoster() { System.out.println(\"Musteri\"); }\n    public void bakiyeGoster() { System.out.println(\"500 TL\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Insan insan2 = new Musteri();\n        insan2.bilgiGoster();             // Musteri sürümü çalışır\n        // insan2.bakiyeGoster();         derleme hatası\n        Musteri m = new Musteri();\n        m.bakiyeGoster();\n    }\n}",
   "out": "Musteri\n500 TL",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 4,
   "id": "pol3",
   "q": "Çok biçimliliğin iki türünü (derleme zamanı ve çalışma zamanı) birer örnekle açıklayınız.",
   "keys": [
    {
     "k": "Derleme zamanı = overloading (aşırı yükleme)",
     "any": [
      "overload",
      "asiri yukle",
      "farkli parametre"
     ],
     "w": 3
    },
    {
     "k": "Çalışma zamanı = overriding (ezme)",
     "any": [
      "override",
      "ezme",
      "ezer"
     ],
     "w": 3
    },
    {
     "k": "statik / dinamik bağlama",
     "any": [
      "statik",
      "dinamik",
      "derleme",
      "calisma zaman",
      "compile",
      "runtime"
     ],
     "w": 2
    },
    {
     "k": "Örnekler",
     "any": [
      "hayvan(",
      "kos",
      "class",
      "new"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Derleme zamanı (statik) çok biçimlilik:** **aşırı yükleme (overloading)**. Aynı adlı metotlardan hangisinin çağrılacağı derleyici tarafından **parametrelere** bakılarak seçilir. Örnek: `topla(int, int)` ve `topla(double, double)` ya da `Hayvan()` / `Hayvan(int konum)`.",
    "**Çalışma zamanı (dinamik) çok biçimlilik:** **ezme (overriding)** + üst sınıf referansı. `Hayvan h = new Tavsan(); h.kos();` satırında hangi `kos()`'un çalışacağı program çalışırken **nesnenin tipine** bakılarak belirlenir."
   ],
   "kod": "class Hesap {\n    int topla(int a, int b) { return a + b; }              // overloading\n    double topla(double a, double b) { return a + b; }\n}\nclass Hayvan { void kos() { System.out.println(\"Hayvan kosuyor\"); } }\nclass Tavsan extends Hayvan {\n    @Override void kos() { System.out.println(\"Tavsan zipliyor\"); }   // overriding\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hesap h = new Hesap();\n        System.out.println(h.topla(2, 3) + \" \" + h.topla(2.5, 1.5));\n        Hayvan x = new Tavsan();\n        x.kos();\n    }\n}",
   "out": "5 4.0\nTavsan zipliyor",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 5,
   "id": "abs1",
   "q": "Soyut sınıf (abstract class) nedir? Özelliklerini maddeler hâlinde yazıp bir örnek veriniz.",
   "keys": [
    {
     "k": "Nesne üretilemez",
     "any": [
      "nesne uretil",
      "new ile olusturul",
      "nesnesi olusturul",
      "orneklen",
      "nesne yok"
     ],
     "w": 2
    },
    {
     "k": "Referans olabilir",
     "any": [
      "referans"
     ],
     "w": 1
    },
    {
     "k": "extends ile kullanılır, tek üst sınıf",
     "any": [
      "extends",
      "bir tane",
      "tek ",
      "en fazla bir"
     ],
     "w": 1.5
    },
    {
     "k": "Soyut (gövdesiz) metot içerebilir, alt sınıf yazmak zorunda",
     "any": [
      "soyut metot",
      "abstract void",
      "govdesiz",
      "zorunda",
      "zorunlu"
     ],
     "w": 2
    },
    {
     "k": "Normal metot / private alan (kapsülleme) olabilir",
     "any": [
      "normal metot",
      "private",
      "kapsulleme",
      "govdeli"
     ],
     "w": 1
    },
    {
     "k": "Constructor (yapıcı) vardır",
     "any": [
      "constructor",
      "yapici"
     ],
     "w": 1
    },
    {
     "k": "Örnek kod",
     "any": [
      "abstract class",
      "class",
      "extends"
     ],
     "w": 1.5
    }
   ],
   "cevap": [
    "**Soyut sınıf**, kendisinden **nesne üretilmeyen**, başka sınıflara üst sınıf (şablon) olmak için yazılan sınıftır: `public abstract class Hayvan`.",
    "• Nesne üretilmez (`new Hayvan()` hata) ama **referans olabilir** (`Hayvan h = new Kedi()`). • `extends` ile kullanılır; bir sınıfın **en fazla bir** üst sınıfı olur. • **Soyut metot** (gövdesiz, `public abstract void kos();`) içerebilir; alt sınıf bunu yazmak **zorundadır**. • Normal (gövdeli) metotlar da olabilir. • **Kapsülleme** kullanılabilir (private alanlar). • **Constructor vardır**, alt sınıf `super(...)` ile çağırır."
   ],
   "kod": "abstract class Hayvan {\n    private String isim;\n    public Hayvan(String isim) { this.isim = isim; }\n    public void bilgiGoster() { System.out.println(\"Isim : \" + isim); }\n    public abstract void kos();\n}\nclass Kedi extends Hayvan {\n    public Kedi(String isim) { super(isim); }\n    @Override public void kos() { System.out.println(\"Kedi kosuyor!\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan h = new Kedi(\"Tekir\");\n        h.bilgiGoster();\n        h.kos();\n    }\n}",
   "out": "Isim : Tekir\nKedi kosuyor!",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 5,
   "id": "abs2",
   "q": "Bir sınıfı neden `abstract` yaparız? Soyut metot nedir, alt sınıf soyut metodu yazmazsa ne olur? Örnekle açıklayınız.",
   "keys": [
    {
     "k": "Sadece şablon/üst sınıf olsun, kendisinden nesne üretilmesin diye",
     "any": [
      "nesne uretil",
      "sablon",
      "ust sinif",
      "genel",
      "anlamsiz"
     ],
     "w": 2
    },
    {
     "k": "Ortak kodu/alanı tek yerde toplamak",
     "any": [
      "ortak",
      "tekrar"
     ],
     "w": 1
    },
    {
     "k": "Soyut metot: gövdesiz, sadece imza",
     "any": [
      "govdesiz",
      "govdesi yok",
      "imza",
      "noktali virgul",
      "suslu parantez"
     ],
     "w": 2
    },
    {
     "k": "Alt sınıf yazmazsa derleme hatası (ya da o da abstract olmalı)",
     "any": [
      "derleme hata",
      "hata ver",
      "abstract olmali",
      "abstract olmak zorunda",
      "zorunda"
     ],
     "w": 3
    },
    {
     "k": "Örnek",
     "any": [
      "abstract",
      "class",
      "kos",
      "extends"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "\"Hayvan\" genel bir kavramdır; tek başına bir hayvan nesnesi anlamsızdır, her zaman bir Kedi ya da Tavşan vardır. Bu yüzden `Hayvan` **abstract** yapılır: kendisinden nesne üretilmez, alt sınıflara **ortak alan ve kodu** (isim, `bilgiGoster()`) sağlayan bir şablon olur.",
    "**Soyut metot**, gövdesi olmayan, sadece imzası yazılan metottur: `public abstract void kos();` (süslü parantez yok, noktalı virgülle biter). \"Her hayvan koşar ama nasıl koşacağı türüne göre değişir\" demektir.",
    "Alt sınıf soyut metodu **yazmazsa derleme hatası** alınır; ya metodu yazmalı ya da kendisi de `abstract` olmalıdır."
   ],
   "kod": "abstract class Hayvan {\n    public abstract void kos();\n    public void uyu() { System.out.println(\"Zzz\"); }\n}\nclass Tavsan extends Hayvan {\n    @Override public void kos() { System.out.println(\"Tavsan zipliyor\"); }\n}\n// class Kaplumbaga extends Hayvan { }   → hata: kos() yazılmadı\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan h = new Tavsan();\n        h.kos();\n        h.uyu();\n    }\n}",
   "out": "Tavsan zipliyor\nZzz",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 5,
   "id": "abs3",
   "q": "Hocanın oyun projesindeki `Karakter` sınıfı soyut sınıf olarak tasarlansaydı neler değişirdi? Soyut sınıfın özelliklerini bu örnek üzerinden anlatınız.",
   "keys": [
    {
     "k": "new Karakter() yazılamaz, sadece alt sınıflar",
     "any": [
      "nesne uretil",
      "new karakter",
      "olusturul"
     ],
     "w": 2
    },
    {
     "k": "Karakter referansı / ArrayList<Karakter> yine kullanılır",
     "any": [
      "referans",
      "arraylist",
      "liste"
     ],
     "w": 2
    },
    {
     "k": "Ortak alanlar ve saldir() gibi metotlar kalır",
     "any": [
      "ortak",
      "saldir",
      "can",
      "normal metot"
     ],
     "w": 2
    },
    {
     "k": "bilgiGoster gibi bir metot abstract olup her karakter kendi yazar",
     "any": [
      "abstract",
      "soyut metot",
      "zorunda"
     ],
     "w": 2
    },
    {
     "k": "Yapıcı kalır, super(...) ile çağrılır",
     "any": [
      "super",
      "constructor",
      "yapici"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "`public abstract class Karakter` yazılsaydı **`new Karakter(...)` yazılamazdı**; oyunda zaten hep Vampir, Elf gibi alt sınıflar kullanılıyor, bu yüzden mantıklı bir tasarım olurdu.",
    "`Karakter mc = new AnaKarakter();` ve `ArrayList<Karakter>` **referans** olarak aynen kullanılmaya devam ederdi.",
    "Ortak alanlar (private can, saldiriGucu) ve `saldir()` gibi **normal metotlar** kalırdı. Her karakterin ASCII resmi farklı olduğu için örneğin `public abstract void resimCiz();` soyut metodu eklenip her alt sınıf **yazmak zorunda** kalırdı.",
    "Yapıcı kalır: `Vampir()` yine `super(100, 60, 20, 20)` ile Karakter'in yapıcısını çağırır."
   ],
   "kod": "abstract class Karakter {\n    private int can;\n    public Karakter(int can) { this.can = can; }\n    public abstract void resimCiz();\n    public void bilgiGoster() {\n        resimCiz();\n        System.out.println(\"Can : \" + can);\n    }\n}\nclass Vampir extends Karakter {\n    public Vampir() { super(100); }\n    @Override public void resimCiz() { System.out.println(\"( o  o )\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Karakter mc = new Vampir();\n        mc.bilgiGoster();\n    }\n}",
   "out": "( o  o )\nCan : 100",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 6,
   "id": "ara1",
   "q": "Arayüz (interface) nedir? Özelliklerini maddeler hâlinde yazıp `Kedi extends Hayvan implements ...` biçiminde bir örnek veriniz.",
   "keys": [
    {
     "k": "Sınıfın ne yapabileceğini belirten sözleşme / yetenek",
     "any": [
      "sozlesme",
      "yetenek",
      "ne yapabilece",
      "davranis"
     ],
     "w": 1.5
    },
    {
     "k": "implements ile kullanılır",
     "any": [
      "implements"
     ],
     "w": 1.5
    },
    {
     "k": "Bir sınıf birden çok arayüz uygulayabilir",
     "any": [
      "birden fazla",
      "birden cok",
      "sinirsiz",
      "coklu"
     ],
     "w": 1.5
    },
    {
     "k": "Nesne üretilmez, constructor yok",
     "any": [
      "nesne",
      "constructor",
      "yapici"
     ],
     "w": 1
    },
    {
     "k": "Metotlar soyut (default/private hariç)",
     "any": [
      "soyut",
      "govdesiz",
      "abstract",
      "default"
     ],
     "w": 1.5
    },
    {
     "k": "Alanlar sabit (final), her şey public",
     "any": [
      "sabit",
      "final",
      "public"
     ],
     "w": 1
    },
    {
     "k": "Örnek: extends + implements",
     "any": [
      "extends",
      "interface",
      "class kedi"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Arayüz**, bir sınıfın **ne yapabileceğini** belirten bir sözleşmedir (yetenek listesi): `public interface YemekYiyebilir`. Sınıflar arayüzü `implements` ile uygular ve içindeki metotları yazmak zorundadır.",
    "• Nesne üretilmez, ama **referans olabilir**. • `implements` ile kullanılır; bir sınıf **sınırsız sayıda** arayüz uygulayabilir. • Tüm metotları **soyuttur**; Java 8'den sonra `default`, Java 9'dan sonra `private` gövdeli metot yazılabilir. • Her şey **public**. • Özellikler **sabittir** (`public static final`). • **Constructor yoktur**.",
    "Örnek: `class Kedi extends Hayvan implements Kosabilir, SesCikarabilir, Surunebilir`: tek üst sınıf, üç arayüz."
   ],
   "kod": "interface Kosabilir { void kos(); }\ninterface SesCikarabilir { void sesCikar(); }\nabstract class Hayvan {\n    public void uyu() { System.out.println(\"Zzz\"); }\n}\nclass Kedi extends Hayvan implements Kosabilir, SesCikarabilir {\n    @Override public void kos() { System.out.println(\"Kedi kosuyor\"); }\n    @Override public void sesCikar() { System.out.println(\"Miyav\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kedi k = new Kedi();\n        k.kos();\n        k.sesCikar();\n        k.uyu();\n        SesCikarabilir s = k;                 // arayüz tipinde referans\n        s.sesCikar();\n    }\n}",
   "out": "Kedi kosuyor\nMiyav\nZzz\nMiyav",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 6,
   "id": "ara2",
   "q": "Java'da bir sınıf neden birden fazla sınıftan kalıtım alamaz, birden fazla yeteneği nasıl kazanır? Arayüzlerle açıklayıp örnek veriniz.",
   "keys": [
    {
     "k": "Java tek kalıtımı destekler (extends bir sınıf)",
     "any": [
      "tek kalitim",
      "bir sinif",
      "tek bir",
      "en fazla bir",
      "tek ust"
     ],
     "w": 3
    },
    {
     "k": "Çoklu yetenek arayüzlerle (implements A, B)",
     "any": [
      "implements",
      "arayuz",
      "interface"
     ],
     "w": 3
    },
    {
     "k": "Virgülle birden çok arayüz",
     "any": [
      "virgul",
      "birden fazla",
      "birden cok",
      "sinirsiz"
     ],
     "w": 2
    },
    {
     "k": "Örnek",
     "any": [
      "class",
      "kedi",
      "robot",
      "kosabilir",
      "yemekyiyebilir"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Java'da `extends` ile **sadece bir** sınıftan kalıtım alınır (tek kalıtım). İki üst sınıfta aynı adlı metot olsaydı hangisinin kullanılacağı belirsiz olurdu.",
    "Birden fazla yetenek **arayüzlerle** kazanılır: `implements` sonrasına **virgülle** istenen sayıda arayüz yazılır. `Kedi extends Hayvan implements YemekYiyebilir, Uyuyabilir`. Farklı türden sınıflar da aynı arayüzü uygulayabilir: hem `Kedi` hem `Robot` `Kosabilir` olabilir."
   ],
   "kod": "interface Kosabilir { void kos(); }\ninterface Uyuyabilir { void uyu(); }\nclass Kedi implements Kosabilir, Uyuyabilir {\n    public void kos() { System.out.println(\"Kedi kosuyor\"); }\n    public void uyu() { System.out.println(\"Kedi uyuyor\"); }\n}\nclass Robot implements Kosabilir {\n    public void kos() { System.out.println(\"Robot kosuyor\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kosabilir[] liste = { new Kedi(), new Robot() };\n        for (Kosabilir k : liste) k.kos();\n    }\n}",
   "out": "Kedi kosuyor\nRobot kosuyor",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 6,
   "id": "ara3",
   "q": "Arayüzde tanımlanan bir değişkenin ve `default` metodun özelliklerini açıklayınız. `YemekYiyebilir` arayüzü üzerinden örnek veriniz.",
   "keys": [
    {
     "k": "Değişkenler sabittir: public static final, değiştirilemez",
     "any": [
      "sabit",
      "final",
      "degistirilemez",
      "static"
     ],
     "w": 3
    },
    {
     "k": "Arayüz metotları varsayılan olarak public abstract",
     "any": [
      "public abstract",
      "soyut",
      "govdesiz"
     ],
     "w": 2
    },
    {
     "k": "default metot gövdelidir, sınıf yazmak zorunda değildir",
     "any": [
      "default",
      "govdeli",
      "zorunda degil"
     ],
     "w": 2
    },
    {
     "k": "private metot sadece default metotlar içinde kullanılır",
     "any": [
      "private"
     ],
     "w": 1
    },
    {
     "k": "Örnek",
     "any": [
      "yemekyiyebilir",
      "interface",
      "yas",
      "renk"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Arayüzdeki değişkenler otomatik olarak `public static final`'dır, yani **sabittir**: `int YAS = 5;` yazılınca sonradan değiştirilemez (`YemekYiyebilir.YAS = 10;` hata). Sınıf adıyla erişilir.",
    "Metotlar yazılmasa da `public abstract`'tır. **`default` metot** ise gövdelidir; uygulayan sınıf isterse ezer, istemezse hazır sürümü kullanır. **`private` metot** sadece arayüzün içindeki default metotlarda yardımcı olarak kullanılır."
   ],
   "kod": "interface YemekYiyebilir {\n    int YAS = 5;                  // public static final\n    String RENK = \"Beyaz\";\n    void cigneme();               // public abstract\n    private void yardimci() { System.out.println(\"Private metot kullanildi\"); }\n    default void istisna() {\n        System.out.println(\"Bu bir default metot\");\n        yardimci();\n    }\n}\nclass Kedi implements YemekYiyebilir {\n    public void cigneme() { System.out.println(\"Kedi cigniyor\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        YemekYiyebilir y = new Kedi();\n        y.cigneme();\n        y.istisna();\n        System.out.println(YemekYiyebilir.YAS + \" \" + YemekYiyebilir.RENK);\n    }\n}",
   "out": "Kedi cigniyor\nBu bir default metot\nPrivate metot kullanildi\n5 Beyaz",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 7,
   "id": "kar1",
   "q": "Soyut sınıf ile arayüz arasındaki farkları en az beş madde hâlinde yazınız. Hangi durumda hangisini seçersiniz?",
   "keys": [
    {
     "k": "extends – implements",
     "any": [
      "extends",
      "implements"
     ],
     "w": 2
    },
    {
     "k": "Tek üst sınıf – sınırsız arayüz",
     "any": [
      "bir tane",
      "tek",
      "birden fazla",
      "sinirsiz",
      "birden cok"
     ],
     "w": 2
    },
    {
     "k": "Constructor var – yok",
     "any": [
      "constructor",
      "yapici"
     ],
     "w": 1.5
    },
    {
     "k": "Normal metot/alan serbest – alanlar sabit, metotlar soyut",
     "any": [
      "sabit",
      "final",
      "normal metot",
      "soyut"
     ],
     "w": 1.5
    },
    {
     "k": "Erişim: arayüzde her şey public; soyut sınıfta private/protected olabilir",
     "any": [
      "public",
      "private",
      "protected",
      "kapsulleme"
     ],
     "w": 1
    },
    {
     "k": "Seçim: ortak kod/alan → soyut sınıf, ortak yetenek → arayüz",
     "any": [
      "ortak",
      "yetenek",
      "is a",
      "can do"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "• Soyut sınıf `extends`, arayüz `implements` ile kullanılır. • Bir sınıfın **en fazla bir** üst sınıfı olur ama **sınırsız** arayüz uygulayabilir. • Soyut sınıfta **constructor vardır**, arayüzde **yoktur**. • Soyut sınıf soyut ve normal metot ile her türlü alanı içerebilir; arayüzde metotlar soyuttur (default/private hariç), alanlar **sabittir** (final). • Arayüzde **her şey public**tir; soyut sınıfta private/protected kullanılır (kapsülleme). • Ortak nokta: ikisinden de **nesne üretilmez**, ikisi de **referans** olabilir.",
    "**Seçim:** alt sınıflar **ortak alan ve kod** paylaşıyorsa (\"is-a\": Kedi bir Hayvandır) soyut sınıf; farklı türden sınıflara **ortak bir yetenek** kazandırılacaksa (\"can-do\": Kedi de Robot da koşabilir) arayüz."
   ],
   "kod": "interface Kosabilir { void kos(); }\nabstract class Hayvan {\n    private String isim;\n    public Hayvan(String isim) { this.isim = isim; }\n    public String getIsim() { return isim; }\n}\nclass Kedi extends Hayvan implements Kosabilir {\n    public Kedi(String isim) { super(isim); }\n    public void kos() { System.out.println(getIsim() + \" kosuyor\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kosabilir k = new Kedi(\"Tekir\");\n        k.kos();\n    }\n}",
   "out": "Tekir kosuyor",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 7,
   "id": "uml1",
   "q": "UML sınıf diyagramı nedir? Bir sınıf kutusunun bölümlerini ve sınıflar arası ilişki türlerini (kalıtım, gerçekleşme, bağlantı, aggregation, composition) örnekle açıklayınız.",
   "keys": [
    {
     "k": "UML: tasarımı görselleştiren modelleme dili",
     "any": [
      "modelleme",
      "gorsellestir",
      "tasarim",
      "diyagram"
     ],
     "w": 1.5
    },
    {
     "k": "Kutu: ad / özellikler / metotlar; + − #",
     "any": [
      "ozellik",
      "metot",
      "erisim",
      "arti",
      "eksi"
     ],
     "w": 1.5
    },
    {
     "k": "Kalıtım: düz çizgi + boş üçgen",
     "any": [
      "ucgen",
      "duz cizgi",
      "kalitim",
      "generalization"
     ],
     "w": 2
    },
    {
     "k": "Gerçekleşme: kesikli çizgi (implements)",
     "any": [
      "kesikli",
      "realization",
      "gerceklesme",
      "implements"
     ],
     "w": 1.5
    },
    {
     "k": "Bağlantı (has-a) ve çokluk",
     "any": [
      "has a",
      "association",
      "baglanti",
      "sahip",
      "0..*",
      "1..*",
      "cokluk"
     ],
     "w": 1.5
    },
    {
     "k": "Aggregation (boş elmas) / composition (dolu elmas)",
     "any": [
      "aggregation",
      "composition",
      "elmas",
      "tekerlek",
      "kalp"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**UML**, yazılım tasarımını görselleştiren genel amaçlı bir **modelleme dilidir** (programlama dili değildir). **Sınıf diyagramı** sınıfları ve aralarındaki ilişkileri gösterir.",
    "**Sınıf kutusu** üç bölümdür: en üstte **ad** (soyutsa italik ya da «abstract», arayüzse «interface»), ortada **özellikler** (`- isim : String`), altta **metotlar** (`+ kos() : void`). `+` public, `-` private, `#` protected.",
    "**İlişkiler:** • **Kalıtım (generalization):** alt sınıftan üst sınıfa **düz çizgi + içi boş üçgen**, \"is-a\" (Tavsan → Hayvan). • **Gerçekleşme (realization):** sınıftan arayüze **kesikli çizgi + boş üçgen** (Kedi ⇢ YemekYiyebilir). • **Bağlantı (association):** \"has-a\", düz ok, uçlarda çokluk (1, 0..*, 1..*): Karakter → Random. • **Aggregation:** zayıf parça, **boş elmas**: araba–tekerlek (araba yok olsa tekerlek kalır). • **Composition:** güçlü parça, **dolu elmas**: insan–kalp (insan yok olunca kalp de yok olur)."
   ],
   "kod": "import java.util.Random;\n\nclass Karakter {                      // Karakter ──> Random  (association, has-a)\n    private Random r = new Random();\n    public int zar() { return r.nextInt(1, 7); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        int z = new Karakter().zar();\n        System.out.println(z >= 1 && z <= 6);\n    }\n}",
   "out": "true",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 7,
   "id": "kedi1",
   "q": "`class Kedi extends Hayvan implements Kosabilir, SesCikarabilir, Surunebilir` tanımını açıklayınız. Bu satırda hangi nesne tabanlı kavramlar kullanılmıştır? Java kodu ve UML ilişkileriyle gösteriniz.",
   "keys": [
    {
     "k": "extends: Hayvan'dan kalıtım (tek üst sınıf)",
     "any": [
      "extends",
      "kalitim",
      "miras",
      "ust sinif"
     ],
     "w": 2
    },
    {
     "k": "implements: üç arayüz, birden çok olabilir",
     "any": [
      "implements",
      "arayuz",
      "interface",
      "birden"
     ],
     "w": 2
    },
    {
     "k": "Kedi arayüz metotlarını yazmak zorunda (override)",
     "any": [
      "zorunda",
      "override",
      "yazmak",
      "metotlarini"
     ],
     "w": 2
    },
    {
     "k": "Çok biçimlilik: Hayvan / Kosabilir referansı Kedi tutar",
     "any": [
      "cok bicim",
      "polymorph",
      "referans",
      "hayvan h"
     ],
     "w": 2
    },
    {
     "k": "UML: düz çizgi + boş üçgen ve kesikli çizgi",
     "any": [
      "kesikli",
      "ucgen",
      "uml"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "`Kedi extends Hayvan`: Kedi, Hayvan sınıfından **kalıtım** alır (tek üst sınıf; Hayvan soyut sınıf da olabilir). `implements Kosabilir, SesCikarabilir, Surunebilir`: Kedi bu **üç arayüzü** uygular; bir sınıf birden çok arayüz uygulayabildiği için virgülle yazılır. Önce `extends`, sonra `implements` gelir.",
    "Kedi, arayüzlerdeki soyut metotları (`kos()`, `sesCikar()`, `surun()`) **yazmak zorundadır** (`@Override`). **Çok biçimlilik:** `Hayvan h = new Kedi();` ve `SesCikarabilir s = new Kedi();` geçerlidir.",
    "**UML:** Kedi'den Hayvan'a **düz çizgi + boş üçgen** (kalıtım), Kedi'den her arayüze **kesikli çizgi + boş üçgen** (gerçekleşme). Arayüz kutularının üstünde «interface» yazar."
   ],
   "kod": "interface Kosabilir { void kos(); }\ninterface SesCikarabilir { void sesCikar(); }\ninterface Surunebilir { void surun(); }\nabstract class Hayvan {\n    public abstract void ye();\n}\nclass Kedi extends Hayvan implements Kosabilir, SesCikarabilir, Surunebilir {\n    public void ye() { System.out.println(\"Kedi mama yiyor\"); }\n    public void kos() { System.out.println(\"Kedi kosuyor\"); }\n    public void sesCikar() { System.out.println(\"Miyav\"); }\n    public void surun() { System.out.println(\"Kedi sürünüyor\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan h = new Kedi();\n        h.ye();\n        SesCikarabilir s = new Kedi();\n        s.sesCikar();\n    }\n}",
   "out": "Kedi mama yiyor\nMiyav",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 7,
   "id": "kargo1",
   "q": "Standart ve hızlı kargoları olan bir şirket için sistem tasarlıyorsunuz. Neyi soyut sınıf, neyi arayüz yaparsınız? Nedenleriyle açıklayınız.",
   "keys": [
    {
     "k": "Soyut sınıf: Gonderi (ortak alanlar ve kod)",
     "any": [
      "gonderi",
      "soyut sinif",
      "abstract"
     ],
     "w": 2.5
    },
    {
     "k": "Ortak bilgiler: takip no, ağırlık, ücret",
     "any": [
      "takip",
      "agirlik",
      "ortak"
     ],
     "w": 1.5
    },
    {
     "k": "Arayüz: sigortalanabilir / teslim edilebilir (yetenek)",
     "any": [
      "arayuz",
      "interface",
      "sigortalanabilir",
      "teslim edilebilir"
     ],
     "w": 2.5
    },
    {
     "k": "Standart ve hızlı kargo extends ile türer",
     "any": [
      "extends",
      "kalitim",
      "miras",
      "turer"
     ],
     "w": 2
    },
    {
     "k": "Ücret hesaplama türe göre değişir (override)",
     "any": [
      "ucret hesap",
      "ucrethesapla",
      "override",
      "farkli hesap",
      "kendi hesab"
     ],
     "w": 1.5
    }
   ],
   "cevap": [
    "**Soyut sınıf: `Gonderi`.** Bütün kargoların takip numarası, ağırlığı ve ücreti ortaktır; bu alanlar bir kez burada yazılır. \"Gönderi\" tek başına üretilmez, kargo ya standart ya hızlıdır; bu yüzden soyuttur.",
    "**Arayüzler: `Sigortalanabilir`, `TeslimEdilebilir`.** Bunlar ortak veri değil **yetenek** bildirir. İleride kargo olmayan bir sınıf da sigortalanabilir.",
    "`StandartKargo` ve `HizliKargo`, `extends Gonderi` ile türer. `ucretHesapla()` soyut metottur, her tür kendi hesabını **override** ederek yazar."
   ],
   "kod": "interface TeslimEdilebilir { void teslimEt(); }\nabstract class Gonderi implements TeslimEdilebilir {\n    protected double agirlik;\n    public Gonderi(double agirlik) { this.agirlik = agirlik; }\n    public abstract double ucretHesapla();\n}\nclass StandartKargo extends Gonderi {\n    public StandartKargo(double agirlik) { super(agirlik); }\n    @Override public double ucretHesapla() { return agirlik * 25; }\n    @Override public void teslimEt() { System.out.println(\"Standart kargo teslim edildi.\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Gonderi g = new StandartKargo(4);\n        System.out.println(g.ucretHesapla());\n        g.teslimEt();\n    }\n}",
   "out": "100.0\nStandart kargo teslim edildi.",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 0,
   "id": "ntp1",
   "q": "Nesne tabanlı programlamanın dört temel prensibini birer cümleyle açıklayınız ve her birine Java'dan kısa bir örnek veriniz.",
   "keys": [
    {
     "k": "Kalıtım: üst sınıfın özelliklerini miras alma (extends)",
     "any": [
      "kalitim",
      "miras",
      "extends",
      "inheritance"
     ],
     "w": 2
    },
    {
     "k": "Kapsülleme: veriyi private yapıp getter / setter ile erişim",
     "any": [
      "kapsulleme",
      "private",
      "getter",
      "encapsulation"
     ],
     "w": 2
    },
    {
     "k": "Soyutlama: ne yaptığını gösterip nasıl yaptığını gizleme",
     "any": [
      "soyutlama",
      "abstraction",
      "nasil yaptigi"
     ],
     "w": 2
    },
    {
     "k": "Çok biçimlilik: aynı çağrı, farklı davranış",
     "any": [
      "cok bicimlilik",
      "polimorfizm",
      "polymorphism",
      "farkli davran"
     ],
     "w": 2
    },
    {
     "k": "Her birine örnek (Hayvan–Kedi, bakiye...)",
     "any": [
      "hayvan",
      "kedi",
      "bakiye",
      "ornegin",
      "mesela",
      "ornek"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "• **Kalıtım:** alt sınıf, üst sınıfın alan ve metotlarını **miras alır**: `class Kedi extends Hayvan`. • **Kapsülleme:** veri `private` yapılır, erişim **getter / setter** ile verilir: `private int bakiye;`. • **Soyutlama:** **ne** yapıldığı gösterilir, **nasıl** yapıldığı gizlenir: `abstract class` ve `interface`. • **Çok biçimlilik:** aynı çağrı farklı nesnelerde **farklı davranır**: `Hayvan h = new Kedi(); h.ses();`"
   ],
   "kod": "abstract class Hayvan {                       // soyutlama\n    private String isim;                      // kapsülleme\n    public Hayvan(String isim) { this.isim = isim; }\n    public String getIsim() { return isim; }\n    public abstract String ses();\n}\nclass Kedi extends Hayvan {                   // kalıtım\n    public Kedi() { super(\"Tekir\"); }\n    public String ses() { return \"Miyav\"; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan h = new Kedi();                // çok biçimlilik\n        System.out.println(h.getIsim() + \" : \" + h.ses());\n    }\n}",
   "out": "Tekir : Miyav",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 7,
   "id": "uml2",
   "q": "Bir sınıfın UML kutusunu çiziniz ya da tarif ediniz: `private` bir `bakiye` alanı ve `public` bir `paraCek` metodu olsun. Kalıtım ve arayüz uygulama okları nasıl çizilir?",
   "keys": [
    {
     "k": "Kutu üç bölüm: ad, özellikler, metotlar",
     "any": [
      "uc bolum",
      "uce ayri",
      "ad ozellik",
      "sinif adi",
      "ustte",
      "ortada",
      "altta"
     ],
     "w": 2.5
    },
    {
     "k": "Eksi: private alan (- bakiye : int)",
     "any": [
      "eksi",
      "bakiye int",
      "private"
     ],
     "w": 2
    },
    {
     "k": "Artı: public metot (+ paraCek)",
     "any": [
      "arti",
      "paracek",
      "public"
     ],
     "w": 2
    },
    {
     "k": "Kalıtım: düz çizgi + içi boş üçgen",
     "any": [
      "duz cizgi",
      "bos ucgen",
      "ici bos"
     ],
     "w": 2
    },
    {
     "k": "Arayüz: kesikli çizgi + içi boş üçgen",
     "any": [
      "kesikli"
     ],
     "w": 1.5
    }
   ],
   "cevap": [
    "Sınıf kutusu **üç bölümdür**: üstte **sınıf adı** (`Hesap`), ortada **özellikler** (`- bakiye : int`), altta **metotlar** (`+ paraCek(miktar : int) : void`). `-` **private**, `+` **public**, `#` protected demektir; tip, iki noktadan sonra yazılır.",
    "**Kalıtım** alt sınıftan üst sınıfa **düz çizgi + içi boş üçgen** ile, **arayüz uygulama** sınıftan arayüze **kesikli çizgi + içi boş üçgen** ile çizilir."
   ],
   "kod": "class Hesap {                              // Hesap\n    private int bakiye = 100;             // - bakiye : int\n    public void paraCek(int miktar) {     // + paraCek(miktar : int) : void\n        if (miktar <= bakiye) bakiye -= miktar;\n        System.out.println(bakiye);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Hesap().paraCek(30);\n    }\n}",
   "out": "70",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 8,
   "id": "gen1",
   "q": "Generic (jenerik) sınıf nedir, neden kullanılır? Bir örnekle açıklayınız.",
   "keys": [
    {
     "k": "Tipi parametre olarak alan sınıf",
     "any": [
      "tip parametre",
      "tipi parametre",
      "tipi sonradan",
      "tur parametre",
      "parametre olarak",
      "farkli tip",
      "her tip"
     ],
     "w": 3
    },
    {
     "k": "Kod tekrarını azaltır",
     "any": [
      "tekrar",
      "tek sinif",
      "ayni kod"
     ],
     "w": 2
    },
    {
     "k": "Tip güvenliği: hata derlemede çıkar",
     "any": [
      "tip guven",
      "derleme",
      "yanlis tip",
      "guvenli"
     ],
     "w": 2
    },
    {
     "k": "Kullanım: Kutu<Integer>, Kutu<String>",
     "any": [
      "integer",
      "string",
      "arraylist"
     ],
     "w": 1.5
    },
    {
     "k": "Örnek sınıf (Kutu<T>, Kitap<T>)",
     "any": [
      "kutu",
      "kitap",
      "class"
     ],
     "w": 1.5
    }
   ],
   "cevap": [
    "**Generic sınıf**, kullanacağı tipi **parametre olarak** alan sınıftır. Tip yerine `<T>` yazılır, gerçek tip nesne oluşturulurken verilir: `Kutu<Integer>`, `Kutu<String>`.",
    "**Neden?** Generic olmasaydı sayı için `IntKutu`, kelime için `StringKutu` gibi aynı kodu tekrar yazardık. Ayrıca **tip güvenliği** sağlar: `Kutu<Integer>` içine kelime koymak derleme hatası verir. İlkel tip kullanılamaz (`int` yerine `Integer`)."
   ],
   "kod": "class Kitap<T> {\n    private T icerik;\n    public Kitap(T icerik) { this.icerik = icerik; }\n    public T getIcerik() { return icerik; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kitap<String> a = new Kitap<>(\"Roman\");\n        Kitap<Integer> b = new Kitap<>(2026);\n        System.out.println(a.getIcerik() + \" \" + b.getIcerik());\n    }\n}",
   "out": "Roman 2026",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 8,
   "id": "gen2",
   "q": "`class Kutu<T>` tanımındaki `T` nedir? `Kutu<Integer>` içine metin konursa ne olur, neden `Kutu<int>` yazılamaz? Açıklayınız.",
   "keys": [
    {
     "k": "T: tip parametresi, yerine gerçek tip gelir",
     "any": [
      "tip parametre",
      "tipi parametre",
      "gercek tip",
      "yerine",
      "type"
     ],
     "w": 3
    },
    {
     "k": "Metin konursa derleme hatası",
     "any": [
      "derleme",
      "derlenmez",
      "compile"
     ],
     "w": 2.5
    },
    {
     "k": "Buna tip güvenliği denir",
     "any": [
      "tip guven",
      "guvenli",
      "guvenlig"
     ],
     "w": 1.5
    },
    {
     "k": "int ilkel tiptir, generic'te yazılamaz",
     "any": [
      "ilkel",
      "primitive"
     ],
     "w": 2
    },
    {
     "k": "Yerine sarmalayıcı sınıf: Integer",
     "any": [
      "sarmalayici",
      "wrapper",
      "integer yaz",
      "integer kullan"
     ],
     "w": 1
    }
   ],
   "cevap": [
    "`T` bir **tip parametresidir**. Sınıf yazılırken tip belli değildir; nesne oluşturulurken `T` yerine **gerçek tip** gelir: `Kutu<Integer>`, `Kutu<String>`.",
    "`Kutu<Integer>` içine `\"Ali\"` koymak **derleme hatası** verir. Yanlış tip program çalışmadan yakalandığı için buna **tip güvenliği** denir.",
    "`int` **ilkel** tiptir, generic ise yalnız sınıf tipi kabul eder. Bu yüzden **sarmalayıcı** sınıf yazılır: `int` için `Integer`, `double` için `Double`."
   ],
   "kod": "class Kutu<T> {\n    private T eleman;\n    public void koy(T e) { eleman = e; }\n    public T al() { return eleman; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kutu<Integer> k = new Kutu<>();\n        k.koy(5);\n        // k.koy(\"Ali\");   // derleme hatası\n        System.out.println(k.al() + 1);\n    }\n}",
   "out": "6",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 9,
   "id": "exc1",
   "q": "Exception handling nedir? `try`, `catch` ve `finally` bloklarının görevlerini örnekle açıklayınız.",
   "keys": [
    {
     "k": "Çalışırken oluşan hatayı yakalama, program durmaz",
     "any": [
      "calisma",
      "calisirken",
      "yakala",
      "devam",
      "durma",
      "cokme"
     ],
     "w": 2.5
    },
    {
     "k": "try: hata çıkabilecek kod",
     "any": [
      "try"
     ],
     "w": 2
    },
    {
     "k": "catch: hata olunca çalışır",
     "any": [
      "catch"
     ],
     "w": 2
    },
    {
     "k": "finally: her durumda çalışır",
     "any": [
      "her durumda",
      "her zaman",
      "olsa da olmasa",
      "her kosulda",
      "finally"
     ],
     "w": 2
    },
    {
     "k": "Örnek: sıfıra bölme / dizi sınırı",
     "any": [
      "sifir",
      "arithmetic",
      "dizi",
      "arrayindex",
      "numberformat"
     ],
     "w": 1.5
    }
   ],
   "cevap": [
    "**Exception**, program çalışırken oluşan hatadır (sıfıra bölme gibi). **Exception handling**, bu hatayı yakalayıp programın durmadan devam etmesini sağlar.",
    "• **try:** hata çıkabilecek kod buraya yazılır. • **catch:** hata oluşursa çalışır, hatanın türü parantezde yazar. • **finally:** hata olsa da olmasa da **her durumda** çalışır.",
    "Hata çıktığında `try` içinde kalan satırlar atlanır."
   ],
   "kod": "public class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(5 / 0);\n        } catch (ArithmeticException e) {\n            System.out.println(\"Hata: \" + e.getMessage());\n        } finally {\n            System.out.println(\"Bitti\");\n        }\n    }\n}",
   "out": "Hata: / by zero\nBitti",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 9,
   "id": "exc2",
   "q": "`throw` ile `throws` arasındaki fark nedir? Kendi hata sınıfınızı nasıl oluşturursunuz? Örnekle açıklayınız.",
   "keys": [
    {
     "k": "throw: hatayı fırlatır",
     "any": [
      "throw"
     ],
     "w": 2.5
    },
    {
     "k": "throws: metodun hata fırlatabileceğini bildirir",
     "any": [
      "throws"
     ],
     "w": 2.5
    },
    {
     "k": "throw metodun içinde, throws başlığında",
     "any": [
      "icinde",
      "basliginda",
      "imza",
      "bildir",
      "haber"
     ],
     "w": 1.5
    },
    {
     "k": "Kendi hatası: extends Exception",
     "any": [
      "extends exception",
      "exceptiondan",
      "exception sinif",
      "kalitim"
     ],
     "w": 2.5
    },
    {
     "k": "Fırlatılan hata try–catch ile yakalanır",
     "any": [
      "catch",
      "yakala"
     ],
     "w": 1
    }
   ],
   "cevap": [
    "`throw` hatayı **fırlatır** ve metodun **içinde** yazılır: `throw new MyException();`. `throws` ise metodun **başlığında** yazılır, bu metodun hata fırlatabileceğini **bildirir**; çağıran taraf hatayı `try–catch` ile yakalar.",
    "Kendi hata sınıfımızı `Exception` sınıfından kalıtım alarak yazarız: `class MyException extends Exception`."
   ],
   "kod": "class MyException extends Exception {\n    public MyException(String mesaj) { super(mesaj); }\n}\npublic class Main {\n    static void dene() throws MyException {\n        throw new MyException(\"Bir hata!\");\n    }\n    public static void main(String[] args) {\n        try {\n            dene();\n        } catch (MyException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}",
   "out": "Bir hata!",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 10,
   "id": "kol1",
   "q": "List, HashSet ve HashMap arasındaki farkları açıklayınız. Her birini hangi durumda kullanırsınız?",
   "keys": [
    {
     "k": "List: sıralı, tekrar eden eleman olabilir",
     "any": [
      "list",
      "arraylist"
     ],
     "w": 2
    },
    {
     "k": "List tekrar kabul eder, sıra korunur",
     "any": [
      "tekrar edebilir",
      "tekrar eklen",
      "tekrarli",
      "sirali",
      "sira",
      "ayni eleman"
     ],
     "w": 1.5
    },
    {
     "k": "HashSet: benzersiz elemanlar",
     "any": [
      "benzersiz",
      "tekrarsiz",
      "unique",
      "bir tane",
      "tekrar etmez",
      "tekrar edemez"
     ],
     "w": 2.5
    },
    {
     "k": "HashMap: anahtar–değer",
     "any": [
      "anahtar",
      "key",
      "value",
      "deger"
     ],
     "w": 2.5
    },
    {
     "k": "Kullanım örneği (plaka–şehir gibi)",
     "any": [
      "plaka",
      "sehir",
      "ogrenci",
      "ornegin",
      "mesela",
      "numara"
     ],
     "w": 1.5
    }
   ],
   "cevap": [
    "• **List (ArrayList):** elemanları **sırayla** tutar, aynı eleman **tekrar** eklenebilir; `get(index)` ile okunur. Örneğin alışveriş listesi. • **HashSet:** her elemandan **bir tane** tutar (benzersiz); aynı eleman eklenince `add` `false` döner. Örneğin okul numaraları. • **HashMap:** **anahtar–değer** ikilisi tutar; `put` ile eklenir, `get(anahtar)` ile okunur. Örneğin plaka → şehir.",
    "HashMap'te aynı anahtara yeniden `put` yapılırsa eski değer güncellenir."
   ],
   "kod": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> liste = new ArrayList<>();\n        liste.add(\"Sali\");\n        liste.add(\"Sali\");\n        Set<String> kume = new HashSet<>(liste);\n        Map<Integer, String> map = new HashMap<>();\n        map.put(35, \"Izmir\");\n        System.out.println(liste.size() + \" \" + kume.size() + \" \" + map.get(35));\n    }\n}",
   "out": "2 1 Izmir",
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 11,
   "id": "spr1",
   "q": "MVC nedir? Model, View ve Controller'ın görevlerini açıklayıp bir örnek veriniz.",
   "keys": [
    {
     "k": "Uygulamayı üç parçaya ayıran yapı",
     "any": [
      "uc parca",
      "uce ayir",
      "uc bolum",
      "uc katman",
      "ayir",
      "mimari",
      "yapi"
     ],
     "w": 1.5
    },
    {
     "k": "Model: veri",
     "any": [
      "model"
     ],
     "w": 2
    },
    {
     "k": "View: kullanıcının gördüğü ekran",
     "any": [
      "view"
     ],
     "w": 2
    },
    {
     "k": "Controller: isteği alır, ikisi arasında aracıdır",
     "any": [
      "controller"
     ],
     "w": 2
    },
    {
     "k": "Model = veri, View = ekran açıklaması",
     "any": [
      "veri",
      "data",
      "ekran",
      "arayuz",
      "gorunum",
      "gorunen"
     ],
     "w": 1
    },
    {
     "k": "Örnek: Book, BookController",
     "any": [
      "book",
      "kitap",
      "ornegin",
      "mesela"
     ],
     "w": 1.5
    }
   ],
   "cevap": [
    "**MVC**, uygulamayı üç parçaya ayıran bir yapıdır. • **Model:** veriyi temsil eder. • **View:** kullanıcının gördüğü ekrandır. • **Controller:** kullanıcıdan gelen isteği alır, Model ile View arasında **aracılık** eder.",
    "Model ve View doğrudan konuşmaz, ikisi de Controller ile haberleşir. Böylece ekran değişince veri kodu değişmez.",
    "Örneğin derste yazılan kitap projesinde `Book` **Model**, `BookController` **Controller**'dır; sonuç JSON olarak döndüğü için ayrı bir View yazılmadı."
   ],
   "kod": "@RestController\npublic class BookController {\n    @Autowired\n    private BookRepo bookRepo;\n\n    @GetMapping(\"/getAllBooks\")\n    public List<Book> getAllBooks() {\n        return bookRepo.findAll();\n    }\n}",
   "out": null,
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 11,
   "id": "spr2",
   "q": "Spring ile Spring Boot arasındaki fark nedir? \"Tomcat kullandık ama biz seçmedik\" cümlesini açıklayınız.",
   "keys": [
    {
     "k": "Spring: Java framework'ü",
     "any": [
      "framework",
      "cati",
      "altyapi"
     ],
     "w": 2.5
    },
    {
     "k": "Spring Boot: Spring'in hazır ayarlı hâli",
     "any": [
      "hazir",
      "kolay",
      "uzerine kurulu",
      "uzerine"
     ],
     "w": 2.5
    },
    {
     "k": "Otomatik yapılandırma",
     "any": [
      "otomatik",
      "kendisi ayarla",
      "kendiliginden",
      "auto",
      "yapilandir"
     ],
     "w": 2
    },
    {
     "k": "Tomcat: web sunucusu",
     "any": [
      "sunucu",
      "server"
     ],
     "w": 1.5
    },
    {
     "k": "Tomcat gömülü gelir",
     "any": [
      "gomulu",
      "icinde gel",
      "hazir gel",
      "embedded",
      "beraber gel",
      "birlikte gel"
     ],
     "w": 1.5
    }
   ],
   "cevap": [
    "**Spring**, Java ile web uygulaması gibi büyük projeler yazmak için kullanılan bir **framework**'tür; ayarlarının çoğunu geliştirici yapar. **Spring Boot**, Spring'in **üzerine kurulu**, ayarları **otomatik yapılandıran** hazır hâlidir.",
    "**Tomcat** bir web **sunucusudur**. Projemiz Tomcat üzerinde çalıştı ama biz kurmadık ve seçmedik; Spring Boot onu **gömülü** olarak hazır getirdi."
   ],
   "kod": "@SpringBootApplication\npublic class H12DbcrudApplication {\n    public static void main(String[] args) {\n        SpringApplication.run(H12DbcrudApplication.class, args);   // gömülü Tomcat başlar\n    }\n}",
   "out": null,
   "tur": "anlat",
   "puan": 10
  },
  {
   "slot": 12,
   "id": "gof1",
   "q": "Tasarım deseni nedir? GoF kimdir ve desenler hangi üç gruba ayrılır? Her gruptan birer örnek veriniz.",
   "tur": "anlat",
   "puan": 20,
   "keys": [
    {
     "k": "Sık problemlere tekrar kullanılabilir çözüm",
     "any": [
      "cozum",
      "kalip",
      "tekrar kullan"
     ],
     "w": 5
    },
    {
     "k": "GoF: Gang of Four, dört yazar",
     "any": [
      "gang of four",
      "dortlu",
      "dort yazar",
      "dort kisi"
     ],
     "w": 4
    },
    {
     "k": "Yaratımsal (Singleton, Factory...)",
     "any": [
      "yaratimsal",
      "creational",
      "olusturucu"
     ],
     "w": 3
    },
    {
     "k": "Yapısal (Adapter, Facade...)",
     "any": [
      "yapisal",
      "structural"
     ],
     "w": 3
    },
    {
     "k": "Davranışsal (Observer, Strategy...)",
     "any": [
      "davranissal",
      "behavioral"
     ],
     "w": 3
    },
    {
     "k": "Örnek desen adı",
     "any": [
      "singleton",
      "factory",
      "builder",
      "adapter",
      "facade",
      "decorator",
      "proxy",
      "observer",
      "strategy"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "**Tasarım deseni**, yazılımda sık karşılaşılan tasarım problemlerine verilmiş, **tekrar kullanılabilir çözüm** kalıbıdır. **GoF (Gang of Four / dörtlü çete)**, 23 deseni anlatan kitabın dört yazarıdır.",
    "• **Yaratımsal:** nesnenin nasıl oluşturulacağı (Singleton, Factory Method). • **Yapısal:** sınıfların nasıl birleştirileceği (Adapter, Facade). • **Davranışsal:** nesnelerin nasıl haberleşeceği (Observer, Strategy)."
   ],
   "kod": "class Ayarlar {\n    private static Ayarlar nesne;\n    private Ayarlar() { }\n    public static Ayarlar getInstance() {\n        if (nesne == null) nesne = new Ayarlar();\n        return nesne;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Ayarlar.getInstance() == Ayarlar.getInstance());\n    }\n}",
   "out": "true"
  },
  {
   "slot": 12,
   "id": "fac1",
   "q": "**Factory (fabrika)** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Tanım: nesne üretme işini tek yere (fabrikaya) toplar",
     "any": [
      "nesne uret",
      "nesne olustur",
      "uretme isi",
      "uretimi",
      "uretim isi",
      "nesnenin uretil",
      "nesnenin olustur"
     ],
     "w": 6
    },
    {
     "k": "Ne iş yapar: istenen türe göre doğru sınıftan nesne verir",
     "any": [
      "ture gore",
      "turune gore",
      "istenen tur",
      "hangi sinif",
      "hangi nesne",
      "dogru sinif",
      "dogru nesne"
     ],
     "w": 5
    },
    {
     "k": "Kullanan kod üretilen sınıfı bilmez, ortak üst tiple çalışır",
     "any": [
      "bilmez",
      "bilmeden",
      "bilmesi gerek",
      "bilmek zorunda",
      "ust tip",
      "arayuz",
      "ust sinif"
     ],
     "w": 3
    },
    {
     "k": "Grup: yaratımsal",
     "any": [
      "yaratimsal",
      "creational"
     ],
     "w": 2
    },
    {
     "k": "Örnek: kargo, araç, pizza fabrikası gibi",
     "any": [
      "kargo",
      "pizza",
      "arac",
      "araba",
      "hayvan",
      "sekil",
      "ornegin",
      "mesela"
     ],
     "w": 4
    }
   ],
   "cevap": [
    "**Factory**, **nesne üretme işini** (`new`) tek bir yerde, fabrikada toplayan **yaratımsal** bir tasarım desenidir.",
    "**Ne iş yapar?** İstenen **türe göre** doğru sınıftan nesne üretir ve ortak üst tiple (arayüz ya da üst sınıf) geri verir. Kullanan kod hangi sınıfın üretildiğini **bilmek zorunda kalmaz**. Yeni bir tür eklenince yalnız fabrika değişir.",
    "**Örneğin** kargo programında `KargoFabrikasi.uret(\"hizli\")` çağrısı `HizliKargo`, başka bir tür istenince `StandartKargo` nesnesi verir."
   ],
   "kod": "interface Kargo { int ucret(); }\nclass StandartKargo implements Kargo { public int ucret() { return 25; } }\nclass HizliKargo implements Kargo { public int ucret() { return 40; } }\nclass KargoFabrikasi {\n    public static Kargo uret(String tur) {\n        if (tur.equals(\"hizli\")) return new HizliKargo();\n        return new StandartKargo();\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kargo k = KargoFabrikasi.uret(\"hizli\");\n        System.out.println(k.ucret());\n    }\n}",
   "out": "40"
  },
  {
   "slot": 12,
   "id": "fac2",
   "q": "Bir oyunda \"kedi\", \"köpek\", \"kuş\" gibi bir ad verilince o hayvanın nesnesi üretilecek; oyunun geri kalanı sınıf adlarını bilmeyecek. Hangi tasarım desenini kullanırsınız? Bu desenin ne iş yaptığını ve faydasını açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Desenin adı: Factory (fabrika)",
     "any": [
      "factory",
      "fabrika"
     ],
     "w": 7
    },
    {
     "k": "Ne iş yapar: türe göre nesne üretir",
     "any": [
      "ture gore",
      "turune gore",
      "ada gore",
      "adina gore",
      "nesne uret",
      "nesne olustur",
      "nesnesini uret",
      "nesnesini olustur"
     ],
     "w": 5
    },
    {
     "k": "Üretim (new) tek yerde toplanır",
     "any": [
      "tek yer",
      "tek bir yer",
      "bir yerde",
      "dagilmaz"
     ],
     "w": 3
    },
    {
     "k": "Fayda: yeni tür eklemek kolay, kullanan kod değişmez",
     "any": [
      "yeni tur",
      "yeni hayvan",
      "yeni bir",
      "degismez",
      "kolay"
     ],
     "w": 3
    },
    {
     "k": "Grup: yaratımsal",
     "any": [
      "yaratimsal",
      "creational"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Uygun desen **Factory**'dir (fabrika); **yaratımsal** gruptadır.",
    "Fabrikaya hayvanın adı verilir, o da **ada göre** doğru sınıftan **nesne üretip** ortak `Hayvan` tipiyle geri verir. Böylece `new Kedi()`, `new Kopek()` satırları koda dağılmaz, üretim **tek bir yerde** toplanır.",
    "**Faydası:** oyuna **yeni bir hayvan** eklenince sınıfı yazılır ve yalnız fabrikaya eklenir; oyunun geri kalanı **değişmez**."
   ],
   "kod": "interface Hayvan { String ses(); }\nclass Kedi implements Hayvan { public String ses() { return \"Miyav\"; } }\nclass Kopek implements Hayvan { public String ses() { return \"Hav\"; } }\nclass HayvanFabrikasi {\n    public static Hayvan uret(String ad) {\n        if (ad.equals(\"kedi\")) return new Kedi();\n        return new Kopek();\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(HayvanFabrikasi.uret(\"kedi\").ses());\n    }\n}",
   "out": "Miyav"
  },
  {
   "slot": 12,
   "id": "obs1",
   "q": "**Observer (gözlemci)** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Tanım: bir nesne değişince ona bağlı nesneler haber alır",
     "any": [
      "degisince",
      "degistiginde",
      "degisiklik",
      "degisirse",
      "durumu degis"
     ],
     "w": 5
    },
    {
     "k": "Ne iş yapar: abonelere kendiliğinden haber verir",
     "any": [
      "haber ver",
      "haber gid",
      "haberdar",
      "bildirim",
      "bildirir",
      "haber gonder",
      "duyur"
     ],
     "w": 6
    },
    {
     "k": "Parçalar: yayıncı (subject) ve gözlemciler / aboneler",
     "any": [
      "abone",
      "gozlemci",
      "subject",
      "yayinci"
     ],
     "w": 3
    },
    {
     "k": "Grup: davranışsal",
     "any": [
      "davranissal",
      "behavioral"
     ],
     "w": 2
    },
    {
     "k": "Örnek: YouTube kanalı, haber sitesi, buton tıklaması",
     "any": [
      "youtube",
      "kanal",
      "haber sitesi",
      "buton",
      "dergi",
      "hava durumu",
      "ornegin",
      "mesela"
     ],
     "w": 4
    }
   ],
   "cevap": [
    "**Observer**, bir nesnenin durumu **değişince** ona **abone** olan bütün nesnelere kendiliğinden **haber verilmesini** sağlayan **davranışsal** bir tasarım desenidir. İlişki bire çoktur.",
    "**Ne iş yapar?** Yayıncı (subject) abone listesini tutar. Bir değişiklik olunca listedeki her gözlemciye (observer) haber verir; gözlemci de kendi işini yapar. Aboneler \"değişti mi?\" diye sürekli sormak zorunda kalmaz.",
    "**Örneğin** bir YouTube kanalına video yüklenince bütün abonelere bildirim gider: kanal yayıncı, aboneler gözlemcidir."
   ],
   "kod": "import java.util.ArrayList;\ninterface Gozlemci { void haberAl(String video); }\nclass Abone implements Gozlemci {\n    public void haberAl(String video) { System.out.println(\"Yeni video: \" + video); }\n}\nclass Kanal {\n    private ArrayList<Gozlemci> aboneler = new ArrayList<>();\n    public void aboneOl(Gozlemci g) { aboneler.add(g); }\n    public void videoYukle(String video) {\n        for (Gozlemci g : aboneler) g.haberAl(video);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kanal k = new Kanal();\n        k.aboneOl(new Abone());\n        k.videoYukle(\"Java dersi\");\n    }\n}",
   "out": "Yeni video: Java dersi"
  },
  {
   "slot": 12,
   "id": "obs2",
   "q": "Bir mağaza uygulamasında ürünün fiyatı düşünce, o ürünü takip eden bütün kullanıcılara mesaj gidecek. Hangi tasarım desenini kullanırsınız? Bu desenin parçalarını ve ne iş yaptığını açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Desenin adı: Observer (gözlemci)",
     "any": [
      "observer",
      "gozlemci"
     ],
     "w": 7
    },
    {
     "k": "Yayıncı (subject): ürün, takipçi listesini tutar",
     "any": [
      "subject",
      "yayinci",
      "liste"
     ],
     "w": 4
    },
    {
     "k": "Gözlemciler: takip eden kullanıcılar",
     "any": [
      "kullanici",
      "abone",
      "takipci",
      "takip eden"
     ],
     "w": 3
    },
    {
     "k": "Ne iş yapar: değişince hepsine haber verir",
     "any": [
      "haber ver",
      "haber gid",
      "haberdar",
      "bildirim",
      "mesaj gid",
      "mesaj gonder",
      "hepsine"
     ],
     "w": 4
    },
    {
     "k": "Grup: davranışsal",
     "any": [
      "davranissal",
      "behavioral"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Uygun desen **Observer**'dır (gözlemci); **davranışsal** gruptadır.",
    "• **Yayıncı (subject):** üründür; kendisini takip edenlerin **listesini** tutar. • **Gözlemciler (observer):** ürünü takip eden **kullanıcılardır**.",
    "**Ne iş yapar?** Fiyat değişince ürün, listedeki gözlemcilerin **hepsine haber verir**. Yeni bir kullanıcı takibe başlarsa yalnız listeye eklenir, ürünün kodu değişmez."
   ],
   "kod": "import java.util.ArrayList;\ninterface Gozlemci { void haberAl(int fiyat); }\nclass Kullanici implements Gozlemci {\n    public void haberAl(int fiyat) { System.out.println(\"Fiyat dustu: \" + fiyat); }\n}\nclass Urun {\n    private ArrayList<Gozlemci> takipciler = new ArrayList<>();\n    public void takipEt(Gozlemci g) { takipciler.add(g); }\n    public void fiyatDegisti(int fiyat) {\n        for (Gozlemci g : takipciler) g.haberAl(fiyat);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Urun u = new Urun();\n        u.takipEt(new Kullanici());\n        u.takipEt(new Kullanici());\n        u.fiyatDegisti(80);\n    }\n}",
   "out": "Fiyat dustu: 80\nFiyat dustu: 80"
  },
  {
   "slot": 12,
   "id": "str1",
   "q": "**Strategy (strateji)** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Tanım: aynı işi yapan algoritmalar ayrı sınıflara konur",
     "any": [
      "algoritma",
      "farkli yol",
      "farkli yontem",
      "ayri sinif",
      "yapilis yolu"
     ],
     "w": 6
    },
    {
     "k": "Ne iş yapar: hangisinin kullanılacağı çalışırken seçilir / değişir",
     "any": [
      "calisirken",
      "calisma zaman",
      "calisma an",
      "secilir",
      "secile",
      "secmey",
      "degistirilir",
      "degistirilebil",
      "degistirebil",
      "degistirmey",
      "birbirinin yerine"
     ],
     "w": 5
    },
    {
     "k": "Ortak arayüz; if–else zinciri biter",
     "any": [
      "arayuz",
      "interface",
      "if else",
      "else"
     ],
     "w": 3
    },
    {
     "k": "Grup: davranışsal",
     "any": [
      "davranissal",
      "behavioral"
     ],
     "w": 2
    },
    {
     "k": "Örnek: ödeme yöntemi, rota seçimi, sıralama",
     "any": [
      "odeme",
      "kart",
      "nakit",
      "rota",
      "siralama",
      "harita",
      "ornegin",
      "mesela"
     ],
     "w": 4
    }
   ],
   "cevap": [
    "**Strategy**, aynı işi farklı yollarla yapan **algoritmaları ayrı sınıflara** koyan **davranışsal** bir tasarım desenidir.",
    "**Ne iş yapar?** Hangi algoritmanın kullanılacağını program **çalışırken** seçmeyi ve değiştirmeyi sağlar. Algoritmalar ortak bir **arayüzü** uygular, bu yüzden biri çıkarılıp yerine öteki konabilir. Uzun `if – else` zinciri gerekmez.",
    "**Örneğin** alışverişte ödeme yöntemi: `KartlaOde` ve `NakitOde` birer stratejidir, kullanıcı hangisini seçerse sepet onu çalıştırır."
   ],
   "kod": "interface OdemeYontemi { void ode(int tutar); }\nclass KartlaOde implements OdemeYontemi {\n    public void ode(int tutar) { System.out.println(\"Kart : \" + tutar); }\n}\nclass NakitOde implements OdemeYontemi {\n    public void ode(int tutar) { System.out.println(\"Nakit : \" + tutar); }\n}\nclass Sepet {\n    private OdemeYontemi yontem;\n    public void setYontem(OdemeYontemi y) { yontem = y; }\n    public void bitir(int tutar) { yontem.ode(tutar); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Sepet s = new Sepet();\n        s.setYontem(new KartlaOde());\n        s.bitir(100);\n        s.setYontem(new NakitOde());\n        s.bitir(50);\n    }\n}",
   "out": "Kart : 100\nNakit : 50"
  },
  {
   "slot": 12,
   "id": "str2",
   "q": "Harita uygulamasında rota; araba, yürüyüş ya da bisiklet seçimine göre farklı hesaplanıyor ve kullanıcı seçimini istediği an değiştirebiliyor. Hangi tasarım desenini kullanırsınız? Ne iş yaptığını ve faydasını açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Desenin adı: Strategy (strateji)",
     "any": [
      "strategy",
      "strateji"
     ],
     "w": 7
    },
    {
     "k": "Her hesaplama yolu ayrı bir sınıf / algoritma",
     "any": [
      "ayri sinif",
      "ayri bir sinif",
      "algoritma",
      "birer sinif"
     ],
     "w": 4
    },
    {
     "k": "Ne iş yapar: çalışırken seçilir ve değiştirilir",
     "any": [
      "calisirken",
      "calisma zaman",
      "calisma an",
      "secilen",
      "secilir",
      "secile",
      "secmey",
      "degistirilir",
      "degistirilebil",
      "degistirebil",
      "degistirmey",
      "birbirinin yerine"
     ],
     "w": 4
    },
    {
     "k": "Fayda: if–else biter, yeni yöntem eklemek kolay",
     "any": [
      "if else",
      "else",
      "yeni yontem",
      "yeni sinif",
      "yeni bir",
      "kolay"
     ],
     "w": 3
    },
    {
     "k": "Grup: davranışsal",
     "any": [
      "davranissal",
      "behavioral"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Uygun desen **Strategy**'dir (strateji); **davranışsal** gruptadır.",
    "Araba, yürüyüş ve bisiklet hesapları ortak bir arayüzü uygulayan **ayrı sınıflar** olur; her biri bir **algoritmadır**. Harita, seçilen stratejiyi kullanır ve kullanıcı seçimini değiştirince strateji de **çalışırken değiştirilir**.",
    "**Faydası:** uzun `if – else` zinciri gerekmez. Otobüs rotası istenirse **yeni bir sınıf** yazmak yeter, eski hesaplara dokunulmaz."
   ],
   "kod": "interface Rota { int dakika(int km); }\nclass Araba implements Rota { public int dakika(int km) { return km * 2; } }\nclass Yuruyus implements Rota { public int dakika(int km) { return km * 12; } }\nclass Harita {\n    private Rota rota;\n    public void setRota(Rota r) { rota = r; }\n    public int sure(int km) { return rota.dakika(km); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Harita h = new Harita();\n        h.setRota(new Araba());\n        System.out.println(h.sure(5));\n        h.setRota(new Yuruyus());\n        System.out.println(h.sure(5));\n    }\n}",
   "out": "10\n60"
  },
  {
   "slot": 12,
   "id": "sin1",
   "q": "**Singleton** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Tanım: sınıftan yalnız bir nesne oluşur",
     "any": [
      "tek nesne",
      "tek bir nesne",
      "yalniz bir",
      "yalnizca bir",
      "sadece bir",
      "sadece tek",
      "bir nesne olus",
      "bir nesne uret",
      "bir tane nesne",
      "en fazla bir",
      "tek ornek",
      "ikinci nesne"
     ],
     "w": 7
    },
    {
     "k": "Ne iş yapar: herkes aynı nesneye tek noktadan ulaşır",
     "any": [
      "ayni nesne",
      "her yerden",
      "tek nokta",
      "ayni nokta",
      "ortak kullan",
      "herkes"
     ],
     "w": 4
    },
    {
     "k": "Nasıl: private yapıcı, static getInstance()",
     "any": [
      "private",
      "getinstance",
      "static"
     ],
     "w": 3
    },
    {
     "k": "Grup: yaratımsal",
     "any": [
      "yaratimsal",
      "creational"
     ],
     "w": 2
    },
    {
     "k": "Örnek: ayarlar, veritabanı bağlantısı, log",
     "any": [
      "ayar",
      "veritabani",
      "veri tabani",
      "log",
      "yazici",
      "ornegin",
      "mesela"
     ],
     "w": 4
    }
   ],
   "cevap": [
    "**Singleton**, bir sınıftan **yalnız bir nesne** oluşmasını sağlayan **yaratımsal** bir tasarım desenidir.",
    "**Ne iş yapar?** Programın her yerinden **aynı nesneye** tek noktadan ulaşılır; ikinci bir kopya oluşmaz. Bunun için yapıcı `private` yapılır (dışarıdan `new` yazılamaz), tek nesne `static` alanda tutulur ve `getInstance()` metodu hep onu verir.",
    "**Örneğin** program ayarları ya da veritabanı bağlantısı bir tanedir; bütün sınıflar aynısını kullanır."
   ],
   "kod": "class Ayarlar {\n    private static Ayarlar nesne;\n    private Ayarlar() { }\n    public static Ayarlar getInstance() {\n        if (nesne == null) nesne = new Ayarlar();\n        return nesne;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Ayarlar.getInstance() == Ayarlar.getInstance());\n    }\n}",
   "out": "true"
  },
  {
   "slot": 12,
   "id": "sin2",
   "q": "Bir programda bütün sınıflar aynı veritabanı bağlantısını kullanmalı, ikinci bir bağlantı nesnesi oluşmamalı. Hangi tasarım desenini kullanırsınız? Bunun nasıl sağlandığını açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Desenin adı: Singleton",
     "any": [
      "singleton"
     ],
     "w": 7
    },
    {
     "k": "Sınıftan yalnız bir nesne olur",
     "any": [
      "tek nesne",
      "tek bir nesne",
      "yalniz bir",
      "yalnizca bir",
      "sadece bir",
      "sadece tek",
      "bir nesne olus",
      "bir nesne uret",
      "bir tane nesne",
      "en fazla bir",
      "tek ornek",
      "ikinci nesne",
      "ikinci bir"
     ],
     "w": 4
    },
    {
     "k": "Yapıcı private: dışarıdan new yapılamaz",
     "any": [
      "private",
      "new yap",
      "new yaz",
      "new ile"
     ],
     "w": 4
    },
    {
     "k": "static getInstance() hep aynı nesneyi verir",
     "any": [
      "getinstance",
      "static",
      "ayni nesne"
     ],
     "w": 3
    },
    {
     "k": "Grup: yaratımsal",
     "any": [
      "yaratimsal",
      "creational"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Uygun desen **Singleton**'dır; **yaratımsal** gruptadır. Sınıftan **yalnız bir nesne** olmasını sağlar.",
    "**Nasıl sağlanır?** • Yapıcı `private` yapılır, böylece dışarıdan `new` **yazılamaz**. • Tek nesne sınıfın içinde `static` bir alanda tutulur. • `getInstance()` metodu nesne yoksa üretir, varsa **aynı nesneyi** verir.",
    "Bütün sınıflar `Baglanti.getInstance()` ile aynı bağlantıyı kullanır."
   ],
   "kod": "class Baglanti {\n    private static Baglanti nesne;\n    private Baglanti() { }\n    public static Baglanti getInstance() {\n        if (nesne == null) nesne = new Baglanti();\n        return nesne;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Baglanti.getInstance() == Baglanti.getInstance());\n    }\n}",
   "out": "true"
  },
  {
   "slot": 12,
   "id": "bui1",
   "q": "**Builder (inşa edici)** tasarım deseni nedir, ne iş yapar? Hangi gruba girdiğini yazıp bir örnekle açıklayınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Tanım: çok parçalı / karmaşık nesneyi kurar",
     "any": [
      "karmasik",
      "cok parca",
      "cok parametre",
      "parcali",
      "parcalar"
     ],
     "w": 5
    },
    {
     "k": "Ne iş yapar: adım adım, istenen parçalar eklenerek kurulur",
     "any": [
      "adim adim",
      "parca parca",
      "tek tek",
      "sirayla",
      "asama asama"
     ],
     "w": 6
    },
    {
     "k": "Uzun yapıcılardan kurtarır; sonda build() nesneyi verir",
     "any": [
      "build",
      "yapici",
      "constructor",
      "okunma",
      "okunakli"
     ],
     "w": 3
    },
    {
     "k": "Grup: yaratımsal",
     "any": [
      "yaratimsal",
      "creational"
     ],
     "w": 2
    },
    {
     "k": "Örnek: hamburger, bilgisayar, ev kurma",
     "any": [
      "hamburger",
      "pizza",
      "bilgisayar",
      "ev",
      "araba",
      "ornegin",
      "mesela"
     ],
     "w": 4
    }
   ],
   "cevap": [
    "**Builder**, çok parçalı, **karmaşık** bir nesneyi **adım adım** kuran **yaratımsal** bir tasarım desenidir.",
    "**Ne iş yapar?** İstenen parçalar tek tek eklenir, en sonda `build()` metodu hazır nesneyi verir. Böylece `new Hamburger(true, false, true, 2)` gibi çok parametreli ve okunmayan **yapıcılara** gerek kalmaz; istenmeyen parça hiç yazılmaz.",
    "**Örneğin** hamburger siparişinde peynir ve domates eklenir, turşu eklenmez; sonunda istenen hamburger hazır olur."
   ],
   "kod": "class Hamburger {\n    private String icindekiler;\n    private Hamburger(String i) { icindekiler = i; }\n    public String toString() { return icindekiler; }\n    static class Builder {\n        private String liste = \"Ekmek, kofte\";\n        public Builder peynir() { liste += \", peynir\"; return this; }\n        public Builder domates() { liste += \", domates\"; return this; }\n        public Hamburger build() { return new Hamburger(liste); }\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new Hamburger.Builder().peynir().domates().build());\n    }\n}",
   "out": "Ekmek, kofte, peynir, domates"
  },
  {
   "slot": 12,
   "id": "bui2",
   "q": "`Bilgisayar` sınıfının yapıcısı RAM, disk, ekran kartı, kasa gibi çoğu isteğe bağlı 10 parametre alıyor; kod okunmuyor. Hangi tasarım desenini kullanırsınız? Ne iş yaptığını açıklayıp Factory deseninden farkını yazınız.",
   "tur": "desen",
   "puan": 20,
   "keys": [
    {
     "k": "Desenin adı: Builder (inşa edici)",
     "any": [
      "builder",
      "insa edici"
     ],
     "w": 7
    },
    {
     "k": "Ne iş yapar: nesneyi adım adım kurar",
     "any": [
      "adim adim",
      "parca parca",
      "tek tek",
      "asama asama"
     ],
     "w": 5
    },
    {
     "k": "Yalnız istenen parçalar eklenir, sonda build()",
     "any": [
      "istenen parca",
      "istedigi parca",
      "istenmeyen",
      "build",
      "istege bagli"
     ],
     "w": 3
    },
    {
     "k": "Factory farkı: o hangi nesnenin üretileceğini seçer",
     "any": [
      "hangi nesne",
      "hangi sinif",
      "hangi tur",
      "ture gore",
      "tek seferde",
      "tek adimda"
     ],
     "w": 3
    },
    {
     "k": "Grup: yaratımsal",
     "any": [
      "yaratimsal",
      "creational"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Uygun desen **Builder**'dır (inşa edici); **yaratımsal** gruptadır.",
    "**Ne iş yapar?** Nesneyi **adım adım** kurar: `ram(16)`, `disk(512)` gibi adımlarla yalnız **istenen parçalar** eklenir, sonda `build()` hazır nesneyi verir. Hangi değerin ne olduğu koddan okunur.",
    "**Factory'den farkı:** Factory **hangi nesnenin** üretileceğini seçer ve onu tek seferde verir. Builder ise tek bir nesneyi parçalarını seçerek kurar."
   ],
   "kod": "class Bilgisayar {\n    private int ram, disk;\n    private Bilgisayar(int ram, int disk) { this.ram = ram; this.disk = disk; }\n    public String toString() { return ram + \" GB RAM, \" + disk + \" GB disk\"; }\n    static class Builder {\n        private int ram = 8, disk = 256;\n        public Builder ram(int r) { ram = r; return this; }\n        public Builder disk(int d) { disk = d; return this; }\n        public Bilgisayar build() { return new Bilgisayar(ram, disk); }\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new Bilgisayar.Builder().ram(16).build());\n    }\n}",
   "out": "16 GB RAM, 256 GB disk"
  },
  {
   "slot": 1,
   "id": "kk1",
   "q": "`Hayvan` sınıfından **kalıtım alan** bir `Kedi` sınıfı yazınız. `sesCikar()` metodunu Kedi'ye göre yeniden yazınız.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "extends ile kalıtım",
     "re": [
      "class\\s+\\w+\\s+extends\\s+\\w+"
     ],
     "w": 13
    },
    {
     "k": "Override: metot alt sınıfta yeniden yazılmış",
     "re": [
      "@Override",
      "(void\\s+\\w+\\s*\\([^)]*\\))[\\s\\S]*\\1"
     ],
     "w": 4
    },
    {
     "k": "Üst sınıf ve metot içeriği",
     "re": [
      "println"
     ],
     "w": 3
    }
   ],
   "cevap": [
    "Puanın çoğu **`extends`** kelimesinde. Önce üst sınıfı, sonra `class Kedi extends Hayvan` satırını yaz; metodun içi kısa olabilir."
   ],
   "kod": "class Hayvan {\n    void sesCikar() { System.out.println(\"...\"); }\n}\nclass Kedi extends Hayvan {\n    @Override\n    void sesCikar() { System.out.println(\"Miyav\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Kedi().sesCikar();\n    }\n}",
   "out": "Miyav"
  },
  {
   "slot": 2,
   "id": "kk2",
   "q": "Bakiyesi dışarıdan doğrudan değiştirilemeyen bir `Hesap` sınıfı yazınız (**kapsülleme**). Bakiye negatif olamasın.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "private alan",
     "re": [
      "private\\s+\\w+\\s+\\w+\\s*(=|;)"
     ],
     "w": 9
    },
    {
     "k": "Getter metodu",
     "re": [
      "public\\s+\\w+\\s+get\\w+\\s*\\("
     ],
     "w": 4
    },
    {
     "k": "Setter metodu",
     "re": [
      "public\\s+void\\s+set\\w+\\s*\\("
     ],
     "w": 4
    },
    {
     "k": "Setter içinde kontrol",
     "re": [
      "if\\s*\\("
     ],
     "w": 3
    }
   ],
   "cevap": [
    "Anahtar üçlü: **`private` alan + getter + setter**. Kontrolü (`if`) setter içine yaz."
   ],
   "kod": "class Hesap {\n    private int bakiye = 100;\n    public int getBakiye() { return bakiye; }\n    public void setBakiye(int bakiye) {\n        if (bakiye >= 0) this.bakiye = bakiye;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hesap h = new Hesap(); h.setBakiye(-50); System.out.println(h.getBakiye());\n    }\n}",
   "out": "100"
  },
  {
   "slot": 4,
   "id": "kk3",
   "q": "**Çok biçimliliği** gösteren bir kod yazınız: farklı hayvanları tek listede tutup hepsinin sesini çıkartınız.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "Üst sınıf tipinde referans ya da liste",
     "re": [
      "(List|ArrayList)\\s*<\\s*\\w+\\s*>\\s*\\w+\\s*=",
      "\\b(?!Main\\b)([A-Z]\\w*)\\s+\\w+\\s*=\\s*new\\s+(?!\\1\\b)[A-Z]\\w*\\s*\\(",
      "\\w+\\[\\]\\s*\\w+\\s*="
     ],
     "w": 9
    },
    {
     "k": "Alt sınıflar extends (ya da implements) ile",
     "re": [
      "\\b(extends|implements)\\b"
     ],
     "w": 5
    },
    {
     "k": "Metot alt sınıfta yeniden yazılmış",
     "re": [
      "@Override",
      "(void\\s+\\w+\\s*\\(\\s*\\))[\\s\\S]*\\1"
     ],
     "w": 3
    },
    {
     "k": "Aynı çağrı farklı nesnelerde",
     "re": [
      "for\\s*\\(",
      "\\w+\\.\\w+\\(\\)\\s*;"
     ],
     "w": 3
    }
   ],
   "cevap": [
    "Anahtar satır: **üst sınıf tipi = alt sınıf nesnesi**. `Hayvan h = new Kedi();` ya da `ArrayList<Hayvan>`."
   ],
   "kod": "import java.util.ArrayList;\nclass Hayvan { void ses() { System.out.println(\"...\"); } }\nclass Kedi extends Hayvan { @Override void ses() { System.out.println(\"Miyav\"); } }\nclass Kopek extends Hayvan { @Override void ses() { System.out.println(\"Hav\"); } }\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Hayvan> liste = new ArrayList<>();\n        liste.add(new Kedi());\n        liste.add(new Kopek());\n        for (Hayvan h : liste) h.ses();\n    }\n}",
   "out": "Miyav\nHav"
  },
  {
   "slot": 5,
   "id": "kk4",
   "q": "Soyut bir metodu olan **soyut** `Sekil` sınıfı ve ondan türeyen `Kare` sınıfını yazınız.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "abstract class",
     "re": [
      "abstract\\s+class\\s+\\w+"
     ],
     "w": 8
    },
    {
     "k": "Gövdesiz soyut metot",
     "re": [
      "abstract\\s+(?!class)[\\w<>]+\\s+\\w+\\s*\\([^)]*\\)\\s*;"
     ],
     "w": 5
    },
    {
     "k": "extends ile türetme",
     "re": [
      "class\\s+\\w+\\s+extends\\s+\\w+"
     ],
     "w": 4
    },
    {
     "k": "Soyut metot alt sınıfta yazılmış",
     "re": [
      "return",
      "println"
     ],
     "w": 3
    }
   ],
   "cevap": [
    "İki yerde **`abstract`** var: sınıfta ve metotta. Soyut metot **gövdesizdir**, `;` ile biter."
   ],
   "kod": "abstract class Sekil {\n    public abstract double alan();\n}\nclass Kare extends Sekil {\n    double kenar = 3;\n    @Override\n    public double alan() { return kenar * kenar; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Sekil s = new Kare(); System.out.println(s.alan());\n    }\n}",
   "out": "9.0"
  },
  {
   "slot": 6,
   "id": "kk5",
   "q": "`Ucabilir` adında bir **arayüz** ve onu uygulayan `Kus` sınıfını yazınız.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "interface",
     "re": [
      "interface\\s+\\w+"
     ],
     "w": 8
    },
    {
     "k": "implements",
     "re": [
      "class\\s+\\w+[\\w\\s]*\\bimplements\\s+\\w+"
     ],
     "w": 8
    },
    {
     "k": "Arayüzde gövdesiz metot",
     "re": [
      "\\)\\s*;"
     ],
     "w": 2
    },
    {
     "k": "Sınıfta metot public yazılmış",
     "re": [
      "public\\s+void\\s+\\w+\\s*\\("
     ],
     "w": 2
    }
   ],
   "cevap": [
    "İki anahtar kelime: **`interface`** ve **`implements`**. Sınıftaki metodun başına `public` yazmayı unutma, yoksa derlenmez."
   ],
   "kod": "interface Ucabilir {\n    void uc();\n}\nclass Kus implements Ucabilir {\n    @Override\n    public void uc() { System.out.println(\"Kus ucuyor\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Kus().uc();\n    }\n}",
   "out": "Kus ucuyor"
  },
  {
   "slot": 7,
   "id": "kk6",
   "q": "`Hayvan` sınıfından kalıtım alan ve **iki arayüzü** birden uygulayan `Ordek` sınıfını yazınız.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "extends (tek üst sınıf)",
     "re": [
      "class\\s+\\w+\\s+extends\\s+\\w+"
     ],
     "w": 7
    },
    {
     "k": "implements, extends'ten sonra",
     "re": [
      "extends\\s+\\w+\\s+implements\\s+\\w+"
     ],
     "w": 7
    },
    {
     "k": "İki arayüz virgülle",
     "re": [
      "implements\\s+\\w+\\s*,\\s*\\w+"
     ],
     "w": 4
    },
    {
     "k": "Arayüzlerin tanımı ve metotlar",
     "re": [
      "interface\\s+\\w+"
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Sıra: önce **`extends`** (bir tane), sonra **`implements`** (virgülle istediğin kadar)."
   ],
   "kod": "class Hayvan { }\ninterface Ucabilir { void uc(); }\ninterface Yuzebilir { void yuz(); }\nclass Ordek extends Hayvan implements Ucabilir, Yuzebilir {\n    public void uc()  { System.out.println(\"Ordek ucuyor\"); }\n    public void yuz() { System.out.println(\"Ordek yuzuyor\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Ordek o = new Ordek(); o.uc(); o.yuz();\n    }\n}",
   "out": "Ordek ucuyor\nOrdek yuzuyor"
  },
  {
   "slot": 8,
   "id": "kk7",
   "q": "Her tipte eleman tutabilen **generic** bir `Kutu` sınıfı yazınız ve bir sayı kutusu oluşturunuz.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "Sınıf adından sonra <T>",
     "re": [
      "class\\s+\\w+\\s*<\\s*[A-Z]\\w*\\s*>"
     ],
     "w": 11
    },
    {
     "k": "İçeride T tipinin kullanılması",
     "re": [
      "<\\s*T\\s*>\\s*\\w+\\s*=",
      "\\bT\\s+\\w+"
     ],
     "w": 4
    },
    {
     "k": "Kullanırken tip verilmesi: Kutu<Integer>",
     "re": [
      "\\w+\\s*<\\s*(Integer|String|Double|Character|Boolean|Long)\\s*>\\s*\\w+\\s*=\\s*new"
     ],
     "w": 5
    }
   ],
   "cevap": [
    "Anahtar kısım **`class Kutu<T>`**. Kullanırken `Kutu<Integer>`; `Kutu<int>` yazılmaz."
   ],
   "kod": "class Kutu<T> {\n    private T eleman;\n    public void koy(T eleman) { this.eleman = eleman; }\n    public T al() { return eleman; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kutu<Integer> k = new Kutu<>();\n        k.koy(5);\n        System.out.println(k.al());\n    }\n}",
   "out": "5"
  },
  {
   "slot": 9,
   "id": "kk8",
   "q": "Sıfıra bölme hatasını yakalayan ve her durumda \"Bitti\" yazan bir kod yazınız.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "try",
     "re": [
      "\\btry\\s*\\{"
     ],
     "w": 5
    },
    {
     "k": "catch (hata türü ile)",
     "re": [
      "catch\\s*\\(\\s*\\w*(Exception|Throwable)\\s+\\w+\\s*\\)"
     ],
     "w": 7
    },
    {
     "k": "finally",
     "re": [
      "\\bfinally\\s*\\{"
     ],
     "w": 5
    },
    {
     "k": "Bölme işlemi ve mesaj",
     "re": [
      "/\\s*\\w+"
     ],
     "w": 3
    }
   ],
   "cevap": [
    "İskeleti önce yaz: **`try { } catch (Exception e) { } finally { }`**. İçerik sonra."
   ],
   "kod": "public class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(10 / 0);\n        } catch (ArithmeticException e) {\n            System.out.println(\"Sifira bolunemez\");\n        } finally {\n            System.out.println(\"Bitti\");\n        }\n    }\n}",
   "out": "Sifira bolunemez\nBitti"
  },
  {
   "slot": 9,
   "id": "kk9",
   "q": "Kendi hata sınıfınızı yazınız ve yaş 18'den küçükse bu hatayı **fırlatan** bir metot oluşturunuz.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "extends Exception",
     "re": [
      "extends\\s+(Runtime)?Exception"
     ],
     "w": 8
    },
    {
     "k": "throw new",
     "re": [
      "\\bthrow\\s+new\\s+\\w+"
     ],
     "w": 5
    },
    {
     "k": "throws (metot başlığında)",
     "re": [
      "\\)\\s*throws\\s+\\w+"
     ],
     "w": 4
    },
    {
     "k": "Koşul",
     "re": [
      "if\\s*\\("
     ],
     "w": 3
    }
   ],
   "cevap": [
    "Üç anahtar: **`extends Exception`**, **`throw new`**, **`throws`**."
   ],
   "kod": "class YasHatasi extends Exception {\n    public YasHatasi(String mesaj) { super(mesaj); }\n}\npublic class Main {\n    static void kontrol(int yas) throws YasHatasi {\n        if (yas < 18) throw new YasHatasi(\"Yas kucuk!\");\n        System.out.println(\"Uygun\");\n    }\n    public static void main(String[] args) {\n        try {\n            kontrol(20);\n            kontrol(15);\n        } catch (YasHatasi e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}",
   "out": "Uygun\nYas kucuk!"
  },
  {
   "slot": 10,
   "id": "kk10",
   "q": "Plaka kodu ile şehir adını tutan bir **HashMap** oluşturunuz, iki kayıt ekleyip birini ekrana yazdırınız.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "HashMap<Integer, String> tanımı",
     "re": [
      "Map\\s*<\\s*\\w+\\s*,\\s*\\w+\\s*>\\s*\\w+"
     ],
     "w": 8
    },
    {
     "k": "new HashMap",
     "re": [
      "new\\s+HashMap"
     ],
     "w": 3
    },
    {
     "k": "put ile ekleme",
     "re": [
      "\\.put\\s*\\("
     ],
     "w": 5
    },
    {
     "k": "get ile okuma",
     "re": [
      "\\.get\\s*\\("
     ],
     "w": 4
    }
   ],
   "cevap": [
    "Anahtarlar: **`HashMap<Integer, String>`**, **`put`**, **`get`**. `add` yalnız List ve Set içindir."
   ],
   "kod": "import java.util.HashMap;\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<Integer, String> sehirler = new HashMap<>();\n        sehirler.put(35, \"Izmir\");\n        sehirler.put(6, \"Ankara\");\n        System.out.println(sehirler.get(35));\n    }\n}",
   "out": "Izmir"
  },
  {
   "slot": 10,
   "id": "kk11",
   "q": "Bir **List** ve bir **HashSet** oluşturup ikisine de aynı kelimeyi iki kez ekleyiniz, eleman sayılarını yazdırınız.",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "ArrayList tanımı",
     "re": [
      "new\\s+(ArrayList|LinkedList)\\s*<"
     ],
     "w": 7
    },
    {
     "k": "HashSet tanımı",
     "re": [
      "new\\s+HashSet\\s*<"
     ],
     "w": 7
    },
    {
     "k": "add ile ekleme",
     "re": [
      "\\.add\\s*\\("
     ],
     "w": 4
    },
    {
     "k": "size ile sayı",
     "re": [
      "\\.size\\s*\\("
     ],
     "w": 2
    }
   ],
   "cevap": [
    "Sonuç listede 2, kümede 1 çıkar: **Set tekrarı kabul etmez**."
   ],
   "kod": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> liste = new ArrayList<>();\n        Set<String> kume = new HashSet<>();\n        liste.add(\"Java\"); liste.add(\"Java\");\n        kume.add(\"Java\");  kume.add(\"Java\");\n        System.out.println(liste.size() + \" \" + kume.size());\n    }\n}",
   "out": "2 1"
  },
  {
   "slot": 11,
   "id": "kk12",
   "q": "Bütün kitapları listeleyen bir Spring Boot **controller** sınıfı yazınız (`BookRepo` hazır).",
   "tur": "kod",
   "puan": 20,
   "keys": [
    {
     "k": "@RestController",
     "re": [
      "@(Rest)?Controller"
     ],
     "w": 7
    },
    {
     "k": "@GetMapping ve adres",
     "re": [
      "@(Get|Request)Mapping\\s*\\(\\s*\""
     ],
     "w": 7
    },
    {
     "k": "Repo'nun Spring'den alınması",
     "re": [
      "@Autowired",
      "private\\s+final\\s+BookRepo"
     ],
     "w": 2
    },
    {
     "k": "Metot kitapları döndürüyor",
     "re": [
      "findAll\\s*\\("
     ],
     "w": 4
    }
   ],
   "cevap": [
    "Anahtarlar işaretlerdir: sınıfın üstünde **`@RestController`**, metodun üstünde **`@GetMapping(\"/adres\")`**."
   ],
   "kod": "@RestController\npublic class BookController {\n    @Autowired\n    private BookRepo bookRepo;\n\n    @GetMapping(\"/getAllBooks\")\n    public List<Book> getAllBooks() {\n        return bookRepo.findAll();\n    }\n}",
   "out": null
  }
 ],
 "denemeler": [
  {
   "id": "final1",
   "title": "Final denemesi 1",
   "ids": [
    "fac1",
    "pol1",
    "kar1",
    "exc1",
    "spr1",
    "kk1",
    "kk7"
   ]
  },
  {
   "id": "final2",
   "title": "Final denemesi 2",
   "ids": [
    "obs1",
    "kap1",
    "abs1",
    "gen1",
    "uml1",
    "kk5",
    "kk8"
   ]
  },
  {
   "id": "final3",
   "title": "Final denemesi 3",
   "ids": [
    "str1",
    "kal1",
    "ara1",
    "kol1",
    "spr2",
    "kk4",
    "kk9"
   ]
  },
  {
   "id": "final4",
   "title": "Final denemesi 4",
   "ids": [
    "sin1",
    "soy1",
    "ara2",
    "exc2",
    "uml2",
    "kk2",
    "kk10"
   ]
  },
  {
   "id": "final5",
   "title": "Final denemesi 5",
   "ids": [
    "bui1",
    "ntp1",
    "abs2",
    "gen2",
    "kedi1",
    "kk3",
    "kk12"
   ]
  }
 ],
 "kalip": [
  {
   "tur": "desen",
   "slot": [
    12
   ]
  },
  {
   "tur": "anlat",
   "slot": [
    0,
    1,
    2,
    3,
    4
   ]
  },
  {
   "tur": "anlat",
   "slot": [
    5,
    6,
    7
   ]
  },
  {
   "tur": "anlat",
   "slot": [
    8,
    9,
    10
   ]
  },
  {
   "tur": "anlat",
   "slot": [
    7,
    11
   ]
  },
  {
   "tur": "kod",
   "slot": [
    1,
    2,
    4,
    5,
    6,
    7
   ]
  },
  {
   "tur": "kod",
   "slot": [
    8,
    9,
    10,
    11
   ]
  }
 ],
 "konu": {
  "kalitim": 1,
  "kapsulleme": 2,
  "soyutlama": 3,
  "polimorfizm": 4,
  "soyut": 5,
  "arayuz": 6,
  "karsilastirma": 7,
  "uml": 7,
  "kargo": 7,
  "generic": 8,
  "exception": 9,
  "koleksiyon": 10,
  "spring": 11,
  "desen": 12
 }
};
