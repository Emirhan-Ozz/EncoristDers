"""MTOI225 Girişimcilik · konu özetleri.
Kaynak: Final_Sınavı_Çalışma_Notları_2026-2027_Güz.pdf (dönem sonu çalışma notu, 10 bölüm).
Bölüm 10 (sözlük) ayrı konu yapılmadı; terimler ilgili konuların içinde ve tuzak listesinde."""

T = []
def topic(id, title, src, *blocks):
    T.append({'id': id, 'title': title, 'src': src, 'blocks': list(blocks)})
P = lambda s: {'t': 'p', 'text': s}
UL = lambda *a: {'t': 'ul', 'items': list(a)}
TB = lambda head, rows: {'t': 'table', 'head': head, 'rows': rows}
TRAP = lambda s: {'t': 'trap', 'text': s}
TIP = lambda s: {'t': 'tip', 'text': s}
LOW = lambda s: {'t': 'low', 'text': s}

# ----------------------------------------------------------------------- 1
topic('temel', 'Girişimcilik ve temel kavramlar', 'Bölüm 1',
    P('**Girişimcilik**: bir fırsatı fark edip kaynakları bir araya getirerek değer yaratan yeni bir iş ya da çözüm geliştirme sürecidir. '
      '**İnovasyon**: bir fikrin veya buluşun, müşterinin **ödeme yapacağı** bir ürün ya da hizmete dönüştürülmesidir.'),
    TRAP('Her buluş inovasyon değildir: ticari ya da toplumsal bir **değer yaratması** gerekir.'),
    TB(['Girişimcilik', 'İnovasyon'], [
        ['Yeni bir iş kurmayı ve yürütmeyi kapsar', 'Yenilik yaratmayı ve onu değere dönüştürmeyi kapsar'],
        ['Her girişim inovatif olmak zorunda değildir', 'Her inovasyon yeni bir girişim doğurmaz'],
        ['Örnek: standart bir kafe açmak', 'Örnek: atık kahve telvesinden mantar yetiştirmek']]),
    TB(['Terim', 'Anlamı'], [
        ['**Startup**', 'Benzersiz bir ürün ya da hizmeti geliştirip pazara sunmak için kurulan, genellikle küçük ve yeni işletme'],
        ['**MVP** (Minimum Uygulanabilir Ürün)', 'Hipotezleri test etmek için **en az çabayla** pazara sunulabilen en temel sürüm'],
        ['**Pivot**', '**Pazar geri bildirimine** dayanarak iş stratejisinde yapılan temel değişiklik'],
        ['**Ölçeklenebilirlik**', 'Girişimin kaynak ekleyerek büyüyebilme ve artan işle başa çıkabilme yeteneği'],
        ['**Pitch**', 'Genellikle yatırım almak için yatırımcıya ya da jüriye yapılan **ikna edici** sunum'],
        ['**Erken benimseyen**', 'Ürünü ilk kullanmaya ya da satın almaya istekli müşteri'],
        ['**Hipotez**', 'Deneyle doğrulanması ya da çürütülmesi gereken varsayım']]),
    TIP('MVP "yarım ürün" değil, bir **hipotezi test etme aracıdır**. Pivot da "pes etmek" değil, geri bildirime göre yön değiştirmektir.'),
)

# ----------------------------------------------------------------------- 2
topic('problem', 'Problem tanımlama ve 5 Neden', 'Bölüm 2',
    P('Doğru çözümü bulmanın yolu problemi doğru tanımlamaktan geçer. **CB Insights**\'ın kapanan **111 girişimi** incelediği **2021** analizinde girişimlerin **%35**\'i kapanma nedeni olarak **"pazar ihtiyacı yoktu"** dedi: çözdükleri problem insanların ödeme yapacağı kadar gerçek ya da büyük değildi.'),
    P('Probleme **sabit değil açık bir zihniyetle** yaklaşılır. "Ahmet bunu asla kabul etmez" kapıyı kapatır; "Ahmet\'in kabul etmemesinin nedeni ne olabilir?" çözüme alan açar.'),
    TB(['Sonuç (his)', 'Problem tanımı'], [
        ['"Buzdolapları bozuldu."', 'Üreticinin uzaktan güncelleme sürecinde test sürümü canlı cihazlara ulaşabiliyor; tek bir hatalı dağıtım binlerce ailenin yiyeceğinin bozulmasına yol açıyor.'],
        ['"LinkedIn\'de çok sahte ilan var."', 'İş arayan yeni mezunlar bir ilanın gerçek olup olmadığını ayırt edemiyor; bu yüzden kişisel verilerini ve paralarını dolandırıcılara kaptırıyor.']]),
    TIP('Formül: **[Kim] + [ne yaşıyor / neyi yapamıyor] + [neden] → [olumsuz sonuç]**. Sonuç yalnızca ne hissettiğimizi anlatır, çözüm yolu göstermez.'),
    {'t': 'p', 'text': '**Problem tanımlama kuralları**'},
    UL('**Duygusal kimliklendirmeden kaçının.** "Kampüste otopark yok" bir şikâyettir, tanım değildir.',
       '**Her cümlede tek problem.** "Ders kaydı zaman alıyor VE park yeri yok" iki ayrı problemdir.',
       '**Genel açıklamalardan kaçının.** "Faizler yükseliyor, yatırımlar düşüyor" kimin problemi olduğunu söylemez.',
       '**Olumsuz sonucu belirtin.** Problem çözülmezse ne oluyor?',
       '**Çözümü problemin içine gizlemeyin.** "Yeterince reklam veremediğimiz için satışlar artmadı" cümlesinde çözüm (reklam) gizli. Doğru soru: "Müşteriler bizi neden seçmiyor?"'),
    {'t': 'p', 'text': '**5 Neden tekniği**: kök nedene ulaşana kadar art arda **"Neden?"** diye sorulur. Cevapların hangisinin **doğrulanmış bilgi**, hangisinin **hipotez** olduğu ayrıca işaretlenir.'},
    TB(['Adım', 'Cevap'], [
        ['Durum', 'Buzdolapları soğutmayı durdurdu, yiyecekler bozuldu.'],
        ['Neden?', 'Bir yazılım güncellemesinden sonra cihazlar çevrimdışı kaldı.'],
        ['Neden?', 'Test aşamasındaki yazılım yanlışlıkla canlı cihazlara dağıtıldı.'],
        ['Neden?', 'Test ve canlı sürümü ayıran kontrol yoktu ya da işlemedi. *(hipotez)*'],
        ['Neden?', 'Güncelleme önce küçük bir grupta denenmeden herkese gönderildi. *(hipotez)*'],
        ['**Kök problem**', 'Üreticilerin güncellemeleri **güvenli ve kademeli** dağıtacak bir süreci yok.']]),
)

# ----------------------------------------------------------------------- 3
topic('sdg', 'Sürdürülebilir Kalkınma Hedefleri ve takım', 'Bölüm 3',
    P('**SDG**: Birleşmiş Milletler\'in **2030** için belirlediği **17 Sürdürülebilir Kalkınma Hedefi**. Yoksulluktan iklime, eğitimden adalete dünyanın en önemli problemlerini kapsar.'),
    TB(['1–6', '7–12', '13–17'], [
        ['1 Yoksulluğa Son', '7 Erişilebilir ve Temiz Enerji', '13 İklim Eylemi'],
        ['2 Açlığa Son', '8 İnsana Yakışır İş ve Ekonomik Büyüme', '14 Sudaki Yaşam'],
        ['3 Sağlık ve Kaliteli Yaşam', '9 Sanayi, Yenilikçilik ve Altyapı', '15 Karasal Yaşam'],
        ['4 Nitelikli Eğitim', '10 Eşitsizliklerin Azaltılması', '16 Barış, Adalet ve Güçlü Kurumlar'],
        ['5 Toplumsal Cinsiyet Eşitliği', '11 Sürdürülebilir Şehirler ve Topluluklar', '17 Amaçlar için Ortaklıklar'],
        ['6 Temiz Su ve Sanitasyon', '12 Sorumlu Üretim ve Tüketim', '']]),
    P('BM\'nin **2025 raporuna** göre hedeflerin yalnızca **%35**\'i yolunda ya da ılımlı ilerliyor, **%18**\'i ise **2015\'in gerisinde**. Geride kalan her hedef çözülmeyi bekleyen bir problem, yani olası bir **pazardır**.'),
    TIP('**Fikir aramayın, problem arayın.** STARTUP = PROBLEM × ÇÖZÜM'),
    TB(['Girişim', 'SDG', 'Problem', 'Çözüm'], [
        ['**Fazla Gıda**', '2, 12', 'Satılamayan ama tüketilebilir gıda çöpe gidiyor', 'Fazla gıdayı ihtiyaç sahiplerine ve yeniden değerlendirmeye yönlendiriyor'],
        ['**Evreka**', '11, 12', 'Atık toplama süreçleri verimsiz ve maliyetli', 'Belediyeler ve atık şirketleri için yönetim yazılımı'],
        ['**Biolive**', '12', 'Petrol bazlı plastik doğada yüzlerce yıl kalıyor', '**Zeytin çekirdeğinden** biyoplastik hammaddesi'],
        ['**Tarfin**', '1, 2', 'Küçük çiftçi tohum ve gübreye uygun koşullarla ulaşamıyor', 'Tarım girdilerini **vadeli finansmanla** sunuyor']]),
    P('**Aynı problem, farklı son**: gerçek bir probleme ve bir SDG\'ye hizmet etmek tek başına yetmez; **iş modeli, nakit akışı ve uygulama** da sürdürülebilir olmalıdır.'),
    TB(['Problem', 'Faaliyetini sürdüren', 'Zorlanan'], [
        ['Şehir içi ulaşım (SDG 11)', 'Lime', 'Bird: 2023\'te ABD\'de iflas koruması başvurusu'],
        ['Doktora erişim (SDG 3)', 'Ada Health', 'Babylon Health: 2023\'te çöktü'],
        ['İklim (SDG 13)', 'Climeworks', 'Northvolt: 2025\'te İsveç\'te iflas başvurusu']]),
    {'t': 'p', 'text': '**Sürdürülebilirliği işletmeye yerleştirmek** (sırayla):'},
    UL('**Anla ve seç:** faaliyet alanınızla en ilişkili SDG\'leri belirleyin, mevcut etkinizi analiz edin.',
       '**Hedef koy:** karbon azaltımı ya da enerji verimliliği gibi **ölçülebilir** hedefler.',
       '**Uygula:** ürünü, tedarik zincirini ve çalışan katılımını hedeflere göre düzenleyin.',
       '**Ölç, raporla, iyileştir:** sonuçları şeffaf paylaşın, stratejiyi güncelleyin.',
       'Kurumsal örnekler: **IKEA** (döngüsel ekonomi), **Nestlé** (sürdürülebilir tarım), **Nike** (Move to Zero).'),
    TB(['Takım rolü', 'Görevi'], [
        ['**Hacker**', 'Ürün / teknik: çözümün nasıl çalışacağını kurgular'],
        ['**Hustler**', 'Pazar / müşteri: müşteriyle konuşur, doğrular, satar'],
        ['**Hipster**', 'Tasarım / deneyim: kullanıcı deneyimini ve sunumu tasarlar'],
        ['**Kaptan**', 'Plan / koordinasyon: takvimi, görevleri ve teslimleri takip eder']]),
)

# ----------------------------------------------------------------------- 4
topic('kanvas', 'İş modeli, Yalın Kanvas ve UVP', 'Bölüm 4.1–4.3',
    P('**İş modeli**: bir işletmenin hedef kitlesi için nasıl değer **yarattığını, sunduğunu ve yakaladığını** (gelire dönüştürdüğünü) açıklayan sistemdir. Fikrin kendisi değil, fikrin hayatta **nasıl çalışacağının** tarifidir.'),
    P('Bir fikir için sorulacaklar: Kim kullanacak? Hangi problemi çözecek? Mevcut çözümler neden yetmiyor? Nasıl para kazanacak? Neden bunu tercih edecekler?'),
    P('**Yalın Kanvas** iş fikrini **tek sayfada, dokuz kutuda** özetler. Amacı plan yazmak değil, **varsayımları görünür kılıp test etmektir**. Numaralar **doldurma sırasını** gösterir.'),
    TB(['Sıra · Kutu', 'Cevapladığı soru', 'Uber örneği'], [
        ['1 · Müşteri Segmentleri', 'Kim? Erken benimseyenler kim?', 'Sürücü ve yolcu (iki taraflı platform)'],
        ['1 · Problem', 'En büyük 3 problem ne? Bugün nasıl çözülüyor?', 'Taksi bulmak zor, fiyat belirsiz. Alternatif: geleneksel taksi, toplu taşıma'],
        ['2 · Benzersiz Değer Önerisi', 'Neden siz? (tek cümle)', '"Dakikalar içinde sürücü bulmayı mümkün kılan güvenilir ulaşım deneyimi"'],
        ['3 · Çözüm', 'Her problem için çözüm ne?', 'GPS takibi, acil durum düğmesi, telefon numarasını gizleme'],
        ['4 · Kanallar', 'Müşteri sizi nasıl keşfeder, satın alır, geri gelir?', 'Doğrudan: uygulama, web. Dolaylı: sosyal medya, reklam'],
        ['5 · Gelir Akışları', 'Kim, neye, ne kadar öder?', 'Yolculuk başı komisyon, premium yolculuk'],
        ['5 · Maliyet Yapısı', 'İlk yatırım ve işletme giderleri neler?', 'Ekipman, maaş, kira, hosting'],
        ['6 · Kilit Metrikler', 'İlerlediğinizi hangi sayılar gösterir?', 'Haftalık yolculuk, bekleme süresi, tekrar yolculuk oranı'],
        ['7 · Haksız Avantaj', 'Kolayca kopyalanamayan ne var?', 'Ağ etkisi: çok sürücü → kısa bekleme → çok yolcu → çok sürücü']]),
    TRAP('Aynı numarayı taşıyan kutular birlikte doldurulur: **1** Müşteri + Problem, **5** Gelir + Maliyet. **Haksız Avantaj** en son (7) gelir.'),
    P('**UVP (Benzersiz Değer Önerisi) özellik listesi değildir.** Özellik ürünün **ne yaptığını**, değer ise müşterinin **ne kazandığını** anlatır.'),
    TB(['Girişim', 'Zayıf (özellik listesi)', 'Güçlü (müşteriye fayda)'], [
        ['Airbnb', '"Uygun fiyatlı, çeşitli ve kolay rezervasyon sunan platform"', '"Gezginlere daha yerel ve özgün konaklama deneyimi sunan platform"'],
        ['Spotify', '"Milyonlarca şarkı, playlist ve öneri"', '"İstediğin müziği kolayca bulmanı ve yeni içerikler keşfetmeni sağlayan platform"']]),
    TIP('UVP formülü: **[Müşteri segmenti] için [problemi], [mevcut alternatiften] farklı olarak [nasıl] çözen [kategori].**'),
    {'t': 'p', 'text': '**Kanvas doldururken sık yapılan hatalar**'},
    UL('Hedef kitleyi çok geniş yazmak: "18–65 yaş herkes"',
       'Problemi çözüm gibi yazmak: "İnsanların uygulamaya ihtiyacı var"',
       'Mevcut alternatifleri rakip saymamak: "Bizim rakibimiz yok"',
       'Gelir modelini geçiştirmek: "Önce ücretsiz olacak, sonra para kazanırız"'),
)

# ----------------------------------------------------------------------- 5
topic('gelir', 'Gelir modelleri, birim ekonomisi ve metrikler', 'Bölüm 4.4–4.7',
    TB(['Model', 'Nasıl çalışır?', 'Örnek'], [
        ['**Abonelik**', 'Kullanıcı her ay ya da yıl öder; **düzenli gelir**', 'Netflix, Microsoft Office'],
        ['**Freemium**', 'Temel sürüm ücretsiz, gelişmiş özellikler ücretli', 'Notion'],
        ['**Komisyon / platform**', 'İki tarafı buluşturur, her işlemden pay alır', 'Uber, Airbnb'],
        ['**Ürün satışı**', 'Ürün tek seferlik satılır; ekosistem bağlılık yaratabilir', 'Apple cihazları'],
        ['**Ön sipariş**', 'Müşteri ürün çıkmadan öder; **nakit ve talep kanıtı**', 'Kickstarter kampanyaları'],
        ['**Reklam / kiralama**', 'Gelir reklam verenden ya da kullanım süresinden', 'Ücretsiz mobil oyunlar']]),
    P('**Birim ekonomisi**: **CAC** (Müşteri Edinme Maliyeti) bir müşteri kazanmak için harcanan ortalama para; **LTV** (Müşteri Yaşam Boyu Değeri) bir müşterinin sizinle kaldığı süre boyunca bıraktığı toplam **kâr**.'),
    TB(['Hesap', 'Sonuç'], [
        ['CAC = 1.000 TL reklam ÷ 20 yeni müşteri', '**50 TL**'],
        ['LTV = ayda 2 kutu × 15 TL kâr × 5 ay', '**150 TL**'],
        ['LTV ÷ CAC = 150 ÷ 50', '**3**']]),
    TRAP('Yaygın kurala göre **LTV ÷ CAC oranı 3\'ün altındaysa** ya kanal pahalıdır (CAC yüksek) ya da müşteri yeterince uzun kalmıyordur (LTV düşük).'),
    {'t': 'p', 'text': '**Kilit metrikler ve haksız avantaj**'},
    UL('Davranışı ölçün: **edinme → aktivasyon → elde tutma → gelir → tavsiye**.',
       'İndirme ve takipçi sayısı **gösteriş metriği**dir (vanity metric).',
       '**Goodhart Yasası**: bir ölçüt hedef hâline geldiğinde iyi bir ölçüt olmaktan çıkar.',
       '**Haksız avantaj sayılanlar**: ağ etkisi, topluluk, özel veri, uzman ekip, patent, güçlü marka.',
       '**Sayılmayanlar**: "İlk biz yaptık", "daha ucuzuz", "çok çalışıyoruz".'),
    P('**Kanvas bir fotoğraftır**: varsayımlar test edildikçe güncellenir. Netflix\'in dijital yayına geçtiği **2007**\'de ilk üç varsayım henüz kanıtlanmamıştı; reklam varsayımı **2022**\'de eklendi.'),
    TB(['Netflix varsayımı', 'Sonuç', 'Ne oldu?'], [
        ['Kullanıcıların interneti video izlemeye yetecek', '**Doğrulandı**', 'Geniş bant internet yaygınlaştı'],
        ['Stüdyolar içerik lisanslamaya devam edecek', '**Kısmen yanlış**', 'Stüdyolar kendi platformlarını kurdu; Netflix orijinal yapımlara yöneldi'],
        ['İnsanlar korsan yerine ödemeye razı olacak', '**Doğrulandı**', 'Ücretli üyelik 300 milyonu aştı'],
        ['Reklam yeni bir büyüme motoru olacak', '**Henüz tutmadı**', 'Reklam geliri hedeflerine ulaşılamadı']]),
)

# ----------------------------------------------------------------------- 6
topic('pazar', 'Pazar büyüklüğü: TAM, SAM, SOM', 'Bölüm 5',
    P('Yatırımcının ilk sorusu genellikle: **"Bu iş ne kadar büyük olabilir?"**'),
    TB(['Kavram', 'Tanım', 'Health Track örneği'], [
        ['**TAM** · Toplam Adreslenebilir Pazar', 'Ürün için teorik olarak ulaşılabilecek **en büyük** pazar', 'Dünyada sağlık izleme cihazlarına harcanan toplam: **200 milyar $**'],
        ['**SAM** · Servis Edilebilir Pazar', 'Coğrafya ya da demografiyle **daraltılmış**, gerçekten hedeflenen segment', 'Kuzey Amerika ve Avrupa\'da yaşlı sağlığı segmenti: **40 milyar $**'],
        ['**SOM** · Ulaşılabilir Pazar', 'Kısa-orta vadede **gerçekçi** olarak kazanılabilecek pay', 'Bu segmentin %10\'u (5 yıllık hedef): **4 milyar $**']]),
    LOW('Health Track: yaşlılar için sağlık izleme özellikli akıllı saat (ders örneği).'),
    TRAP('Büyükten küçüğe sıra: **TAM > SAM > SOM**. SOM, SAM\'in bir **yüzdesidir** (burada %10).'),
    TB(['', 'Top-down (yukarıdan aşağıya)', 'Bottom-up (aşağıdan yukarıya)'], [
        ['Nasıl?', 'Sektör raporundaki büyük rakamdan başlanır, **yüzdelerle daraltılır**', '**Müşteri sayısı × fiyat × satın alma sıklığı** ile yukarı kurulur'],
        ['Artısı', 'Hızlıdır, yatırımcıya tanıdıktır', 'Daha **gerçekçi ve ikna edicidir**'],
        ['Eksisi', 'Dış veriye bağımlı, **fazla iyimser** olabilir', 'Daha çok zaman ve veri ister']]),
    P('**Bottom-up örneği**: 120 milyon kişi (65+) × %15 akıllı cihaz kullanan = 18 milyon → × %30 sağlık odaklı = 5,4 milyon → × 350 $ = 1,89 milyar $ → × %10 pazar payı ≈ **189 milyon $**. Aynı fikir, top-down\'daki **4 milyar $**\'dan çok daha temkinli bir sonuç verir.'),
    TB(['', 'Mevcut pazar', 'Yeni pazar'], [
        ['Pazar boyutu', 'Rakip verilerinden hesaplanır', 'Tahmin ve analizle oluşturulur'],
        ['Müşteri eğitimi', 'Düşük: müşteri ürünü bilir', '**Yüksek**: önce bilinç oluşturmak gerekir'],
        ['Fiyatlandırma', 'Pazar fiyatı referans alınır', 'Değer bazlı ve esnek'],
        ['Risk', 'Orta: talep kanıtlanmış', '**Yüksek**: talep belirsiz']]),
    UL('**ARPU** = toplam gelir ÷ toplam kullanıcı sayısı (kullanıcı başına ortalama gelir).',
       '**CAGR** = pazarın bileşik yıllık büyüme hızı.',
       '**Pazar doygunluğu**: doymuş pazarda farklılaşma ya da **niş** strateji gerekir.',
       '**Dijital kanallar**: SEO, sosyal medya reklamı, e-posta, influencer, App Store. **Fiziksel kanallar**: mağaza, fuar, satış ekibi, bayilik. En iyisi ikisini **dengeli** kullanmaktır.'),
)

# ----------------------------------------------------------------------- 7
topic('rekabet', 'Rekabet analizi', 'Bölüm 6',
    P('**"Rakibimiz yok" tehlikelidir**: rakip yoksa çoğu zaman **pazar da yoktur** ya da yeterince araştırma yapılmamıştır. Müşteri problemini zaten eski bir yöntemle ya da farklı bir ürünle çözüyordur. **Rakip varlığı talebin kanıtıdır.**'),
    TB(['Rakip türü', 'Tanım', 'Yemeksepeti örneği', 'Airbnb örneği'], [
        ['**Doğrudan**', 'Aynı sorunu **aynı yöntemle** çözer', 'Getir (yemek siparişi)', 'VRBO, Booking.com ev kiralama'],
        ['**Dolaylı**', 'Aynı sorunu **farklı yöntemle** çözer', 'Eve yemek servisi', 'Otel zincirleri, hosteller'],
        ['**İkame**', 'Aynı **ihtiyacı** başka bir ürün ya da **davranışla** karşılar', 'Markete gidip yemek yapmak', 'Arkadaş yanında kalmak, kamp'],
        ['**Potansiyel**', 'Henüz pazarda yok ama **girebilir**', 'Amazon\'un yemek servisine girmesi', 'Google\'ın konaklama özelliği']]),
    TIP('İkame örneği: Pakistan\'da elektrik şirketinin en büyük rakibi başka bir şirket değil, müşterinin **çatısındaki güneş paneli** oldu.'),
    TB(['Araç', 'Ne yapar?'], [
        ['**SWOT**', 'Güçlü ve zayıf yönler (**iç** faktörler), fırsatlar ve tehditler (**dış** faktörler)'],
        ['**Porter\'ın 5 Gücü**', 'Yeni girişlerin tehdidi · alıcıların pazarlık gücü · tedarikçilerin pazarlık gücü · ikame ürünlerin tehdidi · sektördeki rekabet yoğunluğu'],
        ['**Konumlandırma haritası**', 'İki kritik boyut seçilir (örn. fiyat ve kalite), rakipler yerleştirilir, **boşluk** aranır'],
        ['**Mavi Okyanus**', 'Kalabalık pazarda savaşmak (**kırmızı okyanus**) yerine yeni bir pazar alanı yaratmak. **ERRC**: ortadan kaldır, azalt, artır, yarat']]),
    TB(['Strateji', 'Ne yapar?', 'Örnek', 'Tehlike'], [
        ['**Maliyet liderliği**', 'Pazarın en ucuz seçeneği olur', 'Ryanair, Walmart', 'Fiyat savaşında kâr marjı erir'],
        ['**Farklılaşma**', 'Müşterinin fazla ödemeye razı olduğu özgün değer sunar', 'Apple, Dyson', 'Farklılık taklit edilebilir'],
        ['**Odaklanma (niş)**', 'Dar bir segmentte lider olur', 'Rolls-Royce, butik oteller', 'Pazar küçükse büyüme sınırlı kalır']]),
    P('**Haksız avantaj**: rakiplerin kolayca **kopyalayamayacağı ya da satın alamayacağı** üstünlük: içeriden bilgi, güçlü ağ, uzman ekip, patent, topluluk ve doğru zamanlama. **Airbnb**: iki taraflı pazarın ağ etkisi, güçlü marka, iki yönlü yorumlara dayanan güven sistemi ve **2008**\'de pazara erken giriş.'),
)

# ----------------------------------------------------------------------- 8
topic('valid', 'Fikri doğrulama (validasyon)', 'Bölüm 7',
    P('**Validasyon**: fikri büyük yatırımdan önce **gerçek davranış verisiyle** test etme süreci. Akış: **varsayım → deney → ölçüm → karar**.'),
    UL('**Fikir ≠ iş**: fikir, ancak gerçek müşteriler **davranışlarıyla** onayladığında işe dönüşür.',
       '**Kaynak kıttır**: yanlış şeyi mükemmel yapmak en pahalı hatadır.',
       '**Erken hata ucuzdur**: bir varsayımın yanlış olduğunu bir haftada öğrenmek, bir yılda öğrenmekten iyidir.'),
    TB(['İsteniyor mu?', 'Yapılabilir mi?', 'Kârlı mı?'], [
        ['Müşteri bu problemi gerçekten yaşıyor mu, çözüm için para ya da zaman harcar mı?', 'Makul sürede ve maliyetle sunabilir miyiz?', 'Gelir maliyeti karşılıyor mu, büyüdükçe iyileşiyor mu?']]),
    TRAP('Kural: **önce en riskli varsayım** test edilir. Bu çoğu zaman **"İsteniyor mu?"** sorusudur.'),
    P('**Yalın Girişim: Yap – Ölç – Öğren** (Eric Ries): önce en küçük deney kurulur (**yap**), gerçek davranış ölçülür (**ölç**), sonuca göre devam edilir ya da yön değiştirilir (**öğren**). **Steve Blank**\'in müşteri geliştirme yaklaşımı: cevaplar binanın içinde değil, **dışarıda, müşterinin yanındadır**.'),
    TB(['Doğrulama merdiveni', 'Nasıl yapılır?', 'Kanıt'], [
        ['1 · Müşteri görüşmesi', '15–20 kişiyle problemi ve mevcut çözümleri konuşun', 'Söz'],
        ['2 · Açılış sayfası', 'Ürün yokken değeri anlatın, kaç kişinin kaydolduğunu ölçün', 'Kayıt'],
        ['3 · Tanıtım videosu', '**Dropbox**, ürün hazır değilken videoyla bekleme listesini **5 binden 75 bine** çıkardı', 'Kayıt'],
        ['4 · Elle yapılan MVP', '**Zappos**\'un kurucusu mağazadaki ayakkabıları fotoğrafladı, sipariş gelince gidip satın aldı', 'Satın alma'],
        ['5 · Ön sipariş', 'Ürün çıkmadan ödeme isteyin (örn. Kickstarter)', '**Para**']]),
    TIP('Merdivende aşağı indikçe kanıt güçlenir. En güçlü kanıt **söz değil davranıştır**; en güçlü davranış da **ödeme yapmaktır**.'),
    P('**Müşteri görüşmesi**: iyi soru **geleceği değil, geçmiş davranışı** sorar. İnsanlar kibar olmak için fikrinizi beğendiğini söyler ama satın almayabilir.'),
    TB(['Yanıltan sorular', 'Gerçeği gösteren sorular'], [
        ['"Böyle bir uygulama kullanır mıydınız?"', '"Bu problemi en son ne zaman yaşadınız? Ne yaptınız?"'],
        ['"Ayda 100 TL öder miydiniz?"', '"Şu an bunu nasıl çözüyorsunuz? Ne kadar harcıyorsunuz?"'],
        ['"Fikrimi beğendiniz mi?"', '"Daha önce bir şey denediniz mi? Neden bıraktınız?"']]),
    P('**Hipotez kartı**: İnanıyoruz ki [segment] [problemi] yaşıyor ve [davranış] gösterir. Test için [deney] yapacağız. Ölçeceğimiz şey [metrik]. Haklıyız, eğer [metrik] [hedef]e ulaşırsa.'),
    TB(['Tuzak', 'Anlamı'], [
        ['**Onay yanlılığı**', 'Yalnızca sizi haklı çıkaran verileri görmek'],
        ['**Gösteriş metrikleri**', 'Beğeni, takipçi, indirme'],
        ['**Hedefi sonradan koymak**', 'Başarı ölçütü deneyden **önce** yazılır'],
        ['**Herkesi hedeflemek**', 'Herkes için doğrulanan şey, kimse için doğrulanmamıştır']]),
    {'t': 'p', 'text': '**Örnek vaka: EcoHabit** — çevre dostu ve sıfır atıklı temel ürünleri her ay kapıya getiren bir **abonelik** hizmeti.'},
    TB(['Adım', 'EcoHabit\'te karşılığı'], [
        ['1 · Pazar büyüklüğü', 'TAM 150 milyar $ → SAM 30 milyar $ (%20) → SOM 1,5 milyar $ (%5). Oranlar birer varsayım'],
        ['2 · İdeal müşteri', 'Ava Green, 28, dijital pazarlama uzmanı: çevreye duyarlı, zamanı kısıtlı, şeffaf markaları seçiyor'],
        ['3 · Zorluklar', 'Tedarik ve maliyet, lojistik, müşteri eğitimi, rekabet'],
        ['4 · Pazara uyum', 'Kişiselleştirilebilen kutular; küçük, orta ve büyük boy'],
        ['5 · Eylem planı', 'Toplu alım, verimli lojistik, müşteri eğitimi, topluluk ve hizmetle farklılaşma'],
        ['Doğrulama planı', 'Varsayım: şehirli profesyoneller abonelik başlatır. Deney: "Ön sipariş ver" butonlu açılış sayfası. Metrik: ön sipariş oranı. Başarı ölçütü: ziyaretçilerin **en az %5**\'i. Altında kalırsa segment ya da fiyat değiştirilir']]),
)

# ----------------------------------------------------------------------- 9
topic('pitch', 'Girişim sunumu (pitch)', 'Bölüm 8',
    P('**Her pitch bir sunumdur, ama her sunum bir pitch değildir.** Sunum bilgi aktarır; pitch **ikna eder** ve **bir sonraki görüşmeyi kazanmayı** hedefler.'),
    P('Yatırımcı **beş soruya** cevap arar: Problem gerçek mi? Pazar yeterince büyük mü? Neden siz? Neden şimdi? Kanıt var mı?'),
    TIP('**One-liner formülü**: [Hedef müşteri] için, [problem] yaşayanlara, [ürün adı] bir [kategori]dir ve [temel fayda] sağlar. [Ana rakip]ten farklı olarak, [temel farkımız].'),
    P('Örnek: "Çevreyi önemseyen ama zamanı olmayan şehirliler için EcoHabit, sıfır atık ev ve bakım ürünlerini her ay kapıya getiren kişiselleştirilmiş bir abonelik. Standart kutuların aksine, içeriği sizin alışkanlıklarınıza göre seçiliyor."'),
    TB(['Bölüm', 'Ne anlatır?', 'Güçlü örnek', 'Zayıf örnek'], [
        ['1 · Problem', 'Müşterinin acısını, bir kişi ve rakamla', '"Ayşe her ay 3 saatini…"', '"İnsanlar zorlanıyor."'],
        ['2 · Çözüm', 'Müşterinin hayatında ne değişiyor', 'Önce-sonra, kısa demo', 'Özellik listesi'],
        ['3 · Neden şimdi?', 'Fikri bugün mümkün kılan değişim', 'Yeni teknoloji, yasa, alışkanlık', '"Trend bu yönde."'],
        ['4 · Pazar', 'TAM, SAM, SOM', '"12.000 kafe × 300 $"', '"Pazarın %1\'ini alsak…"'],
        ['5 · Rekabet', 'Rakipler ve fark', 'Konumlandırma haritası', '"Rakibimiz yok."'],
        ['6 · İş modeli', 'Kim, neye, ne kadar ödüyor', 'Fiyat + birim ekonomisi', '"Reklamdan kazanırız."'],
        ['7 · Kanıt', 'İşe yaradığının en güçlü işareti', 'Ön kayıt, pilot, ilk satış', '"Herkes çok beğendi."'],
        ['8 · Ekip', 'Neden en iyi bu ekip çözer', 'Rol + ilgili deneyim', 'Sadece isim'],
        ['9 · Talep', 'Ne kadar, ne için, hangi hedefe', '"250 bin $ ile 18 ayda 5.000 abone"', 'Sadece toplam tutar'],
        ['10 · Kapanış', 'Vizyon ve net çağrı', 'Açılıştaki hikâyeye dönüş', '"Sorunuz var mı?"']]),
    UL('**Hikâye akışı**: kahraman (**müşteri**) → engel (problem) → rehber (**ürününüz**) → dönüşüm (sonuç). Kahraman siz değil, **müşterinizdir**.',
       '**10 / 20 / 30 kuralı** (Guy Kawasaki): en fazla **10 slayt**, **20 dakika**, en az **30 punto**. Üç dakikalık pitch için 8–10 slayt yeterlidir.',
       '**Slayt başına tek fikir**; başlık bir konu adı değil, **mesaj cümlesi** olmalı. Her rakamın kaynağı gösterilir.'),
    P('**Vaka: Airbnb** — 2008\'deki ilk pitch dosyası sadeydi: problem, çözüm, pazar, **%10 komisyon** ve **500 bin $** talep. Kanıtı zayıftı ve pek çok yatırımcı bu turu **reddetti**. Net bir pitch garanti değildir, ama doğru yatırımcıya ulaştığında işini yapar.'),
    UL('**Açılış**: ilk **15 saniyede** bir rakam, soru ya da hikâye.',
       '**Beden dili**: slayta değil **jüriye** bakın. Sözünüz ile ses ve bedeniniz çelişirse dinleyici **ses ve bedeninize** inanır.',
       '**"%55 beden, %38 ses, %7 kelime" yanılgısı**: Mehrabian\'ın deneyleri yalnızca **duygu ve tutum** aktarımını ölçtü; her konuşmaya genellenemez.',
       '**Heyecan**: bastırmak yerine enerjiye çevirin; en az **10 kez kronometreyle** prova.',
       '**Cevap formülü**: doğrudan cevap → kanıt → pitch\'in ana mesajına köprü. Bilmiyorsanız: **"Henüz test etmedik, şöyle test edeceğiz."**'),
)

# ----------------------------------------------------------------------- 10
topic('design', 'Design Thinking (tasarım odaklı düşünme)', 'Bölüm 9',
    P('**Design Thinking**: insanların **gerçek ihtiyaçlarını merkeze alarak** yaratıcı ve uygulanabilir çözümler geliştiren, **deneyerek ilerleyen** bir yenilik yaklaşımıdır. Yalnızca görsel tasarım değildir ve yalnızca tasarımcılar için değildir.'),
    TRAP('Süreç **doğrusal değil döngüseldir**. Test sizi empatiye ya da tanımlamaya geri götürebilir; bu başarısızlık değil, **sürecin kendisidir**.'),
    TB(['Aşama', 'Amaç', 'Araçlar', 'Pitch\'teki karşılığı'], [
        ['1 · Empati', 'Kullanıcıyı anlamak', 'Görüşme, gözlem, empati haritası, yolculuk haritası', 'Problem slaytı'],
        ['2 · Tanımla', 'Asıl problemi netleştirmek', 'Bakış açısı (**POV**) cümlesi, "**Nasıl yapabiliriz?**" soruları', 'One-liner'],
        ['3 · Fikir üret', 'Önce **çok**, sonra **iyi** fikir', 'Beyin fırtınası, **Crazy 8s**, **SCAMPER**', 'Çözüm ve fark'],
        ['4 · Prototip', 'Hızlı ve ucuza denemek', 'Kâğıt prototip, dijital taslak, maket, rol yapma', 'Demo'],
        ['5 · Test', 'Doğrulamaktan çok **öğrenmek**', 'Konuşmadan izleme, açık uçlu sorular', 'Kanıt slaytı']]),
    TIP('**POV cümlesi**: [Kullanıcı], [ihtiyaç]\'a ihtiyaç duyuyor, çünkü [içgörü]. Örnek: "Yoğun çalışan bir anne, haftalık yemek planını kolayca yapmaya ihtiyaç duyuyor, çünkü sağlıklı beslenmek istiyor ama buna vakit ayıramıyor."'),
    TB(['Vaka', 'Ne oldu?', 'Ders'], [
        ['**Airbnb (2009)**', 'New York\'ta ilanlar ilgi görmüyordu; kurucular ev sahiplerini ziyaret edip fotoğrafların kötü olduğunu gördü, evleri kendileri fotoğrafladı; haftalık gelir kısa sürede ikiye katlandı', 'Veri **ne** olduğunu, kullanıcı **neden** olduğunu söyler'],
        ['**IDEO (1999)**', 'Alışveriş arabasını **beş günde** yeniden tasarladı', 'Farklı disiplinlerden ekip, sahada gözlem, hızlı prototip'],
        ['**IBM (2013 sonrası)**', 'Yöntemi kurum geneline yaydı', 'Gerçek kullanıcıları sürece kattı']]),
    TB(['Design Thinking', 'Geleneksel yaklaşım'], [
        ['Kullanıcı merkezli', 'Şirketin iç bakış açısı merkezli'],
        ['Döngüsel ve esnek', 'Doğrusal ve katı plan'],
        ['**Erken ve ucuz** başarısızlık', 'Geç ve pahalı başarısızlık'],
        ['Test ile doğrulama', 'Varsayımla ilerleme']]),
)

TRAPS = [
    {'t': 'Her buluş inovasyon değildir; **değer yaratması** (müşterinin ödeme yapması) gerekir. Her girişim de inovatif olmak zorunda değildir.', 'topic': 'temel'},
    {'t': '**MVP** hipotez test etmek için en az çabayla çıkarılan sürümdür; **pivot** geri bildirime göre stratejide temel değişikliktir.', 'topic': 'temel'},
    {'t': 'CB Insights (2021, 111 girişim): kapananların **%35**\'i "**pazar ihtiyacı yoktu**" dedi.', 'topic': 'problem'},
    {'t': 'Sonuç (his) ≠ problem tanımı. Formül: **[Kim] + [ne yaşıyor] + [neden] → [olumsuz sonuç]**. Çözüm problemin içine gizlenmez.', 'topic': 'problem'},
    {'t': '5 Neden\'de cevapların hangisinin **doğrulanmış**, hangisinin **hipotez** olduğu işaretlenir.', 'topic': 'problem'},
    {'t': 'SDG: BM, **2030**, **17 hedef**. 2025 raporu: yalnızca **%35** yolunda, **%18** 2015\'in gerisinde.', 'topic': 'sdg'},
    {'t': 'Hacker = ürün/teknik, **Hustler** = müşteri/satış, **Hipster** = tasarım/deneyim, Kaptan = plan/koordinasyon.', 'topic': 'sdg'},
    {'t': 'Yalın Kanvas **9 kutu**: önce Müşteri Segmentleri + Problem (1), en son **Haksız Avantaj** (7). Amacı plan değil, **varsayımları test etmek**.', 'topic': 'kanvas'},
    {'t': 'UVP özellik listesi değildir: özellik ürünün **ne yaptığını**, değer müşterinin **ne kazandığını** anlatır.', 'topic': 'kanvas'},
    {'t': 'CAC = harcama ÷ yeni müşteri; LTV = müşterinin bıraktığı toplam **kâr**. **LTV ÷ CAC < 3** ise kanal pahalı ya da müşteri kısa kalıyor.', 'topic': 'gelir'},
    {'t': 'İndirme, takipçi, beğeni **gösteriş metriği**dir. "İlk biz yaptık", "daha ucuzuz" **haksız avantaj sayılmaz**.', 'topic': 'gelir'},
    {'t': '**TAM > SAM > SOM**. Top-down büyük rakamı yüzdelerle daraltır (iyimser); bottom-up müşteri × fiyat × sıklıkla kurulur (gerçekçi).', 'topic': 'pazar'},
    {'t': '**Doğrudan** rakip aynı yöntem, **dolaylı** farklı yöntem, **ikame** başka ürün/davranış, **potansiyel** henüz pazarda değil.', 'topic': 'rekabet'},
    {'t': 'SWOT\'ta güçlü/zayıf **iç**, fırsat/tehdit **dış** faktördür. Mavi okyanus ERRC: **ortadan kaldır, azalt, artır, yarat**.', 'topic': 'rekabet'},
    {'t': 'Önce **en riskli** varsayım ("İsteniyor mu?") test edilir. En güçlü kanıt **ödemedir** (ön sipariş).', 'topic': 'valid'},
    {'t': 'Müşteri görüşmesinde **geçmiş davranışı** sor, geleceği ("kullanır mıydınız?") sorma. Başarı ölçütü deneyden **önce** yazılır.', 'topic': 'valid'},
    {'t': 'Pitch ikna eder ve **bir sonraki görüşmeyi** hedefler. 10/20/30: **10 slayt, 20 dakika, 30 punto**. Kahraman **müşteridir**.', 'topic': 'pitch'},
    {'t': '"%55 beden, %38 ses, %7 kelime" bir **yanılgıdır**: Mehrabian yalnızca duygu ve tutum aktarımını ölçtü.', 'topic': 'pitch'},
    {'t': 'Design Thinking **döngüseldir**: empati → tanımla → fikir üret → prototip → test; testten geri dönmek başarısızlık değildir.', 'topic': 'design'},
]

TOPIC_RULES = {
    'temel': 'Girişimcilik: fırsatı fark edip kaynakları birleştirerek değer yaratan iş kurmak. İnovasyon: fikri müşterinin ödeme yapacağı ürüne dönüştürmek. MVP: hipotezi test eden en temel sürüm. Pivot: geri bildirime göre stratejide temel değişiklik.',
    'problem': 'Problem tanımı = kim + ne yaşıyor + neden → olumsuz sonuç. Tek cümle tek problem, duygusal ve genel ifade yok, çözüm gizlenmez. 5 Neden ile kök nedene inilir; hipotezler işaretlenir.',
    'sdg': 'BM\'nin 2030 için 17 hedefi; geride kalan her hedef bir problem, yani pazar. SDG\'ye hizmet tek başına yetmez; iş modeli ve nakit akışı da sürdürülebilir olmalı. Hacker teknik, Hustler müşteri, Hipster tasarım, Kaptan koordinasyon.',
    'kanvas': 'İş modeli değerin nasıl yaratılıp sunulduğunu ve yakalandığını anlatır. Yalın Kanvas 9 kutu, sıra: 1 müşteri + problem, 2 UVP, 3 çözüm, 4 kanallar, 5 gelir + maliyet, 6 kilit metrikler, 7 haksız avantaj. UVP müşterinin kazancını anlatır.',
    'gelir': 'Abonelik düzenli gelir, freemium temel ücretsiz, komisyon işlem başı pay, ön sipariş nakit + talep kanıtı. CAC edinme maliyeti, LTV müşterinin toplam kârı; LTV/CAC en az 3. Davranış metrikleri ölçülür, gösteriş metrikleri değil.',
    'pazar': 'TAM en büyük teorik pazar, SAM hedeflenen daraltılmış segment, SOM gerçekçi kazanılabilecek pay. Top-down yüzdelerle daraltır, bottom-up müşteri × fiyat × sıklık. ARPU = gelir / kullanıcı, CAGR = bileşik yıllık büyüme.',
    'rekabet': 'Rakip yoksa pazar da yoktur. Doğrudan aynı yöntem, dolaylı farklı yöntem, ikame başka ürün/davranış, potansiyel henüz yok. SWOT iç/dış, Porter 5 güç, Mavi Okyanus yeni pazar (ERRC). Maliyet liderliği, farklılaşma, odaklanma.',
    'valid': 'Varsayım → deney → ölçüm → karar. Önce en riskli varsayım (İsteniyor mu?). Yap-Ölç-Öğren (Eric Ries). Merdiven: görüşme (söz) → açılış sayfası/video (kayıt) → elle MVP (satın alma) → ön sipariş (para). Geçmiş davranışı sor.',
    'pitch': 'Pitch ikna eder, bir sonraki görüşmeyi hedefler. 10 bölüm: problem, çözüm, neden şimdi, pazar, rekabet, iş modeli, kanıt, ekip, talep, kapanış. 10/20/30 kuralı. Kahraman müşteri. Cevap: doğrudan cevap → kanıt → ana mesaja köprü.',
    'design': 'Kullanıcı merkezli, deneyerek ilerleyen, döngüsel süreç: empati, tanımla (POV), fikir üret (çok sonra iyi), prototip (hızlı, ucuz), test (öğrenmek). Erken ve ucuz başarısızlık.',
}
