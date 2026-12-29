"""BNK297 soru havuzu, 1. bölüm (Not 1-6). mc: ilk şık doğrudur, build sırasında karıştırılır.
onc: öncüllü soru; doğru cevap 'I ve II' gibi verilir, şıkları build kurar."""
Q = []
_t = [None]
def topic(t): _t[0] = t
def mc(q, opts, exp, durum=None, tablo=None, why=None, eski_k=None):
    Q.append({'topic': _t[0], 'q': q, 'opts': list(opts), 'exp': exp, 'durum': durum, 'tablo': tablo, 'why': why, 'eski_k': eski_k})
def onc(q, l, dogru, exp, durum=None, tablo=None):
    Q.append({'topic': _t[0], 'q': q, 'onc': list(l), 'dogru': dogru, 'exp': exp, 'durum': durum, 'tablo': tablo})
def TB(head, *rows, cap=None):
    d = {'head': head, 'rows': [list(r) for r in rows]}
    if cap: d['cap'] = cap
    return d
BG = 'Buna göre aşağıdakilerden hangisi söylenebilir?'

# ===================================================================== 1. giris (14)
topic('giris')
mc('Bu durum aşağıdakilerden hangisini en iyi gösterir?',
   ['Finansal okuryazarlık yalnız bilgi değil, davranıştır', 'Finansal bilgi arttıkça harcama mutlaka azalır', 'Bütçe yapmak için finans eğitimi almak gerekir', 'Yüksek gelirli kişilerin bütçe yapmaya hiç ihtiyacı olmaz', 'Finansal kavramlar günlük hayatta işe yaramaz'],
   'Selin kavramları biliyor ama uygulamıyor. Notlarda finansal okuryazarlık bilgi ile davranıştaki yetkinliğin toplamıdır.',
   durum='Selin faiz, enflasyon ve bütçe konularını çok iyi anlatabiliyor. Ancak her ay sonunda kredi kartının yalnızca asgari tutarını ödüyor ve parasının nereye gittiğini bilmiyor.')
mc('Mert\'in durumunu en iyi açıklayan yorum hangisidir?',
   ['Küçük ama tekrar eden harcamalar bütçeyi sessizce eritir', 'Bütçeyi yalnız büyük ve seyrek yapılan alışverişler zorlar', 'Geliri düşük olan biri zaten birikim yapamaz', 'Harcamaları yazmak, harcama isteğini artırır', 'Kahve ve atıştırmalık zorunlu ihtiyaç sayılmalıdır'],
   'Notlardaki ilk öneri bir ay boyunca her harcamayı yazmaktır; çünkü para çoğu zaman küçük ve sürekli harcamalarla kaybolur.',
   durum='Mert "Ben pahalı bir şey almıyorum ama para hep bitiyor" diyordu. Bir ay boyunca her harcamasını yazınca kahve, atıştırmalık ve kullanmadığı aboneliklere 4.200 TL verdiğini gördü.')
mc('"Yatırım dünyasında çoğu zaman en büyük risk piyasa değildir." diyen biri, asıl risk olarak neyi kastediyor olabilir?',
   ['Eksik ya da yanlış bilgiyle karar vermeyi', 'Birikimi birden çok araca dağıtmayı', 'Yatırım kararını vermeden önce uzun süre araştırmayı', 'Düzenli olarak küçük tutarda birikmeyi', 'Resmî kurumların duyurularını izlemeyi'],
   'Notlarda en büyük riskin eksik veya yanlış bilgi olduğu vurgulanır. Diğer şıklar riski azaltan davranışlardır.')
mc('Ayşe\'nin parası için hangisi söylenebilir?',
   ['Nominal değeri aynı kaldı, reel değeri düştü', 'Nominal değeri düştü, reel değeri aynı kaldı', 'Hem nominal hem reel değeri düştü', 'Hem nominal hem reel değeri aynı kaldı', 'Nominal değeri aynı kaldı, reel değeri arttı'],
   'Üzerinde yazan tutar (nominal) hâlâ 5.000 TL\'dir; ama aynı parayla daha az şey alınabildiği için satın alma gücü (reel değer) düşmüştür.',
   durum='Ayşe çekmecesine 5.000 TL koydu. Bir yıl sonra para hâlâ 5.000 TL\'ydi ama geçen yıl bu parayla dolan market arabası artık yarısına kadar doluyordu.')
mc('Aşağıdaki yatırımcılardan hangisi notlardaki "finansal okuryazar yatırımcı" tanımına en yakındır?',
   ['Emeklilik hedefi için riskini bilerek uzun vadeli araç seçen Deniz', 'Arkadaşı çok kazandığı için aynı hisseyi alan Can', 'Sosyal medyada "garanti kazanç" diyen hesabı izleyen Ece', 'Fiyatı en hızlı yükselen aracı seçmeye çalışan Barış', 'Hangi aracı aldığını bilen ama nedenini açıklayamayan Naz'],
   'Finansal okuryazar yatırımcı yalnız neye değil, neden yatırım yaptığını bilir; hedefini ve riskini hesaba katar.')
onc('Finansal okuryazarlıkla ilgili aşağıdaki yorumlardan hangileri doğrudur?',
    ['Yalnızca finans sektöründe çalışanlar için gereklidir.', 'Dijital dolandırıcılığı ayırt etmeyi de kapsar.', 'Yatırım kararını duyguyla değil bilgiyle vermeyi gerektirir.'],
    'II ve III', 'Finansal okuryazarlık herkesin sahip olması gereken bir yaşam becerisidir; I bu yüzden yanlıştır.')
mc('Bu örnekte ekonominin hangi temel sorunu görülmektedir?',
   ['Sınırlı kaynakla sınırsız ihtiyaç arasında seçim yapmak', 'Paranın nominal değerinin düşmesi', 'Alıcı ile satıcının aynı piyasada bir araya gelememesi', 'Üretilen malın tüketilememesi', 'Gelirin tamamının tasarruf edilmesi'],
   'Ekonomi, kıt kaynaklarla sınırsız istekleri karşılama sorunudur. Belediye de bütçesi sınırlı olduğu için seçim yapmak zorundadır.',
   durum='Bir belediyenin bütçesi ya yeni bir park ya da yeni bir sağlık ocağı yapmaya yetiyor. İkisi de isteniyor ama yalnız biri seçilebilir.')
mc('Bu sonuçtan çıkarılabilecek en uygun yorum hangisidir?',
   ['Bir ürünü kullanmak, onun riskini bilmek anlamına gelmez', 'Finansal ürün kullanan gençler risklere karşı korunmuş olur', 'Gençlerin finansal ürün kullanması yasaklanmalıdır', 'Finansal eğitim yalnız yetişkinlere verilmelidir', 'Finansal ürünler gençler için risksizdir'],
   'Kullanım yaygın ama okuryazarlık düşük: kullanmak ile anlamak aynı şey değildir. Araştırma finansal eğitimin önemini vurgular.',
   durum='Uluslararası bir araştırmaya göre 15 yaşındaki öğrencilerin üçte ikisinden fazlası banka hesabı ve kart gibi ürünleri kullanıyor; ancak çoğunun bilgisi risklerden kaçınmaya yetmiyor.')
mc('"Önce harcarım, ay sonunda kalırsa biriktiririm." diyen birinin tutumu nasıl yorumlanır?',
   ['Reaktiftir: birikim plana değil, tesadüfen kalan paraya bağlıdır', 'Proaktiftir: birikimi önceden planlamıştır', 'Doğrudur: birikim ancak ay sonunda artan parayla yapılabilir', 'Tutumludur: harcamasını önceden ayırdığı birikime göre ayarlamaktadır', 'Dengelidir: 50/30/20 kuralını uygulamaktadır'],
   'Notlarda toplumdaki "önce harca, kalanla biriktir" alışkanlığı reaktif yatırım kültürü olarak yorumlanır. Önerilen, önce birikimi ayırmaktır.')
mc('Aşağıdaki harcamalardan hangisi "istek" grubuna daha uygundur?',
   ['Sağlam telefonu varken yeni modelini almak', 'Ev kirasını ödemek', 'Reçeteli ilaç almak', 'Elektrik faturasını ödemek', 'İşe gidip gelmek için ulaşım kartı doldurmak'],
   'Kira, ilaç, fatura ve işe ulaşım ihtiyaçtır. Çalışan bir telefonu yenilemek ertelenebilir bir istektir.')
mc('Kredi kartıyla ilgili bu sözün en doğru yorumu hangisidir?',
   ['Kart, ödeme gücüne göre ve dikkatle kullanılmalıdır', 'Kart kullanan herkes mutlaka borç batağına düşer', 'Kart limiti kişinin gelecekteki gelirinin kanıtıdır', 'Kartla yapılan alışverişte ödeme yapılmaz', 'Kart, geliri artıran bir finansal araçtır'],
   'Söz kartı yasaklamaz; kart harcamasının gelecekteki gelirden yapıldığını hatırlatır.',
   durum='"Kredi kartı, gelecekte kazanacağın parayı bugünden harcamaktır."')
mc('Aşağıdakilerden hangisi üretim faktörlerinden "sermaye"ye örnektir?',
   ['Bir atölyedeki dikiş makinesi', 'Bir çiftçinin emeği', 'Bir ormandaki ağaçlar', 'Bir işçinin aldığı maaş', 'Bir madenden çıkarılmamış altın'],
   'Ekonomide sermaye, insanın ürettiği üretim mallarıdır (makine, bina). Orman ve maden doğal kaynaktır, çalışma emektir, maaş ise emeğin geliridir.')
mc('Bu iki kişiden yola çıkarak hangisi söylenebilir?',
   ['Birikim, gelirin büyüklüğünden çok alışkanlığa bağlıdır', 'Geliri yüksek olan her zaman daha çok biriktirir', 'Birikime ancak yüksek maaşla başlanabilir', 'Düşük gelirli biri, geliri artmadan birikim yapmamalıdır', 'Birikim için önce harcamayı artırmak gerekir'],
   'Notlardaki ifade: birikim yüksek maaşla değil, alışkanlıkla başlar.',
   durum='Kerem ayda 60.000 TL kazanıyor ve ay sonunda parası kalmıyor. Zeynep ayda 25.000 TL kazanıyor ve maaşı yatar yatmaz 2.000 TL ayırıyor.')
onc('"Mezun olunca biriktirmeye başlarım." diyen bir öğrenci için hangileri söylenebilir?',
    ['Finansal alışkanlık kazanmayı erteliyordur.', 'Küçük tutarla şimdi başlaması da değerlidir.', 'Birikim ancak düzenli maaşla yapılabileceği için haklıdır.'],
    'I ve II', 'Notlar finansal disiplinin öğrencilikte, küçük tutarlarla başladığını söyler; III bu yüzden yanlıştır.')

# ===================================================================== 2. ekonomi (14)
topic('ekonomi')
mc(BG, ['Fiyatlar artmaya devam ediyor ama daha yavaş', 'Fiyatlar bir yıl öncesine göre belirgin biçimde düştü', 'Paranın satın alma gücü arttı', 'Ülkede deflasyon yaşanıyor', 'Fiyatlar bu yıl hiç değişmedi'],
   'Enflasyonun yavaşlamasına dezenflasyon denir. Oran hâlâ pozitif olduğu için fiyatlar yükselmeye devam eder.',
   durum='Bir ülkede yıllık enflasyon %60\'tan %35\'e geriledi.', why=None)
mc('Bu haber hangi kavramla açıklanır?', ['Deflasyon', 'Dezenflasyon', 'Enflasyon', 'Dış ticaret açığı', 'Ekonomik büyüme'],
   'Fiyatlar genel düzeyi düşüyorsa (oran eksi) deflasyondur. Dezenflasyonda oran düşer ama hâlâ artıdır.',
   durum='Haber: "Ülkede tüketici fiyatları geçen yıla göre %2 azaldı; mağazalarda etiketler aşağı iniyor."')
mc('Tabloya göre hangisi söylenebilir?', ['Fiyatı en yavaş artan grup temel mallardır', 'Enerji fiyatları bir yılda düşmüştür', 'Gıda, hizmetten daha hızlı pahalanmıştır', 'Bütün grupların fiyatı aynı hızda artmıştır', 'Hizmet fiyatları yarı yarıya azalmıştır'],
   'Oranların hepsi pozitif, yani hepsi pahalanmıştır. En düşük artış %16,8 ile temel mallardadır; en yüksek artış hizmettedir.',
   tablo=TB(['Grup', 'Yıllık artış (%)'], ['Hizmet', '39,7'], ['Gıda', '37,5'], ['Enerji', '32,9'], ['Temel mallar', '16,8'], cap='Tüketici enflasyonu, Temmuz 2026'))
mc('Verilere göre ülkenin dış ticareti nasıl yorumlanır?', ['İthalat fazla olduğu için 92 milyar dolar açık vardır', 'İhracat fazla olduğu için 92 milyar dolar fazla vardır', 'İhracat ve ithalat birbirini dengelemiştir', 'Ülke yalnız ihracat yapmaktadır', 'Açık 638 milyar dolardır'],
   '365 − 273 = 92 milyar dolar. İthalat ihracattan büyük olduğu için dış ticaret açığı vardır.',
   durum='2025 yılında bir ülkenin ihracatı 273 milyar dolar, ithalatı 365 milyar dolar oldu.')
mc('Bu değişimin en uygun yorumu hangisidir?', ['Tasarruf sahiplerinin Türk lirasına güveni artmış olabilir', 'Bankalardaki toplam para azalmıştır', 'Halk birikimini bankadan çekip yastık altına taşımıştır', 'Döviz kullanımı yasaklanmıştır', 'TL mevduatın getirisi sıfırlanmıştır'],
   'Mevduatın içinde TL\'nin payı artmış, yabancı paranın payı azalmıştır. Bu bir pay bilgisidir; toplam tutar hakkında tek başına bilgi vermez.',
   durum='Bir ülkede toplam mevduat içinde TL\'nin payı üç yılda %32\'den %61,5\'e çıktı; yabancı paranın payı ise geriledi.')
mc('Tabloya göre hangisi söylenebilir?', ['Kayıt dışı çalışma tarımda daha yaygındır', 'Tarımda kayıt dışı çalışan yoktur', 'Kayıt dışı istihdam 2014\'ten beri artmıştır', 'Tarım dışı sektörde oran genel orandan yüksektir', 'Kayıt dışı istihdam 2025\'te sıfırlanmıştır'],
   'Tarım çıkarılınca oran düşüyorsa (25,9 → 16,8) genel oranı yukarı çeken tarımdır. Ayrıca iki oran da 2014\'e göre azalmıştır.',
   tablo=TB(['', '2014', '2025'], ['Genel', '%34,5', '%25,9'], ['Tarım dışı', '%22,5', '%16,8'], cap='Kayıt dışı istihdam oranı'))
mc('Tablodan hangisine ulaşılabilir?', ['Hanehalkı bütçesinin en büyük kısmı barınmaya gider', 'Aileler eğitimi ve sağlığı gereksiz bir harcama saymaktadır', 'Her aile gelirinin %26\'sını tasarruf eder', 'Gıda harcaması ulaştırmadan fazladır', 'Sağlık hizmetleri herkese ücretsizdir'],
   'Tablo yalnız harcama paylarını gösterir: en yüksek pay konut ve kiradadır. Payın düşük olması o alanın önemsiz bulunduğunu kanıtlamaz.',
   tablo=TB(['Harcama türü', 'Pay (%)'], ['Konut ve kira', '26,0'], ['Ulaştırma', '21,6'], ['Gıda', '18,1'], ['Sağlık', '2,3'], ['Eğitim', '1,6'], cap='Hanehalkı tüketim harcamaları, 2024'))
mc('Bu bilgilere göre hangi yorum yapılabilir?', ['Sektörler aynı anda aynı yönde gitmek zorunda değildir', 'Ekonomi büyüyorsa bütün sektörler büyür', 'İnşaat her yıl ekonominin en hızlı büyüyen sektörü olur', 'Tarımın küçülmesi ekonominin küçüldüğünü gösterir', 'Bir sektörün geçmiş performansı geleceği belirler'],
   'Toplam ekonomi büyürken bile bazı sektörler küçülebilir ve liderler dönemden döneme değişir.',
   durum='2025\'te ekonomi büyürken inşaat hızla büyüdü, tarım küçüldü. 2026\'nın ikinci çeyreğinde ekonomi yine büyüdü; bu kez tarım hızla büyürken inşaat küçüldü.')
onc('Enflasyonun yüksek olduğu bir ortamla ilgili hangileri söylenebilir?',
    ['Evde nakit tutan kişinin satın alma gücü düşer.', 'Aynı gelirle daha az mal ve hizmet alınabilir.', 'Fiyatlar genel düzeyi sürekli düşer.'],
    'I ve II', 'Enflasyon fiyatların sürekli artmasıdır; III deflasyonu anlatır.')
mc('Alıntıda tek başına yetersiz görülen ekonomik araçlara hangisi örnektir?', ['Yalnız faiz artırmak', 'Hukuka güveni güçlendirmek', 'Kurumların kapasitesini geliştirmek', 'Öngörülebilirliği korumak', 'Toplumsal dayanışmayı artırmak'],
   'Notlarda yalnız ekonomik araçların yetmediği; siyasi güven, kurumsal kapasite ve hukukun da gerektiği belirtilir. Faiz artırmak yalnız ekonomik bir araçtır.',
   durum='"Yaşanan sorunları çözmek için sadece ekonomik araçlar yetmez; güven, yönetişim ve adalet duygusu da gerekir."', eski_k='ekonomi-93a2740')
mc('Küçük bir işletme sahibi olan Hakan için en uygun ilk adım hangisidir?', ['KOSGEB, İŞKUR gibi kurumların desteklerini araştırmak', 'Kredi kartlarından nakit avans çekmek', 'Üretimi tamamen durdurup beklemek', 'Kayıt dışı işçi çalıştırarak üretim maliyetini düşürmek', 'Tanımadığı birinden yüksek faizle borç almak'],
   'Notlarda krediler pahalı ve sınırlıyken alternatif kaynak olarak devlet teşvikleri (KOSGEB, İŞKUR, TÜBİTAK…) gösterilir.',
   durum='Hakan yeni bir makine almak istiyor. Kredi faizleri çok yüksek, bankalar da kredi vermekte isteksiz.')
mc('"Küresel belirsizlik her ülkeyi, sektörü ve bireyi aynı ölçüde etkilemez." ifadesini en iyi destekleyen örnek hangisidir?',
   ['Petrol pahalanınca nakliyecinin daha çok zorlanması', 'Bütün ülkelerde enflasyonun aynı oranda artması', 'Bir krizde herkesin gelirinin aynı miktarda düşmesi', 'Gümrük vergilerinin hiçbir sektörü etkilememesi', 'Savaşın yalnız savaşan ülkeleri ilgilendirmesi'],
   'Aynı olay (petrol fiyatı) iki sektörü farklı derecede etkiliyor; ifadenin anlattığı budur.')
mc('Bir ekonomist neden bu artışı "gerçek zenginleşme" saymayabilir?', ['Artışın çoğu fiyat yükselişinden kaynaklanmış olabilir', 'Gayrisafi hasıla yalnız ithalatı ölçer', 'Üretim artınca ülkeler fakirleşir', 'Nominal rakamlar hiçbir zaman hesaplanmaz', 'Ekonomik büyüme parayla değil yalnız nüfus artışıyla ölçülür'],
   'Fiyatlar %40 artmışken üretimin parasal değeri %40 artıyorsa, üretilen miktar değişmemiş olabilir. Bu yüzden reel (fiyattan arındırılmış) büyümeye bakılır.',
   durum='Bir ülkede üretilen mal ve hizmetlerin toplam parasal değeri bir yılda %40 arttı. Aynı yıl fiyatlar da yaklaşık %40 yükseldi.')
mc('Bu üç öğrenciden hangisinin yorumu ya da yorumları doğrudur?', ['Yalnız Ali', 'Yalnız Berk', 'Yalnız Ceren', 'Ali ve Berk', 'Berk ve Ceren'],
   'Kişi başına gelir bir ortalamadır. Dağılım hakkında bilgi vermez, herkesin bu parayı kazandığını da göstermez.',
   durum='Haber: "Kişi başına gelir 18 bin dolara çıktı."\nAli: "Bu bir ortalamadır, gelirin nasıl dağıldığını göstermez."\nBerk: "Demek ki herkes yılda 18 bin dolar kazanıyor."\nCeren: "Demek ki ülkede yoksul kalmadı."')

# ===================================================================== 3. butce (18)
topic('butce')
mc('Notlardaki 50/30/20 kuralına göre Elif için en uygun öneri hangisidir?', ['Eğlence ve dışarıda yemek payını azaltmak', 'Birikimi tamamen bırakmak', 'Kirayı kredi kartıyla ödemek', 'Eksik kalan parayı her ay krediyle tamamlamak', 'Bütçe yapmayı bırakmak'],
   'İhtiyaçlar %50\'yi aşınca önce istekler kısılır. Birikimi bırakmak ya da borçlanmak sorunu büyütür.',
   durum='Elif\'in ihtiyaçları (kira, fatura, market) gelirinin %60\'ını, istekleri %35\'ini, birikimi %5\'ini oluşturuyor.')
mc('Bu gelir 50/30/20 kuralına göre bölünürse istekler ve birikim için kaç TL ayrılır?', ['12.000 TL istek, 8.000 TL birikim', '8.000 TL istek, 12.000 TL birikim', '20.000 TL istek, 8.000 TL birikim', '12.000 TL istek, 20.000 TL birikim', '10.000 TL istek, 10.000 TL birikim'],
   '40.000 × %30 = 12.000 TL istek; 40.000 × %20 = 8.000 TL birikim; kalan 20.000 TL ihtiyaç.',
   durum='Okan\'ın aylık geliri 40.000 TL.')
mc('Cem\'in acil durum fonuyla ilgili hangisi söylenebilir?', ['İhtiyaç anında zararına satmak zorunda kalabilir', 'Hisse satılamadığı için paraya hiçbir zaman ulaşamaz', 'Fonun büyüklüğü yanlış hesaplanmıştır', 'Hisse senedi en güvenli acil fon aracıdır', 'Fonun değeri hiçbir zaman değişmez'],
   'Acil fon riskli araçta tutulmaz: para gerektiği gün fiyat düşük olabilir. Yeri, ayrı ve kolay ulaşılan bir banka hesabıdır.',
   durum='Cem üç aylık giderine denk parayı ayırdı ve tamamıyla tek bir şirketin hisse senedini aldı. "Acil durum fonum hazır" diyor.')
mc('Acil durum fonunun günlük harcama hesabından ayrı tutulmasının asıl nedeni hangisidir?', ['Amaç dışı kullanımı önlemek ve takibi kolaylaştırmak', 'Daha yüksek kredi kartı limiti almak', 'Paraya ihtiyaç anında bile ulaşmayı imkânsız hâle getirmek', 'Vergi ödememek', 'Hisse senedi alımını kolaylaştırmak'],
   'Aynı hesapta durursa fark etmeden harcanır. Ayrı hesap hem korur hem izlemeyi kolaylaştırır.')
mc('Bütçe yapmayla ilgili hangi yorum en doğrudur?', ['Nil\'in bütçesi gerçekçi olmadığı için uygulanamamıştır', 'Bütçe yapmak kişileri mutsuz eder ve harcamayı artırır', 'Bütçe yalnız yüksek gelirliler içindir', 'Bütçede hiç istek harcaması olmamalıdır', 'Bir kez bozulan bütçe tamamen bırakılıp unutulmalıdır'],
   'Bütçe yaşam tarzına uygun, gerçekçi ve esnek olmalıdır. Harcamaları sıfırlamak bütçe değildir.',
   durum='Nil bütçesinde dışarıda yemek, sinema ve arkadaş buluşmalarına sıfır TL yazdı. İkinci hafta planı bozuldu ve "Bütçe bana göre değil" deyip bıraktı.')
mc('Aşağıdaki bütçe notlarından hangisi "gerçekçi olma" ilkesine aykırıdır?', ['"Ocakta zam gelirse kirayı ondan öderim"', '"Bu ay elektrik 900 TL gelebilir"', '"Ulaşıma geçen ayki kadar para ayırdım"', '"Beklenmedik gider için 1.000 TL bıraktım"', '"Market için haftalık limit koydum"'],
   'Bütçe bugünkü gelirle yapılır. Gelmemiş zam, miras ya da piyango üzerine plan kurulmaz.')
mc('Bu ailenin yaptığı, iyi bütçenin hangi özelliğine örnektir?', ['Esnek olması', 'Karmaşık olması', 'Gizli tutulması', 'Yıllık yapılması', 'Borca dayanması'],
   'Bir kalem artınca diğerini kısarak uyum sağlamak esnekliktir.',
   durum='Bu ay doğal gaz faturası beklenenden 1.200 TL fazla geldi. Aile, dışarıda yemek kalemini bu kadar azaltarak ayı dengede kapattı.')
mc('Tabloya göre Burak\'ın net değeri kaç TL\'dir?', ['350.000 TL', '1.650.000 TL', '1.000.000 TL', '650.000 TL', '−350.000 TL'],
   'Net değer = varlıklar − yükümlülükler = (800.000 + 150.000 + 50.000) − (600.000 + 50.000) = 350.000 TL.',
   tablo=TB(['Kalem', 'Tutar (TL)'], ['Araba', '800.000'], ['Banka hesabı', '150.000'], ['Altın', '50.000'], ['Araç kredisi borcu', '600.000'], ['Kredi kartı borcu', '50.000']))
mc('Bu iki kişi hakkında hangisi söylenebilir?', ['Net değeri daha yüksek olan Derya\'dır', 'Net değeri daha yüksek olan Kaan\'dır', 'İkisinin net değeri eşittir', 'Borcu olan herkesin net değeri eksidir', 'Net değer yalnız gelire bakılarak bulunur'],
   'Kaan: 3.000.000 − 2.800.000 = 200.000 TL. Derya: 500.000 − 0 = 500.000 TL. Çok varlığı olan değil, borcu düşülünce geriye çok kalan zengindir.',
   durum='Kaan\'ın 3.000.000 TL\'lik evi ve 2.800.000 TL konut kredisi borcu var. Derya\'nın 500.000 TL birikimi var, borcu yok.')
mc('Ela\'nın yaşadığı durum hangi kavramla açıklanır?', ['Fırsat maliyeti', 'Likidite riski', 'Nominal değer', 'Bileşik faiz', 'Vade uyumsuzluğu'],
   'Bir seçeneği seçerken vazgeçilen diğer seçenek, fırsat (alternatif) maliyetidir.',
   durum='Ela 15.000 TL\'sini konser ve tatile harcadı. Bu parayla almayı düşündüğü dil kursundan vazgeçmiş oldu.')
mc('Acil 50.000 TL\'ye ihtiyacı olan kişiler içinde en sağlıklı çözümü bulan hangisidir?', ['Üç aydır ayırdığı acil durum fonunu kullanan Suna', 'Kredi kartından nakit avans çeken Tarık', 'Fiyatı düşmüşken altınını satan Umut', 'Arabasını %25 indirimle hemen satan Vildan', 'Bireysel emeklilik sisteminden erken çıkan Yavuz'],
   'Acil durum fonu anında ve maliyetsiz ulaşılan tek seçenektir. Diğerlerinin faiz, zararına satış ya da birikim kaybı gibi maliyetleri vardır.')
onc('Acil durum fonuyla ilgili hangileri doğrudur?', ['Yaklaşık üç aylık giderleri karşılayacak büyüklükte olmalıdır.', 'Yastık altında tutulması en güvenli yoldur.', 'Kolayca ulaşılabilir olmalıdır.'],
    'I ve III', 'Yastık altındaki para çalınma ve kaybolma riski taşır, ayrıca enflasyona karşı erir. Fon banka hesabında tutulur.')
mc('Rıza\'nın ilk yapması gereken hangisidir?', ['Sapmanın nedenini bulmak', 'Bütçeyi tamamen bırakmak', 'Kredi kartı limitini artırmak', 'Gelecek ay hiç market alışverişi yapmamak', 'Farkı görmezden gelip aynı limiti sürdürmek'],
   'Notlara göre gider kalemindeki sapmanın nedeni araştırılır: geçiciyse izlenir, kalıcıysa limit güncellenir.',
   durum='Rıza marketi 8.000 TL olarak planlamıştı, 11.000 TL harcadı.')
mc('"Bütçe sizi kısıtlamaz, özgürleştirir." sözünün en uygun açıklaması hangisidir?', ['Parayı bilerek yönlendiren kişi hedefine göre seçim yapabilir', 'Bütçe yapan kişi istediği kadar harcayabilir', 'Bütçe yapan kişinin geliri zamanla kendiliğinden artmaya başlar', 'Özgür olmak için hiç harcama yapmamak gerekir', 'Bütçe yalnız borcu olanlar için zorunludur'],
   'Kontrol sende olunca paranın nereye gideceğini sen seçersin; özgürlük budur.')
mc('"Küçük masraflara çok dikkat edin; ufacık bir sızıntı koca bir gemiyi batırır." sözüne uygun davranış hangisidir?', ['Kullanılmayan üç aboneliği iptal etmek', 'Yalnız ev ve araba gibi büyük harcamaları izlemek', 'Küçük harcamaları bütçeye yazmamak', 'Küçük tutarları kredi kartına taksitlemek', 'Bozuk paraları önemsiz görmek'],
   'Franklin\'in sözü küçük ama sürekli kayıplara işaret eder; kullanılmayan abonelik tam olarak böyle bir sızıntıdır.')
mc('Bütçe yaparken enflasyonu dikkate alan kişi hangisidir?', ['Gelecek yılki okul masrafını bugünkünden yüksek planlayan Gaye', 'Üç yıl sonraki tatil için bugünkü fiyatı esas alan Hilmi', 'Birikimini evde nakit tutan İnci', 'Bu yılki market limitini iki yıl değiştirmeyen Jale', 'Geçen yılki kirayı bu yıl da aynı yazan Kadir'],
   'Paranın zaman değeri nedeniyle gelecekteki masraf bugünkü fiyatla hesaplanmaz.')
mc('Harçlıkla ilgili bu görüşten hangisi çıkarılabilir?', ['Küçük tutarı yönetmek, ileride büyük tutarı yönetmeye hazırlar', 'Çocuklara harçlık verilmemelidir', 'Harçlığın tamamı mutlaka biriktirilmelidir', 'Para yönetimi ancak iş hayatında öğrenilir', 'Harçlık miktarı arttıkça çocuğun para bilinci kendiliğinden artar'],
   'Notlarda harçlık "ilk deneyim alanı" olarak geçer: küçük denemeler ileride büyük kararları kolaylaştırır.',
   durum='"Harçlık yalnız harcama aracı değil, para yönetiminin ilk deneyim alanıdır."')
onc('Bir ailenin bütçesini birlikte yapmasının yararlarıyla ilgili hangileri söylenebilir?', ['Hedefler ortak olduğu için uyum artar.', 'Masraf azaltma konusunda yeni fikirler çıkar.', 'Bütçenin takip edilmesine gerek kalmaz.'],
    'I ve II', 'Ortak bütçe iletişimi ve sahiplenmeyi artırır; ama takip her durumda gerekir.')

# ===================================================================== 4. para (15)
topic('para')
mc('Leyla\'nın bir yıllık sonucu nasıl yorumlanır?', ['Parası arttı ama satın alma gücü azaldı', 'Parası da satın alma gücü de arttı', 'Parası azaldı, satın alma gücü arttı', 'Reel olarak %30 kazandı', 'Enflasyon mevduatı etkilemediği için kaybı yok'],
   'Nominal getiri %30, enflasyon %40: reel getiri 1,30 / 1,40 − 1 ≈ −%7,14. Hesaptaki tutar büyüse de alabildiği mal azalmıştır.',
   durum='Leyla parasını yıllık %30 faizle mevduata yatırdı. O yıl enflasyon %40 oldu.')
mc('Tabloya göre hangi yatırımcı yıl sonunda satın alma gücünü artırmıştır?', ['Yalnız Musa', 'Yalnız Nehir', 'Yalnız Oya', 'Musa ve Nehir', 'Nehir ve Oya'],
   'Enflasyon %35. Yalnız Musa\'nın getirisi (%42) bunun üstündedir. Nehir\'inki tam enflasyon kadar (değişmez), Oya\'nınki altındadır (kaybeder).',
   tablo=TB(['Yatırımcı', 'Yıllık getiri'], ['Musa', '%42'], ['Nehir', '%35'], ['Oya', '%20'], cap='Aynı yıl enflasyon: %35'))
mc('Tablodan hangisi çıkarılamaz?', ['Altın önümüzdeki yıl da en çok kazandıracaktır', 'Bu yıl dolar yatırımcısı reel olarak kaybetmiştir', 'Altın bu dönemin en çok kazandıran aracıdır', 'Mevduat enflasyonun üzerinde getiri sağlamıştır', 'Borsa endeksi enflasyonun gerisinde kalmıştır'],
   'Tablo geçmişi gösterir. Geçmiş getiri, gelecekte aynı sonucun alınacağını kanıtlamaz.',
   tablo=TB(['Araç', 'Yıllık reel getiri (%)'], ['Külçe altın', '+66,4'], ['Mevduat', '+4,4'], ['BİST 100', '−3,2'], ['Dolar', '−6,9'], cap='Ocak 2026, TÜFE ile indirgenmiş'))
mc('İki hesap arasındaki farkın nedeni hangisidir?', ['İkincisinde faize de faiz işlemesi', 'Birincisinde anaparanın azalması', 'İkincisinin vadesinin daha kısa olması', 'Birincisinde enflasyonun hesaba katılması', 'İkincisinde anaparanın iki kat olması'],
   'Basit faiz yalnız anaparaya işler: 10.000 + 2.000 + 2.000. Bileşik faizde ikinci yıl 12.000 TL üzerinden hesaplanır.',
   durum='10.000 TL iki yıl boyunca yıllık %20 faizle değerlendiriliyor. Birinci hesapta sonuç 14.000 TL, ikinci hesapta 14.400 TL oluyor.')
mc('Pınar\'ın yaptığı çeşitlendirme için hangisi doğrudur?', ['Şirket riski azaldı, sektör riski sürüyor', 'Hem şirket hem de sektör riski tamamen yok oldu', 'Piyasa riski tamamen ortadan kalktı', 'Riski tek hisse almaya göre arttı', 'Ülke riski sıfırlandı'],
   'Bir banka batsa diğerleri dengeleyebilir (şirket riski azalır); ama bankacılık sektörü kötüleşirse beşi birden düşer.',
   durum='Pınar bütün parasıyla beş farklı bankanın hisse senedini aldı.')
mc('Bu olay hangi riske örnektir?', ['Piyasa (sistematik) riski', 'Şirkete özgü risk', 'Sektöre özgü risk', 'Operasyonel risk', 'Likidite riski'],
   'Herkesi aynı anda etkileyen olay piyasa riskidir ve çeşitlendirmeyle tamamen ortadan kaldırılamaz.',
   durum='Dünya çapında bir salgın çıktı. Serkan hisselerini on ayrı sektöre ve üç ülkeye dağıtmıştı ama hepsi aynı anda değer kaybetti.')
mc('"Bütün yumurtaları tek sepete koymayın." sözüne uygun davranan kim?', ['Birikimini mevduat, tahvil, altın ve fona bölen Tülay', 'Bütün parasıyla arsa alan Ufuk', 'Parasını tek bir kripto varlığa yatıran Vedat', 'Birikimini tek şirketin hissesine koyan Yelda', 'Parasının tamamını evindeki kasada altın olarak saklayan Ziya'],
   'Söz çeşitlendirmeyi anlatır: birikimi farklı araçlara dağıtmak.')
mc('Bu kişiye verilecek en uygun cevap hangisidir?', ['Yüksek getiri beklentisi yüksek riskle birlikte gelir', 'Doğru uygulamayı bulan herkes için risksiz kazanç mümkündür', 'Az bilinen yatırımlar daha güvenlidir', 'Kısa vadede her yatırım mutlaka kazandırır', 'Getiri ile risk arasında bir ilişki yoktur'],
   'Risk ile getiri doğru orantılıdır. "Risksiz ve çok yüksek kazanç" sözü tek başına uyarı işaretidir.',
   durum='"Öyle bir yatırım buldum ki ayda %50 kazandırıyor ve hiç riski yok!"')
mc('Emre\'nin davranışı hangi kavramla açıklanır?', ['Sürü psikolojisi', 'Çeşitlendirme', 'Reel getiri', 'Vade uyumsuzluğu', 'Fırsat maliyeti'],
   'Araştırmadan, yalnız herkes yaptığı için aynı yatırıma yönelmek sürü psikolojisidir.',
   durum='Emre neden aldığını bilmediği bir hisseyi "Herkes alıyor, geç kalmayayım" diyerek satın aldı.')
mc('Kaldıraçlı işlemle ilgili hangi yorum doğrudur?', ['Kazancı da kaybı da büyütür', 'Yalnız kazancı büyütür', 'Riski tamamen ortadan kaldırır', 'Yatırım tutarını güvence altına alır', 'Küçük yatırımcı için en güvenli yoldur'],
   '1.000 TL teminatla 10.000 TL\'lik işlem yapılıyorsa %10\'luk düşüş teminatın tamamını siler. Notlarda yüksek kaldıraçtan uzak durulması önerilir.',
   durum='Bir platform "1.000 TL yatır, 10.000 TL\'lik işlem yap" diyor.')
onc('Paranın zaman değeriyle ilgili hangileri doğrudur?', ['Bugünkü 100 TL, iki yıl sonraki 100 TL\'den değerlidir.', 'Enflasyon paranın zaman içinde değer kaybetmesine yol açar.', 'Para evde saklanırsa değerini korur.'],
    'I ve II', 'Evde saklanan paranın nominal değeri değişmez ama satın alma gücü enflasyonla erir.')
mc('Faizle ilgili hangi yorum en doğrudur?', ['Borç veren için getiri, borç alan için maliyettir', 'Hem borç alan hem de borç veren için bir maliyettir', 'Hem borç alan hem borç veren için getiridir', 'Yalnız bankaları ilgilendirir', 'Vadeden bağımsız olarak hep aynıdır'],
   'Aynı faiz oranı, hangi tarafta olduğuna göre kazanç ya da giderdir.')
mc('Buffett\'ın bu önerisini uygulayan kişi hangisidir?', ['Maaşı yatınca önce birikimini ayırıp kalanla geçinen Aslı', 'Ay sonunda para kalırsa biriktiren Bora', 'Birikimini yıl sonuna erteleyen Canan', 'Harcamasını kartla yapıp birikmeyi bekleyen Doruk', 'Yıl sonunda ikramiye gelince biriktirmeye başlayacak olan Eren'],
   'Öneri sırayı değiştirir: önce tasarruf, sonra harcama.',
   durum='"Harcadıktan sonra kalanı biriktirmeyin; biriktirdikten sonra kalanı harcayın."')
mc('Aşağıdaki eşleştirmelerden hangisi vadeye en uygundur?', ['10 yıl sonraki emeklilik için hisse ağırlıklı fon', 'Gelecek haftaki kira için hisse senedi', 'Üç gün sonraki fatura için arsa', 'Bir ay sonraki acil ihtiyaç için uzun vadeli tahvil', '20 yıllık hedef için sürekli vadesiz hesap'],
   'Yakın ihtiyaç için likit ve düşük riskli araç, uzak hedef için kısa vadede oynak ama uzun vadede getirisi yüksek araç seçilir.')
mc('Finansal önceliklerle ilgili bu iki kişi için en doğru yorum hangisidir?', ['Öncelikler farklı olabilir; ikisi de durumuna göre tutarlıdır', 'Filiz yanlış yapıyor, borç en son kapatılır', 'Gökhan yanlış yapıyor, emeklilik gereksizdir', 'Herkesin öncelik sırası aynı olmalıdır', 'Öncelik sırası belirlemek yalnız yüksek gelirli kişiler için gereklidir'],
   'Notlarda "doğru, yanlış yok; öncelikler farklı" denir. Yüksek faizli borcu olan biri için borç kapatmak, borcu olmayan için emeklilik öne geçebilir.',
   durum='Yüksek faizli kart borcu olan Filiz\'in önceliği borcunu kapatmak. Borcu olmayan Gökhan her ay emekliliği için para ayırıyor.')

# ===================================================================== 5. banka (18)
topic('banka')
mc('Bu olaydaki temel hata hangisidir?', ['Kart limitini kendi geliri gibi görmek', 'Kredi kartı kullanmak', 'Banka hesabı açmak', 'Alışverişte kart kullanıp her seferinde fiş almak', 'Limiti düşük bir kart seçmek'],
   'Limit bankanın verdiği kredidir, kişinin parası değildir. Harcama gelire göre planlanır.',
   durum='Aylık geliri 30.000 TL olan İpek\'in kart limiti 90.000 TL\'ye çıkarıldı. "Demek ki artık 90.000 TL harcayabilirim" dedi.')
mc('İki karttan hangisi harcama kontrolü zor olan biri için daha uygundur ve neden?', ['Banka kartı; hesaptaki paradan fazlası harcanamaz', 'Kredi kartı; borç asla faiz doğurmaz', 'Banka kartı; daha fazla taksit yapılabilir', 'Kredi kartı; limit, kişinin bankadaki kendi parasıdır', 'İkisi de aynıdır; aralarında fark yoktur'],
   'Banka kartı hesaptaki bakiyeyle sınırlıdır; bu yüzden sahip olunmayan paranın harcanmasını engeller.')
mc('Kart ekstresine göre Kemal\'in seçimiyle ilgili hangisi söylenebilir?', ['Kalan borca faiz işler ve borcu büyür', 'Borcunun tamamı kapanmış olur', 'Hiç faiz ödemeden bir ay daha zaman kazanmış olur', 'Banka kalan borcu siler', 'Kart limiti kadar geliri artar'],
   'Asgari ödeme yalnız gecikmeyi önler; kalan tutara faiz işler. Doğru olan mümkünse tamamını ödemektir.',
   tablo=TB(['Ekstre', 'TL'], ['Dönem borcu', '20.000'], ['Asgari ödeme', '8.000'], ['Kemal\'in ödediği', '8.000']))
mc('Lale\'nin yaptığı işlemle ilgili hangisi doğrudur?', ['Nakit avanstır; ücret alınır ve faiz hemen başlar', 'Banka kartı işlemidir; ücretsizdir', 'Mevduat çekimidir; faiz getirir', 'Taksitli alışveriştir; faiz son ödeme gününden sonra başlar', 'Havaledir; yalnız masraf ödenir'],
   'Kredi kartıyla ATM\'den para çekmek nakit avanstır. Alışverişten farkı, faizin beklemeden işlemeye başlamasıdır.',
   durum='Lale\'nin banka hesabında para yoktu. Kredi kartıyla ATM\'den 5.000 TL çekti.')
mc('Bankanın temel geliri bu örnekte nasıl oluşur?', ['Krediye uyguladığı faiz, mevduata verdiğinden yüksek olduğu için', 'Mevduata verdiği faiz, krediden aldığından yüksek olduğu için', 'Mevduatların tamamını kasada tuttuğu için', 'Borç alanla borç vereni doğrudan tanıştırdığı için', 'Kredileri geri istemediği için'],
   'Aradaki faiz farkı (bu örnekte 15 puan) bankanın temel geliridir; giderler ve ödenmeyen krediler bundan düşülür.',
   durum='Bir banka mevduata yıllık %35 faiz veriyor, topladığı parayla yıllık %50 faizli kredi kullandırıyor.')
mc('Hangi kredi teklifi toplamda daha ucuzdur?', ['A bankası; toplam geri ödemesi daha düşük', 'B bankası; hem vadesi uzun hem taksiti düşük', 'B bankası; vadesi daha uzun', 'İkisi aynıdır; çekilen tutar eşit', 'Karar verilemez; taksitler farklı'],
   'A: 12 × 10.500 = 126.000 TL. B: 24 × 6.500 = 156.000 TL. Düşük taksit ucuz kredi demek değildir; toplam geri ödemeye bakılır.',
   tablo=TB(['', 'A bankası', 'B bankası'], ['Kredi', '100.000 TL', '100.000 TL'], ['Vade', '12 ay', '24 ay'], ['Aylık taksit', '10.500 TL', '6.500 TL']))
mc('Mevduat sigortası (kişi ve kuruluş başına 1.200.000 TL) açısından hangi yorum doğrudur?', ['Parayı iki bankaya bölmek tamamını sigorta kapsamına alır', 'Tek bankada 2.000.000 TL tamamen sigortalıdır', 'Sigorta yalnız kredi borçlarını karşılar', 'Yatırım fonları da aynı sigortadan yararlanır', 'Sigorta sınırı bütün bankalardaki toplam para için tek kez uygulanır'],
   'Sınır her bankada ayrı ayrı uygulanır: iki bankada 1.000.000\'ar TL tutarsa hepsi sınırın altında kalır.',
   durum='Metin\'in 2.000.000 TL mevduatı var ve hepsini tek bir bankada tutuyor.')
mc('Nuray\'ın kredi notu zamanla neden yükselmiştir?', ['Borcunu düzenli ve asgarinin üzerinde ödediği için', 'Hiç finansal ürün kullanmadığı için', 'Kart limitini sürekli doldurduğu için', 'Çok sayıda bankaya aynı anda kredi başvurusu yaptığı için', 'Banka kartıyla para çektiği için'],
   'Düzenli ve asgarinin üstünde ödeme kredibiliteyi artırır; sonraki kredi başvurularını olumlu etkiler.',
   durum='Nuray iki yıldır kart borcunu son ödeme gününden önce ve tamamını ödeyerek kapatıyor. Bankaya başvurduğunda kredi notunun yükseldiğini öğrendi.')
mc('Notlardaki "vade, kullanım süresine uymalı" düşüncesine göre hangi borçlanma anlamsızdır?', ['Bir haftada bitecek benzini 9 taksitle almak', 'Beş yıl kullanılacak buzdolabını 6 taksitle almak', 'Yıllarca kullanılacak yatağı 9 taksitle almak', 'Eğitim için uzun vadeli kredi kullanmak', 'Uzun süre oturulacak ev için konut kredisi almak'],
   'Tüketilip biten bir şeyin borcunu aylarca ödemek anlamsızdır; ürün bitmiş, borç sürüyordur.')
mc('Bir kişi yatırım için yıllık %45 maliyetle borç alıyor. Bu kararın mantıklı olması için hangisi gerekir?', ['Beklenen getirinin borcun bileşik maliyetini aşması', 'Borcun vadesinin mümkün olduğu kadar uzun tutulması', 'Yatırımın arkadaş tavsiyesi olması', 'Getirinin borç faizine eşit olması', 'Borcun kredi kartından alınması'],
   'Getiri borcun maliyetinin altında ya da ona eşitse kişi kazanmaz; üstelik getiri kesin değil, borç kesindir.')
mc('Bu ödeme sistemi sorunu hangi riske örnektir?', ['Operasyonel risk', 'Likidite riski', 'Kredi riski', 'Yasal risk', 'Kur riski'],
   'Yazılım, donanım ya da personel hatasından doğan aksama operasyonel risktir.',
   durum='Bir bankanın yazılım güncellemesindeki hata yüzünden kart ödemeleri üç saat boyunca alınamadı.')
mc('Bu durum hangi riskin tanımına uyar?', ['Sistemik risk', 'Operasyonel risk', 'Yasal risk', 'Faiz riski', 'Transfer riski'],
   'Bir katılımcının sorununun zincirleme olarak diğerlerine yayılması sistemik risktir.',
   durum='Büyük bir banka ödemelerini yapamayınca ondan para bekleyen diğer bankalar da kendi ödemelerini yapamaz hâle geldi.')
mc('Aşağıdaki işlem–sistem eşleştirmelerinden hangisi yanlıştır?', ['Çek takası – BKM', 'Bankalar arası para gönderme – EFT', 'Kartlı ödeme – BKM', 'Temassız ödeme – NFC', 'Karekodla ödeme – QR kod'],
   'Çeklerin takası Takasbank bünyesindeki çek takas sistemiyle yapılır; BKM kartlı ödemelerin merkezidir.')
onc('Kredi kartını doğru kullanan biri için hangileri söylenebilir?', ['Ekstresini her ay inceler.', 'Harcamasını son ödeme tarihine göre planlar.', 'Limitini kendi parası sayar.'],
    'I ve II', 'Limit bankanın verdiği kredidir; III yanlış bir bakıştır.')
mc('Osman borçlarını ve ödeme geçmişini toplu olarak görmek istiyor. En uygun yol hangisidir?', ['e-Devlet\'ten ücretsiz Risk Merkezi raporu almak', 'Her mağazaya tek tek sormak', 'Sosyal medyadaki "kredi notu öğren" linkine girmek', 'Kart şifresini telefonda arayan kişiye söylemek', 'Merkez Bankası\'nda hesap açtırmak'],
   'Kredi, kart limitleri ve gecikmeler Risk Merkezi raporunda toplanır; e-Devlet\'ten ücretsiz alınır.')
mc('"Karttan harcarken canın yanmıyor, nakit verirken daha tutucusun." sözünden hangi önlem çıkarılabilir?', ['Kontrol için nakit ya da banka kartı kullanmak', 'Bütün alışverişleri tek bir kredi kartıyla yapmak', 'Kart limitini en yükseğe çıkarmak', 'Harcamaları hiç yazmamak', 'Nakit kullanımını tamamen bırakmak'],
   'Kartla ödeme harcamayı daha az hissettirir. Nakit ya da banka kartı, paranın azaldığını gösterdiği için frenler.')
mc('Bankacılıktaki "vade uyumsuzluğu" en iyi hangi örnekle açıklanır?', ['Mevduatın 1 aylık, konut kredisinin 10 yıllık olması', 'Aynı müşterinin iki farklı bankada mevduat hesabı olması', 'Kredi faizinin mevduat faizinden yüksek olması', 'Kart borcunun son ödeme gününde ödenmesi', 'Mevduatın hem TL hem döviz olabilmesi'],
   'Banka kısa vadeli para toplayıp uzun vadeli kredi verir; mevduat sahibi parasını erken isteyebilir. Bu fark vade uyumsuzluğudur.')
mc('Mağazadaki bu teklif karşısında yapılacak en doğru davranış hangisidir?', ['Taksitli toplam ile peşin fiyatı karşılaştırmak', 'Taksit varsa her zaman taksitli almak', 'Yalnız aylık taksitin bütçeye uygunluğuna bakmak', 'Kasada soru sormadan ödeme yapmak', 'Ürünü iki karta bölüp daha çok almak'],
   '9 × 2.600 = 23.400 TL; peşin fiyattan 3.400 TL fazla. Taksitli fiyat her zaman peşin fiyata eşit değildir.',
   durum='"Çamaşır makinesi peşin 20.000 TL, 9 taksitle ayda yalnız 2.600 TL!"')

# ===================================================================== 6. risk (16)
topic('risk')
mc('Şule hangi riskle karşı karşıyadır?', ['Likidite riski', 'Kur riski', 'Operasyonel risk', 'Transfer riski', 'Politik risk'],
   'Değerli bir varlığı var ama hızlıca nakde çeviremiyor: likidite riski.',
   durum='Şule\'nin 2.000.000 TL değerinde bir tarlası var. Acil paraya ihtiyacı oldu, üç aydır alıcı bulamıyor.')
mc('Taner\'in durumunda ortaya çıkan risk ve yapılan hata hangisidir?', ['Kur riski; gelirinden farklı para biriminde borçlanmak', 'Faiz riski; piyasa oynakken sabit faizli kredi kullanmak', 'Likidite riski; ev satın almak', 'Operasyonel risk; bankayla çalışmak', 'Kredi riski; borcunu düzenli ödemek'],
   'TL kazanan biri dövizle borçlanırsa kur artınca borcu TL olarak büyür. Not: geliriniz hangi para birimindeyse o parayla borçlanın.',
   durum='Maaşını TL alan Taner, faizi düşük diye dolar kredisi çekti. Dolar kuru yükselince aylık taksitinin TL karşılığı iki katına çıktı.')
mc('Ümit\'in aylık geliri 50.000 TL. Ev kredisi yok. Notlardaki kurala göre aylık toplam borç ödemesi en fazla kaç TL olmalıdır?', ['12.500 TL', '20.000 TL', '25.000 TL', '5.000 TL', '15.000 TL'],
   'Ev kredisi yoksa sınır gelirin %25\'idir: 50.000 × 0,25 = 12.500 TL. (Ev kredisi olsaydı %40 = 20.000 TL.)')
mc('Bu ailenin borç yükü notlardaki kurala göre nasıl yorumlanır?', ['Uygundur; ev kredisi olduğu için %40 sınırının altındadır', 'Aşırıdır; ev kredisi olsa da %25 aşılamaz', 'Uygundur; düzenli geliri olan aile için borç sınırı yoktur', 'Aşırıdır; borcun gelire oranı %60\'tır', 'Yorumlanamaz; evin fiyatı bilinmiyor'],
   '(20.000 + 8.000) / 80.000 = %35. Ev kredisi varsa sınır %40\'tır.',
   durum='Aylık geliri 80.000 TL olan bir aile, 20.000 TL konut kredisi ve 8.000 TL diğer taksitleri ödüyor.')
mc('Aşağıdaki borçlardan hangisi "değeri artacak şey için borçlanma" önerisine en uygundur?', ['Meslek kazandıran bir eğitim için alınan kredi', 'Arkadaşlara gösterişli yemek ısmarlamak için kart borcu', 'Yeni çıkan telefonu almak için kredi', 'Tatil fotoğrafları için pahalı kıyafet taksiti', 'Eski yaşam standardını sürdürmek için kart borcu'],
   'Notlarda ev, eğitim ve iyi bir proje için borçlanmak makul görülür. Diğerleri "anlamsız borç" örnekleridir.')
mc('Vildan\'a verilecek, notlardaki yaklaşıma en uygun öneri hangisidir?', ['Kendi bütçesini koruyup durumunu açıkça anlatması', 'İlişki bozulmasın diye hemen kredi çekmesi', 'Kredi kartından nakit avans çekip vermesi', 'Kefil olup konuyu kimseye söylememesi', 'Parayı verip geri istememeyi baştan kabul etmesi'],
   'Not: "Kolayı değil doğruyu seçin; kendini korumak bencillik değil. Siz de batarsanız kimseye yaramaz."',
   durum='Vildan\'ın kuzeni "Benim için kredi çek, ben öderim" diyor. Vildan\'ın bütçesi zaten sıkışık.')
mc('Bu tabloyu okuyan birinin çıkaracağı doğru sonuç hangisidir?', ['Belirsizlik artınca insanlar daha kısa vadeyi tercih eder', 'Belirsizlik artınca vadeler uzar', 'Belirsizlik düzeyi ile tercih edilen vade arasında ilişki yoktur', 'Belirsizlik azalınca kimse yatırım yapmaz', 'Uzun vadede risk her zaman sıfırdır'],
   'Notlardaki ilişki: belirsizlik arttıkça vade azalır; çünkü geleceği görmek zorlaşır.',
   tablo=TB(['Belirsizlik düzeyi', 'Tercih edilen ortalama vade'], ['Düşük', '24 ay'], ['Orta', '9 ay'], ['Yüksek', '1 ay']), eski_k='risk-6030c21')
mc('İhracatçı şirketin yaptığı işlem ne amaç taşır?', ['Kuru bugünden sabitleyip riski yönetmek', 'Riski tamamen yok edip kazancı garantilemek', 'Vergiden kaçınmak', 'Daha fazla borç almak', 'Hisse fiyatını yükseltmek'],
   'Bu hedging\'dir (korunma). Riski yok etmez; belirsizliği yönetilebilir hâle getirir.',
   durum='Üç ay sonra 100.000 euro alacak bir ihracatçı, kurun düşmesinden çekinip bankayla bugünden belirlenen kurdan forward sözleşmesi yaptı.')
mc('Risk yönetimiyle ilgili en doğru ifade hangisidir?', ['Riskler sıfırlanamaz ama tespit edilip yönetilebilir', 'İyi bir plan bütün riskleri yok eder', 'Risk alan kişi mutlaka kaybeder', 'Risk yönetimi bireylerin değil yalnız şirketlerin işidir', 'Riski yönetmenin tek yolu yatırım yapmamaktır'],
   'Notlarda: "Riskler kaçınılmaz, yönetilebilir." Yönetmek; tanımak, sonra kabul etmek ya da azaltmaktır.')
mc('Aşağıdaki borç nedenlerinden hangisi notlarda "mecburi borç" olarak değerlendirilir?', ['Beklenmedik bir ameliyat gideri', 'Komşununki gibi bir araba almak', 'Bütçeyi aşan lüks bir ev', 'Beklenen ama gelmeyen maaş zammı', 'Sosyal medyada iyi görünmek'],
   'Sağlık, ayrılık/vefat, acil durum ve yakınına yardım mecburi borç örnekleridir. Diğerleri "anlamsız borç" başlığındadır.')
onc('Kur riski taşıyan durumlar hangileridir?', ['TL geliri olan birinin euro borcu olması', 'Birikiminin tamamını dolara çeviren biri', 'TL geliri olan birinin TL kredisi olması'],
    'I ve II', 'Kur değişince I\'de borcun, II\'de birikimin TL değeri değişir. III\'te gelir ve borç aynı para birimindedir.')
mc('Bu iki durum sırasıyla hangi risklere örnektir?', ['Kredi riski – Faiz riski', 'Likidite riski – Kur riski', 'Operasyonel risk – Kredi riski', 'Faiz riski – Kredi riski', 'Kur riski – Likidite riski'],
   'Vadesinde ödenmeme kredi riskidir. Faiz değişince varlığın fiyatının değişmesi faiz riskidir.',
   durum='1) Şirket, vadesi gelen tahvilinin parasını yatırımcıya ödeyemedi.\n2) Piyasa faizleri yükselince elindeki tahvilin fiyatı düştü.')
mc('"Başarılı para yönetiminin temeli ne kadar kazandığın değil, ne kadar harcadığındır." görüşünü destekleyen örnek hangisidir?', ['35.000 TL kazanıp 6.000 TL biriktiren Zeki', '120.000 TL kazanıp 125.000 TL harcayan Arda', 'Maaşı artınca aynı oranda harcaması artan Berna', 'Yüksek gelirine rağmen kart borcu biriken Cihan', 'Ek iş bulup kazandığının hepsini harcayan Dilek'],
   'Zeki daha az kazansa da gelir–gider farkını olumlu tutuyor. Diğerlerinde gelir yüksek ya da artıyor ama birikim yok.')
mc('Ev almak isteyen bu çift için notlara en uygun yol hangisidir?', ['Peşinatı biriktirip bütçeye uygun ev seçmek', 'Peşinatı ihtiyaç kredisiyle karşılamak', 'Peşinatı kredi kartından nakit avansla ödemek', 'Dövizle borçlanıp daha büyük ev almak', 'Gelirin %70\'ini taksite ayırmak'],
   'Notlar: ev peşinatı için borç almayın, biriktirin; bütçeyi aşan ev anlamsız borçtur. Tadilat, vergi, fatura gibi ek masraflar da hesaba katılır.',
   durum='Yeni evli bir çiftin ev için peşinatı yok. Satıcı "Peşinat için de kredi çekin, hemen alın" diyor.')
mc('Riskler ve korunma yolları eşleştirilirken hangisi yanlış olur?', ['Kur riski – birikimin hepsini tek dövize yatırmak', 'Sağlık gideri riski – sağlık sigortası', 'Tek hissede kalma riski – çeşitlendirme', 'Beklenmedik gider riski – üç aylık acil durum fonu', 'Deprem hasarı riski – DASK'],
   'Bütün birikimi tek dövize yatırmak kur riskini azaltmaz, artırır.')
mc('Şirketin yöneticisi hangi risk türünü anlatmaktadır?', ['Transfer riski', 'Likidite riski', 'Fiyat riski', 'Çalışan riski', 'Faiz riski'],
   'Kazancın dövize çevrilip yurt dışına çıkarılmasına izin verilmemesi transfer riskidir.',
   durum='"O ülkede iyi kazandık ama hükûmet paramızı dolara çevirip ülkemize göndermemize izin vermiyor."')

# ===================================================================== 7. guvenlik (12)
topic('guvenlik')
mc('Bu arama karşısında yapılması gereken en doğru şey hangisidir?', ['Telefonu kapatıp bankayı resmî numarasından aramak', 'Kodu söyleyip işlemi iptal ettirmek', 'Arayanın sicil numarasını alıp kodu vermek', 'Söylenen tuşlara basıp işlemi durdurmak', 'Hesaptaki parayı söylenen "güvenli hesaba" göndermek'],
   'Banka tek kullanımlık kodu istemez; numara da taklit edilebilir. Görüşme kesilir, banka kişinin kendisi tarafından aranır.',
   durum='Telefonda bankanın çağrı merkezine çok benzeyen bir numara var. Ses "Hesabınızdan şüpheli işlem yapılıyor, iptal için size gelen SMS kodunu okuyun" diyor.')
mc('Bu mesajda dolandırıcılığın hangi adımı öne çıkmaktadır?', ['Baskı kurma', 'Güven kazanma', 'Hedging yapma', 'Çeşitlendirme', 'Doğrulama'],
   '"Son 10 dakika" ve ceza tehdidi acele ettirerek düşünmeyi engeller: baskı kurma adımıdır.',
   durum='"Hesabınız 10 dakika içinde kapatılacak, yasal işlem başlayacak!"')
mc('Dolandırıcının izlediği yol hangi sırayla ilerlemiştir?', ['Güven kazanma → baskı kurma → işlem isteme', 'İşlem isteme → güven kazanma → baskı kurma', 'Baskı kurma → işlem isteme → güven kazanma', 'Güven kazanma → işlem isteme → baskı kurma', 'İşlem isteme → baskı kurma → güven kazanma'],
   'Önce polis kimliğiyle güven, sonra "adınız suça karıştı" diyerek baskı, en son para isteği.',
   durum='Arayan kişi önce kendini polis olarak tanıttı. Ardından "Adınız bir suça karıştı, kimseye söylemeyin" dedi. En sonunda altınlarını bir adrese bırakmasını istedi.')
mc('Figen\'in yapması gereken ilk şey hangisidir?', ['Arkadaşını arayıp isteği doğrulamak', 'Parayı hemen gönderip durumu sonra sormak', 'Mesajı başka arkadaşlarına iletmek', 'Kart bilgisini mesajla paylaşmak', 'Tutarın yarısını göndermek'],
   'Hesap ele geçirilmiş olabilir. Yakından gelen para isteği başka bir kanaldan (arama, yüz yüze) doğrulanır.',
   durum='Figen\'e yakın arkadaşının sosyal medya hesabından "Acil 5.000 TL lazım, şu IBAN\'a atar mısın?" mesajı geldi.')
mc('Aşağıdaki parolalardan hangisi en güçlüdür?', ['mT7!kR#92vQz', '12345678', 'ayse1998', 'galatasaray', '05321234567'],
   'Güçlü parola büyük/küçük harf, sayı ve özel karakter içerir; ad, doğum yılı, telefon gibi tahmin edilebilir bilgi içermez.')
mc('Bu davranışlardan hangisi dijital bankacılık açısından en risklidir?', ['Kafedeki açık Wi-Fi ile hesaba girmek', 'Kendi telefonunda resmî uygulamayı kullanmak', 'Uygulamayı güncel tutmak', 'İki aşamalı doğrulamayı açmak', 'İşlem bitince oturumu kapatmak'],
   'Herkese açık ağlarda bilgiler ele geçirilebilir. Notlar bu ağlarda internet bankacılığına girilmemesini ister.')
onc('Bir mesajın dolandırıcılık olabileceğini düşündüren işaretler hangileridir?', ['"Hemen işlem yapmalısınız" diye acele ettirmesi', 'Bir bağlantıdan giriş yapılmasını istemesi', 'Tek kullanımlık kodu sorması'],
    'I, II ve III', 'Dört uyarı işareti: acele, para isteği, bilgi isteği, bağlantı. Verilenlerin üçü de bu gruptadır.')
mc('Gülay sabah hesabında tanımadığı üç harcama gördü. İlk olarak ne yapmalıdır?', ['Hemen bankasına bildirip kartı kapattırmak', 'Ay sonuna kadar beklemek', 'Harcamaların kendiliğinden silinmesini ummak', 'Sosyal medyada paylaşıp yorum beklemek', 'Kart şifresini arkadaşına vermek'],
   'Hesap hareketlerinde bilinmeyen değişiklik saldırı işaretidir; acilen bankaya bildirilir.')
mc('Halil\'in yaptığı hata hangisidir?', ['Resmî site yerine mesajdaki bağlantıya güvenmesi', 'Kargo takibi yapmak istemesi', 'İnternetten alışveriş yapması', 'Telefonuna gelen mesajı okuması', 'Kartını mağazada değil yalnız internette kullanması'],
   'Doğru yol, bağlantıya tıklamak yerine kargo şirketinin resmî sitesini ya da uygulamasını kendisinin açmasıdır.',
   durum='Halil\'e "Kargonuz teslim edilemedi, 15 TL ödeyin" mesajı geldi. Mesajdaki linke girip kart bilgilerini yazdı; ertesi gün hesabı boşaltıldı.')
mc('Yatırım vaadi içeren bu paylaşım nasıl yorumlanmalıdır?', ['Garanti kazanç sözü dolandırıcılık işaretidir', 'Çok takipçisi varsa güvenilirdir', 'Kısa süreli olduğu için riski düşüktür', 'Ünlü biri paylaştıysa ayrıca araştırma yapmaya gerek yoktur', 'Önce küçük tutar yatırmak riski sıfırlar'],
   'Hiçbir yatırımda kısa sürede garantili yüksek kazanç yoktur. Küçük tutarla başlatmak da güven kazanma yöntemidir.',
   durum='Bir sosyal medya hesabı: "5.000 TL yatır, bir haftada 20.000 TL al. Garantili! Yerler dolmadan yaz."')
mc('Finansal okuryazarlık ile siber güvenlik arasındaki ilişkiyi en iyi hangisi anlatır?', ['Parayı yönetmek kadar dijital tehditten korumak da gerekir', 'Siber güvenlik yalnız bankaların sorumluluğudur', 'Dijital bankacılık kullanmayan herkes güvendedir', 'Bütçesi olan kişi dolandırılmaz', 'Antivirüs kullanan kişinin ayrıca dikkat etmesine gerek kalmaz'],
   'Notlar: finansal okuryazarlık gelir–gider dengesinden ibaret değildir, dijital risklere karşı yetkinlik de kazandırır.')
mc('Şirketinin verilerini korumak isteyen biri için hangisi doğru bir önlem değildir?', ['Bütün çalışanların aynı parolayı kullanması', 'Verilerin ayrı bir yerde düzenli yedeklenmesi', 'Yazılımların düzenli güncellenmesi', 'Güvenlik açıklarının taranması', 'Lisanslı yazılım kullanılması'],
   'Ortak parola bir kişinin sızmasıyla herkesi açığa çıkarır. Yedekleme, güncelleme ve tarama notlardaki önlemlerdir.')
