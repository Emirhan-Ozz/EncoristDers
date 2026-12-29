"""MPAZ114 Sosyal Psikoloji ders notu soruları (250 soru; hocanın 33 çalışma sorusu hoca.py'de). İlk şık (a=0) doğru cevaptır; build sırasında karıştırılır.
Kaynak: 61 slaytlık ders notu. Senaryo soruları notlardaki kavramların yeni örneklere uygulanmasıdır."""

Q = []
CUR = {'t': None}
def topic(t): CUR['t'] = t
def mc(q, opts, exp):
    Q.append({'type': 'mc', 'topic': CUR['t'], 'q': q, 'opts': list(opts), 'a': 0, 'exp': exp})
def match(q, pairs, exp):
    Q.append({'type': 'match', 'topic': CUR['t'], 'q': q, 'pairs': [list(p) for p in pairs], 'exp': exp})

# ===================================================================== I. Temel kavramlar (25)
topic('temel')
mc('Ders notuna göre insan nasıl bir varlıktır?',
   ['Biyopsikososyotinsel', 'Yalnızca biyolojik', 'Yalnızca psikososyal', 'Yalnızca toplumun ürünü', 'Yalnızca anlam arayan'],
   'İnsan beden, zihin, toplum ve anlam boyutlarının hepsidir.')
mc('Biyopsikososyotinsel modelde "insan öznel deneyim yaşayan bir varlıktır" ifadesi hangi boyuta aittir?',
   ['Psiko (psikolojik)', 'Biyo (biyolojik)', 'Sosyo (sosyal)', 'Tinsel (varoluşsal)', 'Ekonomik'],
   'Psikolojik boyut: düşünür, hisseder, yorumlar, anlamlandırır.')
mc('"İnsan ilişkisel ve yapısal bağlam içinde var olur." ifadesi hangi boyutu anlatır?',
   ['Sosyo', 'Biyo', 'Psiko', 'Tinsel', 'Evrimsel'],
   'Sosyal boyut: normlar, roller, kültür, güç ve eşitsizlik yapıları.')
mc('Tinsel (varoluşsal) boyut için hangisi doğrudur?',
   ['Dini olabilir ama zorunlu olarak dini değildir; değerler, amaç, kimlik ve varoluşsal yönelimle ilgilidir', 'Yalnızca dini inançları kapsar', 'Hormon ve sinir sistemiyle ilgilidir',
    'Toplumsal rollerle ilgilidir', 'Yalnızca ölüm korkusunu kapsar'],
   'Tinsel boyut: "insan anlam üreten ve anlam arayan bir varlıktır".')
mc('Vücudundaki vitamin eksikliği nedeniyle kronik yorgunluk yaşayan bir öğrencinin depresif belirtileri hangi boyuta örnektir?',
   ['Biyolojik boyut', 'Psikolojik boyut', 'Sosyal boyut', 'Tinsel boyut', 'Kültürel boyut'],
   'Fizyolojik durum enerjiyi düşürüp depresif belirtileri tetikler.')
mc('"Hayatın anlamı nedir?", "Neden yaşıyorum?" sorularına yanıt bulamayan birinin depresyonu hangi boyutla açıklanır?',
   ['Tinsel', 'Biyolojik', 'Sosyal', 'Psikolojik', 'Ekonomik'],
   'Amaç ve değer geliştirememek içsel boşluğu derinleştirir.')
mc('Notlara göre depresyon için hangisi doğrudur?',
   ['Beden, zihin, toplum ve anlam boyutlarının iç içe geçtiği bütüncül bir deneyimdir', 'Yalnızca kimyasal bir dengesizliktir', 'Yalnızca yanlış düşünme biçimidir',
    'Yalnızca aile sorunudur', 'Yalnızca inanç krizidir'],
   'Boyutlar birbirinden bağımsız değil, birbirini besler.')
mc('Sosyal psikoloji özellikle hangi etkenler arasındaki diyalektik ilişkiye odaklanır?',
   ['Psiko-sosyal etkenler', 'Biyo-tinsel etkenler', 'Genetik-ekonomik etkenler', 'Hormonal-kültürel etkenler', 'Dini-siyasi etkenler'],
   'Bireyin iç dünyası ile sosyal çevresi arasındaki karşılıklı etkileşim.')
mc('Amerikan Psikoloji Derneği\'ne göre psikolojinin tanımı hangisidir?',
   ['Zihin ve davranışın incelenmesidir', 'Sosyal hayatın ve sosyal değişimin incelenmesidir', 'Toplumsal yapıların incelenmesidir',
    'Beynin anatomisinin incelenmesidir', 'Kültürlerin karşılaştırılmasıdır'],
   '“Sosyal hayatın ve sosyal değişimin incelenmesi” Amerikan Sosyoloji Derneği\'nin sosyoloji tanımına yakındır.')
mc('"Sosyal hayatın, sosyal değişimin ve insan davranışının sosyal neden ve sonuçlarının incelenmesi" hangi alanın tanımıdır?',
   ['Sosyoloji (Amerikan Sosyoloji Derneği)', 'Psikoloji (Amerikan Psikoloji Derneği)', 'Sosyal psikoloji (Allport)', 'Antropoloji', 'Sosyal psikiyatri'],
   'Sosyoloji bireyin toplumla ilişkisine odaklanır.')
mc('Okulda öğrenci motivasyonu, iş yerinde çalışan mutluluğu ve trafik güvenliği hangi alanın örnek durumlarıdır?',
   ['Uygulamalı psikoloji', 'Klinik psikoloji', 'Kamusal sosyoloji', 'Klinik sosyoloji', 'Sosyal psikiyatri'],
   'Mesele: psikolojik bilgiyi günlük hayatta kullanmak.')
mc('Aile danışmanlığı, sosyoterapi ve organizasyonel arabuluculuk hangi alana örnektir?',
   ['Klinik sosyoloji', 'Klinik psikoloji', 'Uygulamalı psikoloji', 'Kamusal sosyoloji', 'Uygulamalı sosyoloji'],
   'Klinik sosyoloji birey, aile ve grup düzeyinde iyileştirici müdahaleler yapar.')
mc('Sosyolojik bilgiyi toplumun geniş kesimleriyle paylaşarak insan hakları ve sosyal adalet konularında farkındalık yaratmayı amaçlayan alan hangisidir?',
   ['Kamusal sosyoloji', 'Uygulamalı sosyoloji', 'Klinik sosyoloji', 'Uygulamalı psikoloji', 'Mikrososyoloji'],
   'Mesele: toplumsal farkındalık ve değişim.')
mc('Gordon W. Allport\'un tanımına göre sosyal psikoloji, bireyin düşünce, duygu ve eylemlerinin başkalarının hangi varlığından etkilendiğini inceler?',
   ['Gerçek, hayali veya sembolik', 'Yalnızca fiziksel', 'Yalnızca dijital', 'Yalnızca ailevi', 'Yalnızca otoriter'],
   'Başkası odada olmasa bile hayali ya da sembolik varlığı bizi etkiler.')
mc('Sosyal psikoloji ne zaman ve nerede doğmuştur?',
   ['20. yüzyılın başında, psikoloji ve sosyolojinin birleşme noktasında', '19. yüzyılda felsefenin içinde', '1970\'lerde bilişsel bilimden',
    '1990\'larda sinirbilimden', 'Antik Yunan\'da tıp biliminden'],
   'İnsan–toplum ilişkisini inceleyen alan.')
mc('Bir araştırmacı "görüldü" atılan mesajın bireyde yarattığı kaygıyı ölçeklerle ve günlük tutma yöntemiyle inceliyor. Bu hangi yaklaşımdır?',
   ['Psikolojik sosyal psikoloji', 'Sosyolojik sosyal psikoloji', 'Kamusal sosyoloji', 'Sosyal inşacılık', 'Şizoanaliz'],
   'Araştırma sorusu: "Bu durum bireyin iç dünyasında ne yaratıyor?"')
mc('Sosyolojik sosyal psikolojinin "mesaja neden cevap vermedi" vakasındaki araştırma sorusu hangisidir?',
   ['"Bu davranışı toplumsal olarak anlamlandırmamızı sağlayan faktörler nelerdir?"', '"Bu durum bireyin iç dünyasında ne yaratıyor?"',
    '"Zeynep\'in kaygı puanı kaçtır?"', '"Ayşe\'nin kişilik tipi nedir?"', '"Telefonun teknik arızası var mı?"'],
   'Yöntem: odak grup, sosyal medya içerik analizi, gündelik yaşam gözlemi.')
mc('Sembolik etkileşimciliğin öncüleri arasında aşağıdakilerden hangisi yoktur?',
   ['Peter Berger', 'George Herbert Mead', 'Erving Goffman', 'Herbert Blumer', 'Hepsi sembolik etkileşimcilikle ilişkilidir'],
   'Peter Berger (Thomas Luckmann ile) sosyal inşacılığın temsilcisidir.')
mc('"İnsanlar etkileşim içinde birbirlerine anlam verir ve bu süreçte benliklerini kurarlar." görüşü hangi yaklaşıma aittir?',
   ['Sembolik etkileşimcilik', 'Sosyal inşacılık', 'Psikanaliz', 'Davranışçılık', 'Şizoanaliz'],
   'Temel soru: "Benlik ve anlam nasıl oluşuyor?"')
mc('Sosyal inşacılığın temel sorusu hangisidir?',
   ['"Gerçeklik ve kimlik nasıl inşa ediliyor?"', '"Benlik ve anlam bu etkileşimde nasıl oluşuyor?"', '"Davranış hangi ödülle pekişiyor?"',
    '"Bilinçdışı arzular nelerdir?"', '"Genler davranışı nasıl belirler?"'],
   'Odak: sosyal ilişkiler + kurumlar + tarih + kültür.')
mc('Berger ve Luckmann\'a göre "Erkek adam ağlamaz" gibi alışkanlıkların zamanla kurallara dönüşüp "doğal" kabul edilmesi hangi aşamadır?',
   ['Nesnelleştirme', 'Dışsallaştırma', 'İçselleştirme', 'Yüceltme', 'Kimliksizleşme'],
   'Toplum nesnel bir gerçeklik hâline gelir.')
mc('Yeni doğan bir çocuğun sosyalleşme yoluyla toplumun kurallarını öğrenip bunları kendi öznel gerçekliği yapması hangi aşamadır?',
   ['İçselleştirme', 'Dışsallaştırma', 'Nesnelleştirme', 'Kurumsallaşma', 'Sembolleştirme'],
   '"İnsan toplumun bir ürünüdür."')
mc('1897\'de ilk sosyal psikolojik deneysel çalışmayı yapan kimdir?',
   ['Norman Triplett', 'Floyd Allport', 'William McDougall', 'Kurt Lewin', 'Stanley Milgram'],
   '1908 McDougall ve Ross ilk kitaplar; 1924 Floyd Allport "Sosyal Psikoloji".')
mc('Kurt Lewin\'in alan kuramındaki formül hangisidir?',
   ['Davranış = kişi × çevre', 'Davranış = ödül − ceza', 'Tutum = duygu + düşünce', 'Niyet = tutum × norm', 'Benlik = kimlik + kişilik'],
   'Klasik deneyler dönemi (1930–1960).')
match('Sosyal psikoloji tarihindeki dönemleri özellikleriyle eşleştir.', [
    ('1900 öncesi', '"İnsan toplumu mu, toplum mu insanı şekillendirir?"'),
    ('1900–1930', 'Kurumsallaşma ve deneysel yönteme geçiş'),
    ('1970–1990', 'Bilişsel dönüşüm: atıf ve karar verme'),
    ('1990 sonrası', 'Sosyal sinirbilim ve disiplinlerarasılık')],
   'Slayt 7: sosyal psikolojinin kısa tarihçesi.')

# ===================================================================== II. Düşünceler (30)
topic('dusunce')
mc('İkili süreç teorisi neyi açıklar?',
   ['Düşüncenin iki farklı şekilde ya da iki farklı sürecin sonucu olarak nasıl ortaya çıkabileceğini', 'Duyguların iki temel türünü', 'Benliğin iki katmanını',
    'Tutumun iki bileşenini', 'Bağlanmanın iki boyutunu'],
   'Sistem 1 ve Sistem 2.')
mc('Sistem 1 düşünce hangi özelliklerle tanımlanır?',
   ['Otomatik, örtük, bilinçsiz, sezgisel', 'Kontrollü, açık, bilinçli, analitik', 'Yavaş ve eleştirel', 'Yalnızca problem çözmeye yönelik', 'Duygulardan bağımsız'],
   'Hafızada kolay bulunan, tekrarlanmış bilgileri işler; ilk tepkilerden sorumludur.')
mc('Bilinçli düşünme, akıl yürütme, problem çözme ve karar vermeden sorumlu olan sistem hangisidir?',
   ['Sistem 2', 'Sistem 1', 'Limbik sistem', 'Şema sistemi', 'Duygulanım sistemi'],
   'Sistem 2 ilk tepkileri geçersiz kılıp bilgiyi eleştirel değerlendirir.')
mc('Telefonda gezinirken estetik bir yemek videosunu hiç düşünmeden beğenmek hangi sisteme örnektir?',
   ['Sistem 1', 'Sistem 2', 'Bilişsel çelişki', 'Planlı davranış', 'Dışsal atıf'],
   'Hafızadaki "estetik = güzel" şeması saniyeler içinde karar verdi.')
mc('"Her gün 3 litre kahve içmek ömrü 20 yıl uzatıyor" başlığını görüp "Kaynağı ne? Tık tuzağı mı?" diye durmak hangi sisteme örnektir?',
   ['Sistem 2', 'Sistem 1', 'Duygulanım', 'İçselleştirme', 'Seyirci etkisi'],
   'Bilinçli akıl yürütme ve eleştirel değerlendirme başladı.')
mc('Notta ikili süreç konusunda okunması önerilen kitap hangisidir?',
   ['Daniel Kahneman, Hızlı ve Yavaş Düşünme', 'Sigmund Freud, Uygarlık ve Hoşnutsuzlukları', 'Judith Butler, Cinsiyet Belası',
    'William James, Psikolojinin Prensipleri', 'Orhan Pamuk, Masumiyet Müzesi'],
   'Slayt 9.')
mc('Sosyal düşüncelerin nottaki tanımı hangisidir?',
   ['"Sosyal olanla" (kişinin kendisi, başkaları, sosyal kurumlar) etkileşim kurarken deneyimlenen bilişsel süreçler', 'Yalnızca başkaları hakkında yapılan dedikodular',
    'Yalnızca siyasi düşünceler', 'Bilinçdışındaki bastırılmış arzular', 'Toplumun yazılı yasaları'],
   'Zeynep\'in günü: sosyal benlik, sosyal ilişkiler, kurumlar, sosyal çevre.')
mc('Zeynep\'in sabah aynada "İyi görünüyor muyum? İnsanlar ne düşünür?" diye düşünmesi hangi tür sosyal düşünceye örnektir?',
   ['Kendisiyle ilgili düşünceler (sosyal benlik)', 'Başkalarıyla ilgili düşünceler (sosyal ilişkiler)', 'Toplumsal kurumlarla ilgili düşünceler',
    'Aile ve değerlerle ilgili düşünceler', 'Duygudurum'],
   'Slayt 10.')
mc('Derste "Toplumda kadınlardan neden hâlâ daha fazla beklenti var?" diye düşünmek hangi tür sosyal düşüncedir?',
   ['Toplumsal kurumlarla ilgili düşünceler (kültür, okul, normlar)', 'Kendisiyle ilgili düşünceler', 'Başkalarıyla ilgili düşünceler',
    'Aile ve değerlerle ilgili düşünceler', 'Sistem 1 tepkisi'],
   'Konu toplumsal cinsiyet ve eşitlik.')
mc('"Bireyin kendi iç koşulları ve yaşadığı çevreye ilişkin işittiği bir bilgi, inanç ya da düşünce; bilinen ya da algılanan her şey" hangi kavramın tanımıdır?',
   ['Biliş', 'Şema', 'Tutum', 'Duygudurum', 'Atıf'],
   'Biliş en geniş kavramdır.')
mc('Yeni bilgilerin özümsenme biçimini etkileyen, davranışa yol gösteren soyut ve genellenebilir kurallar bütünü nedir?',
   ['Şema', 'Biliş', 'Duygulanım', 'Kalıpyargı', 'Niyet'],
   '"İnsanlar genelde…", "Dünya böyle işler…"')
mc('Sosyal biliş hangi süreçlerin bütünüdür?',
   ['Sosyal dünya hakkındaki bilgiyi seçme, yorumlama, analiz etme, hatırlama ve kullanma', 'Yalnızca başkalarını taklit etme', 'Duyguları bastırma',
    'Tüketim yoluyla kimlik oluşturma', 'Bilinçdışı arzuları üretme'],
   'Slayt 10.')
mc('Notlara göre sosyal algı nasıl tanımlanır?',
   ['İnsanları tanıma ve anlama çabası; olayların ve davranışların nedenlerini açıklama süreci', 'Yalnızca yüz ifadelerini okuma', 'Grubun normuna uyma süreci',
    'Bilinçdışı savunma süreci', 'Kendini başkalarıyla kıyaslama süreci'],
   'Sosyal algı sınırlı bilgiye dayanır.')
mc('İnsanların bize doğru söylemediği inancı taşıyorsak hangi ipuçlarına daha çok dikkat ederiz?',
   ['Sözel olmayan ipuçlarına (yüz ifadesi, göz teması, beden dili)', 'Sözel ipuçlarına', 'Kişinin söylediği kelimelere', 'Kişinin yazılı mesajlarına', 'Hiçbir ipucuna'],
   'Slayt 11.')
mc('Biri hakkındaki "neşeli, zeki, yardımsever, dürüst" bilgilerinden genel bir izlenim oluştururken araştırmalar hangi modelin daha geçerli olduğunu gösterir?',
   ['Ortalama modeli', 'Toplama modeli', 'İkili süreç modeli', 'ABC modeli', 'Dörtlü model'],
   'Bilgiler toplanmaz, ortalaması alınır.')
mc('Solomon Asch\'ın (1946) temel kişilik özellikleri çalışmasının bulgusu hangisidir?',
   ['Bütün özellikler eşit ağırlıkta değildir; "soğuk" ya da "cana yakın" gibi baskın özellikler genel izlenimi belirler', 'Bütün kişilik özellikleri eşit ağırlıktadır',
    'İlk izlenim hiçbir zaman önemli değildir', 'İnsanlar yalnızca sözel ipuçlarını kullanır', 'Kişilik özellikleri doğuştan belirlenir'],
   'Aynı listeye "soğuk" eklenince genel izlenim "soğuk biri" olur.')
mc('Davranışların nedenlerini açıklama sürecini ilk inceleyen ve buna "naif psikoloji" adını veren kimdir?',
   ['Fritz Heider (1958)', 'Bernard Weiner', 'Leon Festinger', 'Icek Ajzen', 'Solomon Asch'],
   'Heider: insanlar gündelik psikolog gibi davranır.')
mc('Notlara göre insanlar neden atıf yapar?',
   ['Dünyayı tutarlı ve anlamlı görmek ve çevre üzerinde kontrol hissi kazanmak için', 'Başkalarını cezalandırmak için', 'Duygularını bastırmak için',
    'Tüketimi artırmak için', 'Grup normuna uymak için'],
   'Davranışların nedenini anlarsak geleceği öngörebiliriz.')
mc('"Bana cevap vermiyor çünkü çok yoğun olabilir." açıklaması Heider\'e göre nasıl bir atıftır?',
   ['Dışsal (çevresel) atıf', 'İçsel (kişisel) atıf', 'Kalıcı atıf', 'Kontrol edilebilir atıf', 'Temel atıf'],
   'Koşullar ve şans dışsal nedenlerdir.')
mc('Heider\'e göre atıf konusunda önemli olan nedir?',
   ['Hangi açıklamanın doğru olduğu değil, kişinin neden içsel ya da dışsal açıklamayı tercih ettiği', 'Hangi açıklamanın bilimsel olarak doğru olduğu',
    'Açıklamanın kaç kişi tarafından onaylandığı', 'Açıklamanın ne kadar hızlı yapıldığı', 'Açıklamanın yazılı olup olmadığı'],
   'Slayt 12.')
mc('Bernard Weiner Heider\'in kuramına hangi üç boyutu eklemiştir?',
   ['İçsel–dışsal, kalıcı–geçici, kontrol edilebilir–edilemez', 'Bilişsel, duygusal, davranışsal', 'Tutum, norm, kontrol',
    'İd, ego, süperego', 'Yakınlık, tutku, bağlılık'],
   'Tutum, norm ve kontrol Ajzen’in modeline aittir. Yakınlık, tutku ve bağlılık Sternberg’in aşk kuramındaki bileşenlerdir.')
mc('Sınavda başarısız olan bir öğrenci "Ben matematiğe hiç yetenekli değilim." diyor. Weiner\'in boyutlarına göre bu atıf nasıldır?',
   ['İçsel, kalıcı ve kontrol edilemez', 'Dışsal, geçici ve kontrol edilebilir', 'İçsel, geçici ve kontrol edilebilir',
    'Dışsal, kalıcı ve kontrol edilemez', 'Dışsal, geçici ve kontrol edilemez'],
   'Doğuştan yetenek kişinin kendinden kaynaklanır, süreklidir ve kontrol edilemez.')
mc('Mesajına cevap alamayan biri "Beni bilerek görmezden geliyor, zaten hep böyle biri." diye düşünüyor. Notlara göre bu atıfın sonucu ne olur?',
   ['İçsel + kalıcı + kontrol edilebilir atıf; bu kişiyle flört edilmez', 'Dışsal + geçici + kontrol edilemez atıf; kişiye şans verilir',
    'Bilişsel çelişki oluşmaz', 'Tutum değişmez, davranış güçlenir', 'Sosyal referans alma başlar'],
   'Zihindeki senaryo geleceği şekillendirir.')
mc('Tutumun nottaki tanımı hangisidir?',
   ['İnsanları, nesneleri veya olayları belirli bir şekilde değerlendirmeye yönelik psikolojik eğilim', 'Doğuştan gelen kalıcı kişilik özelliği',
    'Anlık fizyolojik tepki', 'Bir gruba ait olma hissi', 'Bilinçdışı savunma mekanizması'],
   'Olumlu ya da olumsuz duygu, inanç ve davranışsal niyet içerir.')
mc('Tutumun ABC modelinde "Kahve odaklanmamı ve verimliliğimi artırır." düşüncesi hangi bileşendir?',
   ['C – Bilişsel', 'A – Duygusal', 'B – Davranışsal', 'N – Normatif', 'K – Kontrol'],
   'Zihindeki bilgi ve inanç kısmı.')
mc('"Çevreyi korumanın önemli olduğunu düşünüyorum ama genelde plastik şişe kullanmaya devam ediyorum." diyen birinin tutumu için hangisi doğrudur?',
   ['Zayıf bir tutumdur; davranışsal öğe zayıftır', 'Güçlü ve tutarlı bir tutumdur', 'Yalnızca duygusal öğe eksiktir', 'Kalıpyargıdır', 'Doğuştan gelen bir tutumdur'],
   'Düşünce olumlu, davranış zayıf.')
mc('Notlara göre tutumların öğrenilmesinde etkili olan üç temel unsur hangileridir?',
   ['Doğrudan deneyim, sosyal çevre, medyanın etkileri', 'Genler, hormonlar, beyin yapısı', 'Tutum, norm, kontrol', 'İd, ego, süperego', 'Edinme, kullanma, elden çıkarma'],
   'Tutumlar doğuştan gelmez, sonradan öğrenilir.')
mc('Aşağıdakilerden hangisi Icek Ajzen\'in Planlı Davranış Teorisi\'ne göre niyeti besleyen üç kaynaktan biri değildir?',
   ['Duygudurum', 'Davranışa yönelik tutum', 'Öznel normlar', 'Algılanan davranışsal kontrol', 'Hepsi niyetin kaynağıdır'],
   'Niyet tutum, öznel normlar ve algılanan davranışsal kontrolle oluşur.')
mc('Sigarayı bırakmayı düşünen Mert\'in "Ailem bu kararıma ne der? Arkadaşlarım destekler mi?" diye düşünmesi Planlı Davranış Teorisi\'nin hangi öğesidir?',
   ['Öznel normlar', 'Davranışa yönelik tutum', 'Algılanan davranışsal kontrol', 'Bilişsel çelişki', 'Benliği doğrulama'],
   '"Çevremdeki önemli insanlar ne düşünür?"')
mc('Festinger\'in bilişsel çelişki teorisine göre aşağıdaki durumların hangisinde kişinin tutumu değişir?',
   ['Sevmediği birinin esprisine hiçbir dışsal gerekçe olmadan gülüp sonra "aslında o kadar itici değilmiş" demesi',
    'Patronunun kötü esprisine "çıkarım var" diye gülmesi', 'Konser ile kamp arasında henüz karar vermemiş olması',
    'Para karşılığı sıkıcı bir işi yapması', 'Hiçbir çelişki yaşamaması'],
   'Dışsal gerekçe yoksa çelişki oluşur ve tutum değişir; dışsal gerekçe varsa tutum değişmez.')

# ===================================================================== III. Duygular (28)
topic('duygu')
mc('Bedenin dış bir uyarana verdiği anlık, gözlemlenebilir ve henüz zihinsel olarak adlandırılmamış ilk fizyolojik tepkiye ne denir?',
   ['Duygulanım (affect)', 'Duygu (emotion)', 'Duygudurum (mood)', 'Tutum', 'Şema'],
   'Kalp hızlanır, nefes kesilir; henüz "korku" denmez.')
mc('Belirli bir nesnesi ya da sebebi olan, nispeten kısa süren bilinçli duygu deneyimi hangisidir?',
   ['Duygu (emotion)', 'Duygulanım (affect)', 'Duygudurum (mood)', 'Kişilik', 'Habitus'],
   'Duygulanımın zihin ve geçmiş deneyimlerle yorumlanmasıyla ortaya çıkar.')
mc('Belirgin bir tetikleyici olmasa da süren, gün boyu devam edebilen genel keyifsizlik ya da gerginlik hâli nedir?',
   ['Duygudurum', 'Duygulanım', 'Duygu', 'Utanç', 'Mahcubiyet'],
   'Duygudurum uzun süren genel ruh hâlidir.')
mc('Gece yüksek bir ses duyan kişinin "Evde biri mi var?" yorumu korkuya, "Rüzgâr kapıyı çarptı" yorumu rahatlamaya yol açıyor. Bu örnek neyi gösterir?',
   ['Aynı duygulanımın farklı yorumlara göre farklı duygulara dönüşebileceğini', 'Duyguların yorumdan bağımsız olduğunu', 'Duygudurumun hiç değişmediğini',
    'Duygulanımın bilinçli olduğunu', 'Korkunun öğrenilmediğini'],
   'Slayt 17.')
mc('Duygulara klasik (bireysel ve adaptif) bakış özellikle hangi çerçevede geliştirilmiştir?',
   ['Evrimsel psikoloji', 'Sembolik etkileşimcilik', 'Şizoanaliz', 'Kültürel çalışmalar', 'Feminist kuram'],
   'Duygular hayatta kalma ve üreme şansını artırır.')
mc('Duygulara modern bakışa göre duygular neyi sağlar?',
   ['Birey yanında ilişkiler, gruplar ve kültürler için de hayati roller üstlenir', 'Yalnızca bireyin hayatta kalmasını', 'Yalnızca biyolojik dengeyi',
    'Yalnızca bilinçdışı çatışmaları', 'Hiçbir sosyal işlev görmez'],
   'İlişkileri güçlendirir, grup uyumu sağlar, kültürel anlamlar yaratır.')
mc('Bebeklerin belirsiz bir durumda başkalarının duygusal tepkilerini "bilgi kaynağı" olarak kullanmasına ne denir?',
   ['Sosyal referans alma', 'Sosyal karşılaştırma', 'Ayna benlik', 'Yüzey kaplama', 'Bağlanma'],
   'Duyguların gelişimsel işlevi.')
mc('Görsel uçurum deneyini yürüten araştırmacılar kimlerdir?',
   ['Sorce, Emde, Campos ve Klinnert (1985)', 'Bartholomew ve Horowitz (1991)', 'Tajfel ve Turner (1979)', 'Berger ve Luckmann', 'Deleuze ve Guattari'],
   'Anne kaygılı ifade yapınca bebek durur, gülümseyince ilerler.')
mc('Görsel uçurum deneyinde anne gülümsediğinde bebek ne yapmıştır?',
   ['İlerlemiştir', 'Durmuştur', 'Ağlamıştır', 'Geri dönmüştür', 'Uyumuştur'],
   'Bebek annenin duygusal ifadesini bilgi kaynağı olarak kullandı.')
mc('Duygular sosyolojisinin temel fikri hangisidir?',
   ['Duygu yalnızca bireyin içinde yaşanan bir şey değil; toplumsal ilişkileri, kurumları ve yapıları kurma, sürdürme ve değiştirme süreçlerinin parçasıdır',
    'Duygular yalnızca psikolojinin konusudur', 'Duygular yalnızca beyinde oluşur', 'Duyguların toplumla ilgisi yoktur', 'Duygular yalnızca bireysel tercihlerdir'],
   '"Duygular toplumu harekete geçirir, toplumu da duygular şekillendirir."')
mc('Göç politikaları, vatandaşlık rejimleri ve medya söylemlerinin göçmenlerin güven ve aidiyet duygularını şekillendirmesi hangi düzeye örnektir?',
   ['Makro düzey (toplum ve yapılar)', 'Mikro düzey (birey ve yakın ilişkiler)', 'Mezzo düzey (topluluklar ve kurumlar)', 'Bireysel düzey', 'Biyolojik düzey'],
   'Aylin\'in göç hikâyesi.')
mc('Okul, iş yeri ve mahalle gibi kurumlarda göçmenlerin kabul ya da dışlanma deneyimleri hangi düzeyde ele alınır?',
   ['Mezzo düzey', 'Mikro düzey', 'Makro düzey', 'Evrensel düzey', 'Tinsel düzey'],
   'Mezzo: topluluklar ve kurumlar.')
mc('Duygular sosyolojisinin 1970\'ler–1990\'lar dönemi nasıl tanımlanır?',
   ['Alanı kurma ve sınır mücadelesi', 'Büyüme, uygulama ve iç tartışmalar', 'Disiplinlerarasılık ve yeni yönelimler', 'Felsefi arka plan', 'Bilişsel dönüşüm'],
   '"Duygular yalnızca psikolojinin konusu değildir" denmeye başlandı.')
mc('Duygular sosyolojisinde 1990\'lar–2000\'ler döneminde hangi klasik sosyologlar duygular açısından yeniden okunmuştur?',
   ['Durkheim, Weber, Marx, Simmel, Elias', 'Freud, Lacan, Deleuze, Guattari', 'Mead, Goffman, Blumer', 'Veblen, Bourdieu, Trigg', 'Sherif, Asch, Milgram, Zimbardo'],
   'Alan hızla büyüdü.')
mc('Duygular sosyolojisinde ABD\'deki baskın eğilim hangisidir?',
   ['Sosyal psikolojik yönelimler: etkileşim, kimlik, sosyal yapı, statü, güç', 'Beşeri bilimler ve kültürel çalışmalar', 'Yalnızca nörobilim', 'Psikanaliz', 'Hiçbir eğilim yoktur'],
   'İngiltere ve Avustralya\'da kültürel ve beşeri yönelimler baskındır; bu yalnızca baskın eğilimdir.')
mc('Günümüzde duygular sosyolojisi alanı nasıl tanımlanmaktadır?',
   ['"Flux" (akış/değişim hâlinde)', 'Tamamlanmış ve sabit', 'Yalnızca psikolojinin alt dalı', 'Tamamen biyolojik', 'Kapanmış bir alan'],
   'Disiplinlerarasılık ve yeni yönelimler.')
mc('Sara Ahmed\'e göre duygular nasıl güçlerdir?',
   ['Politik ve kültürel olarak şekillenen, bedenden bedene dolaşan, performatif ve ilişkisel güçler', 'Yalnızca fizyolojik tepkiler', 'Yalnızca bireysel ve özel deneyimler',
    'Genetik olarak sabit programlar', 'Bilinçdışı bastırılmış dürtüler'],
   '"Duygular dünyada nasıl yer aldığımızı şekillendirir."')
mc('Sara Ahmed\'in "yüzey kaplama" (surface coverage) kavramı neyi ifade eder?',
   ['Duyguların kolektif düzeyde nasıl ortaklaştığını', 'Yüz ifadelerinin gizlenmesini', 'Duyguların bastırılmasını', 'Reklamlarla duygu satılmasını', 'Duyguların hiyerarşisini'],
   'Örnek: ulusal yas anları topluluğun parçası olma duygusunu yoğunlaştırır.')
mc('Sara Ahmed\'e göre "Bir şeye duyulan nefret yalnızca bir hissetme hali değil, o şeye dair bir yargının da ifadesidir." ifadesi hangi başlık altındadır?',
   ['Duyguların dolaşımı', 'Duyguların çoklu doğası', 'Duygular arasında hiyerarşi', 'Yüzey kaplama', 'Sosyal referans alma'],
   'Duygular tek kişide kalmaz, etki yaratır.')
mc('Mutluluk ve sevginin olumlu, öfke ve kıskançlığın olumsuz kabul edilmesi Sara Ahmed\'e göre neyle açıklanır?',
   ['Toplumsal ve kültürel değerlerle üretilen duygular arası hiyerarşi', 'Evrimsel zorunluluk', 'Beyin kimyası', 'Bireysel tercih', 'Bağlanma stili'],
   'Her toplum bazı duyguları daha değerli görür.')
mc('Duyguların sosyal işlevlerinden "geçinmek" ile ilişkili duygular hangileridir?',
   ['Sevgi, mutluluk, üzüntü (destek çağrısı), mahcubiyet', 'Öfke, nefret, küçümseme, gurur', 'Korku, tiksinti, şaşkınlık', 'Haset, kıskançlık, öfke', 'Gurur, küçümseme, sosyo-ahlaki tiksinti'],
   '"Öne geçmek" duyguları: öfke, nefret, küçümseme, sosyo-ahlaki tiksinti, gurur.')
mc('"Bu projeyi tek başına bitirdim, ekip olmasa da başarırdım." diyen çalışanın gururu hangi sosyal işleve hizmet eder?',
   ['Öne geçmek: sosyal konumu vurgulamak ve ayrışmak', 'Geçinmek: yakınlık kurmak', 'Sosyal referans alma', 'Sosyal onarım', 'Yüzey kaplama'],
   'Gurur sosyal konumu korumak için kullanılabilir.')
mc('Bir proje yöneticisinin profesyonel toplantıda eleştiri sonrası ağlaması ve "profesyonel olmayan" biri olarak etiketlenmesi duyguların hangi işlevsizleşme biçimine örnektir?',
   ['Sosyal bağlamın yanlış değerlendirilmesi', 'Sosyal etkinin hesaba katılmaması', 'Yüzey kaplama', 'Duyguların dolaşımı', 'Benliği yüceltme'],
   'Üzüntü normalde destek çağrısıdır ama bu bağlamda "yetersizlik" gibi algılandı.')
mc('Aşağıdakilerden hangisi notta "temelde sosyal" duygu olarak geçer, yani başkalarının gerçek ya da hayali varlığı olmadan yaşanamaz?',
   ['Mahcubiyet', 'Korku', 'Öfke', 'Üzüntü', 'Tiksinti'],
   'Öfke, korku, üzüntü ve tiksinti insan dışı hedeflere de yönelebilir.')
mc('Tek başına takılıp düşmek acı verebilir ama mahcubiyet yaratmaz; başkalarının önünde düşmek mahcubiyet yaratır. Bu örnek neyi gösterir?',
   ['Mahcubiyetin başkalarının varlığı olmadan yaşanamayacağını', 'Mahcubiyetin biyolojik bir tepki olduğunu', 'Acının sosyal bir duygu olduğunu',
    'Düşmenin her zaman utanç yarattığını', 'Duyguların kalıcı olduğunu'],
   'Slayt 23.')
mc('Odağı benlik ("Ben yetersiz/kötü biriyim") olan, saklanma ve kaçma eğilimi yaratan, genellikle işlevsiz sosyal duygu hangisidir?',
   ['Utanç', 'Suçluluk', 'Mahcubiyet', 'Gurur', 'Merhamet'],
   'Saldırganlığa ya da içe kapanmaya yol açabilir.')
mc('Arkadaşının kitabını yanlışlıkla suya düşüren Ali hemen özür dileyip yenisini almayı teklif etti. Ali hangi sosyal duyguyu yaşamıştır?',
   ['Suçluluk', 'Utanç', 'Mahcubiyet', 'Haset', 'Küçümseme'],
   'Odak davranış; eylem eğilimi özür ve telafi; uyumlu işlev.')
match('Sosyal duyguları odak noktalarıyla eşleştir.', [
    ('Utanç', '"Ben yetersiz/kötü biriyim." (benlik)'),
    ('Suçluluk', '"Kötü/yanlış bir şey yaptım." (davranış)'),
    ('Mahcubiyet', '"Başkalarına karşı rezil göründüm." (sosyal kimlik)')],
   'Slayt 23: üç temel sosyal duygu.')

# ===================================================================== IV. Davranışlar (28)
topic('davranis')
mc('Sosyal etkileşimden kaçınan, yalnızlığı tercih eden ama başkalarına zarar vermeyen bir kişinin davranışı nasıl adlandırılır?',
   ['Asosyal davranış', 'Antisosyal davranış', 'Prososyal davranış', 'Saldırgan davranış', 'Kimliksizleşme'],
   'Asosyal = zararsız içe dönüklük; her zaman bir sorun değildir.')
mc('Toplumun kurallarına ve başkalarının haklarına kasten karşı gelen, empati yoksunluğu sergileyen davranış hangisidir?',
   ['Antisosyal davranış', 'Asosyal davranış', 'Sosyal davranış', 'Prososyal davranış', 'Özgecil davranış'],
   'Ciddi bir davranış sorunudur.')
mc('Notlara göre utangaç ve yalnız kalmayı seven bir arkadaş için "antisosyal" demek neden yanlıştır?',
   ['Çünkü bu kişi asosyaldir; antisosyal kişi başkalarının dünyasına zarar verir', 'Çünkü antisosyal kelimesi olumlu bir anlam taşır', 'Çünkü utangaçlık bir suçtur',
    'Çünkü bu kişi saldırgandır', 'Çünkü asosyal ve antisosyal aynı şeydir'],
   '"Asosyal kişi kendi dünyasında kalırken, antisosyal kişi başkalarının dünyasına zarar verir."')
mc('Sosyal etkinin nottaki tanımı hangisidir?',
   ['Bir bireyin davranış veya inançlarının bir kişi ya da grubun gerçek veya hayali, niyetli veya niyetsiz baskısıyla değişmesi', 'Yalnızca otoritenin emirlerine uyma',
    'Yalnızca reklamların etkisi', 'Bilinçli olarak başkalarını taklit etme', 'Bir grubu yönetme becerisi'],
   'Sosyal etki farkında olmadan da işleyebilir.')
mc('Karanlık bir odada sabit bir ışığın hareket ettiğini sanan katılımcıların zamanla ortak bir "grup normu" oluşturduğunu gösteren araştırmacı kimdir?',
   ['Muzaffer Sherif', 'Solomon Asch', 'Stanley Milgram', 'Philip Zimbardo', 'Leon Festinger'],
   'Grup normunun oluşması.')
mc('Sherif\'in deneyindeki temel mekanizma hangisidir?',
   ['Bilgi sağlama ihtiyacı', 'Kabul görme arzusu', 'Sorumluluğun devri', 'Kimliksizleşme', 'Kar–zarar hesabı'],
   'Durum belirsiz olduğu için insanlar bilgi için gruba sığınır.')
mc('Doğru cevap açıkça belli olmasına rağmen katılımcıların grup üyeleri yanlış cevap verdiğinde dışlanmamak için yanlış karara uyduğu deney hangisidir?',
   ['Solomon Asch\'ın uyma deneyi', 'Sherif\'in norm deneyi', 'Milgram\'ın itaat deneyi', 'Zimbardo\'nun Stanford hapishane deneyi', 'Bandura\'nın Bobo Doll deneyi'],
   'Mekanizma: kabul görme arzusu.')
mc('Stanley Milgram\'ın itaat deneyindeki temel mekanizma hangisidir?',
   ['Sorumluluğun devri', 'Bilgi sağlama ihtiyacı', 'Kabul görme arzusu', 'Kimliksizleşme', 'Karşılıklılık normu'],
   'Otorite figürü emredince katılımcılar etik değerlerini bir kenara bıraktı.')
mc('Üniversite öğrencilerinin rastgele "gardiyan" ve "mahkûm" rollerine atandığı deney hangisidir ve mekanizması nedir?',
   ['Zimbardo\'nun Stanford hapishane deneyi; kimliksizleşme (deindividualization)', 'Milgram\'ın itaat deneyi; sorumluluğun devri',
    'Asch\'ın uyma deneyi; kabul görme arzusu', 'Sherif\'in norm deneyi; bilgi ihtiyacı', 'Bandura\'nın deneyi; taklit'],
   'Roller ve ortam normal insanları zalim ya da kurban hâline getirebilir.')
mc('Dört klasik sosyal etki deneyinden hangisi dikey bir baskıyı (otorite) inceler?',
   ['Milgram', 'Sherif ve Asch', 'Asch', 'Sherif', 'Hiçbiri'],
   'Sherif ve Asch yatay (akran) baskı; Zimbardo\'da baskının kaynağı sistem ve rol.')
mc('Sherif ve Asch deneyleri arasındaki temel fark nedir?',
   ['Sherif\'te durum belirsizdir ve insanlar bilgi için gruba sığınır; Asch\'ta durum nettir ama insanlar dışlanmamak için uyar', 'İkisi de otoriteye itaati ölçer',
    'Sherif\'te durum nettir, Asch\'ta belirsizdir', 'Asch şiddet içeren bir deneydir', 'Sherif\'in deneyi etik kuralların oluşmasına yol açmıştır'],
   'Slayt 26: önemli notlar.')
mc('Hangi deneyler katılımcılara yaşattıkları psikolojik stres nedeniyle modern araştırma etik kurallarının oluşmasına yol açmıştır?',
   ['Milgram ve Zimbardo', 'Sherif ve Asch', 'Triplett ve Allport', 'Sorce ve Emde', 'Bandura ve Heider'],
   'Bu iki deney şiddet, acı verme ve güç kullanımı gibi ahlaki boyutlar içerir.')
mc('Dört klasik sosyal etki deneyinin ortak çıkarımı hangisidir?',
   ['Davranış, kişisel özelliklerden çok sosyal çevrenin ürünüdür', 'İnsanlar her koşulda vicdanlarına göre davranır', 'Kişilik davranışın tek belirleyicisidir',
    'Grup baskısı yalnızca çocukları etkiler', 'Otorite hiçbir zaman etkili değildir'],
   '"Tek başımıza düşündüğümüzden farklı davranabiliriz, çünkü insan sosyal bir varlıktır."')
mc('Psikolojide saldırganlığın tanımındaki anahtar kelime hangisidir?',
   ['Niyet', 'Fiziksel güç', 'Öfke', 'Ceza', 'Kalabalık'],
   'Kazara verilen zararlar saldırganlık sayılmaz.')
mc('Saldırganlık için hangisi doğrudur?',
   ['Fiziksel ya da sözel olabilir; bilerek ve isteyerek zarar vermeyi hedefler', 'Yalnızca fiziksel olabilir', 'Kazara verilen zararları da kapsar',
    'Yalnızca nesnelere yönelik olabilir', 'Her zaman öğrenilmemiştir'],
   '"Söz de yaralayabilir."')
mc('Freud\'a göre saldırganlık hangi içgüdünün dışa vurulmuş hâlidir?',
   ['Thanatos (ölüm/yıkıcılık)', 'Eros (yaşam/cinsellik)', 'Süperego', 'Ego', 'Haz ilkesi'],
   'Psikanalitik kuram: enerji birikir, katarsisle boşaltılmalıdır.')
mc('Gün boyu öfkesini bastıran birinin akşam evde önemsiz bir sebeple eşine aşırı tepki göstermesi hangi kuramla açıklanır?',
   ['Psikanalitik kuram', 'Davranışsal kuram', 'Bilişsel kuram', 'Sosyal öğrenme kuramı', 'Sosyal değişim kuramı'],
   'Bastırılmış enerji birikip boşaltılır.')
mc('Sosyal medyada başkalarına ağır hakaretlerle saldıran bir içerik üreticisinin bu tavrı sayesinde binlerce beğeni ve takipçi kazanması hangi kuramla açıklanır?',
   ['Davranışsal kuram (pozitif pekiştirme)', 'Psikanalitik kuram', 'Bilişsel kuram', 'Evrimsel yaklaşım', 'Özgecilik'],
   'Saldırgan davranış istediğini elde ettirdiği için kalıcı hâle gelir.')
mc('Yolda birinin size çarpmasını "kasıtlı saldırı" olarak yorumlarsanız saldırgan, "kaza" olarak yorumlarsanız sakin kalırsınız. Bu hangi kurama örnektir?',
   ['Bilişsel kuram', 'Davranışsal kuram', 'Psikanalitik kuram', 'Sosyal öğrenme kuramı', 'Karşılıklılık normu'],
   'Saldırganlık sosyal ipucunun tehdit olarak yorumlanmasından doğar.')
mc('Bandura\'nın "Bobo Doll" deneyi hangi kuramı destekler?',
   ['Sosyal öğrenme kuramı', 'Psikanalitik kuram', 'Bilişsel çelişki teorisi', 'Sosyal değişim kuramı', 'Atıf kuramı'],
   'Çocuklar yetişkinlerin şişme bebeğe saldırmasını izleyip aynısını yaptı: gözlem ve taklit.')
mc('Olumlu sosyal (prososyal) davranışın nottaki tanımı hangisidir?',
   ['Kişinin kendisinden ziyade başkalarına fayda sağlamayı amaçlayan bağış, iş birliği, yardım, gönüllülük gibi kasıtlı eylemler', 'Toplumun kurallarına uyan her davranış',
    'Yalnızca para bağışı', 'Grup normuna uyma', 'Yalnızca ailesine yardım etme'],
   '"Küçük iyilikler büyük değişimler yaratır."')
mc('Yardım etmenin maliyetinin (zaman, çaba) ödülüyle (beğeni, saygınlık, huzur) kıyaslandığı ve ödül ağır basarsa yardım edildiği yaklaşım hangisidir?',
   ['Sosyal değişim kuramı', 'Özgecilik', 'Evrimsel yaklaşım', 'Karşılıklılık normu', 'Seyirci etkisi'],
   'Kar–zarar hesabı.')
mc('Kimliğinin asla bilinmeyeceğini bildiği hâlde anonim bir hesaptan zor durumdaki bir öğrencinin eğitimi için gizlice bağış yapmak hangi kavrama örnektir?',
   ['Özgecilik (altruizm)', 'Sosyal değişim kuramı', 'Karşılıklılık normu', 'Benliği sunma', 'Seyirci etkisi'],
   'Özgecilik sosyal değişim kuramının tam zıttıdır.')
mc('Bir yangın anında düşünmeden yabancı bir çocuk yerine kendi çocuğuna koşmak hangi yaklaşımla açıklanır?',
   ['Evrimsel yaklaşım', 'Özgecilik', 'Karşılıklılık normu', 'Sosyal değişim kuramı', 'Sosyal öğrenme'],
   'Genetik olarak en yakınlara yardım etmeye programlı olma.')
mc('"Bana iyilik yapana ben de yapmalıyım." kuralı hangisidir?',
   ['Karşılıklılık normu', 'Özgecilik', 'Seyirci etkisi', 'Öznel norm', 'Grup normu'],
   'Toplumsal bir borçluluk hissidir.')
mc('Binlerce kişinin olduğu bir Discord sunucusunda birinin "Arkadaşlar çok kötüyüm, yardıma ihtiyacım var" mesajına çoğunluğun cevap vermemesi hangi kavramla açıklanır?',
   ['Seyirci etkisi', 'Karşılıklılık normu', 'Özgecilik', 'Grup normu', 'Kimliksizleşme'],
   'İnsan sayısı arttıkça "başkası yardım eder" düşüncesiyle sorumluluk dağılır.')
mc('Seyirci etkisine göre ortamdaki insan sayısı arttıkça ne olur?',
   ['Kimsenin harekete geçmeme olasılığı artar', 'Yardım etme olasılığı artar', 'Sorumluluk tek kişide toplanır', 'Herkes aynı anda yardım eder', 'Hiçbir değişiklik olmaz'],
   'Sorumluluk dağılır.')
match('Klasik sosyal etki deneylerini temel mekanizmalarıyla eşleştir.', [
    ('Sherif', 'Bilgi sağlama ihtiyacı'),
    ('Asch', 'Kabul görme arzusu'),
    ('Milgram', 'Sorumluluğun devri'),
    ('Zimbardo', 'Kimliksizleşme')],
   'Slayt 26: dört deneyin karşılaştırması.')

# ===================================================================== V. Benlik (28)
topic('benlik')
mc('Benliğin nottaki tanımı hangisidir?',
   ['Kişinin kendisi hakkındaki düşünceleri, inançları ve algılarının bütünü', 'Kişinin ait olduğu gruplar', 'Kişiyi başkalarından ayıran kalıcı eğilimler',
    'Kişinin resmî belgelerdeki bilgileri', 'Kişinin bilinçdışı arzuları'],
   'Geçmiş deneyimler, başkalarının geribildirimleri ve sosyal çevre benliği şekillendirir.')
mc('"Psikolojinin Prensipleri" (1890) kitabındaki "Benliğin Bilinci" bölümüyle benliğin ilk kapsamlı incelemesini yapan kimdir?',
   ['William James', 'Charles Cooley', 'George Herbert Mead', 'Erving Goffman', 'Sigmund Freud'],
   'Benliğin kökleri Eflatun\'a ve Doğu felsefesine uzanır.')
mc('Kişinin kendisi hakkındaki biliş, düşünce ve inançlarının bütünü olan, sosyal kimlik ve kişisel özellik algılarından oluşan yapı hangisidir?',
   ['Benlik şeması', 'Kişilik', 'Cinsiyet şeması', 'Habitus', 'Duygudurum'],
   'Öğrenci, arkadaş, yardımsever, sorumlu… gibi parçalardan oluşur.')
mc('"Ben kimim? Ne tür bir insanım? Nasıl biri olmak istiyorum?" sorularıyla ilgili olan, kişinin kendi hakkındaki inançlarını içeren kavram hangisidir?',
   ['Benlik kavramı', 'Sosyal kimlik', 'Kalıpyargı', 'Tutum', 'Sosyal algı'],
   'Slayt 30.')
mc('"Hangi gruplara aidim?" sorusuna verilen yanıt hangi kavramla ilgilidir?',
   ['Kimlik', 'Benlik', 'Kişilik', 'Duygudurum', 'Habitus'],
   'Örnek: öğrenci, kadın, Türk, gönüllü.')
mc('"Dışa dönük, sorumlu, uyumlu" gibi kişiyi başkalarından ayıran görece kalıcı eğilimler hangi kavrama örnektir?',
   ['Kişilik', 'Kimlik', 'Benlik', 'Sosyal rol', 'Tutum'],
   '"Nasıl bir insanım?" sorusunun yanıtı.')
mc('Sunumda çok heyecanlanan Zeynep\'in sunumdan sonra kendi davranışını düşünerek "Heyecanlansam da üstesinden gelebiliyorum, sanırım cesurum." sonucuna varması hangi benlik bilgisi kaynağıdır?',
   ['Öz-gözlem', 'Ayna benlik', 'Yukarı doğru karşılaştırma', 'Aşağı doğru karşılaştırma', 'Benliği sunma'],
   'Kişinin kendi davranışlarından çıkarım yapması.')
mc('"Ayna benlik" kavramı kime aittir?',
   ['Charles Cooley (1902)', 'Leon Festinger (1954)', 'William James (1890)', 'Erving Goffman', 'Henri Tajfel'],
   'Başkalarının bizi nasıl gördüğüne dair tahminlerimiz ve bu hayali değerlendirmelere verdiğimiz duygusal tepkiler.')
mc('Küçükken annesinden sık sık "Sen çok yardımseversin" sözünü duyan Elif\'in zamanla kendini gerçekten yardımsever görmesi hangi kavrama örnektir?',
   ['Ayna benlik', 'Öz-gözlem', 'Sosyal karşılaştırma', 'Benliği yüceltme', 'Kimliksizleşme'],
   'Çocuklukta bakım verenlerin yaklaşımları benliği ayna gibi şekillendirir.')
mc('Sosyal karşılaştırma kuramını (1954) ortaya koyan kimdir?',
   ['Leon Festinger', 'Charles Cooley', 'Fritz Heider', 'Icek Ajzen', 'Henri Tajfel'],
   'Festinger bilişsel çelişki teorisinin (1957) de sahibidir.')
mc('Sosyal medyada kusursuz vücut hatlarına sahip bir modele bakıp "Ben neden böyle değilim?" diyen Defne hangi karşılaştırmayı yapmıştır?',
   ['Yukarı doğru karşılaştırma', 'Aşağı doğru karşılaştırma', 'Öz-gözlem', 'Ayna benlik', 'Benliği doğrulama'],
   'Kendimizden daha iyi gördüğümüz kişilerle kıyaslama yetersizlik hissettirebilir.')
mc('Spora hiç gitmeyen birinin fotoğrafını görüp "En azından ondan çok daha fitim" diyerek kendini daha iyi hisseden Mert hangi karşılaştırmayı yapmıştır?',
   ['Aşağı doğru karşılaştırma', 'Yukarı doğru karşılaştırma', 'Sosyal referans alma', 'Öz-gözlem', 'İç grubu kayırma'],
   'Kendimizden "aşağıda" gördüğümüz kişilerle kıyaslama.')
mc('"Gerçekten iyi bir lider miyim?" sorusuna yanıt bulmak için hatalarını da içeren tarafsız bir performans raporunu dikkatle incelemek hangi benlik motivasyonudur?',
   ['Benliği değerlendirme', 'Benliği yüceltme', 'Benliği sunma', 'Benliği doğrulama', 'Benliği gizleme'],
   'Kendisi hakkında doğru ve objektif bilgiye ulaşma isteği.')
mc('Sınavdan düşük alınca "Hoca çok zordu", yüksek alınca "Ben zaten çok zekiyim" diyen öğrenci hangi benlik motivasyonuyla hareket etmektedir?',
   ['Benliği yüceltme', 'Benliği değerlendirme', 'Benliği doğrulama', 'Benliği sunma', 'Öz-gözlem'],
   'Kendini olumlu görme ve olumsuz bilgiden kaçınma güdüsü.')
mc('Kendini "içe kapanık" biri olarak tanımlayan birinin "Sen çok sosyalsin" övgülerini reddedip yalnız kalma isteğini onaylayan yorumları dikkate alması hangi motivasyondur?',
   ['Benliği doğrulama', 'Benliği yüceltme', 'Benliği değerlendirme', 'Benliği sunma', 'Ayna benlik'],
   'Kişinin kendi benlik kavramıyla tutarlı bilgileri arama isteği.')
mc('Önemli bir iş anlaşmasında giyim, iletişim tarzı ve davranışlarla profesyonel, özgüvenli bir imaj sergilemek hangi benlik motivasyonudur?',
   ['Benliği sunma', 'Benliği değerlendirme', 'Benliği yüceltme', 'Benliği doğrulama', 'Öz-gözlem'],
   'Başkalarının izlenimlerini şekillendirme stratejileri.')
mc('Sosyal kimlik kuramını (1979) ortaya koyan araştırmacılar kimlerdir?',
   ['Henri Tajfel ve John Turner', 'Peter Berger ve Thomas Luckmann', 'Kim Bartholomew ve Leonard Horowitz', 'Gilles Deleuze ve Félix Guattari', 'Sorce ve Emde'],
   'Bireyin benliği üyesi olduğu gruplardan büyük ölçüde etkilenir.')
mc('Farklı ülkelerden gelen uluslararası öğrencileri tanımadan "Hepsi kural tanımaz" diye düşünmek hangi bilişsel yanılgıdır?',
   ['Dış grup homojenliği', 'İç grubu kayırma', 'Ayna benlik', 'Benliği doğrulama', 'Seyirci etkisi'],
   '"Onların hepsi aynı."')
mc('Grup projesinde kendi kulübünden olan arkadaşına daha fazla sorumluluk vermek hangi kavrama örnektir?',
   ['İç grubu kayırma', 'Dış grup homojenliği', 'Kimliksizleşme', 'Karşılıklılık normu', 'Sosyal karşılaştırma'],
   'Kendi grubumuza daha olumlu davranırız.')
mc('Milli takımın madalya kazanmasının bireylerde kendi başarılarıymış gibi gurur yaratması aidiyetin hangi psikolojik motivasyonuyla açıklanır?',
   ['Benlik saygısı', 'Güvenlik ve belirsizliği azaltma', 'Kimliksizleşme', 'Benliği doğrulama', 'Öz-gözlem'],
   'Grubun başarıları benlik saygımızı yükseltir.')
mc('Normalde şiddete başvurmayan birinin bir taraftar grubunun içinde kalabalığın etkisiyle rakip takıma saldırıya katılması hangi kavramla açıklanır?',
   ['Bireyselliğin yitirilmesi (kimliksizleşme)', 'İç grubu kayırma', 'Benliği sunma', 'Sosyal karşılaştırma', 'Bilişsel çelişki'],
   'Büyük kalabalıklarda anonim hâle gelen bireyler normalde yapmayacakları davranışları sergileyebilir.')
mc('Notlara göre benlik tanımında kadınlar ve erkekler arasındaki fark nedir?',
   ['Kadınlar daha çok ilişkisel bağlılığa (yakın ilişkiler), erkekler kolektif bağlılığa (büyük gruplar) önem verir', 'Kadınlar kolektif, erkekler ilişkisel bağlılığa önem verir',
    'İki cinsiyet arasında hiçbir fark yoktur', 'Erkekler duygularını daha fazla ifade eder', 'Kadınlar büyük gruplara daha çok önem verir'],
   'Kadınlar kişisel sorunlarını daha çok konuşur, duygularını daha çok ifade eder.')
mc('Goffman\'a göre benlik nedir?',
   ['Sabit bir öz değil; başkalarıyla etkileşim içinde sürekli sunulan, müzakere edilen ve yeniden düzenlenen bir süreç', 'Doğuştan gelen değişmez bir öz',
    'Yalnızca bilinçdışındaki arzular', 'Yalnızca biyolojik bir yapı', 'Yalnızca sosyal medyadaki profil'],
   'Slayt 34.')
mc('Goffman\'a göre rolün gevşetilebildiği, performansın daha az görünür olduğu alan hangisidir?',
   ['Sahne arkası', 'Sahne önü', 'Durum tanımı', 'Ahlaki talep', 'İşler uzlaşma'],
   'Örnek: evde, "her şeyi mükemmel yapmak zorunda değilim".')
mc('Goffman\'ın "yüz" kavramı neyi ifade eder?',
   ['Başkalarına sunduğumuz sosyal imajı', 'Gerçek benliği', 'Fiziksel görünüşü', 'Bilinçdışını', 'Sosyal medyadaki profil fotoğrafını'],
   'Tehdit edilen yüzü korumak için yüz çalışması yapılır.')
mc('Etkileşime başlamadan önce "Şu anda burada ne oluyor?" sorusuna ilişkin ortak bir çerçeve oluşturmaya Goffman ne ad verir?',
   ['Durum tanımı', 'İzlenim yönetimi', 'İşler uzlaşma', 'Ahlaki talep', 'Sahne önü'],
   'Slayt 34: temel kavramlar.')
mc('Goffman\'ın gerçek ve sahte benlik konusundaki görüşü hangisidir?',
   ['Keskin bir ayrım yoktur; sahne önündeki benlik "sahte", sahne arkasındaki "gerçek" değildir', 'Sahne arkasındaki benlik gerçek, sahne önündeki sahtedir',
    'Sahne önündeki benlik gerçek, sahne arkasındaki sahtedir', 'Sosyal medyadaki benlik her zaman sahtedir', 'Gerçek benlik yalnızca rüyalarda ortaya çıkar'],
   'Önemli soru: "Kimin karşısında, hangi durumda, nasıl bir benlik ortaya koyuyorum?"')
match('Goffman\'ın kavramlarını tanımlarıyla eşleştir.', [
    ('Sahne önü', 'Belirli bir rolü sürdürdüğümüz resmî ve kontrollü alan'),
    ('İzlenim yönetimi', 'Hangi yönlerimizi göstereceğimizi düzenlemek'),
    ('İşler uzlaşma', 'Aynı düşünmesek de yüzeysel mutabakat'),
    ('Ahlaki talep', 'Sunduğumuz biçime uygun davranılmasını beklemek')],
   'Slayt 34.')

# ===================================================================== VI. Romantik ilişkiler (22)
topic('iliski')
mc('Notlara göre aşk ile romantik ilişki arasındaki temel fark nedir?',
   ['Aşk bir duygudur ve kendiliğinden olur; ilişki bir karardır ve inşa edilir', 'İkisi aynı şeydir', 'Aşk bir karardır, ilişki bir duygudur',
    'İlişki tek kişiyle de kurulabilir', 'Aşk yalnızca evlilikte yaşanır'],
   '"Aşk kalpte başlar", "İlişki iki kişi arasında kurulan bir köprüdür."')
mc('Psikolojik açıdan aşk için hangisi doğrudur?',
   ['Tek başına var olabilir; karşılıksız da yaşanabilir', 'İki kişinin birlikte sürdürme iradesini şart koşar', 'Her zaman bilinçli bir karardır',
    'Toplumsal bir kurumdur', 'Ancak evlilikle başlar'],
   'İlişki ise iki kişi gerektirir.')
mc('Sosyolojik açıdan aşk nasıl tanımlanır?',
   ['Modern toplumun bireye sunduğu bir "duygusal senaryo"', 'Biyolojik bir zorunluluk', 'Yalnızca hormonal bir tepki', 'Ekonomik bir sözleşme', 'Bilinçdışı bir savunma'],
   'Filmler, diziler ve medya romantik aşkın nasıl yaşanacağına dair beklenti yaratır.')
mc('Sosyolojik açıdan romantik ilişki nedir?',
   ['Aşk duygusunun "kurumsallaşmış" hâli', 'Karşılıksız bir duygu', 'Anlık bir tutku', 'Yalnızca bireysel bir karar', 'Bilinçdışı bir arzu'],
   'Sorumluluklar, statü ve ekonomik iş birliğini belirleyen bir yapı.')
mc('Notun aşk ve ilişki konusundaki sonucu hangisidir?',
   ['Aşk ilişkiyi başlatabilir; ilişkiyi sürdüren duygunun ötesinde bireysel çaba ve toplumsal koşullardır', 'Aşk varsa ilişki kendiliğinden sürer',
    'İlişkiyi yalnızca toplumsal koşullar başlatır', 'Aşk ve ilişki birbirinden bağımsızdır', 'Evlilik aşkı her zaman güçlendirir'],
   'Slayt 36.')
mc('Mary Ainsworth ve arkadaşlarına göre bağlanma nedir?',
   ['Bebekler ile onlara bakım veren insanlar arasındaki yakın ilişki', 'İki yetişkin arasındaki romantik çekim', 'Bir gruba ait olma hissi',
    'Kişinin kendine dair algısı', 'Tüketim nesnelerine duyulan ilgi'],
   'Yakın ilişkilerin ilk belirtileri bebeklik çağında ortaya çıkar.')
mc('Dörtlü bağlanma modelini (1991) geliştiren araştırmacılar kimlerdir?',
   ['Kim Bartholomew ve Leonard M. Horowitz', 'Mary Ainsworth ve John Bowlby', 'Henri Tajfel ve John Turner', 'Robert Sternberg ve Hakan Türkçapar', 'Berger ve Luckmann'],
   'Model benlik modeli ile başkaları modeli arasındaki dengeye dayanır.')
mc('Dörtlü bağlanma modelinde bağlanma stilleri hangi iki algı arasındaki dengeden doğar?',
   ['Benlik modeli (kendine dair algı) ve başkaları modeli (başkalarına dair algı)', 'Tutku ve bağlılık', 'İd ve süperego', 'Sistem 1 ve Sistem 2', 'Cins ve cinsiyet'],
   'Slayt 37.')
mc('"Ben iyiyim, sen iyisin." formülü hangi bağlanma stilini tanımlar?',
   ['Güvenli bağlanma', 'Saplantılı / kaygılı bağlanma', 'Kayıtsız / kaçınmacı bağlanma', 'Korkulu bağlanma', 'Kazanılmış bağlanma'],
   'Kendini sevilmeye değer, başkalarını güvenilir görür; krizde destek almaktan çekinmez.')
mc('Özgüveni düşük, başkalarını aşırı yücelten, terk edilme korkusuyla kıskanç ve onay bağımlısı olabilen kişinin bağlanma stili hangisidir?',
   ['Saplantılı / kaygılı ("Ben kötüyüm, sen iyisin")', 'Güvenli ("Ben iyiyim, sen iyisin")', 'Kayıtsız / kaçınmacı ("Ben iyiyim, sen kötüsün")',
    'Korkulu ("Ben kötüyüm, sen kötüsün")', 'Bağlanmasız'],
   'Olumsuz benlik, olumlu başkaları modeli.')
mc('Kendine yüksek değer verip yakınlık ihtiyacını reddeden, zor zamanlarda partnerinden destek almak yerine mesafeyi seçen ve kendini işine adayan kişinin bağlanma stili hangisidir?',
   ['Kayıtsız / kaçınmacı', 'Güvenli', 'Saplantılı / kaygılı', 'Korkulu', 'Kaygılı-güvenli'],
   '"Ben iyiyim, sen kötüsün."')
mc('Güvenli bağlanmanın tam zıttı olan, kişinin hem kendini değersiz hem başkalarını reddedici gördüğü stil hangisidir?',
   ['Korkulu bağlanma', 'Kayıtsız bağlanma', 'Kaygılı bağlanma', 'Saplantılı bağlanma', 'Kaçınmacı bağlanma'],
   '"Ben kötüyüm, sen kötüsün." Yakınlık ister ama reddedilme korkusu baskındır.')
mc('Notlara göre bağlanma stilleri için hangisi doğrudur?',
   ['Değişmez bir kader değildir; "kazanılmış güvenli bağlanma" mümkündür', 'Doğuştan belirlenir ve asla değişmez', 'Yalnızca çocuklukta önemlidir',
    'Yalnızca romantik ilişkileri etkiler', 'Yalnızca kadınlarda görülür'],
   'Bağlanma yetişkinlikteki tüm yakın ilişkileri anlamaya yardımcı olur.')
mc('Robert J. Sternberg (1986) aşkın hangi üç bileşenden oluştuğunu söyler?',
   ['İçtenlik (yakınlık), tutku, karar/bağlılık', 'Güven, saygı, sadakat', 'Duygulanım, duygu, duygudurum', 'Bilişsel, duygusal, davranışsal', 'Benlik, kimlik, kişilik'],
   'Aşkın üçgen kuramı.')
mc('Sternberg\'e göre diğer bileşenlere kıyasla en hızlı yükselen ve en hızlı azalan aşk bileşeni hangisidir?',
   ['Tutku', 'İçtenlik', 'Bağlılık', 'Karar', 'Hepsi aynı hızdadır'],
   'Kalıcı olması için diğer bileşenlerle buluşması gerekir.')
mc('Sternberg\'e göre ilişkideki duygudurum dalgalanmalarına karşı dengeyi tutan, "çapa" görevi gören bileşen hangisidir?',
   ['Bağlılık', 'Tutku', 'İçtenlik', 'Çekim', 'Heyecan'],
   '"Bu kişiyle birlikte olmayı seçiyorum ve bu kararın arkasındayım."')
mc('Sternberg\'in kuramında "sadece tutku" bileşeninden oluşan, ilk görüşte ortaya çıkan aşk türü hangisidir?',
   ['Delicesine aşk (yıldırım aşkı)', 'Hoşlanma', 'Boş aşk', 'Romantik aşk', 'Aptalca aşk'],
   'Hızlanan kalp atışı, hormon salgılarının artması gibi belirtilerle birden ortaya çıkar.')
mc('Uzun süreli evliliklerde tutku bittikten sonra içtenlik ve bağlılığın kaldığı aşk türü hangisidir?',
   ['Dostça aşk', 'Romantik aşk', 'Aptalca aşk', 'Boş aşk', 'Mükemmel aşk'],
   'İçtenlik + bağlılık.')
mc('Tutku ve bağlılığın birleşiminden oluşan, tutku azaldığında geriye yalnızca bağlılık kaldığı için stres yaratabilen aşk türü hangisidir?',
   ['Aptalca aşk', 'Romantik aşk', 'Dostça aşk', 'Boş aşk', 'Mükemmel aşk'],
   'Bağlılık tutkuyla aceleyle kurulmuştur.')
mc('Masumiyet Müzesi incelemesine göre Kemal ile Füsun\'un ilişkisi Sternberg\'in kuramında hangi aşk türüdür?',
   ['Romantik aşk: tutku ve yakınlık var, bağlılık yok', 'Arkadaşça aşk: bağlılık ve yakınlık var, tutku yok', 'Mükemmel aşk', 'Boş aşk', 'Aptalca aşk'],
   'Prof. Dr. Hakan Türkçapar\'ın incelemesi.')
mc('Masumiyet Müzesi incelemesine göre Kemal ile Sibel\'in ilişkisi hangi aşk türüdür?',
   ['Arkadaşça (dostça) aşk: bağlılık ve bir miktar yakınlık var, tutku neredeyse yok', 'Romantik aşk', 'Delicesine aşk', 'Mükemmel aşk', 'Hoşlanma'],
   'Bağlılık: nişan, toplumsal beklentiler, aile onayı.')
match('Sternberg\'in aşk türlerini bileşenleriyle eşleştir.', [
    ('Hoşlanma', 'Sadece içtenlik'),
    ('Boş aşk', 'Sadece bağlılık'),
    ('Romantik aşk', 'İçtenlik + tutku'),
    ('Mükemmel aşk', 'İçtenlik + tutku + bağlılık')],
   'Slayt 38.')

# ===================================================================== VII. Cinsiyet (26)
topic('cinsiyet')
mc('Cins (sex) ile cinsiyet (gender) arasındaki fark nedir?',
   ['Cins biyolojik özelliklerle, cinsiyet toplumsal, psikolojik ve kültürel boyutlarla ilgilidir', 'İkisi aynı anlama gelir', 'Cins kültürel, cinsiyet biyolojiktir',
    'Cinsiyet yalnızca resmî belgelerdeki kayıttır', 'Cins yalnızca kişinin kendini tanımlamasıdır'],
   'Slayt 41.')
mc('Kromozomlar (XX, XY), hormonal yapı ve üreme organları hangi kavrama aittir?',
   ['Cins (sex)', 'Cinsiyet kimliği', 'Cinsiyet ifadesi', 'Toplumsal cinsiyet rolleri', 'Yasal cinsiyet'],
   'Genellikle doğumda gözlemlenen özelliklere göre atanır.')
mc('Kişinin kendini nasıl tanımladığını ifade eden ve "kişinin kendi tanımının esas olduğu" cinsiyet boyutu hangisidir?',
   ['Cinsiyet kimliği (gender identity)', 'Cinsiyet ifadesi', 'Yasal cinsiyet', 'Toplumsal cinsiyet rolleri', 'Cins'],
   'Kadın, erkek, non-binary, genderfluid, agender vb.')
mc('Görünüm, kıyafet, saç stili, makyaj ve beden dili cinsiyetin hangi boyutuna aittir?',
   ['Cinsiyet ifadesi', 'Cinsiyet kimliği', 'Yasal cinsiyet', 'Cins', 'Cinsiyet şeması'],
   'Bir kişinin görünüşünden cinsiyet kimliği çıkarılamaz.')
mc('Notlara göre yasal cinsiyet için hangisi doğrudur?',
   ['Resmî belgelerde kayıtlıdır; doğumda atanandan farklı olabilir ve hukuki süreçle değiştirilebilir', 'Hiçbir zaman değiştirilemez', 'Kişinin kendini nasıl hissettiğidir',
    'Kıyafet ve görünüşle belirlenir', 'Toplumun beklentileridir'],
   'Kimlik, pasaport, doğum belgesi.')
mc('Toplumun kadınlık ve erkeklikle ilişkilendirdiği davranış, tutum ve beklentiler hangi boyuttur?',
   ['Toplumsal cinsiyet rolleri', 'Cinsiyet kimliği', 'Cinsiyet ifadesi', 'Yasal cinsiyet', 'Biyolojik cins'],
   'Kültürel ve tarihsel olarak değişir; herkes aynı şekilde benimsemek zorunda değildir.')
mc('Notlara göre cinsiyet üzerine yapılan araştırmalarda neye dikkat edilmelidir?',
   ['Cinsiyetin hangi boyutunun kastedildiği açıkça belirtilmeli ve ölçüm buna göre yapılmalıdır', 'Yalnızca kadın/erkek seçeneği yeterlidir',
    'Cinsiyet her zaman biyolojik olarak ölçülmelidir', 'Cinsiyet sorulmamalıdır', 'Yalnızca yasal cinsiyet dikkate alınmalıdır'],
   '"Cinsiyet tek bir soruya sığmaz." (Lindqvist ve ark., 2021)')
mc('Judith Butler\'a göre cinsiyet nedir?',
   ['Sahip olduğumuz bir öz değil; toplumsal normlar içinde tekrar tekrar yaptığımız bir şey', 'Doğuştan gelen değişmez bir öz', 'Yalnızca biyolojik bir gerçeklik',
    'Bilinçli olarak takılan bir maske', 'Yalnızca yasal bir kategori'],
   '"Cinsiyet, yaptıklarımızın tekrarları sayesinde var olur."')
mc('Butler\'ın eleştirdiği "doğal ve zorunlu sıralama" hangisidir?',
   ['Biyolojik cinsiyet → cinsiyet kimliği → toplumsal davranış → heteroseksüel yönelim', 'İd → ego → süperego', 'Edinme → kullanma → elden çıkarma',
    'Dışsallaştırma → nesnelleştirme → içselleştirme', 'Duygulanım → duygu → duygudurum'],
   '"Sanki kaçınılmaz ve doğal bir zincir…"')
mc('Butler\'ın "cinsiyet belası" (gender trouble) kavramı neyi ifade eder?',
   ['Yerleşik ikili düzeni rahatsız eden, sorgulayan ve bozan deneyimleri görünür kılmayı', 'Cinsiyetler arasındaki şiddeti', 'Cinsiyet değiştirme ameliyatını',
    'Cinsiyet ayrımcılığına karşı yasaları', 'Kadınların iş yerindeki sorunlarını'],
   '"Doğal görünen cinsiyet, normların tekrarıyla üretilen bir yanılsamadır."')
mc('Butler\'a göre performatiflik ile rol yapmak arasındaki fark nedir?',
   ['Performatiflik bilinçli bir maske değil; öğrenilen, tekrar edilen ve toplumsal olarak desteklenen bir süreçtir', 'İkisi aynı şeydir',
    'Performatiflik her sabah bilinçli olarak verilen bir karardır', 'Rol yapmak toplumsal, performatiflik biyolojiktir', 'Performatiflik yalnızca tiyatroda görülür'],
   'İnsanlar her sabah "Bugün kadın gibi davranayım" diye karar vermez.')
mc('Butler\'ın performatiflik döngüsünde çevrenin onay, ödül ve yaptırımlarından sonra ne olur?',
   ['"Doğal cinsiyet" algısı güçlenir', 'Cinsiyet normları ortadan kalkar', 'Kişi cinsiyetini bilinçli olarak seçer', 'Biyolojik cinsiyet değişir', 'Döngü sona erer'],
   'Normlar → davranışların tekrarı → çevrenin tepkileri → doğal cinsiyet algısı.')
mc('Sandra Bem\'in cinsiyet şeması kuramı (1981) toplumsal cinsiyeti nasıl tanımlar?',
   ['Dünyayı ve kendimizi anlamak için kullandığımız bilişsel bir şema', 'Biyolojik bir zorunluluk', 'Bilinçdışı bir çatışma', 'Ekonomik bir sınıf', 'Yasal bir kategori'],
   '"Cinsiyet, yalnızca ne olduğumuz değil, dünyayı nasıl gördüğümüzdür."')
mc('Bem\'e göre cinsiyet şeması bilgi işlemeyi nasıl yönlendirir?',
   ['Şemayla uyumlu bilgileri daha kolay fark eder ve daha iyi hatırlarız', 'Şemayla uyumsuz bilgileri daha iyi hatırlarız', 'Bilgi işlemeyi hiç etkilemez',
    'Yalnızca çocuklukta etkilidir', 'Yalnızca davranışı etkiler, algıyı etkilemez'],
   'Bilgileri cinsiyet kategorilerine göre düzenleriz.')
mc('Bem\'e göre hem erkeksi hem kadınsı özelliklere sahip olmak nasıl adlandırılır?',
   ['Androjenlik', 'Performatiflik', 'Kimliksizleşme', 'Yüceltme', 'Cinsiyet ifadesi'],
   'Bem androjenliğin yararlı olabileceğini belirtir.')
mc('Sandra Bem\'in asıl ulaşılmasını önemsediği hedef nedir?',
   ['Cinsiyet kategorilerinin gereksiz olduğu alanlarda insanları kadın/erkek ayrımıyla değerlendirmeyen "şemasız bir toplum"', 'Herkesin androjen olması',
    'Kadınların erkeksi özellikler kazanması', 'Cinsiyet rollerinin güçlendirilmesi', 'Cinsiyetlerin tamamen ayrılması'],
   'Aschematic society.')
mc('"Erkeklik, doğuştan gelen bir öz değil, toplumsal olarak öğrenilen ve sürdürülen bir roldür." sözü kime aittir?',
   ['Pleck (1981)', 'Judith Butler', 'Sandra Bem', 'Sigmund Freud', 'Thorstein Veblen'],
   'Cinsiyet rolü gerilimi kuramı.')
mc('Cinsiyet rolü gerilimi kuramında "gerilim (strain)" ne demektir?',
   ['Bireyin kendisinden beklenen rol ile kendi gerçek deneyimi arasında uyum sağlamakta zorlanması sonucu yaşadığı baskı, stres ve çatışma', 'Kaslardaki fiziksel gerginlik',
    'İki cinsiyet arasındaki rekabet', 'Bir gruba aidiyet hissi', 'Bilinçdışındaki cinsel enerji'],
   'Kişinin kendini yetersiz hissetmesine yol açabilir.')
mc('Aşağıdakilerden hangisi notta geleneksel erkeklik ideolojisinin öğelerinden biri olarak geçmez?',
   ['Duyguları açıkça paylaşmak', 'Güç', 'Bağımsızlık', 'Rasyonellik', 'Duyguları gizleme'],
   'Ayrıca rekabet, kontrol ve hakimiyet.')
mc('"Daha cesur, daha güçlü olmalıyım… Ama bazen korkuyorum ve kendimi yetersiz hissediyorum." diyen bir erkek hangi gerilim biçimini yaşamaktadır?',
   ['Uyuşmazlık gerilimi', 'İşlev bozukluğu gerilimi', 'Travma gerilimi', 'Bilişsel çelişki', 'Benliği doğrulama'],
   'Olması gerektiğine inanılan erkeklik ile kişinin kendini görme biçimi arasındaki fark.')
mc('"Herkesin üstesinden tek başıma gelmeliyim, yardım istemek zayıflıktır." inancıyla normlara uyan ama aşırı iş yükü ve duygusal uzaklık yaşayan erkeğin durumu hangi gerilimdir?',
   ['İşlev bozukluğu gerilimi', 'Uyuşmazlık gerilimi', 'Travma gerilimi', 'Kimliksizleşme', 'Rol çatışması'],
   'Normlara uyum sağlandığında bile uyum olumsuz sonuç doğurabilir.')
mc('Gaziler, profesyonel sporcular ve çocuklukta istismar yaşamış erkekler gibi gruplarda cinsiyet rolü baskısının travmatik yaşam deneyimleriyle birleşmesi hangi gerilimdir?',
   ['Travma gerilimi', 'Uyuşmazlık gerilimi', 'İşlev bozukluğu gerilimi', 'Seyirci etkisi', 'Bilişsel çelişki'],
   'Bu gruplarda daha yoğun gerilimler oluşabilir.')
mc('Feminizmin nottaki tanımı hangisidir?',
   ['Kadın ve erkeğin her alanda eşit haklara sahip olması gerektiğini savunan bir düşünce ve mücadele biçimi', 'Kadınların erkeklerden üstün olduğunu savunan görüş',
    'Yalnızca oy hakkı mücadelesi', 'Erkeklere karşı bir hareket', 'Yalnızca Batılı kadınları kapsayan bir akım'],
   '"Kadınlar da erkeklerin sahip olduğu haklara sahip olmalıdır" diyen herkes bu fikre temelden katılır.')
mc('"Kişisel olan politiktir" sloganıyla ev içindeki eşitsizliğe dikkat çeken feminist dalga hangisidir?',
   ['2. dalga (1960\'lar, sosyal ve kültürel haklar)', '1. dalga (19. yüzyıl sonu, siyasal haklar)', '3. dalga (1990\'lar, çeşitlilik)', 'Günümüz feminizmi', 'Aydınlanma dönemi'],
   'Ev işleri, maaş ve toplumun bakış açısında eşitlik istendi.')
mc('Feminizmin yalnızca belli bir grup kadını (zengin veya Batılı) değil her yaştan, renkten ve kültürden kadını kapsaması gerektiğini savunan dalga hangisidir?',
   ['3. dalga (1990\'lar)', '1. dalga', '2. dalga', 'Sufrajet hareketi', 'Ataerki'],
   '"Her kadının hikâyesi farklıdır!"')
match('Feminizmin dalgalarını odaklarıyla eşleştir.', [
    ('1. dalga', 'Siyasal haklar: oy, seçme-seçilme, mülk edinme'),
    ('2. dalga', 'Sosyal ve kültürel haklar: "Kişisel olan politiktir"'),
    ('3. dalga', 'Çeşitlilik: her kadının hikâyesi farklıdır'),
    ('Ataerki', 'Gücün çoğunlukla erkeklerin elinde olduğu sistem')],
   'Slayt 45.')

# ===================================================================== VIII. Tüketim (22)
topic('tuketim')
mc('Notlara göre tüketim nedir?',
   ['Yalnızca ürün satın almak değil; anlam, kimlik ve yaşam biçimi üretmektir', 'Yalnızca ihtiyaçları karşılamaktır', 'Yalnızca ekonomik bir işlemdir',
    'Yalnızca zenginlerin yaptığı bir faaliyettir', 'Yalnızca reklamların sonucudur'],
   'Slayt 47.')
mc('Ürünlerin yalnızca kullanım değerleri nedeniyle değil, taşıdıkları sosyal ve kültürel anlamlar nedeniyle tüketilmesine ne denir?',
   ['Sembolik tüketim', 'Gösterişçi tüketim', 'Modern tüketim', 'Hipergerçeklik', 'Tüketim döngüsü'],
   'Bir otomobil başarı, statü, özgürlük, macera ve ekonomik güç anlamı taşıyabilir.')
mc('"Ben minimalist biriyim." diyerek sade kıyafetler, sade ev dekorasyonu ve belirli markalarla tutarlı bir kimlik oluşturmaya çalışmak hangi kavrama örnektir?',
   ['Tüketim ve kimlik (tüketici kimlik projesi)', 'Gösteri toplumu', 'Hipergerçeklik', 'Aylak sınıf', 'Modern tüketim'],
   'Tüketim kimliğin ifade edilmesinin önemli bir aracıdır.')
mc('Notlara göre tüketici için hangisi doğrudur?',
   ['Pasif değildir; reklam ve markaların verdiği anlamları yorumlar, değiştirir, yeniden üretir ya da reddeder', 'Reklamların verdiği anlamları olduğu gibi kabul eder',
    'Yalnızca fiyata göre karar verir', 'Ürünlere hiçbir anlam yüklemez', 'Her zaman en işlevsel ürünü seçer'],
   '"Başarıyı sadece bu ürünle mi tanımlıyoruz?"')
mc('Tüketim döngüsünün aşamaları sırasıyla hangisidir?',
   ['Edinme → kullanma → kimliğin parçası olma → elden çıkarma', 'Kullanma → edinme → elden çıkarma → kimlik', 'Reklam → satın alma → pişmanlık → iade',
    'İhtiyaç → üretim → dağıtım → tüketim', 'Elden çıkarma → edinme → kullanma → kimlik'],
   'Sahip olunan nesneler insanların kimliklerini ve yaşam öykülerini sürdürmelerine yardımcı olur.')
mc('Akıl, bilim, ilerleme ve rasyonellik idealleriyle şekillenen, ürünlerin işlevselliğine ve gerçek ihtiyaçlara odaklanan tüketim hangisidir?',
   ['Modern tüketim', 'Postmodern tüketim', 'Gösterişçi tüketim', 'Sembolik tüketim', 'Kompulsif tüketim'],
   'Örnek: yiyecekleri güvenle saklamak için alınan buzdolabı.')
mc('Aynı kahvenin yalnızca bir içecek değil keyifli, estetik ve paylaşılabilir bir yaşam tarzını temsil etmesi hangi tüketim anlayışına örnektir?',
   ['Postmodern tüketim', 'Modern tüketim', 'Gösterişçi tüketim (Veblen)', 'Tüketim döngüsü', 'Aylak sınıf'],
   'Postmodern tüketim farklılık, çoğulluk ve imgelerle şekillenir.')
mc('"Bir tatil sadece tatil yapmak değil; aynı zamanda \'ben böyle bir hayat yaşıyorum\' mesajı göstermektir." ifadesi hangi kavrama örnektir?',
   ['Gösteri toplumu', 'Hipergerçeklik', 'Modern tüketim', 'Habitus', 'Benliği değerlendirme'],
   'Toplumsal yaşam görüntüler ve temsiller aracılığıyla deneyimlenir.')
mc('Reklamdaki idealize edilmiş hamburger görüntüsünün gerçek hamburgerden daha "gerçek" gibi algılanması hangi kavramdır?',
   ['Hipergerçeklik', 'Gösteri toplumu', 'Sembolik tüketim', 'Sosyal karşılaştırma', 'Yüzey kaplama'],
   'Gerçeğin kendisinden çok temsilin gerçekmiş gibi algılanması.')
mc('Thorstein Veblen\'e göre tüketim neyin yoludur?',
   ['Toplumsal statü ve ekonomik gücü başkalarına göstermenin', 'Yalnızca ihtiyaçları karşılamanın', 'Kültürel sermaye biriktirmenin', 'Bilinçdışı arzuları bastırmanın', 'Çevreyi korumanın'],
   '"Saygınlık kazanmak için mülk edinmek zorunlu hâle gelir."')
mc('Toplumsal statü göstermek için lüks ve pahalı malların tüketilmesine Veblen ne ad verir?',
   ['Gösterişçi tüketim', 'Sembolik tüketim', 'Habitus', 'Ayrım', 'Savurganlık'],
   'Örnekler: pırlanta yüzük, lüks yat.')
mc('Veblen\'e göre çalışmak zorunda olmayan, miras veya başkalarının emeğiyle zenginleşen ve bu zenginliği tüketen sınıf hangisidir?',
   ['Aylak sınıf', 'Orta sınıf', 'İşçi sınıfı', 'Kültürel elit', 'Yaratıcı sınıf'],
   'Slayt 48.')
mc('Veblen\'e göre lüks tüketim kalıplarının üst sınıftan alt sınıflara doğru yayılmasına ne denir?',
   ['Yukarıdan aşağıya yayılma (trickle-down)', 'Habitus', 'Ayrım', 'Hipergerçeklik', 'Kaçış çizgisi'],
   'Alt sınıflar üst sınıfların tüketim biçimlerini taklit eder.')
mc('Pierre Bourdieu tüketimi ekonomik güç yanında hangi kavramlarla açıklar?',
   ['Kültürel sermaye, zevkler, habitus ve toplumsal ayrım', 'Gösterişçi tüketim ve aylak sınıf', 'İd, ego ve süperego', 'Tutku, yakınlık ve bağlılık', 'Arz ve talep'],
   'Tüketim toplumsal konumu ifade etme ve farklılaşma aracıdır.')
mc('Bourdieu\'ya göre eğitim, bilgi, sanat ve estetik birikim hangi sermaye türüdür?',
   ['Kültürel sermaye', 'Ekonomik sermaye', 'Sosyal sermaye', 'Sembolik tüketim', 'Habitus'],
   'Ekonomik: para, mülk; sosyal: ilişkiler, ağlar.')
mc('Bourdieu\'ya göre bireyin içinde yetiştiği sosyal ve kültürel koşulların oluşturduğu yerleşik eğilim ve yatkınlıklara ne denir?',
   ['Habitus', 'Ayrım', 'Kültürel sermaye', 'Benlik şeması', 'Duygudurum'],
   'Habitus zevkleri ve tercihleri şekillendirir.')
mc('"Pahalı markalardan kaçınıp sade ürünler tercih etmek de bir ayrım stratejisi olabilir." ifadesi hangi düşünüre ait örnektir?',
   ['Pierre Bourdieu', 'Thorstein Veblen', 'Helga Dittmar', 'Judith Butler', 'Sigmund Freud'],
   'Minimalist yaşam tarzı örneği.')
mc('Veblen ile Bourdieu\'nun yaklaşımları arasındaki farklardan biri hangisidir?',
   ['Veblen\'de tüketim üstten alta yayılır; Bourdieu\'da tüketim biçimleri aşağıdan yukarıya da dolaşabilir', 'İkisi de yalnızca ekonomik güce odaklanır',
    'Veblen kültürel sermayeyi, Bourdieu gösterişçi tüketimi öne çıkarır', 'Bourdieu tüketimin toplumsal anlam taşımadığını söyler', 'İkisi arasında hiçbir fark yoktur'],
   'Ortak nokta: tüketim toplumsal anlam taşır ve statüyle ilişkilidir.')
mc('Trigg\'in (2001) Veblen hakkındaki temel argümanı hangisidir?',
   ['Veblen\'in gösterişçi tüketim yaklaşımı önemlidir ama tek başına yeterli değildir; Bourdieu\'nun kavramlarıyla birleştirilmelidir', 'Veblen\'in görüşleri tamamen yanlıştır',
    'Bourdieu Veblen\'den daha önemsizdir', 'Tüketim yalnızca psikolojik bir olgudur', 'Gösterişçi tüketim artık yoktur'],
   'Slayt 48.')
mc('Helga Dittmar\'ın (2007) "içimizdeki kafes" kavramındaki kafesin parmaklıkları neden görünmezdir?',
   ['Çünkü "maddi iyi yaşam" ve "mükemmel beden" idealleri kendi içimizden geliyormuş gibi hissedilir', 'Çünkü reklamlar gizli yapılır', 'Çünkü insanlar tüketimden hiç etkilenmez',
    'Çünkü kafes yalnızca zenginler için vardır', 'Çünkü idealler yalnızca rüyalarda görülür'],
   'Dışarıdan gelen baskı kişinin iç sesine dönüşür.')
mc('Dittmar\'ın modelinde "olmak istediğim kişi ile şu anki hâlim arasında bir fark var" düşüncesi hangi aşamadır?',
   ['Benlik uyumsuzluğu (gerçek benlik – ideal benlik farkı)', 'İçselleştirme', 'Toplumsal idealler', 'Tüketimle kimlik arayışı', 'Sosyal referans alma'],
   'Bu fark yetersizlik, kaygı ve memnuniyetsizlik yaratır.')
match('Dittmar\'ın tüketim kültürü sürecindeki aşamaları örnek düşüncelerle eşleştir.', [
    ('İçselleştirme', '"Başarılı ve güzel olmak benim için çok önemli."'),
    ('Sosyal karşılaştırma', '"Onlara göre yeterli değilim."'),
    ('Olumsuz duygular', '"Kendimi yetersiz ve mutsuz hissediyorum."'),
    ('Tüketimle kimlik arayışı', '"Bunu satın alırsam daha iyi hissedeceğim."')],
   'Slayt 49: tüketim kültürünün birey üzerindeki etki süreci.')

# ===================================================================== IX. Ruh sağlığı (20)
topic('ruh')
mc('Ruh sağlığında psikoloji perspektifinin sınırlılığı nedir?',
   ['Sosyal ve yapısal koşulları çoğu zaman arka planda bırakır, ruh sağlığı sorunlarını bireysel bir mesele olarak ele alma eğilimindedir', 'Bireysel farklılıkları açıklayamaz',
    'Psikolojik faktörleri görmezden gelir', 'Yalnızca yoksulluğu inceler', 'Makro yapılara indirgeme yapar'],
   'Makro yapılara indirgeme riski sosyoloji perspektifinin sınırlılığıdır.')
mc('Ruh sağlığında sosyoloji perspektifinin güçlü yönü nedir?',
   ['Ruh sağlığının toplumsal dağılımını ve eşitsizlikleri açıklar', 'Bireylerin iç dünyasını derinlemesine açıklar', 'Benlik saygısını ölçer',
    'Stresle başa çıkma becerilerini geliştirir', 'Bireysel farklılıkları ortaya koyar'],
   'Sınırlılığı: bireylerin psikolojik süreçlerini ihmal eder.')
mc('Ruh sağlığının sosyal psikolojisi modelinde (Sánchez Moreno ve Barrón López de Roda, 2003) sürecin başlangıç noktası nedir?',
   ['Toplumsal konum (sosyal sınıf, statü, grup üyeliği)', 'Ruh sağlığı', 'Benlik saygısı', 'Genetik yapı', 'Tedavi'],
   'Toplumsal konum → entegrasyon ve stres → algılanan sosyal destek ve özsaygı → ruh sağlığı.')
mc('Ruh sağlığı modelinde "toplumsal kabul ve aidiyet hissi, sosyal ağlara katılım" hangi öğenin örnekleridir?',
   ['Entegrasyon', 'Stres', 'Toplumsal konum', 'Psikolojik iyi oluş', 'Damgalama'],
   'Entegrasyon: toplumsal ve sosyal çevreye dahil olma.')
mc('"Toplumdaki yerimiz, zihnimizdeki dünyayı şekillendirir." ifadesi hangi slaytın ana fikridir?',
   ['Ruh sağlığının sosyal psikolojisi', 'Bilişsel çelişki', 'Duyguların sosyal işlevleri', 'Goffman\'ın benlik sunumu', 'Tüketim kültürü'],
   '"Sosyal dünyamız, zihinsel sağlığımızın temelidir."')
mc('Thomas Scheff\'in "Bir ideoloji olarak şizofreni" (1970) çalışmasına göre "normal" olan nasıl belirlenir?',
   ['Ancak ihlal edildiğinde fark edilen ve çoğu zaman sorgulanmayan kurallarla', 'Yasalarla açıkça tanımlanır', 'Beyin taramalarıyla belirlenir',
    'Doktorların reçeteleriyle belirlenir', 'Çoğunluğun oylarıyla belirlenir'],
   'Gündelik yaşamda sayısız yazılı olmayan toplumsal kural vardır.')
mc('Scheff\'e göre "artık kural ihlalleri" nedir?',
   ['Hırsızlık, saldırı gibi açık isimleri olmayan, adı konmamış ihlaller; genellikle ruhsal hastalık etiketi altında toplanır', 'Trafik kurallarının ihlalleri',
    'Yasalarla cezalandırılan suçlar', 'Sadece çocukların yaptığı yaramazlıklar', 'Ekonomik kurallara aykırı davranışlar'],
   'Açık bir kategoriye sığmayan birçok davranış "ruhsal hastalık" etiketiyle açıklanır.')
mc('Scheff\'e göre bugün "şizofreni" etiketiyle tanımlanan davranışlar Orta Çağ\'da nasıl açıklanıyordu?',
   ['Cadılık', 'Ahlaki zayıflık', 'Ruhsal hastalık', 'Şeytani ele geçirilme', 'Sinir zayıflığı'],
   'Erken modern dönem: şeytani ele geçirilme; 19. yüzyıl: ahlaki zayıflık; günümüz: ruhsal hastalık.')
mc('Scheff\'e göre şizofreni etiketinin tarihsel ve kültürel olarak değişmesi neyi gösterir?',
   ['Şizofreni kavramının tarihsel ve kültürel olarak şekillendiğini', 'Hastalığın genetik olarak kaybolduğunu', 'Bilimin hiç ilerlemediğini',
    'Davranışların tarih boyunca hiç değişmediğini', 'Etiketlerin önemsiz olduğunu'],
   'Slayt 52.')
mc('Scheff\'e göre ruhsal hastalık etiketleri hangi toplumsal işlevi görür?',
   ['Mevcut toplumsal düzeni korur ve "normal"in sınırlarını belirler', 'Yalnızca hastaları tanımlar', 'Toplumsal düzeni bozar', 'Hastaları ödüllendirir', 'Hiçbir işlev görmez'],
   'Sınırların dışındakiler "ruh hastası" olarak etiketlenir ve düzen meşrulaştırılır.')
mc('Scheff\'e göre etiketleme çoğu zaman neye dayanır?',
   ['Kişinin iç deneyiminden çok dışarıdan gözlemlenen davranışlara', 'Kişinin kendi anlattığı iç deneyime', 'Genetik testlere', 'Kişinin çocukluk anılarına', 'Rüya analizine'],
   '"Kişinin yaşadığı iç dünya ile toplumun ona koyduğu etiket her zaman örtüşmeyebilir."')
mc('Damgalama (etiketleme) kuramının ana sloganı hangisidir?',
   ['"Etiketler insanları tanımlamaz, insanları sınırlar."', '"Arzu bir tiyatro değil, bir fabrikadır."', '"Kişisel olan politiktir."',
    '"İnsan insanla var olur."', '"Aşk kalpte başlar."'],
   'Thomas J. Scheff (1926–2025).')
mc('Damgalama kuramına göre kişinin bir kez "ruh hastası" olarak etiketlendikten sonra kendi kimliğini bu etiket etrafında yeniden inşa etmesine ne denir?',
   ['İkincil sapma', 'Birincil sapma', 'Artık kural ihlali', 'Kimliksizleşme', 'Yüceltme'],
   'Tanı ve kimlik inşası.')
mc('Kumar sorunu yaşayan Ali\'nin ailesinin parasını kontrol etmeye başlaması, arkadaşlarının uzaklaşması ve tedavinin bir disiplin aracına dönüşmesi damgalama sürecinin hangi aşamasıdır?',
   ['Sosyal kontrol', 'Normal bir başlangıç', 'Sorunların başlaması', 'Profesyonel yardım', 'Kimliğin yeniden inşası'],
   'Etiketleme, düzene uymayanları kontrol altında tutma yöntemidir.')
mc('Damgalama kuramına göre etiketleme nasıl bir mekanizmadır?',
   ['Sosyal kurumların düzene uymayan bireyleri kontrol altında tutma ve "normal" sınırlarına çekme yöntemi', 'Tamamen tarafsız bir tıbbi işlem',
    'Yalnızca hastaya yardım eden bir süreç', 'Bireyin kendi seçtiği bir kimlik', 'Biyolojik bir test'],
   'Sosyal kontrol mekanizması.')
mc('Sosyal psikiyatri nedir?',
   ['Ruh sağlığı sorunlarını bireyin sosyal, kültürel ve çevresel bağlamı içinde ele alan, daha adil ve kapsayıcı hizmetler geliştirmeyi amaçlayan disiplinlerarası alan',
    'Yalnızca ilaç tedavisine odaklanan alan', 'Yalnızca beyin görüntülemesi yapan alan', 'Hastaları toplumdan ayıran alan', 'Yalnızca çocuk psikiyatrisi'],
   'Bonsack ve ark. (2025).')
mc('Sosyal psikiyatriye göre iyileşme nedir?',
   ['Yalnızca belirtilerin azalması değil, bireyin anlamlı ve doyumlu bir yaşam sürmesi', 'Yalnızca belirtilerin tamamen yok olması', 'Yalnızca hastaneden taburcu olmak',
    'Yalnızca ilacın bırakılması', 'Hastalık etiketinin kabul edilmesi'],
   'Toplumda yer almak, ilişki kurmak ve kendi yaşamı üzerinde söz sahibi olmak.')
mc('İyileşmenin temel bileşenlerini ifade eden CHIME kısaltmasındaki "I" neyi ifade eder?',
   ['Kimlik (Identity): kendini yalnızca hastalıkla değil daha geniş bir kimlikle tanımlamak', 'İzolasyon', 'İlaç', 'İçgörü', 'İnkâr'],
   'C bağlantılar, H umut, I kimlik, M anlam, E güçlenme.')
mc('Aşağıdakilerden hangisi notta sosyal psikiyatrinin savunduğu ilkeler arasında yer almaz?',
   ['Hastaların karar süreçlerinden uzak tutulması', 'Damgalanmanın azaltılması', 'Destekli barınma ve istihdam', 'Toplumsal eşitsizliklerin azaltılması', 'Disiplinlerarası yaklaşımlar'],
   'Tam tersine hastalar ve yakınlarının karar süreçlerine aktif katılımı savunulur.')
match('CHIME bileşenlerini açıklamalarıyla eşleştir.', [
    ('Bağlantılar (Connections)', 'Aile, arkadaş ve toplulukla anlamlı ilişkiler'),
    ('Umut (Hope)', 'Daha iyi bir gelecek için umut geliştirmek'),
    ('Anlam (Meaning)', 'Yaşama amaç ve değer bulmak'),
    ('Güçlenme (Empowerment)', 'Kendi yaşamı üzerinde söz sahibi olmak')],
   'Slayt 54: iyileşmenin temel bileşenleri.')

# ===================================================================== X. Psikanaliz ve şizoanaliz (21)
topic('sizo')
mc('Freud\'a göre dürtüleri, arzuları ve haz arayışını temsil eden kişilik yapısı hangisidir?',
   ['İd', 'Ego', 'Süperego', 'Benlik', 'Bilinç'],
   'İd haz ilkesine göre çalışır.')
mc('Freud\'a göre toplumsal değerleri, yasakları, ahlaki kuralları ve içsel denetimi temsil eden yapı hangisidir?',
   ['Süperego', 'Ego', 'İd', 'Eros', 'Bilinçdışı'],
   'Süperego ahlak ve ideal ilkelerini içerir; suçluluk duygusuyla ilişkilidir.')
mc('Dondurmayı gören bir çocuğun hemen yemek istemesi, yetişkinin "Şu an yemek doğru mu?" diye düşünmesi ve "Sağlıklı beslenmelisin" diye kendini eleştirmesi sırasıyla hangi yapılara örnektir?',
   ['İd, ego, süperego', 'Ego, id, süperego', 'Süperego, ego, id', 'İd, süperego, ego', 'Ego, süperego, id'],
   'İd haz ilkesi, ego gerçeklik ilkesi, süperego ahlak ilkesi.')
mc('Freud\'un "Uygarlık ve Hoşnutsuzlukları" eserine göre uygarlığın bedeli nedir?',
   ['Bireysel özgürlüğün ve hazların kısıtlanması', 'Ekonomik yoksulluk', 'Bilimin gerilemesi', 'Ailenin dağılması', 'Dinin ortadan kalkması'],
   'Birlikte yaşayabilmek için cinsel ve saldırgan dürtüler sınırlanır.')
mc('Freud\'a göre uygarlığın devamı için hangi gücün güçlenmesi önemlidir?',
   ['Eros (yaşam, sevgi, bağlama)', 'Thanatos (ölüm, yok etme)', 'İd', 'Saldırganlık', 'Haz ilkesi'],
   'Eros ile Thanatos mücadelesi hem bireyde hem uygarlık tarihinde sürer.')
mc('Bireyin doğrudan ifade edemediği dürtüsel enerjilerin sanat, bilim gibi toplumsal olarak kabul edilebilir uğraşlara yönlendirilmesine ne denir?',
   ['Yüceltme (süblimasyon)', 'Bastırma', 'Yansıtma', 'İnkâr', 'Aktarım'],
   'Dürtü ortadan kalkmaz, kabul edilebilir bir biçime dönüşür.')
mc('Freud\'a göre uygarlık bireyi korurken aynı zamanda hangi sonuca yol açar?',
   ['Suçluluk, huzursuzluk ve nevrotik belirtilere', 'Sınırsız özgürlüğe', 'Dürtülerin tamamen yok olmasına', 'Saldırganlığın artmasına', 'Hiçbir olumsuz sonuca'],
   'Düzen + güvenlik ↔ huzursuzluk.')
mc('Psikanalize göre istediğimizde hatırlayabildiğimiz anı ve bilgilerin bulunduğu zihin katmanı hangisidir?',
   ['Ön bilinç', 'Bilinç', 'Bilinçdışı', 'Süperego', 'İd'],
   'Bilinç: şu anda farkında olduklarımız; bilinçdışı: farkında olmadığımız ama davranışı etkileyenler.')
mc('"Sizi görmekten çok korktum… pardon, mutlu oldum!" gibi ağızdan istemeden çıkan kelimeler psikanalizde neyi temsil edebilir?',
   ['Bilinçdışı arzuları (dil sürçmesi)', 'Bilinçli bir yalanı', 'Ön bilinçteki bilgiyi', 'Süperegonun onayını', 'Sistem 2 düşüncesini'],
   'Bilinçdışı rüyalar, dil sürçmeleri ve belirtilerle dolaylı olarak kendini gösterir.')
mc('Patronuna kızan birinin bu öfkesini eve gelince kardeşine yöneltmesi hangi savunma mekanizmasıdır?',
   ['Yer değiştirme', 'Yansıtma', 'Bastırma', 'Akılcılaştırma', 'Yüceltme'],
   'Asıl öfkeyi başka birine yöneltme.')
mc('Kabul edemediği kıskançlık duygusunu "Asıl o beni kıskanıyor" diyerek başkasına yüklemek hangi savunma mekanizmasıdır?',
   ['Yansıtma', 'Yer değiştirme', 'İnkâr', 'Akılcılaştırma', 'Bastırma'],
   'Kabul edemediğimiz duyguları başkasına yükleme.')
mc('Psikanalizde geçmişteki ilişki ve duyguların şimdiki ilişkilere taşınmasına ne denir?',
   ['Aktarım', 'Serbest çağrışım', 'Yüceltme', 'Yansıtma', 'Katarsis'],
   'Serbest çağrışım ise aklına gelenleri sansürlemeden söylemektir.')
mc('Notlara göre Ödipus kompleksinin toplumsal önemi nedir?',
   ['Çocuğun isteklerinin her zaman mümkün olmadığını, sınırlar ve kurallar olduğunu öğrenmesi; toplumsal yaşama ve yasaya girişin temeli', 'Çocuğun ebeveynlerinden kopması',
    'Kardeş rekabetinin başlaması', 'Okula başlama dönemi', 'Ergenlik krizinin sonu'],
   'Karşı cinsten ebeveyne sevgi, aynı cinsten ebeveyne rekabet.')
mc('Lacan\'a göre insanın özne hâline gelmesinde belirleyici olan nedir?',
   ['Dil ve sembolik düzen', 'Yalnızca biyolojik gelişim', 'Tüketim alışkanlıkları', 'Bağlanma stili', 'Arzu makineleri'],
   '"Dil yalnızca iletişim aracı değil, kim olduğumuzu şekillendiren dünyadır."')
mc('Deleuze ve Guattari\'nin "Arzu bir tiyatro değil, bir fabrikadır." sözü neyi anlatır?',
   ['Arzunun bir eksiklik değil, dünyayı kuran ve bağ kuran bir üretim olduğunu', 'Arzunun aile içinde oynanan bir drama olduğunu', 'Arzunun her zaman bastırılması gerektiğini',
    'Arzunun yalnızca ekonomik bir kavram olduğunu', 'Arzunun tiyatro sanatında incelenmesi gerektiğini'],
   'Psikanalizin insanı bir odaya (aile tiyatrosuna) kapatmasına karşı çıkarlar.')
mc('Psikanaliz ile şizoanalizin arzuya bakışı arasındaki temel fark nedir?',
   ['Psikanalizde arzu eksikliktir; şizoanalizde arzu üretimdir', 'İkisinde de arzu eksikliktir', 'Psikanalizde arzu üretim, şizoanalizde eksikliktir',
    'İkisinde de arzu yalnızca ekonomiktir', 'Şizoanaliz arzuyu tamamen reddeder'],
   'Slayt 59.')
mc('Şizoanalize göre kapitalizm arzularla nasıl bir ilişki kurar?',
   ['Arzuları yalnızca yasaklamaz; kodlar, düzenler ve tüketime, çalışmaya, üretime yönlendirir', 'Arzuları tamamen serbest bırakır', 'Arzularla hiçbir ilişkisi yoktur',
    'Yalnızca cinsel arzuları bastırır', 'Arzuları aile içine hapseder'],
   'Kendisine karşı gelişen eleştirel akımları bile pazar ürününe çevirebilir.')
mc('Şizoanalizde devlet, ordu, çekirdek aile ve "kadın/erkek" gibi net tanımlanmış kimlikler nasıl yapılardır?',
   ['Molar yapılar (sert, katı, hiyerarşik)', 'Moleküler yapılar', 'Kaçış çizgileri', 'Arzu makineleri', 'Oluşlar'],
   'Moleküler yapılar akışkan ve değişkendir: hobiler, arkadaş grupları, anlık hisler.')
mc('Ailesinin "güvenli meslek" beklentisini bırakıp kendi istediği yaratıcı bir alanda çalışmaya başlayan biri şizoanalitik açıdan neye örnektir?',
   ['Kaçış çizgisi', 'Molar yapı', 'Paranoid özne', 'İkincil sapma', 'Yüceltme'],
   'Mevcut baskıcı sistemden kopup yeni yaşam alanları açan yollar.')
mc('Deleuze ve Guattari\'nin kullandığı "şizoid özne" kavramı için hangisi doğrudur?',
   ['Klinik bir tanı değildir; sınırları aşan, bağlantı kuran, kalıplara sığmayan yaratıcı tarafı ifade eder', 'Klinik şizofreni tanısı konmuş hastaları ifade eder',
    'Düzeni korumaya çalışan tarafı ifade eder', 'Şizofreniyi romantikleştirip bir tedavi önerir', 'Molar yapıların temsilcisidir'],
   'Düzeni koruyan "paranoid özne"dir.')
match('Şizoanaliz kavramlarını tanımlarıyla eşleştir.', [
    ('Molar yapılar', 'Sert, katı, hiyerarşik yapılar (devlet, ordu)'),
    ('Moleküler yapılar', 'Akışkan, küçük, değişken hareketler'),
    ('Paranoid özne', 'Düzeni ve sınırları korumaya çalışan taraf'),
    ('Oluş', 'Sabit kimliğe çakılmak yerine sürekli başkalaşma')],
   'Slayt 58.')
