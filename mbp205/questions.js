/* MBP205 test soruları. tools/build.py ile üretildi. */
window.EXAMS = [
 {
  "id": "tahta",
  "title": "Temel kurallar",
  "group": "hoca",
  "mode": "practice",
  "featured": true,
  "desc": "Final tahtasındaki 8 başlığın temel kuralları.",
  "questions": [
   {
    "type": "mc",
    "topic": "soyut",
    "q": "Soyut sınıftan (`abstract class`) `new` ile nesne üretilebilir mi?",
    "opts": [
     "Sadece parametresiz yapıcıyla",
     "Hayır, nesne üretilmez",
     "Sadece aynı paketten",
     "Evet, her sınıf gibi"
    ],
    "a": 1,
    "exp": "Kural: \"Nesne üretilmez.\" `new Hayvan()` derleme hatası verir.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "soyut",
    "q": "Soyut sınıf tipinde bir **referans** tanımlanabilir mi? `Hayvan h = new Kedi();`",
    "opts": [
     "Sadece arayüzlerde olur",
     "Evet, referans olabilir",
     "Sadece static ise",
     "Hayır, soyut sınıf tip olarak kullanılamaz"
    ],
    "a": 1,
    "exp": "Kural: \"Referans olabilir.\" Referans soyut sınıf tipinde, nesne alt sınıftan.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "soyut",
    "q": "Soyut sınıf hangi anahtar kelimeyle kullanılır?",
    "opts": [
     "implements",
     "abstract new",
     "uses",
     "extends"
    ],
    "a": 3,
    "exp": "Kural: \"extends ile kullanılır.\"",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "soyut",
    "q": "`extends`'e bağlı olarak bir sınıfın en fazla kaç üst sınıfı olabilir?",
    "opts": [
     "Bir",
     "Sıfır",
     "Sınırsız",
     "İki"
    ],
    "a": 0,
    "exp": "Kural: \"max bir tane üst sınıfı olabilir.\" Java tek kalıtımı destekler.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "soyut",
    "q": "Soyut sınıf soyut metot içerebilir mi?",
    "opts": [
     "Sadece static olarak",
     "Evet",
     "Sadece private olarak",
     "Hayır, sadece arayüzler içerir"
    ],
    "a": 1,
    "exp": "Kural: \"Soyut metot içerebilir.\" Normal metot da içerebilir.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "soyut",
    "q": "Soyut sınıfta kapsülleme (private alanlar) kullanılabilir mi?",
    "opts": [
     "Sadece protected kullanılabilir",
     "Evet",
     "Hayır, her şey public olmalı",
     "Sadece final alanlar olabilir"
    ],
    "a": 1,
    "exp": "Kural: \"Kapsülleme kullanılabilir.\" Her şeyin public olması arayüzün kuralıdır.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "soyut",
    "q": "Soyut sınıfın constructor'ı (yapıcısı) var mıdır?",
    "opts": [
     "Vardır",
     "Sadece arayüz uygularsa",
     "Yoktur",
     "Sadece static olursa"
    ],
    "a": 0,
    "exp": "Kural: \"Constructor var.\" Alt sınıf `super(...)` ile çağırır.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Arayüzden (`interface`) nesne üretilebilir mi?",
    "opts": [
     "Hayır, nesne yok",
     "Sadece default metot varsa",
     "Sadece constructor yazılırsa",
     "Evet"
    ],
    "a": 0,
    "exp": "Kural: \"Nesne yok.\"",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Arayüz tipinde referans tanımlanabilir mi? `YemekYiyebilir y = new Kedi();`",
    "opts": [
     "Sadece static metotlarda",
     "Hayır",
     "Sadece soyut sınıflarda olur",
     "Evet, referans var"
    ],
    "a": 3,
    "exp": "Kural: \"Referans var.\"",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Arayüz bir sınıfa hangi anahtar kelimeyle eklenir?",
    "opts": [
     "extends",
     "implements",
     "interface",
     "abstract"
    ],
    "a": 1,
    "exp": "Kural: \"implements ile kullanılır.\"",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Bir sınıf kaç arayüz uygulayabilir?",
    "opts": [
     "Bir",
     "İki",
     "Sadece üst sınıfı yoksa bir",
     "Sınırsız"
    ],
    "a": 3,
    "exp": "Kural: \"Bir sınıfın sınırsız arayüzü olabilir.\" Virgülle yazılır.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Arayüzdeki metotlar için hangisi doğrudur?",
    "opts": [
     "Hepsi gövdeli olmak zorundadır",
     "Hepsi private'tır",
     "Tüm metotlar soyuttur; private ve default metotlar gövdeli yazılabilir",
     "Metot yazılamaz, sadece alan olur"
    ],
    "a": 2,
    "exp": "Tahtadaki özet gövdesiz metotları anlatır. Java 8 ile default ve static, Java 9 ile private metotlar da gövde alabilir.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Arayüzdeki üyelerin erişim düzeyi nedir?",
    "opts": [
     "Her şey public",
     "Her şey private",
     "Her şey protected",
     "Paket düzeyi (default)"
    ],
    "a": 0,
    "exp": "Tahtada “Her şey public” yazıyor. Bu kural alanlar ve erişim belirleyicisi yazılmayan metotlar için geçerlidir. Java 9 ile private yardımcı metot da yazılabilir.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Arayüzde tanımlanan özellikler (alanlar) nasıldır?",
    "opts": [
     "Her nesnede ayrı değer alır",
     "Private'tır",
     "Sabittir (final), değiştirilemez",
     "Sadece constructor'da atanır"
    ],
    "a": 2,
    "exp": "Kural: \"Özellikler SABİT (final).\" Otomatik public static final.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Arayüzün constructor'ı var mıdır?",
    "opts": [
     "Yoktur",
     "Sadece default olarak",
     "Vardır",
     "Sadece bir tane olabilir"
    ],
    "a": 0,
    "exp": "Kural: \"Constructor yok.\"",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "`class Kedi extends Hayvan implements Kosabilir, SesCikarabilir, Surunebilir` tanımı neyi gösterir?",
    "opts": [
     "Kedi dört sınıftan kalıtım alır",
     "Hayvan, Kedi'den kalıtım alır",
     "Kedi tek bir sınıftan kalıtım alıp üç arayüzü uygular",
     "Kedi bir arayüzdür"
    ],
    "a": 2,
    "exp": "Önce extends (tek üst sınıf), sonra implements (birden çok arayüz, virgülle).",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "kalitim",
    "q": "NTP'nin dört temel kavramı hangileridir?",
    "opts": [
     "Sınıf, nesne, metot, değişken",
     "Public, private, protected, default",
     "Kalıtım, arayüz, döngü, dizi",
     "Kalıtım, kapsülleme, soyutlama, çok biçimlilik"
    ],
    "a": 3,
    "exp": "Dört temel kavram: Kalıtım (Inheritance), Kapsülleme (Encapsulation), Soyutlama (Abstraction), Çok Biçimlilik (Polymorphism).",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "kalitim",
    "q": "Kalıtımda alt sınıfın metodu yeniden yazması ve UML'deki kalıtım oku hangisidir?",
    "opts": [
     "private; dolu elmas",
     "override; UML'de düz çizgi + içi boş üçgen",
     "overload; kesikli çizgi",
     "interface; açık ok"
    ],
    "a": 1,
    "exp": "Kalıtımla gelen metot alt sınıfta override edilir; UML'de kalıtım ▷ (boş üçgen) ile çizilir.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "kapsulleme",
    "q": "UML'de kapsüllemeyi gösteren `+ − #` simgeleri sırasıyla hangi erişim belirleyicileridir?",
    "opts": [
     "public, private, protected",
     "private, public, protected",
     "protected, private, public",
     "public, protected, private"
    ],
    "a": 0,
    "exp": "UML: + public, − private, # protected.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "polimorfizm",
    "q": "`Hayvan h = new Kedi();` ve `ArrayList<Hayvan> liste;` hangi kavramın örneğidir?",
    "opts": [
     "Composition",
     "Çok biçimlilik (polymorphism)",
     "Aşırı yükleme",
     "Kapsülleme"
    ],
    "a": 1,
    "exp": "Üst sınıf referansı alt sınıf nesnesini tutar; listeye farklı alt sınıflar eklenir.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "uml",
    "q": "UML'de bir sınıftan Random'a çizilen ok ve sınıfın içindeki `Random r = new Random();` alanı neyi gösterir?",
    "opts": [
     "Composition: Random silinince sınıf da silinir",
     "Association: sınıf bir Random nesnesine sahiptir (has-a)",
     "Kalıtım: sınıf Random'dan türer",
     "Realization: Random bir arayüzdür"
    ],
    "a": 1,
    "exp": "Sınıfın içinde başka sınıf tipinde bir alan varsa bu bağlantıdır (has-a); ok sahip olandan sahip olunana çizilir.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "uml",
    "q": "UML'de sınıftan arayüze çizilen `- - - -▷` oku neyi gösterir?",
    "opts": [
     "Kalıtım",
     "Bağımlılık yok",
     "Gerçekleşme (realization): sınıf arayüzü uygular",
     "Aggregation"
    ],
    "a": 2,
    "exp": "Kesikli çizgi + boş üçgen = implements.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "exception",
    "q": "Hata olsa da olmasa da çalışan blok hangisidir?",
    "opts": [
     "try",
     "finally",
     "catch",
     "throws"
    ],
    "a": 1,
    "exp": "finally her durumda çalışır.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "generic",
    "q": "`Kutu<T>` içindeki `T` nedir?",
    "opts": [
     "Sabit",
     "Üst sınıf",
     "Arayüz",
     "Tip parametresi"
    ],
    "a": 3,
    "exp": "Kullanırken yerine Integer, String gibi tip yazılır.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "koleksiyon",
    "q": "Tekrar eden elemanı kabul etmeyen yapı hangisidir?",
    "opts": [
     "Dizi",
     "LinkedList",
     "ArrayList",
     "HashSet"
    ],
    "a": 3,
    "exp": "Set her elemandan bir tane tutar.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "koleksiyon",
    "q": "Anahtar–değer ikilisi tutan yapı hangisidir?",
    "opts": [
     "HashMap",
     "HashSet",
     "LinkedList",
     "ArrayList"
    ],
    "a": 0,
    "exp": "put(anahtar, değer), get(anahtar).",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "spring",
    "q": "MVC'de Model ile View arasındaki parça hangisidir?",
    "opts": [
     "Controller",
     "Class",
     "Code",
     "Collection"
    ],
    "a": 0,
    "exp": "Model – View – Controller.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "spring",
    "q": "Tomcat'i projeye hazır getiren hangisidir?",
    "opts": [
     "Spring Boot",
     "JVM",
     "HashMap",
     "UML"
    ],
    "a": 0,
    "exp": "Gömülü sunucu Spring Boot ile gelir.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "spring",
    "q": "Spring ile Spring Boot arasındaki ilişki nedir?",
    "opts": [
     "Spring Boot eskidir, yerine Spring gelmiştir",
     "Spring, Spring Boot'un içindeki sunucudur",
     "İkisi birbirinden bağımsız iki dildir",
     "Spring framework'tür, Spring Boot onun üzerine kuruludur"
    ],
    "a": 3,
    "exp": "Spring Boot, Spring'i hazır ayarlarla kullandırır.",
    "src": "Temel"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "GoF neyin kısaltmasıdır?",
    "opts": [
     "Graph of Files",
     "Group of Functions",
     "Generic Object Factory",
     "Gang of Four"
    ],
    "a": 3,
    "exp": "Dörtlü çete: tasarım desenleri kitabının yazarları.",
    "src": "Temel"
   }
  ]
 },
 {
  "id": "desenler",
  "title": "5 desen çalışma testi",
  "group": "hoca",
  "mode": "practice",
  "featured": true,
  "desc": "Factory, Observer, Strategy, Singleton, Builder: nedir, ne yapar, nerede kullanılır.",
  "questions": [
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Factory** deseni nedir?",
    "opts": [
     "Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir",
     "Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir",
     "Nesne üretme işini tek bir yerde toplayan desendir",
     "Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir",
     "Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir"
    ],
    "a": 2,
    "exp": "Factory: istenen türe göre doğru sınıftan nesne üretip verir. Örnek: kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi.",
    "why": {
     "3": "Bu Observer deseni.",
     "4": "Bu Strategy deseni.",
     "1": "Bu Singleton deseni.",
     "0": "Bu Builder deseni."
    },
    "alt": "factory"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Observer** deseni nedir?",
    "opts": [
     "Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir",
     "Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir",
     "Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir",
     "Nesne üretme işini tek bir yerde toplayan desendir",
     "Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir"
    ],
    "a": 0,
    "exp": "Observer: durum değişince listedeki bütün abonelere haber verir. Örnek: kanala video yüklenince bütün takipçilere bildirim gitmesi.",
    "why": {
     "3": "Bu Factory deseni.",
     "4": "Bu Strategy deseni.",
     "2": "Bu Singleton deseni.",
     "1": "Bu Builder deseni."
    },
    "alt": "observer"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Strategy** deseni nedir?",
    "opts": [
     "Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir",
     "Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir",
     "Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir",
     "Nesne üretme işini tek bir yerde toplayan desendir",
     "Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir"
    ],
    "a": 0,
    "exp": "Strategy: işin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar. Örnek: ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması.",
    "why": {
     "3": "Bu Factory deseni.",
     "2": "Bu Observer deseni.",
     "4": "Bu Singleton deseni.",
     "1": "Bu Builder deseni."
    },
    "alt": "strategy"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Singleton** deseni nedir?",
    "opts": [
     "Nesne üretme işini tek bir yerde toplayan desendir",
     "Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir",
     "Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir",
     "Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir",
     "Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir"
    ],
    "a": 3,
    "exp": "Singleton: her isteyene aynı nesneyi verir, ikincisini oluşturmaz. Örnek: bütün programın aynı ayar nesnesini kullanması.",
    "why": {
     "0": "Bu Factory deseni.",
     "4": "Bu Observer deseni.",
     "1": "Bu Strategy deseni.",
     "2": "Bu Builder deseni."
    },
    "alt": "singleton"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Builder** deseni nedir?",
    "opts": [
     "Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir",
     "Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir",
     "Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir",
     "Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir",
     "Nesne üretme işini tek bir yerde toplayan desendir"
    ],
    "a": 0,
    "exp": "Builder: parçaları adım adım ekler, sonda hazır nesneyi verir. Örnek: hamburgerin malzemeleri tek tek seçilerek hazırlanması.",
    "why": {
     "4": "Bu Factory deseni.",
     "2": "Bu Observer deseni.",
     "1": "Bu Strategy deseni.",
     "3": "Bu Singleton deseni."
    },
    "alt": "builder"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Factory** deseni ne iş yapar?",
    "opts": [
     "Parçaları adım adım ekler, sonda hazır nesneyi verir",
     "İstenen türe göre doğru sınıftan nesne üretip verir",
     "Durum değişince listedeki bütün abonelere haber verir",
     "İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar",
     "Her isteyene aynı nesneyi verir, ikincisini oluşturmaz"
    ],
    "a": 1,
    "exp": "Factory: istenen türe göre doğru sınıftan nesne üretip verir. Örnek: kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi.",
    "why": {
     "2": "Bu Observer deseni.",
     "3": "Bu Strategy deseni.",
     "4": "Bu Singleton deseni.",
     "0": "Bu Builder deseni."
    },
    "alt": "factory"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Observer** deseni ne iş yapar?",
    "opts": [
     "İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar",
     "Durum değişince listedeki bütün abonelere haber verir",
     "Her isteyene aynı nesneyi verir, ikincisini oluşturmaz",
     "İstenen türe göre doğru sınıftan nesne üretip verir",
     "Parçaları adım adım ekler, sonda hazır nesneyi verir"
    ],
    "a": 1,
    "exp": "Observer: durum değişince listedeki bütün abonelere haber verir. Örnek: kanala video yüklenince bütün takipçilere bildirim gitmesi.",
    "why": {
     "3": "Bu Factory deseni.",
     "0": "Bu Strategy deseni.",
     "2": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "observer"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Strategy** deseni ne iş yapar?",
    "opts": [
     "Durum değişince listedeki bütün abonelere haber verir",
     "İstenen türe göre doğru sınıftan nesne üretip verir",
     "İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar",
     "Her isteyene aynı nesneyi verir, ikincisini oluşturmaz",
     "Parçaları adım adım ekler, sonda hazır nesneyi verir"
    ],
    "a": 2,
    "exp": "Strategy: işin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar. Örnek: ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması.",
    "why": {
     "1": "Bu Factory deseni.",
     "0": "Bu Observer deseni.",
     "3": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "strategy"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Singleton** deseni ne iş yapar?",
    "opts": [
     "Parçaları adım adım ekler, sonda hazır nesneyi verir",
     "Her isteyene aynı nesneyi verir, ikincisini oluşturmaz",
     "Durum değişince listedeki bütün abonelere haber verir",
     "İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar",
     "İstenen türe göre doğru sınıftan nesne üretip verir"
    ],
    "a": 1,
    "exp": "Singleton: her isteyene aynı nesneyi verir, ikincisini oluşturmaz. Örnek: bütün programın aynı ayar nesnesini kullanması.",
    "why": {
     "4": "Bu Factory deseni.",
     "2": "Bu Observer deseni.",
     "3": "Bu Strategy deseni.",
     "0": "Bu Builder deseni."
    },
    "alt": "singleton"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Builder** deseni ne iş yapar?",
    "opts": [
     "Her isteyene aynı nesneyi verir, ikincisini oluşturmaz",
     "İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar",
     "İstenen türe göre doğru sınıftan nesne üretip verir",
     "Durum değişince listedeki bütün abonelere haber verir",
     "Parçaları adım adım ekler, sonda hazır nesneyi verir"
    ],
    "a": 4,
    "exp": "Builder: parçaları adım adım ekler, sonda hazır nesneyi verir. Örnek: hamburgerin malzemeleri tek tek seçilerek hazırlanması.",
    "why": {
     "2": "Bu Factory deseni.",
     "3": "Bu Observer deseni.",
     "1": "Bu Strategy deseni.",
     "0": "Bu Singleton deseni."
    },
    "alt": "builder"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Factory** deseni nerede kullanılır?",
    "opts": [
     "Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde",
     "Bildirim ve olay sistemlerinde",
     "Bir işin birden çok yapılış yolu olan yerlerde",
     "Programda tek olması gereken ortak nesnelerde",
     "Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde"
    ],
    "a": 0,
    "exp": "Factory: istenen türe göre doğru sınıftan nesne üretip verir. Örnek: kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi.",
    "why": {
     "1": "Bu Observer deseni.",
     "2": "Bu Strategy deseni.",
     "3": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "factory"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Observer** deseni nerede kullanılır?",
    "opts": [
     "Programda tek olması gereken ortak nesnelerde",
     "Bir işin birden çok yapılış yolu olan yerlerde",
     "Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde",
     "Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde",
     "Bildirim ve olay sistemlerinde"
    ],
    "a": 4,
    "exp": "Observer: durum değişince listedeki bütün abonelere haber verir. Örnek: kanala video yüklenince bütün takipçilere bildirim gitmesi.",
    "why": {
     "2": "Bu Factory deseni.",
     "1": "Bu Strategy deseni.",
     "0": "Bu Singleton deseni.",
     "3": "Bu Builder deseni."
    },
    "alt": "observer"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Strategy** deseni nerede kullanılır?",
    "opts": [
     "Bir işin birden çok yapılış yolu olan yerlerde",
     "Bildirim ve olay sistemlerinde",
     "Programda tek olması gereken ortak nesnelerde",
     "Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde",
     "Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde"
    ],
    "a": 0,
    "exp": "Strategy: işin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar. Örnek: ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması.",
    "why": {
     "3": "Bu Factory deseni.",
     "1": "Bu Observer deseni.",
     "2": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "strategy"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Singleton** deseni nerede kullanılır?",
    "opts": [
     "Programda tek olması gereken ortak nesnelerde",
     "Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde",
     "Bir işin birden çok yapılış yolu olan yerlerde",
     "Bildirim ve olay sistemlerinde",
     "Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde"
    ],
    "a": 0,
    "exp": "Singleton: her isteyene aynı nesneyi verir, ikincisini oluşturmaz. Örnek: bütün programın aynı ayar nesnesini kullanması.",
    "why": {
     "1": "Bu Factory deseni.",
     "3": "Bu Observer deseni.",
     "2": "Bu Strategy deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "singleton"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Builder** deseni nerede kullanılır?",
    "opts": [
     "Bir işin birden çok yapılış yolu olan yerlerde",
     "Bildirim ve olay sistemlerinde",
     "Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde",
     "Programda tek olması gereken ortak nesnelerde",
     "Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde"
    ],
    "a": 4,
    "exp": "Builder: parçaları adım adım ekler, sonda hazır nesneyi verir. Örnek: hamburgerin malzemeleri tek tek seçilerek hazırlanması.",
    "why": {
     "2": "Bu Factory deseni.",
     "1": "Bu Observer deseni.",
     "0": "Bu Strategy deseni.",
     "3": "Bu Singleton deseni."
    },
    "alt": "builder"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "Hangisi **Factory** desenine örnektir?",
    "opts": [
     "Kanala video yüklenince bütün takipçilere bildirim gitmesi",
     "Bütün programın aynı ayar nesnesini kullanması",
     "Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması",
     "Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi",
     "Hamburgerin malzemeleri tek tek seçilerek hazırlanması"
    ],
    "a": 3,
    "exp": "Factory: istenen türe göre doğru sınıftan nesne üretip verir. Örnek: kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi.",
    "why": {
     "0": "Bu Observer deseni.",
     "2": "Bu Strategy deseni.",
     "1": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "factory"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "Hangisi **Observer** desenine örnektir?",
    "opts": [
     "Kanala video yüklenince bütün takipçilere bildirim gitmesi",
     "Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi",
     "Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması",
     "Hamburgerin malzemeleri tek tek seçilerek hazırlanması",
     "Bütün programın aynı ayar nesnesini kullanması"
    ],
    "a": 0,
    "exp": "Observer: durum değişince listedeki bütün abonelere haber verir. Örnek: kanala video yüklenince bütün takipçilere bildirim gitmesi.",
    "why": {
     "1": "Bu Factory deseni.",
     "2": "Bu Strategy deseni.",
     "4": "Bu Singleton deseni.",
     "3": "Bu Builder deseni."
    },
    "alt": "observer"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "Hangisi **Strategy** desenine örnektir?",
    "opts": [
     "Bütün programın aynı ayar nesnesini kullanması",
     "Hamburgerin malzemeleri tek tek seçilerek hazırlanması",
     "Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi",
     "Kanala video yüklenince bütün takipçilere bildirim gitmesi",
     "Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması"
    ],
    "a": 4,
    "exp": "Strategy: işin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar. Örnek: ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması.",
    "why": {
     "2": "Bu Factory deseni.",
     "3": "Bu Observer deseni.",
     "0": "Bu Singleton deseni.",
     "1": "Bu Builder deseni."
    },
    "alt": "strategy"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "Hangisi **Singleton** desenine örnektir?",
    "opts": [
     "Bütün programın aynı ayar nesnesini kullanması",
     "Hamburgerin malzemeleri tek tek seçilerek hazırlanması",
     "Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi",
     "Kanala video yüklenince bütün takipçilere bildirim gitmesi",
     "Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması"
    ],
    "a": 0,
    "exp": "Singleton: her isteyene aynı nesneyi verir, ikincisini oluşturmaz. Örnek: bütün programın aynı ayar nesnesini kullanması.",
    "why": {
     "2": "Bu Factory deseni.",
     "3": "Bu Observer deseni.",
     "4": "Bu Strategy deseni.",
     "1": "Bu Builder deseni."
    },
    "alt": "singleton"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "Hangisi **Builder** desenine örnektir?",
    "opts": [
     "Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması",
     "Hamburgerin malzemeleri tek tek seçilerek hazırlanması",
     "Kanala video yüklenince bütün takipçilere bildirim gitmesi",
     "Bütün programın aynı ayar nesnesini kullanması",
     "Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi"
    ],
    "a": 1,
    "exp": "Builder: parçaları adım adım ekler, sonda hazır nesneyi verir. Örnek: hamburgerin malzemeleri tek tek seçilerek hazırlanması.",
    "why": {
     "4": "Bu Factory deseni.",
     "2": "Bu Observer deseni.",
     "0": "Bu Strategy deseni.",
     "3": "Bu Singleton deseni."
    },
    "alt": "builder"
   }
  ]
 },
 {
  "id": "karma1",
  "title": "Genel sınav 1",
  "desc": "Bütün konular + 1 desen: 20 desen, 40 tanım, 40 kod.",
  "questions": [
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Factory** deseni nedir?",
    "opts": [
     "Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir",
     "Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir",
     "Nesne üretme işini tek bir yerde toplayan desendir",
     "Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir",
     "Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir"
    ],
    "a": 2,
    "exp": "Factory: istenen türe göre doğru sınıftan nesne üretip verir. Örnek: kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi.",
    "why": {
     "3": "Bu Observer deseni.",
     "4": "Bu Strategy deseni.",
     "1": "Bu Singleton deseni.",
     "0": "Bu Builder deseni."
    },
    "alt": "factory",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Factory** deseni ne iş yapar?",
    "opts": [
     "Parçaları adım adım ekler, sonda hazır nesneyi verir",
     "İstenen türe göre doğru sınıftan nesne üretip verir",
     "Durum değişince listedeki bütün abonelere haber verir",
     "İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar",
     "Her isteyene aynı nesneyi verir, ikincisini oluşturmaz"
    ],
    "a": 1,
    "exp": "Factory: istenen türe göre doğru sınıftan nesne üretip verir. Örnek: kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi.",
    "why": {
     "2": "Bu Observer deseni.",
     "3": "Bu Strategy deseni.",
     "4": "Bu Singleton deseni.",
     "0": "Bu Builder deseni."
    },
    "alt": "factory",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Factory** deseni nerede kullanılır?",
    "opts": [
     "Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde",
     "Bildirim ve olay sistemlerinde",
     "Bir işin birden çok yapılış yolu olan yerlerde",
     "Programda tek olması gereken ortak nesnelerde",
     "Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde"
    ],
    "a": 0,
    "exp": "Factory: istenen türe göre doğru sınıftan nesne üretip verir. Örnek: kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi.",
    "why": {
     "1": "Bu Observer deseni.",
     "2": "Bu Strategy deseni.",
     "3": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "factory",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "Hangisi **Factory** desenine örnektir?",
    "opts": [
     "Kanala video yüklenince bütün takipçilere bildirim gitmesi",
     "Bütün programın aynı ayar nesnesini kullanması",
     "Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması",
     "Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi",
     "Hamburgerin malzemeleri tek tek seçilerek hazırlanması"
    ],
    "a": 3,
    "exp": "Factory: istenen türe göre doğru sınıftan nesne üretip verir. Örnek: kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi.",
    "why": {
     "0": "Bu Observer deseni.",
     "2": "Bu Strategy deseni.",
     "1": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "factory",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "kapsulleme",
    "q": "`m.bakiye = -500;` satırı (bakiye private) ne olur?",
    "opts": [
     "Derleme hatası",
     "Bakiye -500 olur",
     "Bakiye 0 olur",
     "Çalışma zamanında uyarı"
    ],
    "a": 0,
    "exp": "private alana sınıf dışından erişilemez.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "soyutlama",
    "q": "Soyutlama ile kapsülleme için hangisi doğrudur?",
    "opts": [
     "İkisi tamamen aynı şeydir",
     "Soyutlama sadece private ile yapılır",
     "İkisi birlikte kullanılamaz",
     "Kapsülleme abstract ile yapılır",
     "Soyutlama karmaşıklığı gizler, kapsülleme veriyi korur"
    ],
    "a": 4,
    "exp": "Banka örneğinde ikisi birlikte kullanılıyor.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "polimorfizm",
    "q": "Hangisi geçerli bir atamadır? (Kedi extends Hayvan)",
    "opts": [
     "new Kedi() = Hayvan h;",
     "Hayvan h = Kedi;",
     "Kedi k = (Hayvan) new Kedi();",
     "Kedi k = new Hayvan();",
     "Hayvan h = new Kedi();"
    ],
    "a": 4,
    "exp": "Üst tip referans alt tip nesneyi tutar; tersi olmaz.",
    "why": {
     "3": "Her hayvan kedi değildir: derleme hatası."
    },
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "arayuz",
    "q": "Hangisi doğru sıradır?",
    "opts": [
     "class Kedi implements A, B extends Hayvan",
     "class Kedi extends Hayvan, A, B",
     "class Kedi extends A implements Hayvan, B (Hayvan sınıf)",
     "class Kedi extends Hayvan implements A, B",
     "class Kedi implements Hayvan extends A"
    ],
    "a": 3,
    "exp": "Önce extends (tek sınıf), sonra implements (arayüzler, virgülle).",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "exception",
    "q": "Exception handling ne işe yarar?",
    "opts": [
     "Programı hızlandırır",
     "Çalışma sırasında oluşan hatayı yakalayıp programın devam etmesini sağlar",
     "Yazım hatalarını düzeltir",
     "Sınıfları soyut yapar",
     "Kodu şifreler"
    ],
    "a": 1,
    "exp": "try–catch ile hata kontrol altına alınır.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "koleksiyon",
    "q": "Bir sınıftaki öğrenci numaralarını **tekrarsız** tutmak için en uygun yapı hangisidir?",
    "opts": [
     "ArrayList",
     "String",
     "HashSet",
     "LinkedList",
     "Dizi"
    ],
    "a": 2,
    "exp": "Set her elemandan bir tane tutar.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "uml",
    "q": "UML'de arayüz nasıl gösterilir?",
    "opts": [
     "Adın üstünde «interface»",
     "Adı altı çizili",
     "Adın önüne # konur",
     "Kutu kesikli çizilir",
     "Adı kalın ve kırmızı"
    ],
    "a": 0,
    "exp": "Soyut sınıf italik/«abstract», arayüz «interface».",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "spring",
    "q": "CRUD hangi işlemlerin kısaltmasıdır?",
    "opts": [
     "Create, Read, Update, Delete",
     "Connect, Read, Use, Disconnect",
     "Copy, Run, Undo, Debug",
     "Class, Return, Use, Data",
     "Create, Return, Upload, Download"
    ],
    "a": 0,
    "exp": "Ekleme, okuma, güncelleme, silme.",
    "sec": "tanim"
   },
   {
    "type": "code",
    "topic": "kalitim",
    "title": "Kalıtım ve override",
    "q": "Kaplumbaga, Hayvan'dan kalıtım alsın ve kos() metodunu ezsin.",
    "code": "class Hayvan {\n    public void kos() { System.out.println(\"Hayvan kosuyor\"); }\n}\nclass Kaplumbaga {{1}} Hayvan {\n    {{2}}\n    public void {{3}}() {\n        {{4}}.kos();\n        System.out.println(\"Kaplumbaga yavas yuruyor\");\n    }\n}",
    "blanks": [
     {
      "ans": [
       "extends"
      ],
      "cs": true
     },
     {
      "ans": [
       "@Override"
      ],
      "cs": true
     },
     {
      "ans": [
       "kos"
      ],
      "cs": true
     },
     {
      "ans": [
       "super"
      ],
      "cs": true
     }
    ],
    "exps": [
     "Kalıtım extends ile.",
     "Ezme etiketi.",
     "Aynı imza: kos().",
     "Üst sınıfın sürümü super ile çağrılır."
    ],
    "expect": "Hayvan kosuyor / Kaplumbaga yavas yuruyor",
    "sec": "kod"
   },
   {
    "type": "code",
    "topic": "generic",
    "title": "Generic sınıf",
    "q": "Her tiple çalışan Kutu sınıfını tamamlayın.",
    "code": "import java.util.ArrayList;\nclass Kutu{{1}} {\n    ArrayList<{{2}}> liste = new ArrayList<>();\n    public void kutuyaKoy({{3}} eleman) {\n        liste.add(eleman);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kutu<{{4}}> k = new Kutu<>();\n        k.kutuyaKoy(\"Pazartesi\");\n        System.out.println(k.liste.size());\n    }\n}",
    "blanks": [
     {
      "ans": [
       "<T>"
      ],
      "cs": true
     },
     {
      "ans": [
       "T"
      ],
      "cs": true
     },
     {
      "ans": [
       "T"
      ],
      "cs": true
     },
     {
      "ans": [
       "String"
      ],
      "cs": true
     }
    ],
    "exps": [
     "Tip parametresi sınıf adından sonra.",
     "Liste de aynı tipi tutar.",
     "Parametrenin tipi T.",
     "Kelime konduğu için String."
    ],
    "expect": "1",
    "sec": "kod"
   }
  ]
 },
 {
  "id": "karma2",
  "title": "Genel sınav 2",
  "desc": "Bütün konular + 1 desen: 20 desen, 40 tanım, 40 kod.",
  "questions": [
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Observer** deseni nedir?",
    "opts": [
     "Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir",
     "Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir",
     "Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir",
     "Nesne üretme işini tek bir yerde toplayan desendir",
     "Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir"
    ],
    "a": 0,
    "exp": "Observer: durum değişince listedeki bütün abonelere haber verir. Örnek: kanala video yüklenince bütün takipçilere bildirim gitmesi.",
    "why": {
     "3": "Bu Factory deseni.",
     "4": "Bu Strategy deseni.",
     "2": "Bu Singleton deseni.",
     "1": "Bu Builder deseni."
    },
    "alt": "observer",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Observer** deseni ne iş yapar?",
    "opts": [
     "İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar",
     "Durum değişince listedeki bütün abonelere haber verir",
     "Her isteyene aynı nesneyi verir, ikincisini oluşturmaz",
     "İstenen türe göre doğru sınıftan nesne üretip verir",
     "Parçaları adım adım ekler, sonda hazır nesneyi verir"
    ],
    "a": 1,
    "exp": "Observer: durum değişince listedeki bütün abonelere haber verir. Örnek: kanala video yüklenince bütün takipçilere bildirim gitmesi.",
    "why": {
     "3": "Bu Factory deseni.",
     "0": "Bu Strategy deseni.",
     "2": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "observer",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Observer** deseni nerede kullanılır?",
    "opts": [
     "Programda tek olması gereken ortak nesnelerde",
     "Bir işin birden çok yapılış yolu olan yerlerde",
     "Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde",
     "Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde",
     "Bildirim ve olay sistemlerinde"
    ],
    "a": 4,
    "exp": "Observer: durum değişince listedeki bütün abonelere haber verir. Örnek: kanala video yüklenince bütün takipçilere bildirim gitmesi.",
    "why": {
     "2": "Bu Factory deseni.",
     "1": "Bu Strategy deseni.",
     "0": "Bu Singleton deseni.",
     "3": "Bu Builder deseni."
    },
    "alt": "observer",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "Hangisi **Observer** desenine örnektir?",
    "opts": [
     "Kanala video yüklenince bütün takipçilere bildirim gitmesi",
     "Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi",
     "Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması",
     "Hamburgerin malzemeleri tek tek seçilerek hazırlanması",
     "Bütün programın aynı ayar nesnesini kullanması"
    ],
    "a": 0,
    "exp": "Observer: durum değişince listedeki bütün abonelere haber verir. Örnek: kanala video yüklenince bütün takipçilere bildirim gitmesi.",
    "why": {
     "1": "Bu Factory deseni.",
     "2": "Bu Strategy deseni.",
     "4": "Bu Singleton deseni.",
     "3": "Bu Builder deseni."
    },
    "alt": "observer",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "kalitim",
    "q": "`class Kaplumbaga extends Hayvan { }` için hangisi doğrudur? (Hayvan'da `public int konum = 6;` ve `kos()` var)",
    "opts": [
     "Kaplumbaga soyut sınıf olur",
     "Kaplumbaga, konum ve kos()'u hiç yazmadan kullanabilir",
     "Kaplumbaga'nın hiç üyesi yoktur",
     "Derleme hatası verir",
     "Kaplumbaga, Hayvan'ın yapıcısını miras alır"
    ],
    "a": 1,
    "exp": "Kalıtımla public üyeler gelir. Yapıcılar miras alınmaz.",
    "why": {
     "4": "Yapıcılar miras alınmaz; super(...) ile çağrılır."
    },
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "kapsulleme",
    "q": "Kapsüllemenin temel fikri hangisidir?",
    "opts": [
     "Nesne üretmeyi engellemek",
     "Aynı adlı metotlar yazmak",
     "Alanları private yapıp erişimi getter/setter ile kontrol etmek",
     "Her şeyi public yapmak",
     "Bir sınıfı birden fazla sınıftan türetmek"
    ],
    "a": 2,
    "exp": "Veri gizlenir, kontrollü erişim verilir.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "soyutlama",
    "q": "Soyutlamanın tanımı hangisidir?",
    "opts": [
     "Nesneleri listede tutmak",
     "Nesnenin ne yaptığını gösterip nasıl yaptığını gizlemek",
     "Aynı adlı metotlar yazmak",
     "Alanları private yapmak",
     "Bir sınıftan başka sınıf türetmek"
    ],
    "a": 1,
    "exp": "Gereksiz ayrıntı gizlenir, sadece gerekli olan gösterilir.",
    "why": {
     "3": "Bu kapsüllemedir."
    },
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "polimorfizm",
    "q": "Overloading çok biçimliliğin hangi türüdür?",
    "opts": [
     "Çalışma zamanı (dinamik)",
     "Hiçbiri",
     "Derleme zamanı (statik)",
     "Kapsülleme türü"
    ],
    "a": 2,
    "exp": "Hangi metodun çağrılacağı derleyici tarafından parametrelere bakılarak seçilir.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "generic",
    "q": "`class Kutu<T>` tanımında `T` neyi gösterir?",
    "opts": [
     "Tip parametresini",
     "Tam sayı değişkenini",
     "Yapıcının adını",
     "Sınıfın üst sınıfını",
     "Bir arayüzü"
    ],
    "a": 0,
    "exp": "T = Type. Kullanırken yerine gerçek tip yazılır.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "koleksiyon",
    "q": "Dizi yerine ArrayList kullanmanın temel avantajı nedir?",
    "opts": [
     "Hiç hata vermez",
     "Tekrarlı elemanı engeller",
     "Yalnız sayı tutar",
     "Boyutu eleman eklendikçe büyür",
     "Anahtarla erişilir"
    ],
    "a": 3,
    "exp": "Dizinin boyutu oluşturulurken sabitlenir.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "uml",
    "q": "Bir `Dizin`in alt dizinleri yine `Dizin` ise bu ilişki hangisidir?",
    "opts": [
     "Generalization",
     "Aggregation",
     "Reflexive (dönüşlü) association",
     "Realization",
     "Composition"
    ],
    "a": 2,
    "exp": "Sınıfın kendisiyle ilişkisi.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "spring",
    "q": "MVC'nin açılımı nedir?",
    "opts": [
     "Method – Value – Code",
     "Main – Variable – Class",
     "Model – View – Controller",
     "Model – Version – Control",
     "Map – View – Collection"
    ],
    "a": 2,
    "exp": "Veri – ekran – aradaki denetleyici.",
    "sec": "tanim"
   },
   {
    "type": "code",
    "topic": "arayuz",
    "title": "Arayüz uygulama",
    "q": "Kedi, Hayvan'dan kalıtım alsın ve iki arayüzü uygulasın.",
    "code": "{{1}} Kosabilir { void kos(); }\ninterface SesCikarabilir { void sesCikar(); }\nabstract class Hayvan { }\nclass Kedi {{2}} Hayvan {{3}} Kosabilir, SesCikarabilir {\n    public void kos() { System.out.println(\"Kedi kosuyor\"); }\n    public void {{4}}() { System.out.println(\"Miyav\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kedi k = new Kedi();\n        k.kos();\n        k.sesCikar();\n    }\n}",
    "blanks": [
     {
      "ans": [
       "interface"
      ],
      "cs": true
     },
     {
      "ans": [
       "extends"
      ],
      "cs": true
     },
     {
      "ans": [
       "implements"
      ],
      "cs": true
     },
     {
      "ans": [
       "sesCikar"
      ],
      "cs": true
     }
    ],
    "exps": [
     "Arayüz tanımı.",
     "Önce sınıftan kalıtım.",
     "Sonra arayüzler.",
     "Arayüzün soyut metodu yazılmalı."
    ],
    "expect": "Kedi kosuyor / Miyav",
    "sec": "kod"
   },
   {
    "type": "code",
    "topic": "exception",
    "title": "try – catch – finally",
    "q": "Sıfıra bölme hatasını yakalayan kodu tamamlayın.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        {{1}} {\n            System.out.println(10 / 0);\n        } {{2}} ({{3}} e) {\n            System.out.println(\"Hata olustu\");\n        } {{4}} {\n            System.out.println(\"Bitti\");\n        }\n    }\n}",
    "blanks": [
     {
      "ans": [
       "try"
      ],
      "cs": true
     },
     {
      "ans": [
       "catch"
      ],
      "cs": true
     },
     {
      "ans": [
       "ArithmeticException",
       "Exception",
       "RuntimeException"
      ],
      "cs": true
     },
     {
      "ans": [
       "finally"
      ],
      "cs": true
     }
    ],
    "exps": [
     "Hata çıkabilecek kod try içinde.",
     "Hatayı catch yakalar.",
     "Sıfıra bölme ArithmeticException verir; genel Exception da olur.",
     "Her durumda çalışan blok finally."
    ],
    "expect": "Hata olustu / Bitti",
    "sec": "kod"
   }
  ]
 },
 {
  "id": "karma3",
  "title": "Genel sınav 3",
  "desc": "Bütün konular + 1 desen: 20 desen, 40 tanım, 40 kod.",
  "questions": [
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Strategy** deseni nedir?",
    "opts": [
     "Aynı işi yapan farklı algoritmaları ayrı sınıflara koyan desendir",
     "Çok parçalı, karmaşık bir nesneyi kurmaya yarayan desendir",
     "Bir nesnedeki değişikliği ona abone olan nesnelere duyuran desendir",
     "Nesne üretme işini tek bir yerde toplayan desendir",
     "Bir sınıftan yalnız bir nesne oluşmasını sağlayan desendir"
    ],
    "a": 0,
    "exp": "Strategy: işin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar. Örnek: ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması.",
    "why": {
     "3": "Bu Factory deseni.",
     "2": "Bu Observer deseni.",
     "4": "Bu Singleton deseni.",
     "1": "Bu Builder deseni."
    },
    "alt": "strategy",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Strategy** deseni ne iş yapar?",
    "opts": [
     "Durum değişince listedeki bütün abonelere haber verir",
     "İstenen türe göre doğru sınıftan nesne üretip verir",
     "İşin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar",
     "Her isteyene aynı nesneyi verir, ikincisini oluşturmaz",
     "Parçaları adım adım ekler, sonda hazır nesneyi verir"
    ],
    "a": 2,
    "exp": "Strategy: işin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar. Örnek: ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması.",
    "why": {
     "1": "Bu Factory deseni.",
     "0": "Bu Observer deseni.",
     "3": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "strategy",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "**Strategy** deseni nerede kullanılır?",
    "opts": [
     "Bir işin birden çok yapılış yolu olan yerlerde",
     "Bildirim ve olay sistemlerinde",
     "Programda tek olması gereken ortak nesnelerde",
     "Hangi türden nesne gerekeceğinin çalışırken belli olduğu yerlerde",
     "Çoğu isteğe bağlı, çok sayıda parçası olan nesnelerde"
    ],
    "a": 0,
    "exp": "Strategy: işin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar. Örnek: ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması.",
    "why": {
     "3": "Bu Factory deseni.",
     "1": "Bu Observer deseni.",
     "2": "Bu Singleton deseni.",
     "4": "Bu Builder deseni."
    },
    "alt": "strategy",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "desen",
    "q": "Hangisi **Strategy** desenine örnektir?",
    "opts": [
     "Bütün programın aynı ayar nesnesini kullanması",
     "Hamburgerin malzemeleri tek tek seçilerek hazırlanması",
     "Kargo türü seçilince standart ya da hızlı kargo nesnesinin üretilmesi",
     "Kanala video yüklenince bütün takipçilere bildirim gitmesi",
     "Ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması"
    ],
    "a": 4,
    "exp": "Strategy: işin yapılış yolunu çalışırken seçmeyi ve değiştirmeyi sağlar. Örnek: ödemenin kullanıcı seçimine göre kartla ya da nakit yapılması.",
    "why": {
     "2": "Bu Factory deseni.",
     "3": "Bu Observer deseni.",
     "0": "Bu Singleton deseni.",
     "1": "Bu Builder deseni."
    },
    "alt": "strategy",
    "sec": "desen"
   },
   {
    "type": "mc",
    "topic": "kalitim",
    "q": "`super(100, 60, 20, 20);` satırı nerede ve ne için yazılır?",
    "opts": [
     "Alt sınıf yapıcısının ilk satırında, üst sınıfın yapıcısını çağırmak için",
     "Üst sınıfta, alt sınıfı çağırmak için",
     "Arayüzde, sabit tanımlamak için",
     "main içinde, nesne oluşturmak için",
     "Herhangi bir metodun son satırında"
    ],
    "a": 0,
    "exp": "Hocanın Vampir yapıcısı: Karakter'in can, saldırı, savunma, kritik değerlerini verir.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "soyutlama",
    "q": "Araba sürerken motorun nasıl çalıştığını bilmeden direksiyon, gaz ve frenle arabayı kullanmak hangi kavrama örnektir?",
    "opts": [
     "Çok biçimlilik",
     "Kalıtım",
     "Composition",
     "Soyutlama",
     "Aşırı yükleme"
    ],
    "a": 3,
    "exp": "Klasik soyutlama örneği.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "polimorfizm",
    "q": "Hocanın oyununda `saldir(Karakter dusman)` metoduna Vampir, Elf, Ejderha nesneleri gönderilebilmesi neyi gösterir?",
    "opts": [
     "Arayüz zorunluluğunu",
     "Aşırı yüklemeyi",
     "Çok biçimliliği: parametre üst sınıf tipinde",
     "Composition'ı",
     "Kapsüllemeyi"
    ],
    "a": 2,
    "exp": "Karakter tipi her alt sınıf nesnesini kabul eder.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "karsilastirma",
    "q": "Hangisi **sadece soyut sınıf** için doğrudur?",
    "opts": [
     "Bir sınıf sınırsız sayıda uygulayabilir",
     "Her şey public'tir",
     "Alanlar otomatik static final'dır",
     "implements ile kullanılır",
     "Constructor vardır"
    ],
    "a": 4,
    "exp": "Arayüzün constructor'ı yoktur.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "generic",
    "q": "Hangisi generic kullanımının faydası **değildir**?",
    "opts": [
     "Tip dönüşümü gerektirmemesi",
     "Aynı sınıfın farklı tiplerle kullanılması",
     "Programın internete bağlanması",
     "Tip hatasını derlemede yakalaması",
     "Kod tekrarını azaltması"
    ],
    "a": 2,
    "exp": "Diğer dördü generic'in temel faydalarıdır.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "exception",
    "q": "`finally` bloğu ne zaman çalışır?",
    "opts": [
     "Program kapanınca",
     "Yalnız catch yoksa",
     "Hata olsa da olmasa da",
     "Yalnız hata olursa",
     "Yalnız hata olmazsa"
    ],
    "a": 2,
    "exp": "Her durumda çalışır; dosya kapatma gibi işler için uygundur.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "uml",
    "q": "\"Öğrenci 0 ya da sonsuz derse kaydolabilir\" ilişkisinde ders tarafına ne yazılır?",
    "opts": [
     "0..1",
     "1",
     "0..*",
     "1..*",
     "1..1"
    ],
    "a": 2,
    "exp": "Sıfır ya da daha fazla.",
    "sec": "tanim"
   },
   {
    "type": "mc",
    "topic": "spring",
    "q": "Spring nedir?",
    "opts": [
     "Yalnız ekran tasarlayan bir program",
     "Tomcat'in veritabanı",
     "Java ile büyük uygulamalar geliştirmek için kullanılan bir framework",
     "UML çizim aracı",
     "Java'nın içindeki bir döngü çeşidi"
    ],
    "a": 2,
    "exp": "Framework: üzerine kendi kodunu yazdığın hazır çatı.",
    "sec": "tanim"
   },
   {
    "type": "code",
    "topic": "kapsulleme",
    "title": "Getter ve setter",
    "q": "Banka hesabını kapsülleyin: alan private, setter negatif değeri reddetsin.",
    "code": "class Hesap {\n    {{1}} int bakiye = 100;\n    public int getBakiye() {\n        {{2}} bakiye;\n    }\n    public void setBakiye(int bakiye) {\n        if (bakiye >= 0) {\n            {{3}}.bakiye = bakiye;\n        }\n    }\n}",
    "blanks": [
     {
      "ans": [
       "private"
      ],
      "cs": true
     },
     {
      "ans": [
       "return"
      ],
      "cs": true
     },
     {
      "ans": [
       "this"
      ],
      "cs": true
     }
    ],
    "exps": [
     "Alan dışarıya kapalı.",
     "Getter değeri döndürür.",
     "Alan ile parametre aynı adlı: this."
    ],
    "expect": "100 / 40",
    "sec": "kod"
   },
   {
    "type": "code",
    "topic": "koleksiyon",
    "title": "HashMap",
    "q": "Plaka–şehir kaydını tamamlayın.",
    "code": "import java.util.HashMap;\npublic class Main {\n    public static void main(String[] args) {\n        {{1}}<Integer, String> sehirler = new HashMap<>();\n        sehirler.{{2}}(35, \"Izmir\");\n        sehirler.put(6, \"Ankara\");\n        System.out.println(sehirler.{{3}}(35));\n        System.out.println(sehirler.{{4}}());\n    }\n}",
    "blanks": [
     {
      "ans": [
       "HashMap"
      ],
      "cs": true
     },
     {
      "ans": [
       "put"
      ],
      "cs": true
     },
     {
      "ans": [
       "get"
      ],
      "cs": true
     },
     {
      "ans": [
       "size"
      ],
      "cs": true
     }
    ],
    "exps": [
     "Anahtar–değer yapısı.",
     "Map'e put ile eklenir.",
     "Anahtarla okunur.",
     "Kayıt sayısı size()."
    ],
    "expect": "Izmir / 2",
    "sec": "kod"
   }
  ]
 }
];
window.TOPIC_QUESTIONS = {
 "sinif": [
  {
   "type": "mc",
   "topic": "sinif",
   "q": "Yapıcı (constructor) için hangisi doğrudur?",
   "opts": [
    "Her zaman void döndürür",
    "Sınıfla aynı adı taşır ve dönüş tipi yoktur",
    "Bir sınıfta en fazla bir tane olabilir",
    "Elle çağrılması zorunludur",
    "Sadece static olabilir"
   ],
   "a": 1,
   "exp": "Nesne oluşturulurken (new) çalışır; aşırı yüklenerek birden fazla yazılabilir."
  },
  {
   "type": "mc",
   "topic": "sinif",
   "q": "Ekrana ne yazılır?",
   "opts": [
    "6 6",
    "20 20",
    "Derleme hatası",
    "6 20",
    "0 20"
   ],
   "a": 3,
   "exp": "Parametresiz yapıcı konumu 6 yapar, diğeri gelen değeri atar.",
   "code": "class Hayvan {\n    public int konum;\n    public Hayvan() { konum = 6; }\n    public Hayvan(int konum) { this.konum = konum; }\n}\n// main:\nHayvan a = new Hayvan();\nHayvan b = new Hayvan(20);\nSystem.out.println(a.konum + \" \" + b.konum);"
  },
  {
   "type": "mc",
   "topic": "sinif",
   "q": "`this.konum = konum;` satırında `this` ne işe yarar?",
   "opts": [
    "Alanı sabit yapar",
    "Üst sınıfa erişir",
    "Nesnenin alanını parametreden ayırır",
    "Yeni nesne oluşturur",
    "Metodu static yapar"
   ],
   "a": 2,
   "exp": "Alan ve parametre aynı adlı olduğunda `this.konum` alanı gösterir.",
   "why": {
    "1": "Üst sınıfa erişen super'dir."
   }
  },
  {
   "type": "mc",
   "topic": "sinif",
   "q": "Aynı sınıfta aynı adlı ama parametre listesi farklı metotlar yazmaya ne denir?",
   "opts": [
    "Ezme (overriding)",
    "Aşırı yükleme (overloading)",
    "Kapsülleme",
    "Soyutlama",
    "Kalıtım"
   ],
   "a": 1,
   "exp": "Overloading: aynı ad, farklı parametre sayısı ya da tipi.",
   "why": {
    "0": "Overriding alt sınıfta aynı imzayla yeniden yazmaktır."
   }
  },
  {
   "type": "mc",
   "topic": "sinif",
   "q": "Hiç yapıcı yazılmayan bir sınıf için hangisi doğrudur?",
   "opts": [
    "Java parametresiz varsayılan yapıcıyı kendisi ekler",
    "Derleme hatası verir",
    "Nesne oluşturulamaz",
    "Sınıf otomatik abstract olur",
    "Sadece static metotları çalışır"
   ],
   "a": 0,
   "exp": "Varsayılan (default) yapıcı."
  },
  {
   "type": "mc",
   "topic": "sinif",
   "q": "`public void Hayvan() { }` satırı `Hayvan` sınıfında ne olur?",
   "opts": [
    "Derleme hatası verir",
    "Soyut metot olur",
    "Statik yapıcı olur",
    "Parametresiz yapıcı olur",
    "Yapıcı değil, adı sınıfla aynı olan sıradan bir metot olur"
   ],
   "a": 4,
   "exp": "Yapıcının dönüş tipi yoktur; void yazılınca sıradan metot olur."
  },
  {
   "type": "mc",
   "topic": "sinif",
   "q": "Hocanın yarış örneğindeki `public final int PIST_UZUNLUGU = 100;` için hangisi doğrudur?",
   "opts": [
    "Metot olduğu için çağrılır",
    "Private'tır",
    "final olduğu için değeri sonradan değiştirilemez",
    "Her nesnede farklı değer alır",
    "Yapıcıdır"
   ],
   "a": 2,
   "exp": "final = sabit."
  },
  {
   "type": "fill",
   "topic": "sinif",
   "q": "Boşluğu doldurun: Tavsan sınıfından nesne oluşturulsun.",
   "code": "Tavsan t = ____ Tavsan();",
   "ans": [
    "new"
   ],
   "cs": true,
   "exp": "Nesne new ile üretilir."
  },
  {
   "type": "fill",
   "topic": "sinif",
   "q": "Boşluğu doldurun: alan, aynı adlı parametreden ayrılsın.",
   "code": "public Hayvan(int konum) {\n    ____.konum = konum;\n}",
   "ans": [
    "this"
   ],
   "cs": true,
   "exp": "this o anki nesneyi gösterir."
  }
 ],
 "kalitim": [
  {
   "type": "mc",
   "topic": "kalitim",
   "q": "Ekrana ne yazılır?",
   "opts": [
    "Tavsan kosuyor / Tavsan zipladi!",
    "Hayvan kosuyor / Tavsan zipladi!",
    "Derleme hatası",
    "Tavsan zipladi! / Tavsan kosuyor",
    "Tavsan zipladi!"
   ],
   "a": 0,
   "exp": "`super.kos()` önce üst sınıfın metodunu çalıştırır; getClass().getName() nesnenin gerçek sınıf adını verir: Tavsan.",
   "code": "class Hayvan {\n    public void kos() {\n        System.out.println(getClass().getName() + \" kosuyor\");\n    }\n}\nclass Tavsan extends Hayvan {\n    @Override\n    public void kos() {\n        super.kos();\n        System.out.println(\"Tavsan zipladi!\");\n    }\n}\n// main: new Tavsan().kos();",
   "why": {
    "1": "getClass().getName() nesnenin gerçek sınıfını verir; nesne Tavsan."
   }
  },
  {
   "type": "mc",
   "topic": "kalitim",
   "q": "`class Kaplumbaga extends Hayvan { }` için hangisi doğrudur? (Hayvan'da `public int konum = 6;` ve `kos()` var)",
   "opts": [
    "Kaplumbaga soyut sınıf olur",
    "Kaplumbaga, konum ve kos()'u hiç yazmadan kullanabilir",
    "Kaplumbaga'nın hiç üyesi yoktur",
    "Derleme hatası verir",
    "Kaplumbaga, Hayvan'ın yapıcısını miras alır"
   ],
   "a": 1,
   "exp": "Kalıtımla public üyeler gelir. Yapıcılar miras alınmaz.",
   "why": {
    "4": "Yapıcılar miras alınmaz; super(...) ile çağrılır."
   }
  },
  {
   "type": "mc",
   "topic": "kalitim",
   "q": "Java'da bir sınıf kaç sınıfı `extends` edebilir?",
   "opts": [
    "Arayüz sayısı kadar",
    "Sınırsız",
    "Hiç",
    "İki",
    "En fazla bir"
   ],
   "a": 4,
   "exp": "Tek kalıtım. Birden fazla yetenek arayüzlerle."
  },
  {
   "type": "mc",
   "topic": "kalitim",
   "q": "`super(100, 60, 20, 20);` satırı nerede ve ne için yazılır?",
   "opts": [
    "Alt sınıf yapıcısının ilk satırında, üst sınıfın yapıcısını çağırmak için",
    "Üst sınıfta, alt sınıfı çağırmak için",
    "Arayüzde, sabit tanımlamak için",
    "main içinde, nesne oluşturmak için",
    "Herhangi bir metodun son satırında"
   ],
   "a": 0,
   "exp": "Hocanın Vampir yapıcısı: Karakter'in can, saldırı, savunma, kritik değerlerini verir."
  },
  {
   "type": "mc",
   "topic": "kalitim",
   "q": "`@Override` etiketinin görevi nedir?",
   "opts": [
    "Kalıtımı engeller",
    "Metodu private yapar",
    "Metodun üst sınıftaki bir metodu ezdiğini belirtir; imza yanlışsa derleyici hata verir",
    "Yeni bir metot oluşturur",
    "Metodu static yapar"
   ],
   "a": 2,
   "exp": "@Override yazım hatalarını derleme anında yakalar."
  },
  {
   "type": "mc",
   "topic": "kalitim",
   "q": "\"is-a\" ilişkisi hangi kavramı anlatır?",
   "opts": [
    "Kapsülleme",
    "Kalıtım",
    "Association (has-a)",
    "Aşırı yükleme",
    "Composition"
   ],
   "a": 1,
   "exp": "\"Tavşan bir Hayvandır.\"",
   "why": {
    "2": "has-a sahiplik ilişkisidir."
   }
  },
  {
   "type": "mc",
   "topic": "kalitim",
   "q": "Üst sınıftaki `private int bakiye;` alanına alt sınıftan nasıl erişilir?",
   "opts": [
    "static yaparak",
    "Üst sınıfın public getter/setter metotlarıyla",
    "this.bakiye ile doğrudan",
    "Erişilemez ve değeri kullanılamaz",
    "super.bakiye ile doğrudan"
   ],
   "a": 1,
   "exp": "Hocanın Musteri sınıfı `this.bakiye += miktar` yerine getBakiye/setBakiye kullanıyor."
  },
  {
   "type": "mc",
   "topic": "kalitim",
   "q": "Kod derlenir mi?",
   "opts": [
    "Derleme hatası",
    "Evet, 100 yazar",
    "Evet, 0 yazar",
    "Çalışma zamanında hata"
   ],
   "a": 0,
   "exp": "private alan alt sınıftan doğrudan kullanılamaz.",
   "code": "class Insan { private int bakiye = 100; }\nclass Musteri extends Insan {\n    void yaz() { System.out.println(bakiye); }\n}"
  },
  {
   "type": "fill",
   "topic": "kalitim",
   "q": "Boşluğu doldurun: Vampir, Karakter'den kalıtım alsın.",
   "code": "public class Vampir ____ Karakter { }",
   "ans": [
    "extends"
   ],
   "cs": true,
   "exp": "Kalıtım extends ile.",
   "whyFill": {
    "implements": "implements arayüz içindir."
   }
  },
  {
   "type": "fill",
   "topic": "kalitim",
   "q": "Boşluğu doldurun: üst sınıftaki bilgiGoster() çalıştırılsın.",
   "code": "@Override\npublic void bilgiGoster() {\n    System.out.println(\"( o  o )\");\n    ____.bilgiGoster();\n}",
   "ans": [
    "super"
   ],
   "cs": true,
   "exp": "super üst sınıfa erişir."
  },
  {
   "type": "code",
   "topic": "kalitim",
   "title": "Kalıtım ve override",
   "q": "Kaplumbaga, Hayvan'dan kalıtım alsın ve kos() metodunu ezsin.",
   "code": "class Hayvan {\n    public void kos() { System.out.println(\"Hayvan kosuyor\"); }\n}\nclass Kaplumbaga {{1}} Hayvan {\n    {{2}}\n    public void {{3}}() {\n        {{4}}.kos();\n        System.out.println(\"Kaplumbaga yavas yuruyor\");\n    }\n}",
   "blanks": [
    {
     "ans": [
      "extends"
     ],
     "cs": true
    },
    {
     "ans": [
      "@Override"
     ],
     "cs": true
    },
    {
     "ans": [
      "kos"
     ],
     "cs": true
    },
    {
     "ans": [
      "super"
     ],
     "cs": true
    }
   ],
   "exps": [
    "Kalıtım extends ile.",
    "Ezme etiketi.",
    "Aynı imza: kos().",
    "Üst sınıfın sürümü super ile çağrılır."
   ],
   "expect": "Hayvan kosuyor / Kaplumbaga yavas yuruyor"
  }
 ],
 "kapsulleme": [
  {
   "type": "mc",
   "topic": "kapsulleme",
   "q": "Kapsüllemenin temel fikri hangisidir?",
   "opts": [
    "Nesne üretmeyi engellemek",
    "Aynı adlı metotlar yazmak",
    "Alanları private yapıp erişimi getter/setter ile kontrol etmek",
    "Her şeyi public yapmak",
    "Bir sınıfı birden fazla sınıftan türetmek"
   ],
   "a": 2,
   "exp": "Veri gizlenir, kontrollü erişim verilir."
  },
  {
   "type": "mc",
   "topic": "kapsulleme",
   "q": "Ekrana ne yazılır?",
   "opts": [
    "100 / 250",
    "100 / 100",
    "Derleme hatası",
    "0 / 250",
    "-500 / 250"
   ],
   "a": 0,
   "exp": "Setter negatif değeri reddediyor; bakiye 100 kalıyor, sonra 250.",
   "code": "class Insan {\n    private int bakiye = 100;\n    public int getBakiye() { return bakiye; }\n    public void setBakiye(int b) { if (b >= 0) bakiye = b; }\n}\n// main:\nInsan m = new Insan();\nm.setBakiye(-500);\nSystem.out.println(m.getBakiye());\nm.setBakiye(250);\nSystem.out.println(m.getBakiye());"
  },
  {
   "type": "mc",
   "topic": "kapsulleme",
   "q": "`m.bakiye = -500;` satırı (bakiye private) ne olur?",
   "opts": [
    "Derleme hatası",
    "Bakiye -500 olur",
    "Bakiye 0 olur",
    "Çalışma zamanında uyarı"
   ],
   "a": 0,
   "exp": "private alana sınıf dışından erişilemez."
  },
  {
   "type": "mc",
   "topic": "kapsulleme",
   "q": "`protected` üyeye kimler erişebilir?",
   "opts": [
    "Sadece main metodu",
    "Sadece aynı paket",
    "Sadece sınıfın kendisi",
    "Sınıfın kendisi, aynı paket ve alt sınıflar",
    "Herkes"
   ],
   "a": 3,
   "exp": "UML'de #.",
   "why": {
    "2": "Bu private.",
    "4": "Bu public.",
    "1": "Bu default (paket)."
   }
  },
  {
   "type": "mc",
   "topic": "kapsulleme",
   "q": "UML'de `- musteriNo : String` satırı ne anlatır?",
   "opts": [
    "Sabit alan",
    "public musteriNo metodu",
    "private, String tipinde musteriNo alanı",
    "Silinmiş alan",
    "protected alan"
   ],
   "a": 2,
   "exp": "− private, ardından ad ve tip."
  },
  {
   "type": "mc",
   "topic": "kapsulleme",
   "q": "Hocanın banka örneğinde `musteriNoOlustur()` metodunun private olmasının sebebi nedir?",
   "opts": [
    "Her yerden çağrılabilsin",
    "Soyut olsun",
    "static olsun",
    "Numarayı sadece sınıf kendi üretsin, dışarıdan çağrılıp değiştirilemesin",
    "Alt sınıflar ezebilsin"
   ],
   "a": 3,
   "exp": "Müşteri numarası dışarıdan sadece getMusteriNo() ile okunur."
  },
  {
   "type": "mc",
   "topic": "kapsulleme",
   "q": "Setter'ı olmayan ama getter'ı olan bir private alan nasıldır?",
   "opts": [
    "Sabit (final) olur",
    "Dışarıdan sadece yazılabilir",
    "Dışarıdan sadece okunabilir (salt okunur)",
    "public olur",
    "Hiç kullanılamaz"
   ],
   "a": 2,
   "exp": "musteriNo: getMusteriNo() var, setter yok."
  },
  {
   "type": "mc",
   "topic": "kapsulleme",
   "q": "Erişim belirleyici yazılmayan (default) bir alan nereden erişilir?",
   "opts": [
    "Hiçbir yerden",
    "Sadece alt sınıflardan",
    "Sadece sınıfın içinden",
    "Her yerden",
    "Aynı paketteki sınıflardan"
   ],
   "a": 4,
   "exp": "Paket düzeyi erişim, UML'de ~."
  },
  {
   "type": "fill",
   "topic": "kapsulleme",
   "q": "Boşluğu doldurun: bakiye dışarıdan doğrudan erişilemesin.",
   "code": "____ int bakiye;",
   "ans": [
    "private"
   ],
   "cs": true,
   "exp": "Kapsülleme için private."
  },
  {
   "type": "fill",
   "topic": "kapsulleme",
   "q": "Boşluğu doldurun: getter bakiyeyi döndürsün.",
   "code": "public int getBakiye() {\n    ____ bakiye;\n}",
   "ans": [
    "return"
   ],
   "cs": true,
   "exp": "Getter değeri return ile döndürür."
  },
  {
   "type": "code",
   "topic": "kapsulleme",
   "title": "Getter ve setter",
   "q": "Banka hesabını kapsülleyin: alan private, setter negatif değeri reddetsin.",
   "code": "class Hesap {\n    {{1}} int bakiye = 100;\n    public int getBakiye() {\n        {{2}} bakiye;\n    }\n    public void setBakiye(int bakiye) {\n        if (bakiye >= 0) {\n            {{3}}.bakiye = bakiye;\n        }\n    }\n}",
   "blanks": [
    {
     "ans": [
      "private"
     ],
     "cs": true
    },
    {
     "ans": [
      "return"
     ],
     "cs": true
    },
    {
     "ans": [
      "this"
     ],
     "cs": true
    }
   ],
   "exps": [
    "Alan dışarıya kapalı.",
    "Getter değeri döndürür.",
    "Alan ile parametre aynı adlı: this."
   ],
   "expect": "100 / 40"
  }
 ],
 "soyutlama": [
  {
   "type": "mc",
   "topic": "soyutlama",
   "q": "Soyutlamanın tanımı hangisidir?",
   "opts": [
    "Nesneleri listede tutmak",
    "Nesnenin ne yaptığını gösterip nasıl yaptığını gizlemek",
    "Aynı adlı metotlar yazmak",
    "Alanları private yapmak",
    "Bir sınıftan başka sınıf türetmek"
   ],
   "a": 1,
   "exp": "Gereksiz ayrıntı gizlenir, sadece gerekli olan gösterilir.",
   "why": {
    "3": "Bu kapsüllemedir."
   }
  },
  {
   "type": "mc",
   "topic": "soyutlama",
   "q": "Java'da soyutlama hangi araçlarla yapılır?",
   "opts": [
    "ArrayList ve Random",
    "static ve final",
    "for ve while",
    "private ve public",
    "abstract class ve interface"
   ],
   "a": 4,
   "exp": "Soyut sınıf kısmi, arayüz tam soyutlama sağlar."
  },
  {
   "type": "mc",
   "topic": "soyutlama",
   "q": "Araba sürerken motorun nasıl çalıştığını bilmeden direksiyon, gaz ve frenle arabayı kullanmak hangi kavrama örnektir?",
   "opts": [
    "Çok biçimlilik",
    "Kalıtım",
    "Composition",
    "Soyutlama",
    "Aşırı yükleme"
   ],
   "a": 3,
   "exp": "Klasik soyutlama örneği."
  },
  {
   "type": "mc",
   "topic": "soyutlama",
   "q": "Hocanın banka örneğinde `Main` sadece `m.paraCek(50)` çağırıyor; bakiye kontrolü sınıfın içinde. Bu durum hangi kavramı gösterir?",
   "opts": [
    "Reflexive association",
    "Kalıtım",
    "Soyutlama",
    "Overloading",
    "Realization"
   ],
   "a": 2,
   "exp": "Kullanıcı ne yapılacağını bilir, nasıl yapıldığını görmez."
  },
  {
   "type": "mc",
   "topic": "soyutlama",
   "q": "Soyutlama ile kapsülleme için hangisi doğrudur?",
   "opts": [
    "İkisi tamamen aynı şeydir",
    "Soyutlama sadece private ile yapılır",
    "İkisi birlikte kullanılamaz",
    "Kapsülleme abstract ile yapılır",
    "Soyutlama karmaşıklığı gizler, kapsülleme veriyi korur"
   ],
   "a": 4,
   "exp": "Banka örneğinde ikisi birlikte kullanılıyor."
  },
  {
   "type": "mc",
   "topic": "soyutlama",
   "q": "Ekrana ne yazılır?",
   "opts": [
    "Yetersiz Bakiye! / 100",
    "1100 / Yetersiz Bakiye!",
    "-3950",
    "Yetersiz Bakiye! / 1050",
    "1050"
   ],
   "a": 3,
   "exp": "100 − 50 + 1000 = 1050; 5000 çekilemez.",
   "code": "// Musteri: bakiye 100'den başlar\nm.paraCek(50);\nm.paraEkle(1000);\nm.paraCek(5000);\nSystem.out.println(m.getBakiye());"
  },
  {
   "type": "mc",
   "topic": "soyutlama",
   "q": "`public abstract void kos();` satırı soyutlamayı nasıl sağlar?",
   "opts": [
    "\"Her hayvan koşar\" der, nasıl koşacağını alt sınıfa bırakır",
    "kos() metodunu gizler",
    "kos()'u çağırmayı yasaklar",
    "kos()'u private yapar",
    "kos()'a varsayılan gövde verir"
   ],
   "a": 0,
   "exp": "Ne: imza. Nasıl: alt sınıfın gövdesi."
  },
  {
   "type": "fill",
   "topic": "soyutlama",
   "q": "Boşluğu doldurun: gövdesiz soyut metot.",
   "code": "public ____ void kos();",
   "ans": [
    "abstract"
   ],
   "cs": true,
   "exp": "Soyut metot abstract ile, gövdesiz."
  }
 ],
 "polimorfizm": [
  {
   "type": "mc",
   "topic": "polimorfizm",
   "q": "Hangisi geçerli bir atamadır? (Kedi extends Hayvan)",
   "opts": [
    "new Kedi() = Hayvan h;",
    "Hayvan h = Kedi;",
    "Kedi k = (Hayvan) new Kedi();",
    "Kedi k = new Hayvan();",
    "Hayvan h = new Kedi();"
   ],
   "a": 4,
   "exp": "Üst tip referans alt tip nesneyi tutar; tersi olmaz.",
   "why": {
    "3": "Her hayvan kedi değildir: derleme hatası."
   }
  },
  {
   "type": "mc",
   "topic": "polimorfizm",
   "q": "Ekrana ne yazılır?",
   "opts": [
    "Calisan / Musteri",
    "Calisan / Calisan",
    "Insan / Insan",
    "Musteri / Calisan",
    "Derleme hatası"
   ],
   "a": 0,
   "exp": "Her nesne kendi override ettiği sürümü çalıştırır.",
   "code": "ArrayList<Insan> insanlar = new ArrayList<>();\ninsanlar.add(new Calisan());\ninsanlar.add(new Musteri());\nfor (Insan i : insanlar) System.out.println(i.tur());\n// Insan.tur() \"Insan\", Calisan \"Calisan\", Musteri \"Musteri\" döndürür"
  },
  {
   "type": "mc",
   "topic": "polimorfizm",
   "q": "`Insan insan2 = new Musteri(\"Veli\"); insan2.bakiyeGoster();` (bakiyeGoster sadece Musteri'de) ne olur?",
   "opts": [
    "Derleme hatası",
    "Bakiye yazdırılır",
    "null yazdırılır",
    "Çalışma zamanında hata"
   ],
   "a": 0,
   "exp": "Çağrılabilecek metotlar referans tipine (Insan) göre belirlenir."
  },
  {
   "type": "mc",
   "topic": "polimorfizm",
   "q": "Çok biçimlilikte hangi metodun **sürümünün** çalışacağı neye göre belirlenir?",
   "opts": [
    "Nesnenin gerçek tipine (çalışma zamanında)",
    "Sınıfın paketine",
    "Değişkenin adına",
    "Metodun adının uzunluğuna",
    "Referansın tipine"
   ],
   "a": 0,
   "exp": "Dinamik bağlama: override edilmişse alt sınıfın sürümü çalışır.",
   "why": {
    "4": "Referans tipi hangi metotların çağrılabileceğini belirler, hangi sürümün çalışacağını değil."
   }
  },
  {
   "type": "mc",
   "topic": "polimorfizm",
   "q": "Ekrana ne yazılır?",
   "opts": [
    "Miyav / Hav / Miyav",
    "Derleme hatası",
    "Miyav / Miyav / Hav",
    "Ses / Ses / Ses",
    "Hav / Miyav / Miyav"
   ],
   "a": 0,
   "exp": "Her nesne kendi sesCikar() sürümünü çalıştırır.",
   "code": "Hayvan h = new Kedi();\nh.sesCikar();\nArrayList<Hayvan> liste = new ArrayList<>();\nliste.add(new Kopek());\nliste.add(new Kedi());\nfor (Hayvan x : liste) x.sesCikar();"
  },
  {
   "type": "mc",
   "topic": "polimorfizm",
   "q": "Overloading çok biçimliliğin hangi türüdür?",
   "opts": [
    "Çalışma zamanı (dinamik)",
    "Hiçbiri",
    "Derleme zamanı (statik)",
    "Kapsülleme türü"
   ],
   "a": 2,
   "exp": "Hangi metodun çağrılacağı derleyici tarafından parametrelere bakılarak seçilir."
  },
  {
   "type": "mc",
   "topic": "polimorfizm",
   "q": "Hocanın oyununda `saldir(Karakter dusman)` metoduna Vampir, Elf, Ejderha nesneleri gönderilebilmesi neyi gösterir?",
   "opts": [
    "Arayüz zorunluluğunu",
    "Aşırı yüklemeyi",
    "Çok biçimliliği: parametre üst sınıf tipinde",
    "Composition'ı",
    "Kapsüllemeyi"
   ],
   "a": 2,
   "exp": "Karakter tipi her alt sınıf nesnesini kabul eder."
  },
  {
   "type": "mc",
   "topic": "polimorfizm",
   "q": "`Object o = new String(\"Ali\");` neden geçerlidir?",
   "opts": [
    "new String kullanıldığı için",
    "Bütün sınıflar Object'ten türediği için",
    "Object soyut olduğu için",
    "Geçerli değildir",
    "String bir arayüz olduğu için"
   ],
   "a": 1,
   "exp": "Hocanın H4_1 örneği: Object her sınıfın en üst sınıfı."
  },
  {
   "type": "fill",
   "topic": "polimorfizm",
   "q": "Boşluğu doldurun: farklı karakterleri tutacak liste.",
   "code": "ArrayList<____> dusmanlar = new ArrayList<>();",
   "ans": [
    "Karakter"
   ],
   "cs": true,
   "exp": "Üst sınıf tipinde liste her alt sınıfı kabul eder."
  },
  {
   "type": "code",
   "topic": "polimorfizm",
   "title": "Çok biçimli liste",
   "q": "Farklı hayvanları tek listede tutup döngüyle ses çıkartın.",
   "code": "import java.util.ArrayList;\n\nabstract class Hayvan { public abstract void sesCikar(); }\nclass Kedi extends Hayvan { public void sesCikar() { System.out.println(\"Miyav\"); } }\nclass Kopek extends Hayvan { public void sesCikar() { System.out.println(\"Hav\"); } }\npublic class Main {\n    public static void main(String[] args) {\n        {{1}}<Hayvan> liste = new ArrayList<>();\n        liste.add({{2}} Kedi());\n        liste.add(new Kopek());\n        for ({{3}} h : liste) {\n            h.{{4}}();\n        }\n    }\n}",
   "blanks": [
    {
     "ans": [
      "ArrayList"
     ],
     "cs": true
    },
    {
     "ans": [
      "new"
     ],
     "cs": true
    },
    {
     "ans": [
      "Hayvan"
     ],
     "cs": true
    },
    {
     "ans": [
      "sesCikar"
     ],
     "cs": true
    }
   ],
   "exps": [
    "Liste tipi.",
    "Nesne new ile.",
    "Döngü değişkeni üst sınıf tipinde.",
    "Her nesne kendi sürümünü çalıştırır."
   ],
   "expect": "Miyav / Hav"
  }
 ],
 "soyut": [
  {
   "type": "mc",
   "topic": "soyut",
   "q": "Kod derlenir mi?",
   "opts": [
    "Derleme hatası",
    "Evet, Tekir yazar",
    "Evet, boş satır yazar",
    "Çalışma zamanında hata"
   ],
   "a": 0,
   "exp": "Soyut sınıftan nesne üretilmez.",
   "code": "abstract class Hayvan { }\n// main:\nHayvan h = new Hayvan();"
  },
  {
   "type": "mc",
   "topic": "soyut",
   "q": "Ekrana ne yazılır?",
   "opts": [
    "Isim : Tekir",
    "Derleme hatası",
    "Kedi kosuyor! / Isim : Tekir",
    "Isim : Tekir / Kedi kosuyor!",
    "Isim : null / Kedi kosuyor!"
   ],
   "a": 3,
   "exp": "Soyut sınıfın yapıcısı super(isim) ile çalışır; bilgiGoster normal metot, kos override.",
   "code": "abstract class Hayvan {\n    private String isim;\n    public Hayvan(String isim) { this.isim = isim; }\n    public void bilgiGoster() { System.out.println(\"Isim : \" + isim); }\n    public abstract void kos();\n}\nclass Kedi extends Hayvan {\n    public Kedi(String isim) { super(isim); }\n    public void kos() { System.out.println(\"Kedi kosuyor!\"); }\n}\n// main:\nHayvan h = new Kedi(\"Tekir\");\nh.bilgiGoster();\nh.kos();"
  },
  {
   "type": "mc",
   "topic": "soyut",
   "q": "Soyut metot için hangisi doğrudur?",
   "opts": [
    "Gövdesi zorunludur",
    "Sadece arayüzde yazılır",
    "Sadece private olabilir",
    "Alt sınıf yazmak zorunda değildir",
    "Gövdesi yoktur, noktalı virgülle biter"
   ],
   "a": 4,
   "exp": "`public abstract void kos();`"
  },
  {
   "type": "mc",
   "topic": "soyut",
   "q": "Soyut sınıftan türeyen ve soyut metodu yazmayan sınıf için ne olur?",
   "opts": [
    "Çalışma zamanında hata",
    "Metot private olur",
    "Metot otomatik boş gövdeyle eklenir",
    "Hiçbir şey olmaz",
    "Derleme hatası (ya da o sınıf da abstract olmalı)"
   ],
   "a": 4,
   "exp": "Soyut metotların hepsi yazılmalıdır."
  },
  {
   "type": "mc",
   "topic": "soyut",
   "q": "Bir sınıfta tek bir soyut metot varsa sınıf için ne söylenebilir?",
   "opts": [
    "Sınıf abstract olmak zorundadır",
    "Hiçbir şart yok",
    "Sınıf interface olur",
    "Sınıfın yapıcısı olamaz",
    "Sınıf final olmalıdır"
   ],
   "a": 0,
   "exp": "Soyut metot içeren sınıf abstract tanımlanmalı."
  },
  {
   "type": "mc",
   "topic": "soyut",
   "q": "Soyut sınıfta hangisi **olamaz**?",
   "opts": [
    "private alan",
    "Soyut metot",
    "new ile nesnesinin üretilmesi",
    "Yapıcı",
    "Normal (gövdeli) metot"
   ],
   "a": 2,
   "exp": "Diğerlerinin hepsi olabilir."
  },
  {
   "type": "mc",
   "topic": "soyut",
   "q": "UML'de soyut sınıf nasıl gösterilir?",
   "opts": [
    "Kesikli kutu",
    "Adı altı çizili",
    "Dolu elmasla",
    "Adı italik ya da üstünde «abstract»",
    "«interface» yazılır"
   ],
   "a": 3,
   "exp": "Sunum: abstract sınıf italik ya da <<abstract>> ile."
  },
  {
   "type": "mc",
   "topic": "soyut",
   "q": "Hangi durumda soyut sınıf seçilir?",
   "opts": [
    "Sadece sabit tanımlanacaksa",
    "Alt sınıflar ortak alan ve kod paylaşıyor ama bazı davranışlar farklıysa",
    "Bir sınıf birden çok yerden kalıtım alacaksa",
    "Farklı türden sınıflara sadece ortak yetenek kazandırılacaksa",
    "Hiç alan olmayacaksa"
   ],
   "a": 1,
   "exp": "Ortak kod → soyut sınıf; ortak yetenek → arayüz."
  },
  {
   "type": "fill",
   "topic": "soyut",
   "q": "Boşluğu doldurun: soyut sınıf tanımı.",
   "code": "public ____ class Hayvan { }",
   "ans": [
    "abstract"
   ],
   "cs": true,
   "exp": "abstract class."
  },
  {
   "type": "code",
   "topic": "soyut",
   "title": "Soyut sınıf",
   "q": "Soyut Hayvan sınıfını ve onu kullanan Kedi sınıfını tamamlayın.",
   "code": "{{1}} class Hayvan {\n    public abstract void kos();\n}\nclass Kedi {{2}} Hayvan {\n    @Override\n    public void kos() { System.out.println(\"Kedi kosuyor!\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        {{3}} h = new {{4}}();\n        h.kos();\n    }\n}",
   "blanks": [
    {
     "ans": [
      "abstract"
     ],
     "cs": true
    },
    {
     "ans": [
      "extends"
     ],
     "cs": true
    },
    {
     "ans": [
      "Hayvan",
      "Kedi",
      "var"
     ],
     "cs": true
    },
    {
     "ans": [
      "Kedi"
     ],
     "cs": true
    }
   ],
   "exps": [
    "Soyut sınıf.",
    "Soyut sınıf extends ile.",
    "Hayvan veya Kedi tipi kullanılabilir. Java 10 ve sonrasında var da geçerlidir.",
    "Nesne alt sınıftan üretilir."
   ],
   "expect": "Kedi kosuyor!"
  }
 ],
 "arayuz": [
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "Ekrana ne yazılır?",
   "opts": [
    "Derleme hatası",
    "Kedi cigniyor / Bu bir default metot / 5",
    "Kedi cigniyor / Bu bir default metot / Private metot kullanildi / 5",
    "Kedi cigniyor / 5",
    "Bu bir default metot / 5"
   ],
   "a": 2,
   "exp": "default metot gövdeli, private yardımcıyı çağırıyor; YAS sabit 5.",
   "code": "interface YemekYiyebilir {\n    int YAS = 5;\n    void cigneme();\n    private void yardimci() { System.out.println(\"Private metot kullanildi\"); }\n    default void istisna() {\n        System.out.println(\"Bu bir default metot\");\n        yardimci();\n    }\n}\nclass Kedi implements YemekYiyebilir {\n    public void cigneme() { System.out.println(\"Kedi cigniyor\"); }\n}\n// main:\nYemekYiyebilir y = new Kedi();\ny.cigneme();\ny.istisna();\nSystem.out.println(YemekYiyebilir.YAS);"
  },
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "`YemekYiyebilir.YAS = 10;` satırı ne olur? (arayüzde `int YAS = 5;`)",
   "opts": [
    "Derleme hatası",
    "YAS 10 olur",
    "Sadece o nesnede 10 olur",
    "Çalışma zamanında uyarı"
   ],
   "a": 0,
   "exp": "Arayüz alanları public static final."
  },
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "Arayüzde `void yutma();` yazılınca derleyici bunu nasıl yorumlar?",
   "opts": [
    "protected void yutma();",
    "default void yutma() {}",
    "static void yutma();",
    "public abstract void yutma();",
    "private void yutma() {}"
   ],
   "a": 3,
   "exp": "Arayüz metotları varsayılan olarak public abstract."
  },
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "Hangisi doğru sıradır?",
   "opts": [
    "class Kedi implements A, B extends Hayvan",
    "class Kedi extends Hayvan, A, B",
    "class Kedi extends A implements Hayvan, B (Hayvan sınıf)",
    "class Kedi extends Hayvan implements A, B",
    "class Kedi implements Hayvan extends A"
   ],
   "a": 3,
   "exp": "Önce extends (tek sınıf), sonra implements (arayüzler, virgülle)."
  },
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "Arayüzü uygulayan sınıf, arayüzdeki soyut metotları yazmazsa ne olur?",
   "opts": [
    "Hiçbir şey olmaz",
    "Metotlar otomatik eklenir",
    "Çalışma zamanında hata",
    "Derleme hatası (sınıf abstract değilse)"
   ],
   "a": 3,
   "exp": "Sözleşme: bütün soyut metotlar yazılmalı."
  },
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "Arayüzde hangi metot türleri gövdeli yazılabilir?",
   "opts": [
    "default ve private",
    "Sadece public",
    "Sadece abstract",
    "Hiçbiri",
    "protected ve final"
   ],
   "a": 0,
   "exp": "İkisi de gövdeli olabilir. Ayrıca static metot da gövde alır."
  },
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "Arayüzde constructor (yapıcı) yazılırsa ne olur?",
   "opts": [
    "Derleme hatası",
    "Nesne üretilebilir hâle gelir",
    "Uyarı verir ama çalışır",
    "Sadece default olarak çalışır"
   ],
   "a": 0,
   "exp": "Arayüzün yapıcısı olmaz."
  },
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "Java'da çoklu kalıtımın yerine ne kullanılır?",
   "opts": [
    "static sınıflar",
    "final sınıflar",
    "Paketler",
    "Birden çok arayüz uygulamak",
    "Birden çok extends"
   ],
   "a": 3,
   "exp": "implements A, B, C."
  },
  {
   "type": "mc",
   "topic": "arayuz",
   "q": "Kedi bir Hayvan, Robot ise Hayvan değil; ama ikisi de koşabiliyor. Ortak koşma yeteneği için en uygun yapı hangisi?",
   "opts": [
    "Robot extends Kedi",
    "Kosabilir soyut sınıfı ve iki extends",
    "Kosabilir arayüzü",
    "Hayvan soyut sınıfı",
    "static bir kos() metodu"
   ],
   "a": 2,
   "exp": "Farklı türden sınıflara ortak yetenek → arayüz (\"can-do\")."
  },
  {
   "type": "fill",
   "topic": "arayuz",
   "q": "Boşluğu doldurun: Kedi iki arayüzü uygulasın.",
   "code": "class Kedi extends Hayvan ____ YemekYiyebilir, Uyuyabilir { }",
   "ans": [
    "implements"
   ],
   "cs": true,
   "exp": "Arayüz implements ile.",
   "whyFill": {
    "extends": "extends sınıf içindir; arayüz implements ile."
   }
  },
  {
   "type": "fill",
   "topic": "arayuz",
   "q": "Boşluğu doldurun: arayüz tanımı.",
   "code": "public ____ Uyuyabilir {\n    void uyu();\n}",
   "ans": [
    "interface"
   ],
   "cs": true,
   "exp": "Arayüz interface ile tanımlanır."
  },
  {
   "type": "fill",
   "topic": "arayuz",
   "q": "Boşluğu doldurun: arayüzde gövdeli metot.",
   "code": "____ void istisna() {\n    System.out.println(\"Bu bir default metot\");\n}",
   "ans": [
    "default",
    "static",
    "private",
    "private static",
    "public default",
    "default public",
    "public static",
    "static public",
    "static private"
   ],
   "cs": true,
   "exp": "Örnek metot default ile devralınabilir. static ve Java 9 ile gelen private metotlar da gövdeli olabilir."
  },
  {
   "type": "code",
   "topic": "arayuz",
   "title": "Arayüz uygulama",
   "q": "Kedi, Hayvan'dan kalıtım alsın ve iki arayüzü uygulasın.",
   "code": "{{1}} Kosabilir { void kos(); }\ninterface SesCikarabilir { void sesCikar(); }\nabstract class Hayvan { }\nclass Kedi {{2}} Hayvan {{3}} Kosabilir, SesCikarabilir {\n    public void kos() { System.out.println(\"Kedi kosuyor\"); }\n    public void {{4}}() { System.out.println(\"Miyav\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kedi k = new Kedi();\n        k.kos();\n        k.sesCikar();\n    }\n}",
   "blanks": [
    {
     "ans": [
      "interface"
     ],
     "cs": true
    },
    {
     "ans": [
      "extends"
     ],
     "cs": true
    },
    {
     "ans": [
      "implements"
     ],
     "cs": true
    },
    {
     "ans": [
      "sesCikar"
     ],
     "cs": true
    }
   ],
   "exps": [
    "Arayüz tanımı.",
    "Önce sınıftan kalıtım.",
    "Sonra arayüzler.",
    "Arayüzün soyut metodu yazılmalı."
   ],
   "expect": "Kedi kosuyor / Miyav"
  }
 ],
 "karsilastirma": [
  {
   "type": "mc",
   "topic": "karsilastirma",
   "q": "Soyut sınıf ile arayüzün **ortak** özelliği hangisidir?",
   "opts": [
    "İkisi de implements ile kullanılır",
    "İkisinde de her şey public'tir",
    "İkisinin de constructor'ı vardır",
    "İkisinden de nesne üretilmez ama referans olabilir",
    "İkisinde de alanlar sabittir"
   ],
   "a": 3,
   "exp": "İkisinde de: nesne yok, referans var."
  },
  {
   "type": "mc",
   "topic": "karsilastirma",
   "q": "Hangisi **sadece arayüz** için doğrudur?",
   "opts": [
    "extends ile kullanılır",
    "private alan olabilir",
    "Bir sınıfın en fazla bir tane olabilir",
    "Constructor vardır",
    "Alanlar sabittir (final)"
   ],
   "a": 4,
   "exp": "Diğerleri soyut sınıfa ait."
  },
  {
   "type": "mc",
   "topic": "karsilastirma",
   "q": "Hangisi **sadece soyut sınıf** için doğrudur?",
   "opts": [
    "Bir sınıf sınırsız sayıda uygulayabilir",
    "Her şey public'tir",
    "Alanlar otomatik static final'dır",
    "implements ile kullanılır",
    "Constructor vardır"
   ],
   "a": 4,
   "exp": "Arayüzün constructor'ı yoktur."
  },
  {
   "type": "mc",
   "topic": "karsilastirma",
   "q": "\"is-a\" ve \"can-do\" ilişkileri sırasıyla hangi yapılara uygundur?",
   "opts": [
    "Arayüz, soyut sınıf",
    "Composition, aggregation",
    "Soyut sınıf (kalıtım), arayüz",
    "Private, public",
    "Overloading, overriding"
   ],
   "a": 2,
   "exp": "Kedi bir Hayvandır; Kedi koşabilir."
  },
  {
   "type": "mc",
   "topic": "karsilastirma",
   "q": "Bir sınıf hem soyut sınıftan kalıtım alıp hem arayüz uygulayabilir mi?",
   "opts": [
    "Evet: extends tek sınıf, implements birden çok arayüz",
    "Sadece iki arayüze kadar",
    "Hayır, ikisinden biri seçilmeli",
    "Sadece arayüz soyut sınıfı extends ederse"
   ],
   "a": 0,
   "exp": "Kedi extends Hayvan implements YemekYiyebilir, Uyuyabilir."
  },
  {
   "type": "fill",
   "topic": "karsilastirma",
   "q": "Boşluğu doldurun: arayüzün yapıcısı ____ .",
   "code": "// arayüzde constructor: ____",
   "ans": [
    "yok",
    "yoktur"
   ],
   "cs": false,
   "exp": "Kural: \"Constructor yok.\" Soyut sınıfta ise var."
  }
 ],
 "uml": [
  {
   "type": "mc",
   "topic": "uml",
   "q": "UML nedir?",
   "opts": [
    "Bir test aracı",
    "Java'nın bir kütüphanesi",
    "Bir programlama dili",
    "Sistem tasarımını görselleştiren genel amaçlı modelleme dili",
    "Bir veritabanı"
   ],
   "a": 3,
   "exp": "Yazılı (programlama) bir dil değildir."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "UML sınıf kutusunun üç bölümü yukarıdan aşağı hangileridir?",
   "opts": [
    "Sınıf adı, özellikler, metotlar",
    "Metotlar, özellikler, ad",
    "Ad, metotlar, yapıcılar",
    "Paket, sınıf, nesne",
    "Özellikler, ad, metotlar"
   ],
   "a": 0,
   "exp": "Ad / özellikler / metotlar."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "UML'de `+ eat() : int` neyi ifade eder?",
   "opts": [
    "Statik sabit",
    "protected int alanı",
    "private eat alanı",
    "eat adlı sınıf",
    "int döndüren public eat metodu"
   ],
   "a": 4,
   "exp": "+ public, ardından ad, : sonrası dönüş tipi."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "Kalıtım (generalization) UML'de nasıl çizilir?",
   "opts": [
    "Alt sınıftan üst sınıfa düz çizgi + içi boş üçgen",
    "Düz çizgi + açık ok",
    "Kesikli çizgi + boş üçgen",
    "Düz çizgi + dolu elmas",
    "Çizgi çizilmez"
   ],
   "a": 0,
   "exp": "\"Kaplumbağa bir Hayvandır\".",
   "why": {
    "2": "Bu realization (implements)."
   }
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "Realization (gerçekleşme) ilişkisi UML'de hangi ilişkiyi modeller ve nasıl çizilir?",
   "opts": [
    "Parça–bütün; dolu elmas",
    "Sınıf–arayüz ilişkisi; kesikli çizgi + boş üçgen",
    "Sınıf–sınıf kalıtımı; düz çizgi",
    "Nesne–nesne; noktalı daire",
    "Sahiplik; açık ok"
   ],
   "a": 1,
   "exp": "Sunum: \"Kesikli çizgi kullanılır.\""
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "Association (bağlantı) hangi ilişkiyi gösterir?",
   "opts": [
    "Sahiplik (has-a)",
    "Soyutlama",
    "Aşırı yükleme",
    "is-a",
    "Arayüz uygulama"
   ],
   "a": 0,
   "exp": "En çok kullanılan ilişki türü."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "\"Tekerlek arabanın parçasıdır ama araba yok olduğunda tekerlek varlığını sürdürebilir.\" Bu hangi ilişkidir?",
   "opts": [
    "Reflexive",
    "Aggregation (boş elmas)",
    "Composition (dolu elmas)",
    "Generalization",
    "Realization"
   ],
   "a": 1,
   "exp": "Zayıf parça ilişkisi.",
   "why": {
    "2": "Composition'da parça bütünle birlikte yok olur."
   }
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "\"Kalp insanın parçasıdır, insan yok olduğunda kalp de yok olur.\" Bu hangi ilişkidir?",
   "opts": [
    "Aggregation (boş elmas)",
    "Dependency yok",
    "Realization",
    "Composition (dolu elmas)",
    "Association"
   ],
   "a": 3,
   "exp": "Güçlü parça ilişkisi."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "Çokluk gösteriminde `1..*` ne anlama gelir?",
   "opts": [
    "Sıfır ya da bir",
    "Hiç",
    "Tam olarak bir",
    "Sıfır ya da daha fazla",
    "Bir ya da daha fazla"
   ],
   "a": 4,
   "exp": "0..* sıfır ya da daha fazla."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "\"Öğrenci 0 ya da sonsuz derse kaydolabilir\" ilişkisinde ders tarafına ne yazılır?",
   "opts": [
    "0..1",
    "1",
    "0..*",
    "1..*",
    "1..1"
   ],
   "a": 2,
   "exp": "Sıfır ya da daha fazla."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "Bir `Dizin`in alt dizinleri yine `Dizin` ise bu ilişki hangisidir?",
   "opts": [
    "Generalization",
    "Aggregation",
    "Reflexive (dönüşlü) association",
    "Realization",
    "Composition"
   ],
   "a": 2,
   "exp": "Sınıfın kendisiyle ilişkisi."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "Kodda `class Karakter { private Random r = new Random(); }` varsa UML'de Karakter ile Random arasında hangi ilişki çizilir?",
   "opts": [
    "Realization",
    "Association: Karakter → Random (has-a)",
    "Hiç ilişki çizilmez",
    "Random → Karakter kalıtım",
    "Generalization: Karakter ▷ Random"
   ],
   "a": 1,
   "exp": "Bağlantı (has-a): sınıfın içinde Random tipinde alan."
  },
  {
   "type": "mc",
   "topic": "uml",
   "q": "UML'de arayüz nasıl gösterilir?",
   "opts": [
    "Adın üstünde «interface»",
    "Adı altı çizili",
    "Adın önüne # konur",
    "Kutu kesikli çizilir",
    "Adı kalın ve kırmızı"
   ],
   "a": 0,
   "exp": "Soyut sınıf italik/«abstract», arayüz «interface»."
  },
  {
   "type": "fill",
   "topic": "uml",
   "q": "UML'de private erişim hangi simgeyle gösterilir?",
   "code": "____ isim : String",
   "ans": [
    "-",
    "−"
   ],
   "cs": false,
   "exp": "+ public, − private, # protected."
  },
  {
   "type": "fill",
   "topic": "uml",
   "q": "UML'de protected erişim hangi simgeyle gösterilir?",
   "code": "____ noOlustur() : String",
   "ans": [
    "#"
   ],
   "cs": false,
   "exp": "# protected."
  }
 ],
 "oyun": [
  {
   "type": "mc",
   "topic": "oyun",
   "q": "Oyundaki `Vampir()` yapıcısında `super(100, 60, 20, 20);` neyi yapar?",
   "opts": [
    "bilgiGoster()'i çağırır",
    "Karakter'in yapıcısına can, saldırı, savunma ve kritik oranını gönderir",
    "Vampir'i soyut yapar",
    "Ejderha'yı çağırır",
    "Yeni bir Karakter nesnesi oluşturup listeye ekler"
   ],
   "a": 1,
   "exp": "super(...) üst sınıf yapıcısı."
  },
  {
   "type": "mc",
   "topic": "oyun",
   "q": "Oyunda karakterlerin `can` alanı private, ama savaş sonunda `mc.getCan()` ile okunuyor. Bu hangi kavram?",
   "opts": [
    "Aşırı yükleme",
    "Realization",
    "Kalıtım",
    "Çok biçimlilik",
    "Kapsülleme"
   ],
   "a": 4,
   "exp": "private alan + getter."
  },
  {
   "type": "mc",
   "topic": "oyun",
   "q": "Her karakter `bilgiGoster()`'i ezip kendi ASCII resmini çiziyor, sonra `super.bilgiGoster()` çağırıyor. Bu hangi kavramlar?",
   "opts": [
    "Soyut metot zorunluluğu",
    "Kalıtım ve override",
    "Overloading ve kapsülleme",
    "Interface ve default",
    "Aggregation"
   ],
   "a": 1,
   "exp": "Override + super."
  },
  {
   "type": "mc",
   "topic": "oyun",
   "q": "`ArrayList<Karakter> dusmanlar` listesine Vampir, Elf, Ork eklenebilmesi hangi kavramdır?",
   "opts": [
    "Composition",
    "Kapsülleme",
    "Soyutlama",
    "Aşırı yükleme",
    "Çok biçimlilik"
   ],
   "a": 4,
   "exp": "Üst sınıf tipinde liste."
  },
  {
   "type": "mc",
   "topic": "oyun",
   "q": "`Main` sadece `new Oyun().baslat();` yazıyor; düşman seçimi ve savaş döngüsü Oyun sınıfında. Bu hangi kavram?",
   "opts": [
    "Realization",
    "Reflexive association",
    "Override",
    "Kalıtım",
    "Soyutlama"
   ],
   "a": 4,
   "exp": "Kullanıcı nasılını görmez."
  },
  {
   "type": "mc",
   "topic": "oyun",
   "q": "Karakter sınıfındaki `savun()` metodu private. Başka bir karakterin `dusman.savun()` metodu `saldir()` içinde nasıl çağrılabiliyor?",
   "opts": [
    "Arayüz sayesinde",
    "Çağrılamaz, kod hatalıdır",
    "private erişim sınıf düzeyindedir; aynı sınıfın kodu başka nesnenin private üyesine erişebilir",
    "super ile çağrıldığı için",
    "savun() aslında public'tir"
   ],
   "a": 2,
   "exp": "saldir() de Karakter sınıfının içinde."
  }
 ],
 "kargo": [
  {
   "type": "mc",
   "topic": "kargo",
   "q": "Kargo Projesi'nde `Gonderi` neden soyut sınıf yapılmıştır?",
   "opts": [
    "main metodunu içerdiği için",
    "Arayüz uygulayabilmek için zorunlu olduğundan",
    "Ortak alan ve kodu tutar, tek başına nesnesi anlamsızdır",
    "private alan kullanabilmek için",
    "Daha hızlı çalışması için"
   ],
   "a": 2,
   "exp": "Her kargo ya standart ya hızlıdır; \"gönderi\" yalnız ortak şablondur."
  },
  {
   "type": "mc",
   "topic": "kargo",
   "q": "`Sigortalanabilir` arayüzündeki `double standartSigortaUcreti = 100;` için hangisi doğrudur?",
   "opts": [
    "private bir alandır",
    "Her kargoda farklı değer alır",
    "Yapıcıda değer verilmelidir",
    "Setter ile değiştirilir",
    "Sabittir, değeri değiştirilemez"
   ],
   "a": 4,
   "exp": "Arayüz alanları kendiliğinden public static final olur."
  },
  {
   "type": "mc",
   "topic": "kargo",
   "q": "`Gonderi implements TeslimEdilebilir` yazıyor ama içinde `teslimEt()` metodu yok. Neden hata olmaz?",
   "opts": [
    "Arayüz metotları yazılmak zorunda değildir",
    "Hata olur, kod derlenmez",
    "teslimEt() default metottur",
    "Gonderi soyuttur; metodu alt sınıflar yazar",
    "Metot private olduğu için"
   ],
   "a": 3,
   "exp": "Zorunluluk ilk normal (soyut olmayan) alt sınıfa geçer."
  },
  {
   "type": "mc",
   "topic": "kargo",
   "q": "`StandartKargo` yapıcısındaki `super(takipNo, agirlik);` ne yapar?",
   "opts": [
    "Gonderi'nin yapıcısını çağırır",
    "Arayüzün metodunu çağırır",
    "Takip numarasını yazdırır",
    "Yeni bir HizliKargo üretir",
    "Listeye kargo ekler"
   ],
   "a": 0,
   "exp": "Ortak alanlar üst sınıfın yapıcısında doldurulur."
  },
  {
   "type": "mc",
   "topic": "kargo",
   "q": "Standart ve hızlı kargoların `ArrayList<Gonderi> kargolar` listesinde birlikte tutulması hangi prensiptir?",
   "opts": [
    "Kapsülleme",
    "Exception handling",
    "Çok biçimlilik",
    "Composition",
    "Aşırı yükleme"
   ],
   "a": 2,
   "exp": "Üst sınıf tipindeki liste alt sınıf nesnelerini tutar."
  },
  {
   "type": "fill",
   "topic": "kargo",
   "q": "Boşluğu doldurun: `Gonderi` iki arayüzü uygulasın.",
   "code": "abstract class Gonderi ____ Sigortalanabilir, TeslimEdilebilir { }",
   "ans": [
    "implements"
   ],
   "cs": true,
   "exp": "Arayüzler implements ile uygulanır."
  }
 ],
 "generic": [
  {
   "type": "mc",
   "topic": "generic",
   "q": "Generic (jenerik) sınıf nedir?",
   "opts": [
    "Kullanacağı tipi parametre olarak alan sınıf",
    "Ana metodu olmayan sınıf",
    "Birden çok üst sınıfı olan sınıf",
    "Nesnesi üretilemeyen sınıf",
    "Sadece sabit içeren sınıf"
   ],
   "a": 0,
   "exp": "Tip, nesne oluşturulurken belirlenir: `Kutu<Integer>`.",
   "why": {
    "3": "Bu soyut sınıfın özelliğidir."
   }
  },
  {
   "type": "mc",
   "topic": "generic",
   "q": "`class Kutu<T>` tanımında `T` neyi gösterir?",
   "opts": [
    "Tip parametresini",
    "Tam sayı değişkenini",
    "Yapıcının adını",
    "Sınıfın üst sınıfını",
    "Bir arayüzü"
   ],
   "a": 0,
   "exp": "T = Type. Kullanırken yerine gerçek tip yazılır."
  },
  {
   "type": "mc",
   "topic": "generic",
   "q": "Derste `IntKutu` ve `StringKutu` yerine `Kutu<T>` yazılmasının sebebi nedir?",
   "opts": [
    "Kalıtımı engellemek",
    "Programın daha az bellek kullanması",
    "Aynı kodu her tip için tekrar yazmamak",
    "Hataları yakalamak",
    "Metotları private yapmak"
   ],
   "a": 2,
   "exp": "İki sınıfın kodu aynıydı, yalnız tip farklıydı."
  },
  {
   "type": "mc",
   "topic": "generic",
   "q": "Hangisi doğru bir kullanımdır?",
   "opts": [
    "Kutu k<Integer> = new Kutu();",
    "Kutu<Integer> k = new Kutu<>();",
    "Kutu<int> k = new Kutu<>();",
    "Kutu[Integer] k = new Kutu[];",
    "Kutu(Integer) k = new Kutu();"
   ],
   "a": 1,
   "exp": "İlkel tip yazılamaz, sarmalayıcı sınıf (Integer) kullanılır.",
   "why": {
    "2": "int ilkel tiptir, generic tip olamaz."
   }
  },
  {
   "type": "mc",
   "topic": "generic",
   "q": "Bu kod için hangisi doğrudur?",
   "opts": [
    "Hiçbir şey yapmaz",
    "Çalışır, listeye ekler",
    "Derleme hatası verir",
    "\"Ali\" sayıya çevrilir",
    "Çalışırken hata verir"
   ],
   "a": 2,
   "exp": "Tip güvenliği: `Kutu<Integer>` yalnız Integer kabul eder.",
   "code": "Kutu<Integer> k = new Kutu<>();\nk.koy(\"Ali\");"
  },
  {
   "type": "mc",
   "topic": "generic",
   "q": "Ekrana ne yazar?",
   "opts": [
    "Kutu",
    "T",
    "Pazar",
    "0",
    "null"
   ],
   "a": 2,
   "exp": "T yerine String geldi, al() ilk elemanı String olarak döndürür.",
   "code": "class Kutu<T> {\n    ArrayList<T> liste = new ArrayList<>();\n    void koy(T e) { liste.add(e); }\n    T al() { return liste.get(0); }\n}\n\nKutu<String> k = new Kutu<>();\nk.koy(\"Pazar\");\nk.koy(\"Sali\");\nString s = k.al();\nSystem.out.println(s);",
   "oldSig": "Ekrana ne yazar?|Kutu<String> k = new Kutu<>();\nk.koy(\"Pazar\");\nk.koy(\"Sali\");\nString s = k.al();\nSystem.out.println(s);"
  },
  {
   "type": "mc",
   "topic": "generic",
   "q": "`class Kutu<T extends Number>` ne anlama gelir?",
   "opts": [
    "T yalnız String olabilir",
    "Kutu, Number sınıfından kalıtım alır",
    "T yalnız sayı tipleri olabilir",
    "T her tip olabilir",
    "Kutu en fazla bir sayı tutar"
   ],
   "a": 2,
   "exp": "Tip sınırlanır: Integer ve Double olur, String olmaz."
  },
  {
   "type": "mc",
   "topic": "generic",
   "q": "Hangisi generic kullanımının faydası **değildir**?",
   "opts": [
    "Tip dönüşümü gerektirmemesi",
    "Aynı sınıfın farklı tiplerle kullanılması",
    "Programın internete bağlanması",
    "Tip hatasını derlemede yakalaması",
    "Kod tekrarını azaltması"
   ],
   "a": 2,
   "exp": "Diğer dördü generic'in temel faydalarıdır."
  },
  {
   "type": "fill",
   "topic": "generic",
   "q": "Boşluğu doldurun: sınıf tip parametresi alsın.",
   "code": "class Kitap____ {\n    T icerik;\n}",
   "ans": [
    "<T>"
   ],
   "cs": true,
   "exp": "Tip parametresi sınıf adından sonra <T> ile yazılır."
  },
  {
   "type": "fill",
   "topic": "generic",
   "q": "Boşluğu doldurun: `int` değer tutacak bir kutu oluşturun.",
   "code": "Kutu<____> k = new Kutu<>();\nk.koy(5);",
   "ans": [
    "Integer"
   ],
   "cs": true,
   "exp": "int yerine sarmalayıcı sınıfı Integer yazılır.",
   "whyFill": {
    "int": "İlkel tipler generic tip olamaz."
   }
  },
  {
   "type": "code",
   "topic": "generic",
   "title": "Generic sınıf",
   "q": "Her tiple çalışan Kutu sınıfını tamamlayın.",
   "code": "import java.util.ArrayList;\nclass Kutu{{1}} {\n    ArrayList<{{2}}> liste = new ArrayList<>();\n    public void kutuyaKoy({{3}} eleman) {\n        liste.add(eleman);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Kutu<{{4}}> k = new Kutu<>();\n        k.kutuyaKoy(\"Pazartesi\");\n        System.out.println(k.liste.size());\n    }\n}",
   "blanks": [
    {
     "ans": [
      "<T>"
     ],
     "cs": true
    },
    {
     "ans": [
      "T"
     ],
     "cs": true
    },
    {
     "ans": [
      "T"
     ],
     "cs": true
    },
    {
     "ans": [
      "String"
     ],
     "cs": true
    }
   ],
   "exps": [
    "Tip parametresi sınıf adından sonra.",
    "Liste de aynı tipi tutar.",
    "Parametrenin tipi T.",
    "Kelime konduğu için String."
   ],
   "expect": "1"
  }
 ],
 "exception": [
  {
   "type": "mc",
   "topic": "exception",
   "q": "Exception handling ne işe yarar?",
   "opts": [
    "Programı hızlandırır",
    "Çalışma sırasında oluşan hatayı yakalayıp programın devam etmesini sağlar",
    "Yazım hatalarını düzeltir",
    "Sınıfları soyut yapar",
    "Kodu şifreler"
   ],
   "a": 1,
   "exp": "try–catch ile hata kontrol altına alınır."
  },
  {
   "type": "mc",
   "topic": "exception",
   "q": "`finally` bloğu ne zaman çalışır?",
   "opts": [
    "Program kapanınca",
    "Yalnız catch yoksa",
    "Hata olsa da olmasa da",
    "Yalnız hata olursa",
    "Yalnız hata olmazsa"
   ],
   "a": 2,
   "exp": "Her durumda çalışır; dosya kapatma gibi işler için uygundur."
  },
  {
   "type": "mc",
   "topic": "exception",
   "q": "Ekrana sırayla ne yazar?",
   "opts": [
    "A / C / D",
    "A / B / C / D",
    "B / C / D",
    "B / C",
    "C / D"
   ],
   "a": 2,
   "exp": "Hata çıkınca try'ın kalanı atlanır (A yok), catch ve finally çalışır, program devam eder.",
   "code": "int x = 5, y = 0;\ntry {\n    System.out.println(x / y);\n    System.out.println(\"A\");\n} catch (ArithmeticException e) {\n    System.out.println(\"B\");\n} finally {\n    System.out.println(\"C\");\n}\nSystem.out.println(\"D\");"
  },
  {
   "type": "mc",
   "topic": "exception",
   "q": "Bu kez `y = 5`. Ekrana sırayla ne yazar?",
   "opts": [
    "1 / C / D",
    "B / C / D",
    "1 / A / B / C / D",
    "1 / A / C / D",
    "1 / A / D"
   ],
   "a": 3,
   "exp": "Hata yok: try sonuna kadar gider, catch atlanır, finally yine çalışır.",
   "code": "int x = 5, y = 5;\ntry {\n    System.out.println(x / y);\n    System.out.println(\"A\");\n} catch (ArithmeticException e) {\n    System.out.println(\"B\");\n} finally {\n    System.out.println(\"C\");\n}\nSystem.out.println(\"D\");"
  },
  {
   "type": "mc",
   "topic": "exception",
   "q": "`throw` ile `throws` arasındaki fark nedir?",
   "opts": [
    "throw sınıflarda, throws arayüzlerde kullanılır",
    "throw yalnız finally içinde yazılır",
    "throw hatayı fırlatır, throws metodun hata fırlatabileceğini bildirir",
    "İkisi aynıdır",
    "throws hatayı yakalar, throw yazdırır"
   ],
   "a": 2,
   "exp": "throw metodun içinde, throws metodun başlığında."
  },
  {
   "type": "mc",
   "topic": "exception",
   "q": "Kendi hata sınıfımızı nasıl yazarız?",
   "opts": [
    "interface MyException",
    "class MyException throws Exception",
    "class MyException extends Exception",
    "abstract Exception MyException",
    "class MyException implements Exception"
   ],
   "a": 2,
   "exp": "Exception bir sınıftır, kalıtım extends ile yapılır.",
   "why": {
    "4": "Exception arayüz değil sınıftır."
   }
  },
  {
   "type": "mc",
   "topic": "exception",
   "q": "10 elemanlı dizide `dizi[15]` okunursa hangi hata oluşur?",
   "opts": [
    "ArrayIndexOutOfBoundsException",
    "NumberFormatException",
    "ArithmeticException",
    "NullPointerException",
    "ClassNotFoundException"
   ],
   "a": 0,
   "exp": "Dizinin sınırı aşılır."
  },
  {
   "type": "mc",
   "topic": "exception",
   "q": "Bu kod için hangisi doğrudur?",
   "opts": [
    "Hiçbir şey yazmaz",
    "\"Genel\" yazar",
    "\"Aritmetik\" yazar",
    "İkisini de yazar",
    "Derleme hatası: genel catch önce yazılmış"
   ],
   "a": 4,
   "exp": "Exception her hatayı yakalar, altındaki catch'e hiç sıra gelmez. Özelden genele yazılır.",
   "code": "try {\n    System.out.println(5 / 0);\n} catch (Exception e) {\n    System.out.println(\"Genel\");\n} catch (ArithmeticException a) {\n    System.out.println(\"Aritmetik\");\n}"
  },
  {
   "type": "mc",
   "topic": "exception",
   "q": "`e.getMessage()` ne verir?",
   "opts": [
    "Hatanın oluştuğu saati",
    "Hatanın sınıfını",
    "Hatanın satır numarasını",
    "Hata sayısını",
    "Hatanın açıklama metnini"
   ],
   "a": 4,
   "exp": "Örneğin 5 / 0 için \"/ by zero\"."
  },
  {
   "type": "fill",
   "topic": "exception",
   "q": "Boşluğu doldurun: hatayı yakalayan blok.",
   "code": "try {\n    int s = 5 / 0;\n} ____ (ArithmeticException e) {\n    System.out.println(\"Hata\");\n}",
   "ans": [
    "catch"
   ],
   "cs": true,
   "exp": "try içindeki hatayı catch yakalar."
  },
  {
   "type": "fill",
   "topic": "exception",
   "q": "Boşluğu doldurun: metot hata fırlatabileceğini bildirsin.",
   "code": "static void dene() ____ Exception {\n    throw new Exception(\"Bir hata!\");\n}",
   "ans": [
    "throws"
   ],
   "cs": true,
   "exp": "Metodun başlığında throws yazılır.",
   "whyFill": {
    "throw": "throw metodun içinde, hatayı fırlatırken yazılır."
   }
  },
  {
   "type": "code",
   "topic": "exception",
   "title": "try – catch – finally",
   "q": "Sıfıra bölme hatasını yakalayan kodu tamamlayın.",
   "code": "public class Main {\n    public static void main(String[] args) {\n        {{1}} {\n            System.out.println(10 / 0);\n        } {{2}} ({{3}} e) {\n            System.out.println(\"Hata olustu\");\n        } {{4}} {\n            System.out.println(\"Bitti\");\n        }\n    }\n}",
   "blanks": [
    {
     "ans": [
      "try"
     ],
     "cs": true
    },
    {
     "ans": [
      "catch"
     ],
     "cs": true
    },
    {
     "ans": [
      "ArithmeticException",
      "Exception",
      "RuntimeException"
     ],
     "cs": true
    },
    {
     "ans": [
      "finally"
     ],
     "cs": true
    }
   ],
   "exps": [
    "Hata çıkabilecek kod try içinde.",
    "Hatayı catch yakalar.",
    "Sıfıra bölme ArithmeticException verir; genel Exception da olur.",
    "Her durumda çalışan blok finally."
   ],
   "expect": "Hata olustu / Bitti"
  }
 ],
 "koleksiyon": [
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "Aynı elemanı birden çok kez tutabilen koleksiyon hangisidir?",
   "opts": [
    "HashSet",
    "Hiçbiri",
    "HashMap'in anahtarları",
    "ArrayList",
    "Set"
   ],
   "a": 3,
   "exp": "List tekrar kabul eder, Set etmez."
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "Ekrana sırayla ne yazar?",
   "opts": [
    "2022 / 2",
    "false / 3",
    "false / 2",
    "true / 3",
    "true / 2"
   ],
   "a": 2,
   "exp": "\"2022\" zaten var: add false döner, küme büyümez.",
   "code": "HashSet<String> kume = new HashSet<>();\nkume.add(\"2021\");\nkume.add(\"2022\");\nSystem.out.println(kume.add(\"2022\"));\nSystem.out.println(kume.size());"
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "Ekrana sırayla ne yazar?",
   "opts": [
    "null / 0",
    "Izmir (Yeni) / 2",
    "Izmir (Yeni) / 1",
    "Izmir / 1",
    "Izmir / 2"
   ],
   "a": 2,
   "exp": "Anahtar benzersizdir; aynı anahtara put eski değeri günceller.",
   "code": "HashMap<Integer, String> map = new HashMap<>();\nmap.put(35, \"Izmir\");\nmap.put(35, \"Izmir (Yeni)\");\nSystem.out.println(map.get(35));\nSystem.out.println(map.size());"
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "HashMap'e eleman hangi metotla eklenir?",
   "opts": [
    "add(anahtar, değer)",
    "push(değer)",
    "set(anahtar)",
    "put(anahtar, değer)",
    "insert(anahtar, değer)"
   ],
   "a": 3,
   "exp": "add List ve Set içindir.",
   "why": {
    "0": "add yalnız List ve Set'te var."
   }
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "Plaka numarasından şehir adına ulaşmak için en uygun yapı hangisidir?",
   "opts": [
    "HashMap<Integer, String>",
    "ArrayList<Integer>",
    "HashSet<String>",
    "int[]",
    "LinkedList<String>"
   ],
   "a": 0,
   "exp": "Anahtar (plaka) → değer (şehir)."
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "Bir sınıftaki öğrenci numaralarını **tekrarsız** tutmak için en uygun yapı hangisidir?",
   "opts": [
    "ArrayList",
    "String",
    "HashSet",
    "LinkedList",
    "Dizi"
   ],
   "a": 2,
   "exp": "Set her elemandan bir tane tutar."
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "`List<String> l = new ArrayList<>();` ifadesinde `List` ve `ArrayList` nedir?",
   "opts": [
    "İkisi de soyut sınıf",
    "List metot, ArrayList sınıf",
    "List sınıf, ArrayList arayüz",
    "List arayüz, ArrayList onu uygulayan sınıf",
    "İkisi de arayüz"
   ],
   "a": 3,
   "exp": "Üst tip referans, alt tip nesne: çok biçimlilik."
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "Ekrana ne yazar?",
   "opts": [
    "Ankara",
    "null",
    "0",
    "false",
    "99"
   ],
   "a": 1,
   "exp": "Anahtar yoksa get null döndürür.",
   "code": "HashMap<Integer, String> map = new HashMap<>();\nmap.put(6, \"Ankara\");\nSystem.out.println(map.get(99));"
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "Kendi `Ogrenci` sınıfımızın nesnelerini HashSet'te doğru karşılaştırmak için hangi metotlar override edilmelidir?",
   "opts": [
    "equals() ve hashCode()",
    "add() ve remove()",
    "get() ve set()",
    "compare() ve print()",
    "toString() ve main()"
   ],
   "a": 0,
   "exp": "Hocanın kod notu: \"equals ve hashCode metotlarının override edilmesi lazım\"."
  },
  {
   "type": "mc",
   "topic": "koleksiyon",
   "q": "Dizi yerine ArrayList kullanmanın temel avantajı nedir?",
   "opts": [
    "Hiç hata vermez",
    "Tekrarlı elemanı engeller",
    "Yalnız sayı tutar",
    "Boyutu eleman eklendikçe büyür",
    "Anahtarla erişilir"
   ],
   "a": 3,
   "exp": "Dizinin boyutu oluşturulurken sabitlenir."
  },
  {
   "type": "fill",
   "topic": "koleksiyon",
   "q": "Boşluğu doldurun: listeye eleman ekleyin.",
   "code": "ArrayList<String> gunler = new ArrayList<>();\ngunler.____(\"Sali\");",
   "ans": [
    "add"
   ],
   "cs": true,
   "exp": "List ve Set'e add ile eklenir."
  },
  {
   "type": "code",
   "topic": "koleksiyon",
   "title": "HashMap",
   "q": "Plaka–şehir kaydını tamamlayın.",
   "code": "import java.util.HashMap;\npublic class Main {\n    public static void main(String[] args) {\n        {{1}}<Integer, String> sehirler = new HashMap<>();\n        sehirler.{{2}}(35, \"Izmir\");\n        sehirler.put(6, \"Ankara\");\n        System.out.println(sehirler.{{3}}(35));\n        System.out.println(sehirler.{{4}}());\n    }\n}",
   "blanks": [
    {
     "ans": [
      "HashMap"
     ],
     "cs": true
    },
    {
     "ans": [
      "put"
     ],
     "cs": true
    },
    {
     "ans": [
      "get"
     ],
     "cs": true
    },
    {
     "ans": [
      "size"
     ],
     "cs": true
    }
   ],
   "exps": [
    "Anahtar–değer yapısı.",
    "Map'e put ile eklenir.",
    "Anahtarla okunur.",
    "Kayıt sayısı size()."
   ],
   "expect": "Izmir / 2"
  }
 ],
 "spring": [
  {
   "type": "mc",
   "topic": "spring",
   "q": "Spring nedir?",
   "opts": [
    "Yalnız ekran tasarlayan bir program",
    "Tomcat'in veritabanı",
    "Java ile büyük uygulamalar geliştirmek için kullanılan bir framework",
    "UML çizim aracı",
    "Java'nın içindeki bir döngü çeşidi"
   ],
   "a": 2,
   "exp": "Framework: üzerine kendi kodunu yazdığın hazır çatı."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "Spring framework'ün temel işi nedir?",
   "opts": [
    "Uygulamadaki nesneleri üretip birbirine bağlamak",
    "Java kodunu C#'a çevirmek",
    "Derleme hatalarını düzeltmek",
    "Sınıf diyagramı çizmek",
    "Dizileri sıralamak"
   ],
   "a": 0,
   "exp": "Nesneleri biz tek tek `new` ile üretip bağlamayız, Spring yapar."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "Dependency Injection (bağımlılık enjeksiyonu) ne demektir?",
   "opts": [
    "Sınıfın ihtiyaç duyduğu nesnenin dışarıdan verilmesi",
    "Projeye virüs taraması eklenmesi",
    "Nesnenin bütün alanlarının public yapılması",
    "Hatanın metot dışına fırlatılması",
    "Bir sınıfın iki sınıftan birden kalıtım alması"
   ],
   "a": 0,
   "exp": "H12'de `@Autowired` ile BookRepo nesnesini Spring verdi."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "Spring'deki IoC (Inversion of Control) fikri neyi anlatır?",
   "opts": [
    "Alt sınıfın üst sınıfa dönüşmesini",
    "Döngünün sondan başa çalışmasını",
    "İstemci ile sunucunun yer değiştirmesini",
    "Nesne üretme ve yönetme işinin Spring'e bırakılmasını",
    "try bloğunun catch'ten sonra çalışmasını"
   ],
   "a": 3,
   "exp": "Kontrol bizden framework'e geçer: tersine çevrilir."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "Spring'in ürettiği ve yönettiği nesneye ne ad verilir?",
   "opts": [
    "Generic",
    "Entry",
    "Token",
    "Thread",
    "Bean"
   ],
   "a": 4,
   "exp": "Bean'leri Spring üretir, saklar ve gereken yere verir."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "Spring en çok nerede kullanılır?",
   "opts": [
    "Web uygulamaları ve kurumsal sistemlerde",
    "Metin belgesi biçimlendirmede",
    "Fotoğraf düzenlemede",
    "İşletim sistemi çekirdeği yazmada",
    "Mikrodenetleyici programlamada"
   ],
   "a": 0,
   "exp": "Banka, alışveriş sitesi, web servisi gibi büyük projelerde."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "Spring Boot yerine düz Spring kullansaydık ne değişirdi?",
   "opts": [
    "Java yerine başka bir dil yazardık",
    "Ayarların ve sunucunun çoğunu biz hazırlardık",
    "Veritabanına hiç bağlanamazdık",
    "Controller yazamazdık",
    "Nesne kullanamazdık"
   ],
   "a": 1,
   "exp": "Spring Boot otomatik yapılandırma ve gömülü Tomcat getirir; işi yapan yine Spring'dir."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "Spring Boot için hangisi doğrudur?",
   "opts": [
    "Bir veritabanıdır",
    "Bir programlama dilidir",
    "Spring'i hazır ayarlarla kolayca kullanmayı sağlar",
    "Spring ile hiçbir ilgisi yoktur",
    "Java'nın eski adıdır"
   ],
   "a": 2,
   "exp": "Spring framework'tür; Spring Boot onun üzerine kuruludur."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "Derste \"Tomcat kullandık ama biz seçmedik\" denmesinin sebebi nedir?",
   "opts": [
    "Tomcat'in bir veritabanı olması",
    "Projede hiç sunucu olmaması",
    "Tomcat'in Windows ile gelmesi",
    "Spring Boot'un Tomcat'i hazır (gömülü) getirmesi",
    "Tomcat'in Java'nın parçası olması"
   ],
   "a": 3,
   "exp": "Otomatik yapılandırma sunucuyu da ayarlar."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "MVC'nin açılımı nedir?",
   "opts": [
    "Method – Value – Code",
    "Main – Variable – Class",
    "Model – View – Controller",
    "Model – Version – Control",
    "Map – View – Collection"
   ],
   "a": 2,
   "exp": "Veri – ekran – aradaki denetleyici."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "MVC'de **veriyi** temsil eden parça hangisidir?",
   "opts": [
    "Tomcat",
    "Controller",
    "View",
    "Model",
    "Repository adresi"
   ],
   "a": 3,
   "exp": "Tahtada: Model (data)."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "MVC'de kullanıcıdan gelen isteği alıp Model ile View arasında bağ kuran parça hangisidir?",
   "opts": [
    "View",
    "Controller",
    "H2",
    "Model",
    "Entity"
   ],
   "a": 1,
   "exp": "Tahtadaki çizimde Controller ortadadır."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "H12 kitap projesinde `Book` sınıfı MVC'nin hangi parçasıdır?",
   "opts": [
    "Controller",
    "Model",
    "Hiçbiri",
    "Sunucu",
    "View"
   ],
   "a": 1,
   "exp": "@Entity ile veritabanı tablosuna karşılık gelir."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "`@GetMapping(\"/getAllBooks\")` ne sağlar?",
   "opts": [
    "Veritabanının kurulmasını",
    "Sınıfın soyut olmasını",
    "Bu adrese gelen GET isteğinde metodun çalışmasını",
    "Kitapların silinmesini",
    "Metodun private olmasını"
   ],
   "a": 2,
   "exp": "GET okuma isteğidir."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "CRUD hangi işlemlerin kısaltmasıdır?",
   "opts": [
    "Create, Read, Update, Delete",
    "Connect, Read, Use, Disconnect",
    "Copy, Run, Undo, Debug",
    "Class, Return, Use, Data",
    "Create, Return, Upload, Download"
   ],
   "a": 0,
   "exp": "Ekleme, okuma, güncelleme, silme."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "`interface BookRepo extends JpaRepository<Book, Long>` içi boşken `bookRepo.findAll()` nasıl çalışır?",
   "opts": [
    "Çalışmaz, derleme hatası verir",
    "Metotlar JpaRepository'den gelir",
    "main metodu içinde tanımlıdır",
    "Tomcat yazar",
    "Metodu Book sınıfı yazar"
   ],
   "a": 1,
   "exp": "findAll, findById, save, deleteById hazır gelir."
  },
  {
   "type": "mc",
   "topic": "spring",
   "q": "`@Autowired` ne işe yarar?",
   "opts": [
    "Nesneyi new ile üretmek yerine Spring'in vermesini sağlar",
    "Hataları yakalar",
    "Sınıfı sabit yapar",
    "Metodu otomatik siler",
    "Portu değiştirir"
   ],
   "a": 0,
   "exp": "BookController, BookRepo'yu new yapmadan kullanır."
  },
  {
   "type": "fill",
   "topic": "spring",
   "q": "Boşluğu doldurun: web isteklerini karşılayan sınıfın işareti.",
   "code": "@____\npublic class BookController { }",
   "ans": [
    "RestController",
    "Controller"
   ],
   "cs": true,
   "exp": "Derste @RestController kullanıldı."
  },
  {
   "type": "fill",
   "topic": "spring",
   "q": "Boşluğu doldurun: kitap ekleme isteği.",
   "code": "@____(\"/addBook\")\npublic ResponseEntity<Book> addBook(@RequestBody Book book) { ... }",
   "ans": [
    "PostMapping"
   ],
   "cs": true,
   "exp": "Ekleme POST isteğiyle yapılır."
  }
 ],
 "desen": [
  {
   "type": "mc",
   "topic": "desen",
   "q": "Tasarım deseni nedir?",
   "opts": [
    "Hazır bir Java kütüphanesi",
    "Sık karşılaşılan tasarım problemlerine tekrar kullanılabilir çözüm kalıbı",
    "Veritabanı tablosu",
    "Bir programlama dili",
    "Ekran tasarımı programı"
   ],
   "a": 1,
   "exp": "Hazır kod değil, çözüm kalıbıdır."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "GoF (Gang of Four) kimlerdir?",
   "opts": [
    "Dört temel prensibin adı",
    "Dört sınıf çeşidi",
    "Spring Boot'un kurucuları",
    "Java'yı geliştiren ekip",
    "23 deseni anlatan kitabın dört yazarı"
   ],
   "a": 4,
   "exp": "Gamma, Helm, Johnson, Vlissides."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "GoF desenleri hangi üç gruba ayrılır?",
   "opts": [
    "Public, private, protected",
    "Yaratımsal, yapısal, davranışsal",
    "Liste, küme, harita",
    "Soyut, somut, genel",
    "Model, view, controller"
   ],
   "a": 1,
   "exp": "Creational, structural, behavioral.",
   "why": {
    "4": "Bu MVC'dir."
   }
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Nesnenin **nasıl oluşturulacağıyla** ilgilenen desen grubu hangisidir?",
   "opts": [
    "Jenerik",
    "Yaratımsal",
    "Yapısal",
    "Soyut",
    "Davranışsal"
   ],
   "a": 1,
   "exp": "Singleton, Factory Method, Builder bu gruptadır."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Uyumsuz iki arayüzü birlikte çalıştıran desen hangisidir?",
   "opts": [
    "State",
    "Memento",
    "Adapter",
    "Singleton",
    "Builder"
   ],
   "a": 2,
   "exp": "Priz dönüştürücü gibi; yapısal gruptadır."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Kargo programında türü verince doğru kargo nesnesini üreten **tek bir yer** isteniyor. Hangi desen uygundur?",
   "opts": [
    "Observer",
    "Singleton",
    "Builder",
    "Strategy",
    "Factory"
   ],
   "a": 4,
   "exp": "İstenen türe göre nesne üretmek fabrikanın işidir.",
   "why": {
    "2": "Builder tür seçmez, tek nesneyi adım adım kurar."
   }
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Bir nesne değiştiğinde abonelerine haber veren desen hangisidir?",
   "opts": [
    "Observer",
    "Builder",
    "Singleton",
    "Prototype",
    "Facade"
   ],
   "a": 0,
   "exp": "Yayıncı değişir, gözlemciler haber alır."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Ürünün fiyatı düşünce onu takip eden bütün kullanıcılara mesaj gidiyor. Hangi desen kullanılmıştır?",
   "opts": [
    "Strategy",
    "Observer",
    "Singleton",
    "Factory",
    "Builder"
   ],
   "a": 1,
   "exp": "Ürün yayıncı, kullanıcılar gözlemcidir."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Haritada rota; araba, yürüyüş ya da bisiklet seçimine göre başka türlü hesaplanıyor ve seçim **çalışırken** değişiyor. Hangi desen uygundur?",
   "opts": [
    "Factory",
    "Singleton",
    "Builder",
    "Observer",
    "Strategy"
   ],
   "a": 4,
   "exp": "Her hesaplama yolu ayrı bir stratejidir.",
   "why": {
    "0": "Factory nesne üretir; burada istenen, işin yapılış yolunu değiştirmek."
   }
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Bir sınıftan yalnız **bir** nesne oluşmasını sağlayan desen hangisidir?",
   "opts": [
    "Singleton",
    "Strategy",
    "Decorator",
    "Observer",
    "Adapter"
   ],
   "a": 0,
   "exp": "Her isteyene aynı nesne verilir."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Bütün sınıflar aynı veritabanı bağlantısını kullanmalı, ikincisi oluşmamalı. Hangi desen uygundur?",
   "opts": [
    "Observer",
    "Builder",
    "Singleton",
    "Strategy",
    "Factory"
   ],
   "a": 2,
   "exp": "Tek nesne, herkes için ortak."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "`Bilgisayar` nesnesinin çoğu isteğe bağlı 10 parçası var. Yalnız istenen parçaları ekleyerek kurmak için hangi desen uygundur?",
   "opts": [
    "Observer",
    "Builder",
    "Factory",
    "Singleton",
    "Strategy"
   ],
   "a": 1,
   "exp": "Adım adım, isteğe göre kurma işi Builder'ındır.",
   "why": {
    "2": "Factory hangi türün üretileceğini seçer, parçaları tek tek eklemez."
   }
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Factory kullanılan programa yeni bir ürün türü ekleniyor. Nesneyi isteyen kodda ne değişir?",
   "opts": [
    "Bütün eski ürün sınıfları silinir",
    "Ürünlerin hepsi tek nesneye çevrilir",
    "Kod her ürün için yeniden yazılır",
    "Bir şey değişmez; yeni sınıf yazılır, fabrikaya eklenir",
    "Bütün `new` satırları tek tek düzeltilir"
   ],
   "a": 3,
   "exp": "Üretim tek yerde olduğu için değişiklik de tek yerdedir."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Observer deseninde yayıncı ile gözlemciler arasındaki ilişki nasıldır?",
   "opts": [
    "Aralarında hiçbir ilişki yoktur",
    "Bire bir: her yayıncıya tek gözlemci",
    "Yayıncı gözlemcinin içinde tanımlanır",
    "Gözlemci yayıncının alt sınıfıdır",
    "Bire çok: bir yayıncı, birçok gözlemci"
   ],
   "a": 4,
   "exp": "Bir değişiklik bütün abonelere duyurulur."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Strategy kullanmak hangi sorunu azaltır?",
   "opts": [
    "Sınıfların paketlere ayrılmasını",
    "Arayüzlerin gövdesiz metot içermesini",
    "Bellekte birden çok nesne bulunmasını",
    "Her seçenek için uzayan if–else zincirini",
    "Hataların catch ile yakalanmasını"
   ],
   "a": 3,
   "exp": "Yeni seçenek için yeni sınıf yazılır, eski koda dokunulmaz."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Builder deseni en çok hangi sorunu çözer?",
   "opts": [
    "Programın çalışırken hata vermesini",
    "Arayüzün birden çok sınıfta kullanılmasını",
    "Abonelere geç haber gitmesini",
    "Çok parametreli, okunması zor yapıcıları",
    "Aynı nesnenin herkesçe paylaşılmasını"
   ],
   "a": 3,
   "exp": "`new Hamburger(true, false, true, 2)` yerine adları belli adımlar yazılır."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Factory ile Builder arasındaki fark nedir?",
   "opts": [
    "Factory tek nesne üretir, Builder abonelere haber verir",
    "Factory arayüzle, Builder yalnız ilkel tiplerle çalışır",
    "Factory hangi nesnenin üretileceğini seçer, Builder tek nesneyi adım adım kurar",
    "İkisi aynı desenin iki adıdır",
    "Factory davranışsal, Builder yapısal gruptadır"
   ],
   "a": 2,
   "exp": "İkisi de nesne üretmekle ilgilidir ama işleri farklıdır."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Hangi üçlünün **hepsi** yaratımsal desendir?",
   "opts": [
    "Singleton, Strategy, Adapter",
    "Factory, Singleton, Builder",
    "Factory, Observer, Builder",
    "Observer, Strategy, State",
    "Builder, Facade, Observer"
   ],
   "a": 1,
   "exp": "Üçü de nesnenin nasıl oluşturulacağıyla ilgilenir."
  },
  {
   "type": "mc",
   "topic": "desen",
   "q": "Observer ve Strategy hangi gruptadır?",
   "opts": [
    "Yaratımsal",
    "Hiçbiri; GoF deseni değiller",
    "Davranışsal",
    "Biri yaratımsal, biri yapısal",
    "Yapısal"
   ],
   "a": 2,
   "exp": "Nesnelerin nasıl haberleştiği ve işi nasıl paylaştığıyla ilgilenirler."
  }
 ]
};
window.EXTRA_CODE = [];
