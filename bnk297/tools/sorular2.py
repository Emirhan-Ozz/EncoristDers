"""BNK297 soru havuzu, 2. bölüm (Not 7 ve 9-13)."""
from sorular1 import Q, topic, mc, onc, TB

# ===================================================================== 8. tasarruf (16)
topic('tasarruf')
mc('Notlardaki %1 kuralına göre Aylin ne yapmalıdır?', ['3 gün beklemeli; tutar maaşının %1\'ini aşıyor', 'Hemen almalı; tutar maaşının %1\'inden az', 'Hiç almamalı; istek harcaması yasaktır', 'Taksitle almalı; böylece kural uygulanmaz', '30 gün beklemeli; tutar maaşının %30\'unu aşıyor'],
   'Maaşın %1\'i 400 TL\'dir. 1.200 TL bunun üstünde olduğu için kural 3 gün beklemeyi önerir; amaç ani alışverişi önlemektir.',
   durum='Maaşı 40.000 TL olan Aylin, vitrinde gördüğü 1.200 TL\'lik çantayı almak istiyor.')
mc('Bu ürün Bilal\'e kaç günlük emeğe mal olur?', ['3 gün', '2 gün', '4 gün', '1 gün', '6 gün'],
   'Günlük kazanç 30.000 / 20 = 1.500 TL. 4.500 / 1.500 = 3 iş günü.',
   durum='Bilal ayda 30.000 TL kazanıyor ve 20 iş günü çalışıyor. 4.500 TL\'lik bir ayakkabı almayı düşünüyor.')
mc('Bir ürünün fiyatını çalışma saatine çevirmek ne işe yarar?', ['Harcamanın gerçek bedelini somutlaştırır', 'Ürünün fiyatını düşürür', 'Taksit sayısını artırır', 'Vergi iadesi sağlar', 'Ürünün kalitesini ve dayanıklılığını gösterir'],
   '"Bu ürün benim iki günlük emeğime değer mi?" sorusu parayı soyut olmaktan çıkarır.')
mc('Otomatik birikim talimatının en önemli yararı hangisidir?', ['Birikimi iradeye ve hatırlamaya bırakmaması', 'Faiz oranını yükseltmesi', 'Ay içindeki bütün harcamaları tamamen durdurması', 'Kredi kartı borcunu silmesi', 'Maaşı artırması'],
   'Notlardaki otomasyon kuralı: insan unutur, otomasyon unutmaz. Para harcanmadan önce ayrılmış olur.',
   durum='Ceyda maaş gününe otomatik talimat verdi: her ay 3.000 TL birikim hesabına geçiyor.')
mc('Davut\'un kararı için hangisi söylenebilir?', ['Mantıklıdır; pahalı borcu daha ucuz borçla kapatmıştır', 'Yanlıştır; borç her zaman kartta kalmalıdır', 'Yanlıştır; ihtiyaç kredisinin faizi kart faizinden yüksektir', 'Etkisizdir; iki faiz birbirine eşittir', 'Mantıklıdır; borcu tamamen silinmiştir'],
   'Borç bitmedi ama aylık maliyeti %4,25\'ten %1,79\'a indi. Karta yeniden borçlanmamak şartıyla tasarruf sağlar.',
   durum='Davut, aylık %4,25 faiz işleyen kredi kartı borcunu, aylık %1,79 faizli ihtiyaç kredisi çekip kapattı.')
mc('"İndirimde 2.000 TL kazandım!" diyen Esra için en uygun yorum hangisidir?', ['İhtiyacı olmadığı için aslında 3.000 TL harcamıştır', 'İndirim sayesinde gerçekten 2.000 TL gelir elde etmiştir', '5.000 TL tasarruf etmiştir', 'İndirimli her alışveriş tasarruftur', 'Alışveriş yatırım sayılır'],
   'İhtiyaç olmayan ürünü indirimde almak tasarruf değil harcamadır. Cebinden 3.000 TL çıkmıştır.',
   durum='Esra ihtiyacı olmadığı hâlde 5.000 TL\'lik montu indirimde 3.000 TL\'ye aldı.')
onc('Aylık "para avı" (gider kontrolü) yapan biri için hangileri uygun adımlardır?', ['Kart ekstresinde çift çekim olup olmadığına bakmak', 'Kullanmadığı spor salonu üyeliğini iptal etmek', 'Telefon paketinin kullanımına uygunluğunu kontrol etmek'],
    'I, II ve III', 'Üçü de notlarda önerilen, küçük ama tekrar eden kayıpları bulma adımlarıdır.')
mc('Ferhat\'ın tutumuyla ilgili hangi yorum doğrudur?', ['Zorunlu ihtiyacı kısmak ileride daha pahalıya gelir', 'Tasarrufun en doğru biçimidir', 'Sağlık harcaması istek grubundadır', 'Birikim için sağlık dâhil her harcama kısılabilir', 'Sağlık gideri ertelenince ortadan kalkar'],
   'Tasarruf, temel ihtiyaçlardan vazgeçmek değildir. Ertelenen tedavi hem sağlığa hem bütçeye daha büyük maliyet getirir.',
   durum='Ferhat dişi ağrıdığı hâlde "Tasarruf ediyorum" diyerek bir yıldır dişçiye gitmiyor.')
mc('Dışarıda kahve içme alışkanlığıyla ilgili hangi hesap doğrudur?', ['Ayda 3.000 TL, yılda 36.000 TL', 'Ayda 1.500 TL, yılda 18.000 TL', 'Ayda 3.000 TL, yılda 30.000 TL', 'Ayda 300 TL, yılda 3.600 TL', 'Ayda 4.500 TL, yılda 54.000 TL'],
   '150 × 20 = 3.000 TL; 3.000 × 12 = 36.000 TL. Küçük görünen gider yıla yayılınca büyür.',
   durum='Gonca haftada 5 iş günü, ayda 20 gün, her gün 150 TL\'lik kahve alıyor.')
mc('Yurt içi tasarrufların artmasının ülke ekonomisine beklenen etkisi hangisidir?', ['Yatırımlar için dış kaynağa bağımlılık azalır', 'Bankaların müşterilerine kredi verme gücü düşer', 'Yatırımlar tamamen durur', 'Ülkenin dış borç ihtiyacı artar', 'İstihdam zorunlu olarak azalır'],
   'Tasarruf bankalarda toplanıp krediye ve yatırıma dönüşür; böylece yatırım için yurt dışından bulunması gereken kaynak azalır.')
mc('Bir ülkede herkes parasını yastık altında saklasa hangisi beklenir?', ['Bankaların kredi verebileceği kaynak azalır', 'Bankaların kredi hacmi artar', 'Paranın satın alma gücü yükselir', 'Yatırımlar hızla çoğalır', 'Evde duran tasarruflar daha çok faiz kazanır'],
   'Yastık altındaki para ekonomiye girmez, krediye dönüşmez ve enflasyonla erir. Dünya Tasarruf Günü de parayı bankaya yönlendirmek için ortaya çıkmıştır.')
mc('Bu verilerden hangisi çıkarılabilir?', ['Gençlerin altın birikimi evden bankaya kaymaktadır', 'Gençler altın almayı tamamen bırakmıştır', 'Yastık altı altın bütün yaş gruplarında tamamen bitmiştir', 'Altın hesabı fiziki altından daha pahalıdır', 'Gençler hiç tasarruf yapmamaktadır'],
   'Yastık altı azalırken altın hesabının artması, altından vazgeçildiğini değil, saklama biçiminin değiştiğini gösterir.',
   durum='Bir araştırmada gençler arasında altın hesabı kullananların oranı artarken, yastık altında altın saklayanların oranı azaldı.')
mc('55 yaşına geldiklerinde Hande’nin daha fazla birikimi olmasının nedeni hangisidir?', ['Erken başlayanın getirisinin daha uzun süre getiri üretmesi', 'Geç başlayanın daha yüksek faiz alması', 'Erken başlayanın daha çok risk alması', 'Geç başlayanın parasını hiç harcamaması', 'Enflasyonun erken başlayanı değil yalnız geç başlayanı etkilemesi'],
   'Hande 30 yıl, İlker 20 yıl bekler. Kazanılan getiri de her yıl yeniden getiri üretir.',
   durum='Hande 25, İlker 35 yaşında aynı tutarı birer kez yatırdı. İkisi de aynı sabit pozitif yıllık getiriyle birikimini 55 yaşına kadar değerlendirdi.', eski_k='tasarruf-21e9485')
mc('Jülide\'nin uyguladığı kural hangisidir?', ['Giren = çıkan', '50/30/20', 'Otomasyon', '3X acil durum', '%1 kuralı'],
   'Her yeni eşya için bir eskisini çıkarmak, gereksiz birikmeyi ve ani alışverişi frenler.',
   durum='Jülide yeni bir tişört aldığında dolabındaki eski bir tişörtü ihtiyaç sahibine veriyor.')
mc('Markete çıkmadan önceki en uygun hazırlık hangisidir?', ['Liste yapıp tok karnına gitmek', 'Aç gidip görünce karar vermek', 'Yalnız kampanyalı ürünleri almak', 'Bütün alışverişi kredi kartına taksitlemek', 'Fiyatlara bakmadan hızlıca almak'],
   'Açken alışveriş harcamayı artırır; liste, plansız alımı önler.')
mc('"Tasarruf artık yalnız para biriktirmek değildir." görüşünü en iyi hangisi örnekler?', ['Suyu ve elektriği ihtiyaç kadar kullanmak', 'Altını evde saklamak', 'Mevduat faizi en yüksek olan bankayı seçmek', 'Maaş gününü beklemek', 'Kredi kartı puanı toplamak'],
   'Notlarda tasarruf bir yaşam biçimi ve sorumluluk olarak anlatılır: enerji, su, gıda ve doğal kaynaklar da kapsamdadır.')

# ===================================================================== 9. plan (15)
topic('plan')
mc('Bu hedefler vadelerine göre nasıl sınıflandırılır?', ['Kısa – orta – uzun', 'Uzun – orta – kısa', 'Orta – kısa – uzun', 'Kısa – uzun – orta', 'Orta – uzun – kısa'],
   'Kısa vade 1 yıla kadar, orta vade 1–5 yıl, uzun vade 5 yıldan fazladır.',
   durum='Kübra\'nın hedefleri: 6 ayda acil durum fonu, 3 yılda araba, 25 yılda emeklilik birikimi.')
mc('Levent\'in planındaki eksik adım hangisidir?', ['Gelir, gider ve borcunu analiz etmek', 'Hedef belirlemek', 'Bir yatırım aracı seçmek', 'Hedefi yazıya dökmek', 'Arkadaşlarına danışmak'],
   'Süreç: bilgi topla → hedef belirle → durumu analiz et → planı kur ve uygula. Ne ayırabileceğini bilmeden seçilen araç yürümez.',
   durum='Levent "5 yılda ev alacağım" diye hedef koydu ve hemen bir yatırım aracı seçti. Ne kadar borcu olduğunu ve ayda ne kadar ayırabileceğini hesaplamadı.')
mc('Kredi çekip bu parayla hisse almayı düşünen birine hangisi hatırlatılmalıdır?', ['Kazanç belirsizdir, borç kesindir', 'Kredi bir gelir türüdür', 'Hisse her zaman kredi faizinden çok kazandırır', 'Kredinin geri ödenmesi zorunlu değildir', 'Borçla yatırım riski azaltır'],
   'Fiyat düşerse hem zarar hem borç kalır. "Krediyi yatırım sanmak" notlarda temel hatalardandır.')
mc('Hedefleri bütçesini aşan Mine için en uygun yaklaşım hangisidir?', ['Bazı hedefleri ertelemek ya da küçültmek', 'Bütün hedeflerden vazgeçmek', 'Üç hedefin hepsi için aynı anda kredi çekmek', 'Hedefleri yazmayı bırakmak', 'Acil durum fonunu harcamak'],
   'Notlar: her hedef aynı anda gerçekleşmez; ertele, küçült ya da gelirini gözden geçir.',
   durum='Mine aynı yıl içinde araba almak, yurt dışına gitmek ve ev peşinatı biriktirmek istiyor; geliri ancak birine yetiyor.')
mc('"Özgürlük, paraya değil zamana sahip olmaktır." sözüyle en çok örtüşen yorum hangisidir?', ['Para, istediğin hayatı kurmak için bir araçtır', 'İnsan ne kadar çok çalışırsa o kadar özgür olur', 'Para biriktirmek özgürlüğü engeller', 'Zengin olmayan kimse özgür olamaz', 'Zaman, paradan daha az değerlidir'],
   'Söz parayı amaç değil araç olarak görür; durmadan çalışıp hayatı kaçırmak da notlarda hata sayılır.')
mc('Nihat\'ın düştüğü hata hangisidir?', ['Karşılaştırma tuzağı', 'Aşırı çeşitlendirme', 'Yaşamı ertelemek', 'Otomatik birikim', 'Kısa vadeli düşünmemek'],
   'Başkasının hedefi, geliri ve risk toleransı farklıdır; onun portföyünü kopyalamak karşılaştırma tuzağıdır.',
   durum='Emekliliğine iki yıl kalan Nihat, 25 yaşındaki yeğeninin tamamı hisseden oluşan portföyünü görünce aynısını yaptı.')
mc('Nakit bütçesine göre işletme için hangisi söylenebilir?', ['Mart\'ta 20.000 TL ek kaynağa ihtiyaç vardır', 'Mart\'ta 20.000 TL nakit fazlası vardır', 'İşletme üç ay boyunca nakit açığı verir', 'İşletmenin üç ay boyunca hiç finansmana ihtiyacı yoktur', 'Şubat\'ta 50.000 TL borç almalıdır'],
   'Ocak +30.000, Şubat sonunda 30.000 + 10.000 = 40.000, Mart: 40.000 − 60.000 = −20.000. Nakit bütçesi açığı önceden gösterir.',
   tablo=TB(['Ay', 'Giriş', 'Çıkış'], ['Ocak', '100.000', '70.000'], ['Şubat', '90.000', '80.000'], ['Mart', '60.000', '120.000'], cap='Nakit bütçesi (TL), başlangıç nakdi: 0'))
onc('Finansal planlamayla ilgili hangileri doğrudur?', ['Yalnız yüksek gelirliler için gereklidir.', 'Düzenli olarak gözden geçirilmelidir.', 'Kişinin yaşı ve ailesi plana dâhil edilmelidir.'],
    'II ve III', 'Herkes finansal plan yapabilir; I yanlıştır. Koşullar değiştikçe plan da güncellenir.')
mc('Bir danışmanın bu üç öğüdü finansal planlamanın hangi üç ayağıyla eşleşir?', ['Borç/yatırım yönetimi – beklenmeyen durum – emeklilik', 'Emeklilik – beklenmeyen durum – yatırım', 'Beklenmeyen durum – emeklilik – borç yönetimi', 'Yatırım – emeklilik – beklenmeyen durum', 'Emeklilik – borç yönetimi – beklenmeyen durum'],
   'Kart borcu borç yönetimi, üç aylık gider beklenmeyen durumlar, uzun vadeli birikim emeklilik ayağıdır.',
   durum='"Önce kart borcunu kapat. Sonra üç aylık giderini kenara koy. Bir yandan da 60 yaşın için düzenli biriktir."')
mc('"Hedefi olmayan gemiye hiçbir rüzgâr yardım edemez." sözü finansal planlama açısından ne anlatır?', ['Hedef yoksa gelirin artması da yönü belirlemez', 'Hedef koymak gelirin artmasını sağlar', 'Yatırım kararını tamamen piyasanın yönüne bırakmak gerekir', 'Hedefler hiç değiştirilmemelidir', 'Kredi, hedefe ulaşmanın tek yoludur'],
   'Rüzgâr para ya da fırsattır; nereye gideceğini bilmeyen onu değerlendiremez.')
mc('Borç alacak birinin önce bakması gereken iki şey hangisidir?', ['Toplam geri ödeme ve kendi ödeme gücü', 'Bankanın rengi ve şube sayısı', 'Yalnız aylık taksit tutarı', 'Arkadaşlarının kredi kullanıp kullanmadığı', 'Reklamdaki en düşük faiz oranı'],
   'Notlar borçta toplam maliyete bakmayı ve teklifleri karşılaştırmayı önerir. Taksit düşük olsa da vade uzunsa toplam yüksektir.')
mc('Yaşa göre varlık dağılımı tablosundan hangisi çıkarılabilir?', ['Yaş ilerledikçe riskli varlığın payı azaltılmıştır', 'Yaş ilerledikçe hisse payı artırılmıştır', 'Gençler hiç hisse almamalıdır', 'Emekliler bütün birikimini hisse senedine yatırmalıdır', 'Yaş ile dağılım arasında ilişki yoktur'],
   'Gençken düşüşleri telafi edecek süre uzundur. Yaş ilerledikçe süre kısaldığı için risk azaltılır.',
   tablo=TB(['Yaş', 'Hisse', 'Tahvil ve mevduat'], ['25', '%75', '%25'], ['45', '%55', '%45'], ['65', '%30', '%70'], cap='Örnek dağılım'))
mc('Öğrenci Onur\'un sözü notlardaki hangi öneriyle düzeltilebilir?', ['"Kredi kartı limitin kadar zengin değilsin"', '"Beş dakikada ikna edemediğin işe girme"', '"Yumurtaları aynı sepete koyma"', '"Hedefi olmayan gemiye rüzgâr yardım etmez"', '"Açken alışveriş yapma"'],
   'Limit borçtur; harcanan her lira ileride ödenecektir. Kart her ay kapatılacak kadar kullanılmalıdır.',
   durum='Onur: "Bursum 4.000 TL ama kart limitim 20.000 TL, yani aslında 24.000 TL\'m var."')
mc('Bu iki kişi için "kaplumbağa gibi biriktir" önerisine uygun yorum hangisidir?', ['Özge\'nin düzenli birikimi alışkanlığa dayandığı için kalıcıdır', 'Polat\'ın yöntemi daha düzenlidir', 'Özge\'nin ayırdığı tutar küçük olduğu için birikimi anlamsızdır', 'Polat bir yılda daha disiplinli davranmıştır', 'İkisi de hiç birikim yapmamıştır'],
   'Öneri yavaş ama düzenli ilerlemeyi anlatır. Özge yılda 12.000 TL ayırmıştır; Polat\'ın birikimi ise bozulmuştur.',
   durum='Özge her ay düzenli 1.000 TL ayırıyor. Polat yılbaşında 10.000 TL ayırdı, üç ay sonra hepsini harcadı ve bir daha biriktirmedi.')
mc('Aşağıdakilerden hangisi notlarda "yaygın finansal hata" olarak geçmez?', ['Gelir ve gideri düzenli takip etmek', 'Birikim yapmak için sağlığı ihmal etmek', 'Araştırmadan her duyduğuna yatırım yapmak', 'Yalnız tek bir varlıkta kalmak', 'Krediyi yatırım sanmak'],
   'Gelir–gider takibi planlamanın temelidir. Diğerleri notlarda hata olarak sıralanır.')

# ===================================================================== 10. portfoy (14)
topic('portfoy')
mc('Portföylerin karşılaştırılmasında hangisi söylenebilir?', ['Rana\'nın portföyü daha oynak, getirisi daha belirsizdir', 'Sinan\'ın portföyü daha risklidir', 'İki portföyün riski aynıdır', 'Rana\'nın portföyü piyasadaki düşüşlere karşı korumalıdır', 'Sinan daha yüksek getiriyi garantilemiştir'],
   'Hisse ağırlığı arttıkça hem beklenen getiri hem risk artar. Hiçbir portföy getiriyi garanti etmez.',
   tablo=TB(['Yatırımcı', 'Hisse', 'Tahvil', 'Mevduat'], ['Rana', '%80', '%10', '%10'], ['Sinan', '%20', '%40', '%40']))
mc('Aşağıdaki araç–kazanç kaynağı eşleştirmelerinden hangisi yanlıştır?', ['Altın – temettü', 'Mevduat – faiz', 'Hisse senedi – temettü ve değer artışı', 'Tahvil – faiz ve değer artışı', 'Emtia – değer artışı'],
   'Altın faiz ya da temettü ödemez; kazanç yalnız fiyat artışından gelir. Temettü, şirket kârından ortağa verilen paydır.')
mc('Tuna için en uygun seçim hangisidir?', ['Risk değeri 1–2 olan para piyasası fonu', 'Risk değeri 6–7 olan hisse senedi yoğun fon', 'Tek bir şirketin hisse senedi', 'Kaldıraçlı döviz işlemi', 'Uzun vadeli arsa yatırımı'],
   'Hem süre kısa hem risk toleransı düşük. Düşük riskli ve hızlı nakde dönen araç uygundur.',
   durum='Tuna iki ay sonra ödeyeceği okul taksitini şimdilik değerlendirmek istiyor ve "Bir lira bile kaybetmek istemem" diyor.')
mc('Portföy yönetim şirketinin batması durumunda fon yatırımcısı için hangisi doğrudur?', ['Fonun varlıkları şirketten ayrı saklandığı için korunur', 'Yatırımcı bütün parasını kaybeder', 'Zarar mevduat sigortasından ödenir', 'Fon otomatik olarak hisse senedine dönüşür', 'Yatırımcı, payı oranında şirketin borçlarından sorumlu olur'],
   'Fon malvarlığı şirketinkinden ayrıdır ve saklama kuruluşunda izlenir. Bu, fonun değer kaybetmeyeceği anlamına gelmez; piyasa riski sürer.')
mc('Ufuk\'un beklentisiyle ilgili hangi yorum doğrudur?', ['Geçmiş getiri, gelecekte aynı getiriyi garanti etmez', 'Geçen yıl en çok kazandıran fon bu yıl da kazandırır', 'Yüksek getiri düşük risk demektir', 'Fonlar hiçbir zaman değer kaybetmez', 'Tek yıllık getiri en güvenilir ölçüttür'],
   'Notlardaki altın kural: "Geçmişte çok getiren araç yine getirecek diye bir şey yok."',
   durum='Ufuk, "Bu fon geçen yıl %120 kazandırdı, bu yıl da aynısını kazandırır" diyerek bütün birikimini yatırdı.')
onc('Yatırım fonlarıyla ilgili hangileri doğrudur?', ['Küçük tutarlarla çok sayıda varlığa ortak olunabilir.', 'Mevduat sigortası kapsamındadır.', 'Valör nedeniyle satıştan sonra para hesaba geç geçebilir.'],
    'I ve III', 'Fonlar mevduat değildir; mevduat sigortası kapsamına girmez.')
mc('Varlık dağılımının temel amacı hangisidir?', ['Bir varlık düştüğünde kaybı diğerleriyle dengelemek', 'En yüksek getiriyi kesin olarak yakalamak', 'Bütün parayı geçen yıl en çok kazandıran araca koymak', 'Yatırımın riskini sıfıra indirmek', 'Vergi ödemekten kaçınmak'],
   'Varlık dağılımı en yüksek getiriden biraz vazgeçip büyük riski azaltır; riski sıfırlamaz.')
mc('Vural\'ın risk toleransı hakkında hangisi söylenebilir?', ['Düşüktür; dalgalanma onu paniğe sürüklemiştir', 'Yüksektir; düşüşte hemen işlem yapmıştır', 'Yüksektir; sabırla uzun vadenin sonunu beklemiştir', 'Ölçülemez; yalnız gelire bağlıdır', 'Düşüktür; hiç yatırım yapmamıştır'],
   'Risk toleransı, piyasa dalgalanınca gösterilen tavırdır. %5\'lik düşüşte her şeyi satmak düşük toleransa işarettir.',
   durum='Vural hisse fonuna girdi. İlk hafta fon %5 düşünce geceleri uyuyamadı ve hepsini zararına sattı.')
mc('Bir ülkede kriz çıkma ihtimaline karşı portföye hangisinin eklenmesi ülke riskini azaltır?', ['Başka ülkelerin varlıkları', 'Aynı ülkenin ikinci bankasının hissesi', 'Aynı ülkenin devlet tahvili', 'Aynı ülkede ikinci bir konut', 'Aynı ülkenin para biriminde nakit'],
   'Diğer seçeneklerin tamamı aynı ülkeye bağlıdır; ülke krizinde birlikte etkilenir.')
mc('Piyasadaki güncel ve resmî şirket haberini nereden doğrulamak en doğrudur?', ['Kamuyu Aydınlatma Platformu\'ndan', 'Mesajlaşma grubundaki paylaşımdan', 'Şirketin rakibinin yorumundan', 'Sosyal medya fenomeninin videosundan', 'Forumdaki isimsiz bir mesajdan'],
   'Halka açık şirketlerin bildirimleri KAP\'ta yayımlanır. Tüyo ve söylentiyle karar vermek notlarda uyarılan bir hatadır.')
mc('Hiç finans bilgisi olmayan ama birikimini çeşitlendirmek isteyen biri için en uygun başlangıç hangisidir?', ['Hedefine uygun bir yatırım fonunu inceleyip almak', 'Vadeli işlemlerle başlamak', 'Bir forumda çok kişinin önerdiği tek hisseyi almak', 'Bütün parasıyla kripto varlık almak', 'Anlamadığı bir ürünü hızlıca satın almak'],
   'Fonları uzmanlar yönetir ve birikim çok sayıda varlığa dağılır. Yine de içeriği ve risk değeri okunmalıdır: "tanımadığın araca yatırım yapma."')
mc('İki fonun karşılaştırmasında hangisi doğrudur?', ['A fonu yakın tarihli ihtiyaç için daha uygundur', 'B fonu parayı kaybettirmez', 'A fonunun riski B\'den yüksektir', 'B fonu bugün satılınca para bugün gelir', 'İki fon da her yatırımcıya aynı ölçüde uygun olur'],
   'Risk değeri 1 en düşük, 7 en yüksektir. A hem daha az riskli hem de parası aynı gün hesaba geçiyor.',
   tablo=TB(['', 'A fonu', 'B fonu'], ['Risk değeri (1–7)', '1', '7'], ['Para hesaba geçiş', 'Aynı gün', '2 iş günü'], ['İçerik', 'Kısa vadeli araçlar', 'Hisse senedi']))
mc('Sık alım satım yapan Yasin için uyarı olarak hangisi en uygundur?', ['Ücret ve komisyonlar getirisini eritebilir', 'Çok işlem yapmak kazancı garantiler', 'Her gün işlem yapmayan zarar eder', 'Komisyonlar getiriyi artırır', 'Kısa vadeli dalgalar her zaman öngörülebilir'],
   'Notlar: her gün işlem yapmayın, ücretleri ve kesintileri karşılaştırın, küçük dalgalara göre karar vermeyin.',
   durum='Yasin her gün birkaç kez hisse alıp satıyor. Yıl sonunda hisseler kazandırdığı hâlde hesabında neredeyse hiç artış yok.')
mc('Emtianın portföydeki rolünü en iyi hangisi açıklar?', ['Hisseden farklı yönde gidip dalgalanmayı yumuşatır', 'Her ay düzenli faiz geliri sağlar', 'Portföyün toplam riskini her piyasa koşulunda artırır', 'Şirkete ortaklık hakkı verir', 'Mevduat gibi sigorta güvencesi taşır'],
   'Altın gibi emtialar hisseyle farklı yönde hareket edebildiği için portföyün oynaklığını azaltmaya yardım eder.')

# ===================================================================== 11. sigorta (16)
topic('sigorta')
mc('Zerrin\'in kendi aracındaki hasar hangi sigortayla karşılanır?', ['Kasko', 'Zorunlu trafik sigortası', 'Ferdi kaza sigortası', 'Tamamlayıcı sağlık sigortası', 'DASK'],
   'Trafik sigortası karşı tarafa verilen zararı karşılar. Kişinin kendi aracı için isteğe bağlı kasko gerekir.',
   durum='Zerrin park ederken direğe çarptı; yalnız kendi aracı hasar gördü.')
mc('BES\'ten emeklilik hakkı kazanan kimdir?', ['57 yaşında, 12 yıldır sistemde olan Adem', '50 yaşında, 20 yıldır sistemde olan Beste', '60 yaşında, 4 yıldır sistemde olan Cenk', '55 yaşında, 10 yıldır sistemde olan Derin', '58 yaşında, 9 yıldır sistemde olan Emin'],
   'İki koşul birlikte aranır: en az 10 yıl ve 56 yaşını doldurmak. Yalnız Adem ikisini de sağlar.')
mc('Fikret\'in hesabına ne kadar devlet katkısı eklenir?', ['10.000 TL', '5.000 TL', '15.000 TL', '20.000 TL', '12.500 TL'],
   'Notlardaki 2026 oranı %20: 50.000 × 0,20 = 10.000 TL (yıllık üst sınırın altında).',
   durum='Fikret 2026 yılında bireysel emeklilik sistemine toplam 50.000 TL katkı payı ödedi.')
mc('BES\'te fon değişikliği yapan biri için hangisi doğrudur?', ['Yılda 12 kez değiştirebilir, stopaj ödemez', 'Yalnız emekli olunca değiştirebilir', 'Her değişiklikte %15 stopaj öder', 'Değişiklik yapınca devlet katkısını kaybeder', 'Yalnız 10 yılda bir değiştirebilir'],
   'Fon değişikliği sistemden çıkış değildir; stopaj çıkışta, getiri üzerinden alınır.')
mc('Öğrenci evinde kiracı olan Gizem\'in "Ev benim değil, konut sigortası bana gerekmez" sözü nasıl değerlendirilir?', ['Yanlıştır; kiracı kendi eşyasını sigortalatabilir', 'Doğrudur; konut sigortasını yalnız ev sahibi yaptırabilir', 'Doğrudur; eşyayı ev sahibi öder', 'Yanlıştır; kiracı evin sahibi sayılır', 'Doğrudur; konut sigortası yalnız deprem içindir'],
   'Notlarda konut sigortasında kiracı kişilerin de eşyası için teminat alabileceği belirtilir: yangın, su baskını, hırsızlık.')
mc('Araştırma sonucunun sigorta şirketleri için en uygun yorumu hangisidir?', ['Ürünler küçük ödemeli ve dijital olmalıdır', 'Gençlere hiçbir biçimde sigorta satmak mümkün değildir', 'Gençler sigortayı gereksiz bulmaktadır', 'Primler artırılırsa ilgi yükselir', 'Satış yalnız şubeden yapılmalıdır'],
   'Gençlerin çoğu küçük taksit (%66) ve dijital satın alma (%58) istiyor.',
   durum='Gençlerin %72\'si sigortanın hayatı kolaylaştırdığını düşünüyor, %66\'sı küçük taksit istiyor, %58\'i dijital kanaldan satın almak istiyor.')
mc('Sigortanın çalışma mantığını en iyi hangisi anlatır?', ['Küçük ve belli bir ödemeyle büyük ve belirsiz kaybı devretmek', 'Riskin gerçekleşmesini tamamen önlemek', 'Kaza olmasa da ödenen primin her yıl sonunda geri alınması', 'Yüksek riskle yüksek kazanç hedeflemek', 'Kaza yapan kişinin cezadan kurtulması'],
   'Sigorta kazayı engellemez; kazanın maddi sonucunu üstlenir.')
mc('İşe yeni başlayan ve SGK\'lı olan Hülya, anlaşmalı özel hastanede fark ödemeden muayene olmak istiyor. En uygun ürün hangisidir?', ['Tamamlayıcı sağlık sigortası', 'Seyahat sağlık sigortası', 'Ferdi kaza sigortası', 'Hayat sigortası', 'Trafik sigortası'],
   'Tamamlayıcı sağlık, SGK\'nın karşıladığı kısmın üzerindeki fark ücretini karşılar.')
onc('BES ile ilgili hangileri doğrudur?', ['Ödemelere ara verilebilir.', 'İstenirse yılda bir kez emeklilik şirketi değiştirilebilir, bunun için bekleme süresi yoktur.', 'Birikim e-Devlet üzerinden takip edilebilir.'],
    'I ve III', 'Şirket değiştirmek için ilk seferde en az 2 yıl beklemek gerekir; sonraki aktarımlar 1 yıl arayladır.')
mc('Üç kişinin BES\'ten ayrılırken ödeyeceği stopaj oranları sırasıyla hangisidir?', ['%15 – %10 – %5', '%5 – %10 – %15', '%10 – %15 – %5', '%15 – %5 – %10', '%5 – %15 – %10'],
   'Erken ayrılan en yüksek (%15), 10 yılı doldurup emekli olmadan ayrılan %10, emekli olan en düşük (%5) oranı öder. Stopaj birikimin hepsinden değil getiriden alınır.',
   durum='1) 4. yılında ayrılan İrem\n2) 11 yıl kalıp 45 yaşında ayrılan Koray\n3) 15 yıl kalıp 58 yaşında emekli olan Lamia')
mc('Bu tablodan hangi yorum çıkarılabilir?', ['OKS\'de kişi başına düşen birikim çok daha düşüktür', 'OKS\'deki toplam fon büyüklüğü gönüllü BES\'ten fazladır', 'Gönüllü BES\'te hiç katılımcı kalmamıştır', 'İki sistemde kişi başı birikim eşittir', 'OKS\'nin katılımcısı gönüllü BES\'ten fazladır'],
   'Gönüllü: 2,19 trilyon / 10,2 milyon ≈ 215.000 TL. OKS: 0,14 trilyon / 7,7 milyon ≈ 18.000 TL.',
   tablo=TB(['', 'Katılımcı', 'Toplam fon'], ['Gönüllü BES', '10,2 milyon', '2,19 trilyon TL'], ['OKS', '7,7 milyon', '0,14 trilyon TL'], cap='Mart 2026'))
mc('Murat Erasmus\'a gidecek. Yurt dışında aniden hastalanma ihtimaline karşı hangisini yaptırmalıdır?', ['Seyahat sağlık sigortası', 'Konut sigortası', 'Kasko', 'Bireysel emeklilik', 'DASK'],
   'Seyahat sağlık sigortası yurt dışındaki ani hastalık, kaza ve ilaç masraflarını karşılar.')
mc('25 yaşındaki Nisa ile 50 yaşındaki Orhan BES fonu seçerken neden farklı davranabilir?', ['Nisa\'nın dalgalanmayı bekleyecek daha uzun süresi olduğu için', 'Gençlere devlet katkısı ödenmediği için', 'Orhan\'ın fon değiştirme hakkı olmadığı için', 'Yaş ilerledikçe BES\'te hisse fonu almak zorunlu olduğu için', 'BES\'te herkes aynı fonu seçtiği için'],
   'Uzun vadede hisse ağırlığı taşınabilir; emekliliğe yaklaşırken risk azaltmak birikimi korur.')
mc('Zorunlu trafik sigortasıyla ilgili hangi ifade doğrudur?', ['Kazada karşı tarafa verilen zarar için güvence sağlar', 'Aracın çalınması ya da yanması hâlinde bedelini öder', 'İsteyen yaptırır, isteyen yaptırmaz', 'Yalnız yeni araçlar için geçerlidir', 'Sürücünün kendi aracını yeniler'],
   'Trafik sigortası yasal zorunluluktur ve üçüncü kişilere verilen zararı karşılar. Çalınma ve kendi aracın hasarı kaskonun konusudur.')
mc('Pelin\'in erken çıkış kararı için hangisi söylenebilir?', ['Vergi avantajını ve uzun vadeli birikimini kaybeder', 'Emekli olarak ayrılanlarla aynı oranda stopaj öder', 'Devlet katkısının hepsini hemen alır', 'Hiçbir maliyeti yoktur', 'Birikimi iki katına çıkar'],
   'Erken çıkışta stopaj daha yüksektir, devlet katkısı hak edilmemiş olabilir ve bileşik büyüme kesilir. Küçük ihtiyaç için acil fon daha uygundur.',
   durum='Pelin üç yıldır BES\'te. Yeni telefon almak için sistemden çıkmayı düşünüyor.')
mc('Notlarda "önce hayat sigortası, sonra BES" stratejisinin gerekçesi hangisine en yakındır?', ['Önce güvence kurup ardından birikimi büyütmek', 'Önce borçlanıp sonra ödemek', 'BES\'in ileride kaldırılmasına şimdiden hazırlanmak', 'Hayat sigortasında risk almak', 'İki ürünün aynı işi görmesi'],
   'İlk adım beklenmedik duruma karşı koruma, ikinci adım uzun vadeli birikimdir.')

# ===================================================================== 12. yatirim (18)
topic('yatirim')
mc('Rüya ve Sefa için hangisi doğrudur?', ['Rüya şirkete ortak, Sefa şirketten alacaklıdır', 'Rüya alacaklı, Sefa ortaktır', 'İkisi de şirkete ortaktır', 'İkisi de şirketten alacaklıdır', 'İkisinin de getirisi satın alırken bellidir'],
   'Hisse senedi ortaklık, tahvil borç ilişkisidir. Ortağın getirisi değişken, alacaklınınki belirli faizdir.',
   durum='Aynı şirketten Rüya hisse senedi, Sefa ise 2 yıl vadeli tahvil aldı.')
mc('Devletin 6 ay vadeli çıkardığı borç senedi hangisidir?', ['Hazine bonosu', 'Devlet tahvili', 'Hisse senedi', 'Eurobond', 'Yatırım fonu'],
   'Vadesi 1 yıldan kısa olan hazine bonosu, 1 yıl ve daha uzun olan devlet tahvilidir.')
mc('Kısa süreli bu ihtiyaç için hangi fon daha uygundur?', ['Para piyasası fonu; riski düşük, parası aynı gün gelir', 'Hisse senedi fonu; uzun vadede getirisi daha yüksek olur', 'Hisse senedi fonu; parası aynı gün gelir', 'Para piyasası fonu; riski en yüksek fondur', 'İkisi de uygun değildir; fonlar satılamaz'],
   'Para piyasası fonunda valör T+0\'dır. Hisse fonunda para iki iş günü sonra gelir ve fiyat o gün düşük olabilir.',
   durum='Tamer 10 gün sonra ödeyeceği vergi parasını boş tutmak istemiyor.')
mc('Satış emrini pazartesi veren yatırımcının parası (T+2 valörlü hisse fonunda) ne zaman hesabına geçer?', ['Çarşamba', 'Pazartesi', 'Salı', 'Cuma', 'Ertesi pazartesi'],
   'T işlem günüdür. T+2, iki iş günü sonrası demektir: pazartesi → çarşamba (arada tatil yoksa).')
mc('Bu iki işlemden hangisi üretim (reel) yatırımıdır?', ['Yalnız fabrika kurmak', 'Yalnız hisse almak', 'İkisi de', 'Hiçbiri', 'Tutarı büyük olan'],
   'Fabrika, tesis ve makine üretim yatırımıdır. Hisse, tahvil ve fon almak finansal yatırımdır.',
   durum='Bir iş insanı 50 milyon TL ile yeni bir fabrika kurdu, 5 milyon TL ile de borsadan hisse aldı.')
mc('Fiziki altın ile altın hesabı karşılaştırmasında hangisi doğrudur?', ['Fizikide saklama, hesapta kuruma bağlılık sorunu vardır', 'Fiziki altın her zaman daha düşük maliyetlidir', 'Altın hesabında çalınma riski evde saklanandan daha yüksektir', 'Fiziki altın gram gram bölünmeye daha uygundur', 'İkisinin de hiçbir riski yoktur'],
   'Fiziki altın elinde olduğu için bağımsızdır ama taşınması ve işçiliği maliyettir. Hesap ise bölünebilir ve kolaydır ama kuruma güvenmeyi gerektirir.')
mc('Vedat\'ın hisse alırken yaptığı hangi davranış notlara göre doğrudur?', ['Alımı birkaç aya bölmesi', 'Acil durum parasını da katması', 'Tüyo veren gruba üye olması', 'Her saat fiyata bakıp karar değiştirmesi', 'Şirketin ne iş yaptığını araştırmaması'],
   'Alımı zamana yaymak, tek bir günün fiyatına bağlı kalma riskini azaltır.')
mc('Bu işlem hangisidir?', ['Repo', 'Ters repo', 'Eurobond ihracı', 'Halka arz', 'Hisse geri alımı'],
   'Kıymeti geri alma sözüyle satmak repodur. Aynı işleme parayı veren (geri satmak üzere alan) taraftan bakılırsa ters repo olur.',
   durum='Bir banka, elindeki devlet tahvilini bir hafta sonra belirli fiyattan geri almak üzere bir müşterisine sattı.')
mc('Dolar cinsinden Türkiye eurobondu alan bir yatırımcı için hangisi söylenebilir?', ['Döviz cinsinden faiz alır, TL karşılığı kura göre değişir', 'Türkiye\'deki bir şirkete ortak olur', 'Yalnız euro kullanan ülkelere borç verir, kur riski taşımaz', 'Hiçbir riski olmayan bir araç almıştır', 'Parasını istediği an kayıpsız geri alır'],
   'Adındaki "euro" para birimini göstermez; ülkenin yurt dışına döviz cinsinden borçlanma tahvilidir. Kur ve faiz riski taşır.')
mc('Şirket iflas ederse hisse senedi sahibi için hangisi beklenir?', ['Alacaklılardan sonra pay alır, parasını kaybedebilir', 'Parasını devletten geri alır', 'Tahvil sahibinden önce ödeme alır', 'Mevduat sigortasından yararlanır', 'Ortak olduğu için şirketin bütün borçlarını cebinden öder'],
   'Ortak kâra da zarara da katılır; ödeme sırasında alacaklılardan sonra gelir. Sorumluluğu ise koyduğu parayla sınırlıdır.')
onc('Hisse senediyle ilgili hangileri doğrudur?', ['Belirli bir vadesi vardır.', 'Fiyat artışı ve temettü ile kazandırabilir.', 'Getirisi baştan belli değildir.'],
    'II ve III', 'Hisse ortaklık belgesidir ve vadesizdir. Vade, tahvil ve bonoda bulunur.')
mc('Yatırım fonunu tek tek hisse almaya göre öne çıkaran özellik hangisidir?', ['Küçük tutarla çok sayıda varlığa dağılması', 'Kesinlikle zarar etmemesi', 'Yönetim ücreti alınmaması', 'Mevduat gibi güvence altında olması', 'Şirket yönetiminde doğrudan oy hakkı vermesi'],
   'Fon riski dağıtır ve profesyonelce yönetilir; ama zarar edebilir ve yönetim ücreti vardır.')
mc('Yeliz\'in fon seçimindeki hatası hangisidir?', ['Fonun içeriğine değil adına bakması', 'Fon almadan önce izahname okuması', 'Dövizle yatırım yapmak istemesi', 'Fonları TEFAS üzerinde karşılaştırması', 'Risk değerini kontrol etmesi'],
   'Notlarda döviz fonlarında isme değil içerik ve stratejiye bakılması istenir.',
   durum='Yeliz "Adında döviz geçiyor, demek ki hepsi dolar hesabı gibi" diyerek bir fon aldı. Sonra fonun yurt dışı hisselere yatırım yaptığını öğrendi.')
mc('Gayrimenkul yatırımıyla ilgili hangi yorum doğrudur?', ['Hızlı nakde çevrilmesi zor olabilir', 'En likit yatırım aracıdır', 'Tapuyu incelemeye gerek yoktur', 'Yalnız kısa vadeli kazanç içindir', 'Değeri hiçbir koşulda düşmez, her zaman enflasyonu geçer'],
   'Alıcı bulmak zaman alır. Almadan önce tapuda şerh, ipotek ve sözleşme incelenir.')
mc('Az parayla gayrimenkul sektörüne yatırım yapmak isteyen biri için hangisi uygundur?', ['Gayrimenkul yatırım ortaklığı payı almak', 'Kredi kartından nakit avans çekip arsa almak', 'Vadesiz mevduat açmak', 'Hazine bonosu almak', 'Fiziki gümüş almak'],
   'GYO payı ve gayrimenkul sertifikası, bir evin tamamını almadan küçük tutarla sektöre girmeyi sağlar.')
mc('Yatırım yapmadan önce cevaplanması gereken sorulardan biri değildir?', ['Komşum bu araçtan ne kadar kazandı?', 'Hedefim ne?', 'Param ne kadar süre yatırımda kalabilir?', 'Aldığım aracı tanıyor muyum?', 'Piyasayı takip edebilir miyim?'],
   'Notlardaki dört soru: hedef, piyasa takibi, süre ve aracı tanımak. Başkasının kazancı senin planın için ölçü değildir.')
mc('Tabloya göre hangi eşleştirme en uygundur?', ['Temkinli yatırımcı – A fonu', 'Temkinli yatırımcı – C fonu', 'Agresif yatırımcı – A fonu', 'Kısa vadeli yatırımcı – C fonu', 'Risk istemeyen yatırımcı – B fonu'],
   'Hisse payı arttıkça risk artar. Riskten kaçınan kişiye sabit getirili ağırlıklı A fonu uygundur.',
   tablo=TB(['Fon', 'Sabit getirili', 'Hisse'], ['A', '%95', '%5'], ['B', '%50', '%50'], ['C', '%10', '%90']))
mc('Bir yatırımcı hem gelir elde etmek hem de temiz deniz projelerini desteklemek istiyor. Hangisi buna uygundur?', ['Mavi bono', 'Vadesiz mevduat', 'Fiziki altın', 'Faktoring', 'Nakit avans'],
   'Etki yatırımı araçları kazancın yanında toplumsal ya da çevresel fayda hedefler. Mavi bono deniz ve su kaynaklarıyla ilgili projeleri finanse eder.')

# ===================================================================== 13. kurum (14)
topic('kurum')
mc('Bu mesajla ilgili en doğru değerlendirme hangisidir?', ['Dolandırıcılıktır; Merkez Bankası bireylere kredi vermez', 'Gerçektir; Merkez Bankası en ucuz krediyi verir', 'Gerçektir; masraf ödendikten sonra kredi yatar', 'Gerçek olabilir; önce küçük tutar gönderilmelidir', 'Dolandırıcılıktır; Merkez Bankası yalnız ev kredisi verir'],
   'Merkez Bankası bankaların bankasıdır; vatandaşa hesap açmaz, kredi vermez.',
   durum='"Merkez Bankası\'ndan 200.000 TL faizsiz kredi hakkınız var. 1.500 TL dosya masrafını yatırın."')
mc('Hangi kurum bankaların mali yapısını denetler?', ['BDDK', 'SPK', 'KAP', 'MKK', 'TÜİK'],
   'Bankaları, leasing, faktoring ve finansman şirketlerini BDDK düzenler ve denetler. SPK\'nın alanı sermaye piyasasıdır.')
mc('Aslan hangi kuruma başvurarak şirketin izinli olup olmadığını öğrenebilir?', ['SPK', 'BDDK', 'TÜİK', 'TKBB', 'BKM'],
   'Yatırım kuruluşlarına izni SPK verir; yetkili ve yasaklı kuruluş listelerini de yayımlar.',
   durum='Bir internet sitesi Aslan\'a borsada işlem yaptırmak istiyor. Aslan sitenin yetkili olup olmadığından emin değil.')
mc('Bu iki yatırımcıdan hangisi Yatırımcı Tazmin Merkezi\'nin (YTM) kapsamına girer?', ['Yalnız Buse', 'Yalnız Cihan', 'İkisi de', 'Hiçbiri', 'Parası çok olan'],
   'YTM piyasa zararını değil, yatırım kuruluşunun yerine getiremediği ödeme ya da teslim yükümlülüğünü karşılar.',
   durum='Buse\'nin çalıştığı aracı kurum battı ve hesabındaki parayı ödeyemiyor.\nCihan\'ın aldığı hisse %40 değer kaybetti.')
mc('Damla bankasının haksız kesinti yaptığını düşünüyor. Hangi yol uygun değildir?', ['Borsa İstanbul\'a şikâyet etmek', 'e-Devlet\'ten Tüketici Hakem Heyeti\'ne başvurmak', 'Bankanın müşteri hizmetlerine yazmak', 'TBB Müşteri Şikâyetleri Hakem Heyeti\'ne başvurmak', 'Dekont ve ekstre gibi belgeleri hazırlamak'],
   'Borsa İstanbul alım satım ortamıdır, banka şikâyetine bakmaz. (Banka katılım bankasıysa TKBB hakem heyetine başvurulur.)')
mc('Merkez Bankası\'nın "araç bağımsızlığı" ne demektir?', ['Para politikası araçlarına kendisinin karar vermesi', 'Döviz kuru rejimini hükûmete sormadan belirlemesi', 'Vergi oranlarını ve devlet harcamalarını tek başına belirlemesi', 'Vatandaşa bağımsızca kredi vermesi', 'Hiçbir kuruma bilgi vermemesi'],
   'Araçları (örneğin faiz) kendi seçer. Kur rejimini ise hükûmetle birlikte belirler; vergi maliye politikasıdır.')
mc('Bir hisse alım satımında kurumların işlevi hangi sırayla doğru eşleşir?', ['Borsa İstanbul – Takasbank – MKK', 'MKK – Borsa İstanbul – Takasbank', 'Takasbank – MKK – Borsa İstanbul', 'Borsa İstanbul – MKK – Takasbank', 'MKK – Takasbank – Borsa İstanbul'],
   'Alıcı ve satıcı borsada buluşur; para ile hissenin el değiştirmesi (takas) Takasbank\'ta, kayıt ve saklama MKK\'da yapılır.',
   durum='1) Alıcı ile satıcının emirleri eşleşir.\n2) Para ile hisse el değiştirir.\n3) Hisse alıcının adına kaydedilir.')
mc('Aşağıdaki kuruluşlardan hangisi katılım fonu kabul edebilir?', ['Katılım bankası', 'Sigorta şirketi', 'Faktoring şirketi', 'Leasing şirketi', 'Aracı kurum'],
   'Katılım bankası katılım fonu kabul eder. Mevduat kabul etme yetkisi mevduat bankalarındadır.', eski_k='kurum-c6b0509')
mc('Ekrem\'in hisselerinin gerçekten kendi adına kayıtlı olup olmadığını görmek için en doğru adres hangisidir?', ['MKK', 'TÜİK', 'BDDK', 'TBB', 'FKB'],
   'Menkul kıymetler MKK\'da yatırımcı adına kaydedilir; yatırımcı kendi hesabını buradan izleyebilir.')
onc('Kurumlarla ilgili hangileri doğrudur?', ['KAP, halka açık şirketlerin bildirimlerini yayımlar.', 'SPL, sermaye piyasası çalışanlarının lisans işlemlerini yürütür.', 'TÜİK, para politikasını belirler.'],
    'I ve II', 'Para politikasını Merkez Bankası belirler; TÜİK resmî istatistikleri üretir.')
mc('Finansal sistemin varlık nedeni hangi örnekte en iyi görülür?', ['Birikimi olanın parasının yatırım yapana kredi olması', 'Bir kişinin altınını evde saklaması', 'İki komşunun eşya takas etmesi', 'Bir çiftçinin ürününü fiyatı yükselene kadar depoda tutması', 'Bir öğrencinin harçlığını harcaması'],
   'Finans kuruluşları fon fazlası olandan toplar, fon ihtiyacı olana aktarır.')
mc('Enflasyonu düşürmek için faiz kararı alan ve banknot basan kurum hangisidir?', ['Merkez Bankası', 'Hazine ve Maliye Bakanlığı', 'BDDK', 'Borsa İstanbul', 'Ticari bankalar'],
   'Temel amacı fiyat istikrarıdır. Banknot basma yetkisi TBMM\'nindir ve süresiz olarak Merkez Bankası\'na devredilmiştir.')
mc('Firma için uygun finans kuruluşları sırasıyla hangisidir?', ['Leasing şirketi – faktoring şirketi', 'Faktoring şirketi – leasing şirketi', 'Sigorta şirketi – aracı kurum', 'Aracı kurum – emeklilik şirketi', 'Portföy yönetim şirketi – sigorta şirketi'],
   'Leasing finansal kiralamadır; faktoring ise vadeli alacağın devredilip erken nakde çevrilmesidir.',
   durum='Bir firma 1) pahalı bir makineyi satın almak yerine kiralayarak kullanmak, 2) müşterisinden üç ay sonra alacağı parayı şimdi nakde çevirmek istiyor.')
mc('Kendisini "lisanslı yatırım danışmanı" olarak tanıtan biriyle çalışmadan önce ne yapılmalıdır?', ['Lisansı ve kurumun SPK izni kontrol edilmelidir', 'Sosyal medyadaki takipçi sayısına ve yorumlara bakılmalıdır', 'Söylediği hisse hemen alınmalıdır', 'Hesap şifresi kendisiyle paylaşılmalıdır', 'Kazanç garantisi istenmelidir'],
   'Lisanslama ve sicil SPL\'de tutulur, izinleri SPK verir. Kimse kazanç garantisi veremez ve şifre istemez.')
