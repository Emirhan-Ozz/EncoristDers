# PDF metninden (tools/sorular.txt) 111 soruyu ayrıştırır, cevap anahtarını ekler, ../sorular.js yazar.
# Çalıştır: py -3 -X utf8 mbp251/tools/build.py
import re, json, os, sys
D = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(D, 'sorular.txt'), encoding='utf-8').read()

# (doğru şık, açıklama, not) — not: kaynaklar arasında çelişki/şüphe varsa
K = {
1:('d','Hedefe tahmini uzaklığı (sezgisel bilgi) kullanan aramalara bilgili (sezgisel) arama denir.'),
2:('c','PCA (temel bileşen analizi) etiketsiz veriyle çalışır; diğerleri denetimli öğrenme algoritmalarıdır.'),
3:('d','Ortamı tam gözlemleyemeyen ajan, görmediği kısmı iç durum (model) tutarak tahmin eder: model tabanlı ajan.'),
4:('d','Bilgili aramada hedefe olan tahmini uzaklık (sezgisel fonksiyon h(n)) kullanılır.'),
5:('c','Kümeleme denetimsiz öğrenmedir; Naive Bayes, SVM ve rastgele orman denetimlidir.'),
6:('a','k, sınıf kararında bakılan en yakın komşu sayısıdır.'),
7:(None,'Turing Testi “Makine düşünebilir mi?” sorusuna yanıt aramak için geliştirildi. Bu cevap şıklarda yok; sınavda bu soru düzeltilmiş hâliyle gelirse cevap “Makine düşünebilir mi?” olur.'),
8:('d','t-SNE bir boyut indirgeme / görselleştirme yöntemidir; diğerleri takviyeli öğrenme algoritmalarıdır.'),
9:('a','Lojistik regresyon bir sınıflandırma algoritmasıdır; diğerleri kümeleme algoritmasıdır.'),
10:('a','Denetimli öğrenmede model eğitim verisiyle öğrenir, test verisiyle sınanır.'),
11:('b','Arama stratejisi kriterleri: tamlık, zaman karmaşıklığı, bellek karmaşıklığı, en iyi çözüm (optimallik). “Optimizasyon maliyeti” bunlardan değil.'),
12:('d','Mantıklı ajanı belirleyenler: performans ölçütü, ortam hakkındaki ön bilgi, yapabileceği eylemler ve algı dizisi. Tasarımcı istekleri değil.'),
13:('b','Derinlik sınırlamalı arama, çözüm sınırın altında kalırsa bulamaz ve en iyi çözümü garanti etmez.'),
14:('a','Yapay zekânın temel hedefi mantıklı (rasyonel) davranabilen sistemler geliştirmektir.'),
15:('c','Türkiye’de kişisel verileri koruyan kanun KVKK’dır (6698 sayılı). GDPR Avrupa Birliği’nindir.'),
16:('c','MNIST el yazısı rakam görüntülerinden oluşur: el yazısı tanıma.'),
17:('c','Sentriyol hücre bölünmesinde görev alan bir organeldir; sinir hücresine özgü yapılar dendrit, akson ve sinapstır.'),
18:('c','Beklenen cevap k-en yakın komşu: ayrı bir eğitim aşaması yoktur, model kurmaz. Soru yine de tam doğru değil, çünkü tahmin sırasında etiketli eğitim örneklerine bakar.'),
19:('a','Sınıf etiketleri ayrık (kategorik) değerlerdir.'),
20:('b','Turing Testi “Makine düşünebilir mi?” sorusu için önerilmiş teorik bir testtir.'),
21:('b','ImageNet milyonlarca etiketli görüntüden oluşan bir veri kümesidir.'),
22:('a','MNIST el yazısı rakamların (0–9) sınıflandırılması için kullanılır.'),
23:('d','Dış uyarıcılar bilgi işleme sistemine önce algısal (duyusal) bellek üzerinden girer.'),
24:('a','Yapay zekâ etiği: insan haklarına saygı, ayrımcılık yapmama, şeffaflık.'),
25:('d','Ajanın o ana kadar algıladığı her şeyin geçmişine algı dizisi denir.'),
26:('b','Kalıtsal bilgiyi taşıyan en küçük birim gendir.'),
27:('d','Tahmin ile gerçek değer arasındaki fark kayıp (loss) fonksiyonu ile hesaplanır.'),
28:('d','Rulet çarkı yöntemi, sonraki nesle aktarılacak bireylerin seçiminde (seçilim) kullanılır.'),
29:('a','Ajanın ortamdan aldığı girdiye algı denir.'),
30:('a','Problem çözme aşamaları: problemin tespiti, kriterlerin belirlenmesi, çözüm üretme, uygulama… Optimizasyon bir aşama değildir.'),
31:('a','Kümeleme etiketsiz veriyle çalışır: denetimsiz öğrenme.'),
32:('c','Eğitim ve test verisi denetimli öğrenmede kullanılır.'),
33:('b','Açgözlü (greedy) arama sezgisel bilgi kullanır, yani bilgili aramadır.'),
34:('b','Makine öğrenmesi geliştiricisinin temel yetenekleri: programlama, veri modelleme, algoritma tasarımı. Veri toplama bu listede yer almaz.'),
35:('c','Hiyerarşik kümelemenin ağaç gösterimine dendrogram denir.'),
36:('d','Bilgisiz aramada bir durumun hedefe ne kadar yakın olduğu kestirilemez.'),
37:('a','Olaylar ve insanlar hakkında analiz yapabilme yeteneği muhakemedir (akıl yürütme).'),
38:('d','Eleştirel sorular: Makine düşünebilir mi? Neden düşünemez? Düşünen bilgisayarı nasıl test ederiz? “Çözüme nasıl ulaşırız?” bunlardan değil.'),
39:('a','Ajanın algı dizisini eyleme eşleyen matematiksel tanıma ajan fonksiyonu denir; ajan programı onun somut gerçekleştirmesidir.'),
40:('a','Bir nesnenin sayısal ya da sembolik özelliğine öznitelik denir.'),
41:('d','Tahmini uzaklık/maliyet bilgisi kullanan arama bilgili aramadır.'),
42:('c','Zekâ araştırmaları temel olarak insana (insan zekâsına) odaklanır.'),
43:('d','Görüntü öznitelikleri: renk yoğunluğu, piksel sayısı, kenar değeri. Enerji değeri bir görüntü özniteliği değildir.'),
44:('d','Ortamı algılayıp ortamda eylem yapabilen canlı ya da cansız her şeye ajan denir.'),
45:('a','Zekânın yetenekleri: problem çözme, planlama, cevap verme, öğrenme… Duygudurum zekâ yeteneği değildir.'),
46:('b','Ön yargılı karar veren sistem yapay zekânın olumsuz (etik dışı) kullanımıdır.'),
47:('b','Güçlü yapay zekâ: makinenin gerçekten bilinçli olarak düşünmesi. “Akıllıymış gibi davranmak” zayıf yapay zekâdır.'),
48:('b','Sınıflandırma, veri uzayını sınıflara karşılık gelen bölgelere ayırır.'),
49:('d','Güvenilirlik test, gözden geçirme ve izleme ile değerlendirilir; piyasa araştırması bunlardan değildir.'),
50:('c','Genetik algoritma kodlamaları: ikili, permütasyon, değer, ağaç. “Çapraz” bir kodlama değil, çaprazlama bir operatördür.'),
51:('d','Kriterler: tamlık, zaman karmaşıklığı, bellek karmaşıklığı, en iyi çözüm. “Optimizasyon maliyeti” yer almaz.'),
52:('a','Önce aynı seviyedeki tüm düğümleri arayıp sonra alt seviyeye geçen arama sığ (genişlik) öncelikli aramadır.'),
53:('d','İzinli yapılan sistem açığı güvenlik testi (sızma testi) suç değildir.'),
54:('b','K-means bir kümeleme algoritmasıdır.'),
55:('c','Problem tanımlandıktan sonra veri toplanır; ardından öznitelik çıkarma ve model seçimi gelir.'),
56:('a','Lojistik regresyon sınıflandırma algoritmasıdır; DBSCAN (gürültü yoğunluğuna dayalı), hiyerarşik ve K-means kümelemedir.'),
57:('c','Yapay zekânın ilk eleştirel sorusu “Makine düşünebilir mi?” sorusudur (Turing, 1950).'),
58:('d','Derin öğrenmede öznitelikler katmanlar tarafından otomatik öğrenilir.'),
59:('d','İnsan beyni: nöronlar yavaş çalışır ama bağlantı sayısı çok yüksektir, bilgiye içerik üzerinden erişilir.'),
60:('c','Ortamı algılayan donanımlar sensördür; eylem yapanlar aktüatördür.'),
61:('a','Beynin yapısal ve işlevsel olarak değişebilme yeteneğine plastisite denir.'),
62:('a','Yapay zekâ ⊃ makine öğrenmesi ⊃ derin öğrenme.'),
63:('a','Verilerdeki benzerlik ve farklılıkları belirlemek için yapılan eylem gözlemdir.'),
64:('c','Yapay zekâ akıllı makineler geliştirmeyi amaçlayan bilim dalıdır.'),
65:('c','“Artificial Intelligence” terimini John McCarthy ortaya attı (1956, Dartmouth).'),
66:('a','Makine öğrenmesi yapay zekânın bir alt dalıdır.'),
67:('d','Yapay zekânın amacı gerçek dünya problemlerini çözmektir.'),
68:('b','Doğal dil işleme (NLP) ve problem çözme yapay zekâ uygulamasıdır.'),
69:('c','Yapay zekâ süreçleri 3 kategoridedir: algılama, akıl yürütme ve eylem.'),
70:('c','Yapay zekâ hem yeteneklere (dar, genel, süper) hem işlevselliğe göre sınıflandırılır.'),
71:('a','Yapay zekânın bileşenleri: öğrenme, akıl yürütme, problem çözme, algılama, dil anlama.'),
72:('c','Ajanın işlevi algı dizisini (percept sequence) bir eyleme eşlemektir. Bu soruda “percept” yanlışlıkla “emir” diye çevrilmiş, doğru şık “Emir dizisinin bir eyleme eşlenmesi”.'),
73:('d','Ajan türleri: basit refleks, model tabanlı, hedef tabanlı, fayda tabanlı, öğrenen. “Birlik tabanlı” yoktur.'),
74:('a','Yapay zekâda yaygın diller: Python, LISP, Prolog, Java. Perl yaygın değildir.'),
75:('d','VTYS (veri tabanı yönetim sistemi) bir yapay zekâ uygulaması değildir.'),
76:('d','İnsandan girdi alıp çıktıyı kendisi yorumlayabilen makine yapay zekâ sistemidir.'),
77:('c','Beklenen cevap 2: soru bankaları “doğru ve yanlış” sembollerini sayar. Soru yine de tam doğru değil: iki olan, doğruluk değerlerinin sayısıdır; P, Q, R gibi önerme sembollerinin sayısı sabit değildir.'),
78:('b','5 mantıksal sembol (bağlaç): değil (¬), ve (∧), veya (∨), ise (⇒), ancak ve ancak (⇔).'),
79:('d','Yaklaşımlar: güçlü, zayıf, uygulamalı (ve bilişsel). Hepsi.'),
80:('b','Yüz tanıma ticari, işe yarar akıllı sistem üretmeyi hedefleyen uygulamalı yapay zekâ yaklaşımına dayanır.'),
81:('d','Süreyi kısaltma, güvenlik sağlama, işi kolaylaştırma: hepsi avantajdır.'),
82:('b','Ajanın performansını artıran şey öğrenmedir.'),
83:('c','Yapay zekâ aracı (ajan) = mimari + program.'),
84:('b','Çizgi izleyen robot yalnızca tek bir dar görevi akıllıymış gibi yapar: zayıf yapay zekâ yaklaşımı. (Bazı kaynaklar “uygulamalı” diyor, çoğunluk “zayıf”.)'),
85:('d','Web madenciliği, gerçek zamanlı dinamik planlama ve doğal dili güçlü anlama alanlarında henüz tam gelişmemiştir: hepsi.'),
86:('d','Otonom uzay aracı, insan, robot: hepsi ajan örneğidir.'),
87:('d','Oyun oynama, planlama, teşhis: hepsi yapay zekâ uygulamasıdır.'),
88:('d','Üç tanım da yapay zekâ ajanını anlatır: hepsi.'),
89:('b','Nvidia’nın kurucusu ve CEO’su Jensen Huang’dır.'),
90:('c','Anthropic’in dil modeli Claude’dur (ChatGPT OpenAI’nin, Gemini Google’ın, DeepSeek Çinli bir şirketin).'),
91:('d','OpenAI Amerika’da (San Francisco) faaliyet gösterir.'),
92:('d','Üç ifade de doğrudur.'),
93:('d','Üç ifade de doğrudur.'),
94:('a','PEAS: Performance (performans ölçütü), Environment (ortam), Actuators (eyleyiciler), Sensors (algılayıcılar).'),
95:('a','Zayıf yapay zekâ = dar yapay zekâ (ANI).'),
96:('a','Tek bir özel görevi yapan yapay zekâ dar yapay zekâdır.'),
97:('c','Zayıf yapay zekâ: bilgisayarda uygulanan zihinsel modellerle zihinsel yeteneklerin incelenmesi. (Kaynakların çoğu bu şıkkı veriyor.)'),
98:('a','Güçlü yapay zekâ: insan entelektüel yeteneklerinin bilgisayarda somutlaştırılması.'),
99:('d','Üç tanım birlikte yapay zekâyı anlatır: hepsi.'),
100:('a','Siri belirli görevleri yapan dar yapay zekâdır.'),
101:('a','IBM Watson belirli görevler için tasarlanmış dar yapay zekâdır.'),
102:('b','Herhangi bir entelektüel görevi insan verimliliğiyle yapabilen: genel yapay zekâ.'),
103:('b','İnsan gibi kendi başına düşünebilen sistem fikri genel yapay zekâdır.'),
104:('a','Satranç, öneri sistemleri, sürücüsüz araç, konuşma ve görüntü tanıma: dar yapay zekâ örnekleri.'),
105:('b','Herhangi bir entelektüel görevi insan gibi verimli yapabilen: genel yapay zekâ.'),
106:('c','İnsandan daha iyi yapabilen makine: süper yapay zekâ.'),
107:('b','Kendi başına düşünme, planlama, öğrenme, iletişim: genel yapay zekâ.'),
108:('c','Süper yapay zekâ henüz varsayımsal bir kavramdır.'),
}
OPEN = {
109:'Çin Odası, John Searle’ün (1980) Turing Testi’ne itirazıdır. Çince bilmeyen biri bir odada, kural kitabına bakarak kapının altından gelen Çince sorulara Çince cevap verir. Dışarıdakiler odada Çince bilen biri olduğunu sanar ama içerideki kişi hiçbir şey anlamaz, sadece sembolleri kurala göre eşler. Searle’e göre bilgisayar da böyledir: Turing Testi’ni geçse bile sembolleri işler (sözdizimi) ama anlamı kavramaz (anlambilim). Yani testi geçmek düşünmek ya da anlamak demek değildir; bu argüman güçlü yapay zekâya karşı kullanılır.',
110:'Kişisel cevap. Örnek: “En çok bir sohbet asistanını (ör. ChatGPT, Claude) kullanıyorum. Ders çalışırken konuyu sorup açıklama istiyorum, yazdığım kodun hatasını buldurup düzelttiriyorum. Doğal dil işleme ile sorumu anlıyor ve bana insan gibi cevap veriyor.” Uygulamanın adını, ne işe yaradığını ve kullandığı yapay zekâ alanını (NLP, görüntü tanıma, öneri sistemi…) yazmak yeterli.',
111:'Kişisel görüş sorusu; doğru tek cevap yok. Örnek cevap: “1’e katılıyorum: bugünkü yapay zekâ programlarında bilinç ve öz farkındalık yoktur, sadece veriden örüntü öğrenirler. 2–5’e tam katılmıyorum: yapay zekâ mizahı, müziği, sanatı taklit edebilir ve insan gibi tepki verebilir; ama bunları gerçekten hissedip hissetmediği Çin Odası argümanındaki gibi tartışmalıdır. Duygu taklit edilebilir, yaşanması ise bilinç gerektirir.”',
}

parts = re.split(r'\n(?=\d{1,3}\.?\s)', '\n' + t)
qs = []
for p in parts:
    m = re.match(r'(\d{1,3})\.?\s+(.*)', p.strip(), re.S)
    if not m: continue
    n = int(m.group(1)); body = m.group(2)
    if n < 1 or n > 111 or any(q['n'] == n for q in qs): continue
    if n in OPEN:
        lines = [l.strip() for l in body.split('\n') if l.strip() and l.strip() != '.']
        q = ' '.join(l for l in lines if not re.match(r'^\d\.', l))
        items = [l for l in lines if re.match(r'^\d\.', l)]
        qs.append({'n': n, 'q': re.sub(r'\s+', ' ', q).strip(), 'items': items, 'open': OPEN[n]})
        continue
    opts = re.split(r'\n\s*([a-d])\)\s*', '\n' + body)
    q = re.sub(r'\s+', ' ', opts[0]).strip()
    o = {opts[i]: re.sub(r'\s+', ' ', opts[i+1]).strip() for i in range(1, len(opts), 2)}
    assert list(o) == ['a','b','c','d'], (n, o)
    a, exp = K[n]
    qs.append({'n': n, 'q': q, 'opts': [o[k] for k in 'abcd'], 'a': ('abcd'.index(a) if a else -1), 'exp': exp})

# 111'in maddeleri "1. ..." diye başladığı için ayrı parçalara düştü: soru metninin sonundan al
tail = t[t.index('111.'):]
for q in qs:
    if q['n'] == 111:
        q['items'] = [re.sub(r'\s+', ' ', m).strip() for m in re.findall(r'\n\s*\d\.\s+([^\n]+)', tail)]
        assert len(q['items']) == 5, q['items']
qs.sort(key=lambda x: x['n'])
assert [q['n'] for q in qs] == list(range(1, 112)), [q['n'] for q in qs]
assert set(K) == set(range(1, 109))
for q in qs:
    if 'opts' in q: assert len(set(q['opts'])) == 4, q['n']
from collections import Counter
print('soru', len(qs), 'cevap dağılımı', Counter('ABCD'[q['a']] if q.get('a', -1) >= 0 else '-' for q in qs if 'opts' in q))
open(os.path.join(D, '..', 'sorular.js'), 'w', encoding='utf-8').write(
    '/* tools/build.py üretir, elle düzenleme */\nwindow.SORULAR = ' + json.dumps(qs, ensure_ascii=False, indent=0) + ';\n')
print('hata 0')
