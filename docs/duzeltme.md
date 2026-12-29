# Soru düzeltmeleri • 29 Aralık 2026

Numaralar bu daldaki test sırasını gösterir. Yazılılarda sabit soru kodları kullanıldı.

## Tarayıcıda puanlama kontrolü

29 Aralık’ta 12 ders yerel Chrome’da geçici profille denendi. Sabit testlerde kayıtlı cevaplar form üzerinden girildi. Bu kontrol, cevap anahtarının ekrandaki puana doğru yansımasını sınar.

- MBP203, MBP205, MBP207, MISG101, BNK297, MBP221, MMAT113, MPAZ114 ve MTOI225’te değişen soruları içeren 51 testte 978/978 doğru ve her testte tam puan görüldü. MISG101 deneme1 S11 yanlış işaretlendiğinde sonuç 95/100 oldu.
- MBP203 er-gorsel S18’de 4 tablo reddedildi, 5 kabul edildi. MBP221 kod S3’te `marginLeft` ile 4/4, `paddingLeft` ile 3/4 boşluk doğru sayıldı.
- MBP205 soyut S10’da `Kedi` ve `var`, arayuz S12’de `static`, `private` ve `private static` kabul edildi. Tek başına `public` reddedildi. Değişen 10 yazılı sorusunda yetersiz cevap sıfır, tam cevap tam puan aldı. kal2 örnek kod olmadan 7,2/8, kodla 8/8 oldu. kk4, kk7 ve kk9 alternatif çözümlerle 20’şer puan aldı.
- MBP193’te 10 uygulamanın 36 denemesi geçti. S10’da “Tek mi çift mi?” istemi sonucu bozmadı. S5’te kesri atan çözüm yalnız 2/3 denemeyi geçti.
- MBP251’de S7, S18 ve S77 çözülen sayısını artırdı, doğru ve yanlış sayaçları sıfırda kaldı. Ardından bir doğru ve bir yanlışla sayaçlar 1/1 oldu.
- GER101’de hedef sözcüklerin çıkması için tarayıcı belleğindeki havuz daraltıldı. Artikel, anlam ve Partizip testlerinde 10/10 doğru görüldü. Oyunlarda Erwachsene, regnen, schneien, Mountainbike ve Idee doğru sayıldı. Çoğul ve anlam sorularında dörder farklı seçenek vardı.

## MBP203

- MBP203 er-gorsel S18 ve iliskisel özeti — 4 → 5 tablo. Çift elipsli telefon ayrı tablo gerektirir, 1:N için yabancı anahtar yeterlidir.
- MBP203 sql-giris S23 — ALTER komutu soru üstünde → yalnız seçeneklerde. Kod kutusu cevabı veriyordu.
- MBP203 ileri1 S7 — WHERE COUNT sorgusu soru üstünde → yalnız seçeneklerde. Hatalı sorgu önceden görünüyordu.
- MBP203 deneme5 S12 — WHERE COUNT sorgusu soru üstünde → yalnız seçeneklerde. Hatalı sorgu önceden görünüyordu.
- MBP203 gorunum S17 — “aynı tetikleyici” → her satışın adedini stoktan düşen tetikleyici. Tek başına da 10 − 2 − 4 = 4 bulunabilir.

## MBP205

- MBP205 generic S6 — yalnız çağrılar → Kutu sınıfı da gösteriliyor. Listeye ekleme ve ilk elemanı okuma Pazar sonucunu belirliyor.
- MBP205 soyut S10, boşluk 3 — Hayvan → Hayvan, Kedi veya var. Üçü de aynı çıktıyı verir.
- MBP205 arayuz S6 — yalnız default/private örneği → static de açıklamada. İki türü birlikte veren şık geçerli.
- MBP205 arayuz S12 — yalnız default → static, private ve geçerli erişim belirleyicili biçimler de kabul edilir. Kök yalnızca gövdeli metot istiyor.
- MBP205 tahta S12 — soyutluk genellemesi → açıklamada gövdesiz metot ve Java 8/9 ayrımı. Tahta cevabı korundu.
- MBP205 tahta S13 — “Her şey public” → açıklamada varsayılan erişim ve private istisnası. Tahta cevabı korundu.
- MBP205 ara1 (final5 S2) — tüm metotlar soyut ve her şey public → gövdesizler public abstract, alanlar public static final. Gövdeli türler de var.
- MBP205 ara3 — private yalnız default içinde → arayüz içi yardımcı metot. Başka yardımcılar da çağırabilir.
- MBP205 kar1 (final1 S2) — arayüzde tüm üyeler public → private metotlar ve static gövdeler de açıklandı. Aynı ayrım konu, özet ve hatırlatmalara işlendi.
- MBP205 kal2 — tek super iki ölçütü karşılıyordu → yapıcı ve metot çağrıları ayrı aranıyor. İlk deyim koşulu Java 17 ile sınırlandı.
- MBP205 uml1 (final1 S5) — tek 1 → tam çokluk gösterimi aranıyor. Liste numarası puan getirmemeli.
- MBP205 kap1 — UML sözcüğü → üç erişim simgesinin eşleştirilmesi. Noktalama silinince doğru cevap reddediliyordu.
- MBP205 kap3 — simge sorulmuyor ve # tanınmıyordu → kökte simge isteniyor, # kabul ediliyor.
- MBP205 kk4 (final4 S7) — yalnız public abstract → abstract public da kabul ediliyor. Java iki sırayı da derliyor.
- MBP205 kk7 (final1 S8) — T ve açık tip zorunluluğu → başka tip parametresi ve var ile Kutu<Integer> da geçerli. Çıktı aynı.
- MBP205 kk9 (final5 S8) — zorunlu throws → fırlatılan RuntimeException alt sınıfında isteğe bağlı. Denetimsiz istisna bildirimi zorunlu değil.

## MBP207

- MBP207 k3 S6 — listeye ekleme → tek argümanla sona tek eleman ekleme. insert ayrıca konum ister, append anahtarı korundu.
- MBP207 k4 S1 — 0 1 2 → 0 / 1 / 2. Her print yeni satır açar.
- MBP207 k4 S7 — 1 3 5 → 1 / 3 / 5. Tekler ayrı satırlarda yazılır.
- MBP207 k6 S19 — a b → a / b. Anahtarlar ayrı satırlarda yazılır.
- MBP207 k6 S31 — 5 7 → 5 / 7. zip çiftlerinin toplamları ayrı satırlardadır.
- MBP207 k6 S32 — x kopyadır → x aynı nesneye bağlanır. Tam sayının iki katını x’e atamak listeyi değiştirmez.
- MBP207 fin-karma-3 S20 — ilk eleman → 1 indeksindeki ikinci eleman. 35 yerine 50 yazılır, toplam 190 kalır.

## MISG101

- MISG101 kavram S5 — özre uğratma → engelli hâle getirme. [6331 m. 3](https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6331.htm) ile uyumlu ifade.
- MISG101 saglik S2 — yalnız sağlıklı kişiye → bağışıklık yanıtını uyarma. Aktif bağışıklığı belirleyen mekanizma budur.
- MISG101 saglik S4 — sağlıklı/hasta → aktif/pasif bağışıklama. [CDC temas sonrası korunma örneğinde](https://www.cdc.gov/rabies/hcp/clinical-care/post-exposure-prophylaxis.html) ikisi birlikte uygulanabilir.
- MISG101 org S10 — onayla işi durdurma → işverene başvurma. [Uzmanlık Yönetmeliği m. 10](https://casem.saglik.gov.tr/depo/Mevzuat/isg_uzmani.pdf) uzmana başvuru yetkisi verir.
- MISG101 org S14 — tekrarda bir yıl askı → ihtar puanı değerlendirmesi. Aynı yönetmeliğin 33–34. maddelerinde kişi için 100 puanda altı ay askı var.
- MISG101 kimya S16 — sistematik → sistemik. Çeldiricideki gaz grubu terimi düzeltildi.
- MISG101 kimya S17 — sistematik → sistemik. Zehrin vücut üzerindeki etkisi anlatılıyor.
- MISG101 deneme1 S11 — genel radyasyon ve hücre ölümü → iyonlaştırıcı radyasyon ve kalıcı DNA hasarı. [NCI](https://www.cancer.gov/publications/dictionaries/cancer-terms/def/ionizing-radiation) kanser riskini DNA hasarıyla ilişkilendiriyor.
- MISG101 deneme1 S12 — sistematik → sistemik. Fosfin terimi düzeldi, yanlış eşleştirme yine karbonmonoksit.
- MISG101 deneme2 S7 — sistematik → sistemik. Gaz grupları çeldiricisinde aynı terim geçiyor.
- MISG101 kkd S14 — tüm toksik tozlara yeterlilik → en yüksek süzme verimi. P3 sınıfı her maruziyete yeterli koruma sağlamaz.
- MISG101 kkd S15 — kanserojen toza genel P2 önerisi → maruziyete göre seçim. [HSE](https://www.hse.gov.uk/woodworking/faqs.htm) ahşap tozunda daha yüksek koruma örneği veriyor.
- MISG101 hukuk S9 — bir ayda dava → bir ayda arabulucuya başvuru. [4857 m. 20](https://www.mevzuat.gov.tr/MevzuatMetin/1.5.4857.pdf) uyarınca anlaşma olmazsa son tutanaktan itibaren iki hafta içinde dava açılır.
- MISG101 hukuk S10 — dava süresi bir ay → arabulucuya başvuru bir ay. İşverene başvuru süresi 10 iş günü olarak korundu.
- MISG101 hukuk S20 — koşulsuz 7,5 saat → genel kural 7,5 saat. 4857 m. 69 yazılı onayla istisna tanıyor.
- MISG101 hukuk2 S5 — yetişkin → yer üstünde çalışan 30 yaşındaki işçi. 4857 m. 53 yaş ve yer altı istisnaları nedeniyle 14 gün için kapsam daraltıldı.
- MISG101 hukuk2 S19 — WHO 1949 → 1948. ILO cevabı 1932 olarak kaldı.
- MISG101 deneme3 S5 — lastikler yalıtır → araç ve zemin arasında akım tehlikesi. [ESFI](https://www.esfi.org/downed-power-lines/) zorunlu tahliye dışında araçta kalmayı öneriyor.
- MISG101 deneme3 S20 — 1949 → 1948. [BM kaydında](https://treaties.un.org/doc/source/publications/MTDSG/1974-english.pdf#page=231) kabul tarihi 2 Ocak 1948.

## BNK297

- BNK297 ekonomi S5 — Güven artmıştır → artmış olabilir. TL payı tek başına nedeni kanıtlamaz.
- BNK297 ekonomi S10 — Tek başına yetmeyen önlem → alıntıdaki ekonomik araca örnek. Alıntı diğer önlemlerin yeterliliğini değerlendirmiyor.
- BNK297 para S1 — Yaklaşık −%10 → 1,30 / 1,40 − 1 ≈ −%7,14. Reel değişim oranların bölümüyle bulunur.
- BNK297 risk S7 — Grafik → tablo. Soruda yalnız tablo var.
- BNK297 tasarruf S13 — Aynı aylık ödeme ve belirsiz bitiş → eşit tek ödeme, aynı pozitif getiri ve 55 yaşında karşılaştırma. Yalnız birikim süresi farklı.
- BNK297 sigorta S6 — Mevcut sunum beklentiye uymuyor → küçük taksit ve dijital kanal tercih ediliyor. Ankette mevcut ürünler sorulmamış.
- BNK297 kurum S8 — Mevduat → katılım fonu kabulü. D katılım bankası korundu, Not 13 de [5411 m. 3–4](https://www5.tbmm.gov.tr/tutanaklar/KANUNLAR_KARARLAR/kanuntbmmc090/kanuntbmmc09005411.pdf#page=4) ayrımına uyarlandı.

## MBP193

- MBP193 S5 kar — İki tam sonuç → ayrıca 125 TL ve %30 için 162,5 TL. Kesir kaybını yakalar.
- MBP193 S8 elli — `else if (sayi == 50)` dalı ve “Tam olarak 50 girdiniz” mesajı eklendi, `else` mesajı “50’den küçük bir sayı girdiniz” oldu; soru metni, ipuçları ve denemeler (72, 50, 13) buna göre yenilendi (29.12, Emirhan'ın isteği). Slayttaki soru yalnız iki dallıydı.
- MBP193 S10 tekcift — Tüm ekranda kelime arama → girdiden sonraki sonucu denetleme. “Tek mi çift mi?” istemi doğru cevabı bozmuyor.
- MBP193 S14 harf — 0,4 ve 0,6 ile ayrı çarpım → (2v + 3f) / 5,0. 6 ve 96 için 59,999… yerine 60 ve DD.
- MBP193 S18 besaralik — 11 bekleme → 10 bekleme. Son sayıdan sonra ara yok.
- MBP193 S22 faktoriyel — Sınırsız giriş → 0–12 ve aralık kontrolü. 13! int sınırını aşar.
- MBP193 S35 rakam — İki basamaklı sayı → pozitif iki basamaklı tam sayı. Negatif kalan rakam değildir.
- MBP193 S47 atm — Negatif işlem yapılabiliyordu → sıfır ve negatif yatırma veya çekme reddedilir. Bakiye korunur.
- MBP193 S60 fibonacci — En az 2 → 2–44 ve aralık kontrolü. 45 terim toplamı int sınırını aşar.
- MBP193 S63 us — Denetimsiz int çarpımı → 0–31 üs, ara çarpım ve int sınırı kontrolü. 2 üzeri 31 negatif sonuç üretmez.
- MBP193 tuzak 1 ve 6 — Convert.ToInt32 ve her case sonunda break zorunlu → int.Parse, ortak gövde ve return seçenekleri açıklandı.

## MBP221

- MBP221 hoca S3 — Yalnız görünen satırlar → görünür alan ve çevresi. [VirtualizedList](https://reactnative.dev/docs/virtualizedlist) pencere kullanır.
- MBP221 deneme-1 S4 — Flutter için geliştirilen → Flutter’ın kullandığı dil. Dart’ın başlangıç amacı yanlış aktarılıyordu.
- MBP221 deneme-1 S6 — Config Plugins modül desteği → prebuild sırasında proje ayarları. Modül yazımı ayrı bir API kullanır.
- MBP221 deneme-1 S18 — Üç çeldiricinin tümü FlatList özelliği → pencere açıklaması. Ekran dışı öğeler hemen kaldırılmayabilir.
- MBP221 deneme-1 S19 — Genel geçiş yapısı → ileri geri geçişlerde ekran yığını. URL mobilde de kullanılabilir.
- MBP221 deneme-2 S2 — Çapraz platform seçeneğinden zorunlu native UI ifadesi çıkarıldı. Çizim yöntemi araca bağlıdır.
- MBP221 deneme-2 S9 — Ekran dışına çıkanı hemen kaldırma → kayan pencere. Sanallaştırma yakındaki satırları da kapsar.
- MBP221 deneme-2 S16 — UILabel eşleştirmesi ders tablosuyla sınırlandı. Tablo işlevsel karşılık verir.
- MBP221 deneme-3 S3 — Her araç native UI üretir → ortak kod ve WebView gerektirmeyen çizim. [Flutter](https://docs.flutter.dev/resources/architectural-overview) kendi motorunu kullanır.
- MBP221 deneme-3 S6 — Hiç WebView kullanmaz → Bridge arayüzü WebView içinde çizmez. Uygulama ayrıca WebView kullanabilir.
- MBP221 deneme-3 S8 — FlatList eşleştirmesi ders tablosuyla sınırlandı. Alttaki sınıf garanti edilmez.
- MBP221 deneme-3 S17 — TouchableOpacity eşleştirmesi ders tablosuyla sınırlandı. UIButton işlevsel benzetmedir.
- MBP221 mimari S10 — Her araç native UI üretir → React Native ve Flutter çizim yöntemleri ayrıldı.
- MBP221 rn-mimari S7 — Hermes boyutu küçültür → küçültebilir. Kazanç uygulamaya bağlı.
- MBP221 expo S2 — Modül yazımı → prebuild sırasında proje yapılandırması. [Config Plugins](https://docs.expo.dev/config-plugins/introduction/) cevabı ve ders anahtarı korundu.
- MBP221 bilesen S5 — UITableView açıklaması ders tablosuna bağlandı. İşlevsel benzetmedir.
- MBP221 bilesen S8 — RecyclerView eşleştirmesi ders tablosuna bağlandı. Gerçek sınıf garantisi yok.
- MBP221 liste S7 — Ekran dışı öğeler boşaltılır → pencere görünür alanı aşabilir. Yakın öğeler tutulabilir.
- MBP221 liste S9 — Yalnız görünen öğeler → görünür alan ve çevresi. FlatList pencere kullanır.
- MBP221 navigasyon S4 — Her geçiş Stack kullanır → Stack Navigator yığın kullanır. Başka gezginler de var.
- MBP221 navigasyon S6 — URL ile geçiş → URL zorunluluğu soruldu. URL kullanılabilir ancak gerekli değildir.
- MBP221 kod pratiği S3 boşluk 4 — Soldan boşluk → soldan dış boşluk. marginLeft ile paddingLeft ayrıldı.

## MBP251

- MBP251 S18 — C → şıklarda yok → **yine C** (29.12, Emirhan'ın kararı). Kaynaklar k-NN'nin ayrı eğitim aşaması olmadığını söylüyor; açıklama sorunun teknik kusurunu da yazıyor. Hocanın soru metni ve seçenekleri korundu.
- MBP251 S77 — C → şıklarda yok → **yine C** (29.12, Emirhan'ın kararı). Soru bankaları “2 (doğru ve yanlış)” cevabını veriyor; açıklama teknik kusuru da yazıyor. Puan dışı kalan tek soru S7.

## GER101

Dinamik sorularda sabit numara olmadığından üretici ve kelime belirtilmiştir.

- GER101 kelime-artikel / oyun-artikel, Erwachsene — Yetişkin → yetişkin erkek. Kadın için die da geçerli olduğundan der bağlamı belirtildi.
- GER101 cekim-perfekt / oyun-partizip / çekimler, regnen — er hat geregnet → es hat geregnet. Hava olayı öznesi ve seslendirme düzeltildi.
- GER101 cekim-perfekt / oyun-partizip / çekimler, schneien — er hat geschneit → es hat geschneit. Aynı özne kuralı uygulandı.
- GER101 tekrar/wetter — Tüm mevsimler der → der Frühling, das Frühjahr ayrımı. İkisinde de im kullanılır.
- GER101 çekimler, ge…t — Hepsi düzenli → biçime göre gruplama. gehabt, gewusst, gekannt ve gebracht düzenli sayılmaz.
- GER101 oyun/plural — Eksik seçenekler → 249 isimde dört farklı seçenek. ee içeren kökler elenmiyor, Mountainbike için yapay umlaut yok.
- GER101 kelime-anlam — Yinelenebilen çeviriler → benzersiz anlamlar. Frühling ve Frühjahr aynı çeldiriciyi üretebiliyordu.

## MMAT113

- MMAT113 kume S21 — Doğal sayılarda x < 1 → x = 1. 0’ın dahil edilmesine göre ikinci boş küme oluşması önlendi.
- MMAT113 olasilik S32 — Belirtilmemiş → bağımsız atışlar. Iskalama olasılıklarının çarpımı bu koşula bağlı.
- MMAT113 frekans S10 — Etiketsiz sütunlar → tam kişi sayıları eklendi. Yüzde hesabı için ara değerler okunabilmeli.
- MMAT113 frekans S15 — Erişilebilir etikette 70 derece → soru işareti. Görsel ile aynı bilgi verilir.
- MMAT113 merkez S16 — Mod (40) → en küçük değer (40). Maaşlar tekrarlanmıyor.

## MPAZ114

29.12'de Emirhan'ın güncellemesi (`origin/main` d7e159f: hocanın 33 çalışma sorusu, 11 kuram, `final1`–`final6`) birleştirildi. Onun içeriği esas; aşağıdaki dört düzeltme `tools/qs.py`'de duruyor ve `build.py` ile yeni metne uygulandı. Dördü de yalnız konu testlerinde (bölüm 1–4 yeni denemelerde yok). Eski `deneme1`–`deneme6` kalktı. `questions.js` ve `app.js` sürümü `20270103b`.

- Sayım (birleştirme öncesi bizde → Emirhan'da → sonuç): havuz 250 → 283 → 283; denemeler 6×40 → 6×40 + 33'lük test → aynı; konu 10 → 11 → 11; tuzak 20 → 25 → 25; konu kuralı 10 → 11 → 11; anlatım bloğu 98 → 127 → 127. `content.js` onunkiyle aynı; soru dosyasında onunkinden farkı yalnız bu dört satır.

- MPAZ114 temel S9 — İkinci şık → sosyal hayat ve sosyal değişim. Karıştırma sonrası sıra değişiyor.
- MPAZ114 dusunce S21 — Üçüncü ve son şık → Ajzen ve Sternberg’in kavramları. Son seçenek Weiner’ın doğru cevabıydı.
- MPAZ114 dusunce S28 — Eksik özne → “Aşağıdakilerden hangisi” eklendi. Sorulan istisna açık.
- MPAZ114 davranis S10 — Hangileri → hangisi. Yalnız Milgram soruluyor.

## MTOI225

- MTOI225 problem S1 — En sık kapanma nedeni → %35’in belirttiği neden. Çalışma notundaki oran sıralama bildirmiyor.
- MTOI225 pazar S7 — İkinci şık → müşteri sayısı × fiyat × sıklık. Karıştırma sonrası B top-down oldu.
- MTOI225 rekabet S9 — Herhangi bir girişim → belediyelere dijital atık takip yazılımı satan girişim. Fırsat yorumu faaliyet alanına bağlı.
- MTOI225 rekabet S17 — İkinci ve üçüncü şık → taklit ve pazar sınırı. Karıştırma sonrası riskler ters anlatılıyordu.
- MTOI225 pitch S2 — Eksik özne → “Aşağıdakilerden hangisi” eklendi. İstisna sorusu tamamlandı.

## Sorulanlar ve sonuçları (29 Aralık 2026, Emirhan)

- **MBP193 S8:** 50 için ayrı `else if` dalı eklendi (yukarıda).
- **MBP251 S18 ve S77:** internette araştırıldı, ikisi de C sayılıyor. Hocanın kendi anahtarı görülmedi. S77'nin aynı şıklı İngilizce hâli [Wayground'da](https://wayground.com/admin/quiz/621107e21461bf001e84af4a/digital-fluency-2), benzer sorunun “2: true ve false” cevabı [CS8691 soru bankasında](https://www.chettinadtech.ac.in/MCQ2021/CS8691_AI_Unit%203.pdf). S18 için [k-NN'nin eğitim aşaması yoktur](https://sebastianraschka.com/faq/docs/lazy-knn.html). S67, S97 ve S107 değişmedi.
- **GER101 Cola:** kitaptaki `die Cola` kalıyor.
- **MBP205 tahta S12 ve S13:** `mbp205/assets/tahta.jpg` ile karşılaştırıldı. Tahtada “Tüm metotları soyuttur, private ve default normal metot yazılabilir” ve “Herşey public” yazıyor; iki cevap da tahtayla aynı, değişmedi.
- **MBP221 expo S2:** PDF 3. bölümde “Native modüller yazabilme ve kütüphane desteği (Expo Config Plugins)” diyor; C doğru, değişmedi.
- **MISG101 yangin S15 ve deneme3 S6:** cevaplar kaldı, açıklamalarına not düşüldü. Genel kaynaklarda doğru akımın tehlike sınırı 120 V ([EU-OSHA](https://oshwiki.osha.europa.eu/lv/themes/electricity)); 30 V'u ve “kum daha çok orman yangınlarında” bilgisini doğrulayan kaynak bulunamadı.

## Hâlâ açık (hocanın notu gerekiyor)

- MISG101 yangin S15 (30 V) ve deneme3 S6 (kum): hocanın slaytı bulunursa bakılacak.
- MBP221 Hoca S4: PDF'in cevap anahtarı “D”, aynı PDF'in anlatımı ise React Native'in WebView kullanmadığını söylüyor. Yanlış cevabı ve uyarı korundu; hocaya sorulmalı.
- MBP203 kahoot-tum S113 / K11 S5: Kahoot'un cevabı WEEK. MySQL WEEK'i destekliyor, soru dersteki listeyi soruyor; liste elimizde yok.
