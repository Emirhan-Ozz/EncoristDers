"""MPAZ114 Sosyal Psikoloji (Öğr. Gör. Halil Pak) · konu özetleri.
Kaynak: MPAZ114 kıtalanabilir formattaki ders notu (61 slayt, 10 bölüm). Notta olmayan bilgi eklenmedi.
"kuram" konusu hocanın 33 çalışma sorusundan (hoca.py) çıkarıldı; bağlayan cümleler genel bilgidir."""

T = []
def topic(id, title, src, *blocks):
    T.append({'id': id, 'title': title, 'src': src, 'blocks': list(blocks)})
P = lambda s: {'t': 'p', 'text': s}
UL = lambda *a: {'t': 'ul', 'items': list(a)}
TB = lambda head, rows: {'t': 'table', 'head': head, 'rows': rows}
TRAP = lambda s: {'t': 'trap', 'text': s}
TIP = lambda s: {'t': 'tip', 'text': s}
H = lambda s: {'t': 'p', 'text': '**' + s + '**'}

# ----------------------------------------------------------------------- I
topic('temel', 'Temel kavramlar', 'Bölüm I · slayt 3–7',
    P('**İnsan biyopsikososyotinsel bir varlıktır**: yalnızca beden, yalnızca zihin, yalnızca toplum ürünü ya da yalnızca anlam arayan bir varlık değildir; **bunların hepsidir**. Boyutlar birbirinden bağımsız değildir, birbirini besler.'),
    TB(['Boyut', 'Özü', 'Depresyon örneği'], [
        ['**Biyo** (biyolojik)', 'Genetik yapı, sinir sistemi ve hormonlar, evrimsel geçmiş: insan **bedensel** bir varlıktır', 'Vitamin eksikliğine bağlı kronik yorgunluk, halsizlik'],
        ['**Psiko** (psikolojik)', 'Düşünür, hisseder, yorumlar, anlamlandırır: insan **öznel deneyim** yaşayan bir varlıktır', '"Yetersizim, başarısızım, kimse beni sevmez" gibi olumsuz temel inançlar'],
        ['**Sosyo** (sosyal)', 'Normlar içinde yaşar, roller üstlenir, kültürle şekillenir, güç ve eşitsizlik yapıları içinde konumlanır: insan **ilişkisel ve yapısal bağlam** içinde var olur', 'Aileden reddedilme, dışlanma, yalnızlık'],
        ['**Tinsel** (varoluşsal / anlam)', 'Anlam arar (hayatın amacı, ben kimim?); dini **olabilir ama zorunlu olarak dini değildir**: değerler, amaç, kimlik, varoluşsal yönelim', '"Hayatın anlamı nedir?" sorularına yanıt bulamamak, içsel boşluk']]),
    TRAP('Depresyon yalnızca "kimyasal dengesizlik", "yanlış düşünme biçimi", "aile sorunu" ya da "inanç krizi" değildir; **dört boyutun iç içe geçtiği bütüncül bir deneyimdir**. Sosyal psikoloji özellikle **psiko-sosyal** etkenler arasındaki **diyalektik** ilişkiye odaklanır.'),
    TB(['', 'Psikoloji', 'Sosyoloji'], [
        ['Tanım', '"Zihin ve davranışın incelenmesidir." (Amerikan Psikoloji Derneği)', '"Sosyal hayatın, sosyal değişimin ve insan davranışının sosyal neden ve sonuçlarının incelenmesidir." (Amerikan Sosyoloji Derneği)'],
        ['Odak', 'Bireyin **iç dünyası**: düşünce, duygu, davranış, deneyim', 'Bireyin **toplumla ilişkisi**: yapılar, kurumlar, normlar, güç ilişkileri'],
        ['Klinik', 'Klinik psikoloji: işlev bozukluklarını anlamak, önlemek, tedavi; psikoterapi ve danışmanlık. Mesele: **bireyin iyi oluşu**', 'Klinik sosyoloji: birey, aile, grup düzeyinde iyileştirici müdahale (aile danışmanlığı, sosyoterapi, arabuluculuk). Mesele: **sosyal ilişkileri iyileştirmek**'],
        ['Uygulamalı', 'Okul, iş yeri, mahkeme salonu, spor alanı, savaş alanı (trafik güvenliği, kullanıcı deneyimi). Mesele: **psikolojik bilgiyi günlük hayatta kullanmak**', 'Kent planlaması, sosyal politika, göç ve uyum. Mesele: **toplumsal sorunlara çözüm**'],
        ['Kamusal', '—', 'Kamusal sosyoloji: bilgiyi geniş kesimlerle paylaşır; insan hakları, sosyal adalet. Mesele: **toplumsal farkındalık ve değişim**']]),
    P('**Sosyal psikoloji** 20. yüzyılın başında psikoloji ve sosyolojinin **birleşme noktasında** doğmuş, insan–toplum ilişkisini inceleyen alandır. **Gordon W. Allport**: "Bireyin düşünce, duygu ve eylemlerinin; başkalarının **gerçek, hayali veya sembolik varlığından** nasıl etkilendiğinin bilimsel incelemesidir."'),
    TB(['Psikolojik sosyal psikoloji', 'Sosyolojik sosyal psikoloji'], [
        ['Bireye ve içsel psikolojik süreçlere vurgu', 'Sosyal faktörlerin (cinsiyet, sınıf, okul, aile, kurumlar, kültür) bireyi nasıl şekillendirdiği'],
        ['Deney, gözlem, ölçek gibi psikolojik yöntemler', 'Birey ile geniş sosyal sistemler, yapılar ve tarihsel süreçler arasındaki ilişki'],
        ['Vaka sorusu: "Bu durum bireyin iç dünyasında ne yaratıyor?"', 'Vaka sorusu: "Bu davranışı toplumsal olarak anlamlandırmamızı sağlayan faktörler nelerdir?"'],
        ['Yöntem: anket, günlük tutma, deney; kaygı, benlik saygısı ölçekleri', 'Yöntem: odak grup, sosyal medya içerik analizi, mülakat, gündelik yaşam gözlemi'],
        ['Uygulama: bireyle psikolojik danışma', 'Uygulama: sosyal farkındalık çalışması (atölye, kampanya)']]),
    P('**Mikrososyoloji** gündelik etkileşimleri ve toplumsal gerçekliğin inşasını inceler; iki temel yönelimi vardır:'),
    TB(['', 'Sembolik etkileşimcilik', 'Sosyal inşacılık'], [
        ['Kimler', 'George Herbert **Mead**, Erving **Goffman**, Herbert **Blumer**', 'Peter **Berger** ve Thomas **Luckmann**'],
        ['Temel soru', 'Benlik ve anlam nasıl oluşuyor?', 'Gerçeklik ve kimlik nasıl inşa ediliyor?'],
        ['Odak', 'Gündelik etkileşim', 'Sosyal ilişkiler + kurumlar + tarih + kültür'],
        ['Ana kavram', 'Benlik (self)', 'Sosyal olarak inşa edilen gerçeklik / kimlik'],
        ['Zaman', '"Şu anda bu etkileşimde ne oluyor?"', '"Bu anlam nasıl ortaya çıktı ve süreklilik kazanıyor?"']]),
    P('**Sosyal gerçekliğin inşası (Berger ve Luckmann), üç aşama**: **1 Dışsallaştırma** ("İnsanlar toplumu yaratır": etkileşimle alışkanlıklar) → **2 Nesnelleştirme** ("Toplum nesnel bir gerçeklik hâline gelir": alışkanlıklar kurallara, kurumlara dönüşür, "doğal" kabul edilir) → **3 İçselleştirme** ("İnsan toplumun bir ürünüdür": yeni doğan sosyalleşmeyle kuralları öğrenir). Örnek: "Erkek adam ağlamaz" mesajı zamanla Mert\'in kendi iç sesi olur.'),
    TB(['Dönem', 'Öne çıkanlar'], [
        ['1 · Felsefi arka plan (1900 öncesi)', 'Ayrı bir bilim değil; Antik Yunan ve Aydınlanma. Soru: "İnsan toplumu mu şekillendirir, toplum mu insanı?"'],
        ['2 · Kurumsallaşma (1900–1930)', '**1897 Norman Triplett** ilk deneysel çalışma; **1908 McDougall** (psikolog) ve **Ross** (sosyolog) ilk kitaplar; **1924 Floyd Allport** "Sosyal Psikoloji": modern devrin başlangıcı. Felsefeden kopuş, deneysel yöntem, birey merkezli'],
        ['3 · Klasik deneyler (1930–1960)', '**Lewin** alan kuramı (davranış = kişi × çevre), **Sherif** norm oluşumu, **Asch** uyma, **Festinger** bilişsel çelişki, **Milgram** itaat. Odak: sosyal baskı, grup, normlar'],
        ['4 · Bilişsel dönüşüm (1970–1990)', 'Zihinsel süreçler: atıf kuramı, karar verme; insan sosyal bilgiyi işleyen bilişsel varlık'],
        ['5 · Günümüz (1990 sonrası)', 'Disiplinlerarası: sosyal sinirbilim (ayna nöronlar), kültürlerarası ve uygulamalı çalışmalar']]),
)

# ----------------------------------------------------------------------- II
topic('dusunce', 'Düşünceler: biliş, algı, atıf, tutum', 'Bölüm II · slayt 9–15',
    P('**Düşünce** zihnimizde bilinçli ya da bilinçsiz şekilde "beliren"dir. **İkili süreç teorisi**: düşünce iki farklı sürecin sonucu olarak ortaya çıkabilir.'),
    TB(['Sistem 1', 'Sistem 2'], [
        ['**Otomatik, örtük, bilinçsiz, sezgisel**; hızlı', '**Kontrollü, açık, bilinçli**; yavaş, analitik'],
        ['Hafızada kolay bulunan, birkaç kez tekrarlanmış bilgileri işler; ilk tepkiler', 'Akıl yürütme, problem çözme, karar verme; ilk tepkileri geçersiz kılar, bilgiyi eleştirel değerlendirir'],
        ['Yemek videosuna düşünmeden beğeni ("estetik = güzel" şeması)', '"Her gün 3 litre kahve ömrü uzatıyor" başlığında "Kaynağı ne? Tık tuzağı mı?"']]),
    {'t': 'low', 'text': 'Kitap önerisi: Daniel Kahneman, *Hızlı ve Yavaş Düşünme*.'},
    UL('**Sosyal düşünceler**: "sosyal olanla" (kişinin kendisiyle, başka insanlarla, aile, din, kültür, okul gibi kurumlarla) etkileşimde deneyimlenen bilişsel süreçler.',
       '**Biliş**: bireyin iç koşulları ve fiziksel/toplumsal çevresine ilişkin bilgi, inanç ya da düşünce; bilinen ya da algılanan her şey.',
       '**Şema**: olaylar arasındaki varsayılan düzenliliklere ilişkin, davranışa yol gösteren ve **yeni bilgilerin özümsenme biçimini etkileyen** soyut, genellenebilir kurallar bütünü.',
       '**Sosyal biliş**: sosyal dünya hakkındaki bilgiyi **seçme, yorumlama, analiz etme, hatırlama ve kullanma** süreçlerinin bütünü.'),
    H('Sosyal algı'),
    UL('Sosyal algı: insanları tanıma ve anlama çabası; davranışların nedenlerini açıklama süreci. **Sınırlı bilgiye** dayanır.',
       '**İzlenim oluşturma**: ilk göze çarpan özelliklere dayanarak yargıya varma.',
       '**Sözel ipuçları** (ne söylüyor, ses tonu), **sözel olmayan ipuçları** (yüz ifadesi, göz teması, beden dili, mesafe). Doğru söylenmediğini düşündüğümüzde **sözel olmayan ipuçlarına** daha çok dikkat ederiz.',
       '**Toplama ve ortalama modeli**: araştırmalar **ortalama modelinin** daha geçerli olduğunu gösterir.',
       '**Temel kişilik özellikleri (Solomon Asch, 1946)**: bütün özellikler eşit ağırlıkta değildir; "**soğuk**" ya da "**cana yakın**" gibi baskın özellikler genel izlenimi belirler.'),
    H('Atıf kuramı'),
    UL('**Atıf**: davranışlarla ilgili yargılara varmamızda etkili faktörleri ve olayları açıklama süreci.',
       '**Fritz Heider (1958)**: ilk inceleyen; insanlar gündelik psikolog gibi davranır → "**naif psikoloji**".',
       'Neden atıf yaparız? **Dünyayı tutarlı ve anlamlı görmek** ve **çevre üzerinde kontrol hissi** kazanmak (geleceği öngörmek).',
       '**İçsel atıf**: kişilik, yetenek, çaba, ruh hali. **Dışsal atıf**: şans, koşullar, diğer insanların etkisi. Önemli olan hangisinin doğru olduğu değil, **kişinin hangisini tercih ettiğidir**.',
       '**Bernard Weiner** üç boyut ekledi: **içsel–dışsal**, **kalıcı–geçici**, **kontrol edilebilir–edilemez**. Yetenek kalıcı, o günkü dikkatsizlik geçici; çaba kontrol edilebilir, doğuştan yetenek edilemez.'),
    TIP('Görüldü atılan mesaj: "Beni bilerek görmezden geliyor, zaten hep böyle" = içsel + kalıcı + kontrol edilebilir → flört edilmez. "Acil bir iş çıktı" = dışsal + geçici + kontrol edilemez → şans verilir.'),
    H('Tutum'),
    UL('**Tutum**: insanları, nesneleri, olayları belirli bir şekilde değerlendirmeye yönelik psikolojik eğilim.',
       '**ABC modeli**: **A**ffective (duygusal: ne hissediyorum), **B**ehavioral (davranışsal: nasıl davranıyorum), **C**ognitive (bilişsel: ne düşünüyorum).',
       'Tutumlar **doğuştan gelmez, sonradan öğrenilir**: doğrudan deneyim, sosyal çevre, medyanın etkileri.',
       '**Kalıpyargılar**: belirli gruplar hakkındaki bilgilerin özeti; az bilgiyle "kestirme" yoldan geliştirilen tutumlar.',
       '**Tutarlılık**: düşünce, duygu ve davranış uyumluysa tutum güçlüdür; zayıf tutumlarda **davranışsal öğe** zayıf kalır ("çevre önemli diyorum ama plastik şişe kullanıyorum").'),
    TB(['Planlı Davranış Teorisi (Icek Ajzen, 1985)', ''], [
        ['Davranışın en güçlü belirleyicisi', '**Niyet**'],
        ['1 · Davranışa yönelik tutum', '"Bu işi yapmak iyi mi, kötü mü?" kendi içsel değerlendirmesi'],
        ['2 · Öznel normlar', '"Çevremdeki önemli insanlar ne düşünür?"'],
        ['3 · Algılanan davranışsal kontrol', '"Bunu yapmaya gücüm yetiyor mu?" kolay ya da zor olduğuna dair inanç']]),
    H('Bilişsel çelişki (uyumsuzluk) teorisi — Leon Festinger, 1957'),
    UL('Bir inanç, bilgi ya da tutum başka biriyle çelişince **rahatsızlık** doğar; kişi bundan kurtulmaya çalışır.',
       '**Karar sonrası çelişki**: konser yerine kampı seçen kişi, **seçtiğini yüceltip reddettiğini kötüler**.',
       '**Dışsal gerekçe varsa** (patronun esprisine "çıkarım var" diye gülmek) çelişki oluşmaz, **tutum değişmez**. **Dışsal gerekçe yoksa** çelişki oluşur ve **tutum değişir** ("aslında o kadar itici değilmiş").',
       'Azaltma yolları: **çelişen bilgilerin sayısını azaltmak, uyuşan bilgilerin sayısını artırmak**.'),
)

# ----------------------------------------------------------------------- III
topic('duygu', 'Duygular', 'Bölüm III · slayt 17–23',
    TB(['Düzey', 'Tanım', 'Gece duyulan "BANG!" sesi'], [
        ['**Duygulanım** (affect)', 'Dış uyarana verilen **anlık, gözlemlenebilir, henüz adlandırılmamış** ilk fizyolojik tepki', 'Kalp hızlanır, nefes kesilir, göz bebekleri büyür'],
        ['**Duygu** (emotion)', 'Duygulanımın zihin ve geçmiş deneyimlerle **yorumlanması**; belirli bir nesnesi/sebebi olan, **nispeten kısa** süren bilinçli duygu', '"Evde biri mi var?" → korku; "Rüzgâr kapıyı çarptı" → rahatlama'],
        ['**Duygudurum** (mood)', 'Belirgin bir tetikleyici olmasa da **uzun süren genel ruh hali**', 'Gün boyu süren huzursuzluk']]),
    TRAP('Aynı duygulanım, farklı yorumlara göre **farklı duygulara** dönüşebilir.'),
    TB(['Bakış', 'Özü'], [
        ['**Klasik** (bireysel, adaptif)', 'Duygular hayatta kalma ve üreme şansını artırır; **evrimsel psikoloji** (korku → kaçış → hayatta kalma)'],
        ['**Modern** (birey + sosyal sistemler)', 'İlişkileri güçlendirir (sevgi, aidiyet), grup uyumu sağlar (ortak duygular), kültürel anlamlar yaratır (öfke, umut, dayanışma)'],
        ['**Gelişimsel**: sosyal referans alma', 'Bebekler belirsiz bir durumda başkalarının duygusal tepkilerini **"bilgi kaynağı"** olarak kullanır. **Görsel uçurum deneyi: Sorce, Emde, Campos ve Klinnert (1985)**: anne kaygılıysa bebek durur, gülümserse ilerler']]),
    P('**Duygular sosyolojisi**: duygu yalnızca "içeride yaşanan" bir şey değildir; toplumsal ilişkileri, kurumları ve yapıları **kurma, sürdürme ve değiştirme** süreçlerinin parçasıdır. Düzeyler: **mikro** (birey ve yakın ilişkiler), **mezzo** (topluluklar ve kurumlar), **makro** (toplum ve yapılar). Göç (Aylin) ve savaş (Emre) örnekleri.'),
    TB(['Dönem', 'Duygular sosyolojisinin gelişimi'], [
        ['1970\'ler–1990\'lar', 'Alanı kurma ve sınır mücadelesi; "duygular yalnızca psikolojinin konusu değildir"'],
        ['1990\'lar–2000\'ler', 'Büyüme; klasik sosyologlar (**Durkheim, Weber, Marx, Simmel, Elias**) duygular açısından yeniden okundu'],
        ['Günümüz', 'Disiplinlerarasılık; beden, affect, bilinçdışı; alan "**flux**" (akış hâlinde)']]),
    P('Coğrafi eğilimler: **ABD** sosyal psikolojik yönelimli (etkileşim, kimlik, statü, güç); **İngiltere ve Avustralya** beşeri bilimler ve kültürel yönelimli (kültürel çalışmalar, affect, söylem, bedenleşmiş deneyim). Bu yalnızca baskın eğilimdir.'),
    H('Duyguların kültürel politikası — Sara Ahmed'),
    UL('Duygular yalnızca psikolojik/fizyolojik değil; **politik ve kültürel olarak şekillenen, bedenden bedene dolaşan, performatif ve ilişkisel** güçlerdir.',
       '**Duygular arasında hiyerarşi**: bazıları olumlu (mutluluk, sevgi), bazıları olumsuz (öfke, nefret, kıskançlık) kabul edilir; hiyerarşi toplumsal değerlerle üretilir.',
       '**Duyguların dolaşımı**: duygular tek kişide kalmaz; nefret yalnızca his değil, bir **yargının** da ifadesidir.',
       '**Yüzey kaplama** (surface coverage): duyguların **kolektif** düzeyde ortaklaşması (ulusal yas anları).',
       '**Politik işlev**: duygular "öteki"ne dair kolektif yargı taşır; medya dili duygu atmosferi yaratır.'),
    TB(['Duyguların sosyal işlevi', 'Amaç', 'İlgili duygular'], [
        ['**Geçinmek**', 'Yakınlık, sıcaklık, iş birliği', 'Sevgi, mutluluk, üzüntü (destek çağrısı), mahcubiyet'],
        ['**Öne geçmek**', 'Sosyal konumu korumak, mesafe koymak, rekabet', 'Öfke, nefret, küçümseme, sosyo-ahlaki tiksinti, gurur']]),
    P('Duygular **işlevsizleşebilir**: (1) sosyal bağlamın yanlış değerlendirilmesi (iş toplantısında ağlamak "profesyonel olmayan" etiketi getirir), (2) sosyal etkinin hesaba katılmaması (arkadaşın hobisini küçümsemek dostluğu yıpratır).'),
    P('**Sosyal duygular**: utanç, suçluluk, mahcubiyet, haset, kıskançlık gibi, **gerçek ya da hayali başkalarının varlığı olmadan** yaşanamayan duygular. Öfke, korku, üzüntü insan dışı hedeflere de yönelebilir. Sempati, merhamet, haset ve kıskançlık **sosyal karşılaştırma** içerir.'),
    TB(['', 'Utanç', 'Suçluluk', 'Mahcubiyet'], [
        ['Odak', '**Benlik**: "Ben yetersiz/kötü biriyim."', '**Davranış**: "Yanlış bir şey yaptım."', '**Sosyal kimlik**: "Başkalarına karşı rezil göründüm."'],
        ['Zihinsel süreç', '"Keşke var olmasaydım."', '"Keşke bunu yapmasaydım."', '"Keşke kimse görmeseydi."'],
        ['Eylem eğilimi', 'Saklanmak, kaçmak', 'Özür dilemek, telafi etmek', 'Yüz kızarması, gülümseme, şakaya vurmak'],
        ['Sosyal işlev', 'Genellikle **işlevsiz** (saldırganlık, içe kapanma)', '**Uyumlu**: ilişkileri onarır', '**Sosyal onarım**: "Kuralları biliyorum, sadece hata yaptım"']]),
)

# ----------------------------------------------------------------------- IV
topic('davranis', 'Davranışlar', 'Bölüm IV · slayt 25–28',
    TB(['Sosyal davranış', 'Asosyal davranış', 'Antisosyal davranış'], [
        ['Grup veya toplum içindeki eylem, tutum ve etkileşimler; iletişim, iş birliği, aidiyet', 'Sosyal etkileşimden kaçınma, yalnızlığı tercih; **zararsız içe dönüklük**, genellikle başkalarına zarar vermez', 'Kurallara, yasalara, başkalarının haklarına **kasten** karşı gelmek, zarar vermek, **empati yoksunluğu**; ciddi davranış sorunu']]),
    TIP('"Asosyal kişi kendi dünyasında kalırken, antisosyal kişi başkalarının dünyasına zarar verir." Utangaç bir arkadaşa "antisosyal" demek yanlıştır.'),
    P('**Sosyal etki**: bireyin davranış ya da inançlarını bir kişi veya grubun **gerçek ya da hayali, niyetli ya da niyetsiz** baskısıyla değiştirmesi; farkında olmadan da işleyebilir.'),
    TB(['Deney', 'Odak', 'Mekanizma', 'Sonuç'], [
        ['**Muzaffer Sherif** (karanlık odada ışık)', 'Belirsizlikte **norm oluşumu**', '**Bilgi sağlama** ihtiyacı', 'Belirsiz durumda grubun ortak görüşüne uyum; sahte katılımcı grubu kendi uç değerine çekti'],
        ['**Solomon Asch** (çizgiler)', '**Grup baskısı**', '**Kabul görme** arzusu', 'Doğruyu bilse bile dışlanmamak için yanlışa uyar'],
        ['**Stanley Milgram** (elektrik şoku)', '**Otoriteye** boyun eğme', '**Sorumluluğun devri**', 'Otorite emredince etik değerler bir kenara bırakılabilir'],
        ['**Philip Zimbardo** (Stanford hapishanesi)', '**Sosyal roller**', '**Kimliksizleşme** (deindividualization)', 'Roller ve ortam normal insanları zalim ya da kurban yapabilir']]),
    UL('Dördü de davranışın kişisel özelliklerden çok **sosyal çevrenin ürünü** olduğunu gösterir.',
       'Sherif ve Asch **yatay** baskı (akranlar), Milgram **dikey** baskı (otorite), Zimbardo baskının kaynağı **sistem ve rol**.',
       'Sherif\'te durum **belirsiz** (bilgi için gruba sığınılır), Asch\'ta **net** (yine de dışlanmamak için uyulur).',
       'Milgram ve Zimbardo deneylerinin yaşattığı stres **modern araştırma etik kurallarının** oluşmasına yol açtı.'),
    P('**Saldırganlık**: bir canlıya ya da nesneye **bilerek ve isteyerek** zarar vermeyi hedefleyen fiziksel **veya sözel** davranış. Anahtar kelime **niyet**; kazara verilen zarar saldırganlık değildir.'),
    TB(['Kuram', 'Açıklama', 'Örnek'], [
        ['**Psikanalitik**', 'Freud: iki içgüdü **Eros** (yaşam) ve **Thanatos** (ölüm/yıkıcılık); saldırganlık ölüm içgüdüsünün dışa vurumu; enerji birikir ve boşaltılmalıdır (**katarsis**)', 'Gün boyu öfkesini bastıran kişinin akşam ailesine aşırı tepkisi'],
        ['**Davranışsal**', 'Öğrenilmiş davranış; **pekiştireçlerle** (ödül/ceza) şekillenir', 'Toksik içerik üreticisinin beğeni ve takipçi kazanması'],
        ['**Bilişsel**', 'Sosyal ipucunun "**tehdit**" ya da "**hakaret**" olarak **yorumlanması**', 'Çarpmayı kasıtlı saldırı sanmak'],
        ['**Sosyal öğrenme**', '**Gözlem ve taklit**; otorite ve medya karakterleri model', 'Bandura\'nın **Bobo Doll** (şişme bebek) deneyi']]),
    P('**Olumlu sosyal (prososyal) davranış**: kişinin kendisinden çok **başkalarına fayda** sağlamayı amaçlayan bağış, iş birliği, yardım, gönüllülük gibi kasıtlı eylemler.'),
    TB(['Yaklaşım', 'Özü', 'Örnek'], [
        ['**Sosyal değişim kuramı**', '**Kar–zarar hesabı**: maliyet (zaman, çaba) ile ödül (beğeni, saygınlık, huzur) kıyaslanır', 'Evsize yemek alıp videoya çeken TikToker'],
        ['**Özgecilik** (diğerkâmlık, altruizm)', 'Hiçbir çıkar hesabı yapmadan, bazen kendi zararına; sosyal değişim kuramının **tam zıttı**', 'Anonim hesaptan gizli bağış'],
        ['**Evrimsel yaklaşım**', 'Genleri aktarma içgüdüsüyle **genetik olarak yakınlara** yardım', 'Yangında önce kendi çocuğuna koşmak'],
        ['**Karşılıklılık normu**', '"Bana iyilik yapana ben de yapmalıyım"; toplumsal borçluluk', 'Gönderini beğenen arkadaşın gönderisine destek'],
        ['**Seyirci etkisi**', 'Ortamdaki insan sayısı arttıkça "**başkası yardım eder**" düşüncesiyle kimsenin harekete geçmemesi; sorumluluk dağılır', 'Binlerce kişilik Discord\'da yardım çağrısının cevapsız kalması']]),
)

# ----------------------------------------------------------------------- V
topic('benlik', 'Benlik', 'Bölüm V · slayt 30–34',
    UL('Kökleri **Eflatun**\'a ve Doğu felsefesine uzanır. **William James (1890)**, *Psikolojinin Prensipleri* kitabındaki "Benliğin Bilinci" bölümüyle **ilk kapsamlı incelemeyi** yaptı. **Charles Cooley** sosyologların, **George Herbert Mead** psikolojinin dikkatini benliğe çekti (slayttaki ifade).',
       '**Benlik**: kişinin kendisi hakkındaki düşünceleri, inançları ve algılarının bütünü; geçmiş deneyimler, başkalarının geribildirimleri ve sosyal çevreyle şekillenir.',
       '**Benlik şeması**: kişinin kendisi hakkındaki biliş, düşünce ve inançlarının bütünü; sosyal kimlik ve kişisel özellik algılarından oluşan genellemeler.',
       '**Benlik kavramı**: kişinin kim ve ne olduğuna dair düşüncelerini ve bireysel özelliklerini içeren, kendi hakkındaki inançları ("Ben kimim? Nasıl biri olmak istiyorum?").'),
    TB(['', 'Benlik', 'Kimlik', 'Kişilik'], [
        ['Ne ifade eder?', 'Kendisi hakkındaki düşünce, inanç ve algılar', 'Ait hissettiği **grup, rol** ve toplumsal kategoriler', 'Kişiyi başkalarından ayıran **görece kalıcı** davranış, duygu, düşünce eğilimleri'],
        ['Cevapladığı soru', '"**Ben kimim?**"', '"**Hangi gruplara aidim?**"', '"**Nasıl bir insanım?**"'],
        ['Örnek', 'Kendini değerli ve yeterli görmek', 'Öğrenci, kadın, Türk, gönüllü', 'Dışa dönük, sorumlu, uyumlu']]),
    TB(['Benlik bilgisinin kaynağı', 'Özü'], [
        ['**Öz-gözlem**', 'Kendi davranışlarından çıkarım yapmak ("Heyecanlansam da üstesinden geliyorum")'],
        ['**Ayna benlik** (Charles **Cooley**, 1902)', 'Başkalarının bizi nasıl gördüğüne dair tahminlerimiz ve bu hayali değerlendirmelere verdiğimiz duygusal tepkiler; çocuklukta bakım verenler'],
        ['**Sosyal karşılaştırma** (Leon **Festinger**, 1954)', 'Nesnel ölçüt yokken başkalarıyla kıyaslama. **Yukarı doğru** (daha iyi gördüğümüzle → yetersizlik) ve **aşağı doğru** (daha "aşağıda" gördüğümüzle → daha iyi hissetmek)']]),
    TB(['Benlik motivasyonu', 'Tanım', 'Örnek'], [
        ['**Benliği değerlendirme**', 'Kendisi hakkında **doğru ve objektif** bilgiye ulaşma isteği', 'Hatalarını da içeren tarafsız performans raporunu incelemek'],
        ['**Benliği yüceltme**', 'Kendini **olumlu görme**, olumsuz bilgiden kaçınma', 'Düşükse "hoca zordu", yüksekse "ben zekiyim"'],
        ['**Benliği sunma**', 'Başkalarının izlenimlerini şekillendirme stratejileri', 'İş anlaşmasında başarılı imaj'],
        ['**Benliği doğrulama**', 'Kendi benlik kavramıyla **tutarlı** bilgiyi arama', 'İçe kapanık biri "popülersin" övgüsünü reddeder']]),
    H('Benlik ve gruplar arası ilişkiler'),
    UL('**Sosyal kimlik kuramı** (Henri **Tajfel** ve John **Turner**, 1979): benlik, üye olunan gruplardan büyük ölçüde etkilenir; "biz/onlar" ayrımı.',
       '**Dış grup homojenliği**: "Onların hepsi aynı." **İç grubu kayırma**: kendi grubumuza daha olumlu davranmak.',
       'Aidiyetin motivasyonları: **benlik saygısı** (grubun başarısı kendi başarımız gibi) ve **güvenlik / belirsizliği azaltma**.',
       '**Bireyselliğin yitirilmesi (kimliksizleşme)**: kalabalıkta anonimleşen kişi normalde yapmayacağı davranışlar sergileyebilir.',
       'Cinsiyet farkı: kadınlar **ilişkisel bağlılık** (yakın ilişkiler), erkekler **kolektif bağlılık** (büyük gruplar).'),
    H('Goffman: benlik ve gündelik etkileşim'),
    P('Benlik sabit bir "öz" değil; etkileşimde **sürekli sunulan, müzakere edilen ve yeniden düzenlenen** bir süreçtir.'),
    TB(['Kavram', 'Anlamı'], [
        ['**Sahne önü**', 'Başkalarının karşısında belirli bir rolü sürdürdüğümüz resmî ve kontrollü alan'],
        ['**Sahne arkası**', 'Rolün gevşetilebildiği, performansın daha az görünür olduğu alan'],
        ['**İzlenim yönetimi**', 'Hangi yönlerimizi göstereceğimizi, hangilerini geri planda tutacağımızı düzenlemek'],
        ['**Yüz / yüz çalışması**', 'Yüz başkalarına sunduğumuz sosyal imaj; tehdit edildiğinde onu korumak için yapılan çalışma'],
        ['**Durum tanımı**', 'Etkileşim öncesi "Şu anda burada ne oluyor?" ortak çerçevesi'],
        ['**İşler uzlaşma**', 'Aynı düşünmesek de etkileşimi sürdürmek için yüzeysel mutabakat'],
        ['**Ahlaki talep**', 'Kendimizi sunduğumuz biçime uygun davranılmasını beklemek']]),
    TRAP('Goffman\'da **gerçek–sahte benlik ayrımı yoktur**: sahne önü "sahte", sahne arkası "gerçek" değildir. Doğru soru "Gerçek ben kimim?" değil, "**Kimin karşısında, hangi durumda, nasıl bir benlik ortaya koyuyorum?**"'),
)

# ----------------------------------------------------------------------- VI
topic('iliski', 'Romantik ilişkiler', 'Bölüm VI · slayt 36–39',
    TB(['', 'Aşk (duygu ve senaryo)', 'Romantik ilişki (karar ve kurum)'], [
        ['Psikolojik', 'Bir **duygudur**; kontrol dışında gelişebilir, bir anda parlayabilir; **tek başına, karşılıksız** da yaşanabilir; zamanla duygusal tutum ve zihinsel şemaya dönüşür', 'Bir **karardır**: aşk kendiliğinden olur, ilişki **inşa edilir**; iki kişi ve birlikte sürdürme iradesi gerekir; emek, anlayış, iletişim'],
        ['Sosyolojik', 'Modern toplumun sunduğu "**duygusal senaryo**"; filmler, diziler beklenti yaratır; çekicilik kültürel kodlarla belirlenir', 'Aşkın "**kurumsallaşmış**" hâli; sorumluluklar, statü, ekonomik iş birliği; aile, çevre ve toplumca anlamlandırılan kurum']]),
    TIP('Sonuç: Aşk ilişkiyi **başlatabilir**; ilişkiyi **sürdüren**, duygunun ötesinde bireysel çaba ve toplumsal koşullardır.'),
    P('**Bağlanma** (Mary **Ainsworth** ve arkadaşları): bebekler ile bakım veren insanlar arasındaki yakın ilişki; yakın ilişkilerin ilk belirtileri bebeklikte. **Dörtlü bağlanma modeli** (Kim **Bartholomew** ve Leonard M. **Horowitz**, 1991): **benlik modeli** (kendine dair algı) ile **başkaları modeli** (başkalarına dair algı) arasındaki dengeden doğar.'),
    TB(['Stil', 'Formül', 'Özellikler'], [
        ['**Güvenli**', '"Ben iyiyim, sen iyisin."', 'Kendini sevilmeye değer, başkalarını güvenilir görür; yakınlıkta özerk; krizde destek almaktan çekinmez'],
        ['**Saplantılı / kaygılı**', '"Ben kötüyüm, sen iyisin."', 'Özgüven düşük, başkalarını yüceltir; terk edilme korkusu, kıskançlık, onay bağımlılığı'],
        ['**Kayıtsız / kaçınmacı**', '"Ben iyiyim, sen kötüsün."', 'Bağımsızlığa aşırı vurgu, yakınlık ihtiyacını reddeder; zor zamanda mesafe seçer'],
        ['**Korkulu**', '"Ben kötüyüm, sen kötüsün."', 'Güvenli stilin **tam zıttı**; yakınlık ister ama reddedilme korkusu ilişkiyi başlatmaz ya da sabote eder']]),
    TRAP('Bağlanma stilleri değişmez bir kader değildir: "**kazanılmış güvenli bağlanma**" mümkündür.'),
    P('**Sternberg\'in aşk kuramı** (Robert J. Sternberg, 1986): **İçtenlik / yakınlık** (duygusal sıcaklık, "seni gerçekten tanıyorum"; yavaş inşa edilir), **Tutku** (çekim, arzu; **en hızlı yükselen ve azalan** bileşen), **Karar / bağlılık** ("Bu kişiyle olmayı seçiyorum"; ilişkinin **çapası**).'),
    TB(['Aşk türü', 'Bileşenler'], [
        ['Aşksızlık', 'Hiçbiri'], ['Hoşlanma', 'Sadece içtenlik'], ['Delicesine aşk (yıldırım aşkı)', 'Sadece tutku'], ['Boş aşk', 'Sadece bağlılık'],
        ['Romantik aşk', 'İçtenlik + tutku'], ['Dostça aşk', 'İçtenlik + bağlılık'], ['Aptalca aşk', 'Tutku + bağlılık'], ['**Mükemmel aşk**', '**İçtenlik + tutku + bağlılık**']]),
    P('**Masumiyet Müzesi** (Orhan Pamuk; Prof. Dr. Hakan Türkçapar\'ın incelemesi): Kemal–Füsun ilişkisinde tutku ve yakınlık var, bağlılık yok → **romantik aşk**. Sibel–Kemal ilişkisinde bağlılık (nişan, aile onayı) ve biraz yakınlık var, tutku yok → **arkadaşça (dostça) aşk**. Tutku uzak oldukça büyür; "bağlılık beklemek yerine seçmektir".'),
)

# ----------------------------------------------------------------------- VII
topic('cinsiyet', 'Cinsiyet', 'Bölüm VII · slayt 41–45',
    TB(['Cins (sex)', 'Cinsiyet (gender)'], [
        ['**Biyolojik**: kromozomlar (XX, XY), hormonal yapı, üreme organları, bedensel özellikler; genellikle doğumda atanır', '**Toplumsal, psikolojik ve kültürel**: kendini nasıl tanımladığı, nasıl ifade ettiği, yasal cinsiyeti ve rollerle ilişkisi']]),
    TB(['Cinsiyetin boyutu', 'Tanım'], [
        ['**Cinsiyet kimliği**', 'Kişinin kendini nasıl tanımladığı; **kişinin kendi tanımı esastır**'],
        ['**Cinsiyet ifadesi**', 'Görünüm, kıyafet, saç, beden diliyle nasıl ifade ettiği; **görünüşten kimlik çıkarılamaz**'],
        ['**Yasal cinsiyet**', 'Resmî belgelerde kayıtlı olan; doğumda atanandan farklı olabilir, hukuki süreçle değiştirilebilir'],
        ['**Toplumsal cinsiyet rolleri**', 'Toplumun kadınlık ve erkeklikle ilişkilendirdiği davranış, tutum ve beklentiler; kültürel ve tarihsel olarak değişir']]),
    P('Araştırmalarda cinsiyetin **hangi boyutunun** kastedildiği açıkça belirtilmelidir (Lindqvist ve ark., 2021).'),
    H('Judith Butler, "Cinsiyet Belası" (Gender Trouble)'),
    UL('Cinsiyet sahip olduğumuz bir öz değil; toplumsal normlar içinde **tekrar tekrar yaptığımız** bir şeydir. "Cinsiyet, yaptıklarımızın tekrarları sayesinde var olur."',
       'Yerleşik varsayım zinciri: biyolojik cinsiyet → cinsiyet kimliği → toplumsal davranış → heteroseksüel yönelim; "doğal ve zorunlu" sanılır.',
       '**Cinsiyet belası**: bu ikili düzeni rahatsız eden, sorgulayan, bozan deneyimleri görünür kılmak.',
       '**Performatiflik**: normlar → davranışların tekrarı → çevrenin tepkileri (onay, ödül, yaptırım) → "doğal cinsiyet" algısının güçlenmesi.',
       '**Performatif ≠ rol yapmak**: bilinçli bir maske değil; öğrenilen, tekrar edilen, toplumsal olarak desteklenen bir süreç.'),
    H('Sandra Bem, cinsiyet şeması kuramı (1981)'),
    UL('Toplumsal cinsiyet, dünyayı ve kendimizi anlamak için kullandığımız **bilişsel bir şemadır**.',
       'Döngü: toplumsal mesajlar → şema oluşur → **bilgi işlemeyi yönlendirir** (şemayla uyumlu bilgiyi daha kolay fark eder, daha iyi hatırlarız) → benlik algısı şemaya uyar → davranış ve toplumsal pekiştirme.',
       '**Androjenlik**: hem erkeksi hem kadınsı özelliklere sahip olmak yararlı olabilir. Asıl hedef, gereksiz alanlarda kadın/erkek ayrımı yapmayan "**şemasız toplum**" (aschematic society).'),
    H('Cinsiyet rolü gerilimi kuramı'),
    UL('Toplumun erkeklere yüklediği roller ile kişinin kendi düşünce, duygu ve yaşam koşulları arasındaki zorlanmalar. **Pleck (1981)**: "Erkeklik, doğuştan gelen bir öz değil, toplumsal olarak öğrenilen ve sürdürülen bir roldür."',
       '**Gerilim (strain)**: beklenen rol ile gerçek deneyim arasında uyum sağlamakta zorlanmanın baskı, stres ve çatışma hâli.',
       '**Geleneksel erkeklik ideolojisi**: güç, bağımsızlık, rasyonellik, rekabet, duyguları gizleme, kontrol, hakimiyet.',
       'Üç biçim: **uyuşmazlık gerilimi** (olması gereken erkeklik ile kendini görme biçimi arasındaki fark), **işlev bozukluğu gerilimi** (normlara uyulduğunda bile olumsuz sonuçlar: "Herkesin üstesinden tek başıma gelmeliyim"), **travma gerilimi** (rol baskısının travmatik deneyimlerle birleşmesi: gaziler, profesyonel sporcular, çocuklukta istismar yaşamış erkekler).'),
    TB(['Feminizm', ''], [
        ['Tanım', 'Kadın ve erkeğin her alanda **eşit haklara** sahip olması gerektiğini savunan düşünce ve mücadele'],
        ['Ataerki (patriyarka)', 'Gücün ve kararların çoğunlukla erkeklerin elinde olduğu sistem'],
        ['Temel amaç', 'Eşitlik, özgürlük, ayrımcılığa son'],
        ['1. dalga · 19. yy sonu', '**Siyasal haklar**: oy, seçme-seçilme, mülk edinme ("Biz de oy kullanmak istiyoruz!")'],
        ['2. dalga · 1960\'lar', '**Sosyal ve kültürel haklar**: ev işi, maaş; "**Kişisel olan politiktir**"'],
        ['3. dalga · 1990\'lar', '**Çeşitlilik**: yalnızca zengin/Batılı değil her kadın ("Her kadının hikâyesi farklıdır!")'],
        ['Günümüz', 'Trans+, non-binary kimlikler ve tüm yönelimler; ataerki "yeterince erkeksi" bulunmayan erkeklere de baskı uygular']]),
)

# ----------------------------------------------------------------------- VIII
topic('tuketim', 'Tüketim', 'Bölüm VIII · slayt 47–49',
    P('Tüketim yalnızca ürün satın almak değil; **anlam, kimlik ve yaşam biçimi üretmektir**.'),
    TB(['Kavram', 'Anlamı'], [
        ['**Tüketim kültürü**', 'Yaşam biçimleri, anlamlar ve kimliklerin, bunları mümkün kılan maddi ve sembolik kaynaklarla **piyasa aracılığıyla** bağlandığı toplumsal düzen'],
        ['**Sembolik tüketim**', 'Ürünlerin kullanım değeri için değil, taşıdıkları **sosyal ve kültürel anlamlar** için tüketilmesi (otomobil = başarı, statü, özgürlük)'],
        ['**Tüketim ve kimlik**', 'Tüketici kimlik projesi: tüketimle tutarlı ya da arzulanan kimliği oluşturmak ("Ben minimalist biriyim")'],
        ['**Tüketici pasif değildir**', 'Anlamları yorumlar, değiştirir, yeniden üretir ya da reddeder'],
        ['**Tüketim döngüsü**', 'Edinme → kullanma → kimliğin parçası olma → elden çıkarma'],
        ['**Modern tüketim**', 'Akıl, bilim, ilerleme; **işlevsellik**, kalite, gerçek ihtiyaç (buzdolabı)'],
        ['**Postmodern tüketim**', 'Farklılık, çoğulluk, imgeler; **semboller ve yaşam tarzı** (aynı kahve "estetik ve paylaşılabilir")'],
        ['**Gösteri toplumu**', 'Toplumsal yaşam görüntüler ve temsiller aracılığıyla deneyimlenir; **nasıl göründüğü** önemlidir'],
        ['**Hipergerçeklik**', 'Medya ve reklamdaki **temsilin** gerçeğin kendisinden daha gerçekmiş gibi algılanması']]),
    TB(['', 'Thorstein Veblen (1857–1929)', 'Pierre Bourdieu (1930–2002)'], [
        ['Yaklaşım', 'Tüketim, **statü ve ekonomik gücü göstermenin** yolu', 'Tüketim; ekonomik güç yanında **kültürel sermaye, zevk, habitus** ve **ayrım** ile açıklanır'],
        ['Kavramlar', '**Gösterişçi tüketim**, **aylak sınıf** (çalışmak zorunda olmayan, miras ya da başkasının emeğiyle zenginleşen), **toplumsal taklit**, **savurganlık**', '**Ekonomik sermaye** (para, mülk), **kültürel sermaye** (eğitim, sanat birikimi), **sosyal sermaye** (ağlar), **habitus** (yetişilen koşulların oluşturduğu yerleşik eğilimler), **ayrım**'],
        ['Yayılma', 'Üstten alta (**trickle-down**)', 'Tüketim biçimleri aşağıdan yukarıya da dolaşabilir'],
        ['Örnek', 'Pırlanta yüzük, lüks yat, gösterişli davetler', 'Müzeye gitmek (rafine zevk), minimalist yaşam (ayrım stratejisi), gastronomi']]),
    P('**Trigg (2001)**: Veblen\'in yaklaşımı önemlidir ama **tek başına yeterli değildir**; Bourdieu\'nun kavramlarıyla birleştirilmelidir. "İnsanlar yalnızca ne tükettikleriyle değil, tüketime yükledikleri anlamlarla toplumsal dünyada bir yer edinirler."'),
    H('İçimizdeki kafes — Helga Dittmar (2007)'),
    P('"Maddi iyi yaşam" ve "mükemmel beden" idealleri: **toplumsal idealler** (reklam, medya) → **içselleştirme** → **sosyal karşılaştırma** → **benlik uyumsuzluğu** (gerçek benlik ile ideal benlik arasındaki fark) → **olumsuz duygular** (yetersizlik, kaygı) → **tüketimle kimlik arayışı** ("Bunu alırsam daha iyi hissedeceğim").'),
    TRAP('"Kafesin parmaklıkları **görünmezdir**, çünkü bu idealler **kendi içimizden geliyormuş gibi** hissedilir." Olası sonuçlar: düşük özsaygı, beden memnuniyetsizliği, kaygı/depresyon riski, ilişkilerde yüzeysellik, materyalist değerler, **kompulsif satın alma**.'),
)

# ----------------------------------------------------------------------- IX
topic('ruh', 'Ruh sağlığı', 'Bölüm IX · slayt 51–54',
    TB(['', 'Psikoloji perspektifi', 'Sosyoloji perspektifi'], [
        ['Odak', 'Bireyin iç dünyası: duygu, düşünce, benlik saygısı, stresle başa çıkma', 'Sosyal yapı: sınıf, ekonomik-politik yapılar, destek ağları, eşitsizlik, yoksulluk'],
        ['Güçlü yön', 'Bireysel farklılıkları ve psikolojik faktörleri açıklar', 'Ruh sağlığının **toplumsal dağılımını** ve eşitsizlikleri açıklar'],
        ['Sınırlılık', 'Sosyal koşulları arka planda bırakır; sorunu **bireysel** görme eğilimi', 'Psikolojik süreçleri ihmal eder; **makro yapılara indirgeme** riski']]),
    P('**Sosyal psikoloji modeli** (Sánchez Moreno ve Barrón López de Roda, 2003): **toplumsal konum** (sınıf, statü, grup üyeliği) → **entegrasyon** (aidiyet) ve **stres** (ayrımcılık, talepler) → **algılanan sosyal destek** ve **özsaygı** → **ruh sağlığı**. "Toplumdaki yerimiz, zihnimizdeki dünyayı şekillendirir."'),
    H('Bir ideoloji olarak şizofreni — Thomas Scheff (1970)'),
    UL('"Normal olan, ancak **ihlal edildiğinde fark edilen** ve çoğu zaman sorgulanmayan kurallarla belirlenir."',
       '**Artık kural ihlalleri**: hırsızlık, saldırı gibi adı konmuş ihlallerin dışında kalan, açık kategorisi olmayan ihlaller; genellikle **ruhsal hastalık** etiketi altında toplanır.',
       'Şizofreni etiketi geniş ve belirsiz bir kategoridir (uygunsuz duygusal ifade, sosyal geri çekilme, garip davranış…); toplumsal beklentilere göre değerlendirilir.',
       '**Tarihsel değişkenlik**: Orta Çağ\'da **cadılık**, erken modern dönemde **şeytani ele geçirilme**, 19. yüzyılda **ahlaki zayıflık**, günümüzde **ruhsal hastalık**.',
       'Etiketler **toplumsal düzeni korur** ve "normal"in sınırlarını çizer; etiketleme çoğu zaman iç deneyimden çok **dışarıdan gözlemlenen davranışa** dayanır.'),
    H('Damgalama (etiketleme) kuramı — Thomas J. Scheff (1974)'),
    UL('"Etiketler insanları tanımlamaz, insanları **sınırlar**."',
       '**Bir süreç olarak sapma**: sapma yalnızca davranışta değil, toplumun verdiği **tepkilerde** şekillenir.',
       '**Tanı ve kimlik inşası**: etiketlenen kişinin kimliğini etiket etrafında yeniden kurması → **ikincil sapma**.',
       '**Sosyal kontrol mekanizması**: etiketleme, düzene uymayanları kontrol altında tutma ve "normal" sınırlarına çekme yöntemidir.',
       'Örnek: kumar oynamaya başlayan Ali → tanı → "sen zaten kumar bağımlısısın" → aile parayı kontrol eder → Ali kendini bağımlı olarak görür (destekleyici çevreyle aşılabilir).'),
    P('**Sosyal psikiyatri** (Bonsack ve ark., 2025): ruh sağlığını bireyin sosyal, kültürel ve çevresel bağlamında ele alan, **daha adil ve kapsayıcı** hizmetler hedefleyen disiplinlerarası alan. Yoksulluk, iş kaybı, barınma sorunu, izolasyon, göç, ayrımcılık ve damgalanma kırılganlığı artırır. İyileşme yalnızca belirtilerin azalması değil, **anlamlı ve doyumlu** bir yaşamdır.'),
    TB(['CHIME', 'İyileşmenin temel bileşenleri'], [
        ['**C**onnections · Bağlantılar', 'Aile, arkadaş, topluluk ile anlamlı ilişkiler'],
        ['**H**ope · Umut', 'Daha iyi bir gelecek için umut'],
        ['**I**dentity · Kimlik', 'Kendini yalnızca hastalıkla değil, daha geniş bir kimlikle tanımlamak'],
        ['**M**eaning · Anlam', 'Yaşama amaç ve değer bulmak'],
        ['**E**mpowerment · Güçlenme', 'Kendi yaşamı üzerinde söz sahibi olmak']]),
)

# ----------------------------------------------------------------------- X
topic('sizo', 'Psikanaliz ve şizoanaliz', 'Bölüm X · slayt 56–60',
    H('Freud, Uygarlık ve Hoşnutsuzlukları'),
    UL('**İd** (dürtüler, haz arayışı) · **Ego** (aracılık, gerçeklikle uyum, id ile toplumsal talepleri dengeler) · **Süperego** (toplumsal değerler, yasaklar, ahlaki kurallar, içsel denetim).',
       'Birlikte yaşayabilmek için **cinsel ve saldırgan dürtülerin sınırlanması** gerekir; bedeli **bireysel özgürlük ve hazların kısıtlanmasıdır**.',
       '**Eros** (yaşam, sevgi, bağlama) ile **Thanatos** (ölüm, yok etme, saldırganlık) mücadelesi; uygarlığın devamı için **Eros\'un güçlenmesi** önemlidir.',
       'Kültürün araçları: sanat, din, bilim. **Yüceltme (süblimasyon)**: dürtüsel enerjinin toplumsal olarak kabul edilebilir uğraşlara yönlendirilmesi; dürtü ortadan kalkmaz.',
       'Uygarlık bireyi **korur** (güvenlik, düzen) ama **sınırlar** (suçluluk, huzursuzluk, nevrotik belirtiler).'),
    H('Psikanaliz'),
    UL('Davranış ve duyguların arkasında çoğu zaman farkında olmadığımız (**bilinçdışı**) süreçler olduğunu savunan kuram ve yöntem; özellikle **çocukluk** yaşantıları.',
       'Zihnin katmanları: **bilinç** (şu anda farkında olduklarımız), **ön bilinç** (istediğimizde hatırlayabildiklerimiz), **bilinçdışı** (farkında olmadığımız ama davranışı etkileyen arzu ve çatışmalar).',
       'İd **haz ilkesiyle**, ego **gerçeklik ilkesiyle**, süperego **ahlak ve ideal ilkeleriyle** çalışır.',
       '**Ödipus kompleksi**: karşı cinsten ebeveyne sevgi, aynı cinsten ebeveyne rekabet; toplumsal yaşam ve **yasaya girişin** temeli.',
       'Bilinçdışı dolaylı yollarla görünür: **rüyalar**, **dil sürçmeleri**, **belirtiler** (kaygı, fobi).',
       'Temel kavramlar: **aktarım** (geçmiş ilişki ve duyguların şimdiki ilişkilere taşınması), **serbest çağrışım** (aklına geleni sansürlemeden söyleme; temel yöntem).',
       '**Lacan**: insan **dil** aracılığıyla özne olur; **sembolik düzen** dil, kurallar, roller ve toplumsal anlamlar dünyasıdır.'),
    TB(['Savunma mekanizması', 'Tanım'], [
        ['**Bastırma**', 'Rahatsız edici düşünce ve anıları zihinden uzak tutma'],
        ['**Yansıtma**', 'Kabul edemediğimiz duyguları başkasına yükleme'],
        ['**Yer değiştirme**', 'Asıl öfkeyi başka birine yöneltme'],
        ['**Akılcılaştırma**', 'Davranışa mantıklı bir açıklama bulma'],
        ['**İnkâr**', 'Gerçeği kabul etmeme'],
        ['**Yüceltme**', 'Kabul edilemez dürtüleri toplumsal olarak değerli alanlara yöneltme']]),
    H('Şizoanaliz — Gilles Deleuze ve Félix Guattari'),
    UL('Psikanalizin insanı bir odaya (aile tiyatrosuna) kapatmasına karşı çıkarlar: "**Arzu bir tiyatro değil, bir fabrikadır.**"',
       '**Arzu eksiklik değil, üretimdir**; bilinçdışı pasif bir alan değil, sürekli arzu üreten bir "atölye"dir.',
       '**Kapitalizm** arzuları yalnızca yasaklamaz; **kodlar**, düzenler, tüketime ve üretime yönlendirir; kendisine karşı akımları bile pazar ürününe çevirebilir.',
       '**Molar yapılar**: sert, katı, hiyerarşik (devlet, ordu, çekirdek aile, net kimlikler). **Moleküler yapılar**: akışkan, küçük, değişken (hobiler, arkadaş grubu, anlık hisler).',
       '**Paranoid özne** düzeni korumaya çalışır ("Düzen bozulmasın"); **şizoid özne** sınırları aşan, bağlantı kuran yaratıcı taraftır (**klinik tanı değildir**).',
       '**Kaçış çizgileri**: baskıcı sistemden (molar yapıdan) kopup yeni yaşam alanları açan yollar. **Oluş**: sabit kimliğe çakılmak yerine sürekli başkalaşma.'),
    TRAP('Deleuze ve Guattari\'nin "şizofreni" kavramı klinik şizofreniyi **romantikleştirmek ya da tedavi önermek değildir**; kapitalizmin sınırını ve kodlardan kaçan akışları düşünmek için **kavramsal bir figürdür**.'),
    TB(['Kavram', 'Freud', 'Lacan', 'Şizoanaliz'], [
        ['Arzu', 'Eksiklik, bastırılmış dürtü', 'Yapısal eksik (ulaşılamaz arzu)', '**Üretim**, olumlu bir güç'],
        ['Odak', 'Ödipus kompleksi', 'Yasa ve sembolik düzen (babanın-Adı)', 'Toplumsal, ekonomik, politik bağlantılar'],
        ['Analiz düzeyi', 'Bireyin iç dünyası', 'Özne ve dilsel yapı', 'Birey ile toplumsal yapı arasındaki bağ'],
        ['Sonuç', 'Nevrotikleştirme', 'Eksiklik etrafında özneleşme', 'Şizofrenleştirme (yaratıcı kopuş)']]),
    P('**Sosyal psikoloji ve şizoanaliz**: "birey" dediğimiz şey **toplumsal akışların bir kavşağıdır**. LinkedIn\'in "sürekli başarılı ol" beklentisi **molar** bir düzendir; profile "Bugün sadece hayal kuruyorum" yazmak **moleküler** bir hareket, bireysel bir **kaçış çizgisidir**. Bir grubun platformu mizah ve dayanışma alanına çevirmesi ise **kolektif kaçış çizgisidir**.'),
)

# ----------------------------------------------------------------------- dönem ödevi okumaları (hoca.py)
topic('kuram', 'Dönem ödevi kuramları', '11 kuram · hocanın 33 çalışma sorusu; aradaki kısa açıklamalar genel bilgi',
    TIP('Finaldeki 40 sorunun **22\'si** hocanın bu 11 kuramdan hazırladığı 33 sorudan gelecek. 33 sorunun **9\'u** "kim geliştirdi?" diye soruyor: önce şu tabloyu ezberle.'),
    TB(['Kuram', 'Kim?', 'Tek cümlede'], [
        ['**Suskunluk sarmalı**', 'Elisabeth **Noelle-Neumann**', 'Dışlanma korkusu, farklı düşüneni susturur'],
        ['**Adil dünya inancı**', 'Melvin J. **Lerner**', 'Herkesin hak ettiğini elde ettiğine inanma ihtiyacı'],
        ['**Belirsizlik kimlik**', 'Michael A. **Hogg**', 'Kendimizle ilgili belirsizliği grupla özdeşleşerek azaltırız'],
        ['**Genişletilmiş benlik**', 'Russell W. **Belk**', 'Sahip olduğumuz varlıklar benliğin uzantısıdır'],
        ['**Göreli yoksunluk**', 'İlk kez Samuel A. **Stouffer** ve ekibi', 'Yoksunluk duygusu sosyal karşılaştırmadan doğar'],
        ['**Kendini nesneleştirme**', 'Barbara L. **Fredrickson** ve Tomi-Ann **Roberts** (1997)', 'Kişi bedenine üçüncü şahıs gözüyle bakar'],
        ['**Kimlik kaynaşımı**', 'William B. **Swann** ve Ángel **Gómez**', 'Bireysel ve sosyal benlik birleşir'],
        ['**Kültürel travma**', 'Jeffrey C. **Alexander**', 'Travma, topluluğun kolektif kimliğini kalıcı değiştirir'],
        ['**Öz belirleme**', 'Richard M. **Ryan** ve Edward L. **Deci**', 'Üç temel ihtiyaç: özerklik, yeterlilik, ilişkili olma'],
        ['**Sosyal kimlik karmaşıklığı**', 'Sonia **Roccas** ve Marilynn B. **Brewer**', 'Karmaşıklık arttıkça dış gruplara tolerans artar'],
        ['**Sosyal temas**', 'Gordon W. **Allport** (1954)', 'Uygun koşullarda temas önyargıyı azaltır']]),
    H('1. Suskunluk sarmalı'),
    UL('Kişi baskın görüşten farklı düşünüyorsa **dışlanma korkusu** yüzünden susar. O sustukça baskın görüş daha güçlü görünür, başkaları da susar: sarmal budur.',
       '**Sert çekirdek**: baskılara rağmen görüşünü savunmayı sürdüren kişiler.'),
    H('2. Adil dünya inancı'),
    UL('İnsanlar **herkesin hak ettiğini elde ettiğine** inanma ihtiyacı duyar. Lerner bunu **temel bir yanılsama** olarak niteler.',
       'İnancı korumanın **rasyonel** yolu **kurbana yardım etmektir**. Kurbanı suçlamak, değersizleştirmek, adaletsizliği reddetmek ve olayı görmezden gelmek rasyonel değildir.'),
    H('3. Belirsizlik kimlik'),
    UL('Kişi "Ben kimim, nasıl davranmalıyım?" belirsizliğini en etkili biçimde **grupla özdeşleşerek** azaltır.',
       '**Bütünlüğü yüksek grup**: **sınırları iyi tanımlanmıştır**, kimin üye olduğu nettir, üyeler birbirine benzer, bağ güçlüdür, ortak hedef vardır.'),
    H('4. Genişletilmiş benlik'),
    UL('Eşyalarımız, sahip olduklarımız **benliğin uzantısıdır**.',
       '**Diderot etkisi**: kişiyi tüketim nesneleri arasında **kültürel tutarlılık** sağlamaya yöneltir. Örnek: yeni koltuk alınca perde ve halı da ona uysun diye değiştirilir.'),
    H('5. Göreli yoksunluk'),
    TB(['Mutlak yoksunluk', 'Göreli yoksunluk'], [
        ['Beslenme, barınma gibi **temel gereksinimleri** karşılayamamak', 'Kendini **başkalarına göre** eksik hissetmek; kaynağı **sosyal karşılaştırma**']]),
    H('6. Kendini nesneleştirme'),
    UL('Kişi bedenini kendi duyumlarına göre değil, **üçüncü şahıs gözüyle** (dışarıdan bakan biri gibi) değerlendirir.',
       'Yol açabileceği sorunlardan biri: **yeme bozuklukları**.'),
    H('7. Kimlik kaynaşımı'),
    UL('**Bireysel ve sosyal benlik** birleşir; kişi grubun öteki üyelerini **aile fertleri gibi** görür.',
       '**Değişmezlik ilkesi**: kaynaşma zaman içinde sürme eğilimindedir. Öteki ilkeler: etkin bireysel öz, kimlik sinerjisi, ilişkisel bağlar.'),
    H('8. Kültürel travma'),
    UL('Topluluğun en çok **kolektif kimliğini** kalıcı biçimde değiştirir.',
       '**Taşıyıcı gruplar**: travma sürecinin kolektif temsilcisi olan aktörler; yaşananı topluma travma olarak anlatırlar.'),
    H('9. Öz belirleme'),
    TB(['İhtiyaç', 'Anlamı'], [
        ['**Özerklik**', 'Kendi kararlarını kendisinin verebilmesi'],
        ['**Yeterlilik**', 'Yapabildiğini, başarabildiğini hissetmesi'],
        ['**İlişkili olma**', 'Başkalarına bağlı ve ait hissetmesi']]),
    H('10. Sosyal kimlik karmaşıklığı'),
    UL('İki alt bileşeni: **örtüşüm** (gruplarımızın üyeleri ne kadar aynı kişiler?) ve **benzerlik** (grupların özellikleri ne kadar benziyor?).',
       'Karmaşıklık arttıkça dış gruplara yönelik **tolerans** da artar.'),
    H('11. Sosyal temas'),
    UL('Olumlu temasın dört koşulu: **eşit statü, ortak amaç, iş birliğine dayalı ilişki, otorite desteği**. Gruplar arası **rekabet koşul değildir**.',
       '**Yayılmacı temas**: dış gruptan arkadaşı olan bir **iç grup üyesini** tanımak bile önyargıyı azaltır. **Doğrudan temasta** kişi kendisi tanışır, **hayali temasta** zihninde canlandırır.'),
    TRAP('**Sert çekirdek** suskunluk sarmalının, **taşıyıcı grup** kültürel travmanın kavramıdır; ikisi birbirinin yanlış şıkkı olarak soruluyor.'),
)

TRAPS = [
    {'t': '**Sert çekirdek** (suskunluk sarmalı) baskıya rağmen konuşur; **taşıyıcı gruplar** (kültürel travma) travmayı topluma anlatır.', 'topic': 'kuram'},
    {'t': '**Fredrickson ve Roberts** kendini nesneleştirme, **Ryan ve Deci** öz belirleme, **Roccas ve Brewer** sosyal kimlik karmaşıklığı, **Tajfel ve Turner** sosyal kimlik.', 'topic': 'kuram'},
    {'t': 'Göreli yoksunluğu ilk kullanan **Stouffer** ve ekibidir; şıklardaki Runciman, Gurr ve Crosby değil. **Mutlak** yoksunluk temel gereksinimleri karşılayamamaktır.', 'topic': 'kuram'},
    {'t': 'Adil dünya inancını korumanın **rasyonel** yolu kurbana **yardım etmektir**; kurbanı suçlamak rasyonel değildir.', 'topic': 'kuram'},
    {'t': 'Sosyal temasın koşulları: eşit statü, ortak amaç, iş birliği, otorite desteği. **Rekabet** koşul **değildir**.', 'topic': 'kuram'},
    {'t': 'İnsan **biyopsikososyotinsel** bir varlıktır; tinsel boyut dini olabilir ama **zorunlu olarak dini değildir**.', 'topic': 'temel'},
    {'t': 'Allport tanımı: başkalarının **gerçek, hayali veya sembolik** varlığından etkilenme. Sosyal psikoloji psikoloji ile sosyolojinin **birleşme noktasında** doğdu.', 'topic': 'temel'},
    {'t': 'Sosyal gerçekliğin inşası: **dışsallaştırma → nesnelleştirme → içselleştirme** (Berger ve Luckmann).', 'topic': 'temel'},
    {'t': 'Sistem 1: **otomatik, örtük, bilinçsiz, sezgisel**. Sistem 2: **kontrollü, açık, bilinçli**, analitik.', 'topic': 'dusunce'},
    {'t': 'Heider: **naif psikoloji**, içsel/dışsal atıf. Weiner: **içsel–dışsal, kalıcı–geçici, kontrol edilebilir–edilemez**.', 'topic': 'dusunce'},
    {'t': 'Asch (1946) **temel kişilik özellikleri** ("soğuk / cana yakın"); izlenimde **ortalama modeli** daha geçerli.', 'topic': 'dusunce'},
    {'t': 'Ajzen (1985) Planlı Davranış: niyeti **tutum, öznel normlar, algılanan davranışsal kontrol** belirler. Festinger (1957): **dışsal gerekçe yoksa** tutum değişir.', 'topic': 'dusunce'},
    {'t': '**Duygulanım** anlık fizyolojik tepki, **duygu** onun yorumu (kısa, nesneli), **duygudurum** uzun süren genel ruh hali.', 'topic': 'duygu'},
    {'t': 'Utanç **benliğe** ("kötü biriyim"), suçluluk **davranışa** ("yanlış yaptım"), mahcubiyet **sosyal kimliğe** ("rezil oldum") odaklanır.', 'topic': 'duygu'},
    {'t': 'Sherif **bilgi** ihtiyacı (belirsiz durum), Asch **kabul görme**, Milgram **sorumluluğun devri**, Zimbardo **kimliksizleşme**.', 'topic': 'davranis'},
    {'t': '**Asosyal** zararsız içe dönüklük; **antisosyal** kasıtlı zarar ve empati yoksunluğu.', 'topic': 'davranis'},
    {'t': 'Sosyal değişim kuramı **kar–zarar hesabı**; özgecilik onun **tam zıttı**. Seyirci etkisinde kalabalık arttıkça yardım **azalır**.', 'topic': 'davranis'},
    {'t': 'Benlik "Ben kimim?", kimlik "Hangi gruplara aidim?", kişilik "Nasıl bir insanım?". **Ayna benlik**: Cooley (1902); **sosyal karşılaştırma**: Festinger (1954).', 'topic': 'benlik'},
    {'t': 'Goffman\'da sahne önü "sahte", sahne arkası "gerçek" **değildir**; gerçek–sahte benlik ayrımı yoktur.', 'topic': 'benlik'},
    {'t': 'Bağlanma: güvenli (iyi/iyi), kaygılı (kötü/iyi), kaçınmacı (iyi/kötü), **korkulu (kötü/kötü)**. Sternberg\'de **tutku en hızlı yükselip azalan** bileşen.', 'topic': 'iliski'},
    {'t': 'Butler: performatif **≠ rol yapmak**. Bem: hedef **şemasız toplum**. Pleck (1981): erkeklik öğrenilen bir roldür.', 'topic': 'cinsiyet'},
    {'t': 'Feminizm dalgaları: 1. **siyasal** (oy), 2. **sosyal-kültürel** ("kişisel olan politiktir", 1960\'lar), 3. **çeşitlilik** (1990\'lar).', 'topic': 'cinsiyet'},
    {'t': 'Veblen **gösterişçi tüketim, aylak sınıf, trickle-down**; Bourdieu **kültürel sermaye, habitus, ayrım**. Dittmar: **içimizdeki kafes**.', 'topic': 'tuketim'},
    {'t': 'Scheff: **artık kural ihlalleri** ruhsal hastalık etiketi alır; etiket etrafında kimlik kurmak **ikincil sapmadır**. İyileşme: **CHIME**.', 'topic': 'ruh'},
    {'t': 'Psikanaliz: arzu **eksiklik**. Şizoanaliz: arzu **üretim**, "fabrika". Şizoid özne **klinik tanı değildir**.', 'topic': 'sizo'},
]

TOPIC_RULES = {
    'kuram': 'Noelle-Neumann suskunluk sarmalı; Lerner adil dünya; Hogg belirsizlik kimlik; Belk genişletilmiş benlik; Stouffer göreli yoksunluk; Fredrickson ve Roberts kendini nesneleştirme; Swann ve Gómez kimlik kaynaşımı; Alexander kültürel travma; Ryan ve Deci öz belirleme; Roccas ve Brewer sosyal kimlik karmaşıklığı; Allport sosyal temas.',
    'temel': 'İnsan biyopsikososyotinsel bir varlıktır. Sosyal psikoloji psikoloji ve sosyolojinin birleşme noktasında doğdu; Allport: başkalarının gerçek, hayali veya sembolik varlığından etkilenme. Sembolik etkileşimcilik (Mead, Goffman, Blumer) benliğe, sosyal inşacılık (Berger, Luckmann) gerçekliğin inşasına odaklanır.',
    'dusunce': 'Sistem 1 hızlı ve otomatik, Sistem 2 yavaş ve kontrollü. Şema yeni bilginin özümsenmesini etkiler. Heider naif psikoloji; Weiner üç boyut. Tutum ABC; Ajzen niyet; Festinger dışsal gerekçe yoksa tutum değişir.',
    'duygu': 'Duygulanım → duygu → duygudurum. Sosyal referans alma: görsel uçurum (Sorce ve ark., 1985). Sara Ahmed: duygular dolaşır, politik ve performatiftir. Utanç benlik, suçluluk davranış, mahcubiyet sosyal kimlik.',
    'davranis': 'Asosyal zararsız, antisosyal zarar verici. Sherif norm, Asch uyma, Milgram itaat, Zimbardo roller. Saldırganlıkta anahtar niyet. Prososyal: değişim (kar-zarar), özgecilik, evrimsel, karşılıklılık, seyirci etkisi.',
    'benlik': 'Benlik: kendine dair düşünce, inanç, algılar. Kaynaklar: öz-gözlem, ayna benlik (Cooley), sosyal karşılaştırma (Festinger). Motivasyonlar: değerlendirme, yüceltme, sunma, doğrulama. Tajfel ve Turner sosyal kimlik. Goffman: sahne önü/arkası, yüz, izlenim yönetimi.',
    'iliski': 'Aşk duygu, ilişki karar ve kurum. Bartholomew ve Horowitz: benlik ve başkaları modeli → dört bağlanma stili. Sternberg: içtenlik, tutku, bağlılık; sekiz tür.',
    'cinsiyet': 'Cins biyolojik, cinsiyet toplumsal-psikolojik-kültürel; dört boyut. Butler: cinsiyet tekrarlarla üretilir (performatiflik). Bem: cinsiyet şeması, şemasız toplum. Cinsiyet rolü gerilimi: uyuşmazlık, işlev bozukluğu, travma.',
    'tuketim': 'Tüketim anlam ve kimlik üretir. Sembolik tüketim, gösteri toplumu, hipergerçeklik. Veblen gösterişçi tüketim; Bourdieu sermaye, habitus, ayrım; Trigg ikisini birleştirir. Dittmar içimizdeki kafes.',
    'ruh': 'Psikoloji iç dünyaya, sosyoloji yapıya odaklanır; sosyal psikoloji ikisini birleştirir. Scheff: artık kural ihlalleri, etiketleme, ikincil sapma, sosyal kontrol. Sosyal psikiyatri ve CHIME.',
    'sizo': 'Freud: id-ego-süperego, Eros-Thanatos, yüceltme. Psikanaliz: bilinçdışı, savunma mekanizmaları; Lacan dil. Deleuze ve Guattari: arzu üretimdir; molar/moleküler, kaçış çizgisi, oluş.',
}
