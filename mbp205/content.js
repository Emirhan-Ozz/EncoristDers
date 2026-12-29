/* MBP205 Nesne Tabanlı Programlama II · konu özetleri. tools/build.py ile üretildi. */
window.COURSE = {
 "id": "mbp205",
 "lang": "java",
 "storeKey": "mbp205-best",
 "themeKey": "mbp205-theme",
 "points": {
  "mc": 5,
  "fill": 5,
  "code": 20
 },
 "randomBolum": [
  {
   "sec": "desen",
   "type": "mc",
   "alt": [
    "factory",
    "observer",
    "strategy",
    "singleton",
    "builder"
   ],
   "n": 4
  },
  {
   "sec": "tanim",
   "type": "mc",
   "topics": [
    "kalitim",
    "kapsulleme",
    "soyutlama",
    "polimorfizm",
    "soyut",
    "arayuz",
    "karsilastirma",
    "uml",
    "generic",
    "exception",
    "koleksiyon",
    "spring"
   ],
   "n": 8
  },
  {
   "sec": "kod",
   "type": "code",
   "topics": [
    "kalitim",
    "kapsulleme",
    "soyutlama",
    "polimorfizm",
    "soyut",
    "arayuz",
    "karsilastirma",
    "uml",
    "generic",
    "exception",
    "koleksiyon",
    "spring"
   ],
   "n": 2
  }
 ],
 "randomTitle": "Rastgele deneme",
 "randomDesc": "20 puan desen, 40 puan tanım, 40 puan kod. Az gördüğün sorular önce gelir.",
 "reviewTitle": "Konular",
 "reviewLead": "Başlığa dokun, konu açılsın. Örnekler derste yazdığımız kodlardan; hepsi derlenip çalıştırılarak kontrol edildi.",
 "testLead": "213 soru. Önce **Temel kurallar** testini çöz, sonra konu testleri ve karma denemelerle devam et.",
 "hocaTitle": "Buradan başla",
 "hocaNote": "Bütün konuların en temel kuralları, her soru anında kontrol edilir.",
 "codeDesc": "extends, implements, super, abstract ve @Override kalıplarını boşluk doldurarak tekrar et.",
 "trapsLead": "Sınavda en çok karıştırılan noktalar."
};
window.EXAM_FORMAT = [];
window.TRAPS = [
 {
  "t": "Overloading = **aynı sınıfta** aynı ad, farklı parametre. Overriding = **alt sınıfta** aynı imza, `@Override`.",
  "topic": "sinif"
 },
 {
  "t": "Yapıcının dönüş tipi yoktur, adı sınıfla aynıdır. `void` yazılırsa yapıcı olmaz.",
  "topic": "sinif"
 },
 {
  "t": "Java'da tek kalıtım: `extends` sonrası **bir** sınıf. Birden çok yetenek için arayüz.",
  "topic": "kalitim"
 },
 {
  "t": "`super(...)` yapıcının ilk satırında; `super.metot()` üst sınıfın sürümünü çağırır.",
  "topic": "kalitim"
 },
 {
  "t": "private alan alt sınıftan doğrudan erişilemez; getter/setter ya da protected gerekir.",
  "topic": "kapsulleme"
 },
 {
  "t": "UML erişim simgeleri: `+` public, `-` private, `#` protected.",
  "topic": "kapsulleme"
 },
 {
  "t": "Soyutlama = **ne** yaptığını göster, nasılını gizle. Kapsülleme = veriyi koru.",
  "topic": "soyutlama"
 },
 {
  "t": "Çağrılabilecek metotlar **referans tipine**, çalışacak sürüm **nesnenin tipine** göre.",
  "topic": "polimorfizm"
 },
 {
  "t": "`Hayvan h = new Kedi();` geçerli, `Kedi k = new Hayvan();` geçersiz.",
  "topic": "polimorfizm"
 },
 {
  "t": "Soyut sınıf: nesne yok, referans var, constructor **var**, normal + soyut metot karışık.",
  "topic": "soyut"
 },
 {
  "t": "Arayüz: nesne yok, referans var, constructor **yok**, alanlar sabit (final), her şey public.",
  "topic": "arayuz"
 },
 {
  "t": "Arayüzde gövdeli metot sadece `default` ve `private` olabilir.",
  "topic": "arayuz"
 },
 {
  "t": "Sıra: `class Kedi extends Hayvan implements A, B` (önce extends).",
  "topic": "arayuz"
 },
 {
  "t": "Kalıtım oku düz + boş üçgen, gerçekleşme oku kesikli + boş üçgen; elmas bütün tarafında.",
  "topic": "uml"
 },
 {
  "t": "Aggregation boş elmas (araba–tekerlek), composition dolu elmas (insan–kalp).",
  "topic": "uml"
 },
 {
  "t": "`throw` hatayı fırlatır (metodun içinde), `throws` haber verir (metodun başlığında).",
  "topic": "exception"
 },
 {
  "t": "`finally` hata olsa da olmasa da çalışır. `catch (Exception e)` en sona yazılır.",
  "topic": "exception"
 },
 {
  "t": "Generic'te ilkel tip olmaz: `Kutu<int>` değil `Kutu<Integer>`.",
  "topic": "generic"
 },
 {
  "t": "List tekrar kabul eder, Set etmez. Map'te aynı anahtara `put` eski değeri **günceller**.",
  "topic": "koleksiyon"
 },
 {
  "t": "List'e ve Set'e `add`, Map'e `put` ile eklenir.",
  "topic": "koleksiyon"
 },
 {
  "t": "Spring framework'tür; Spring Boot onu **hazır ayarlarla** ve gömülü Tomcat ile getirir.",
  "topic": "spring"
 },
 {
  "t": "MVC'de Model veri, View ekran, Controller ikisinin arasındaki aracıdır.",
  "topic": "spring"
 },
 {
  "t": "Factory **hangi nesnenin** üretileceğini seçer, Builder **tek nesneyi** adım adım kurar.",
  "topic": "desen"
 },
 {
  "t": "Factory, Singleton, Builder **yaratımsal**; Observer, Strategy **davranışsal**.",
  "topic": "desen"
 }
];
window.TOPICS = [
 {
  "id": "sinif",
  "title": "Sınıf, nesne, yapıcı ve aşırı yükleme",
  "src": "Hafta 1–3 · H2 Yarış, H3_1 Hayvan",
  "blocks": [
   {
    "t": "p",
    "text": "**Sınıf (class)** nesnelerin kalıbıdır: hangi **özellikleri** (alan, değişken) ve **metotları** (davranış) olacağını tanımlar. **Nesne (object)** bu kalıptan `new` ile üretilen somut örnektir."
   },
   {
    "t": "tip",
    "text": "Benzetme: sınıf kurabiye kalıbı, nesneler o kalıpla basılan kurabiyeler. `Tavsan` bir sınıf, `Tavsan t = new Tavsan();` ile oluşan `t` bir nesnedir."
   },
   {
    "t": "p",
    "text": "**Yapıcı (constructor):** nesne oluşturulurken bir kez çalışan, sınıfla **aynı adı taşıyan** ve **dönüş tipi olmayan** özel metot. Alanlara başlangıç değeri verir. Hiç yazılmazsa Java parametresiz varsayılan yapıcıyı kendisi ekler."
   },
   {
    "t": "p",
    "text": "**`this`** o anki nesneyi gösterir; parametre ile alan aynı adlıysa ayırır: `this.konum = konum;`"
   },
   {
    "t": "p",
    "text": "**Aşırı yükleme (overloading):** aynı sınıfta **aynı adlı** ama **parametre listesi farklı** (sayı ya da tip) metotlar/yapıcılar. Hangisinin çalışacağı derleme anında argümanlara bakılarak seçilir."
   },
   {
    "t": "code",
    "code": "class Hayvan {\n    public int konum;\n    public Hayvan() {            // parametresiz yapıcı\n        konum = 6;\n    }\n    public Hayvan(int konum) {   // aşırı yüklenmiş yapıcı\n        this.konum = konum;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan a = new Hayvan();\n        Hayvan b = new Hayvan(20);\n        System.out.println(a.konum + \" \" + b.konum);\n    }\n}",
    "out": "6 20"
   },
   {
    "t": "p",
    "text": "Hocanın **Tavşan–Kaplumbağa yarışı** (H2): her sınıfın `konum` alanı ve `kos()` metodu var; `Yaris` sınıfı iki nesneyi oluşturup `while (true)` ile 100'e ulaşana kadar koşturuyor. Sabit: `public final int PIST_UZUNLUGU = 100;`"
   },
   {
    "t": "trap",
    "text": "Yapıcının **dönüş tipi yoktur**, `void` bile yazılmaz. `public void Hayvan()` yazarsan yapıcı değil sıradan bir metot olur."
   },
   {
    "t": "trap",
    "text": "Aşırı yükleme (overloading) ≠ ezme (overriding). Overloading **aynı sınıfta farklı parametre**, overriding **alt sınıfta aynı imza**."
   }
  ]
 },
 {
  "id": "kalitim",
  "title": "Kalıtım (Inheritance)",
  "src": "Tahta: NTP'nin temelleri 1 · H3_1, H4_2",
  "blocks": [
   {
    "t": "p",
    "text": "**Kalıtım:** bir sınıfın (alt sınıf / child) başka bir sınıfın (üst sınıf / parent) özelliklerini ve metotlarını **miras alması**. Java'da `extends` ile yapılır. Ortak kod üst sınıfa yazılır, tekrar önlenir."
   },
   {
    "t": "p",
    "text": "İlişki **\"is-a\" (bir ... dır)** ilişkisidir: \"Tavşan **bir** Hayvandır\", \"Vampir **bir** Karakterdir\"."
   },
   {
    "t": "code",
    "code": "class Hayvan {\n    public int konum = 6;\n    public void kos() {\n        System.out.println(getClass().getName() + \" kosuyor\");\n    }\n}\nclass Kaplumbaga extends Hayvan { }      // hiçbir şey yazmadan kos() ve konum gelir\nclass Tavsan extends Hayvan {\n    @Override\n    public void kos() {\n        super.kos();                    // üst sınıftaki kos() çalışır\n        System.out.println(\"Tavsan zipladi!\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Kaplumbaga().kos();\n        Tavsan t = new Tavsan();\n        t.kos();\n        System.out.println(t.konum);\n    }\n}",
    "out": "Kaplumbaga kosuyor\nTavsan kosuyor\nTavsan zipladi!\n6"
   },
   {
    "t": "p",
    "text": "**Override (ezme):** alt sınıf, üst sınıftan gelen metodu **aynı imzayla** yeniden yazar. `@Override` etiketi derleyiciye \"bu bir ezme\" der; imza yanlışsa hata verir."
   },
   {
    "t": "p",
    "text": "**`super`** üst sınıfa erişir: `super.kos()` üst sınıfın metodunu çağırır, `super(isim)` üst sınıfın yapıcısını çağırır (yapıcının **ilk satırında** olmalı)."
   },
   {
    "t": "code",
    "code": "public class Vampir extends Karakter {\n    public Vampir() {\n        super(100, 60, 20, 20);   // can, saldırı, savunma, kritik\n    }\n}"
   },
   {
    "t": "svg",
    "svg": "<svg viewBox=\"0 0 560 285\" role=\"img\" aria-label=\"Tavsan ve Kaplumbaga Hayvan sınıfından kalıtım alır\"><g class=\"edge gen\"><polyline points=\"145,190 145,151 280,151 280,112\" fill=\"none\"/><polygon class=\"tri\" points=\"280,112 273.91,124.606 286.09,124.606\"/></g><g class=\"edge gen\"><polyline points=\"415,190 415,151 280,151 280,112\" fill=\"none\"/><polygon class=\"tri\" points=\"280,112 273.91,124.606 286.09,124.606\"/></g><g class=\"cls\"><rect x=\"195\" y=\"8\" width=\"170\" height=\"104\"/><text class=\"nm\" x=\"280\" y=\"25\">Hayvan</text><line x1=\"195\" y1=\"32\" x2=\"365\" y2=\"32\"/><text class=\"mb\" x=\"203\" y=\"50\">+ konum : int</text><line x1=\"195\" y1=\"55\" x2=\"365\" y2=\"55\"/><text class=\"mb\" x=\"203\" y=\"73\">+ Hayvan()</text><text class=\"mb\" x=\"203\" y=\"90\">+ Hayvan(konum : int)</text><text class=\"mb\" x=\"203\" y=\"107\">+ kos() : void</text></g><g class=\"cls\"><rect x=\"60\" y=\"190\" width=\"170\" height=\"70\"/><text class=\"nm\" x=\"145\" y=\"207\">Tavsan</text><line x1=\"60\" y1=\"214\" x2=\"230\" y2=\"214\"/><text class=\"mb\" x=\"68\" y=\"232\"></text><line x1=\"60\" y1=\"237\" x2=\"230\" y2=\"237\"/><text class=\"mb\" x=\"68\" y=\"255\">+ kos() : void</text></g><g class=\"cls\"><rect x=\"330\" y=\"190\" width=\"170\" height=\"70\"/><text class=\"nm\" x=\"415\" y=\"207\">Kaplumbaga</text><line x1=\"330\" y1=\"214\" x2=\"500\" y2=\"214\"/><text class=\"mb\" x=\"338\" y=\"232\"></text><line x1=\"330\" y1=\"237\" x2=\"500\" y2=\"237\"/><text class=\"mb\" x=\"338\" y=\"255\"></text></g></svg>",
    "cap": "UML'de kalıtım: alt sınıftan üst sınıfa **düz çizgi + içi boş üçgen** (tahtadaki ▷)."
   },
   {
    "t": "table",
    "head": [
     "Kural",
     "Açıklama"
    ],
    "rows": [
     [
      "Tek kalıtım",
      "Java'da bir sınıf **en fazla bir** sınıfı extends edebilir"
     ],
     [
      "Ne miras alınır?",
      "public ve protected üyeler; private alanlar alt sınıftan **doğrudan** erişilemez (getter/setter ile)"
     ],
     [
      "Yapıcılar",
      "Miras alınmaz; alt sınıf `super(...)` ile üst yapıcıyı çağırır"
     ],
     [
      "Object",
      "Her sınıf dolaylı olarak `Object` sınıfından türer"
     ]
    ]
   },
   {
    "t": "trap",
    "text": "Hocanın `Insan`/`Musteri` örneğinde `bakiye` private olduğu için `Musteri` içinde `this.bakiye += miktar` **yazılamaz**; `getBakiye()` ve `setBakiye()` kullanılır."
   },
   {
    "t": "tip",
    "text": "Sınavda örnek: `class Kedi extends Hayvan` + üst sınıftaki `kos()` metodunu `@Override` ile ezen kısa bir kod. \"is-a\" ilişkisini ve `super` kullanımını söyle."
   }
  ]
 },
 {
  "id": "kapsulleme",
  "title": "Kapsülleme (Encapsulation)",
  "src": "Tahta: NTP'nin temelleri 2 · H3_2 Banka",
  "blocks": [
   {
    "t": "p",
    "text": "**Kapsülleme:** bir sınıfın verisini (alanlarını) **dışarıdan doğrudan erişime kapatıp** (`private`), sadece kontrollü metotlarla (**getter / setter**) erişim vermek. Böylece veri yanlış değer almaz, iç yapı değişse dışarıdaki kod etkilenmez."
   },
   {
    "t": "table",
    "head": [
     "Erişim belirleyici",
     "UML",
     "Nereden erişilir?"
    ],
    "rows": [
     [
      "public",
      "+",
      "Her yerden"
     ],
     [
      "protected",
      "#",
      "Aynı paket + alt sınıflar"
     ],
     [
      "(default, yazılmazsa)",
      "~",
      "Sadece aynı paket"
     ],
     [
      "private",
      "−",
      "Sadece sınıfın kendi içinden"
     ]
    ]
   },
   {
    "t": "code",
    "code": "class Insan {\n    private int bakiye = 100;               // dışarıdan doğrudan erişilemez\n    public int getBakiye() {                // getter: okuma\n        return bakiye;\n    }\n    public void setBakiye(int bakiye) {     // setter: kontrollü yazma\n        if (bakiye >= 0) {\n            this.bakiye = bakiye;\n        }\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Insan m = new Insan();\n        m.setBakiye(-500);                  // reddedilir, bakiye negatif olamaz\n        System.out.println(m.getBakiye());\n        m.setBakiye(250);\n        System.out.println(m.getBakiye());\n        // m.bakiye = -500;  → derleme hatası: bakiye has private access\n    }\n}",
    "out": "100\n250"
   },
   {
    "t": "p",
    "text": "Hocanın banka örneğinde `musteriNoOlustur()` da **private**: müşteri numarasını sadece sınıf kendi üretir, dışarıdan değiştirilemez; sadece `getMusteriNo()` ile okunur (setter yok → salt okunur)."
   },
   {
    "t": "p",
    "text": "`protected` örneği (H4_1): `Insan` içindeki `protected String noOlustur()` metodunu alt sınıflar `Calisan` (\"C\" + 4 rakam) ve `Musteri` (\"M\" + 6 rakam) override ediyor."
   },
   {
    "t": "trap",
    "text": "Kapsülleme sadece \"private yazmak\" değildir: **private alan + public getter/setter + setter içinde kontrol** (ör. `if (bakiye >= 0)`) birlikte anlatılmalı."
   },
   {
    "t": "tip",
    "text": "Sınavda örnek: banka hesabı. `private int bakiye`, `getBakiye()`, negatif değeri reddeden `setBakiye()`, `paraCek()` içinde \"Yetersiz Bakiye!\" kontrolü."
   }
  ]
 },
 {
  "id": "soyutlama",
  "title": "Soyutlama (Abstraction)",
  "src": "Tahta: NTP'nin temelleri 3 · H3_2, H6",
  "blocks": [
   {
    "t": "p",
    "text": "**Soyutlama:** bir nesnenin **ne yaptığını** gösterip **nasıl yaptığını** gizlemek. Kullanıcı sadece gerekli işlemleri görür, gereksiz ayrıntılarla uğraşmaz."
   },
   {
    "t": "tip",
    "text": "Benzetme: arabayı sürerken direksiyon, gaz ve frenle ilgilenirsin; motorun içinde ne olduğunu bilmen gerekmez. ATM'de \"para çek\" düğmesine basarsın, bankanın bakiyeyi nasıl güncellediğini görmezsin."
   },
   {
    "t": "p",
    "text": "Hocanın banka örneği (H3_2): `Main` sadece `m.paraCek(50)` ve `m.paraEkle(1000)` çağırır. Bakiyenin kontrol edilmesi, `getBakiye()`/`setBakiye()` çağrıları `Musteri` sınıfının içinde gizlidir."
   },
   {
    "t": "code",
    "code": "class Musteri {\n    private int bakiye = 100;\n    public void paraEkle(int miktar) {\n        if (miktar > 0) bakiye += miktar;\n    }\n    public void paraCek(int miktar) {\n        if (miktar <= bakiye) bakiye -= miktar;\n        else System.out.println(\"Yetersiz Bakiye!\");\n    }\n    public int getBakiye() { return bakiye; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Musteri m = new Musteri();\n        m.paraCek(50);\n        m.paraEkle(1000);\n        m.paraCek(5000);\n        System.out.println(m.getBakiye());\n    }\n}",
    "out": "Yetersiz Bakiye!\n1050"
   },
   {
    "t": "p",
    "text": "Java'da soyutlama iki araçla yapılır: **soyut sınıf** (`abstract class`, kısmi soyutlama) ve **arayüz** (`interface`, tam soyutlama). İkisinde de \"ne yapılacağı\" (metot imzası) verilir, \"nasıl\" alt sınıfa bırakılır."
   },
   {
    "t": "code",
    "code": "abstract class Hayvan {\n    public abstract void kos();       // NE: her hayvan koşar\n}\nclass Kedi extends Hayvan {\n    @Override\n    public void kos() {               // NASIL: kediye özel\n        System.out.println(\"Kedi kosuyor!\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan h = new Kedi();\n        h.kos();\n    }\n}",
    "out": "Kedi kosuyor!"
   },
   {
    "t": "table",
    "head": [
     "Soyutlama",
     "Kapsülleme"
    ],
    "rows": [
     [
      "Tasarım düzeyi: **ne** yapılacağını öne çıkarır",
      "Uygulama düzeyi: veriyi **korur**"
     ],
     [
      "abstract class ve interface ile",
      "private + getter/setter ile"
     ],
     [
      "Karmaşıklığı gizler",
      "Veriye erişimi kontrol eder"
     ]
    ]
   },
   {
    "t": "trap",
    "text": "Soyutlama ile kapsülleme sık karıştırılır: soyutlama \"gereksiz ayrıntıyı **gösterme**\", kapsülleme \"veriye **dokundurma**\". Hoca ikisini aynı banka örneğinde anlattı; cevapta farkı söyle."
   }
  ]
 },
 {
  "id": "polimorfizm",
  "title": "Çok biçimlilik (Polymorphism)",
  "src": "Tahta: NTP'nin temelleri 4 · H4_1, H5",
  "blocks": [
   {
    "t": "p",
    "text": "**Çok biçimlilik:** aynı türden bir referansın (ya da aynı metot çağrısının) **farklı nesnelerde farklı davranması**. Üst sınıf tipindeki değişken, alt sınıf nesnesini tutabilir."
   },
   {
    "t": "code",
    "code": "Hayvan h = new Kedi();                 // tahtadaki örnek: üst tip referans, alt tip nesne\nArrayList<Hayvan> liste = new ArrayList<>();\nliste.add(new Kedi());\nliste.add(new Kopek());"
   },
   {
    "t": "p",
    "text": "Hocanın örneği (H4_1): `Insan` tipindeki değişkenler hem `Calisan` hem `Musteri` tutar. `bilgiGoster()` aynı çağrı, ama `noOlustur()` her alt sınıfta farklı override edildiği için numara biri \"C…\", diğeri \"M…\" ile başlar."
   },
   {
    "t": "code",
    "code": "import java.util.ArrayList;\n\nclass Insan {\n    public String tur() { return \"Insan\"; }\n}\nclass Calisan extends Insan {\n    @Override public String tur() { return \"Calisan\"; }\n}\nclass Musteri extends Insan {\n    @Override public String tur() { return \"Musteri\"; }\n    public void bakiyeGoster() { System.out.println(\"Bakiye: 500 TL\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Insan> insanlar = new ArrayList<>();\n        insanlar.add(new Calisan());\n        insanlar.add(new Musteri());\n        for (Insan i : insanlar) {\n            System.out.println(i.tur());     // her nesne kendi sürümünü çalıştırır\n        }\n        Insan insan2 = new Musteri();\n        // insan2.bakiyeGoster();  → derleme hatası: Insan tipinde bu metot yok\n    }\n}",
    "out": "Calisan\nMusteri"
   },
   {
    "t": "table",
    "head": [
     "Kural",
     "Açıklama"
    ],
    "rows": [
     [
      "Hangi metotlar çağrılabilir?",
      "**Referansın tipine** bakılır: `Insan insan2 = new Musteri();` ile `bakiyeGoster()` çağrılamaz (hocanın notu: \"çağıramazsınız!\")"
     ],
     [
      "Hangi sürüm çalışır?",
      "**Nesnenin gerçek tipine** bakılır: override edilmişse alt sınıfın metodu çalışır (çalışma zamanı, dinamik bağlama)"
     ],
     [
      "Tersi olmaz",
      "`Kedi k = new Hayvan();` derleme hatası: her hayvan kedi değildir"
     ]
    ]
   },
   {
    "t": "p",
    "text": "Oyun projesinde (H5): `ArrayList<Karakter>` içine Vampir, Elf, Ejderha... konuyor; `liste.get(i).bilgiGoster()` her karakterin kendi ASCII resmini çiziyor, sonra `super.bilgiGoster()` ile ortak bilgileri yazıyor. `saldir(Karakter dusman)` parametresi de çok biçimli: her karakter tipini kabul eder."
   },
   {
    "t": "table",
    "head": [
     "Tür",
     "Ne zaman?",
     "Örnek"
    ],
    "rows": [
     [
      "Derleme zamanı (statik)",
      "Aşırı yükleme (overloading)",
      "`Hayvan()` ve `Hayvan(int konum)`"
     ],
     [
      "Çalışma zamanı (dinamik)",
      "Ezme (overriding) + üst tip referans",
      "`Hayvan h = new Kedi(); h.kos();`"
     ]
    ]
   },
   {
    "t": "tip",
    "text": "Sınavda örnek: `Hayvan h = new Kedi();` ve `ArrayList<Hayvan>` içine farklı hayvanlar koyup döngüde `ses()` çağırmak. Her biri farklı ses çıkarır → çok biçimlilik."
   }
  ]
 },
 {
  "id": "soyut",
  "title": "Soyut sınıf (Abstract Class)",
  "src": "Tahta: Sınıf çeşitleri 1 · H6",
  "blocks": [
   {
    "t": "p",
    "text": "**Soyut sınıf:** kendisinden **nesne üretilmeyen**, sadece başka sınıflara **üst sınıf (şablon)** olmak için yazılan sınıf. `public abstract class ...` ile tanımlanır."
   },
   {
    "t": "table",
    "head": [
     "Tahtadaki madde",
     "Anlamı"
    ],
    "rows": [
     [
      "Nesne üretilmez",
      "`new Hayvan(\"x\")` derleme hatası verir"
     ],
     [
      "Referans olabilir",
      "`Hayvan h = new Kedi(\"Tekir\");` geçerli"
     ],
     [
      "extends ile kullanılır",
      "`class Kedi extends Hayvan`"
     ],
     [
      "Bir sınıfın max bir üst sınıfı olabilir",
      "extends tek: bir sınıf iki soyut sınıftan türeyemez"
     ],
     [
      "Soyut metot içerebilir",
      "gövdesiz `public abstract void kos();` alt sınıf **zorunlu** olarak yazar"
     ],
     [
      "Normal metot da içerebilir",
      "`bilgiGoster()` gibi gövdeli metotlar olabilir"
     ],
     [
      "Kapsülleme kullanılabilir",
      "`private String isim;` gibi private alanlar olabilir"
     ],
     [
      "Constructor var",
      "`public Hayvan(String isim)`; alt sınıf `super(isim)` ile çağırır"
     ]
    ]
   },
   {
    "t": "code",
    "code": "abstract class Hayvan {\n    private String isim;                       // kapsülleme\n    public Hayvan(String isim) {               // yapıcı var\n        this.isim = isim;\n    }\n    public void bilgiGoster() {                // normal metot\n        System.out.println(\"Isim : \" + isim);\n    }\n    public abstract void kos();                // soyut metot: gövdesi yok\n}\nclass Kedi extends Hayvan {\n    public Kedi(String isim) { super(isim); }\n    @Override\n    public void kos() { System.out.println(\"Kedi kosuyor!\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hayvan h = new Kedi(\"Tekir\");          // referans olabilir\n        // Hayvan x = new Hayvan(\"Pamuk\");     → hata: Hayvan is abstract\n        h.bilgiGoster();\n        h.kos();\n    }\n}",
    "out": "Isim : Tekir\nKedi kosuyor!"
   },
   {
    "t": "trap",
    "text": "Bir sınıfta **tek bir** soyut metot bile varsa sınıf `abstract` olmak zorundadır. Soyut sınıftan türeyen sınıf, soyut metotların **hepsini** yazmazsa o da abstract olmalıdır."
   },
   {
    "t": "trap",
    "text": "Soyut metodun **gövdesi yoktur**, noktalı virgülle biter: `public abstract void kos();` Süslü parantez açılırsa hata."
   },
   {
    "t": "p",
    "text": "UML'de soyut sınıfın adı **italik** yazılır ya da üstüne `«abstract»` konur; soyut metotlar da italiktir."
   },
   {
    "t": "tip",
    "text": "Ne zaman? Alt sınıflar arasında **ortak kod ve ortak alan** varsa (isim, yaş, bilgiGoster) ama bazı davranışlar her alt sınıfta farklıysa (kos, sesCikar)."
   }
  ]
 },
 {
  "id": "arayuz",
  "title": "Arayüz (Interface)",
  "src": "Tahta: Sınıf çeşitleri 2 · H6",
  "blocks": [
   {
    "t": "p",
    "text": "**Arayüz:** bir sınıfın **ne yapabileceğini** söyleyen sözleşme (yetenek listesi). `public interface ...` ile tanımlanır, sınıflar `implements` ile uygular. Adları genelde yetenek bildirir: `YemekYiyebilir`, `Uyuyabilir`, `Kosabilir`."
   },
   {
    "t": "table",
    "head": [
     "Tahtadaki madde",
     "Anlamı"
    ],
    "rows": [
     [
      "Nesne yok",
      "`new YemekYiyebilir()` yazılamaz"
     ],
     [
      "Referans var",
      "`YemekYiyebilir y = new Kedi(\"Pamuk\");` geçerli"
     ],
     [
      "implements ile kullanılır",
      "`class Kedi implements YemekYiyebilir`"
     ],
     [
      "Bir sınıfın sınırsız arayüzü olabilir",
      "`implements Kosabilir, SesCikarabilir, Surunebilir` (virgülle)"
     ],
     [
      "Tüm metotları soyuttur",
      "Gövdesiz metotlar; `public abstract` yazılmasa da öyledir"
     ],
     [
      "↳ private ve default normal metot yazılabilir",
      "Java 8+ `default`, Java 9+ `private` gövdeli metotlar"
     ],
     [
      "Her şey public",
      "Metotlar ve alanlar otomatik public"
     ],
     [
      "Özellikler SABİT (final)",
      "Alanlar otomatik `public static final`: `int YAS = 5;` değiştirilemez"
     ],
     [
      "Constructor yok",
      "Nesne üretilmediği için yapıcı da yok"
     ]
    ]
   },
   {
    "t": "code",
    "code": "interface YemekYiyebilir {\n    int YAS = 5;                   // = public static final int YAS = 5;\n    String RENK = \"Beyaz\";\n    void cigneme();                // = public abstract void cigneme();\n    void yutma();\n    private void yardimci() {      // sadece default metotlar içinde kullanılır\n        System.out.println(\"Private metot kullanildi\");\n    }\n    default void istisna() {       // gövdeli default metot\n        System.out.println(\"Bu bir default metot\");\n        yardimci();\n    }\n}\ninterface Uyuyabilir {\n    void uyu();\n}\nabstract class Hayvan {\n    public abstract void kos();\n}\nclass Kedi extends Hayvan implements YemekYiyebilir, Uyuyabilir {\n    @Override public void kos()     { System.out.println(\"Kedi kosuyor!\"); }\n    @Override public void cigneme() { System.out.println(\"Kedi cigniyor\"); }\n    @Override public void yutma()   { System.out.println(\"Kedi yutuyor\"); }\n    @Override public void uyu()     { System.out.println(\"Kedi uyuyor\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        YemekYiyebilir y = new Kedi();   // arayüz tipinde referans\n        y.cigneme();\n        y.istisna();\n        System.out.println(YemekYiyebilir.YAS);\n    }\n}",
    "out": "Kedi cigniyor\nBu bir default metot\nPrivate metot kullanildi\n5"
   },
   {
    "t": "svg",
    "svg": "<svg viewBox=\"0 0 560 375\" role=\"img\" aria-label=\"Kedi Hayvan soyut sınıfından kalıtım alır, YemekYiyebilir ve Uyuyabilir arayüzlerini uygular\"><g class=\"edge gen\"><polyline points=\"240,245 240,194 103,194 103,143\" fill=\"none\"/><polygon class=\"tri\" points=\"103,143 96.9105,155.606 109.09,155.606\"/></g><g class=\"edge real\"><polyline class=\"dash\" points=\"295,245 295,126\" fill=\"none\"/><polygon class=\"tri\" points=\"295,126 288.91,138.606 301.09,138.606\"/></g><g class=\"edge real\"><polyline class=\"dash\" points=\"350,245 350,168.5 468,168.5 468,92\" fill=\"none\"/><polygon class=\"tri\" points=\"468,92 461.91,104.606 474.09,104.606\"/></g><g class=\"cls\"><rect x=\"18\" y=\"8\" width=\"170\" height=\"135\"/><text class=\"st\" x=\"103\" y=\"21\">«abstract»</text><text class=\"nm it\" x=\"103\" y=\"38\">Hayvan</text><line x1=\"18\" y1=\"46\" x2=\"188\" y2=\"46\"/><text class=\"mb\" x=\"26\" y=\"64\">+ yas : int</text><text class=\"mb\" x=\"26\" y=\"81\">- isim : String</text><line x1=\"18\" y1=\"86\" x2=\"188\" y2=\"86\"/><text class=\"mb\" x=\"26\" y=\"104\">+ Hayvan(isim : String)</text><text class=\"mb\" x=\"26\" y=\"121\">+ bilgiGoster() : void</text><text class=\"mb it\" x=\"26\" y=\"138\">+ kos() : void</text></g><g class=\"cls\"><rect x=\"210\" y=\"8\" width=\"170\" height=\"118\"/><text class=\"st\" x=\"295\" y=\"21\">«interface»</text><text class=\"nm\" x=\"295\" y=\"38\">YemekYiyebilir</text><line x1=\"210\" y1=\"46\" x2=\"380\" y2=\"46\"/><text class=\"mb\" x=\"218\" y=\"64\">+ YAS : int = 5</text><text class=\"mb\" x=\"218\" y=\"81\">+ RENK : String</text><line x1=\"210\" y1=\"86\" x2=\"380\" y2=\"86\"/><text class=\"mb it\" x=\"218\" y=\"104\">+ cigneme() : void</text><text class=\"mb it\" x=\"218\" y=\"121\">+ yutma() : void</text></g><g class=\"cls\"><rect x=\"398\" y=\"8\" width=\"140\" height=\"84\"/><text class=\"st\" x=\"468\" y=\"21\">«interface»</text><text class=\"nm\" x=\"468\" y=\"38\">Uyuyabilir</text><line x1=\"398\" y1=\"46\" x2=\"538\" y2=\"46\"/><text class=\"mb\" x=\"406\" y=\"64\"></text><line x1=\"398\" y1=\"69\" x2=\"538\" y2=\"69\"/><text class=\"mb\" x=\"406\" y=\"87\"></text></g><g class=\"cls\"><rect x=\"210\" y=\"245\" width=\"170\" height=\"121\"/><text class=\"nm\" x=\"295\" y=\"262\">Kedi</text><line x1=\"210\" y1=\"269\" x2=\"380\" y2=\"269\"/><text class=\"mb\" x=\"218\" y=\"287\"></text><line x1=\"210\" y1=\"292\" x2=\"380\" y2=\"292\"/><text class=\"mb\" x=\"218\" y=\"310\">+ Kedi(isim : String)</text><text class=\"mb\" x=\"218\" y=\"327\">+ kos() : void</text><text class=\"mb\" x=\"218\" y=\"344\">+ cigneme() : void</text><text class=\"mb\" x=\"218\" y=\"361\">+ yutma() : void</text></g></svg>",
    "cap": "Kedi: soyut Hayvan'dan **kalıtım** (düz çizgi), iki arayüzü **gerçekleştirme** (kesikli çizgi). Arayüz `«interface»`, soyut sınıf italik."
   },
   {
    "t": "p",
    "text": "Tahtanın en üstündeki satır tam bunu anlatır: **`Kedi extends Hayvan implements Kosabilir, SesCikarabilir, Surunebilir`**: tek üst sınıf, birden çok arayüz."
   },
   {
    "t": "trap",
    "text": "Arayüzdeki alan **sabittir**: `YemekYiyebilir.YAS = 10;` derleme hatası verir (final)."
   },
   {
    "t": "trap",
    "text": "Sıra önemli: önce `extends`, sonra `implements`. `class Kedi implements A extends Hayvan` hatalıdır."
   }
  ]
 },
 {
  "id": "karsilastirma",
  "title": "Soyut sınıf mı, arayüz mü?",
  "src": "Tahta: Sınıf çeşitleri (iki sütun)",
  "blocks": [
   {
    "t": "table",
    "head": [
     "",
     "Soyut sınıf",
     "Arayüz"
    ],
    "rows": [
     [
      "Tanım",
      "`abstract class`",
      "`interface`"
     ],
     [
      "Kullanım",
      "`extends`",
      "`implements`"
     ],
     [
      "Nesne üretilir mi?",
      "Hayır",
      "Hayır"
     ],
     [
      "Referans olur mu?",
      "Evet",
      "Evet"
     ],
     [
      "Kaç tane?",
      "Bir sınıfın **en fazla bir** üst sınıfı",
      "Bir sınıf **sınırsız** arayüz uygular"
     ],
     [
      "Metotlar",
      "Soyut + normal metot karışık",
      "Hepsi soyut (istisna: private ve default)"
     ],
     [
      "Alanlar",
      "Her türlü alan, private olabilir",
      "Sadece sabit (`public static final`)"
     ],
     [
      "Erişim",
      "public / private / protected",
      "Her şey public"
     ],
     [
      "Constructor",
      "Var",
      "Yok"
     ],
     [
      "İlişki",
      "\"is-a\": Kedi **bir** Hayvandır",
      "\"can-do\": Kedi yemek **yiyebilir**"
     ],
     [
      "UML",
      "İtalik ad / «abstract», düz çizgi + boş üçgen",
      "«interface», kesikli çizgi + boş üçgen"
     ]
    ]
   },
   {
    "t": "tip",
    "text": "Karar: alt sınıflar **ortak alan ve kod** paylaşıyorsa soyut sınıf; farklı türden sınıflara **ortak bir yetenek** kazandırılacaksa arayüz. Örn. hem `Kedi` hem `Robot` `Kosabilir` olabilir ama Robot bir Hayvan değildir."
   },
   {
    "t": "p",
    "text": "Java'da çoklu kalıtım sınıflarla yapılamaz, **arayüzlerle** sağlanır."
   }
  ]
 },
 {
  "id": "uml",
  "title": "UML sınıf diyagramları",
  "src": "UML_Diagram_1 sunumu · tahtadaki kutu",
  "blocks": [
   {
    "t": "p",
    "text": "**UML (Unified Modeling Language):** bir sistemin tasarımını görselleştirmek için kullanılan genel amaçlı **modelleme dili**. Yazılı (programlama) dili değildir; 1995'te standart yaklaşım için geliştirildi. **Sınıf diyagramı** yazılımdaki sınıfları ve aralarındaki ilişkileri, programlama dilinden bağımsız gösterir."
   },
   {
    "t": "svg",
    "svg": "<svg viewBox=\"0 0 560 150\" role=\"img\" aria-label=\"Hayvan sınıf kutusu\"><g class=\"cls\"><rect x=\"150\" y=\"8\" width=\"260\" height=\"121\"/><text class=\"nm\" x=\"280\" y=\"25\">Hayvan</text><line x1=\"150\" y1=\"32\" x2=\"410\" y2=\"32\"/><text class=\"mb\" x=\"158\" y=\"50\">- isim : String</text><text class=\"mb\" x=\"158\" y=\"67\">- id : int</text><text class=\"mb\" x=\"158\" y=\"84\">- yas : int</text><line x1=\"150\" y1=\"89\" x2=\"410\" y2=\"89\"/><text class=\"mb\" x=\"158\" y=\"107\">+ setIsim(isim : String) : void</text><text class=\"mb\" x=\"158\" y=\"124\">+ ye() : int</text></g></svg>",
    "cap": "Kutu üç bölüm: **ad** · **özellikler** · **metotlar**. Önce erişim (+ − #), sonra ad, `:` ve tip."
   },
   {
    "t": "ul",
    "items": [
     "En üstte sınıf adı. Soyut sınıfsa **italik** ya da `«abstract»`, arayüzse `«interface»`.",
     "Her özellik/metodun önünde erişim: `+` public, `-` private, `#` protected.",
     "Ardından `:` ile tip: `-name : string`, `+eat() : int`."
    ]
   },
   {
    "t": "p",
    "text": "**İlişkiler:** sınıflar tek başına anlam taşımaz, önemli olan aralarındaki ilişki."
   },
   {
    "t": "svg",
    "svg": "<svg viewBox=\"0 0 560 196\" role=\"img\" aria-label=\"UML ilişki okları\"><g class=\"edge\"><polyline points=\"16,20 130,20\" fill=\"none\"/><polygon class=\"tri\" points=\"144,20 130,13 130,27\"/><polyline class=\"dash\" points=\"16,58 130,58\" fill=\"none\"/><polygon class=\"tri\" points=\"144,58 130,51 130,65\"/><polyline points=\"16,96 142,96\" fill=\"none\"/><polyline points=\"132,90 144,96 132,102\" fill=\"none\"/><polyline points=\"16,134 124,134\" fill=\"none\"/><polygon class=\"dia\" points=\"144,134 134,128 124,134 134,140\"/><polyline points=\"16,172 124,172\" fill=\"none\"/><polygon class=\"diaf\" points=\"144,172 134,166 124,172 134,178\"/></g><text class=\"lgl\" x=\"160\" y=\"24\"><tspan font-weight=\"700\">Kalıtım</tspan> · düz çizgi + içi boş üçgen · extends</text><text class=\"lgl\" x=\"160\" y=\"62\"><tspan font-weight=\"700\">Gerçekleşme</tspan> · kesikli çizgi + boş üçgen · implements</text><text class=\"lgl\" x=\"160\" y=\"100\"><tspan font-weight=\"700\">Bağlantı</tspan> · düz çizgi + açık ok · has-a</text><text class=\"lgl\" x=\"160\" y=\"138\"><tspan font-weight=\"700\">Aggregation</tspan> · içi boş elmas · zayıf parça</text><text class=\"lgl\" x=\"160\" y=\"176\"><tspan font-weight=\"700\">Composition</tspan> · içi dolu elmas · güçlü parça</text></svg>",
    "cap": "İlişki türleri ve okları."
   },
   {
    "t": "table",
    "head": [
     "İlişki",
     "Okunuş",
     "Java",
     "Örnek"
    ],
    "rows": [
     [
      "Generalization / Inheritance (kalıtım)",
      "\"is-a\": Kaplumbağa **bir** Hayvandır",
      "`extends`",
      "Tavsan → Hayvan"
     ],
     [
      "Realization / Implementation (gerçekleşme)",
      "Sınıf arayüzü uygular; **kesikli** çizgi",
      "`implements`",
      "Kedi ⇢ YemekYiyebilir"
     ],
     [
      "Association (bağlantı)",
      "\"has-a\": sahiplik; en çok kullanılan",
      "Sınıf içinde başka sınıf tipinde alan",
      "Karakter → Random"
     ],
     [
      "Aggregation (zayıf parça)",
      "Parça bütün olmadan yaşayabilir",
      "Alan dışarıdan verilir",
      "Araba ◇ Tekerlek"
     ],
     [
      "Composition (güçlü parça)",
      "Bütün yok olunca parça da yok olur",
      "Alan sınıf içinde oluşturulur",
      "İnsan ◆ Kalp"
     ]
    ]
   },
   {
    "t": "svg",
    "svg": "<svg viewBox=\"0 0 560 150\" role=\"img\" aria-label=\"Karakter bir Random nesnesine sahiptir\"><g class=\"edge assoc\"><polyline points=\"260,68.5 375,68\" fill=\"none\"/><polyline points=\"365.324,62.7683 375,68 365.37,73.3156\" fill=\"none\"/><text class=\"mul\" x=\"359\" y=\"62\">1</text><text class=\"rl\" x=\"317.5\" y=\"68.25\">has-a</text></g><g class=\"cls\"><rect x=\"10\" y=\"8\" width=\"250\" height=\"121\"/><text class=\"nm\" x=\"135\" y=\"25\">Karakter</text><line x1=\"10\" y1=\"32\" x2=\"260\" y2=\"32\"/><text class=\"mb\" x=\"18\" y=\"50\">- can : int</text><text class=\"mb\" x=\"18\" y=\"67\">- saldiriGucu : int</text><text class=\"mb\" x=\"18\" y=\"84\">- r : Random</text><line x1=\"10\" y1=\"89\" x2=\"260\" y2=\"89\"/><text class=\"mb\" x=\"18\" y=\"107\">+ saldir(dusman : Karakter) : void</text><text class=\"mb\" x=\"18\" y=\"124\">- savun() : int</text></g><g class=\"cls\"><rect x=\"375\" y=\"33\" width=\"180\" height=\"70\"/><text class=\"nm\" x=\"465\" y=\"50\">Random</text><line x1=\"375\" y1=\"57\" x2=\"555\" y2=\"57\"/><text class=\"mb\" x=\"383\" y=\"75\"></text><line x1=\"375\" y1=\"80\" x2=\"555\" y2=\"80\"/><text class=\"mb\" x=\"383\" y=\"98\">+ nextInt(a, b) : int</text></g></svg>",
    "cap": "Tahtadaki kutu: bir sınıfın içinde `Random r = new Random();` varsa o sınıf Random'a **sahiptir**; ok sahip olandan Random'a çizilir, uca çokluk yazılır."
   },
   {
    "t": "table",
    "head": [
     "Çokluk",
     "Anlamı"
    ],
    "rows": [
     [
      "0",
      "hiç"
     ],
     [
      "0..1",
      "sıfır ya da bir"
     ],
     [
      "1 (1..1)",
      "tam olarak bir"
     ],
     [
      "0..* / *",
      "sıfır ya da daha fazla"
     ],
     [
      "1..*",
      "bir ya da daha fazla"
     ]
    ]
   },
   {
    "t": "svg",
    "svg": "<svg viewBox=\"0 0 560 215\" role=\"img\" aria-label=\"Öğrenci–Ders çoka çok, İnsan–Adres bire bir bağlantı\"><g class=\"edge assoc\"><polyline points=\"160,45 400,45\" fill=\"none\"/><polyline points=\"390.347,39.7263 400,45 390.347,50.2737\" fill=\"none\"/><text class=\"mul\" x=\"174\" y=\"39\">0..*</text><text class=\"mul\" x=\"384\" y=\"39\">0..*</text><text class=\"rl\" x=\"280\" y=\"37\">kaydolur</text></g><g class=\"edge assoc\"><polyline points=\"160,155 400,155\" fill=\"none\"/><polyline points=\"390.347,149.726 400,155 390.347,160.274\" fill=\"none\"/><text class=\"mul\" x=\"384\" y=\"149\">1</text><text class=\"rl\" x=\"280\" y=\"147\">sahiptir</text></g><g class=\"cls\"><rect x=\"10\" y=\"10\" width=\"150\" height=\"70\"/><text class=\"nm\" x=\"85\" y=\"27\">Ogrenci</text><line x1=\"10\" y1=\"34\" x2=\"160\" y2=\"34\"/><text class=\"mb\" x=\"18\" y=\"52\">- ad : String</text><line x1=\"10\" y1=\"57\" x2=\"160\" y2=\"57\"/><text class=\"mb\" x=\"18\" y=\"75\"></text></g><g class=\"cls\"><rect x=\"400\" y=\"10\" width=\"150\" height=\"70\"/><text class=\"nm\" x=\"475\" y=\"27\">Ders</text><line x1=\"400\" y1=\"34\" x2=\"550\" y2=\"34\"/><text class=\"mb\" x=\"408\" y=\"52\">- kod : String</text><line x1=\"400\" y1=\"57\" x2=\"550\" y2=\"57\"/><text class=\"mb\" x=\"408\" y=\"75\"></text></g><g class=\"cls\"><rect x=\"10\" y=\"120\" width=\"150\" height=\"70\"/><text class=\"nm\" x=\"85\" y=\"137\">Insan</text><line x1=\"10\" y1=\"144\" x2=\"160\" y2=\"144\"/><text class=\"mb\" x=\"18\" y=\"162\">- adres : Adres</text><line x1=\"10\" y1=\"167\" x2=\"160\" y2=\"167\"/><text class=\"mb\" x=\"18\" y=\"185\"></text></g><g class=\"cls\"><rect x=\"400\" y=\"120\" width=\"150\" height=\"70\"/><text class=\"nm\" x=\"475\" y=\"137\">Adres</text><line x1=\"400\" y1=\"144\" x2=\"550\" y2=\"144\"/><text class=\"mb\" x=\"408\" y=\"162\">- sehir : String</text><line x1=\"400\" y1=\"167\" x2=\"550\" y2=\"167\"/><text class=\"mb\" x=\"408\" y=\"185\"></text></g></svg>",
    "cap": "\"Öğrenci 0 ya da sonsuz derse kaydolabilir, derste 0 ya da sonsuz öğrenci olabilir.\" Her derste en az bir öğrenci olacaksa öğrenci tarafı 1..* olur. İnsan bir adrese sahiptir (Person içinde Adres tipinde alan)."
   },
   {
    "t": "svg",
    "svg": "<svg viewBox=\"0 0 560 200\" role=\"img\" aria-label=\"Aggregation: Araba–Tekerlek, Composition: İnsan–Kalp\"><g class=\"edge agg\"><polyline points=\"400,45 160,45\" fill=\"none\"/><polygon class=\"dia\" points=\"160,45 168.776,49.7943 179,45 168.776,40.2057\"/><text class=\"mul\" x=\"386\" y=\"39\">4</text><text class=\"rl\" x=\"280\" y=\"37\">aggregation (zayıf)</text></g><g class=\"edge comp\"><polyline points=\"400,150 160,150\" fill=\"none\"/><polygon class=\"diaf\" points=\"160,150 168.776,154.794 179,150 168.776,145.206\"/><text class=\"mul\" x=\"386\" y=\"144\">1</text><text class=\"rl\" x=\"280\" y=\"142\">composition (güçlü)</text></g><g class=\"cls\"><rect x=\"10\" y=\"10\" width=\"150\" height=\"70\"/><text class=\"nm\" x=\"85\" y=\"27\">Araba</text><line x1=\"10\" y1=\"34\" x2=\"160\" y2=\"34\"/><text class=\"mb\" x=\"18\" y=\"52\"></text><line x1=\"10\" y1=\"57\" x2=\"160\" y2=\"57\"/><text class=\"mb\" x=\"18\" y=\"75\"></text></g><g class=\"cls\"><rect x=\"400\" y=\"10\" width=\"150\" height=\"70\"/><text class=\"nm\" x=\"475\" y=\"27\">Tekerlek</text><line x1=\"400\" y1=\"34\" x2=\"550\" y2=\"34\"/><text class=\"mb\" x=\"408\" y=\"52\"></text><line x1=\"400\" y1=\"57\" x2=\"550\" y2=\"57\"/><text class=\"mb\" x=\"408\" y=\"75\"></text></g><g class=\"cls\"><rect x=\"10\" y=\"115\" width=\"150\" height=\"70\"/><text class=\"nm\" x=\"85\" y=\"132\">Insan</text><line x1=\"10\" y1=\"139\" x2=\"160\" y2=\"139\"/><text class=\"mb\" x=\"18\" y=\"157\"></text><line x1=\"10\" y1=\"162\" x2=\"160\" y2=\"162\"/><text class=\"mb\" x=\"18\" y=\"180\"></text></g><g class=\"cls\"><rect x=\"400\" y=\"115\" width=\"150\" height=\"70\"/><text class=\"nm\" x=\"475\" y=\"132\">Kalp</text><line x1=\"400\" y1=\"139\" x2=\"550\" y2=\"139\"/><text class=\"mb\" x=\"408\" y=\"157\"></text><line x1=\"400\" y1=\"162\" x2=\"550\" y2=\"162\"/><text class=\"mb\" x=\"408\" y=\"180\"></text></g></svg>",
    "cap": "Aggregation: tekerlek arabanın parçası ama araba yok olunca tekerlek yaşar. Composition: kalp insanın parçası, insan yok olunca kalp de yok olur. Elmas **bütün** tarafındadır."
   },
   {
    "t": "p",
    "text": "**Reflexive (dönüşlü) bağlantı:** sınıfın kendisiyle ilişkisi. Bir `Dizin` 0..* alt dizine ve 0..1 üst dizine sahip olabilir."
   },
   {
    "t": "trap",
    "text": "Sunumda başlıklar ters yazılmış: tek yönlü (uni-directional) ok **tek uçta**, çift yönlü (bi-directional) ilişkide iki sınıf birbirini bilir. Sınavda kavramı doğru açıkla."
   },
   {
    "t": "tip",
    "text": "Hocanın ödevi: Hayvan, Tavsan ve Kaplumbaga sınıflarının ilişkilerini gösteren UML diyagramı (Kalıtım konusundaki çizim). Araç: app.diagrams.net"
   },
   {
    "t": "svg",
    "svg": "<svg viewBox=\"0 0 560 330\" role=\"img\" aria-label=\"Hocanın oyun projesi: AnaKarakter, Vampir, Ejderha Karakter sınıfından kalıtım alır\"><g class=\"edge assoc\"><polyline points=\"196,77.5 296,77\" fill=\"none\"/><polyline points=\"286.32,71.7747 296,77 286.373,82.3219\" fill=\"none\"/><text class=\"mul\" x=\"210\" y=\"71.5\">1</text><text class=\"mul\" x=\"280\" y=\"71\">1..*</text><text class=\"rl\" x=\"246\" y=\"77.25\">kullanır</text></g><g class=\"edge gen\"><polyline points=\"215,240 215,193 425,193 425,146\" fill=\"none\"/><polygon class=\"tri\" points=\"425,146 418.91,158.606 431.09,158.606\"/></g><g class=\"edge gen\"><polyline points=\"354.5,240 354.5,193 425,193 425,146\" fill=\"none\"/><polygon class=\"tri\" points=\"425,146 418.91,158.606 431.09,158.606\"/></g><g class=\"edge gen\"><polyline points=\"491.5,240 491.5,193 425,193 425,146\" fill=\"none\"/><polygon class=\"tri\" points=\"425,146 418.91,158.606 431.09,158.606\"/></g><g class=\"cls\"><rect x=\"6\" y=\"34\" width=\"190\" height=\"87\"/><text class=\"nm\" x=\"101\" y=\"51\">Oyun</text><line x1=\"6\" y1=\"58\" x2=\"196\" y2=\"58\"/><text class=\"mb\" x=\"14\" y=\"76\"></text><line x1=\"6\" y1=\"81\" x2=\"196\" y2=\"81\"/><text class=\"mb\" x=\"14\" y=\"99\">+ baslat() : void</text><text class=\"mb\" x=\"14\" y=\"116\">- savas(mc, dusman) : boolean</text></g><g class=\"cls\"><rect x=\"296\" y=\"8\" width=\"258\" height=\"138\"/><text class=\"nm\" x=\"425\" y=\"25\">Karakter</text><line x1=\"296\" y1=\"32\" x2=\"554\" y2=\"32\"/><text class=\"mb\" x=\"304\" y=\"50\">- can : int</text><text class=\"mb\" x=\"304\" y=\"67\">- saldiriGucu : int</text><text class=\"mb\" x=\"304\" y=\"84\">- r : Random</text><line x1=\"296\" y1=\"89\" x2=\"554\" y2=\"89\"/><text class=\"mb\" x=\"304\" y=\"107\">+ saldir(dusman : Karakter) : void</text><text class=\"mb\" x=\"304\" y=\"124\">+ bilgiGoster() : void</text><text class=\"mb\" x=\"304\" y=\"141\">+ seviyeAtla() : void</text></g><g class=\"cls\"><rect x=\"150\" y=\"240\" width=\"130\" height=\"70\"/><text class=\"nm\" x=\"215\" y=\"257\">AnaKarakter</text><line x1=\"150\" y1=\"264\" x2=\"280\" y2=\"264\"/><text class=\"mb\" x=\"158\" y=\"282\"></text><line x1=\"150\" y1=\"287\" x2=\"280\" y2=\"287\"/><text class=\"mb\" x=\"158\" y=\"305\">+ bilgiGoster()</text></g><g class=\"cls\"><rect x=\"292\" y=\"240\" width=\"125\" height=\"70\"/><text class=\"nm\" x=\"354\" y=\"257\">Vampir</text><line x1=\"292\" y1=\"264\" x2=\"417\" y2=\"264\"/><text class=\"mb\" x=\"300\" y=\"282\"></text><line x1=\"292\" y1=\"287\" x2=\"417\" y2=\"287\"/><text class=\"mb\" x=\"300\" y=\"305\">+ bilgiGoster()</text></g><g class=\"cls\"><rect x=\"429\" y=\"240\" width=\"125\" height=\"70\"/><text class=\"nm\" x=\"491\" y=\"257\">Ejderha</text><line x1=\"429\" y1=\"264\" x2=\"554\" y2=\"264\"/><text class=\"mb\" x=\"437\" y=\"282\"></text><line x1=\"429\" y1=\"287\" x2=\"554\" y2=\"287\"/><text class=\"mb\" x=\"437\" y=\"305\">+ bilgiGoster()</text></g></svg>",
    "cap": "Hocanın oyun projesinin UML'i: bütün karakterler Karakter'den kalıtım alır, Oyun sınıfı Karakter listesi kullanır."
   }
  ]
 },
 {
  "id": "oyun",
  "title": "Derste yazdığımız oyun: hepsi bir arada",
  "src": "H4_2, H5_1, H5_2 (karakter seçmeli)",
  "blocks": [
   {
    "t": "p",
    "text": "Senaryo: menüyle oynanan bir oyun. 10 farklı düşman var, oyun boyunca 5 tanesi gelir; hepsi yenilirse son boss **Ejderha** gelir. Her yenilen düşmanda seviye atlanır."
   },
   {
    "t": "table",
    "head": [
     "Kavram",
     "Oyunda nerede?"
    ],
    "rows": [
     [
      "Sınıf + yapıcı",
      "`Karakter(int can, int saldiriGucu, int savunmaGucu, int kritikOrani)`"
     ],
     [
      "Kalıtım",
      "`Vampir extends Karakter`, `super(100, 60, 20, 20)`; 12 karakter aynı üst sınıftan"
     ],
     [
      "Kapsülleme",
      "can, saldiriGucu... **private**; `getCan()` ile okunur; `savun()` private, sadece `saldir()` içinden çağrılır"
     ],
     [
      "Override",
      "Her karakter `bilgiGoster()`'i ezip kendi ASCII resmini çizer, sonra `super.bilgiGoster()`"
     ],
     [
      "Çok biçimlilik",
      "`ArrayList<Karakter> dusmanlar`; `Karakter mc = new AnaKarakter();`; `saldir(Karakter dusman)`"
     ],
     [
      "Soyutlama",
      "`Main` sadece `new Oyun().baslat();` der; savaş, seviye, rastgele düşman seçimi gizli"
     ],
     [
      "Association",
      "`Karakter` içinde `private Random r = new Random();`; `Oyun` Karakter listesi tutar"
     ]
    ]
   },
   {
    "t": "p",
    "text": "**Oyunun tam kodu (13 dosya).** Derste yazdığımız yapıya göre tamamlandı: sınıf adları, `super(100, 60, 20, 20)` gibi değerler, menü, `Collections.shuffle`, seviye atlama, hile kodu ve son boss Ejderha anlatıldığı gibi. Hepsi aynı klasöre ayrı `.java` dosyaları olarak konup `javac *.java` ve `java Main` ile çalışır (Java 17+, `nextInt(a, b)` için). Menüde `hile` yazınca can 9999 olur."
   },
   {
    "t": "p",
    "text": "**1) Karakter.java**: ortak üst sınıf (kapsülleme, `saldir`, private `savun`, `seviyeAtla`)."
   },
   {
    "t": "code",
    "code": "import java.util.Random;\n\npublic class Karakter {\n    private int can;\n    private int maxCan;\n    private int saldiriGucu;\n    private int savunmaGucu;\n    private int kritikOrani;          // yüzde\n    private int seviye = 1;\n    private Random r = new Random();  // association: Karakter bir Random'a sahip\n\n    public Karakter(int can, int saldiriGucu, int savunmaGucu, int kritikOrani) {\n        this.can = can;\n        this.maxCan = can;\n        this.saldiriGucu = saldiriGucu;\n        this.savunmaGucu = savunmaGucu;\n        this.kritikOrani = kritikOrani;\n    }\n\n    public int getCan() { return can; }\n    public int getSeviye() { return seviye; }\n    public boolean yasiyorMu() { return can > 0; }\n\n    // Her Karakter alt tipini kabul eder (çok biçimlilik)\n    public void saldir(Karakter dusman) {\n        int saldiriPuani = r.nextInt(saldiriGucu - 15, saldiriGucu + 16);\n        if (r.nextInt(100) < kritikOrani) {\n            saldiriPuani *= 2;\n            System.out.println(\"  KRITIK VURUS!\");\n        }\n        int savunmaPuani = dusman.savun();   // private ama aynı sınıfın kodu\n        if (saldiriPuani > savunmaPuani) {\n            int hasar = saldiriPuani - savunmaPuani;\n            dusman.can = Math.max(0, dusman.can - hasar);\n            System.out.println(\"  \" + isim() + \" -> \" + dusman.isim() + \" : \" + hasar + \" hasar (kalan can: \" + dusman.can + \")\");\n        } else {\n            System.out.println(\"  \" + dusman.isim() + \" saldiriyi savusturdu!\");\n        }\n    }\n\n    // Kapsülleme: dışarıdan çağrılamaz, sadece saldir() içinde kullanılır\n    private int savun() {\n        return r.nextInt(Math.max(0, savunmaGucu - 10), savunmaGucu + 11);\n    }\n\n    public void seviyeAtla() {\n        seviye++;\n        maxCan += 20;\n        saldiriGucu += 5;\n        savunmaGucu += 3;\n        can = maxCan;                  // seviye atlayınca can dolar\n        System.out.println(\"  *** SEVIYE ATLADIN! Seviye: \" + seviye + \" ***\");\n    }\n\n    public void hile() {               // gizli hile kodu\n        can = 9999;\n        maxCan = 9999;\n        saldiriGucu = 200;\n    }\n\n    public String isim() { return getClass().getSimpleName(); }\n\n    public void bilgiGoster() {\n        System.out.println(\"Isim   : \" + isim());\n        System.out.println(\"Can    : \" + can + \"/\" + maxCan);\n        System.out.println(\"Saldiri: \" + saldiriGucu + \"  Savunma: \" + savunmaGucu + \"  Kritik: %\" + kritikOrani);\n    }\n}"
   },
   {
    "t": "p",
    "text": "**2) AnaKarakter.java ve Vampir.java**: kalıtım + `super(...)` + `bilgiGoster()` override."
   },
   {
    "t": "code",
    "code": "// AnaKarakter.java\npublic class AnaKarakter extends Karakter {\n    public AnaKarakter() {\n        super(150, 50, 25, 15);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"   O   \");\n        System.out.println(\"  /|\\\\=>\");\n        System.out.println(\"  / \\\\  \");\n        super.bilgiGoster();\n    }\n}\n\n// Vampir.java\npublic class Vampir extends Karakter {\n    public Vampir() {\n        super(100, 60, 20, 20);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  (\\\\^v^/)  \");\n        super.bilgiGoster();\n    }\n}"
   },
   {
    "t": "p",
    "text": "**3) Diğer 9 düşman**: hepsi aynı kalıp, sadece değerler ve ASCII resim farklı. Her biri ayrı dosya."
   },
   {
    "t": "code",
    "code": "// Elf.java\npublic class Elf extends Karakter {\n    public Elf() {\n        super(80, 55, 15, 30);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  <(o_o)>-->  \");\n        super.bilgiGoster();\n    }\n}\n\n// Ork.java\npublic class Ork extends Karakter {\n    public Ork() {\n        super(130, 50, 25, 10);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  [O_O]##  \");\n        super.bilgiGoster();\n    }\n}\n\n// Goblin.java\npublic class Goblin extends Karakter {\n    public Goblin() {\n        super(70, 40, 10, 25);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  (>_<)/  \");\n        super.bilgiGoster();\n    }\n}\n\n// Iskelet.java\npublic class Iskelet extends Karakter {\n    public Iskelet() {\n        super(75, 45, 10, 15);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  [x_x]  \");\n        super.bilgiGoster();\n    }\n}\n\n// Kurtadam.java\npublic class Kurtadam extends Karakter {\n    public Kurtadam() {\n        super(120, 60, 20, 15);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  /\\\\_/\\\\ (O.O)  \");\n        super.bilgiGoster();\n    }\n}\n\n// Zombi.java\npublic class Zombi extends Karakter {\n    public Zombi() {\n        super(110, 40, 15, 5);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  [-_-]  \");\n        super.bilgiGoster();\n    }\n}\n\n// Trol.java\npublic class Trol extends Karakter {\n    public Trol() {\n        super(160, 55, 30, 5);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  (OO)##  \");\n        super.bilgiGoster();\n    }\n}\n\n// Hayalet.java\npublic class Hayalet extends Karakter {\n    public Hayalet() {\n        super(60, 50, 35, 20);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  ( o o )~~  \");\n        super.bilgiGoster();\n    }\n}\n\n// Buyucu.java\npublic class Buyucu extends Karakter {\n    public Buyucu() {\n        super(85, 65, 10, 25);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"  /\\\\ (*_*)  \");\n        super.bilgiGoster();\n    }\n}"
   },
   {
    "t": "p",
    "text": "**4) Ejderha.java**: son boss."
   },
   {
    "t": "code",
    "code": "public class Ejderha extends Karakter {      // son boss\n    public Ejderha() {\n        super(300, 75, 35, 20);\n    }\n    @Override\n    public void bilgiGoster() {\n        System.out.println(\"      __/\\\\__     \");\n        System.out.println(\"  <==(  @@  )==>  EJDERHA\");\n        System.out.println(\"       \\\\/\\\\/      \");\n        super.bilgiGoster();\n    }\n}"
   },
   {
    "t": "p",
    "text": "**5) Oyun.java**: menü, düşman listesi (çok biçimlilik), 5 düşman + boss, savaş döngüsü."
   },
   {
    "t": "code",
    "code": "import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.Scanner;\n\npublic class Oyun {\n    private Scanner sc = new Scanner(System.in);\n    private Karakter mc = new AnaKarakter();               // üst tip referans\n    private ArrayList<Karakter> dusmanlar = new ArrayList<>();\n\n    public Oyun() {\n        dusmanlar.add(new Vampir());\n        dusmanlar.add(new Elf());\n        dusmanlar.add(new Ork());\n        dusmanlar.add(new Goblin());\n        dusmanlar.add(new Iskelet());\n        dusmanlar.add(new Kurtadam());\n        dusmanlar.add(new Zombi());\n        dusmanlar.add(new Trol());\n        dusmanlar.add(new Hayalet());\n        dusmanlar.add(new Buyucu());\n        Collections.shuffle(dusmanlar);                    // 10 düşmanı karıştır\n    }\n\n    public void baslat() {\n        while (true) {\n            System.out.println(\"\\n===== MENU =====\");\n            System.out.println(\"1 - Oyuna basla\");\n            System.out.println(\"2 - Karakterimi goster\");\n            System.out.println(\"3 - Dusmanlari goster\");\n            System.out.println(\"0 - Cikis\");\n            System.out.print(\"Secim: \");\n            String secim = sc.nextLine().trim();\n            switch (secim) {\n                case \"1\": oyna(); break;\n                case \"2\": mc.bilgiGoster(); break;\n                case \"3\": for (Karakter d : dusmanlar) d.bilgiGoster(); break;  // her biri kendi resmini çizer\n                case \"hile\": mc.hile(); System.out.println(\"Hile aktif!\"); break;\n                case \"0\": System.out.println(\"Gule gule!\"); System.exit(0);\n                default: System.out.println(\"Gecersiz secim!\");\n            }\n        }\n    }\n\n    private void oyna() {\n        for (int i = 0; i < 5; i++) {                      // 10 düşmandan 5'i gelir\n            Karakter dusman = dusmanlar.get(i);\n            System.out.println(\"\\n--- \" + (i + 1) + \". dusman ---\");\n            dusman.bilgiGoster();\n            if (!savas(mc, dusman)) { oyunBitti(false); return; }\n            mc.seviyeAtla();\n        }\n        System.out.println(\"\\n!!! SON BOSS GELIYOR !!!\");\n        Karakter boss = new Ejderha();\n        boss.bilgiGoster();\n        oyunBitti(savas(mc, boss));\n    }\n\n    // true: oyuncu kazandı\n    private boolean savas(Karakter mc, Karakter dusman) {\n        while (mc.yasiyorMu() && dusman.yasiyorMu()) {\n            System.out.print(\"[1] Saldir  [2] Bilgi  [0] Kac : \");\n            String s = sc.nextLine().trim();\n            if (s.equals(\"0\")) { System.out.println(\"Kactin...\"); System.exit(0); }\n            if (s.equals(\"2\")) { mc.bilgiGoster(); continue; }\n            if (s.equals(\"hile\")) { mc.hile(); System.out.println(\"Hile aktif!\"); continue; }\n            mc.saldir(dusman);\n            if (dusman.yasiyorMu()) dusman.saldir(mc);\n        }\n        return mc.yasiyorMu();\n    }\n\n    private void oyunBitti(boolean kazandi) {\n        System.out.println(kazandi ? \"\\nTEBRIKLER! Ejderhayi yendin, oyunu kazandin!\" : \"\\nOYUN BITTI. Kaybettin.\");\n        System.exit(0);\n    }\n}"
   },
   {
    "t": "p",
    "text": "**6) Main.java**: soyutlama; kullanıcı sadece oyunu başlatır."
   },
   {
    "t": "code",
    "code": "public class Main {\n    public static void main(String[] args) {\n        new Oyun().baslat();     // soyutlama: ayrıntılar Oyun'un içinde gizli\n    }\n}"
   },
   {
    "t": "tip",
    "text": "Açık uçlu sorulara örnek vermekte zorlanırsan bu oyunu anlat: her kavramın somut karşılığı var ve hoca bu projeyi kendisi yazdırdı."
   },
   {
    "t": "low",
    "text": "`Collections.shuffle`, `System.exit`, `Scanner` ve hile kodu gibi ayrıntılar kavram sorusu değil; sadece oyunun nasıl çalıştığını anlamak için."
   }
  ]
 },
 {
  "id": "kargo",
  "title": "Kargo Projesi: soyut sınıf ve arayüz birlikte",
  "src": "Kargo Projesi.pdf",
  "blocks": [
   {
    "t": "p",
    "text": "Hocanın verdiği proje, kendi cümlesiyle **\"soyut sınıf ve arayüzleri daha iyi kavramak\"** için. Bir şirketin **Standart** ve **Hızlı** kargoları var; ortak bilgileri aynı, **ücret hesaplama** ve **teslimat** türe göre değişiyor."
   },
   {
    "t": "table",
    "head": [
     "Parça",
     "Türü",
     "Neden?"
    ],
    "rows": [
     [
      "`Gonderi`",
      "soyut sınıf",
      "Ortak alanlar (`takipNo`, `agirlik`, `ucret`...) ve ortak kod burada; \"gönderi\" diye tek başına bir nesne olmaz"
     ],
     [
      "`Sigortalanabilir`",
      "arayüz",
      "Yetenek: sigorta yapılabilir. Ücretler **sabit**: standart 100, hızlı 500"
     ],
     [
      "`TeslimEdilebilir`",
      "arayüz",
      "Yetenek: teslim edilebilir"
     ],
     [
      "`StandartKargo`, `HizliKargo`",
      "normal sınıf",
      "`extends Gonderi`; soyut metotları yazar"
     ],
     [
      "`Sistem`",
      "normal sınıf",
      "`ArrayList<Gonderi>` tutar, menüyü çalıştırır; `Main` yalnız `baslat()` çağırır"
     ]
    ]
   },
   {
    "t": "code",
    "code": "interface Sigortalanabilir {\n    double standartSigortaUcreti = 100;    // sabit (public static final)\n    double hizliSigortaUcreti = 500;\n    void sigortaIslemiYap();\n}\ninterface TeslimEdilebilir {\n    void teslimEt();\n}\nabstract class Gonderi implements Sigortalanabilir, TeslimEdilebilir {\n    protected String takipNo;\n    protected double agirlik, ucret;\n    protected boolean teslimDurumu = false;\n    public Gonderi(String takipNo, double agirlik) {\n        this.takipNo = takipNo;\n        this.agirlik = agirlik;\n        this.ucret = ucretHesapla();       // hangi sürüm? nesnenin türüne göre\n    }\n    public abstract double ucretHesapla(); // her tür kendi hesabını yazar\n}\nclass StandartKargo extends Gonderi {\n    public StandartKargo(String takipNo, double agirlik) { super(takipNo, agirlik); }\n    @Override public double ucretHesapla() { return agirlik * 25; }\n    @Override public void sigortaIslemiYap() { ucret += standartSigortaUcreti; }\n    @Override public void teslimEt() { teslimDurumu = true; }\n}\nclass HizliKargo extends Gonderi {\n    public HizliKargo(String takipNo, double agirlik) { super(takipNo, agirlik); }\n    @Override public double ucretHesapla() { return agirlik * 40; }\n    @Override public void sigortaIslemiYap() { ucret += hizliSigortaUcreti; }\n    @Override public void teslimEt() { teslimDurumu = true; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Gonderi[] kargolar = { new StandartKargo(\"S3452\", 2), new HizliKargo(\"H7659\", 2) };\n        for (Gonderi g : kargolar) {\n            g.sigortaIslemiYap();\n            System.out.println(g.takipNo + \" : \" + g.ucret);\n        }\n    }\n}",
    "out": "S3452 : 150.0\nH7659 : 580.0"
   },
   {
    "t": "ul",
    "items": [
     "**Kalıtım:** `StandartKargo extends Gonderi`",
     "**Kapsülleme:** alanlar `protected`, `Sistem` içindeki liste `private`",
     "**Soyutlama:** `ucretHesapla()` ne yapılacağını söyler, nasılını alt sınıf yazar",
     "**Çok biçimlilik:** `ArrayList<Gonderi>` iki kargo türünü birlikte tutar"
    ]
   },
   {
    "t": "tip",
    "text": "Bu proje dört prensibi ve iki sınıf çeşidini birden içeriyor. \"Örnek vererek açıklayınız\" sorularında hazır örnek olarak kullan."
   },
   {
    "t": "trap",
    "text": "Soyut sınıf arayüzü uygularken metotları yazmak **zorunda değildir**: `Gonderi` içinde `teslimEt()` yok. Zorunluluk ilk **normal** alt sınıfa geçer."
   }
  ]
 },
 {
  "id": "generic",
  "title": "Generic (jenerik) sınıflar",
  "src": "H9 · IntKutu, StringKutu, Kutu<T>",
  "blocks": [
   {
    "t": "p",
    "text": "**Generic sınıf:** içinde kullanacağı **tipi sonradan**, nesne oluşturulurken alan sınıftır. Tip yerine `<T>` yazılır; `T` bir **tip parametresidir** (Type)."
   },
   {
    "t": "p",
    "text": "**Neden gerekli?** Derste önce sayılar için `IntKutu`, sonra kelimeler için `StringKutu` yazıldı. İki sınıfın kodu aynıydı, yalnız tip farklıydı. `Kutu<T>` ikisinin yerini tek sınıfla alır."
   },
   {
    "t": "code",
    "code": "import java.util.ArrayList;\n\nclass Kutu<T> {\n    ArrayList<T> liste = new ArrayList<>();\n\n    public void kutuyaKoy(T eleman) {\n        liste.add(eleman);\n    }\n    public T ilkiniAl() {\n        return liste.get(0);\n    }\n    public void kutuyuGor() {\n        liste.forEach(System.out::println);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kutu<Integer> sayilar = new Kutu<>();\n        sayilar.kutuyaKoy(5);\n        sayilar.kutuyaKoy(7);\n        Kutu<String> gunler = new Kutu<>();\n        gunler.kutuyaKoy(\"Pazartesi\");\n\n        sayilar.kutuyuGor();\n        String gun = gunler.ilkiniAl();   // tip dönüşümü gerekmez\n        System.out.println(gun);\n    }\n}",
    "out": "5\n7\nPazartesi"
   },
   {
    "t": "ul",
    "items": [
     "**Kod tekrarı azalır:** tek sınıf her tiple çalışır.",
     "**Tip güvenliği:** `Kutu<Integer>` içine `\"Ali\"` koyarsan hata **derleme anında** çıkar.",
     "**Dönüşüm (cast) gerekmez:** `ilkiniAl()` doğrudan `String` verir."
    ]
   },
   {
    "t": "p",
    "text": "`ArrayList<String>`, `HashMap<Integer,String>` de generic sınıflardır; yani generic'i zaten kullanıyordun."
   },
   {
    "t": "p",
    "text": "**Tipi sınırlamak:** `class Kutu<T extends Number>` yazılırsa `T` yalnız sayı tipleri olabilir (`Integer`, `Double`). Hocanın kodunda bu kısım yorum satırı olarak duruyor."
   },
   {
    "t": "trap",
    "text": "`T` yerine **ilkel tip yazılamaz**: `Kutu<int>` hatalı, `Kutu<Integer>` doğru. (`int` → `Integer`, `double` → `Double`)"
   },
   {
    "t": "tip",
    "text": "Kod sorusunda anahtar kısım sınıf adından sonraki **`<T>`** ve kullanırken yazılan **`<Integer>`** gibi tiptir. Tahtadaki örnek: `Kitap<T>`."
   }
  ]
 },
 {
  "id": "exception",
  "title": "Exception handling (hata yakalama)",
  "src": "H10_1 · try, catch, finally, throw, throws",
  "blocks": [
   {
    "t": "p",
    "text": "**Exception (istisna):** program **çalışırken** oluşan hatadır (sıfıra bölme, dizi sınırını aşma gibi). Yakalanmazsa program o satırda **durur**. **Exception handling**, hatayı yakalayıp programın devam etmesini sağlamaktır."
   },
   {
    "t": "table",
    "head": [
     "Anahtar kelime",
     "Görevi"
    ],
    "rows": [
     [
      "`try`",
      "Hata çıkabilecek kod buraya yazılır"
     ],
     [
      "`catch`",
      "Hata olursa çalışır; hangi hatayı yakaladığı parantezde yazar"
     ],
     [
      "`finally`",
      "Hata olsa da olmasa da **her durumda** çalışır"
     ],
     [
      "`throw`",
      "Hatayı **fırlatır**: `throw new Exception(\"Bir hata!\");`"
     ],
     [
      "`throws`",
      "Metodun hata fırlatabileceğini **bildirir**: `void dene() throws Exception`"
     ]
    ]
   },
   {
    "t": "code",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 5, y = 0;\n        try {\n            System.out.println(x / y);\n            System.out.println(\"TRY devam ediyor!\");   // buraya gelinmez\n        } catch (ArithmeticException a) {\n            System.out.println(a.getMessage());\n            System.out.println(\"Islem hatasi olustu\");\n        } catch (Exception e) {\n            System.out.println(\"Bir hata meydana geldi\");\n        } finally {\n            System.out.println(\"FINALLY Blogu!\");\n        }\n        System.out.println(\"Merhaba!\");                // program devam eder\n    }\n}",
    "out": "/ by zero\nIslem hatasi olustu\nFINALLY Blogu!\nMerhaba!"
   },
   {
    "t": "ul",
    "items": [
     "Hata çıkınca `try` içinde **kalan satırlar atlanır**, uygun `catch` çalışır.",
     "Birden çok `catch` varsa yalnız **ilk uyan** çalışır.",
     "`Exception` bütün hataların üst sınıfıdır, bu yüzden **en sona** yazılır."
    ]
   },
   {
    "t": "p",
    "text": "**Kendi hatanı yazmak:** `Exception` sınıfından kalıtım alman yeter. Derste `MyException` boş bir sınıf olarak yazıldı."
   },
   {
    "t": "code",
    "code": "class YetersizBakiyeException extends Exception {\n    public YetersizBakiyeException(String mesaj) {\n        super(mesaj);\n    }\n}\npublic class Main {\n    static void paraCek(int bakiye, int miktar) throws YetersizBakiyeException {\n        if (miktar > bakiye) {\n            throw new YetersizBakiyeException(\"Yetersiz Bakiye!\");\n        }\n        System.out.println(\"Para cekildi\");\n    }\n    public static void main(String[] args) {\n        try {\n            paraCek(100, 50);\n            paraCek(100, 500);\n        } catch (YetersizBakiyeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}",
    "out": "Para cekildi\nYetersiz Bakiye!"
   },
   {
    "t": "table",
    "head": [
     "Hata",
     "Ne zaman?"
    ],
    "rows": [
     [
      "`ArithmeticException`",
      "Tam sayıyı sıfıra bölme: `5 / 0`"
     ],
     [
      "`ArrayIndexOutOfBoundsException`",
      "10 elemanlı dizide `dizi[15]`"
     ],
     [
      "`NullPointerException`",
      "`null` olan değişkenin metodunu çağırma"
     ],
     [
      "`NumberFormatException`",
      "Sayı olmayan metni çevirme: `Integer.parseInt(\"abc\")`"
     ]
    ]
   },
   {
    "t": "trap",
    "text": "**`throw`** hatayı fırlatır (metodun **içinde**), **`throws`** haber verir (metodun **başlığında**). En çok karıştırılan yer."
   },
   {
    "t": "trap",
    "text": "`catch (Exception e)` en üste yazılırsa altındaki `catch (ArithmeticException a)` hiç çalışamayacağı için **derleme hatası** olur."
   },
   {
    "t": "tip",
    "text": "Kod sorusunda önce iskeleti yaz: `try { } catch (Exception e) { } finally { }`. Puanın çoğu bu kelimelerden gelir."
   }
  ]
 },
 {
  "id": "koleksiyon",
  "title": "List, HashSet, HashMap",
  "src": "H10_2 · Java koleksiyonları",
  "blocks": [
   {
    "t": "p",
    "text": "**Koleksiyonlar**, birden çok elemanı tutan hazır sınıflardır. Diziden farkları: **boyutları kendiliğinden büyür** ve `add`, `remove`, `contains` gibi hazır metotları vardır. Hepsi `java.util` paketindedir."
   },
   {
    "t": "table",
    "head": [
     "",
     "List",
     "Set",
     "Map"
    ],
    "rows": [
     [
      "Sık kullanılan sınıf",
      "`ArrayList`, `LinkedList`",
      "`HashSet`",
      "`HashMap`"
     ],
     [
      "Ne tutar?",
      "Sıralı eleman listesi",
      "Benzersiz elemanlar (küme)",
      "**Anahtar → değer** ikilileri"
     ],
     [
      "Aynı eleman tekrar eklenir mi?",
      "**Evet**",
      "**Hayır**, `add` `false` döner",
      "Anahtar tekrar edemez, değer edebilir"
     ],
     [
      "Sıra",
      "Ekleme sırası korunur",
      "Garanti edilmez",
      "Garanti edilmez"
     ],
     [
      "Ekleme",
      "`add(eleman)`",
      "`add(eleman)`",
      "`put(anahtar, değer)`"
     ],
     [
      "Okuma",
      "`get(index)`",
      "Döngüyle, `contains`",
      "`get(anahtar)`"
     ]
    ]
   },
   {
    "t": "code",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> liste = new ArrayList<>();\n        liste.add(\"Sali\");\n        liste.add(\"Sali\");                       // tekrar eklenebilir\n        System.out.println(\"Liste : \" + liste.size());\n\n        Set<String> kume = new HashSet<>();\n        kume.add(\"2022\");\n        boolean kontrol = kume.add(\"2022\");      // zaten var\n        System.out.println(\"Eklendi : \" + (kontrol ? \"Evet\" : \"Hayir\"));\n\n        Map<Integer, String> map = new HashMap<>();\n        map.put(35, \"Izmir\");\n        map.put(6, \"Ankara\");\n        map.put(35, \"Izmir (Yeni Giris)\");       // aynı anahtar: günceller\n        System.out.println(\"35 plaka : \" + map.get(35));\n        System.out.println(\"Kayit : \" + map.size());\n    }\n}",
    "out": "Liste : 2\nEklendi : Hayir\n35 plaka : Izmir (Yeni Giris)\nKayit : 2"
   },
   {
    "t": "p",
    "text": "**Map üzerinde döngü:** `entrySet()` her kaydı anahtar ve değeriyle verir."
   },
   {
    "t": "code",
    "code": "for (Map.Entry<Integer, String> kayit : map.entrySet()) {\n    System.out.println(kayit.getKey() + \" nolu plaka : \" + kayit.getValue());\n}"
   },
   {
    "t": "ul",
    "items": [
     "`List` ve `Set` ve `Map` **arayüzdür**; `ArrayList`, `HashSet`, `HashMap` onları uygulayan **sınıflardır**. Bu yüzden `List<String> l = new ArrayList<>();` yazılır (çok biçimlilik).",
     "`ArrayList` ve `LinkedList` aynı şekilde kullanılır, iç yapıları farklıdır (dizi / bağlı liste)."
    ]
   },
   {
    "t": "trap",
    "text": "`map.get(99)` gibi olmayan anahtar `null` döndürür. Sonucun metodunu çağırırsan `NullPointerException` alırsın."
   },
   {
    "t": "trap",
    "text": "Kendi sınıfını `HashSet`'e koyacaksan `equals()` ve `hashCode()` metotlarını **override etmelisin**; yoksa aynı içerikli iki nesne farklı sayılır."
   },
   {
    "t": "tip",
    "text": "Hangisini seçeyim? Sıra ve tekrar önemliyse **List**, tekrar istemiyorsan **HashSet**, bir bilgiyle başka bilgiye ulaşacaksan (plaka → şehir) **HashMap**."
   }
  ]
 },
 {
  "id": "spring",
  "title": "Spring Boot ve MVC",
  "src": "H12 · H12Database, H12DBCRUD · final tahtası",
  "blocks": [
   {
    "t": "p",
    "text": "**Spring**, Java ile büyük uygulamalar (özellikle web) geliştirmek için kullanılan bir **framework**'tür. **Spring Boot** ise Spring'in üzerine kurulu, **ayarları kendisi yapan** hâlidir: proje hemen çalışır."
   },
   {
    "t": "p",
    "text": "Tahtadaki not: **\"Spring başka bir şey\"** ve **\"Örneğin Tomcat kullandık ama biz seçmedik\"**. Yani web sunucusu olan Tomcat'i biz kurup ayarlamadık, Spring Boot **hazır getirdi**."
   },
   {
    "t": "table",
    "head": [
     "",
     "Spring",
     "Spring Boot"
    ],
    "rows": [
     [
      "Nedir?",
      "Framework'ün kendisi",
      "Spring'i kolay kullanmayı sağlayan katman"
     ],
     [
      "Ayarlar",
      "Çoğunu sen yaparsın",
      "Otomatik yapılandırma (auto-configuration)"
     ],
     [
      "Sunucu",
      "Ayrıca kurulur",
      "**Gömülü Tomcat** ile gelir"
     ],
     [
      "Bağımlılıklar",
      "Tek tek seçilir",
      "`starter` paketleriyle toplu gelir"
     ]
    ]
   },
   {
    "t": "p",
    "text": "**MVC (Model – View – Controller)**, uygulamayı üç göreve ayıran yapıdır:"
   },
   {
    "t": "table",
    "head": [
     "Parça",
     "Görevi",
     "H12 projesinde"
    ],
    "rows": [
     [
      "**Model**",
      "Veri",
      "`Book` sınıfı (`id`, `title`, `author`)"
     ],
     [
      "**View**",
      "Kullanıcının gördüğü ekran",
      "Ayrı bir ekran yok; sonuç JSON olarak döner"
     ],
     [
      "**Controller**",
      "İsteği alır, model ile view arasında bağ kurar",
      "`BookController`"
     ]
    ]
   },
   {
    "t": "p",
    "text": "Tahtadaki çizimde Controller **ortadadır**: Model ve View birbiriyle doğrudan konuşmaz, ikisi de Controller ile haberleşir."
   },
   {
    "t": "code",
    "code": "@Entity                                  // MODEL: veritabanında tablo olur\npublic class Book {\n    @Id\n    @GeneratedValue(strategy = GenerationType.AUTO)\n    private Long id;\n    private String title;\n    private String author;\n}\n\n@Repository                              // veritabanı işlemleri hazır gelir\npublic interface BookRepo extends JpaRepository<Book, Long> { }\n\n@RestController                          // CONTROLLER: istekleri karşılar\npublic class BookController {\n    @Autowired\n    private BookRepo bookRepo;\n\n    @GetMapping(\"/getBookById/{id}\")\n    public ResponseEntity<Book> getBookById(@PathVariable Long id) {\n        Optional<Book> bookData = bookRepo.findById(id);\n        if (bookData.isPresent()) {\n            return new ResponseEntity<>(bookData.get(), HttpStatus.OK);\n        }\n        return new ResponseEntity<>(HttpStatus.NOT_FOUND);\n    }\n\n    @PostMapping(\"/addBook\")\n    public ResponseEntity<Book> addBook(@RequestBody Book book) {\n        return new ResponseEntity<>(bookRepo.save(book), HttpStatus.CREATED);\n    }\n}"
   },
   {
    "t": "table",
    "head": [
     "İşaret (annotation)",
     "Anlamı"
    ],
    "rows": [
     [
      "`@SpringBootApplication`",
      "Uygulamanın başladığı sınıf"
     ],
     [
      "`@RestController`",
      "Web isteklerini karşılayan sınıf"
     ],
     [
      "`@GetMapping` / `@PostMapping` / `@DeleteMapping`",
      "Hangi adrese, hangi tür istekle çalışacağı"
     ],
     [
      "`@Entity`, `@Id`",
      "Veritabanı tablosu olan sınıf ve anahtarı"
     ],
     [
      "`@Repository`",
      "Veritabanına erişen katman"
     ],
     [
      "`@Autowired`",
      "Nesneyi biz `new` ile üretmeyiz, Spring verir"
     ],
     [
      "`@PathVariable` / `@RequestBody`",
      "Adresteki değer / isteğin gövdesindeki veri"
     ]
    ]
   },
   {
    "t": "table",
    "head": [
     "CRUD",
     "Anlamı",
     "Derste kullanılan istek"
    ],
    "rows": [
     [
      "**C**reate",
      "Ekleme",
      "`POST /addBook`"
     ],
     [
      "**R**ead",
      "Okuma",
      "`GET /getAllBooks`, `GET /getBookById/1`"
     ],
     [
      "**U**pdate",
      "Güncelleme",
      "`POST /updateBookById/1`"
     ],
     [
      "**D**elete",
      "Silme",
      "`DELETE /deleteBookById/2`"
     ]
    ]
   },
   {
    "t": "p",
    "text": "Projede veritabanı olarak **H2** kullanıldı: bellekte çalışır, uygulama kapanınca veriler silinir."
   },
   {
    "t": "trap",
    "text": "`BookRepo` bir **arayüzdür** ve içi boştur. `findAll`, `findById`, `save`, `deleteById` metotları `JpaRepository`'den kalıtımla gelir."
   },
   {
    "t": "low",
    "text": "Hocanın komut dosyasında güncelleme adresi `/updateBook/1` yazıyor; koddaki doğru adres `/updateBookById/1`. Komutu öyle denersen 404 alırsın."
   }
  ]
 },
 {
  "id": "desen",
  "title": "Tasarım desenleri (GoF)",
  "src": "Factory, Observer, Strategy, Singleton, Builder · genel bilgi (hocanın sunumu elimizde yok)",
  "blocks": [
   {
    "t": "p",
    "text": "**Tasarım deseni (design pattern):** yazılımda sık karşılaşılan tasarım problemlerine verilmiş, **denenmiş ve tekrar kullanılabilir çözümdür**. Hazır kod değil, bir **çözüm kalıbıdır**."
   },
   {
    "t": "p",
    "text": "**GoF = Gang of Four (dörtlü çete):** 1994'te 23 deseni anlatan \"Design Patterns\" kitabını yazan dört kişi: Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides."
   },
   {
    "t": "tip",
    "text": "Finalde bu 5 desenden **1 tanesi** sorulacak: **20 puan**, tanımı ve ne iş yaptığı. Cevabı dört parçada yaz: **tanım**, **ne iş yapar**, **hangi grupta**, **bir örnek**. Kod bölümünde desen kodu yok; buradaki kodlar yalnız anlamak için."
   },
   {
    "t": "table",
    "head": [
     "Grup",
     "Neyle ilgilenir?",
     "Seçilen 5 desenden"
    ],
    "rows": [
     [
      "**Yaratımsal** (Creational)",
      "Nesnenin nasıl **oluşturulacağı**",
      "Factory, Singleton, Builder"
     ],
     [
      "**Yapısal** (Structural)",
      "Sınıf ve nesnelerin nasıl **birleştirileceği**",
      "(yok)"
     ],
     [
      "**Davranışsal** (Behavioral)",
      "Nesnelerin nasıl **haberleşeceği**, işi nasıl paylaşacağı",
      "Observer, Strategy"
     ]
    ]
   },
   {
    "t": "table",
    "head": [
     "Desen",
     "Ne iş yapar?",
     "Akılda kalsın"
    ],
    "rows": [
     [
      "**Factory**",
      "Nesneyi üretir: hangi sınıftan üretileceğine fabrika karar verir",
      "Sipariş verirsin, fabrika üretir"
     ],
     [
      "**Observer**",
      "Bir nesne değişince abonelerine haber verir",
      "YouTube kanalı ve aboneler"
     ],
     [
      "**Strategy**",
      "Bir işin yapılış yolunu çalışırken değiştirir",
      "Ödeme: kart mı, nakit mi?"
     ],
     [
      "**Singleton**",
      "Sınıftan yalnız bir nesne olmasını sağlar",
      "Okulun tek müdürü"
     ],
     [
      "**Builder**",
      "Çok parçalı nesneyi adım adım kurar",
      "Hamburgeri malzeme seçerek hazırlatmak"
     ]
    ]
   },
   {
    "t": "h",
    "text": "1. Factory (Fabrika) · yaratımsal"
   },
   {
    "t": "p",
    "text": "**Tanım:** nesne üretme işini (`new`) tek bir yere, **fabrikaya** toplayan desendir. Kullanan kod \"bana hızlı kargo ver\" der; hangi sınıfın üretildiğini bilmek zorunda kalmaz."
   },
   {
    "t": "ul",
    "items": [
     "**Ne iş yapar?** İstenen türe göre doğru sınıftan nesne üretip **ortak üst tiple** (arayüz ya da üst sınıf) geri verir.",
     "**Neden?** `new` satırları koda dağılmaz. Yeni bir tür eklenince yalnız fabrika değişir, onu kullanan kod değişmez.",
     "**Örnek:** kargo türüne göre `StandartKargo` ya da `HizliKargo` üretmek."
    ]
   },
   {
    "t": "code",
    "code": "interface Kargo { int ucret(); }\nclass StandartKargo implements Kargo { public int ucret() { return 25; } }\nclass HizliKargo implements Kargo { public int ucret() { return 40; } }\n\nclass KargoFabrikasi {\n    public static Kargo uret(String tur) {         // üretim tek yerde\n        if (tur.equals(\"hizli\")) return new HizliKargo();\n        return new StandartKargo();\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kargo k = KargoFabrikasi.uret(\"hizli\");    // sınıf adı geçmiyor\n        System.out.println(k.ucret());\n    }\n}",
    "out": "40"
   },
   {
    "t": "low",
    "text": "Kitaptaki tam adı **Factory Method**: üretim kararı alt sınıflara bırakılır. Yukarıdaki tek sınıflı hâli en sade biçimidir (Simple Factory). \"Abstract Factory\" ise ayrı bir desendir."
   },
   {
    "t": "h",
    "text": "2. Observer (Gözlemci) · davranışsal"
   },
   {
    "t": "p",
    "text": "**Tanım:** bir nesnenin durumu değişince, ona **abone olan** bütün nesnelere **kendiliğinden haber verilmesini** sağlayan desendir. İlişki **bire çoktur**: bir yayıncı, birçok abone."
   },
   {
    "t": "ul",
    "items": [
     "**Yayıncı (subject):** abone listesini tutar; değişiklik olunca hepsine haber verir.",
     "**Gözlemci (observer):** abone olan nesnedir; haber gelince kendi işini yapar.",
     "**Neden?** Aboneler \"değişti mi?\" diye sürekli sormaz. Yayıncı aboneleri yalnız arayüzünden tanır; abone ekleyip çıkarmak yayıncının kodunu değiştirmez.",
     "**Örnek:** YouTube kanalına video gelince abonelere bildirim gitmesi; butona tıklanınca dinleyicilerin çalışması."
    ]
   },
   {
    "t": "code",
    "code": "import java.util.ArrayList;\n\ninterface Gozlemci { void haberAl(String video); }\n\nclass Abone implements Gozlemci {\n    private String isim;\n    public Abone(String isim) { this.isim = isim; }\n    public void haberAl(String video) {\n        System.out.println(isim + \" : \" + video);\n    }\n}\nclass Kanal {                                      // yayıncı (subject)\n    private ArrayList<Gozlemci> aboneler = new ArrayList<>();\n    public void aboneOl(Gozlemci g) { aboneler.add(g); }\n    public void videoYukle(String video) {\n        for (Gozlemci g : aboneler) g.haberAl(video);   // hepsine haber\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kanal kanal = new Kanal();\n        kanal.aboneOl(new Abone(\"Ali\"));\n        kanal.aboneOl(new Abone(\"Ayse\"));\n        kanal.videoYukle(\"Java dersi\");\n    }\n}",
    "out": "Ali : Java dersi\nAyse : Java dersi"
   },
   {
    "t": "h",
    "text": "3. Strategy (Strateji) · davranışsal"
   },
   {
    "t": "p",
    "text": "**Tanım:** aynı işi farklı yollarla yapan **algoritmaları ayrı sınıflara** koyup, hangisinin kullanılacağını **program çalışırken** seçmeyi sağlayan desendir."
   },
   {
    "t": "ul",
    "items": [
     "**Ne iş yapar?** İşin yapılış yolunu değiştirir; işi isteyen sınıf aynı kalır.",
     "**Neden?** Her seçenek için uzayan `if – else` zinciri biter. Yeni yöntem eklemek için yeni bir sınıf yazmak yeter.",
     "**Örnek:** alışverişte kart ya da nakit ödeme; haritada araba ya da yürüyüş rotası."
    ]
   },
   {
    "t": "code",
    "code": "interface OdemeYontemi { void ode(int tutar); }\nclass KartlaOde implements OdemeYontemi {\n    public void ode(int tutar) { System.out.println(\"Kart : \" + tutar); }\n}\nclass NakitOde implements OdemeYontemi {\n    public void ode(int tutar) { System.out.println(\"Nakit : \" + tutar); }\n}\nclass Sepet {\n    private OdemeYontemi yontem;                   // seçilen strateji\n    public void setYontem(OdemeYontemi y) { yontem = y; }\n    public void bitir(int tutar) { yontem.ode(tutar); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Sepet s = new Sepet();\n        s.setYontem(new KartlaOde());\n        s.bitir(100);\n        s.setYontem(new NakitOde());               // çalışırken değişti\n        s.bitir(50);\n    }\n}",
    "out": "Kart : 100\nNakit : 50"
   },
   {
    "t": "h",
    "text": "4. Singleton (Tek nesne) · yaratımsal"
   },
   {
    "t": "p",
    "text": "**Tanım:** bir sınıftan **yalnız bir nesne** oluşmasını sağlayan ve bu nesneye **her yerden aynı noktadan** ulaştıran desendir."
   },
   {
    "t": "ul",
    "items": [
     "**Nasıl sağlar?** Yapıcı `private` olur (dışarıdan `new` yapılamaz), tek nesne `static` alanda durur, `getInstance()` hep onu verir.",
     "**Neden?** Program boyunca ortak kullanılan şeyin ikinci kopyası oluşmaz; herkes aynı bilgiyi görür.",
     "**Örnek:** program ayarları, veritabanı bağlantısı, kayıt (log) tutucu."
    ]
   },
   {
    "t": "code",
    "code": "class Ayarlar {\n    private static Ayarlar nesne;          // tek nesne burada tutulur\n    private Ayarlar() { }                  // dışarıdan new yapılamaz\n    public static Ayarlar getInstance() {\n        if (nesne == null) nesne = new Ayarlar();\n        return nesne;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Ayarlar a = Ayarlar.getInstance();\n        Ayarlar b = Ayarlar.getInstance();\n        System.out.println(a == b);\n    }\n}",
    "out": "true"
   },
   {
    "t": "h",
    "text": "5. Builder (İnşa edici) · yaratımsal"
   },
   {
    "t": "p",
    "text": "**Tanım:** çok parçalı, karmaşık bir nesneyi **adım adım** kuran desendir. Parçalar tek tek eklenir, en sonda `build()` nesneyi verir."
   },
   {
    "t": "ul",
    "items": [
     "**Ne iş yapar?** Nesnenin kurulmasını nesnenin kendisinden ayırır; aynı adımlarla farklı ürünler çıkar.",
     "**Neden?** `new Hamburger(true, false, true, 2)` gibi uzun ve okunmayan yapıcılardan kurtarır. İstemediğin parçayı hiç yazmazsın.",
     "**Örnek:** hamburger siparişi, parçaları seçilen bilgisayar."
    ]
   },
   {
    "t": "code",
    "code": "class Hamburger {\n    private String icindekiler;\n    private Hamburger(String i) { icindekiler = i; }\n    public String toString() { return icindekiler; }\n\n    static class Builder {\n        private String liste = \"Ekmek, kofte\";\n        public Builder peynir() { liste += \", peynir\"; return this; }\n        public Builder domates() { liste += \", domates\"; return this; }\n        public Hamburger build() { return new Hamburger(liste); }\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Hamburger h = new Hamburger.Builder().peynir().domates().build();\n        System.out.println(h);\n    }\n}",
    "out": "Ekmek, kofte, peynir, domates"
   },
   {
    "t": "h",
    "text": "Karıştırılanlar"
   },
   {
    "t": "table",
    "head": [
     "Soru",
     "Cevap"
    ],
    "rows": [
     [
      "Factory mi, Builder mı?",
      "Factory **hangi nesnenin** üretileceğini seçer, nesneyi tek seferde verir. Builder **tek bir nesneyi** parça parça kurar."
     ],
     [
      "Strategy mi, Observer mı?",
      "Strategy işin **nasıl yapılacağını** değiştirir. Observer değişikliği **kimlerin duyacağını** yönetir."
     ],
     [
      "Strategy mi, Factory mi?",
      "Strategy **davranış** seçer, Factory **nesne** üretir."
     ],
     [
      "Singleton mı, Factory mi?",
      "Singleton hep **aynı** nesneyi verir. Factory istenen türden nesne üretir."
     ]
    ]
   },
   {
    "t": "trap",
    "text": "Üç yaratımsal desen: **Factory, Singleton, Builder**. İki davranışsal desen: **Observer, Strategy**. Bu beşin içinde yapısal desen yok."
   },
   {
    "t": "h",
    "text": "GoF'un bütün desenleri"
   },
   {
    "t": "low",
    "text": "Buradan sonrası seçilen 5 desenin dışında kalıyor; vaktin azsa atla. GoF kitabında 5 yaratımsal, 7 yapısal, 11 davranışsal, toplam **23** desen var."
   },
   {
    "t": "table",
    "head": [
     "Yaratımsal",
     "Bir cümlede"
    ],
    "rows": [
     [
      "**Singleton**",
      "Sınıftan yalnız **bir** nesne olur, herkes onu kullanır"
     ],
     [
      "**Factory Method**",
      "Hangi nesnenin üretileceğine alt sınıf karar verir"
     ],
     [
      "Abstract Factory",
      "Birbiriyle uyumlu nesne **ailelerini** üretir"
     ],
     [
      "**Builder**",
      "Karmaşık nesneyi **adım adım** kurar"
     ],
     [
      "Prototype",
      "Var olan nesneyi **kopyalayarak** yenisini üretir"
     ]
    ]
   },
   {
    "t": "table",
    "head": [
     "Yapısal",
     "Bir cümlede"
    ],
    "rows": [
     [
      "Adapter",
      "Uyumsuz iki arayüzü birlikte çalıştırır (priz dönüştürücü)"
     ],
     [
      "Bridge",
      "Soyutlama ile uygulamayı ayırır, ikisi bağımsız değişir"
     ],
     [
      "Composite",
      "Tek nesne ile grubu aynı şekilde kullandırır (dosya–klasör)"
     ],
     [
      "Decorator",
      "Nesneye çalışırken **yeni özellik** ekler (kahveye süt eklemek)"
     ],
     [
      "Facade",
      "Karmaşık sistemin önüne **basit bir kapı** koyar"
     ],
     [
      "Flyweight",
      "Ortak veriyi paylaştırıp bellek kazandırır"
     ],
     [
      "Proxy",
      "Asıl nesnenin yerine geçen **vekil**; erişimi denetler"
     ]
    ]
   },
   {
    "t": "table",
    "head": [
     "Davranışsal",
     "Bir cümlede"
    ],
    "rows": [
     [
      "**Observer**",
      "Bir nesne değişince **abonelerine haber** verir"
     ],
     [
      "**Strategy**",
      "Algoritmayı çalışırken **değiştirmeyi** sağlar (ödeme yöntemi)"
     ],
     [
      "State",
      "Nesnenin durumu değişince davranışı da değişir"
     ],
     [
      "Command",
      "İsteği nesneye çevirir (geri al / yinele)"
     ],
     [
      "Iterator",
      "Koleksiyonu iç yapısını göstermeden gezer"
     ],
     [
      "Template Method",
      "Adımların sırası üst sınıfta, ayrıntısı alt sınıfta"
     ],
     [
      "Chain of Responsibility",
      "İstek, işleyecek olanı bulana kadar zincirde ilerler"
     ],
     [
      "Mediator",
      "Nesneler birbiriyle değil **aracıyla** konuşur"
     ],
     [
      "Memento",
      "Eski durumu saklayıp geri yükler"
     ],
     [
      "Visitor",
      "Sınıfı değiştirmeden yeni işlem ekler"
     ],
     [
      "Interpreter",
      "Basit bir dilin kurallarını yorumlar"
     ]
    ]
   }
  ]
 }
];
window.TOPIC_RULES = {
 "sinif": "Sınıf kalıp, nesne new ile üretilen örnek. Yapıcı sınıfla aynı adlı, dönüş tipsiz, nesne oluşurken çalışır. Aşırı yükleme: aynı ad, farklı parametre listesi.",
 "kalitim": "Kalıtım extends ile, \"is-a\" ilişkisi. Alt sınıf üstün public/protected üyelerini alır, metotları @Override ile ezebilir, super ile üst sınıfa erişir. Java'da tek kalıtım vardır.",
 "kapsulleme": "Kapsülleme: alanlar private, erişim public getter/setter ile ve setter içinde kontrol (bakiye >= 0). public +, private -, protected #, default ~.",
 "soyutlama": "Soyutlama: ne yapıldığını gösterip nasıl yapıldığını gizlemek. Java'da abstract class ve interface ile. Kapsülleme veriyi korur, soyutlama karmaşıklığı gizler.",
 "polimorfizm": "Çok biçimlilik: üst tip referans alt tip nesneyi tutar (Hayvan h = new Kedi()), aynı çağrı nesneye göre farklı çalışır. Çağrılabilir metotlar referans tipine, çalışan sürüm nesnenin tipine bağlı.",
 "soyut": "Soyut sınıf: abstract class, nesne üretilmez ama referans olur, extends ile kullanılır, soyut ve normal metot, private alan ve constructor içerebilir. Soyut metotları alt sınıf yazmak zorunda.",
 "arayuz": "Arayüz: interface, implements ile, nesne ve constructor yok, sınıf birden çok arayüz uygulayabilir. Metotlar soyut (default/private hariç), her şey public, alanlar sabit (final).",
 "karsilastirma": "Soyut sınıf: tek extends, constructor var, her türlü alan. Arayüz: çok implements, constructor yok, sadece sabit. İkisinden de nesne üretilmez, ikisi de referans olur.",
 "uml": "UML sınıf kutusu: ad / özellikler / metotlar, + - # erişim. Kalıtım düz çizgi + boş üçgen, gerçekleşme kesikli + boş üçgen, bağlantı düz ok (has-a), aggregation boş elmas, composition dolu elmas.",
 "oyun": "Oyunda kalıtım (Vampir extends Karakter), kapsülleme (private can + getCan), override (bilgiGoster), çok biçimlilik (ArrayList<Karakter>), soyutlama (new Oyun().baslat()) birlikte kullanılır.",
 "kargo": "Kargo: ortak alan ve kod soyut sınıf Gonderi'de, yetenekler Sigortalanabilir ve TeslimEdilebilir arayüzlerinde. StandartKargo ve HizliKargo extends Gonderi ile türer, soyut metotları yazar.",
 "generic": "Generic sınıf tipi parametre olarak alır: class Kutu<T>. Kullanırken Kutu<Integer> gibi tip yazılır, ilkel tip olmaz. Kod tekrarını azaltır, tip hatasını derlemede yakalar.",
 "exception": "try hatalı olabilecek kod, catch hata olunca, finally her durumda çalışır. throw fırlatır, throws bildirir. Kendi hatan: extends Exception. Genel Exception en son catch.",
 "koleksiyon": "List sıralı ve tekrarlı, Set benzersiz, Map anahtar–değer. List ve Set add, Map put/get kullanır. Aynı anahtara put günceller.",
 "spring": "Spring framework, Spring Boot onun hazır ayarlı hâli (gömülü Tomcat). MVC: Model veri, View ekran, Controller aracı. @RestController, @GetMapping, @Entity, JpaRepository.",
 "desen": "Factory nesne üretimini tek yerde toplar. Observer değişikliği abonelere haber verir. Strategy algoritmayı çalışırken değiştirir. Singleton tek nesne sağlar. Builder nesneyi adım adım kurar. Factory, Singleton, Builder yaratımsal; Observer, Strategy davranışsal."
};
