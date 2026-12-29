/* tools/build.py üretir, elle düzenleme */
window.SORULAR = [
{
"n": 1,
"q": "Aşağıdakilerden hangisi hedefe olan tahmini uzaklığın veya maliyet bilgisinin kullanıldığı arama yöntemidir?",
"opts": [
"Yinelemeli",
"Tahmini",
"Bilgisiz",
"Bilgili"
],
"a": 3,
"exp": "Hedefe tahmini uzaklığı (sezgisel bilgi) kullanan aramalara bilgili (sezgisel) arama denir."
},
{
"n": 2,
"q": "Aşağıdakilerden hangisi denetimsiz öğrenme algoritmasıdır?",
"opts": [
"Karar ağaçları",
"Sinir ağları",
"PCA",
"Destek vektör makinesi"
],
"a": 2,
"exp": "PCA (temel bileşen analizi) etiketsiz veriyle çalışır; diğerleri denetimli öğrenme algoritmalarıdır."
},
{
"n": 3,
"q": "Ajanın gözlemlerinin tam olmadığı ortamlarda hangi tür ajan kullanılmaktadır?",
"opts": [
"Öğrenen",
"Hedef Tabanlı",
"Öğreten",
"Model Tabanlı"
],
"a": 3,
"exp": "Ortamı tam gözlemleyemeyen ajan, görmediği kısmı iç durum (model) tutarak tahmin eder: model tabanlı ajan."
},
{
"n": 4,
"q": "Aşağıdakilerden hangisi bilgili arama yöntemlerinde hedefe ulaşmada kullanılan parametredir?",
"opts": [
"Hedef düğün günü",
"Bağlantı sayısı",
"Başlangıç düğüm sayısı",
"Hedefe olan tahmini uzaklık"
],
"a": 3,
"exp": "Bilgili aramada hedefe olan tahmini uzaklık (sezgisel fonksiyon h(n)) kullanılır."
},
{
"n": 5,
"q": "Aşağıdakilerden hangisi denetimli öğrenmede kullanılan algoritmalar içerisinde yer almaz?",
"opts": [
"Naive bayes",
"Destek vektör makinesi",
"Kümeleme",
"Rastgele orman"
],
"a": 2,
"exp": "Kümeleme denetimsiz öğrenmedir; Naive Bayes, SVM ve rastgele orman denetimlidir."
},
{
"n": 6,
"q": "k-En yakın komşu algoritmasında belirtilen k parametresi aşağıdakilerden hangisini ifade etmektedir?",
"opts": [
"Komşu sayısı",
"Bias",
"En kısa mesafe",
"Gürultü"
],
"a": 0,
"exp": "k, sınıf kararında bakılan en yakın komşu sayısıdır."
},
{
"n": 7,
"q": "Turing Testi aşağıda verilen hangi soruya yanıt aramak için geliştirilen bir düşünce deneyidir?",
"opts": [
"Makine elektrik olmadan çalışabilir mi?",
"Her şeyi bilmek mümkün mü?",
"Yapay zekâ bize zarar verebilir mi?",
"Makine kahve yapabilir mi?"
],
"a": -1,
"exp": "Turing Testi “Makine düşünebilir mi?” sorusuna yanıt aramak için geliştirildi. Bu cevap şıklarda yok; sınavda bu soru düzeltilmiş hâliyle gelirse cevap “Makine düşünebilir mi?” olur."
},
{
"n": 8,
"q": "Aşağıdakilerden hangisi takviyeli öğrenme algoritması değildir?",
"opts": [
"Monte-Carlo Ağaç Arama",
"Q-Öğrenme",
"Zamansal Fark",
"T-SNE"
],
"a": 3,
"exp": "t-SNE bir boyut indirgeme / görselleştirme yöntemidir; diğerleri takviyeli öğrenme algoritmalarıdır."
},
{
"n": 9,
"q": "Aşağıdakilerden hangisi kümeleme algoritmaları içerisinde yer almaz?",
"opts": [
"Lojistik",
"Ağırlıklı ortalama oteleme",
"Hiyerarşik",
"K-means"
],
"a": 0,
"exp": "Lojistik regresyon bir sınıflandırma algoritmasıdır; diğerleri kümeleme algoritmasıdır."
},
{
"n": 10,
"q": "Aşağıdakilerden hangisi eğitim ve test verisinin kullanılmasının gerektiği öğrenme türüdür?",
"opts": [
"Denetimli",
"Bilgili",
"Takviyeli",
"Bilgisiz"
],
"a": 0,
"exp": "Denetimli öğrenmede model eğitim verisiyle öğrenir, test verisiyle sınanır."
},
{
"n": 11,
"q": "Aşağıdakilerden hangisi algoritma performansı ve stratejilerinin belirlenmesinde kullanılan kriterler arasında yer almaz?",
"opts": [
"Zaman karmaşıklığı",
"Optimizasyon maliyeti",
"Bellek karmaşıklığı",
"En iyi çözüm"
],
"a": 1,
"exp": "Arama stratejisi kriterleri: tamlık, zaman karmaşıklığı, bellek karmaşıklığı, en iyi çözüm (optimallik). “Optimizasyon maliyeti” bunlardan değil."
},
{
"n": 12,
"q": "Aşağıdakilerden hangisi mantıklı ajan tanımlayan kriterler arasında yer almaz?",
"opts": [
"Yapabileceği eylemler",
"Ortam hakkındaki ön bilgisi",
"Algı dizisi",
"Tasarımcı istekleri"
],
"a": 3,
"exp": "Mantıklı ajanı belirleyenler: performans ölçütü, ortam hakkındaki ön bilgi, yapabileceği eylemler ve algı dizisi. Tasarımcı istekleri değil."
},
{
"n": 13,
"q": "Aşağıda verilen arama yöntemlerinden hangisi optimal maliyetli arama yöntemi değildir?",
"opts": [
"Sığ öncelikli",
"Derinlik sınırlamalı",
"Yinelemeli derinleşen",
"Eşit maliyetli"
],
"a": 1,
"exp": "Derinlik sınırlamalı arama, çözüm sınırın altında kalırsa bulamaz ve en iyi çözümü garanti etmez."
},
{
"n": 14,
"q": "Yapay zekâ araştırmalarının en temel hedefi ____________ geliştirmektir. Yukarıdaki cümlede verilen boşluğa aşağıdakilerden hangisi gelmelidir?",
"opts": [
"mantıklı davranabilen sistemler",
"mantıklı düşünebilen sistemler",
"insan gibi davranan sistemler",
"makine gibi davranan sistemler"
],
"a": 0,
"exp": "Yapay zekânın temel hedefi mantıklı (rasyonel) davranabilen sistemler geliştirmektir."
},
{
"n": 15,
"q": "Türkiye'de veri korunmasını sağlamak için çıkarılan kanun aşağıdakilerden hangisidir?",
"opts": [
"Genel Veri Koruma Yönetmeliği",
"Özel Hayatı Koruma Kanunu",
"Kişisel Verileri Koruma Kanunu",
"Doğal Afet sigortası (DASK)"
],
"a": 2,
"exp": "Türkiye’de kişisel verileri koruyan kanun KVKK’dır (6698 sayılı). GDPR Avrupa Birliği’nindir."
},
{
"n": 16,
"q": "MNIST veri seti hangi problemin çözümünde kullanılabilecek bir veri kümesidir?",
"opts": [
"Doğal dil işleme",
"Ses tanıma",
"El yazısı tanıma",
"Hastalık teşhisi"
],
"a": 2,
"exp": "MNIST el yazısı rakam görüntülerinden oluşur: el yazısı tanıma."
},
{
"n": 17,
"q": "Aşağıdakilerden hangisi insan sinir hücresinde yer alan yapılardan biri değildir?",
"opts": [
"Sinaps",
"Dendrit",
"Sentriyol",
"Akson"
],
"a": 2,
"exp": "Sentriyol hücre bölünmesinde görev alan bir organeldir; sinir hücresine özgü yapılar dendrit, akson ve sinapstır."
},
{
"n": 18,
"q": "Aşağıdaki sınıflandırma algoritmalarının hangisinde eğitim verisi kullanılmaz?",
"opts": [
"Destek vektör makinesi",
"Karar ağacı",
"K-en yakın komşu",
"Naive Bayes"
],
"a": 2,
"exp": "Beklenen cevap k-en yakın komşu: ayrı bir eğitim aşaması yoktur, model kurmaz. Soru yine de tam doğru değil, çünkü tahmin sırasında etiketli eğitim örneklerine bakar."
},
{
"n": 19,
"q": "Aşağıdakilerden hangisi sınıf etiketleri için kullanılan veri tipidir?",
"opts": [
"Ayrık",
"Reel sayı",
"Sürekli",
"Metinsel"
],
"a": 0,
"exp": "Sınıf etiketleri ayrık (kategorik) değerlerdir."
},
{
"n": 20,
"q": "Aşağıdakilerden hangisi, makine gerçekten düşünebilir mi? Sorusunun cevabını bulmak için geliştirilmiş bir teorik testtir.",
"opts": [
"Çin odası testi",
"Turing testi",
"Sınıflandırma testi",
"Kümeleme testi"
],
"a": 1,
"exp": "Turing Testi “Makine düşünebilir mi?” sorusu için önerilmiş teorik bir testtir."
},
{
"n": 21,
"q": "Derin öğrenmede sıklıkla kullanılan ImageNet hangi tür bir veri kümesidir?",
"opts": [
"Sağlık",
"Görüntü",
"Metin",
"Ses"
],
"a": 1,
"exp": "ImageNet milyonlarca etiketli görüntüden oluşan bir veri kümesidir."
},
{
"n": 22,
"q": "Aşağıdakilerden hangisi el yazısıyla üretilmiş rakamların sınıflandırılması için kullanılan veri setidir?",
"opts": [
"MNIST",
"ImageNet",
"GPT",
"Jeopardy"
],
"a": 0,
"exp": "MNIST el yazısı rakamların (0–9) sınıflandırılması için kullanılır."
},
{
"n": 23,
"q": "Dış uyarıcı ve girdilerin bilgi işleme sistemine iletildiği alt sistem aşağıdakilerden hangisidir?",
"opts": [
"Motor bellek",
"Kavramsal bellek",
"Dış bellek",
"Algısal bellek"
],
"a": 3,
"exp": "Dış uyarıcılar bilgi işleme sistemine önce algısal (duyusal) bellek üzerinden girer."
},
{
"n": 24,
"q": "Yapay zekâ etiği ile ilgili aşağıdakilerden hangisi doğrudur?",
"opts": [
"Yapay zekâ, insan haklarına saygı göstermeli ve ayrımcılık yapmamalıdır.",
"Yapay zekânın sadece işletmeler tarafından kullanılması gerekmektedir.",
"Yapay zekânın kullanımı için yasal bir düzenleme yoktur.",
"Yapay zekânın insanlar üzerinde hiçbir etkisi yoktur."
],
"a": 0,
"exp": "Yapay zekâ etiği: insan haklarına saygı, ayrımcılık yapmama, şeffaflık."
},
{
"n": 25,
"q": "Ajanın şimdiye kadar ortamdan topladığı bilgilerin tüm geçmişine ne ad verilir?",
"opts": [
"Sistem günlüğü",
"Algı haritası",
"Akış diyagramı",
"Algı dizisi"
],
"a": 3,
"exp": "Ajanın o ana kadar algıladığı her şeyin geçmişine algı dizisi denir."
},
{
"n": 26,
"q": "Canlıların karakterini belirleyen ve bilgi taşıyan en küçük birimine ne ad verilir?",
"opts": [
"Popülasyon",
"Gen",
"Ribozom",
"Kromozom"
],
"a": 1,
"exp": "Kalıtsal bilgiyi taşıyan en küçük birim gendir."
},
{
"n": 27,
"q": "Derin öğrenmede tahminî değer ve gerçek değer arasındaki farkın hesaplandığı fonksiyon aşağıdakilerden hangisidir?",
"opts": [
"Güncelleme",
"Maliyet",
"Bildirim",
"Kayıp"
],
"a": 3,
"exp": "Tahmin ile gerçek değer arasındaki fark kayıp (loss) fonksiyonu ile hesaplanır."
},
{
"n": 28,
"q": "Rulet yöntemi genetik algoritmanın hangi aşamasında kullanılmaktadır?",
"opts": [
"Uygunluk fonksiyonu hesaplaması",
"Çaprazlama",
"Kodlama",
"Uygun neslin seçimi"
],
"a": 3,
"exp": "Rulet çarkı yöntemi, sonraki nesle aktarılacak bireylerin seçiminde (seçilim) kullanılır."
},
{
"n": 29,
"q": "Bir ajanın bulunduğu ortamda tespit ettiği ya da ajana girdi olarak verilen içeriğe ne ad verilir?",
"opts": [
"Algı",
"Eylem",
"Davranış",
"Fonksiyon"
],
"a": 0,
"exp": "Ajanın ortamdan aldığı girdiye algı denir."
},
{
"n": 30,
"q": "Aşağıdakilerden hangisi problem çözme aşamaları arasında yer almaz?",
"opts": [
"Optimizasyon",
"Kriterlerin belirlenmesi",
"Uygulama",
"Problemin tespiti"
],
"a": 0,
"exp": "Problem çözme aşamaları: problemin tespiti, kriterlerin belirlenmesi, çözüm üretme, uygulama… Optimizasyon bir aşama değildir."
},
{
"n": 31,
"q": "Aşağıdakilerden hangisi kümeleme algoritmalarının kullandığı öğrenme yöntemidir?",
"opts": [
"Denetimsiz",
"Takviyeli",
"Bilgili",
"Denetimli"
],
"a": 0,
"exp": "Kümeleme etiketsiz veriyle çalışır: denetimsiz öğrenme."
},
{
"n": 32,
"q": "Aşağıdakilerden hangisi eğitim ve test verisinin kullanılmasının gerektiği öğrenme türüdür?",
"opts": [
"Denetimsiz",
"Takviyeli",
"Denetimli",
"Bilgili"
],
"a": 2,
"exp": "Eğitim ve test verisi denetimli öğrenmede kullanılır."
},
{
"n": 33,
"q": "Aşağıdakilerden hangisi bilgisiz arama yöntemleri arasında yer almaz?",
"opts": [
"Derinlik sınırlı",
"Açgözlü",
"Eşit maliyetli",
"Derinlik öncelikli"
],
"a": 1,
"exp": "Açgözlü (greedy) arama sezgisel bilgi kullanır, yani bilgili aramadır."
},
{
"n": 34,
"q": "Aşağıdakilerden hangisi makine öğrenmesi geliştiricisinin mutlaka sahip olması gereken yetenekler arasında yer almaz?",
"opts": [
"Veri modelleme",
"Veri toplama",
"Algoritma tasarımı",
"Programlama"
],
"a": 1,
"exp": "Makine öğrenmesi geliştiricisinin temel yetenekleri: programlama, veri modelleme, algoritma tasarımı. Veri toplama bu listede yer almaz."
},
{
"n": 35,
"q": "Aşağıdakilerden hangisi hiyerarşik kümelemede temsil edilen ağaca verilen addır?",
"opts": [
"Düğüm",
"Diyagram",
"Dendogram",
"Şema"
],
"a": 2,
"exp": "Hiyerarşik kümelemenin ağaç gösterimine dendrogram denir."
},
{
"n": 36,
"q": "Aşağıdakilerden hangisi bir durumun, hedefe yakınlığının kestirilemediği arama yöntemidir?",
"opts": [
"Yinelemeli",
"Açgözlü",
"Merkezcil",
"Bilgisiz"
],
"a": 3,
"exp": "Bilgisiz aramada bir durumun hedefe ne kadar yakın olduğu kestirilemez."
},
{
"n": 37,
"q": "Zihnin olaylar ve insanlar hakkındaki analiz yapabilme yeteneğine ne ad verilir?",
"opts": [
"Muhakeme",
"Planlama",
"Problem Çözme",
"Düşünme"
],
"a": 0,
"exp": "Olaylar ve insanlar hakkında analiz yapabilme yeteneği muhakemedir (akıl yürütme)."
},
{
"n": 38,
"q": "Aşağıdakilerden hangisi yapay zekânın gelişmesini sağlayan eleştirel sorulardan biri değildir?",
"opts": [
"Makine neden düşünemez?",
"Makine düşünebilir mi?",
"Düşünen bilgisayarı nasıl test edebiliriz?",
"Çözüme nasıl ulaşırız?"
],
"a": 3,
"exp": "Eleştirel sorular: Makine düşünebilir mi? Neden düşünemez? Düşünen bilgisayarı nasıl test ederiz? “Çözüme nasıl ulaşırız?” bunlardan değil."
},
{
"n": 39,
"q": "Aşağıdakilerden hangisi ajanın matematiksel olarak ifade edilmesine verilen tanımdır?",
"opts": [
"Ajan fonksiyonu",
"Ajan programı",
"Ajan hesaplaması",
"Ajan durumu"
],
"a": 0,
"exp": "Ajanın algı dizisini eyleme eşleyen matematiksel tanıma ajan fonksiyonu denir; ajan programı onun somut gerçekleştirmesidir."
},
{
"n": 40,
"q": "Aşağıdakilerden hangisi bir nesnenin sayısal veya sembolik özelliklerinin gösterimine verilen addır?",
"opts": [
"Öznitelik",
"Özdeğer",
"İfade",
"Algoritma"
],
"a": 0,
"exp": "Bir nesnenin sayısal ya da sembolik özelliğine öznitelik denir."
},
{
"n": 41,
"q": "Aşağıdakilerden hangisi hedefe olan tahmini uzaklığın veya maliyet bilgisinin kullanıldığı arama yöntemidir?",
"opts": [
"Bilgisiz",
"Tahmini",
"Yinelemeli",
"Bilgili"
],
"a": 3,
"exp": "Tahmini uzaklık/maliyet bilgisi kullanan arama bilgili aramadır."
},
{
"n": 42,
"q": "Aşağıdakilerden hangisi zekâ araştırmalarının temel olarak odaklandığı alandır?",
"opts": [
"Biyoloji",
"Felsefe",
"İnsan",
"Makine"
],
"a": 2,
"exp": "Zekâ araştırmaları temel olarak insana (insan zekâsına) odaklanır."
},
{
"n": 43,
"q": "Aşağıdakilerden hangisi görüntü işleme problemine ait öznitelikler arasında yer almaz?",
"opts": [
"Renk yoğunluğu",
"Piksel sayısı",
"Kenar değeri",
"Enerji değeri"
],
"a": 3,
"exp": "Görüntü öznitelikleri: renk yoğunluğu, piksel sayısı, kenar değeri. Enerji değeri bir görüntü özniteliği değildir."
},
{
"n": 44,
"q": "Ortamı algılayabilen ve ortam içerisinde hareket edebilen canlı ve cansız nesnelere ne ad verilir?",
"opts": [
"Algı",
"Aktüatör",
"Sensör",
"Ajan"
],
"a": 3,
"exp": "Ortamı algılayıp ortamda eylem yapabilen canlı ya da cansız her şeye ajan denir."
},
{
"n": 45,
"q": "Aşağıdakilerden hangisi zekânın yeteneklerinden değildir?",
"opts": [
"Duygudurum",
"Cevap verme",
"Problem Çözme",
"Planlama"
],
"a": 0,
"exp": "Zekânın yetenekleri: problem çözme, planlama, cevap verme, öğrenme… Duygudurum zekâ yeteneği değildir."
},
{
"n": 46,
"q": "Aşağıdakilerden hangisi yapay zekânın olumlu kullanım örnekleri arasında yer almaz?",
"opts": [
"Eğitim",
"Ön yargılı karar verme sistemi",
"Doğal afet",
"Geri dönüşüm"
],
"a": 1,
"exp": "Ön yargılı karar veren sistem yapay zekânın olumsuz (etik dışı) kullanımıdır."
},
{
"n": 47,
"q": "Aşağıdakilerden hangisi güçlü yapay zekâ kavramını ifade eder?",
"opts": [
"Makinelerin deneyimden öğrenmesi",
"Makinelerin bilinçli olarak düşünmesi",
"Makinelerin akıllıymış gibi davranması",
"Makinelerin harekete geçmesi"
],
"a": 1,
"exp": "Güçlü yapay zekâ: makinenin gerçekten bilinçli olarak düşünmesi. “Akıllıymış gibi davranmak” zayıf yapay zekâdır."
},
{
"n": 48,
"q": "Sınıflandırmanın amacı aşağıdakilerden hangisinde doğru olarak verilmiştir?",
"opts": [
"Verinin görselleştirilmesi",
"Veri uzayının belirli sayıda bölgelere ayrılması",
"Etiketsiz verilerin hiyerarşik olarak gruplandırılması",
"Eksik verilerin tamamlanması"
],
"a": 1,
"exp": "Sınıflandırma, veri uzayını sınıflara karşılık gelen bölgelere ayırır."
},
{
"n": 49,
"q": "Aşağıdakilerden hangisi yapay zekâ sisteminin güvenilirlik değerlendirilme aşamalarından değildir?",
"opts": [
"Test",
"Gözden geçirme",
"İzleme",
"Piyasa araştırması"
],
"a": 3,
"exp": "Güvenilirlik test, gözden geçirme ve izleme ile değerlendirilir; piyasa araştırması bunlardan değildir."
},
{
"n": 50,
"q": "Aşağıdakilerden hangisi genetik algoritmalarda kullanılan kodlama çeşitlerinden değildir?",
"opts": [
"İkili",
"Ağaç",
"Çapraz",
"Değer"
],
"a": 2,
"exp": "Genetik algoritma kodlamaları: ikili, permütasyon, değer, ağaç. “Çapraz” bir kodlama değil, çaprazlama bir operatördür."
},
{
"n": 51,
"q": "Aşağıdakilerden hangisi algoritma performansı ve stratejilerinin belirlenmesinde kullanılan kriterler arasında yer almaz?",
"opts": [
"Bellek karmaşıklığı",
"En iyi çözüm",
"Zaman karmaşıklığı",
"Optimizasyon maliyeti"
],
"a": 3,
"exp": "Kriterler: tamlık, zaman karmaşıklığı, bellek karmaşıklığı, en iyi çözüm. “Optimizasyon maliyeti” yer almaz."
},
{
"n": 52,
"q": "Her seviyedeki düğümlerin tamamı arandıktan sonra, bir sonraki seviye düğümlere geçilen arama algoritması aşağıdakilerden hangisidir?",
"opts": [
"Sığ öncelikli",
"Derinlik sınırlı",
"Derinlik öncelikli",
"Düğüm öncelikli"
],
"a": 0,
"exp": "Önce aynı seviyedeki tüm düğümleri arayıp sonra alt seviyeye geçen arama sığ (genişlik) öncelikli aramadır."
},
{
"n": 53,
"q": "Aşağıdakilerden hangisi siber suç olarak değerlendirilmemektedir?",
"opts": [
"Kimlik avı",
"Fidye yazılımlar",
"E-posta dolandırıcılığı",
"Sistem açığı güvenlik testi"
],
"a": 3,
"exp": "İzinli yapılan sistem açığı güvenlik testi (sızma testi) suç değildir."
},
{
"n": 54,
"q": "Aşağıdakilerden hangisi sınıflandırma algoritması değildir?",
"opts": [
"Karar ağacı",
"K-means",
"Destek vektör makinesi",
"Naive Bayes"
],
"a": 1,
"exp": "K-means bir kümeleme algoritmasıdır."
},
{
"n": 55,
"q": "Yapay zekâ sistemi geliştirmede problem tanımlamasından sonra yapılan işlem aşağıdakilerden hangisidir?",
"opts": [
"Model seçimi",
"Öznitelik çıkarma",
"Veri toplama",
"Veri görselleştirme"
],
"a": 2,
"exp": "Problem tanımlandıktan sonra veri toplanır; ardından öznitelik çıkarma ve model seçimi gelir."
},
{
"n": 56,
"q": "Aşağıdakilerden hangisi kümeleme algoritmaları içerisinde yer almaz?",
"opts": [
"Lojistik",
"Hiyerarşik",
"K-means",
"Gürültü yoğunluğuna dayalı konumsal"
],
"a": 0,
"exp": "Lojistik regresyon sınıflandırma algoritmasıdır; DBSCAN (gürültü yoğunluğuna dayalı), hiyerarşik ve K-means kümelemedir."
},
{
"n": 57,
"q": "Yapay zekânın ortaya çıkmasını sağlayan ilk eleştirel soru aşağıdakilerden hangisidir?",
"opts": [
"Makine bilgi olmadan öğrenebilir mi?",
"Makine nasıl düşünür?",
"Makine düşünebilir mi?",
"Yapay zekâ bize zarar verebilir mi?"
],
"a": 2,
"exp": "Yapay zekânın ilk eleştirel sorusu “Makine düşünebilir mi?” sorusudur (Turing, 1950)."
},
{
"n": 58,
"q": "Aşağıdakilerden hangisinde öznitelik çıkarımı otomatik yapılmaktadır?",
"opts": [
"Karar ağacı",
"Doğrusal regresyon",
"Destek vektör makinesi",
"Derin öğrenme"
],
"a": 3,
"exp": "Derin öğrenmede öznitelikler katmanlar tarafından otomatik öğrenilir."
},
{
"n": 59,
"q": "İnsan beyninin hız, bağlantı sayısı ve bilgi erişimi özellikleri açısından doğru tanımlaması aşağıdakilerden hangisidir?",
"opts": [
"Yüksek hız, düşük sayıda bağlantı, adres tabanlı erişim",
"Yüksek hız, düşük sayıda bağlantı, içerik tabanlı erişim",
"Düşük hız, yüksek sayıda bağlantı, adres tabanlı erişim",
"Düşük hız, yüksek sayıda bağlantı, içerik tabanlı erişim"
],
"a": 3,
"exp": "İnsan beyni: nöronlar yavaş çalışır ama bağlantı sayısı çok yüksektir, bilgiye içerik üzerinden erişilir."
},
{
"n": 60,
"q": "Ortamı algılamak için kullanılan donanımlara verilen genel ad aşağıdakilerden hangisidir?",
"opts": [
"Ekran",
"Program",
"Sensör",
"Motor"
],
"a": 2,
"exp": "Ortamı algılayan donanımlar sensördür; eylem yapanlar aktüatördür."
},
{
"n": 61,
"q": "Beynin fizyolojik ve yapısal değişikliğe uğrama yeteneğine ne ad verilmektedir?",
"opts": [
"Plastisite",
"Öğrenme",
"Mutasyon",
"Optimizasyon"
],
"a": 0,
"exp": "Beynin yapısal ve işlevsel olarak değişebilme yeteneğine plastisite denir."
},
{
"n": 62,
"q": "Aşağıdakilerden hangisi çalışma kapsamı genişliği açısından büyükten küçüğe doğru sıralanmıştır?",
"opts": [
"Yapay zekâ, makine öğrenmesi, derin öğrenme",
"Makine öğrenmesi, derin öğrenme, yapay zekâ",
"Yapay zekâ, derin öğrenme, makine öğrenmesi",
"Derin öğrenme, makine öğrenmesi, yapay zekâ"
],
"a": 0,
"exp": "Yapay zekâ ⊃ makine öğrenmesi ⊃ derin öğrenme."
},
{
"n": 63,
"q": "Veriler içerisindeki benzerlikler ve farklılıkların belirlenmesi için insanlar veya makineler tarafından yapılan eylem aşağıdakilerden hangisidir?",
"opts": [
"Gözlem",
"Optimizasyon",
"Çözüm sunma",
"Tasarım"
],
"a": 0,
"exp": "Verilerdeki benzerlik ve farklılıkları belirlemek için yapılan eylem gözlemdir."
},
{
"n": 64,
"q": "Yapay Zekâ Nedir?",
"opts": [
"Yapay Zekâ, insanları daha zeki hale getirmeyi amaçlayan bir alandır.",
"Yapay Zekâ, güvenliği artırmayı amaçlayan bir alandır.",
"Yapay Zekâ, akıllı makineler geliştirmeyi amaçlayan bir alandır.",
"Yapay Zekâ, veri madenciliği yapmayı amaçlayan bir alandır."
],
"a": 2,
"exp": "Yapay zekâ akıllı makineler geliştirmeyi amaçlayan bilim dalıdır."
},
{
"n": 65,
"q": "Yapay Zekâ kavramını ilk yazan araştırmacı kimdir?",
"opts": [
"Geoffrey Hinton",
"Andrew Ng",
"John McCarthy",
"Jürgen Schmidhuber"
],
"a": 2,
"exp": "“Artificial Intelligence” terimini John McCarthy ortaya attı (1956, Dartmouth)."
},
{
"n": 66,
"q": "Aşağıdakilerden hangisi Yapay Zekâ'nın bir dalıdır?",
"opts": [
"Makine Öğrenimi",
"Siber Adli Bilişim",
"Tam Yığın Geliştirici",
"Ağ Tasarımı"
],
"a": 0,
"exp": "Makine öğrenmesi yapay zekânın bir alt dalıdır."
},
{
"n": 67,
"q": "Yapay Zekâ'nın amacı nedir?",
"opts": [
"Yapay problemleri çözmek",
"Bilimsel nedenleri ortaya çıkarmak",
"Çeşitli zeka türlerini açıklamak",
"Gerçek dünya problemlerini çözmek"
],
"a": 3,
"exp": "Yapay zekânın amacı gerçek dünya problemlerini çözmektir."
},
{
"n": 68,
"q": "Aşağıdakilerden hangisi Yapay Zekâ'nın bir uygulamasıdır?",
"opts": [
"Şirketi güvence altına almak için güvenlik açıklarından yararlanmaya yardımcı olur",
"Dil anlama ve problem çözme (Metin analitiği ve NLP)",
"Web sitesi oluşturmayı kolaylaştırır",
"Uygulamaları buluta dağıtmaya yardımcı olur"
],
"a": 1,
"exp": "Doğal dil işleme (NLP) ve problem çözme yapay zekâ uygulamasıdır."
},
{
"n": 69,
"q": "Yapay Zekâ süreçleri kaç kategoriye ayrılır?",
"opts": [
"5 kategoriye ayrılmıştır",
"İşlemler, sağlanan girdiye göre sınıflandırılır",
"3 kategoriye ayrılmıştır",
"İşlemler kategorilendirilmez"
],
"a": 2,
"exp": "Yapay zekâ süreçleri 3 kategoridedir: algılama, akıl yürütme ve eylem."
},
{
"n": 70,
"q": "Yapay Zekâ aşağıdaki parametrelerden hangisine göre sınıflandırılır?",
"opts": [
"Yalnızca işlevselliğe göre",
"Yalnızca yeteneklere göre",
"Yeteneklere ve işlevselliğe göre",
"Kategorilendirilmez"
],
"a": 2,
"exp": "Yapay zekâ hem yeteneklere (dar, genel, süper) hem işlevselliğe göre sınıflandırılır."
},
{
"n": 71,
"q": "Aşağıdakilerden hangisi Yapay Zekâ'nın bir bileşenidir?",
"opts": [
"Öğrenme",
"Eğitim",
"Tasarım",
"Bulmaca"
],
"a": 0,
"exp": "Yapay zekânın bileşenleri: öğrenme, akıl yürütme, problem çözme, algılama, dil anlama."
},
{
"n": 72,
"q": "Bir Yapay Zekâ \"Ajanı\"nın işlevi nedir?",
"opts": [
"Hedef dizisinin bir eyleme eşlenmesi",
"İnsanların doğrudan müdahalesi olmadan çalışma",
"Emir dizisinin bir eyleme eşlenmesi",
"Ortam dizisinin bir eyleme eşlenmesi"
],
"a": 2,
"exp": "Ajanın işlevi algı dizisini (percept sequence) bir eyleme eşlemektir. Bu soruda “percept” yanlışlıkla “emir” diye çevrilmiş, doğru şık “Emir dizisinin bir eyleme eşlenmesi”."
},
{
"n": 73,
"q": "Aşağıdakilerden hangisi bir Yapay Zekâ etkeni türü değildir?",
"opts": [
"Öğrenen Yapay Zekâ etkeni",
"Hedef tabanlı Yapay Zekâ etkeni",
"Basit refleks tabanlı Yapay Zekâ etkeni",
"Birlik tabanlı Yapay Zekâ etkeni"
],
"a": 3,
"exp": "Ajan türleri: basit refleks, model tabanlı, hedef tabanlı, fayda tabanlı, öğrenen. “Birlik tabanlı” yoktur."
},
{
"n": 74,
"q": "Aşağıdakilerden hangisi Yapay Zekâ için yaygın olarak kullanılan bir programlama dili değildir?",
"opts": [
"Perl",
"Java",
"Python",
"LISP"
],
"a": 0,
"exp": "Yapay zekâda yaygın diller: Python, LISP, Prolog, Java. Perl yaygın değildir."
},
{
"n": 75,
"q": "Aşağıdakilerden hangisi Yapay Zekânın bir uygulaması değildir?",
"opts": [
"Yüz tanıma sistemi",
"Sohbet robotları",
"LIDAR",
"VTYS"
],
"a": 3,
"exp": "VTYS (veri tabanı yönetim sistemi) bir yapay zekâ uygulaması değildir."
},
{
"n": 76,
"q": "Aşağıdakilerden hangisi insanlardan girdi gerektiren ancak çıktıları kendisi yorumlayabilen bir makinedir?",
"opts": [
"Aktüatörler",
"Sensör",
"Etkenler",
"Yapay Zekâ Sistemi"
],
"a": 3,
"exp": "İnsandan girdi alıp çıktıyı kendisi yorumlayabilen makine yapay zekâ sistemidir."
},
{
"n": 77,
"q": "Yapay Zekâ'daki önerme sembollerinin toplam sayısı ________",
"opts": [
"3 önerme sembolü",
"1 önerme sembolü",
"2 önerme sembolü",
"Önerme sembolü yok"
],
"a": 2,
"exp": "Beklenen cevap 2: soru bankaları “doğru ve yanlış” sembollerini sayar. Soru yine de tam doğru değil: iki olan, doğruluk değerlerinin sayısıdır; P, Q, R gibi önerme sembollerinin sayısı sabit değildir."
},
{
"n": 78,
"q": "Yapay Zekâ'daki mantıksal sembollerin toplam sayısı ____________",
"opts": [
"3 mantıksal sembol vardır",
"5 mantıksal sembol vardır",
"Mantıksal sembol sayısı girdiye bağlıdır",
"Mantıksal semboller kullanılmaz"
],
"a": 1,
"exp": "5 mantıksal sembol (bağlaç): değil (¬), ve (∧), veya (∨), ise (⇒), ancak ve ancak (⇔)."
},
{
"n": 79,
"q": "Aşağıdakilerden hangileri Yapay Zekâ'ya yaklaşımlardır?",
"opts": [
"Uygulamalı yaklaşım",
"Güçlü yaklaşım",
"Zayıf yaklaşım",
"Belirtilenlerin hepsi"
],
"a": 3,
"exp": "Yaklaşımlar: güçlü, zayıf, uygulamalı (ve bilişsel). Hepsi."
},
{
"n": 80,
"q": "Yüz Tanıma sistemi hangi yaklaşım türüne dayanmaktadır?",
"opts": [
"Zayıf Yapay Zekâ yaklaşımı",
"Uygulamalı Yapay Zekâ yaklaşımı",
"Bilişsel Yapay Zekâ yaklaşımı",
"Güçlü Yapay Zekâ yaklaşımı"
],
"a": 1,
"exp": "Yüz tanıma ticari, işe yarar akıllı sistem üretmeyi hedefleyen uygulamalı yapay zekâ yaklaşımına dayanır."
},
{
"n": 81,
"q": "Aşağıdakilerden hangisi Yapay Zekânın avantajlarından biridir?",
"opts": [
"Problemi çözmek için gereken süreyi azaltır",
"Güvenliği sağlamaya yardımcı olur",
"Düşünme yeteneğine sahip olduğundan işi kolaylaştırır",
"Yukarıdakilerin hepsi"
],
"a": 3,
"exp": "Süreyi kısaltma, güvenlik sağlama, işi kolaylaştırma: hepsi avantajdır."
},
{
"n": 82,
"q": "Aşağıdakilerden hangisi bir Yapay Zekâ aracının performansını artırabilir?",
"opts": [
"Algılama",
"Öğrenme",
"Gözlemleme",
"Bahsedilenlerin hepsi"
],
"a": 1,
"exp": "Ajanın performansını artıran şey öğrenmedir."
},
{
"n": 83,
"q": "Aşağıdakilerden hangisi Yapay Zekâ araçlarının bileşimidir?",
"opts": [
"Yalnızca Program",
"Yalnızca Mimari",
"Hem Program hem de Mimari",
"Belirtilenlerin hiçbiri"
],
"a": 2,
"exp": "Yapay zekâ aracı (ajan) = mimari + program."
},
{
"n": 84,
"q": "Basit bir çizgi izleyen robot aşağıdaki yaklaşımlardan hangisine dayanır?",
"opts": [
"Uygulamalı yaklaşım",
"Zayıf yaklaşım",
"Güçlü yaklaşım",
"Bilişsel yaklaşım"
],
"a": 1,
"exp": "Çizgi izleyen robot yalnızca tek bir dar görevi akıllıymış gibi yapar: zayıf yapay zekâ yaklaşımı. (Bazı kaynaklar “uygulamalı” diyor, çoğunluk “zayıf”.)"
},
{
"n": 85,
"q": "Yapay Zekâ, _________ hariç tüm alanlarda son derece gelişmiştir.",
"opts": [
"Web madenciliği",
"Gerçek zamanlı dinamik sistemlerde plan oluşturma",
"Doğal dili güçlü bir şekilde anlama",
"Belirtilenlerin hepsi"
],
"a": 3,
"exp": "Web madenciliği, gerçek zamanlı dinamik planlama ve doğal dili güçlü anlama alanlarında henüz tam gelişmemiştir: hepsi."
},
{
"n": 86,
"q": "Aşağıdakilerden hangisi Yapay Zekâ aracı/aracılarına bir örnektir?",
"opts": [
"Otonom Uzay Aracı",
"İnsan",
"Robot",
"Belirtilenlerin hepsi"
],
"a": 3,
"exp": "Otonom uzay aracı, insan, robot: hepsi ajan örneğidir."
},
{
"n": 87,
"q": "Aşağıdakilerden hangisi Yapay Zekâ uygulamasının bir uzantısıdır?",
"opts": [
"Oyun Oynama",
"Planlama ve Programlama",
"Teşhis",
"Belirtilenlerin hepsi"
],
"a": 3,
"exp": "Oyun oynama, planlama, teşhis: hepsi yapay zekâ uygulamasıdır."
},
{
"n": 88,
"q": "Yapay Zekâ \"aracı\" nedir?",
"opts": [
"Çevreden girdi alır, zekasını kullanır ve istenen işlemleri gerçekleştirir.",
"Çizgi izleyen robotu kontrol eden gömülü bir program",
"Sensörler aracılığıyla çevresini algılar ve aktüatörler aracılığıyla bu ortama göre hareket eder.",
"Belirtilenlerin hepsi"
],
"a": 3,
"exp": "Üç tanım da yapay zekâ ajanını anlatır: hepsi."
},
{
"n": 89,
"q": "Yapay Zekâ yazılımları üretilmesinde en çok kullanılan ekran kartı üreticisi Nvidia nın sahibinin adı nedir?",
"opts": [
"Jack Ma",
"Jensen Huang",
"Jackie Chan",
"Hattori Hanzo"
],
"a": 1,
"exp": "Nvidia’nın kurucusu ve CEO’su Jensen Huang’dır."
},
{
"n": 90,
"q": "Anthropic şirketinin Doğal Dil işleme yazılımının ismi nedir?",
"opts": [
"Deepseek",
"Gemini",
"Claude",
"ChatGPT"
],
"a": 2,
"exp": "Anthropic’in dil modeli Claude’dur (ChatGPT OpenAI’nin, Gemini Google’ın, DeepSeek Çinli bir şirketin)."
},
{
"n": 91,
"q": "OpenAI hangi ülke de faaliyet göstermektedir?",
"opts": [
"Çin",
"Kore",
"Japonya",
"Amerika"
],
"a": 3,
"exp": "OpenAI Amerika’da (San Francisco) faaliyet gösterir."
},
{
"n": 92,
"q": "Aşağıdakilerden hangisi doğrudur?",
"opts": [
"Veri madenciliğinin yaygın kabul edilen tanımı, bilgi için model keşfetmek şeklindedir.",
"Derin öğrenme son yıllarda klasik yapay sinir ağlarının yerini almıştır.",
"Deep learning, çok sayıda katmanla öğrenmeyi ifade eder.",
"Hepsi doğru"
],
"a": 3,
"exp": "Üç ifade de doğrudur."
},
{
"n": 93,
"q": "Aşağıdakilerden hangisi doğrudur?",
"opts": [
"Makine öğrenmesinde ve derin öğrenmede, makinelere geçmiş verileri kullanarak tahmin yapma ve öğrenme yeteneği kazandırılır",
"Makine öğrenmesinde istatistiksel metotlar yaygın kullanılır",
"Derin öğrenme, çok katmanlı sinir ağları ile hesaplama yapar.",
"Hepsi doğru"
],
"a": 3,
"exp": "Üç ifade de doğrudur."
},
{
"n": 94,
"q": "Mantıklı ajanların tasarımı için PEAS bileşenleri belirlenmelidir, PEAS bir ajanın hareketi sonucu oluşan sonucun objektif değerlendirmesi için gerekli bileşenler nedir?",
"opts": [
"Performance, Environment, Actuators, Sensors",
"Pek, Elverişli, Ajan, Sınaması",
"Paydaş, Eşlikçi, Ajan, Sorgulaması",
"Peynir, Elma, Armut, Susam"
],
"a": 0,
"exp": "PEAS: Performance (performans ölçütü), Environment (ortam), Actuators (eyleyiciler), Sensors (algılayıcılar)."
},
{
"n": 95,
"q": "Zayıf Yapay Zekâ aynı zamanda ________ olarak da bilinir.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Sinirsel Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 0,
"exp": "Zayıf yapay zekâ = dar yapay zekâ (ANI)."
},
{
"n": 96,
"q": "________ Yapay Zekâ, özel bir görevi yerine getirebilir.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Sinirsel Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 0,
"exp": "Tek bir özel görevi yapan yapay zekâ dar yapay zekâdır."
},
{
"n": 97,
"q": "Zayıf Yapay Zekâ ____________'dır.",
"opts": [
"İnsan entelektüel yeteneklerinin bir bilgisayar içinde somutlaştırılması.",
"İnsanlar tarafından üretilmiş olsaydı zekayı yansıttığı düşünülecek çıktıyı üreten bir dizi bilgisayar programı.",
"Bir bilgisayarda uygulanan zihinsel modeller kullanılarak zihinsel yeteneklerin incelenmesi.",
"Yukarıdakilerin hepsi"
],
"a": 2,
"exp": "Zayıf yapay zekâ: bilgisayarda uygulanan zihinsel modellerle zihinsel yeteneklerin incelenmesi. (Kaynakların çoğu bu şıkkı veriyor.)"
},
{
"n": 98,
"q": "Güçlü Yapay Zekâ ____________'dır.",
"opts": [
"İnsan entelektüel yeteneklerinin bir bilgisayar içinde somutlaştırılması.",
"İnsanlar tarafından üretilmiş olsaydı, zekayı yansıttığı düşünülecek çıktıyı üreten bir dizi bilgisayar programı.",
"Bilgisayarda uygulanan zihinsel modeller kullanılarak zihinsel yeteneklerin incelenmesi",
"Yukarıdakilerin hepsi"
],
"a": 0,
"exp": "Güçlü yapay zekâ: insan entelektüel yeteneklerinin bilgisayarda somutlaştırılması."
},
{
"n": 99,
"q": "Yapay Zekâ ___________",
"opts": [
"İnsan entelektüel yeteneklerinin bir bilgisayar içinde somutlaştırılması.",
"İnsanlar tarafından üretilmiş olsaydı, zekayı yansıttığı düşünülecek çıktılar üreten bir dizi bilgisayar programı.",
"Bilgisayarda uygulanan zihinsel modeller kullanılarak zihinsel yeteneklerin incelenmesi",
"Yukarıdakilerin hepsi"
],
"a": 3,
"exp": "Üç tanım birlikte yapay zekâyı anlatır: hepsi."
},
{
"n": 100,
"q": "Apple Siri, ______ Yapay Zekânın iyi bir örneğidir.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Sinirsel Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 0,
"exp": "Siri belirli görevleri yapan dar yapay zekâdır."
},
{
"n": 101,
"q": "IBM Watson süper bilgisayarı ____ Yapay Zekâ kapsamına girer.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Sinirsel Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 0,
"exp": "IBM Watson belirli görevler için tasarlanmış dar yapay zekâdır."
},
{
"n": 102,
"q": "_______ Yapay Zekâ, herhangi bir entelektüel görevi insan gibi verimlilikle gerçekleştirebilen bir zekâ türüdür.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Süper Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 1,
"exp": "Herhangi bir entelektüel görevi insan verimliliğiyle yapabilen: genel yapay zekâ."
},
{
"n": 103,
"q": "_________Yapay Zekânın ardındaki fikir, kendi başına insan gibi düşünebilen ve daha zeki olabilen bir sistem yaratmaktır.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Süper Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 1,
"exp": "İnsan gibi kendi başına düşünebilen sistem fikri genel yapay zekâdır."
},
{
"n": 104,
"q": "Satranç oynamak, e-ticaret sitelerinde satın alma önerileri, sürücüsüz arabalar, konuşma tanıma ve görüntü tanıma, _________ örneğidir.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Süper Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 0,
"exp": "Satranç, öneri sistemleri, sürücüsüz araç, konuşma ve görüntü tanıma: dar yapay zekâ örnekleri."
},
{
"n": 105,
"q": "__________Yapay Zekâ, herhangi bir entelektüel görevi insan gibi verimli bir şekilde gerçekleştirebilen bir zeka türüdür.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Süper Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 1,
"exp": "Herhangi bir entelektüel görevi insan gibi verimli yapabilen: genel yapay zekâ."
},
{
"n": 106,
"q": "Bilişsel özelliklere sahip, insandan daha iyi herhangi bir görevi gerçekleştirebilen makineye __________Yapay Zekâ denir.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Süper Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 2,
"exp": "İnsandan daha iyi yapabilen makine: süper yapay zekâ."
},
{
"n": 107,
"q": "Kendi başına düşünme, bulmaca çözme, yargıda bulunma, planlama, öğrenme ve iletişim kurma yeteneği _____________ Yapay Zekâ olarak bilinir.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Süper Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 1,
"exp": "Kendi başına düşünme, planlama, öğrenme, iletişim: genel yapay zekâ."
},
{
"n": 108,
"q": "_________ Yapay Zekâ, Yapay Zekânın varsayımsal bir kavramıdır.",
"opts": [
"Dar Yapay Zekâ",
"Genel Yapay Zekâ",
"Süper Yapay Zekâ",
"Yukarıdakilerin hiçbiri"
],
"a": 2,
"exp": "Süper yapay zekâ henüz varsayımsal bir kavramdır."
},
{
"n": 109,
"q": "Turing testi ile ilgilendirilen “Çin Odası Argümanı” nedir açıklayınız (10 Puan)",
"items": [],
"open": "Çin Odası, John Searle’ün (1980) Turing Testi’ne itirazıdır. Çince bilmeyen biri bir odada, kural kitabına bakarak kapının altından gelen Çince sorulara Çince cevap verir. Dışarıdakiler odada Çince bilen biri olduğunu sanar ama içerideki kişi hiçbir şey anlamaz, sadece sembolleri kurala göre eşler. Searle’e göre bilgisayar da böyledir: Turing Testi’ni geçse bile sembolleri işler (sözdizimi) ama anlamı kavramaz (anlambilim). Yani testi geçmek düşünmek ya da anlamak demek değildir; bu argüman güçlü yapay zekâya karşı kullanılır."
},
{
"n": 110,
"q": "Şimdiye kadar kullandığınız en iyi Yapay Zekâ uygulaması nedir, örnekle açıklayınız. (10 Puan)",
"items": [],
"open": "Kişisel cevap. Örnek: “En çok bir sohbet asistanını (ör. ChatGPT, Claude) kullanıyorum. Ders çalışırken konuyu sorup açıklama istiyorum, yazdığım kodun hatasını buldurup düzelttiriyorum. Doğal dil işleme ile sorumu anlıyor ve bana insan gibi cevap veriyor.” Uygulamanın adını, ne işe yaradığını ve kullandığı yapay zekâ alanını (NLP, görüntü tanıma, öneri sistemi…) yazmak yeterli."
},
{
"n": 111,
"q": "Aşağıdaki önermelerden hangilerine katılıyorsunuz? (10 Puan)",
"items": [
"Yapay Zekâ programları bilinç ve öz farkındalıktan yoksundur.",
"Asla bir mizah anlayışına sahip olamayacaklar.",
"Asla müzikten zevk alamayacaklar, âşık olamayacaklar ya da ağlayamayacaklar.",
"Sanatı ve güzelliği asla takdir edemeyecekler.",
"Yalnızlık gibi bir duyguyu asla hissedemeyecekler."
],
"open": "Kişisel görüş sorusu; doğru tek cevap yok. Örnek cevap: “1’e katılıyorum: bugünkü yapay zekâ programlarında bilinç ve öz farkındalık yoktur, sadece veriden örüntü öğrenirler. 2–5’e tam katılmıyorum: yapay zekâ mizahı, müziği, sanatı taklit edebilir ve insan gibi tepki verebilir; ama bunları gerçekten hissedip hissetmediği Çin Odası argümanındaki gibi tartışmalıdır. Duygu taklit edilebilir, yaşanması ise bilinç gerektirir.”"
}
];
