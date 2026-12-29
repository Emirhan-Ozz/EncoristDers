"""MPAZ114 · Hocanın 33 çalışma sorusu (Öğr. Gör. Halil Pak, 29 Aralık 2026 tarihli PDF).
Soru, şık, sıra ve doğru harf PDF ile aynıdır; şıkları build.py karıştırır. Son satırdaki açıklamalar bize aittir.
Finaldeki 40 sorunun 22'si buradan, 18'i ders notunun 5-10. bölümlerinden gelecek."""

HOCA = []
KURAM = {}
def kuram(id, ad): KURAM[id] = ad
def soru(q, opts, dogru, exp):
    i = 'abcde'.index(dogru)
    HOCA.append({'type': 'mc', 'topic': 'kuram', 'alt': list(KURAM)[-1], 'q': q, 'opts': [opts[i]] + opts[:i] + opts[i + 1:], 'a': 0, 'exp': exp})

# ----------------------------------------------------------------------
kuram('suskunluk', 'Suskunluk Sarmalı Kuramı')
soru('Suskunluk sarmalı kuramını geliştiren kuramcı kimdir?',
     ['Melvin J. Lerner', 'Elisabeth Noelle-Neumann', 'Gordon W. Allport', 'Faye J. Crosby', 'William B. Swann'], 'b',
     'Suskunluk sarmalı Noelle-Neumann\'ındır. Lerner adil dünya inancı, Allport sosyal temas, Swann kimlik kaynaşımı ile anılır.')
soru('Suskunluk sarmalı kuramına göre bireyin baskın görüşten farklı düşüncesini söylememesinin temel nedeni nedir?',
     ['Bilgi eksikliği', 'Kararsız kişilik', 'Konuya ilgisizlik', 'Dışlanma korkusu', 'Zaman yetersizliği'], 'd',
     'Kişi dışlanmaktan korktuğu için susar; o sustukça baskın görüş daha da güçlü görünür.')
soru('Suskunluk sarmalı kuramında baskılara rağmen görüşünü savunmayı sürdüren kişilere ne ad verilir?',
     ['Sert çekirdek', 'Sessiz çoğunluk', 'Kanaat önderi', 'Referans grubu', 'Taşıyıcı grup'], 'a',
     'Sert çekirdek baskıya rağmen konuşur. "Taşıyıcı grup" ise kültürel travma teorisinin kavramıdır.')

# ----------------------------------------------------------------------
kuram('adil', 'Adil Dünya İnancı Kuramı')
soru('Adil dünya inancına göre insanlar neye inanma ihtiyacı duyar?',
     ['Herkesin eşit gelire sahip olduğuna', 'Yasaların her zaman doğru olduğuna', 'Herkesin hak ettiğini elde ettiğine', 'Olayların tamamen rastlantı olduğuna', 'Kötülerin hiç cezalandırılmadığına'], 'c',
     'Dünyanın adil olduğuna inanmak güven verir: iyinin iyilik, kötünün kötülük bulacağı düşünülür.')
soru('Melvin J. Lerner, adil dünya inancını nasıl nitelendirir?',
     ['Bilimsel bir gerçek', 'Hukuki bir kural', 'Kalıtsal bir özellik', 'Geçici bir duygu', 'Temel bir yanılsama'], 'e',
     'Lerner\'e göre bu inanç temel bir yanılsamadır; dünya her zaman adil değildir.')
soru('Aşağıdakilerden hangisi adil dünya inancını korumaya yönelik rasyonel bir stratejidir?',
     ['Kurbanı suçlamak', 'Kurbana yardım etmek', 'Kurbanı değersizleştirmek', 'Adaletsizliği reddetmek', 'Olayı görmezden gelmek'], 'b',
     'Yardım etmek adaletsizliği gerçekten azaltır, bu yüzden rasyoneldir. Öteki şıklar yalnız inancı korur, kurbana faydası olmaz.')

# ----------------------------------------------------------------------
kuram('belirsizlik', 'Belirsizlik Kimlik Kuramı')
soru('Belirsizlik kimlik kuramını geliştiren kuramcı kimdir?',
     ['Michael A. Hogg', 'Gordon W. Allport', 'Russell W. Belk', 'Melvin J. Lerner', 'Faye J. Crosby'], 'a',
     'Belirsizlik kimlik kuramı Hogg\'undur. Belk genişletilmiş benlik, Lerner adil dünya inancı, Allport sosyal temas ile anılır.')
soru('Belirsizlik kimlik kuramına göre kişinin kendisiyle ilgili belirsizliği azaltmasının etkili yolu nedir?',
     ['Yalnız kalmak', 'Karar ertelemek', 'Alışveriş yapmak', 'Grupla özdeşleşmek', 'Kurallardan kaçmak'], 'd',
     'Grup kişiye kim olduğunu ve nasıl davranacağını gösterir; özdeşleşmek belirsizliği azaltır.')
soru('Aşağıdakilerden hangisi bütünlüğü yüksek bir grubun özelliğidir?',
     ['Üyeleri arasındaki bağ zayıftır.', 'Üyelerinin ortak hedefi yoktur.', 'Sınırları iyi tanımlanmıştır.', 'Kimlerin üye olacağı net değildir.', 'Üyeleri birbirine benzemez.'], 'c',
     'Bütünlüğü yüksek grupta sınırlar ve üyelik nettir, üyeler birbirine benzer, bağ güçlü ve hedef ortaktır.')

# ----------------------------------------------------------------------
kuram('genisletilmis', 'Genişletilmiş Benlik Kuramı')
soru('Genişletilmiş benlik teorisini ortaya koyan kuramcı kimdir?',
     ['Thomas F. Pettigrew', 'Walter G. Runciman', 'Jeffrey C. Alexander', 'Barbara L. Fredrickson', 'Russell W. Belk'], 'e',
     'Genişletilmiş benlik Belk\'indir. Alexander kültürel travma, Fredrickson kendini nesneleştirme ile anılır.')
soru('Genişletilmiş benlik teorisine göre sahip olduğumuz varlıklar benliğimiz için ne anlama gelir?',
     ['Benliğin karşıtıdır', 'Benliğin uzantısıdır', 'Benlikten bağımsızdır', 'Benliğin engelidir', 'Benlikle ilişkisizdir'], 'b',
     'Sahip olduğumuz eşyalar kim olduğumuzun parçası gibidir: benliğin uzantısı.')
soru('Diderot etkisi, bireyi tüketim nesneleri arasında neyi sağlamaya yöneltir?',
     ['Kültürel tutarlılık', 'Fiyat eşitliği', 'Teknik üstünlük', 'Sayısal azalma', 'Rastgele çeşitlilik'], 'a',
     'Yeni bir eşya ötekilerle uyumsuz durunca onlar da değiştirilir; aranan, eşyalar arasında kültürel tutarlılıktır.')

# ----------------------------------------------------------------------
kuram('yoksunluk', 'Göreli Yoksunluk Kuramı')
soru('Göreli yoksunluk kavramı ilk kez kimin ekibiyle yaptığı araştırmada kullanılmıştır?',
     ['Ted R. Gurr', 'Karl Marx', 'Faye J. Crosby', 'Samuel A. Stouffer', 'Walter G. Runciman'], 'd',
     'Kavram ilk kez Stouffer ve ekibinin araştırmasında kullanıldı. Runciman, Gurr ve Crosby kavramı sonradan geliştirdi.')
soru('Beslenme ve barınma gibi temel gereksinimleri karşılayamama durumuna ne ad verilir?',
     ['Göreli yoksunluk', 'Grupsal yoksunluk', 'Mutlak yoksunluk', 'Bireysel yoksunluk', 'Duygusal yoksunluk'], 'c',
     'Mutlak yoksunlukta temel gereksinimler karşılanamaz. Göreli yoksunlukta kişi kendini başkalarına göre eksik hisseder.')
soru('Göreli yoksunluk duygusu temel olarak hangi süreç sonucunda ortaya çıkar?',
     ['Fiziksel yorgunluk', 'Mesleki eğitim', 'Kalıtsal aktarım', 'Bedensel gelişim', 'Sosyal karşılaştırma'], 'e',
     'Kişi kendi durumunu başkalarınınkiyle karşılaştırınca yoksunluk duygusu doğar.')

# ----------------------------------------------------------------------
kuram('nesnelestirme', 'Kendini Nesneleştirme Kuramı')
soru('Kendini nesneleştirme kuramını 1997 yılında ortaya koyan araştırmacılar kimlerdir?',
     ['Henri Tajfel ve John C. Turner', 'Barbara L. Fredrickson ve Tomi-Ann Roberts', 'Sonia Roccas ve Marilynn B. Brewer', 'Edward L. Deci ve Richard M. Ryan', 'Robert K. Merton ve Alice S. Kitt'], 'b',
     'Kendini nesneleştirme: Fredrickson ve Roberts (1997). Tajfel ve Turner sosyal kimlik, Roccas ve Brewer sosyal kimlik karmaşıklığı, Deci ve Ryan öz belirleme.')
soru('Kendini nesneleştirme kuramına göre kendini nesneleştiren birey bedenini nasıl değerlendirir?',
     ['Üçüncü şahıs gözüyle', 'Yalnızca sağlık açısından', 'İçsel duyumlarına göre', 'Tamamen yargısız biçimde', 'Sadece işlevlerine göre'], 'a',
     'Kişi bedenine dışarıdan bakan biri gibi bakar: "Nasıl görünüyorum?" sorusu öne geçer.')
soru('Kendini nesneleştirme kuramına göre aşağıdakilerden hangisi kendini nesneleştirmenin yol açabileceği psikolojik sorunlardan biridir?',
     ['Bellek kaybı', 'Konuşma güçlüğü', 'Öğrenme güçlüğü', 'Yeme bozuklukları', 'İşitme sorunları'], 'd',
     'Bedeni sürekli dışarıdan izlemek utanç ve kaygı doğurur; yeme bozuklukları bunun olası sonuçlarındandır.')

# ----------------------------------------------------------------------
kuram('kaynasim', 'Kimlik Kaynaşımı Kuramı')
soru('Kimlik kaynaşımı hangi iki yapının birleşmesiyle gerçekleşir?',
     ['Gerçek ve ideal benlik', 'Geçmiş ve gelecek benlik', 'Bireysel ve sosyal benlik', 'Bedensel ve ruhsal benlik', 'Açık ve gizli benlik'], 'c',
     'Kişisel "ben" ile gruba ait "ben" birleşir; kişi grubuyla bir bütün gibi hisseder.')
soru('Kimlik kaynaşımı yaşayan bireyler grubun diğer üyelerini nasıl görür?',
     ['Rakipleri gibi', 'Müşterileri gibi', 'Yabancılar gibi', 'Yöneticileri gibi', 'Aile fertleri gibi'], 'e',
     'Grup üyeleri arasında aile bağına benzer bir yakınlık hissedilir.')
soru('Kimlik kaynaşımının zaman içinde sürme eğilimini hangi ilke açıklar?',
     ['Kimlik sinerjisi', 'Değişmezlik ilkesi', 'İlişkisel bağlar', 'Etkin bireysel öz', 'Eşit statü ilkesi'], 'b',
     'Değişmezlik ilkesi: bir kez kaynaşan kişi öyle kalma eğilimindedir. Etkin bireysel öz, kimlik sinerjisi ve ilişkisel bağlar öteki üç ilkedir.')

# ----------------------------------------------------------------------
kuram('travma', 'Kültürel Travma Teorisi')
soru('Kültürel travma teorisi hangi düşünüre aittir?',
     ['Jeffrey C. Alexander', 'Sigmund Freud', 'Arthur G. Neal', 'Kai T. Erikson', 'Max Weber'], 'a',
     'Kültürel travma teorisi Alexander\'ındır. Neal ve Erikson da toplumsal travma üzerine yazmıştır, onlarla karıştırma.')
soru('Kültürel travma teorisine göre kültürel travma bir topluluğun en çok hangi yönünü kalıcı biçimde değiştirir?',
     ['Nüfus yapısını', 'Üretim biçimini', 'Coğrafi konumunu', 'Kolektif kimliğini', 'Teknik becerisini'], 'd',
     'Travma topluluğun "biz kimiz?" anlayışını, yani kolektif kimliğini kalıcı olarak değiştirir.')
soru('Travma sürecinin kolektif temsilcisi olan aktörlere ne ad verilir?',
     ['Sert çekirdek', 'Kontrol grupları', 'Taşıyıcı gruplar', 'Minimal gruplar', 'Referans grupları'], 'c',
     'Taşıyıcı gruplar yaşananı topluma travma olarak anlatır. "Sert çekirdek" ise suskunluk sarmalının kavramıdır.')

# ----------------------------------------------------------------------
kuram('ozbelirleme', 'Öz Belirleme Kuramı')
soru('Öz belirleme kuramını geliştiren araştırmacılar kimlerdir?',
     ['Russell W. Belk ve Grant D. McCracken', 'Michael A. Hogg ve Dominic Abrams', 'Henri Tajfel ve John C. Turner', 'William B. Swann ve Ángel Gómez', 'Richard M. Ryan ve Edward L. Deci'], 'e',
     'Öz belirleme Ryan ve Deci\'nindir. Hogg belirsizlik kimlik, Swann ve Gómez kimlik kaynaşımı, Belk genişletilmiş benlik ile anılır.')
soru('Öz belirleme kuramına göre üç temel psikolojik ihtiyaç hangi seçenekte birlikte verilmiştir?',
     ['Güç, başarı, saygınlık', 'Özerklik, yeterlilik, ilişkili olma', 'Güvenlik, sevgi, beslenme', 'Statü, rekabet, bağımsızlık', 'Merak, özgürlük, eğlence'], 'b',
     'Özerklik (kendi kararım), yeterlilik (yapabiliyorum), ilişkili olma (başkalarına bağlıyım).')
soru('Öz belirleme kuramına göre kişinin kendi kararlarını kendisinin verebilmesi hangi ihtiyacı ifade eder?',
     ['Özerklik', 'Güvenlik', 'Saygınlık', 'Başarı', 'Sevgi'], 'a',
     'Özerklik: kişi davranışının kaynağının kendisi olduğunu hisseder.')

# ----------------------------------------------------------------------
kuram('karmasiklik', 'Sosyal Kimlik Karmaşıklığı Kuramı')
soru('Sosyal kimlik karmaşıklığı kuramını geliştiren araştırmacılar kimlerdir?',
     ['Richard M. Ryan ve Edward L. Deci', 'Stephen C. Wright ve Arthur Aron', 'Sonia Roccas ve Marilynn B. Brewer', 'Henri Tajfel ve John C. Turner', 'Richard J. Crisp ve Miles Hewstone'], 'c',
     'Sosyal kimlik karmaşıklığı Roccas ve Brewer\'ındır. Tajfel ve Turner sosyal kimlik kuramını geliştirdi.')
soru('Sosyal kimlik karmaşıklığının iki alt bileşeni aşağıdakilerden hangisidir?',
     ['Güç ve statü', 'Uyum ve itaat', 'Tutum ve davranış', 'Örtüşüm ve benzerlik', 'Rekabet ve iş birliği'], 'd',
     'Örtüşüm: gruplarımızın üyeleri ne kadar aynı kişiler? Benzerlik: grupların özellikleri ne kadar benziyor?')
soru('Araştırmalara göre sosyal kimlik karmaşıklığı arttıkça dış gruplara yönelik hangi özellik de artar?',
     ['Öfke', 'Önyargı', 'Rekabet', 'İlgisizlik', 'Tolerans'], 'e',
     'Kişi gruplarının birbirinden farklı olduğunu gördükçe dış gruplara daha hoşgörülü olur.')

# ----------------------------------------------------------------------
kuram('temas', 'Sosyal Temas Kuramı')
soru('Sosyal temas hipotezini 1954 yılında ortaya koyan kuramcı kimdir?',
     ['Henri Tajfel', 'Gordon W. Allport', 'Rhiannon N. Turner', 'Thomas F. Pettigrew', 'Stephen C. Wright'], 'b',
     'Sosyal temas hipotezi Allport\'undur (1954). Pettigrew, Turner ve Wright onu sonradan geliştirdi.')
soru('Sosyal temas kuramına göre aşağıdakilerden hangisi olumlu temas için gerekli koşullardan biri **değildir**?',
     ['Eşit statü', 'Ortak amaç', 'Gruplar arası rekabet', 'İş birliğine dayalı ilişki', 'Otorite desteği'], 'c',
     'Gerekli dört koşul: eşit statü, ortak amaç, iş birliği, otorite desteği. Rekabet bunların arasında yoktur.')
soru('Dış gruptan arkadaşı olan bir iç grup üyesini tanımanın önyargıyı azaltması hangi temas türüdür?',
     ['Yayılmacı temas', 'Hayali temas', 'Doğrudan temas', 'Zorunlu temas', 'Olumsuz temas'], 'a',
     'Kişi dış gruptan biriyle kendisi tanışmaz, grubundan birinin böyle bir arkadaşı olduğunu bilir. Kendisi tanışırsa doğrudan temas, zihninde canlandırırsa hayali temas olur.')
