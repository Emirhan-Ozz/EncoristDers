"""MTOI225 Girişimcilik soru havuzu (200 soru). İlk şık (a=0) doğru cevaptır; build sırasında şıklar karıştırılır.
Kaynak: dönem sonu çalışma notu. Hesap soruları (CAC, LTV, ARPU, TAM/SAM/SOM) build.py içinde ayrıca hesaplanıp kontrol edilir."""

Q = []
CUR = {'t': None}
def topic(t): CUR['t'] = t

def mc(q, opts, exp, why=None, calc=None):
    d = {'type': 'mc', 'topic': CUR['t'], 'q': q, 'opts': list(opts), 'a': 0, 'exp': exp, 'chk': {'calc': calc}}
    if why: d['why'] = why
    Q.append(d)
    return d

def match(q, pairs, exp):
    d = {'type': 'match', 'topic': CUR['t'], 'q': q, 'pairs': [list(p) for p in pairs], 'exp': exp, 'chk': {}}
    Q.append(d)
    return d

# ===================================================================== 1. Temel kavramlar (16)
topic('temel')
mc('Notlara göre girişimcilik en doğru hangisiyle tanımlanır?',
   ['Bir fırsatı fark edip kaynakları bir araya getirerek değer yaratan yeni bir iş ya da çözüm geliştirme süreci',
    'Bir buluşun patentini alıp lisanslama süreci', 'Var olan bir şirkette yöneticilik yapma süreci',
    'Yatırımcılardan para toplayıp hisse satma süreci', 'Yalnızca teknoloji alanında yeni bir ürün icat etme süreci'],
   'Girişimcilik fırsat + kaynakları bir araya getirme + değer yaratma üçlüsüdür; teknolojiyle ya da buluşla sınırlı değildir.')
mc('İnovasyonun nottaki tanımı hangisidir?',
   ['Bir fikrin veya buluşun, müşterinin ödeme yapacağı bir ürün ya da hizmete dönüştürülmesi', 'Daha önce hiç düşünülmemiş bir fikrin ortaya atılması',
    'Bir ürünün maliyetinin düşürülmesi', 'Yeni bir şirketin resmî olarak kurulması', 'Bir ürünün yeni bir ülkede satılmaya başlanması'],
   'İnovasyon fikrin kendisi değil, onun değere (ödeme yapılan ürün/hizmet) dönüşmesidir.')
mc('Bir buluşun inovasyon sayılması için ne gerekir?',
   ['Ticari ya da toplumsal bir değer yaratması', 'Patentinin alınmış olması', 'Yüksek teknoloji içermesi',
    'Büyük bir şirket tarafından geliştirilmesi', 'Dünyada ilk kez yapılmış olması'],
   'Notta: her buluş inovasyon değildir; ticari ya da toplumsal bir değer yaratması gerekir.')
mc('Atık kahve telvesinden mantar yetiştirmek nottaki tabloda neye örnek verilmiştir?',
   ['İnovasyona: atık bir girdiyi yeni bir değere dönüştürüyor', 'Yalnızca girişimciliğe: yenilik içermiyor',
    'Pivota: iş stratejisi değişiyor', 'Ölçeklenebilirliğe: kaynak ekleyerek büyüyor', 'Maliyet liderliğine: pazarın en ucuzu oluyor'],
   'Tabloda inovasyon örneği: atık telveden değer yaratmak.')
mc('Mahallede standart bir kafe açan kişi için hangisi doğrudur?',
   ['Girişimcilik yapmıştır ama inovasyon yapmış olmayabilir', 'İnovasyon yapmıştır ama girişimci değildir',
    'Ne girişimcidir ne de inovasyon yapmıştır', 'Bir startup kurmuştur', 'Bir pivot gerçekleştirmiştir'],
   'Her girişim inovatif olmak zorunda değildir: standart kafe yeni bir iştir ama yenilik içermeyebilir.')
mc('Büyük bir beyaz eşya şirketi mevcut buzdolabına satışları artıran yeni bir özellik ekledi. Bu durum için hangisi doğrudur?',
   ['İnovasyondur ama yeni bir girişim doğurmamıştır', 'Girişimciliktir ama inovasyon değildir', 'Bir startup kurulmuştur',
    'Bir MVP\'dir', 'Değer yaratmadığı için inovasyon sayılmaz'],
   'Her inovasyon yeni bir girişim doğurmaz: var olan şirket içinde de değer yaratan yenilik inovasyondur.')
mc('Girişimcilik ile inovasyon ilişkisi için hangisi doğrudur?',
   ['Her girişim inovatif olmak zorunda değildir', 'Her inovasyon mutlaka yeni bir şirket kurulmasıyla sonuçlanır',
    'Girişimcilik ve inovasyon aynı kavramdır', 'İnovasyon olmadan girişim kurulamaz', 'Girişimcilik yalnızca büyük şirketlerde olur'],
   'Tablo: her girişim inovatif değildir, her inovasyon da yeni girişim doğurmaz.')
mc('MVP (Minimum Uygulanabilir Ürün) için hangisi doğrudur?',
   ['Hipotezleri test etmek için en az çabayla pazara sunulabilen en temel sürümdür', 'Bütün özellikleri tamamlanmış ilk sürümdür',
    'Yalnızca yatırımcılara gösterilen bir sunumdur', 'Ürünün en pahalı premium sürümüdür', 'Rakiplerden kopyalanan özelliklerin listesidir'],
   'MVP bir öğrenme aracıdır: en az çabayla, hipotez test etmek için.')
mc('Bir uygulama önce öğrencilere satılmak üzere tasarlandı. Kullanıcı geri bildirimleri ödeme yapanların aslında şirketler olduğunu gösterince ekip hedef müşteriyi şirketler olarak değiştirdi. Bu karara ne denir?',
   ['Pivot', 'Ölçeklenebilirlik', 'MVP', 'Pitch', 'Freemium'],
   'Pivot: pazar geri bildirimine dayanarak iş stratejisinde yapılan temel değişiklik.')
mc('Bir girişim kullanıcı sayısı on katına çıktığında birkaç sunucu ekleyerek aynı hizmeti sorunsuz sürdürebiliyor. Bu, girişimin hangi özelliğini gösterir?',
   ['Ölçeklenebilirlik', 'Pivot yeteneği', 'İnovasyon', 'Haksız avantaj', 'Ağ etkisi'],
   'Ölçeklenebilirlik: kaynak ekleyerek büyüyebilme ve artan işle başa çıkabilme yeteneği.')
mc('Notlardaki jargona göre "startup" hangisidir?',
   ['Benzersiz bir ürün ya da hizmeti geliştirip pazara sunmak için kurulan, genellikle küçük ve yeni işletme', 'Belirli bir bölgede faaliyet gösteren her türlü küçük esnaf',
    'Borsada işlem gören büyük teknoloji şirketi', 'Devlet tarafından kurulan araştırma merkezi', 'Bir şirketin yeni açtığı şube'],
   'Startup tanımında "benzersiz ürün/hizmet" ve "pazara sunmak" vurgusu vardır.')
mc('"Pitch" kavramının amacı en çok hangisidir?',
   ['Genellikle yatırım almak için yatırımcıya ya da jüriye ikna edici bir sunum yapmak', 'Ekip içinde haftalık durum raporu vermek',
    'Ürünün kullanım kılavuzunu hazırlamak', 'Müşteri şikâyetlerini kayıt altına almak', 'Rakiplerin fiyatlarını listelemek'],
   'Pitch ikna edici bir sunumdur ve çoğu zaman yatırım içindir.')
mc('Ürünü ilk kullanmaya ya da satın almaya istekli müşteri grubuna ne denir?',
   ['Erken benimseyen', 'Hedef pazar', 'İkame müşteri', 'Potansiyel rakip', 'Sadık müşteri'],
   'Erken benimseyenler (early adopters) Yalın Kanvas\'ın müşteri segmenti kutusunda da sorulur.')
mc('"Deneyle doğrulanması ya da çürütülmesi gereken varsayım" hangi kavramın tanımıdır?',
   ['Hipotez', 'Vizyon', 'Kanıt', 'Strateji', 'Metrik'],
   'Hipotez test edilir; sonuçta doğrulanır ya da çürütülür.')
mc('Aşağıdakilerden hangisi girişimcilik tanımının öğelerinden biri değildir?',
   ['Bir buluşun patentle korunmuş olması', 'Bir fırsatı fark etmek', 'Kaynakları bir araya getirmek', 'Değer yaratmak', 'Yeni bir iş ya da çözüm geliştirmek'],
   'Patent tanımın parçası değildir; ancak haksız avantaj olabilir.')
match('Kavramları tanımlarıyla eşleştir.', [
    ('MVP', 'Hipotez test etmek için en temel sürüm'),
    ('Pivot', 'Geri bildirimle stratejide temel değişiklik'),
    ('Ölçeklenebilirlik', 'Kaynak ekleyerek büyüyebilme yeteneği'),
    ('Pitch', 'Yatırımcıya ya da jüriye ikna edici sunum')],
   'Bölüm 1.2 temel jargon.')

# ===================================================================== 2. Problem tanımlama (20)
topic('problem')
mc('CB Insights\'ın kapanan girişimleri incelediği 2021 analizinde girişimlerin %35’inin belirttiği kapanma nedeni hangisidir?',
   ['Pazar ihtiyacı yoktu', 'Ekip içinde anlaşmazlık çıktı', 'Rakipler daha ucuzdu', 'Yasal düzenlemeler engelledi', 'Ürün teknik olarak çalışmadı'],
   'Girişimlerin %35\'i "pazar ihtiyacı yoktu" dedi: çözdükleri problem ödeme yapılacak kadar gerçek ya da büyük değildi.')
mc('CB Insights 2021 analizinde girişimlerin yüzde kaçı "pazar ihtiyacı yoktu" cevabını vermiştir?',
   ['%35', '%18', '%10', '%55', '%70'],
   '111 girişimden %35\'i. (%18 ve %35 SDG raporunda da geçer; karıştırma.)')
mc('"Pazar ihtiyacı yoktu" cevabı aslında neyi anlatır?',
   ['Girişim bir çözüm üretti ama çözdüğü problem insanların ödeme yapacağı kadar gerçek ya da büyük değildi', 'Ürün çok pahalıydı',
    'Pazarlama bütçesi yetersizdi', 'Ürün kopyalandı', 'Ekip yeterince çalışmadı'],
   'Problem doğru tanımlanmadığı için çözüm karşılık bulmadı.')
mc('Probleme "açık zihniyetle" yaklaşmaya örnek hangisidir?',
   ['"Ahmet\'in kabul etmemesinin nedeni ne olabilir?"', '"Ahmet bunu asla kabul etmez."', '"Bu iş zaten olmaz."',
    '"Biz haklıyız, müşteri anlamıyor."', '"Daha önce denendi, yürümedi."'],
   'Sabit zihniyet kapıyı kapatır; neden sorusu çözüme alan açar.')
mc('Sonuç (his) ile problem tanımı arasındaki fark nedir?',
   ['Sonuç yalnızca ne hissettiğimizi anlatır; problem tanımı kimin, neyi, neden yaşadığını söyler', 'Sonuç daha uzun, problem tanımı daha kısa yazılır',
    'Sonuç rakamla, problem tanımı sözle anlatılır', 'İkisi aynı şeydir, yalnızca adları farklıdır', 'Sonuç çözümü, problem tanımı ise rakibi anlatır'],
   'En sık hata sonucu problem sanmaktır; sonuç çözüm yolu göstermez.')
mc('Aşağıdakilerden hangisi nottaki kurallara uygun bir problem tanımıdır?',
   ['İş arayan yeni mezunlar bir ilanın gerçek olup olmadığını ayırt edemiyor; bu yüzden kişisel verilerini ve paralarını dolandırıcılara kaptırıyor.',
    'LinkedIn\'de çok sahte ilan var.', 'İnsanların sahte ilanları tespit eden bir uygulamaya ihtiyacı var.',
    'İnternet giderek güvensiz bir yer hâline geliyor.', 'Sahte ilanlar çok sinir bozucu!'],
   'Kim (yeni mezunlar) + ne yaşıyor (ayırt edemiyor) + olumsuz sonuç (veri ve para kaybı). Diğerleri sonuç, çözüm, genel ifade ya da duygudur.')
mc('Problem tanımı formülünün doğru sırası hangisidir?',
   ['[Kim] + [ne yaşıyor / neyi yapamıyor] + [neden] → [olumsuz sonuç]', '[Çözüm] + [fiyat] + [rakip] → [kâr]',
    '[Neden] + [kim] + [çözüm] → [sonuç]', '[Olumsuz sonuç] + [çözüm] → [müşteri]', '[Pazar] + [ürün] + [kanal] → [gelir]'],
   'Formülde çözüm yoktur; olumsuz sonuç en sonda yer alır.')
mc('"Kampüste otopark yok!" ifadesi neden iyi bir problem tanımı değildir?',
   ['Bir şikâyettir; duygusal kimliklendirme içerir, kimin ne yaşadığını ve sonucunu söylemez', 'Çok kısa olduğu için',
    'İçinde rakam olmadığı için', 'Kampüs bir pazar olmadığı için', 'İki problem birden içerdiği için'],
   'Kural: duygusal kimliklendirmeden kaçının. "Kampüste otopark yok" bir şikâyettir, tanım değildir.')
mc('"Ders kaydı çok zaman alıyor ve kampüste park yeri yok." cümlesi hangi kuralı ihlal eder?',
   ['Her cümlede tek problem yazılmalıdır', 'Çözüm problemin içine gizlenmemelidir', 'Olumsuz sonuç belirtilmelidir',
    'Rakip belirtilmelidir', 'Pazar büyüklüğü yazılmalıdır'],
   'Bu cümlede iki ayrı problem vardır.')
mc('"Faizler yükseliyor, yatırımlar düşüyor." ifadesi problem tanımı olarak neden zayıftır?',
   ['Genel bir açıklamadır; kimin problemi olduğunu söylemez', 'Çözümü içinde gizler', 'Duygusal bir şikâyettir',
    'Tek bir problem içerir', 'Rakam içermez'],
   'Kural: genel açıklamalardan kaçının.')
mc('"Yeterince reklam veremediğimiz için satışlar artmadı." cümlesindeki hata nedir?',
   ['Çözüm (reklam) problemin içine gizlenmiştir', 'Cümlede iki problem vardır', 'Olumsuz sonuç yazılmamıştır',
    'Kim olduğu çok net yazılmıştır', 'Duygusal bir ifade kullanılmıştır'],
   'Problem tanımı çözümü önceden varsaymamalıdır.')
mc('"Yeterince reklam veremediğimiz için satışlar artmadı" yerine sorulması gereken doğru soru hangisidir?',
   ['"Müşteriler bizi neden seçmiyor?"', '"Reklam bütçesini nasıl artırırız?"', '"Hangi reklam ajansıyla çalışmalıyız?"',
    '"Rakipler ne kadar reklam veriyor?"', '"Sosyal medyada kaç takipçimiz var?"'],
   'Doğru soru çözümü dayatmaz, nedeni arar.')
mc('Bir problem tanımına "Problem çözülmezse ne oluyor?" sorusunun cevabını eklemek hangi kuralı karşılar?',
   ['Olumsuz sonucu belirtmek', 'Her cümlede tek problem yazmak', 'Genel açıklamalardan kaçınmak',
    'Duygusal kimliklendirmeden kaçınmak', 'Çözümü problemin içine gizlememek'],
   'Olumsuz sonuç problemin neden önemli olduğunu gösterir.')
mc('5 Neden tekniğinin amacı nedir?',
   ['Art arda "Neden?" sorarak kök nedene ulaşmak', 'Bir ürün için beş farklı çözüm üretmek', 'Beş rakibi karşılaştırmak',
    'Yatırımcının beş sorusunu cevaplamak', 'Beş müşteriyle görüşme yapmak'],
   'Belirtiden kök probleme inmek için kullanılır.')
mc('5 Neden tekniği uygulanırken cevaplar ayrıca neye göre işaretlenir?',
   ['Doğrulanmış bilgi mi yoksa hipotez mi olduğuna', 'Hangi ekip üyesinin söylediğine', 'Ne kadar maliyetli olduğuna',
    'Hangi SDG\'ye ait olduğuna', 'Olumlu mu olumsuz mu olduğuna'],
   'Buzdolabı örneğinde son iki cevap "(hipotez)" olarak işaretlenmişti.')
mc('Nottaki buzdolabı örneğinde 5 Neden sonunda ulaşılan kök problem hangisidir?',
   ['Üreticilerin güncellemeleri güvenli ve kademeli dağıtacak bir süreci yok', 'Buzdolapları soğutmayı durdurdu',
    'Cihazlar çevrimdışı kaldı', 'Yiyecekler bozuldu', 'Ailelerin yedek buzdolabı yok'],
   'Diğerleri belirti ya da ara nedendir; kök problem süreç eksikliğidir.')
mc('Buzdolabı örneğindeki "Neden?" cevaplarından hangisi notta hipotez olarak işaretlenmiştir?',
   ['Test ve canlı sürümü ayıran kontrol yoktu ya da işlemedi', 'Bir yazılım güncellemesinden sonra cihazlar çevrimdışı kaldı',
    'Buzdolapları soğutmayı durdurdu', 'Yiyecekler bozuldu', 'Test aşamasındaki yazılım yanlışlıkla canlı cihazlara dağıtıldı'],
   'Son iki neden (kontrol yoktu; küçük grupta denenmedi) hipotezdir.')
mc('Yurtta kalan öğrencilerle ilgili aşağıdaki ifadelerden hangisi en iyi problem tanımıdır?',
   ['Akşam dersi olan yurt öğrencileri yemekhane 18.00\'de kapandığı için sıcak yemek bulamıyor; bu yüzden aç derse giriyor ya da pahalı dış siparişe para harcıyor.',
    'Yemekhane berbat!', 'Öğrencilerin gece açık bir yemek uygulamasına ihtiyacı var.', 'Üniversitelerde beslenme sorunu giderek büyüyor.',
    'Yemekhane erken kapanıyor ve yurt odaları çok küçük.'],
   'Kim + ne yaşıyor + neden + olumsuz sonuç tek cümlede. Diğerleri: şikâyet, gizli çözüm, genel ifade, iki problem.')
mc('Notlara göre "Neden önce problem?" sorusunun cevabı hangisidir?',
   ['Doğru çözümü bulmanın yolu problemi doğru tanımlamaktan geçer', 'Yatırımcılar yalnızca problemi dinler',
    'Problem yazmak çözüm yazmaktan daha kolaydır', 'Problem slaytı pitch\'in en uzun bölümüdür', 'Rakipler problemi bilmez'],
   'Bölüm 2.1\'in ana fikri.')
match('Zayıf problem ifadelerini ihlal ettikleri kuralla eşleştir.', [
    ('"Kampüste otopark yok!"', 'Duygusal kimliklendirme'),
    ('"Kayıt uzun sürüyor ve park yeri yok."', 'Bir cümlede iki problem'),
    ('"Ekonomi kötüye gidiyor."', 'Genel açıklama'),
    ('"Reklam azdı, satış artmadı."', 'Çözüm problemin içinde gizli')],
   'Bölüm 2.3 problem tanımlama kuralları.')

# ===================================================================== 3. SDG ve takım (20)
topic('sdg')
mc('Sürdürülebilir Kalkınma Hedefleri (SDG) için hangisi doğrudur?',
   ['Birleşmiş Milletler\'in 2030 için belirlediği 17 küresel hedeftir', 'Avrupa Birliği\'nin 2050 için belirlediği 10 hedeftir',
    'Dünya Bankası\'nın 2025 için belirlediği 12 hedeftir', 'OECD\'nin 2030 için belirlediği 7 hedeftir', 'BM\'nin 2015 için belirlediği 8 hedeftir'],
   'BM · 2030 · 17 hedef.')
mc('BM\'nin 2025 raporuna göre SDG hedeflerinin %18\'i için ne söylenmiştir?',
   ['2015\'in gerisinde kalmıştır', 'Tamamen ulaşılmıştır', 'Yolunda ya da ılımlı ilerlemektedir', 'Hedef listesinden çıkarılmıştır', 'Ölçülememiştir'],
   'Raporda hedeflerin yalnızca %35\'i yolunda ya da ılımlı ilerliyor; %18\'i 2015\'in gerisinde.')
mc('Notlara göre SDG\'ler girişimciyi neden ilgilendirir?',
   ['Geride kalan her hedef çözülmeyi bekleyen bir problem, dolayısıyla olası bir pazardır', 'Devlet SDG\'ye uyan her girişime ücretsiz kredi verir',
    'SDG\'ye uymayan şirketlerin kapanması zorunludur', 'SDG\'ler girişimcilere hazır iş modeli sunar', 'Yatırımcılar yalnızca SDG logosuna bakar'],
   '"Fikir aramayın, problem arayın."')
mc('Notlardaki "anahtar fikir" formülü hangisidir?',
   ['STARTUP = PROBLEM × ÇÖZÜM', 'STARTUP = FİKİR + SERMAYE', 'STARTUP = ÜRÜN × REKLAM', 'STARTUP = EKİP + OFİS', 'STARTUP = YATIRIM × ZAMAN'],
   'Başlangıç noktası fikir değil, problemdir.')
mc('Zeytin çekirdeğinden biyoplastik hammaddesi üreten girişim hangisidir?',
   ['Biolive', 'Evreka', 'Tarfin', 'Fazla Gıda', 'Climeworks'],
   'Biolive (SDG 12): petrol bazlı plastiğin doğada yüzlerce yıl kalması problemine çözüm.')
mc('Tarfin hangi probleme nasıl bir çözüm getirir?',
   ['Küçük çiftçinin tohum ve gübreye uygun koşullarla ulaşamamasına, tarım girdilerini vadeli finansmanla sunarak', 'Atık toplamanın maliyetine, belediyelere yazılım satarak',
    'Gıda israfına, fazla gıdayı ihtiyaç sahiplerine yönlendirerek', 'Plastik kirliliğine, biyoplastik üreterek', 'Karbon salımına, havadan karbon yakalayarak'],
   'Tarfin: SDG 1 ve 2.')
mc('Belediyeler ve atık şirketleri için yönetim yazılımı geliştiren girişim hangisidir?',
   ['Evreka', 'Biolive', 'Tarfin', 'Fazla Gıda', 'Ada Health'],
   'Evreka (SDG 11, 12): atık toplama süreçleri verimsiz ve maliyetli.')
mc('Satılamayan ama tüketilebilir gıdayı ihtiyaç sahiplerine yönlendiren Fazla Gıda hangi SDG\'lerle ilişkilendirilmiştir?',
   ['2 (Açlığa Son) ve 12 (Sorumlu Üretim ve Tüketim)', '3 (Sağlık) ve 6 (Temiz Su)', '7 (Temiz Enerji) ve 13 (İklim Eylemi)',
    '11 (Sürdürülebilir Şehirler) ve 16 (Barış)', '4 (Nitelikli Eğitim) ve 5 (Cinsiyet Eşitliği)'],
   'Problem gıda israfı ve açlık.')
mc('SDG 11 hangi hedeftir?',
   ['Sürdürülebilir Şehirler ve Topluluklar', 'İklim Eylemi', 'Sorumlu Üretim ve Tüketim', 'Sanayi, Yenilikçilik ve Altyapı', 'Eşitsizliklerin Azaltılması'],
   'Şehir içi ulaşım örneği (Lime/Bird) de SDG 11\'dir.')
mc('Karbon yakalama girişimi Climeworks hangi SDG ile ilişkilendirilmiştir?',
   ['13 · İklim Eylemi', '7 · Erişilebilir ve Temiz Enerji', '15 · Karasal Yaşam', '9 · Sanayi, Yenilikçilik ve Altyapı', '12 · Sorumlu Üretim ve Tüketim'],
   'Notta: İklim (SDG 13) → Climeworks sürdürüyor, Northvolt zorlandı.')
mc('"Aynı problem, farklı son" örneklerinden çıkarılan ders hangisidir?',
   ['Gerçek bir probleme ve bir SDG\'ye hizmet etmek tek başına yetmez; iş modeli, nakit akışı ve uygulama da sürdürülebilir olmalıdır',
    'SDG\'ye hizmet eden her girişim başarılı olur', 'Aynı problemi çözen ikinci girişim her zaman kaybeder',
    'Büyük problemler girişimler için uygun değildir', 'Başarının tek şartı erken pazara girmektir'],
   'Aynı problemi çözen girişimlerden biri sürdü, diğeri iflas etti.')
mc('Şehir içi ulaşım (SDG 11) örneğinde hangi eşleşme doğrudur?',
   ['Lime faaliyetini sürdürüyor; Bird 2023\'te ABD\'de iflas koruması başvurusu yaptı', 'Bird faaliyetini sürdürüyor; Lime 2023\'te iflas etti',
    'Lime ve Bird birleşti', 'Ada Health sürdürüyor; Bird çöktü', 'Northvolt sürdürüyor; Lime iflas etti'],
   'Aynı problem (şehir içi ulaşım), farklı son.')
mc('Nottaki örneklerden Northvolt için hangisi doğrudur?',
   ['İklim alanında, 2025\'te İsveç\'te iflas başvurusu yaptı', 'Doktora erişim alanında 2023\'te çöktü',
    'Şehir içi ulaşımda faaliyetini sürdürüyor', 'Atık yönetiminde Evreka\'nın rakibi', 'Zeytin çekirdeğinden biyoplastik üretiyor'],
   '2023\'te çöken Babylon Health (doktora erişim, SDG 3) idi.')
mc('Sürdürülebilirliği işletmeye yerleştirmenin ilk adımı hangisidir?',
   ['Anla ve seç: faaliyet alanıyla en ilişkili SDG\'leri belirlemek ve mevcut etkiyi analiz etmek', 'Ölç, raporla, iyileştir',
    'Tedarik zincirini değiştirmek', 'Kurumsal reklam kampanyası başlatmak', 'Karbon azaltım hedefi koymak'],
   'Sıra: anla ve seç → hedef koy → uygula → ölç, raporla, iyileştir.')
mc('"Hedef koy" adımında belirlenen hedefler nasıl olmalıdır?',
   ['Karbon azaltımı ya da enerji verimliliği gibi ölçülebilir hedefler', 'Genel ve ilham verici sloganlar',
    'Yalnızca reklamda kullanılacak hedefler', 'Rakiplerin hedeflerinin aynısı', 'Ölçülmesi gerekmeyen niyetler'],
   'Ölçülemeyen hedef raporlanamaz ve iyileştirilemez.')
mc('Notlardaki kurumsal sürdürülebilirlik örneklerinden IKEA hangi yaklaşımla anılmıştır?',
   ['Döngüsel ekonomi', 'Sürdürülebilir tarım', 'Move to Zero', 'Karbon yakalama', 'Biyoplastik üretimi'],
   'Nestlé: sürdürülebilir tarım; Nike: Move to Zero.')
mc('Takımda müşteriyle konuşan, fikri müşteride doğrulayan ve satış yapan rol hangisidir?',
   ['Hustler', 'Hacker', 'Hipster', 'Kaptan', 'Mentor'],
   'Hustler pazar ve müşteri tarafıdır.')
mc('Takımda kullanıcı deneyimini ve sunumu tasarlayan rol hangisidir?',
   ['Hipster', 'Hustler', 'Hacker', 'Kaptan', 'Yatırımcı'],
   'Hipster tasarım ve deneyim tarafıdır.')
mc('Çözümün teknik olarak nasıl çalışacağını kurgulayan takım üyesi hangi rolü üstlenir?',
   ['Hacker', 'Hipster', 'Hustler', 'Kaptan', 'Pitch sunucusu'],
   'Hacker ürün ve teknik taraftır. Takvim ve teslimleri takip eden ise Kaptan\'dır.')
match('SDG numaralarını hedeflerle eşleştir.', [
    ('SDG 3', 'Sağlık ve Kaliteli Yaşam'),
    ('SDG 7', 'Erişilebilir ve Temiz Enerji'),
    ('SDG 12', 'Sorumlu Üretim ve Tüketim'),
    ('SDG 14', 'Sudaki Yaşam')],
   '17 hedefin tamamı Genel Tekrar\'daki tabloda.')

# ===================================================================== 4. İş modeli ve Yalın Kanvas (22)
topic('kanvas')
mc('İş modeli neyi açıklayan sistemdir?',
   ['Bir işletmenin hedef kitlesi için nasıl değer yarattığını, sunduğunu ve yakaladığını', 'Şirketin organizasyon şemasını',
    'Ürünün teknik çizimlerini', 'Şirketin hukuki yapısını ve ortaklık oranlarını', 'Yalnızca ürünün satış fiyatını'],
   'Değer yaratma, sunma ve yakalama.')
mc('İş modeli tanımında "değeri yakalamak" ne anlama gelir?',
   ['Yaratılan değeri gelire dönüştürmek', 'Rakibin müşterisini almak', 'Ürünün fotoğrafını çekmek', 'Patent almak', 'Müşteriyi anketle ölçmek'],
   'Notta: yakaladığını (gelire dönüştürdüğünü).')
mc('"Öğrenciler için akıllı not uygulaması" fikri için aşağıdakilerden hangisi bir iş modeli sorusu değildir?',
   ['Uygulamanın logosu hangi renkte olmalı?', 'Kim kullanacak?', 'Mevcut çözümler neden yetmiyor?', 'Nasıl para kazanacak?', 'Neden bunu tercih edecekler?'],
   'İş modeli fikrin nasıl çalışacağını sorar; görsel tercihler değil.')
mc('Yalın Kanvas\'ın asıl amacı nedir?',
   ['Varsayımları görünür kılıp test etmek', 'Bankaya sunulacak 50 sayfalık plan yazmak', 'Şirketin muhasebe kayıtlarını tutmak',
    'Çalışanların performansını ölçmek', 'Ürünün tasarımını çizmek'],
   'Tek sayfa, dokuz kutu; amaç plan yazmak değil test etmek.')
mc('Kanvasta "İnsanların uygulamaya ihtiyacı var" yazmak hangi sık hataya örnektir?',
   ['Problemi çözüm gibi yazmak', 'Hedef kitleyi çok geniş yazmak', 'Mevcut alternatifleri rakip saymamak',
    'Gelir modelini geçiştirmek', 'Haksız avantajı abartmak'],
   'Problem kutusuna çözüm yazılmış.')
mc('Yalın Kanvas\'ta ilk doldurulan (1 numaralı) kutular hangileridir?',
   ['Müşteri Segmentleri ve Problem', 'Gelir Akışları ve Maliyet Yapısı', 'Çözüm ve Kanallar', 'Benzersiz Değer Önerisi ve Haksız Avantaj', 'Kilit Metrikler ve Çözüm'],
   'Önce kimin hangi problemi yaşadığı yazılır.')
mc('Yalın Kanvas\'ta en son (7 numara) doldurulan kutu hangisidir?',
   ['Haksız Avantaj', 'Kilit Metrikler', 'Gelir Akışları', 'Kanallar', 'Çözüm'],
   'Kolayca kopyalanamayan avantaj en sona bırakılır.')
mc('Yalın Kanvas\'ta Gelir Akışları ile aynı sıra numarasını (5) taşıyan kutu hangisidir?',
   ['Maliyet Yapısı', 'Kanallar', 'Kilit Metrikler', 'Çözüm', 'Müşteri Segmentleri'],
   'Gelir ve maliyet birlikte düşünülür.')
mc('Nottaki Uber örneğinde müşteri segmenti nasıl tanımlanmıştır?',
   ['Sürücü ve yolcu (iki taraflı platform)', 'Yalnızca yolcular', 'Taksi şirketleri', 'Belediyeler', '18–65 yaş arası herkes'],
   'Uber iki tarafı buluşturan bir platformdur.')
mc('Uber örneğinde Problem kutusuna "bugün nasıl çözülüyor?" sorusunun cevabı olarak hangi alternatifler yazılmıştır?',
   ['Geleneksel taksi ve toplu taşıma', 'Araç kiralama şirketleri ve havayolları', 'Bisiklet ve scooter', 'Sosyal medya ve reklam', 'GPS ve harita uygulamaları'],
   'Problem: taksi bulmak zor, fiyat belirsiz.')
mc('"GPS takibi, acil durum düğmesi, telefon numarasını gizleme" Uber kanvasında hangi kutuya yazılır?',
   ['Çözüm', 'Benzersiz Değer Önerisi', 'Kanallar', 'Haksız Avantaj', 'Kilit Metrikler'],
   'Çözüm kutusu: her problem için çözüm ne?')
mc('"Müşteri sizi nasıl keşfeder, satın alır ve geri gelir?" sorusu hangi kanvas kutusuna aittir?',
   ['Kanallar', 'Müşteri Segmentleri', 'Gelir Akışları', 'Problem', 'Çözüm'],
   'Uber: doğrudan (uygulama, web), dolaylı (sosyal medya, reklam).')
mc('Nottaki Uber örneğine göre aşağıdakilerden hangisi bir kilit metriktir?',
   ['Tekrar yolculuk oranı', 'Uygulamanın indirilme sayısı', 'Instagram takipçi sayısı', 'Ofis sayısı', 'Reklam afişi sayısı'],
   'Uber kilit metrikleri: haftalık yolculuk, bekleme süresi, tekrar yolculuk oranı. İndirme ve takipçi gösteriş metriğidir.')
mc('Uber\'in haksız avantajı nottaki kanvasta nasıl açıklanmıştır?',
   ['Ağ etkisi: çok sürücü → kısa bekleme → çok yolcu → çok sürücü', 'En ucuz fiyatı sunması', 'İlk ulaşım uygulaması olması',
    'Ekibin çok çalışması', 'Reklam bütçesinin büyük olması'],
   'Ağ etkisi kendini besleyen bir döngüdür ve kolay kopyalanamaz.')
mc('Benzersiz Değer Önerisi kutusunun cevapladığı soru hangisidir?',
   ['Neden siz? (tek cümle)', 'Kim, neye, ne kadar öder?', 'İlk yatırım ve işletme giderleri neler?',
    'İlerlediğinizi hangi sayılar gösterir?', 'En büyük 3 problem ne?'],
   'UVP tek cümlede neden sizi seçmeleri gerektiğini söyler.')
mc('UVP için "özellik" ile "değer" arasındaki fark nedir?',
   ['Özellik ürünün ne yaptığını, değer müşterinin ne kazandığını anlatır', 'Özellik fiyatı, değer maliyeti anlatır',
    'Özellik rakibi, değer müşteriyi anlatır', 'İkisi aynıdır', 'Değer ürünün teknik altyapısını anlatır'],
   'UVP özellik listesi değildir.')
mc('Spotify için aşağıdakilerden hangisi güçlü bir UVP örneğidir?',
   ['"İstediğin müziği kolayca bulmanı ve yeni içerikler keşfetmeni sağlayan platform"', '"Milyonlarca şarkı, playlist ve öneri"',
    '"Yüksek ses kalitesi ve çevrimdışı mod"', '"En çok şarkıya sahip uygulama"', '"Reklamlı ücretsiz sürüm ve premium abonelik"'],
   'Güçlü UVP müşterinin kazancını anlatır; diğerleri özellik ya da gelir modelidir.')
mc('Airbnb için "Uygun fiyatlı, çeşitli ve kolay rezervasyon sunan platform" ifadesi neden zayıf bir UVP\'dir?',
   ['Bir özellik listesidir; müşterinin ne kazandığını anlatmaz', 'Çok kısa olduğu için', 'Rakip adı içermediği için',
    'Fiyat belirtmediği için', 'Tek cümle olduğu için'],
   'Güçlü hâli: "Gezginlere daha yerel ve özgün konaklama deneyimi sunan platform".')
mc('UVP formülündeki boşluğa ne gelir? "[Müşteri segmenti] için [problemi], [ ____ ] farklı olarak [nasıl] çözen [kategori]."',
   ['Mevcut alternatiften', 'En ucuz fiyattan', 'Yatırımcıdan', 'Pazar büyüklüğünden', 'Kilit metrikten'],
   'UVP, alternatiften farkı açıkça söyler.')
mc('Kanvasta hedef kitleye "18–65 yaş herkes" yazmak hangi hatadır?',
   ['Hedef kitleyi çok geniş yazmak', 'Problemi çözüm gibi yazmak', 'Gelir modelini geçiştirmek', 'Mevcut alternatifleri rakip saymamak', 'Kilit metrikleri unutmak'],
   'Herkes için yapılan ürün kimseye tam uymaz; erken benimseyenler tanımlanmalı.')
mc('"Önce ücretsiz olacak, sonra para kazanırız." ifadesi kanvasta hangi sık hataya örnektir?',
   ['Gelir modelini geçiştirmek', 'Hedef kitleyi çok geniş yazmak', 'Problemi çözüm gibi yazmak', 'Mevcut alternatifleri rakip saymamak', 'UVP\'yi özellik listesi yapmak'],
   'Kim, neye, ne kadar ödeyecek sorusu cevapsız kalmış.')
match('Yalın Kanvas kutularını cevapladıkları soruyla eşleştir.', [
    ('Müşteri Segmentleri', 'Kim? Erken benimseyenler kim?'),
    ('Gelir Akışları', 'Kim, neye, ne kadar öder?'),
    ('Maliyet Yapısı', 'İlk yatırım ve işletme giderleri neler?'),
    ('Kilit Metrikler', 'İlerlediğinizi hangi sayılar gösterir?')],
   'Bölüm 4.2 dokuz kutu tablosu.')

# ===================================================================== 5. Gelir, birim ekonomisi, metrikler (22)
topic('gelir')
mc('Netflix ve Microsoft Office nottaki gelir modeli tablosunda hangi modele örnektir?',
   ['Abonelik', 'Freemium', 'Komisyon', 'Ürün satışı', 'Reklam'],
   'Kullanıcı her ay ya da yıl öder.')
mc('Abonelik modelinin girişime sağladığı temel avantaj hangisidir?',
   ['Düzenli ve öngörülebilir gelir', 'Her işlemden komisyon almak', 'Ürün çıkmadan para toplamak', 'Reklam verenden gelir', 'Tek seferde yüksek gelir'],
   'Abonelik düzenli gelir sağlar.')
mc('Temel sürümü ücretsiz, gelişmiş özellikleri ücretli sunan Notion hangi gelir modelini kullanır?',
   ['Freemium', 'Abonelik', 'Ön sipariş', 'Komisyon', 'Reklam / kiralama'],
   'Freemium = free + premium.')
mc('Uber ve Airbnb\'nin gelir modeli hangisidir?',
   ['Komisyon / platform: iki tarafı buluşturup her işlemden pay almak', 'Ürün satışı', 'Freemium', 'Ön sipariş', 'Reklam'],
   'Uber: yolculuk başı komisyon; Airbnb ilk pitch\'inde %10 komisyon.')
mc('Ön sipariş (örn. Kickstarter) modeli girişime hangi iki şeyi birlikte sağlar?',
   ['Nakit ve talep kanıtı', 'Patent ve marka', 'Reklam geliri ve komisyon', 'Ağ etkisi ve özel veri', 'Düşük CAC ve yüksek ARPU'],
   'Müşteri ürün çıkmadan öder; bu hem para hem de en güçlü doğrulama kanıtıdır.')
mc('Ücretsiz mobil oyunlar gelirlerini çoğunlukla hangi modelle elde eder?',
   ['Reklam / kiralama', 'Ön sipariş', 'Ürün satışı', 'Komisyon', 'Abonelik'],
   'Gelir reklam verenden ya da kullanım süresinden gelir.')
mc('Apple cihazlarının gelir modeli için nottaki açıklama hangisidir?',
   ['Ürün tek seferlik satılır; ekosistem bağlılık yaratabilir', 'Her işlemden komisyon alınır', 'Temel sürüm ücretsizdir',
    'Gelir yalnızca reklamdan gelir', 'Müşteri ürün çıkmadan öder'],
   'Ürün satışı modeli.')
mc('CAC (Müşteri Edinme Maliyeti) neyi ifade eder?',
   ['Bir müşteri kazanmak için harcanan ortalama para', 'Bir müşterinin bıraktığı toplam kâr', 'Kullanıcı başına ortalama gelir',
    'Pazarın yıllık büyüme hızı', 'Ürünün üretim maliyeti'],
   'CAC = toplam edinme harcaması ÷ yeni müşteri sayısı.')
mc('LTV (Müşteri Yaşam Boyu Değeri) neyi ifade eder?',
   ['Bir müşterinin sizinle kaldığı süre boyunca bıraktığı toplam kâr', 'Bir müşteriyi kazanmanın maliyeti', 'Müşterinin ilk alışverişindeki ciro',
    'Toplam gelirin kullanıcı sayısına bölümü', 'Müşterinin yaşı'],
   'LTV ciro değil kâr üzerinden hesaplanır.')
mc('Bir girişim sosyal medya reklamına 2.400 TL harcadı ve 30 yeni müşteri kazandı. CAC kaç TL\'dir?',
   ['80 TL', '72 TL', '30 TL', '120 TL', '2.400 TL'],
   'CAC = 2.400 ÷ 30 = 80 TL.', calc=('div', 2400, 30, 80))
mc('Bir müşteri ayda 1 kutu alıyor, kutu başına kâr 20 TL ve müşteri ortalama 6 ay kalıyor. LTV kaç TL\'dir?',
   ['120 TL', '26 TL', '20 TL', '60 TL', '240 TL'],
   'LTV = 1 × 20 × 6 = 120 TL.', calc=('mul', [1, 20, 6], 120))
mc('LTV 120 TL, CAC 80 TL olan bir girişim için nottaki yaygın kurala göre hangi yorum doğrudur?',
   ['Oran 1,5\'tir; 3\'ün altında olduğu için ya kanal pahalıdır ya da müşteri yeterince uzun kalmıyordur', 'Oran 1,5\'tir; bu çok iyi bir sonuçtur',
    'Oran 40\'tır; girişim kârlıdır', 'Oran 3\'tür; tam hedeftedir', 'LTV CAC\'den büyük olduğu için sorun yoktur'],
   'LTV ÷ CAC = 120 ÷ 80 = 1,5 < 3.', calc=('div', 120, 80, 1.5, 'yorum'))
mc('LTV ÷ CAC oranını iyileştirmek için hangisi doğru bir adımdır?',
   ['Müşterilerin daha uzun süre kalmasını sağlamak', 'Aynı sayıda müşteri için reklam harcamasını artırmak', 'Kutu başına kârı düşürmek',
    'Müşterileri daha kısa sürede kaybetmek', 'Daha pahalı bir kanala geçmek'],
   'Müşteri uzun kalırsa LTV artar; CAC\'yi düşürmek de oranı iyileştirir.')
mc('Nottaki kilit metrik zincirinde (davranış ölçümü) "aktivasyon"dan hemen sonra gelen adım hangisidir?',
   ['Elde tutma', 'Edinme', 'Gelir', 'Tavsiye', 'Ölçeklenme'],
   'Sıra: edinme → aktivasyon → elde tutma → gelir → tavsiye.')
mc('Aşağıdakilerden hangisi notta "gösteriş metriği" olarak geçer?',
   ['Uygulamanın indirilme sayısı', 'Tekrar satın alma oranı', 'Ödeme yapan kullanıcı sayısı', 'Bir ay sonra uygulamayı hâlâ kullananların oranı', 'Ön sipariş oranı'],
   'İndirme ve takipçi gerçek davranışı (kullanım, ödeme) göstermez.')
mc('Bir çağrı merkezi "ortalama görüşme süresi 3 dakikanın altında olsun" hedefini koyunca çalışanlar sorunları çözmeden telefonu kapatmaya başladı. Bu durum hangi ilkeyle açıklanır?',
   ['Goodhart Yasası', 'Ağ etkisi', 'Onay yanlılığı', '10/20/30 kuralı', 'Mavi Okyanus'],
   'Bir ölçüt hedef hâline geldiğinde iyi bir ölçüt olmaktan çıkar.')
mc('Aşağıdakilerden hangisi notta haksız avantaj olarak sayılır?',
   ['Başkalarının sahip olmadığı özel veri', '"Daha ucuzuz"', '"İlk biz yaptık"', '"Çok çalışıyoruz"', '"Ürünümüz çok güzel"'],
   'Sayılanlar: ağ etkisi, topluluk, özel veri, uzman ekip, patent, güçlü marka.')
mc('Notlara göre aşağıdakilerden hangisi haksız avantaj sayılmaz?',
   ['"Rakiplerimizden daha ucuzuz."', 'Patent', 'Güçlü marka', 'Uzman ekip', 'Büyük ve aktif bir topluluk'],
   'Fiyat kolayca taklit edilir; haksız avantaj kolay kopyalanamaz.')
mc('Netflix\'in "Stüdyolar içerik lisanslamaya devam edecek" varsayımı ne oldu?',
   ['Kısmen yanlış çıktı: stüdyolar kendi platformlarını kurdu, Netflix orijinal yapımlara yöneldi', 'Tamamen doğrulandı', 'Henüz test edilmedi',
    'Reklam gelirleriyle telafi edildi', 'Netflix stüdyoları satın aldı'],
   'Varsayım yanlış çıkınca strateji güncellendi.')
mc('Netflix\'in reklamı yeni bir büyüme motoru olarak gören varsayımı için hangisi doğrudur?',
   ['2022\'de eklendi ve henüz tutmadı', '2007\'de doğrulandı', 'Ücretli üyeliği 300 milyonun üstüne çıkardı', 'Geniş bant internet sayesinde tuttu', 'Kısmen doğrulandı'],
   'Reklam geliri hedeflerine ulaşılamadı.')
mc('"İnsanlar korsan yerine ödemeye razı olacak" varsayımı için Netflix örneğinde ne oldu?',
   ['Doğrulandı: ücretli üyelik 300 milyonu aştı', 'Yanlış çıktı: korsan arttı', 'Henüz tutmadı', 'Kısmen yanlış çıktı', 'Test edilmedi'],
   '2007\'de kanıtlanmamış bir varsayımdı, sonra doğrulandı.')
mc('"Kanvas bir fotoğraftır" ifadesi ne anlatır?',
   ['Kanvas o anki varsayımları gösterir; varsayımlar test edildikçe güncellenir', 'Kanvas bir kez doldurulur ve değişmez',
    'Kanvasın görsel olarak güzel olması gerekir', 'Kanvas yalnızca yatırımcıya gösterilir', 'Kanvas geçmişteki satışları özetler'],
   'Netflix örneği: varsayımlar zamanla değişti.')

# ===================================================================== 6. Pazar büyüklüğü (20)
topic('pazar')
mc('Notlara göre yatırımcının ilk sorusu genellikle hangisidir?',
   ['"Bu iş ne kadar büyük olabilir?"', '"Ofisiniz nerede?"', '"Logonuzu kim tasarladı?"', '"Kaç çalışanınız var?"', '"Hangi programlama dilini kullanıyorsunuz?"'],
   'Bu sorunun cevabı TAM, SAM ve SOM ile verilir.')
mc('TAM (Toplam Adreslenebilir Pazar) nedir?',
   ['Ürün için teorik olarak ulaşılabilecek en büyük pazar', 'Kısa vadede gerçekçi olarak kazanılabilecek pay',
    'Coğrafyayla daraltılmış hedef segment', 'Şirketin geçen yılki cirosu', 'Rakiplerin toplam pazar payı'],
   'Health Track: dünyada sağlık izleme cihazlarına harcanan toplam (200 milyar $).')
mc('SAM (Servis Edilebilir Pazar) nedir?',
   ['Coğrafya ya da demografiyle daraltılmış, gerçekten hedeflenen segment', 'Teorik olarak ulaşılabilecek en büyük pazar',
    'İlk yıl satılan ürün sayısı', 'Rakiplerin hizmet verdiği pazar', 'Devletin desteklediği pazar'],
   'Health Track: Kuzey Amerika ve Avrupa\'da yaşlı sağlığı segmenti (40 milyar $).')
mc('SOM (Ulaşılabilir Pazar) nedir?',
   ['Kısa-orta vadede gerçekçi olarak kazanılabilecek pay', 'Dünyadaki toplam harcama', 'Hedeflenen coğrafi segmentin tamamı',
    'Pazarın yıllık büyüme hızı', 'Kullanıcı başına ortalama gelir'],
   'Health Track: segmentin %10\'u, 5 yıllık hedef (4 milyar $).')
mc('TAM, SAM ve SOM büyüklük sırasına göre nasıl dizilir?',
   ['TAM > SAM > SOM', 'SOM > SAM > TAM', 'SAM > TAM > SOM', 'TAM = SAM > SOM', 'SOM > TAM > SAM'],
   'Her adımda pazar daraltılır.')
mc('Bir ürün için TAM 80 milyar $\'dır. SAM, TAM\'ın %25\'i; SOM ise SAM\'in %4\'ü olarak öngörülüyor. SOM kaç dolardır?',
   ['800 milyon $', '3,2 milyar $', '20 milyar $', '8 milyar $', '80 milyon $'],
   'SAM = 80 × 0,25 = 20 milyar $; SOM = 20 × 0,04 = 0,8 milyar $ = 800 milyon $.', calc=('mul', [80000, 0.25, 0.04], 800))
mc('Top-down (yukarıdan aşağıya) pazar hesabı nasıl yapılır?',
   ['Sektör raporundaki büyük rakamdan başlanır, yüzdelerle daraltılır', 'Müşteri sayısı × fiyat × satın alma sıklığı ile kurulur',
    'Rakiplerin cirosu toplanır', 'Müşterilere anket yapılır', 'Geçen yılın satışları ikiyle çarpılır'],
   'Müşteri sayısı × fiyat × satın alma sıklığı hesabı bottom-up yöntemidir.')
mc('Bottom-up (aşağıdan yukarıya) pazar hesabı hangi çarpımla kurulur?',
   ['Müşteri sayısı × fiyat × satın alma sıklığı', 'TAM × pazar payı', 'Toplam gelir ÷ kullanıcı sayısı',
    'Reklam harcaması ÷ yeni müşteri', 'Kâr × müşteri ömrü'],
   'Birim verilerden yukarı doğru kurulur.')
mc('Top-down yöntemin eksisi nedir?',
   ['Dış veriye bağımlıdır ve fazla iyimser olabilir', 'Çok zaman ve veri ister', 'Yatırımcılar bu yöntemi tanımaz', 'Yalnızca yeni pazarlarda kullanılabilir', 'Sonucu her zaman çok küçük çıkar'],
   'Artısı: hızlı ve yatırımcıya tanıdık.')
mc('Bottom-up yöntemin artısı nedir?',
   ['Daha gerçekçi ve ikna edicidir', 'Çok hızlıdır', 'Hiç veri gerektirmez', 'Her zaman daha büyük sonuç verir', 'Rakip verisiyle hesaplanır'],
   'Eksisi: daha çok zaman ve veri ister.')
mc('Türkiye\'de 20.000 kafe olduğu, bunların %25\'ine ulaşılacağı ve kafe başına yıllık 600 $ abonelik alınacağı varsayılıyor. Bottom-up hesapla yıllık pazar kaç dolardır?',
   ['3 milyon $', '12 milyon $', '1,5 milyon $', '300 bin $', '30 milyon $'],
   '20.000 × 0,25 = 5.000 kafe; 5.000 × 600 $ = 3.000.000 $.', calc=('mul', [20000, 0.25, 600], 3000000))
mc('Health Track için bottom-up hesap ≈189 milyon $, top-down hesap 4 milyar $ çıkmıştır. Bu farktan ne sonuç çıkar?',
   ['Aynı fikir için bottom-up çok daha temkinli bir sonuç verir', 'Bottom-up hesap yanlış yapılmıştır', 'Top-down her zaman gerçekçidir',
    'İki yöntem aynı sonucu vermelidir', 'Pazar büyüklüğü hesaplanamaz'],
   'Bu yüzden bottom-up daha ikna edicidir.')
mc('Yeni bir pazar yaratan girişim için müşteri eğitimi ihtiyacı nasıldır?',
   ['Yüksektir: önce bilinç oluşturmak gerekir', 'Düşüktür: müşteri ürünü zaten bilir', 'Hiç gerekmez', 'Yalnızca fiziksel kanallarda gerekir', 'Rakipler tarafından yapılır'],
   'Mevcut pazarda müşteri ürünü bilir; yeni pazarda bilmez.')
mc('Mevcut bir pazara giren girişimin riski için hangisi doğrudur?',
   ['Ortadır, çünkü talep kanıtlanmıştır', 'Yüksektir, çünkü talep belirsizdir', 'Sıfırdır, çünkü rakipler vardır', 'Hesaplanamaz', 'Yeni pazardan her zaman daha yüksektir'],
   'Yeni pazarda risk yüksek, talep belirsizdir.')
mc('Yeni pazarda fiyatlandırma nasıl yapılır?',
   ['Değer bazlı ve esnek', 'Pazar fiyatı referans alınarak', 'Rakibin fiyatının yarısı olarak', 'Devlet tarifesine göre', 'Maliyetin iki katı olarak sabit'],
   'Mevcut pazarda pazar fiyatı referans alınır.')
mc('Bir uygulamanın yıllık toplam geliri 500.000 TL, toplam kullanıcı sayısı 2.000\'dir. ARPU kaç TL\'dir?',
   ['250 TL', '25 TL', '2.500 TL', '4 TL', '1.000 TL'],
   'ARPU = toplam gelir ÷ toplam kullanıcı = 500.000 ÷ 2.000 = 250 TL.', calc=('div', 500000, 2000, 250))
mc('CAGR neyi ifade eder?',
   ['Pazarın bileşik yıllık büyüme hızını', 'Kullanıcı başına ortalama geliri', 'Müşteri edinme maliyetini', 'Pazar doygunluğunu', 'Müşteri yaşam boyu değerini'],
   'Compound Annual Growth Rate.')
mc('Doymuş bir pazara giren girişim için notta önerilen strateji hangisidir?',
   ['Farklılaşma ya da niş strateji', 'Hiç farklılaşmadan rakiplerin aynısını yapmak', 'Pazardan hemen çıkmak', 'Yalnızca reklam bütçesini artırmak', 'Fiyatı rakiplerin iki katına çıkarmak'],
   'Doymuş pazarda öne çıkmanın yolu farklı olmak ya da dar bir segmente odaklanmaktır.')
mc('Aşağıdakilerden hangisi notta fiziksel bir kanal olarak geçer?',
   ['Fuar', 'SEO', 'Influencer', 'E-posta', 'App Store'],
   'Fiziksel: mağaza, fuar, satış ekibi, bayilik. En iyisi dijital ve fizikseli dengeli kullanmaktır.')
match('Health Track örneğindeki rakamları ilgili kavramla eşleştir.', [
    ('200 milyar $', 'TAM'),
    ('40 milyar $', 'SAM'),
    ('4 milyar $', 'SOM (top-down, %10)'),
    ('≈189 milyon $', 'Bottom-up tahmini')],
   'Bölüm 5.1 ve 5.2.')

# ===================================================================== 7. Rekabet analizi (22)
topic('rekabet')
mc('Notlara göre "Rakibimiz yok" demek neden tehlikelidir?',
   ['Rakip yoksa çoğu zaman pazar da yoktur ya da yeterince araştırma yapılmamıştır', 'Yatırımcılar rakibi olmayan girişime para vermek zorundadır',
    'Rakipsiz girişim hızla tekel olur', 'Yasal olarak rakip göstermek zorunludur', 'Rakip olmayınca fiyat çok düşük kalır'],
   'Müşteri problemini zaten başka bir yolla çözüyordur.')
mc('Notlara göre rakiplerin varlığı neyin kanıtıdır?',
   ['Talebin', 'Pazarın doyduğunun', 'Girişimin başarısız olacağının', 'Haksız avantajın', 'Fiyatın düşük olduğunun'],
   'Rakip varsa insanlar bu probleme para harcıyor demektir.')
mc('Dolaylı rakip nasıl tanımlanır?',
   ['Aynı sorunu farklı yöntemle çözer', 'Aynı sorunu aynı yöntemle çözer', 'Henüz pazarda yoktur ama girebilir',
    'Tamamen farklı bir sektördedir', 'Aynı tedarikçiyi kullanır'],
   'Airbnb için otel zincirleri ve hosteller dolaylı rakiptir.')
mc('Airbnb için otel zincirleri ve hosteller hangi tür rakiptir?',
   ['Dolaylı', 'Doğrudan', 'İkame', 'Potansiyel', 'Rakip değildir'],
   'Aynı ihtiyaç (konaklama), farklı yöntem. Doğrudan rakip: VRBO, Booking.com ev kiralama.')
mc('Airbnb için "arkadaş yanında kalmak ya da kamp yapmak" hangi tür rakiptir?',
   ['İkame', 'Doğrudan', 'Dolaylı', 'Potansiyel', 'Tedarikçi'],
   'Aynı ihtiyacı başka bir davranışla karşılar.')
mc('Pakistan\'da elektrik şirketinin en büyük rakibinin müşterinin çatısındaki güneş paneli olması hangi rakip türüne örnektir?',
   ['İkame', 'Doğrudan', 'Dolaylı', 'Potansiyel', 'Tedarikçi'],
   'İhtiyaç (elektrik) başka bir ürünle karşılanıyor.')
mc('Google\'ın konaklama özelliği Airbnb için hangi tür rakiptir?',
   ['Potansiyel', 'Doğrudan', 'İkame', 'Dolaylı', 'Alıcı'],
   'Henüz pazarda yok ama girebilir.')
mc('SWOT analizinde iç faktörler hangileridir?',
   ['Güçlü ve zayıf yönler', 'Fırsatlar ve tehditler', 'Güçlü yönler ve fırsatlar', 'Zayıf yönler ve tehditler', 'Rakipler ve müşteriler'],
   'Fırsatlar ve tehditler dış faktörlerdir.')
mc('Belediyelere dijital atık takip yazılımı satan bir girişim için "Yeni çıkan bir yasa, belediyelerin atık takibini dijital yapmasını zorunlu kılıyor." bilgisi SWOT\'ta nereye yazılır?',
   ['Fırsatlar', 'Güçlü yönler', 'Zayıf yönler', 'Tehditler', 'Hiçbiri, SWOT\'a yazılmaz'],
   'Girişimin dışında olan ve lehine çalışan bir gelişme: fırsat (dış faktör).')
mc('"Ekibimizde pazarlama deneyimi olan kimse yok." bilgisi SWOT\'ta nereye yazılır?',
   ['Zayıf yönler', 'Tehditler', 'Fırsatlar', 'Güçlü yönler', 'Rakipler'],
   'Ekibin kendisiyle ilgili olumsuz durum: iç faktör, zayıf yön.')
mc('Aşağıdakilerden hangisi Porter\'ın 5 Gücü\'nden biri değildir?',
   ['Şirketin çalışan sayısı', 'Yeni girişlerin tehdidi', 'Alıcıların pazarlık gücü', 'İkame ürünlerin tehdidi', 'Sektördeki rekabet yoğunluğu'],
   'Beşinci güç: tedarikçilerin pazarlık gücü.')
mc('Bir akıllı saat girişimi gerekli çipi yalnızca tek bir üreticiden alabiliyor ve üretici fiyatı istediği gibi artırıyor. Porter\'ın 5 Gücü\'nden hangisi burada belirleyicidir?',
   ['Tedarikçilerin pazarlık gücü', 'Alıcıların pazarlık gücü', 'Yeni girişlerin tehdidi', 'İkame ürünlerin tehdidi', 'Sektördeki rekabet yoğunluğu'],
   'Tedarikçi tek ve güçlüyse pazarlık gücü onun elindedir.')
mc('Konumlandırma haritası nasıl kullanılır?',
   ['İki kritik boyut (örn. fiyat ve kalite) seçilir, rakipler yerleştirilir ve boşluk aranır', 'Rakiplerin şubeleri haritada işaretlenir',
    'Müşterilerin adresleri haritaya dökülür', 'Beş güç tek tek puanlanır', 'Güçlü ve zayıf yönler dört kutuya yazılır'],
   'Amaç rakiplerin olmadığı boş alanı görmektir.')
mc('Mavi Okyanus stratejisi neyi önerir?',
   ['Kalabalık pazarda savaşmak yerine yeni bir pazar alanı yaratmayı', 'Rakiplerle fiyat savaşına girmeyi', 'Pazarın en ucuz seçeneği olmayı',
    'Rakip şirketleri satın almayı', 'Yalnızca deniz ürünleri sektörüne girmeyi'],
   'Rekabetin yoğun olduğu kalabalık pazara "kırmızı okyanus" denir.')
mc('Mavi Okyanus\'taki ERRC çerçevesinin dört eylemi hangileridir?',
   ['Ortadan kaldır, azalt, artır, yarat', 'Edin, aktive et, elde tut, tavsiye et', 'Empati, tanımla, fikir üret, test et', 'Yap, ölç, öğren, tekrarla', 'Planla, uygula, kontrol et, önlem al'],
   'Eliminate, Reduce, Raise, Create.')
mc('Ryanair ve Walmart hangi temel rekabet stratejisine örnektir?',
   ['Maliyet liderliği', 'Farklılaşma', 'Odaklanma (niş)', 'Mavi Okyanus', 'Freemium'],
   'Pazarın en ucuz seçeneği olmak.')
mc('Maliyet liderliği stratejisinin nottaki tehlikesi nedir?',
   ['Fiyat savaşında kâr marjı erir', 'Farklılık taklit edilebilir', 'Pazar küçükse büyüme sınırlı kalır', 'Müşteri eğitimi gerekir', 'Patent alınamaz'],
   'Taklit edilme riski farklılaşmayla, küçük pazarın büyümeyi sınırlaması odaklanmayla ilgilidir.')
mc('Apple ve Dyson\'ın izlediği farklılaşma stratejisinin tehlikesi nedir?',
   ['Farklılık taklit edilebilir', 'Fiyat savaşında kâr marjı erir', 'Pazar küçükse büyüme sınırlı kalır', 'Ürün çok ucuz algılanır', 'Ağ etkisi oluşmaz'],
   'Farklılaşma: müşterinin fazla ödemeye razı olduğu özgün değer.')
mc('Rolls-Royce ve butik oteller hangi strateji ile anılmıştır?',
   ['Odaklanma (niş): dar bir segmentte lider olmak', 'Maliyet liderliği', 'Mavi Okyanus', 'Komisyon modeli', 'Pivot'],
   'Tehlikesi: pazar küçükse büyüme sınırlı kalır.')
mc('Notlara göre haksız avantaj nedir?',
   ['Rakiplerin kolayca kopyalayamayacağı ya da satın alamayacağı üstünlük', 'Rakiplerden daha düşük fiyat', 'Pazara ilk giren olmak',
    'Daha uzun çalışma saatleri', 'Daha büyük ofis'],
   'Örnek: içeriden bilgi, güçlü ağ, uzman ekip, patent, topluluk, doğru zamanlama.')
mc('Airbnb\'nin haksız avantajları arasında aşağıdakilerden hangisi yoktur?',
   ['Pazardaki en düşük fiyat', 'İki taraflı pazarın ağ etkisi', 'Güçlü marka', 'İki yönlü yorumlara dayanan güven sistemi', '2008\'de pazara erken giriş (doğru zamanlama)'],
   'Ucuzluk haksız avantaj sayılmaz; kolayca taklit edilir.')
match('Yemeksepeti için rakipleri türleriyle eşleştir.', [
    ('Getir (yemek siparişi)', 'Doğrudan rakip'),
    ('Eve yemek servisi', 'Dolaylı rakip'),
    ('Markete gidip yemek yapmak', 'İkame'),
    ('Amazon\'un yemek servisine girmesi', 'Potansiyel rakip')],
   'Bölüm 6.2 dört tür rakip.')

# ===================================================================== 8. Validasyon (22)
topic('valid')
mc('Validasyon (fikri doğrulama) nedir?',
   ['Fikri büyük yatırımdan önce gerçek davranış verisiyle test etme süreci', 'Fikri patentle koruma süreci', 'Ürünü piyasaya sürdükten sonra reklam yapma süreci',
    'Yatırımcıdan onay alma süreci', 'Ekip üyelerinin fikri oylaması'],
   'Akış: varsayım → deney → ölçüm → karar.')
mc('Doğrulama sürecinin doğru akışı hangisidir?',
   ['Varsayım → deney → ölçüm → karar', 'Karar → deney → varsayım → ölçüm', 'Deney → karar → ölçüm → varsayım', 'Ölçüm → varsayım → karar → deney', 'Varsayım → karar → deney → ölçüm'],
   'Karar ölçümden sonra verilir.')
mc('"Fikir ≠ iş" ifadesiyle anlatılmak istenen nedir?',
   ['Fikir ancak gerçek müşteriler davranışlarıyla onayladığında işe dönüşür', 'Fikirler hiçbir zaman işe dönüşmez', 'İş kurmak için fikir gerekmez',
    'Her fikir patentlenmelidir', 'Fikri olan herkes girişimcidir'],
   'Onay sözle değil davranışla gelir.')
mc('"Kaynak kıttır" ilkesine göre en pahalı hata hangisidir?',
   ['Yanlış şeyi mükemmel yapmak', 'Erken başarısız olmak', 'Küçük bir deney yapmak', 'Müşteriyle konuşmak', 'Bir varsayımı bir haftada çürütmek'],
   'Erken hata ucuzdur; yanlış şeye kaynak harcamak pahalıdır.')
mc('Doğrulamada hangi varsayım önce test edilir?',
   ['En riskli olan; bu çoğu zaman "İsteniyor mu?" sorusudur', 'Test etmesi en kolay olan', 'En ucuz olan', 'Teknik olanı', 'Yatırımcının seçtiği'],
   'En büyük belirsizlik önce giderilir.')
mc('Yap – Ölç – Öğren döngüsü hangi yaklaşıma aittir?',
   ['Eric Ries\'in Yalın Girişim yaklaşımına', 'Porter\'ın rekabet analizine', 'Guy Kawasaki\'nin sunum kuralına', 'Mehrabian\'ın iletişim deneylerine', 'IDEO\'nun tasarım sürecine'],
   'Önce en küçük deney (yap), gerçek davranış (ölç), devam ya da yön değiştirme (öğren).')
mc('Steve Blank\'in müşteri geliştirme yaklaşımının özü nedir?',
   ['Cevaplar binanın içinde değil, dışarıda, müşterinin yanındadır', 'Önce ürün bitirilir, sonra müşteri aranır', 'Ekip içi toplantılar en iyi kaynaktır',
    'Rakip analizi müşteri görüşmesinden önemlidir', 'Yatırımcı ne derse o yapılır'],
   'Ofisten çıkıp müşteriyle konuşmak.')
mc('Doğrulama merdiveninde en güçlü kanıtı sağlayan yöntem hangisidir?',
   ['Ön sipariş (para)', 'Müşteri görüşmesi (söz)', 'Açılış sayfası (kayıt)', 'Tanıtım videosu (kayıt)', 'Anket'],
   'En güçlü kanıt davranıştır; en güçlü davranış ödeme yapmaktır.')
mc('Dropbox ürün hazır değilken ne yaparak bekleme listesini 5 binden 75 bine çıkarmıştır?',
   ['Bir tanıtım videosu yayınlayarak', 'Ön sipariş kampanyası açarak', 'Ürünü elle sunarak', 'Fuara katılarak', 'Ücretsiz deneme sürümü çıkararak'],
   'Merdivenin 3. basamağı; kanıt türü kayıt.')
mc('Zappos\'un kurucusunun mağazadaki ayakkabıları fotoğraflayıp sipariş gelince gidip satın alması hangi doğrulama yöntemidir?',
   ['Elle yapılan MVP', 'Açılış sayfası', 'Tanıtım videosu', 'Müşteri görüşmesi', 'Ön sipariş'],
   'Kanıt türü: satın alma.')
mc('Açılış sayfası yöntemiyle neyi ölçeriz?',
   ['Ürün yokken değeri anlatıp kaç kişinin kaydolduğunu', 'Ürünün teknik performansını', 'Rakiplerin fiyatlarını', 'Ekibin verimliliğini', 'Sitenin kaç kez paylaşıldığını'],
   'Kanıt türü: kayıt.')
mc('Doğrulama merdiveninin ilk basamağında (müşteri görüşmesi) kaç kişiyle konuşulması önerilir?',
   ['15–20', '2–3', '100–200', '1.000\'den fazla', 'Yalnızca 1'],
   'Problemi ve mevcut çözümleri konuşmak için.')
mc('Müşteri görüşmesinde aşağıdakilerden hangisi gerçeği gösteren bir sorudur?',
   ['"Bu problemi en son ne zaman yaşadınız? Ne yaptınız?"', '"Böyle bir uygulama kullanır mıydınız?"', '"Fikrimi beğendiniz mi?"',
    '"Bu ürünü arkadaşlarınıza önerir miydiniz?"', '"İleride böyle bir şeye ihtiyacınız olur mu?"'],
   'İyi soru geçmiş davranışı sorar.')
mc('Aşağıdaki müşteri görüşmesi sorularından hangisi yanıltıcıdır?',
   ['"Ayda 100 TL öder miydiniz?"', '"Şu an bunu nasıl çözüyorsunuz?"', '"Bunun için şu an ne kadar harcıyorsunuz?"',
    '"Daha önce bir şey denediniz mi? Neden bıraktınız?"', '"Bu problemi en son ne zaman yaşadınız?"'],
   'Varsayımsal gelecek sorusu; insanlar kibar olmak için evet der.')
mc('Notlara göre geleceğe yönelik sorular ("kullanır mıydınız?") neden yanıltır?',
   ['İnsanlar kibar olmak için fikri beğendiğini söyler ama satın almayabilir', 'İnsanlar geleceği bilemediği için hep hayır der',
    'Bu sorular çok uzun sürer', 'Yasal olarak sorulamaz', 'Rakipler bu soruları duyabilir'],
   'Söz ile davranış aynı şey değildir.')
mc('Bir ekip yalnızca fikirlerini destekleyen görüşmeleri not alıp eleştirileri görmezden geliyor. Bu hangi tuzaktır?',
   ['Onay yanlılığı', 'Gösteriş metrikleri', 'Hedefi sonradan koymak', 'Herkesi hedeflemek', 'Goodhart Yasası'],
   'Yalnızca sizi haklı çıkaran verileri görmek.')
mc('Bir ekip deney bitip ön sipariş oranı %2 çıktıktan sonra "Aslında %2 bizim için başarı" diyor. Hangi tuzağa düşmüştür?',
   ['Hedefi sonradan koymak', 'Gösteriş metrikleri', 'Herkesi hedeflemek', 'Onay yanlılığı', 'Pivot'],
   'Başarı ölçütü deneyden önce yazılır.')
mc('"Herkes için doğrulanan şey, kimse için doğrulanmamıştır." ifadesi hangi tuzağı anlatır?',
   ['Herkesi hedeflemek', 'Onay yanlılığı', 'Gösteriş metrikleri', 'Hedefi sonradan koymak', 'Erken hata'],
   'Doğrulama belirli bir segmentte yapılır.')
mc('Hipotez kartında aşağıdakilerden hangisi yer almaz?',
   ['Yatırımcının adı', 'Segment', 'Deney', 'Ölçülecek metrik', 'Başarı hedefi'],
   'İnanıyoruz ki [segment] [problemi] yaşıyor ve [davranış] gösterir; [deney]; [metrik]; [hedef].')
mc('EcoHabit\'in doğrulama planındaki başarı ölçütü nedir?',
   ['Açılış sayfası ziyaretçilerinin en az %5\'inin ön sipariş vermesi', 'Sosyal medyada 10.000 takipçiye ulaşmak', 'İlk ayda 1,5 milyar $ satış',
    '15–20 müşteriyle görüşmek', 'Uygulamanın 5.000 kez indirilmesi'],
   'Metrik: ön sipariş oranı; hedef en az %5.')
mc('EcoHabit\'in ön sipariş oranı başarı ölçütünün altında kalırsa notta ne yapılacağı yazmaktadır?',
   ['Segment ya da fiyat değiştirilir', 'Ölçüt aşağı çekilerek başarı ilan edilir', 'Reklam bütçesi iki katına çıkarılır',
    'Ürün yine de tam ölçekte üretilir', 'Deney sonuçları gizlenir'],
   'Sonuca göre öğren ve yön değiştir.')
match('Varsayım türlerini cevapladıkları soruyla eşleştir.', [
    ('İsteniyor mu?', 'Müşteri bu problemi yaşıyor ve çözüme para ya da zaman harcar mı?'),
    ('Yapılabilir mi?', 'Makul sürede ve maliyetle sunabilir miyiz?'),
    ('Kârlı mı?', 'Gelir maliyeti karşılıyor ve büyüdükçe iyileşiyor mu?')],
   'Bölüm 7.2 üç tür varsayım.')

# ===================================================================== 9. Pitch (20)
topic('pitch')
mc('Notlara göre sunum ile pitch arasındaki fark nedir?',
   ['Sunum bilgi aktarır; pitch ikna eder ve bir sonraki görüşmeyi kazanmayı hedefler', 'Pitch daha uzun, sunum daha kısadır',
    'Sunum yatırımcıya, pitch müşteriye yapılır', 'İkisi aynı şeydir', 'Pitch\'te slayt kullanılmaz'],
   'Her pitch bir sunumdur ama her sunum bir pitch değildir.')
mc('Aşağıdakilerden hangisi yatırımcının pitch\'te cevap aradığı beş sorudan biri değildir?',
   ['"Logonuz akılda kalıcı mı?"', '"Problem gerçek mi?"', '"Neden siz?"', '"Neden şimdi?"', '"Kanıt var mı?"'],
   'Beşinci soru: Pazar yeterince büyük mü?')
mc('One-liner formülünün son kısmı hangisidir? "[Hedef müşteri] için, [problem] yaşayanlara, [ürün adı] bir [kategori]dir ve [temel fayda] sağlar. ____"',
   ['[Ana rakip]ten farklı olarak, [temel farkımız].', 'Yatırım talebimiz [tutar]dır.', 'Ekibimiz [isimler]den oluşur.',
    'Pazar büyüklüğü [TAM]dır.', 'Sorunuz var mı?'],
   'One-liner rakipten farkla biter.')
mc('Problem slaytı için güçlü bir açılış hangisidir?',
   ['"Ayşe her ay faturalarını takip etmek için 3 saatini kaybediyor."', '"İnsanlar zorlanıyor."', '"Bu çok büyük bir sorun."',
    '"Herkesin bildiği gibi hayat zor."', '"Uygulamamız 12 özellik sunuyor."'],
   'Müşterinin acısını bir kişi ve rakamla anlatmak.')
mc('"Neden şimdi?" bölümünde güçlü bir cevap hangisidir?',
   ['Fikri bugün mümkün kılan yeni bir teknoloji, yasa ya da alışkanlık değişimi', '"Trend bu yönde."', '"Biz çok hazırız."',
    '"Rakipler henüz düşünmedi."', '"Yatırımcılar bu alanı seviyor."'],
   '"Trend bu yönde" zayıf örnek olarak verilmiştir.')
mc('Pazar slaytında aşağıdakilerden hangisi zayıf bir ifadedir?',
   ['"Pazarın %1\'ini alsak bile…"', '"12.000 kafe × 300 $"', 'TAM, SAM ve SOM\'un kaynaklı rakamları', 'Bottom-up hesabın adımları', 'Segmentin coğrafi tanımı'],
   'Büyük pazardan rastgele yüzde almak gerçekçi değildir; güçlü örnek bottom-up mantığındadır.')
mc('Kanıt slaytında hangisi güçlü bir kanıttır?',
   ['Ön kayıt, pilot uygulama ya da ilk satış', '"Herkes çok beğendi."', 'Ailemizin yorumları', 'Sosyal medyadaki beğeniler', 'Ekibin heyecanı'],
   'Kanıt davranışla gösterilir.')
mc('Talep (ask) slaytı için güçlü bir örnek hangisidir?',
   ['"250 bin $ ile 18 ayda 5.000 aboneye ulaşmak istiyoruz."', '"250 bin $ istiyoruz."', '"Ne kadar verirseniz."', '"Yatırım istiyoruz."', '"Büyümek için paraya ihtiyacımız var."'],
   'Ne kadar, ne için, hangi hedefe.')
mc('Pitch\'in kapanış bölümünde güçlü bir örnek hangisidir?',
   ['Açılıştaki hikâyeye dönüp vizyonu ve net çağrıyı söylemek', '"Sorunuz var mı?" diyerek bitirmek', 'Teşekkür slaytı göstermek',
    'Ekibin fotoğrafını göstermek', 'Rakip listesini tekrar okumak'],
   '"Sorunuz var mı?" zayıf kapanış örneğidir.')
mc('Ekip slaytında güçlü bir anlatım nasıl olur?',
   ['Her üyenin rolü ve probleme ilgili deneyimi', 'Yalnızca isimler', 'Üyelerin hobileri', 'Üyelerin doğum tarihleri', 'Okul fotoğrafları'],
   'Neden en iyi bu ekip çözer sorusuna cevap verir.')
mc('Pitch hikâye akışında "kahraman" ve "rehber" kimdir?',
   ['Kahraman müşteri, rehber ürününüzdür', 'Kahraman kurucu, rehber yatırımcıdır', 'Kahraman ürün, rehber müşteridir',
    'Kahraman yatırımcı, rehber ekiptir', 'Kahraman rakip, rehber pazardır'],
   'Akış: kahraman (müşteri) → engel (problem) → rehber (ürün) → dönüşüm (sonuç).')
mc('Guy Kawasaki\'nin 10/20/30 kuralı neyi söyler?',
   ['En fazla 10 slayt, 20 dakika, en az 30 punto', '10 dakika, 20 slayt, 30 soru', '10 yatırımcı, 20 görüşme, 30 gün',
    '10 saniye açılış, 20 saniye kapanış, 30 saniye demo', 'En az 10 slayt, 20 punto, 30 dakika'],
   'Üç dakikalık pitch için 8–10 slayt yeterlidir.')
mc('Notlara göre üç dakikalık bir pitch için kaç slayt yeterlidir?',
   ['8–10', '25–30', '1–2', '15–20', '40'],
   '10/20/30 kuralıyla uyumlu.')
mc('Slayt başlıkları nasıl yazılmalıdır?',
   ['Konu adı değil, mesaj cümlesi olarak; slayt başına tek fikir', 'Tek kelimelik konu adı olarak', 'Mümkün olduğunca uzun paragraf olarak',
    'Yalnızca rakamlarla', 'Başlık kullanılmamalı'],
   'Ayrıca her rakamın kaynağı gösterilir.')
mc('Airbnb\'nin 2008\'deki ilk pitch\'inden çıkarılan ders hangisidir?',
   ['Net bir pitch garanti değildir, ama doğru yatırımcıya ulaştığında işini yapar', 'Sade pitch\'ler her zaman reddedilir',
    'Komisyon modeli yatırımcıları korkutur', 'Kanıt olmadan da her yatırımcı ikna olur', 'Pitch\'te pazar slaytı gereksizdir'],
   'Problem, çözüm, pazar, %10 komisyon ve 500 bin $ talep; kanıt zayıftı, pek çok yatırımcı reddetti.')
mc('Pitch\'in ilk 15 saniyesinde ne yapılması önerilir?',
   ['Bir rakam, soru ya da hikâye ile açmak', 'Ekibi tek tek tanıtmak', 'Teşekkür etmek', 'Gündem slaytını okumak', 'Teknik altyapıyı anlatmak'],
   'Dikkati hemen yakalamak için.')
mc('Konuşmacının sözleri ile ses tonu ve beden dili çelişirse dinleyici neye inanır?',
   ['Ses ve bedene', 'Sözlere', 'Slayttaki yazıya', 'Jüri başkanına', 'Hiçbirine'],
   'Bu yüzden slayta değil jüriye bakılır.')
mc('"%55 beden, %38 ses, %7 kelime" oranı için nottaki doğru değerlendirme hangisidir?',
   ['Bir yanılgıdır; Mehrabian\'ın deneyleri yalnızca duygu ve tutum aktarımını ölçtü', 'Her konuşmada geçerli bilimsel bir kuraldır',
    'Pitch\'te kelimelerin önemsiz olduğunu kanıtlar', 'Guy Kawasaki\'nin kuralıdır', 'Yalnızca online sunumlarda geçerlidir'],
   'Her konuşmaya genellenemez.')
mc('Jüri bilmediğiniz bir soru sorduğunda notta önerilen cevap hangisidir?',
   ['"Henüz test etmedik, şöyle test edeceğiz."', 'Tahmini bir rakam uydurmak', 'Soruyu duymamış gibi geçmek', '"Bu soru önemli değil."', 'Konuyu rakibe çevirmek'],
   'Cevap formülü: doğrudan cevap → kanıt → ana mesaja köprü.')
match('Pitch bölümlerini zayıf örnekleriyle eşleştir.', [
    ('Rekabet', '"Rakibimiz yok."'),
    ('İş modeli', '"Reklamdan kazanırız."'),
    ('Kanıt', '"Herkes çok beğendi."'),
    ('Çözüm', 'Özellik listesi')],
   'Bölüm 8.3 pitch\'in 10 bölümü.')

# ===================================================================== 10. Design Thinking (16)
topic('design')
mc('Design Thinking nottaki tanımına göre nedir?',
   ['İnsanların gerçek ihtiyaçlarını merkeze alarak yaratıcı ve uygulanabilir çözümler geliştiren, deneyerek ilerleyen bir yenilik yaklaşımı',
    'Ürünün logosunu ve renklerini belirleme süreci', 'Yalnızca yazılım ekiplerinin kullandığı bir proje yönetim aracı',
    'Rakip ürünleri kopyalama yöntemi', 'Önce detaylı plan yazıp sonra uygulama yaklaşımı'],
   'Yalnızca görsel tasarım değildir ve yalnızca tasarımcılar için değildir.')
mc('Design Thinking ile ilgili hangisi yanlıştır?',
   ['Yalnızca tasarımcıların kullanabildiği görsel tasarım yöntemidir', 'Kullanıcı merkezlidir', 'Deneyerek ilerler', 'Süreci döngüseldir', 'Erken ve ucuz başarısızlığı kabul eder'],
   'Notta açıkça: yalnızca görsel tasarım değildir ve yalnızca tasarımcılar için değildir.')
mc('Test aşamasından sonra ekibin empati aşamasına geri dönmesi nasıl yorumlanır?',
   ['Başarısızlık değil, sürecin kendisidir; süreç döngüseldir', 'Proje başarısız olmuştur', 'Süreç yanlış uygulanmıştır', 'Ekip baştan kurulmalıdır', 'Doğrusal sürece geçilmelidir'],
   'Test sizi empatiye ya da tanımlamaya geri götürebilir.')
mc('Design Thinking\'in beş aşamasının doğru sırası hangisidir?',
   ['Empati → Tanımla → Fikir üret → Prototip → Test', 'Tanımla → Empati → Prototip → Fikir üret → Test', 'Fikir üret → Empati → Test → Tanımla → Prototip',
    'Prototip → Test → Empati → Tanımla → Fikir üret', 'Empati → Fikir üret → Tanımla → Test → Prototip'],
   'Önce kullanıcıyı anlamak, en son test.')
mc('Bakış açısı (POV) cümlesi ve "Nasıl yapabiliriz?" soruları hangi aşamanın araçlarıdır?',
   ['Tanımla', 'Empati', 'Fikir üret', 'Prototip', 'Test'],
   'Tanımla: asıl problemi netleştirmek.')
mc('Crazy 8s ve SCAMPER hangi aşamada kullanılır?',
   ['Fikir üret', 'Empati', 'Tanımla', 'Prototip', 'Test'],
   'Beyin fırtınası da bu aşamadadır.')
mc('Empati haritası ve kullanıcı yolculuk haritası hangi aşamanın araçlarıdır?',
   ['Empati', 'Tanımla', 'Fikir üret', 'Prototip', 'Test'],
   'Amaç kullanıcıyı anlamak; görüşme ve gözlem de bu aşamadadır.')
mc('Fikir üretme aşamasındaki temel ilke hangisidir?',
   ['Önce çok, sonra iyi fikir', 'İlk fikirde hemen karar vermek', 'Yalnızca uygulanabilir fikirleri yazmak', 'Fikirleri yalnızca lider üretir', 'Fikir sayısını en aza indirmek'],
   'Önce nicelik, sonra nitelik.')
mc('Test aşamasının amacı notta nasıl ifade edilmiştir?',
   ['Doğrulamaktan çok öğrenmek', 'Ürünün kusursuz olduğunu kanıtlamak', 'Satış yapmak', 'Yatırımcıyı ikna etmek', 'Ekibin performansını ölçmek'],
   'Araçlar: konuşmadan izleme ve açık uçlu sorular.')
mc('Prototip aşaması için hangisi doğrudur?',
   ['Kâğıt prototip, maket ya da rol yapma ile hızlı ve ucuza denemektir', 'Ürünün son ve kusursuz hâlini üretmektir', 'Yalnızca yazılımla yapılabilir',
    'Testten sonra yapılır', 'Pahalı olması güvenilirliği artırır'],
   'Amaç hızlı ve ucuz denemek; pitch\'teki karşılığı demodur.')
mc('POV cümlesinin doğru kalıbı hangisidir?',
   ['[Kullanıcı], [ihtiyaç]\'a ihtiyaç duyuyor, çünkü [içgörü].', '[Ürün], [özellik] sunuyor, çünkü [fiyat].',
    '[Rakip], [pazar]da lider, çünkü [marka].', '[Yatırımcı], [tutar] yatırıyor, çünkü [getiri].', '[Ekip], [süre]de bitirecek, çünkü [plan].'],
   'Örnek: yoğun çalışan bir anne, haftalık yemek planını kolayca yapmaya ihtiyaç duyuyor, çünkü…')
mc('Airbnb 2009 vakasından (kurucuların ev sahiplerini ziyaret edip evleri kendilerinin fotoğraflaması) çıkarılan ders hangisidir?',
   ['Veri ne olduğunu, kullanıcı neden olduğunu söyler', 'Fotoğraf kalitesi önemsizdir', 'Veri her şeyi açıklar, sahaya çıkmaya gerek yoktur',
    'Ev sahipleri reklam yapmalıdır', 'Fiyat düşürmek geliri ikiye katlar'],
   'Veriler ilanların ilgi görmediğini gösterdi; nedenini kullanıcıyı ziyaret edince öğrendiler.')
mc('IDEO 1999\'da hangi ürünü beş günde yeniden tasarlamıştır?',
   ['Alışveriş arabasını', 'Akıllı telefonu', 'Bilgisayar faresini', 'Otomobil koltuğunu', 'Bisikleti'],
   'Ders: farklı disiplinlerden ekip, sahada gözlem, hızlı prototip.')
mc('Design Thinking\'i kurum geneline yayıp gerçek kullanıcıları sürece katan şirket notta hangisidir?',
   ['IBM (2013 sonrası)', 'IDEO (1999)', 'Airbnb (2009)', 'Netflix (2007)', 'Zappos'],
   'IDEO alışveriş arabası, Airbnb fotoğraflar vakasıdır.')
mc('Design Thinking geleneksel yaklaşımla karşılaştırıldığında hangisi Design Thinking\'e aittir?',
   ['Erken ve ucuz başarısızlık', 'Şirketin iç bakış açısı merkezli olmak', 'Doğrusal ve katı plan', 'Varsayımla ilerleme', 'Geç ve pahalı başarısızlık'],
   'Design Thinking: kullanıcı merkezli, döngüsel, test ile doğrulama.')
match('Design Thinking aşamalarını pitch\'teki karşılıklarıyla eşleştir.', [
    ('Empati', 'Problem slaytı'),
    ('Tanımla', 'One-liner'),
    ('Prototip', 'Demo'),
    ('Test', 'Kanıt slaytı')],
   'Bölüm 9.2 tablosunun son sütunu.')
