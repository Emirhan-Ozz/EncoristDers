"""MMAT113 Matematik I · konu anlatımı. Sıra, dersin haftalık planını izler (hafta 8 ara sınav, hafta 16 final)."""
from cizim import *

T = []
def topic(id, title, src, *blocks): T.append({'id': id, 'title': title, 'src': src, 'blocks': list(blocks)})
P = lambda s: {'t': 'p', 'text': s}
H = lambda s: {'t': 'h', 'text': s}
UL = lambda *a: {'t': 'ul', 'items': list(a)}
OL = lambda *a: {'t': 'ol', 'items': list(a)}
TB = lambda head, *rows: {'t': 'table', 'head': head, 'rows': [list(r) for r in rows]}
TRAP = lambda s: {'t': 'trap', 'text': s}
TIP = lambda s: {'t': 'tip', 'text': s}
F = lambda *a: {'t': 'formul', 'items': list(a)}
OR = lambda s, *a: {'t': 'ornek', 'text': s, 'items': list(a)}
SV = lambda s, c='': {'t': 'svg', 'svg': s, 'cap': c}
ARAC = lambda ad: {'t': 'arac', 'ad': ad}

# ----------------------------------------------------------------------- 1
topic('kume', 'Kümeler ve küme işlemleri', 'Hafta 1–2',
    P(r'**Küme**, iyi tanımlanmış nesneler topluluğudur. Elemanlar virgülle ayrılır, her eleman **bir kez** yazılır, sıra önemsizdir. $a \in A$: $a$, $A$ kümesinin elemanıdır. $s(A)$: eleman sayısıdır.'),
    P(r'Üç gösterim vardır: **liste** $A=\{2, 4, 6\}$, **ortak özellik** $A=\{x : x \text{ çift}, 0<x<8\}$ ve **Venn şeması**. Elemanı olmayan küme **boş kümedir**: $\emptyset$ ya da $\{ \}$.'),
    H('Alt küme'),
    P(r'$A$ kümesinin her elemanı $B$ kümesinde varsa $A \subseteq B$. Boş küme her kümenin, her küme de kendisinin alt kümesidir. Kendisi dışındaki alt kümelere **öz alt küme** denir.'),
    F(r'Alt küme sayısı: $2^n$', r'Öz alt küme sayısı: $2^n-1$', r'$r$ elemanlı alt küme sayısı: $C(n, r)$'),
    OR(r'$A=\{a, b, c, d, e\}$ kümesinin alt kümelerinin kaçında $a$ bulunur?', r'$a$ kesin alınır; kalan 4 eleman için “al ya da alma” seçimi yapılır.', r'$2^4=16$ alt küme.', r'Aynı düşünceyle $a$ bulunmayan alt küme sayısı da $2^4=16$ olur.'),
    H('İşlemler'),
    TB(['İşlem', 'Anlamı', r'$A=\{1, 2, 3, 4\}$, $B=\{3, 4, 5\}$'],
        [r'**Birleşim** $A \cup B$', '“ya da”: en az birinde olanlar', r'$\{1, 2, 3, 4, 5\}$'],
        [r'**Kesişim** $A \cap B$', '“ve”: ikisinde de olanlar', r'$\{3, 4\}$'],
        [r'**Fark** $A \setminus B$', r'$A$’da olup $B$’de olmayanlar', r'$\{1, 2\}$'],
        [r'**Tümleyen** $A^{\prime}$', r'Evrensel kümede olup $A$’da olmayanlar', r'$E=\{1, \ldots, 6\}$ ise $\{5, 6\}$']),
    SV(venn(sa='yalnız A', sb='yalnız B', o='ikisi', dis='hiçbiri', E=True), r'Problemlerde önce **ortadaki** bölgeyi, yani kesişimi doldur.'),
    F(r'$s(A \cup B)=s(A)+s(B)-s(A \cap B)$', r'$s(A \setminus B)=s(A)-s(A \cap B)$', r'De Morgan: $(A \cup B)^{\prime}=A^{\prime} \cap B^{\prime}$', r'De Morgan: $(A \cap B)^{\prime}=A^{\prime} \cup B^{\prime}$'),
    OR('30 kişilik sınıfta 18 kişi futbol, 14 kişi basketbol oynuyor, 6 kişi ikisini de oynuyor. Hiçbirini oynamayan kaç kişidir?', r'En az birini oynayan: $18+14-6=26$.', r'Hiçbiri: $30-26=4$ kişi.'),
    TRAP(r'“Futbol oynayan 18 kişi” ile “**yalnız** futbol oynayan 18 kişi” farklıdır. İlkinin içinde ikisini de oynayanlar vardır.'),
    TRAP(r'$\{\emptyset\}$ boş küme değildir; bir elemanı vardır. $\{2, 2, 3\}$ kümesinin eleman sayısı ise 2’dir.'))

# ----------------------------------------------------------------------- 2
topic('sayi', 'Sayılar, üslü ve köklü sayılar', 'Hafta 3',
    TB(['Küme', 'İçerik'],
        [r'**Doğal sayılar** $\N$', '0, 1, 2, 3, …'],
        [r'**Tam sayılar** $\Z$', '…, −2, −1, 0, 1, 2, …'],
        [r'**Rasyonel** $\Q$', r'$\frac{a}{b}$ biçiminde yazılanlar; devirli ondalıklar da buradadır'],
        ['**İrrasyonel**', r'$\sqrt{2}$, $\pi$ gibi kesir olarak yazılamayanlar'],
        [r'**Gerçek** $\R$', 'Rasyonel ve irrasyonellerin tümü']),
    P(r'**İşlem sırası**: parantez → üs ve kök → çarpma, bölme → toplama, çıkarma. Aynı öncelikteyse soldan sağa.'),
    UL('Asal sayı: 1’den büyük, yalnız 1’e ve kendisine bölünen sayı. En küçük asal **2**’dir ve tek çift asaldır.',
       'Bölünebilme: 2 → son rakam çift; 3 → rakamlar toplamı 3’ün katı; 4 → son iki basamak 4’ün katı; 5 → son rakam 0 ya da 5; 9 → rakamlar toplamı 9’un katı.',
       '**EBOB**: ortak asal çarpanların küçük üslüleri. **EKOK**: bütün asal çarpanların büyük üslüleri.',
       r'İki sayı için $\text{EBOB} \cdot \text{EKOK}=a \cdot b$.'),
    OR(r'$\frac{3}{4}-\frac{1}{2} \cdot \frac{2}{3}$ kaçtır?', r'Önce çarpma: $\frac{1}{2} \cdot \frac{2}{3}=\frac{1}{3}$.', r'$\frac{3}{4}-\frac{1}{3}=\frac{9-4}{12}=\frac{5}{12}$.'),
    H('Üslü sayılar'),
    F(r'$a^m \cdot a^n=a^{m+n}$', r'$\frac{a^m}{a^n}=a^{m-n}$', r'$(a^m)^n=a^{m \cdot n}$', r'$(a \cdot b)^n=a^n \cdot b^n$', r'$a^0=1$ ($a \ne 0$)', r'$a^{-n}=\frac{1}{a^n}$'),
    TRAP(r'$-3^2=-9$ ama $(-3)^2=9$. Parantez yoksa üs eksiyi almaz. Ayrıca $2^3+2^3=2 \cdot 2^3=2^4$ olur, $2^6$ olmaz.'),
    OR(r'$\frac{2^5 \cdot 4^3}{8^2}$ kaçtır?', r'Hepsini 2 tabanında yaz: $4^3=2^6$, $8^2=2^6$.', r'$\frac{2^5 \cdot 2^6}{2^6}=2^5=32$.'),
    P(r'Üslü denklem: tabanlar eşitse üsler de eşittir. $3^{x-1}=81=3^4$ ise $x-1=4$, $x=5$.'),
    H('Köklü sayılar'),
    F(r'$\sqrt{a \cdot b}=\sqrt{a} \cdot \sqrt{b}$', r'$\sqrt{\frac{a}{b}}=\frac{\sqrt{a}}{\sqrt{b}}$', r'$\sqrt[n]{a^m}=a^{\frac{m}{n}}$', r'$\sqrt{a^2}=|a|$'),
    OR(r'$\sqrt{50}+\sqrt{18}-\sqrt{8}$ kaçtır?', r'Kare çarpanı dışarı al: $5\sqrt{2}+3\sqrt{2}-2\sqrt{2}$.', r'Aynı köklüler toplanır: $6\sqrt{2}$.'),
    OR(r'$\frac{6}{\sqrt{3}}$ ifadesinin paydasını rasyonel yap.', r'Pay ve paydayı $\sqrt{3}$ ile çarp: $\frac{6\sqrt{3}}{3}=2\sqrt{3}$.', r'Paydada $\sqrt{5}-1$ varsa **eşleniği** $\sqrt{5}+1$ ile çarpılır: $(\sqrt{5}-1)(\sqrt{5}+1)=4$.'),
    TRAP(r'$\sqrt{9+16}=\sqrt{25}=5$ olur; $3+4=7$ olmaz. Kök, toplamaya **dağılmaz**.'))

# ----------------------------------------------------------------------- 3
topic('denklem', 'Denklemler ve çarpanlara ayırma', 'Hafta 4–5',
    P(r'**Birinci derece denklem**: bilinmeyenleri bir yana, sayıları öbür yana topla. Karşıya geçen terimin **işareti değişir**, çarpan **bölen** olarak geçer.'),
    OR(r'$3(x-2)=x+8$ denklemini çöz.', r'Parantezi aç: $3x-6=x+8$.', r'$2x=14$, $x=7$.'),
    OR(r'$\frac{x}{2}+\frac{x}{3}=10$ denklemini çöz.', r'Paydaları 6’da eşitle: $\frac{3x+2x}{6}=10$.', r'$5x=60$, $x=12$.'),
    P(r'$ax=b$ denkleminde $a \ne 0$ ise tek çözüm vardır. $0 \cdot x=0$ ise **sonsuz çözüm**, $0 \cdot x=5$ gibi ise **çözüm yoktur**.'),
    P('**İki bilinmeyenli sistem**: ya bir bilinmeyen yok edilir ya da yerine yazılır.'),
    OR(r'$2x+y=11$ ve $x-y=1$ ise $x \cdot y$ kaçtır?', r'Taraf tarafa topla: $3x=12$, $x=4$.', r'$y=3$, çarpım $12$.'),
    H('Çarpanlara ayırma'),
    F(r'Ortak çarpan: $ab+ac=a(b+c)$', r'İki kare farkı: $a^2-b^2=(a-b)(a+b)$', r'Tam kare: $(a+b)^2=a^2+2ab+b^2$', r'Tam kare: $(a-b)^2=a^2-2ab+b^2$', r'$a^3+b^3=(a+b)(a^2-ab+b^2)$', r'$a^3-b^3=(a-b)(a^2+ab+b^2)$'),
    P(r'$x^2+bx+c$: **çarpımı $c$, toplamı $b$** olan iki sayı bul. $x^2-5x+6=(x-2)(x-3)$, çünkü $(-2)(-3)=6$ ve $-2-3=-5$.'),
    OR(r'$2x^2+7x+3$ ifadesini çarpanlarına ayır.', r'Çapraz çarpım dene: $2x$ ile $x$, $1$ ile $3$.', r'$(2x+1)(x+3)=2x^2+6x+x+3$. Doğru.'),
    OR(r'$\frac{x^2-9}{x^2-3x}$ ifadesini sadeleştir.', r'$\frac{(x-3)(x+3)}{x(x-3)}$', r'$x \ne 3$ için $\frac{x+3}{x}$.'),
    TRAP(r'$\frac{x+3}{x}$ ifadesinde $x$’ler **sadeleşmez**. Sadeleştirme yalnız çarpanlar arasında yapılır.'),
    H('İkinci derece denklem'),
    F(r'$ax^2+bx+c=0$, $\Delta=b^2-4ac$', r'$x=\frac{-b \pm \sqrt{\Delta}}{2a}$', r'Kökler toplamı: $x_1+x_2=-\frac{b}{a}$', r'Kökler çarpımı: $x_1 \cdot x_2=\frac{c}{a}$'),
    TB([r'$\Delta$', 'Gerçek kök'], [r'$\Delta>0$', 'Farklı iki kök'], [r'$\Delta=0$', 'Çakışık (eşit) kök'], [r'$\Delta<0$', 'Gerçek kök yok']),
    OR(r'$x^2-2x-8=0$ denkleminin kökleri nedir?', r'Çarpımı $-8$, toplamı $-2$: $-4$ ve $2$.', r'$(x-4)(x+2)=0$, kökler $4$ ve $-2$.'),
    TRAP(r'$x^2=5x$ denkleminde iki yanı $x$’e bölme; $x=0$ kökünü kaybedersin. Doğrusu: $x(x-5)=0$, kökler $0$ ve $5$.'),
    P(r'**Kökü istenen problem**: “Hangi sayının 3 katının 5 eksiği 16’dır?” → $3x-5=16$, $x=7$. Cümleyi soldan sağa denkleme çevir.'))

# ----------------------------------------------------------------------- 4
topic('esitsizlik', 'Eşitsizlikler ve mutlak değer', 'Hafta 6',
    P('Eşitsizliğin iki yanına aynı sayı eklenir ya da çıkarılırsa yön değişmez. Pozitif sayıyla çarpılıp bölünürse de değişmez.'),
    TRAP(r'**Negatif** sayıyla çarpar ya da bölersen yön **ters döner**: $-2x<6$ ise $x>-3$.'),
    OR(r'$5-2x \ge 11$ eşitsizliğini çöz.', r'$-2x \ge 6$', r'$-2$ ile böl, yönü çevir: $x \le -3$.'),
    H('Aralıklar'),
    TB(['Yazılış', 'Anlamı', 'Uçlar'], [r'$[a, b]$', r'$a \le x \le b$', 'İkisi de dahil'], [r'$(a, b)$', r'$a<x<b$', 'İkisi de hariç'], [r'$[a, b)$', r'$a \le x<b$', 'Yalnız sol uç dahil'], [r'$(a, \infty)$', r'$x>a$', 'Sonsuz hep açık yazılır']),
    SV(aralik(-2, 3, True, False), r'$[-2, 3)$ aralığı: dolu nokta dahil, boş nokta hariç.'),
    OR(r'$-1<2x+3 \le 9$ eşitsizliğini sağlayan kaç tam sayı vardır?', r'Her yerden 3 çıkar: $-4<2x \le 6$.', r'2’ye böl: $-2<x \le 3$.', r'Tam sayılar: $-1, 0, 1, 2, 3$ → 5 tane.'),
    P(r'**En büyük / en küçük değer**: $2<x<5$ ve $1<y<4$ ise taraf tarafa toplanır: $3<x+y<9$. Fark için önce $-4<-y<-1$ yazılır: $-2<x-y<4$.'),
    H('İkinci derece eşitsizlik'),
    P(r'Kökleri bul, işaret tablosu yap. $a>0$ ise parabol kolları yukarı olduğundan ifade **köklerin arasında negatif**, dışında pozitiftir.'),
    OR(r'$x^2-x-6<0$ eşitsizliğini çöz.', r'$(x-3)(x+2)<0$, kökler $3$ ve $-2$.', r'Negatif istendi → köklerin arası: $-2<x<3$.'),
    H('Mutlak değer'),
    P(r'$|x|$, sayının sıfıra **uzaklığıdır** ve negatif olamaz. $|x-a|$ ise $x$ ile $a$ arasındaki uzaklıktır.'),
    F(r'$|x|=a$ ise $x=a$ veya $x=-a$', r'$|x|<a$ ise $-a<x<a$', r'$|x|>a$ ise $x<-a$ veya $x>a$', r'$|a \cdot b|=|a| \cdot |b|$'),
    P(r'İçi negatifse işaret değiştirerek çıkar: $x<3$ ise $|x-3|=3-x$.'),
    OR(r'$|2x-1|=7$ denkleminin kökleri toplamı kaçtır?', r'$2x-1=7$ ise $x=4$.', r'$2x-1=-7$ ise $x=-3$.', r'Toplam: $1$.'),
    TRAP(r'$|x+2|=-3$ denkleminin **çözümü yoktur**: uzaklık negatif olamaz.'))

# ----------------------------------------------------------------------- 5
topic('oran', 'Oran, orantı, yüzde ve faiz', 'Hafta 7',
    P(r'**Oran** iki çokluğun bölümüdür, **orantı** iki oranın eşitliğidir. $\frac{a}{b}=\frac{c}{d}$ ise $a \cdot d=b \cdot c$ (içler–dışlar çarpımı).'),
    TB(['Tür', 'Kural', 'Örnek'],
        ['**Doğru orantı**', r'Biri artınca öbürü aynı oranda artar: $\frac{y}{x}=k$', 'Ürün sayısı ve ödenen para'],
        ['**Ters orantı**', r'Biri artınca öbürü aynı oranda azalır: $x \cdot y=k$', 'İşçi sayısı ve işin bitme süresi']),
    OR('4 işçi bir işi 15 günde bitiriyor. Aynı işi 6 işçi kaç günde bitirir?', 'İşçi artarsa süre azalır: ters orantı.', r'$4 \cdot 15=6 \cdot x$, $x=10$ gün.'),
    OR(r'120 TL, $3$ ve $5$ ile doğru orantılı iki kişiye paylaştırılıyor. Büyük pay kaç TL’dir?', r'$3k+5k=120$, $k=15$.', r'Büyük pay $5k=75$ TL.'),
    TIP(r'$\frac{a}{b}=\frac{2}{3}$ verilirse $a=2k$, $b=3k$ yaz. Bu, oran sorularının çoğunu tek adımda çözer.'),
    H('Yüzde'),
    F(r'$A$ sayısının %$p$’si: $\frac{A \cdot p}{100}$', r'%$p$ artmış hâli: $A \cdot (1+\frac{p}{100})$', r'%$p$ azalmış hâli: $A \cdot (1-\frac{p}{100})$'),
    OR('Bir ürüne önce %20 zam, sonra %20 indirim yapılıyor. Son fiyat ilk fiyata göre nasıldır?', r'İlk fiyat 100 olsun: zamla $120$.', r'İndirim 120 üzerinden: $120 \cdot 0,8=96$.', 'Fiyat **%4 azalmıştır**; başa dönmez.'),
    TRAP('Art arda yüzdeler **toplanmaz**. %10 artış ve %20 artış birlikte %30 değil, %32 artıştır.'),
    P(r'**Kâr–zarar**: kâr yüzdesi aksi söylenmedikçe **alış (maliyet)** üzerinden hesaplanır. Alışı 80, satışı 100 olan üründe kâr $\frac{20}{80}=$ %25’tir.'),
    H('Basit ve bileşik faiz'),
    F(r'Yıllık basit faiz: $F=\frac{A \cdot n \cdot t}{100}$', r'Aylık süre: $F=\frac{A \cdot n \cdot t}{1200}$', r'Günlük süre: $F=\frac{A \cdot n \cdot t}{36000}$', r'Bileşik: $A \cdot (1+\frac{n}{100})^t$'),
    P(r'$A$ anapara, $n$ yıllık faiz yüzdesi, $t$ süredir (yıl, ay ya da gün).'),
    OR('6.000 TL, yıllık %40 basit faizle 3 ayda kaç TL faiz getirir?', r'$F=\frac{6000 \cdot 40 \cdot 3}{1200}=600$ TL.'),
    OR('10.000 TL, yıllık %10 bileşik faizle 2 yıl sonra kaç TL olur?', r'1. yıl sonu: $11.000$. 2. yıl sonu: $11.000 \cdot 1,1=12.100$ TL.', 'Basit faizde 12.000 TL olurdu; 100 TL, faizin faizidir.'))

# ----------------------------------------------------------------------- 6
topic('fonksiyon', 'Fonksiyonlar ve grafikleri', 'Hafta 9–10',
    P(r'$f: A \to B$ fonksiyonunda **tanım kümesi** $A$’nın her elemanı, **değer kümesi** $B$’de **yalnız bir** elemana gider. Gidilen elemanların kümesi **görüntü kümesidir**.'),
    TIP('Grafik fonksiyon mu? **Düşey doğru testi**: her düşey doğru grafiği en çok bir noktada kesmelidir. Çember bu yüzden fonksiyon grafiği değildir.'),
    OR(r'$f(x)=3x-2$ ise $f(4)$ ve $f(x+1)$ nedir?', r'$f(4)=3 \cdot 4-2=10$.', r'$x$ yerine $x+1$ yaz: $3(x+1)-2=3x+1$.'),
    P(r'**Tanım kümesi**: payda sıfır olamaz, çift dereceli kökün içi negatif olamaz. $\frac{1}{x-3}$ için $x \ne 3$; $\sqrt{x-2}$ için $x \ge 2$.'),
    H('Fonksiyon türleri'),
    TB(['Tür', 'Özelliği'],
        ['**Sabit**', r'$f(x)=c$; her $x$ aynı değere gider'],
        ['**Birim**', r'$f(x)=x$; her eleman kendisine gider'],
        ['**Bire bir**', 'Farklı elemanların görüntüsü farklıdır'],
        ['**Örten**', 'Değer kümesinde boşta eleman kalmaz'],
        ['**Çift / tek**', r'$f(-x)=f(x)$ ise çift (y eksenine göre simetrik), $f(-x)=-f(x)$ ise tek (orijine göre simetrik)']),
    H('Bileşke ve ters fonksiyon'),
    F(r'$(f \circ g)(x)=f(g(x))$', r'$f(a)=b$ ise $f^{-1}(b)=a$', r'$f(x)=ax+b$ ise $f^{-1}(x)=\frac{x-b}{a}$'),
    OR(r'$f(x)=2x+1$, $g(x)=x^2$ ise $(f \circ g)(3)$ kaçtır?', r'Önce içteki: $g(3)=9$.', r'Sonra dıştaki: $f(9)=19$.', r'Ters sıra farklıdır: $(g \circ f)(3)=g(7)=49$.'),
    TRAP(r'$f^{-1}(x)$ ile $\frac{1}{f(x)}$ aynı şey **değildir**. Bileşkede de önce **sağdaki** (içteki) fonksiyon çalışır.'),
    H('Doğrusal fonksiyon'),
    P(r'$y=mx+n$: $m$ **eğim**, $n$ ise y eksenini kestiği noktadır. x eksenini kestiği nokta için $y=0$ yazılır.'),
    F(r'İki noktadan eğim: $m=\frac{y_2-y_1}{x_2-x_1}$', r'Paralel: $m_1=m_2$', r'Dik: $m_1 \cdot m_2=-1$'),
    SV(eksen(-2, 4, -2, 4, [(lambda x: 2 - x, A)], [(0, 2, '(0, 2)', 30, -4), (2, 0, '(2, 0)', 24, -10)], w=280), r'$y=-x+2$: eğim $-1$, y eksenini 2’de keser.'),
    H('Parabol'),
    P(r'$f(x)=ax^2+bx+c$ fonksiyonunun grafiğidir. $a>0$ ise kollar yukarı (en küçük değer var), $a<0$ ise aşağı (en büyük değer var). y eksenini $c$ noktasında, x eksenini köklerde keser.'),
    F(r'Tepe noktası: $r=-\frac{b}{2a}$, $k=f(r)$', r'Simetri ekseni: $x=r$', r'Tepe biçimi: $f(x)=a(x-r)^2+k$'),
    ARAC('parabol'),
    OR(r'$f(x)=x^2-4x+1$ fonksiyonunun en küçük değeri kaçtır?', r'$r=-\frac{-4}{2}=2$.', r'$f(2)=4-8+1=-3$.'))

# ----------------------------------------------------------------------- 7
topic('trig', 'Trigonometri', 'Hafta 11',
    F(r'$180 \deg=\pi$ radyan', r'Derece → radyan: $\frac{\pi}{180}$ ile çarp', r'Radyan → derece: $\pi$ yerine $180 \deg$ yaz'),
    P(r'**Esas ölçü**: açı $360 \deg$’den büyükse 360’a bölünür, **kalan** alınır. $750 \deg=2 \cdot 360 \deg+30 \deg$, esas ölçü $30 \deg$. Negatif açıya 360 eklenir: $-60 \deg$ → $300 \deg$.'),
    SV(ucgen('karşı', 'komşu', 'hipotenüs'), r'Açının **karşısındaki** ve **yanındaki** kenarı önce işaretle.'),
    F(r'$\sin x=\frac{\text{karşı}}{\text{hipotenüs}}$', r'$\cos x=\frac{\text{komşu}}{\text{hipotenüs}}$', r'$\tan x=\frac{\text{karşı}}{\text{komşu}}=\frac{\sin x}{\cos x}$', r'$\cot x=\frac{\text{komşu}}{\text{karşı}}=\frac{\cos x}{\sin x}$'),
    TB(['Açı', r'$0 \deg$', r'$30 \deg$', r'$45 \deg$', r'$60 \deg$', r'$90 \deg$'],
        [r'$\sin$', r'$0$', r'$\frac{1}{2}$', r'$\frac{\sqrt{2}}{2}$', r'$\frac{\sqrt{3}}{2}$', r'$1$'],
        [r'$\cos$', r'$1$', r'$\frac{\sqrt{3}}{2}$', r'$\frac{\sqrt{2}}{2}$', r'$\frac{1}{2}$', r'$0$'],
        [r'$\tan$', r'$0$', r'$\frac{\sqrt{3}}{3}$', r'$1$', r'$\sqrt{3}$', 'tanımsız']),
    TIP(r'Sinüs satırını soldan sağa ezberle; kosinüs aynı satırın **ters sırasıdır**. Çünkü $\sin x=\cos(90 \deg-x)$.'),
    OR(r'Dik üçgende $\sin x=\frac{3}{5}$ ise $\tan x$ kaçtır?', r'Karşı 3, hipotenüs 5; Pisagor: komşu $\sqrt{25-9}=4$.', r'$\tan x=\frac{3}{4}$.'),
    H('Birim çember ve işaretler'),
    P(r'Yarıçapı 1 olan çemberde noktanın koordinatları $(\cos x, \sin x)$ olur. Bu yüzden ikisi de $-1$ ile $1$ arasındadır.'),
    ARAC('cember'),
    TB(['Bölge', 'Açı', 'Pozitif olanlar'], ['I', r'$0 \deg$–$90 \deg$', 'Hepsi'], ['II', r'$90 \deg$–$180 \deg$', 'sin'], ['III', r'$180 \deg$–$270 \deg$', 'tan, cot'], ['IV', r'$270 \deg$–$360 \deg$', 'cos']),
    F(r'$\sin^2 x+\cos^2 x=1$', r'$\tan x \cdot \cot x=1$', r'$\sin(180 \deg-x)=\sin x$', r'$\cos(180 \deg-x)=-\cos x$', r'$\sin(-x)=-\sin x$', r'$\cos(-x)=\cos x$'),
    OR(r'$\sin 150 \deg+\cos 120 \deg$ kaçtır?', r'$\sin 150 \deg=\sin 30 \deg=\frac{1}{2}$.', r'$\cos 120 \deg=-\cos 60 \deg=-\frac{1}{2}$.', r'Toplam $0$.'),
    OR(r'$\frac{1-\cos^2 x}{\sin x}$ ifadesini sadeleştir.', r'$1-\cos^2 x=\sin^2 x$.', r'$\frac{\sin^2 x}{\sin x}=\sin x$.'),
    TRAP(r'$\sin(a+b)$, $\sin a+\sin b$ **değildir**: $\sin 90 \deg=1$ ama $\sin 60 \deg+\sin 30 \deg \approx 1,37$.'))

# ----------------------------------------------------------------------- 8
topic('olasilik', 'Permütasyon, kombinasyon, olasılık', 'Hafta 12–13',
    P('**Toplama kuralı** (“ya da”): seçeneklerden biri yapılacaksa sayılar toplanır. **Çarpma kuralı** (“ve”): işlemler art arda yapılacaksa sayılar çarpılır.'),
    F(r'$n!=n \cdot (n-1) \cdot \ldots \cdot 1$, $0!=1$', r'Permütasyon: $P(n, r)=\frac{n!}{(n-r)!}$', r'Kombinasyon: $C(n, r)=\frac{n!}{r! \cdot (n-r)!}$', r'$C(n, r)=C(n, n-r)$'),
    TB(['', 'Permütasyon', 'Kombinasyon'], ['Sıra önemli mi?', '**Evet**', '**Hayır**'], ['Anahtar kelime', 'sıralama, dizme, başkan ve yardımcı, şifre', 'seçme, grup, ekip, tokalaşma'], ['5 kişiden 2’si', r'$P(5, 2)=20$', r'$C(5, 2)=10$']),
    OR('1, 2, 3, 4, 5 rakamlarıyla rakamları farklı üç basamaklı kaç çift sayı yazılır?', 'Kısıtlı yerden başla: birler basamağı 2 ya da 4 → 2 seçenek.', 'Kalan basamaklar 4 ve 3 seçenek.', r'$2 \cdot 4 \cdot 3=24$.'),
    OR('KELEBEK kelimesinin harfleriyle kaç farklı dizilim yapılır?', '7 harf; E 3 kez, K 2 kez tekrar ediyor.', r'$\frac{7!}{3! \cdot 2!}=\frac{5040}{12}=420$.'),
    OR('4 kız ve 3 erkekten 2 kız, 1 erkek kaç farklı şekilde seçilir?', r'$C(4, 2) \cdot C(3, 1)=6 \cdot 3=18$.'),
    UL(r'$n$ kişi **yuvarlak masaya** $(n-1)!$ farklı şekilde oturur.', 'Yan yana olması istenenler **tek kişi** sayılır; kendi içlerinde ayrıca sıralanır.'),
    H('Olasılık'),
    F(r'$P(A)=\frac{\text{istenen}}{\text{tüm durumlar}}$', r'$0 \le P(A) \le 1$', r'$P(A^{\prime})=1-P(A)$', r'$P(A \cup B)=P(A)+P(B)-P(A \cap B)$', r'Bağımsız: $P(A \cap B)=P(A) \cdot P(B)$', r'Koşullu: $P(A|B)=\frac{P(A \cap B)}{P(B)}$'),
    TB(['Deney', 'Tüm durum'], ['1 para', r'$2$'], [r'$n$ para', r'$2^n$'], ['1 zar', r'$6$'], ['2 zar', r'$36$']),
    TIP(r'“**En az bir**” gördüğünde tersini hesapla: $1-P(\text{hiç})$. 3 parada en az bir yazı: $1-\frac{1}{8}=\frac{7}{8}$.'),
    OR('Torbada 3 kırmızı, 5 mavi top var. Geri koymadan çekilen 2 topun ikisinin de kırmızı olma olasılığı kaçtır?', r'İlk çekiliş $\frac{3}{8}$; geriye 7 topun 2’si kırmızı: $\frac{2}{7}$.', r'$\frac{3}{8} \cdot \frac{2}{7}=\frac{3}{28}$.'),
    TRAP('Top **geri konmuyorsa** ikinci çekilişte hem istenen hem toplam sayı azalır.'))

# ----------------------------------------------------------------------- 9
topic('frekans', 'Frekans dağılımı ve grafikler', 'Hafta 14',
    P('**Veri**, gözlemle toplanan bilgidir. **Frekans**, bir değerin kaç kez tekrarlandığıdır. **Frekans tablosu** verileri değer ve tekrar sayısı olarak düzenler.'),
    TB(['Puan', 'Frekans', 'Göreli frekans', 'Birikimli frekans'], ['1', '4', r'$\frac{4}{20}=$ %20', '4'], ['2', '6', r'$\frac{6}{20}=$ %30', '10'], ['3', '10', r'$\frac{10}{20}=$ %50', '20']),
    UL('**Göreli frekans** = frekans ÷ toplam. Göreli frekansların toplamı **1**’dir (%100).', '**Birikimli (kümülatif) frekans** = o satıra kadarki frekansların toplamı. Son satır veri sayısını verir.'),
    H('Gruplandırılmış veri'),
    F(r'Açıklık: $R=\text{en büyük}-\text{en küçük}$', r'Grup genişliği: $\frac{R}{\text{grup sayısı}}$’ndan büyük en küçük tam sayı'),
    OR('En küçüğü 12, en büyüğü 47 olan veri 6 gruba ayrılacak. Grup genişliği kaç olmalıdır?', r'$R=47-12=35$.', r'$\frac{35}{6} \approx 5,83$, grup genişliği $6$.', 'Gruplar: 12–17, 18–23, 24–29, …'),
    P(r'**Sınıf orta noktası**, sınıfın alt ve üst sınırının ortalamasıdır: 12–17 için $\frac{12+17}{2}=14,5$.'),
    H('Grafik türleri'),
    TB(['Grafik', 'Ne zaman?'], ['**Sütun**', 'Farklı grupları **karşılaştırmak** için; sütunlar ayrıktır'], ['**Çizgi**', 'Zamana bağlı **değişimi** göstermek için'], ['**Daire**', 'Bütünün **parçalarını** göstermek için; toplam 360°'], ['**Histogram**', 'Gruplandırılmış veri için; sütunlar **bitişiktir**']),
    SV(sutun(['Pzt', 'Sal', 'Çar', 'Per', 'Cum'], [4, 7, 5, 9, 6], 'Kitap'), 'Sütun grafiği: en çok kitap perşembe günü (9), toplam 31 kitap.'),
    F(r'Daire dilimi açısı: $\frac{\text{parça}}{\text{toplam}} \cdot 360 \deg$', r'Yüzdeden açı: $\text{yüzde} \cdot 3,6 \deg$'),
    OR('60 kişilik grupta 15 kişi otobüs kullanıyor. Daire grafiğinde bu dilimin açısı kaç derecedir?', r'$\frac{15}{60} \cdot 360 \deg=90 \deg$.'),
    TRAP('Grafikte dikey eksen sıfırdan başlamıyorsa farklar olduğundan büyük görünür. Önce **eksen değerlerini** oku.'))

# ----------------------------------------------------------------------- 10
topic('merkez', 'Merkezî eğilim ölçüleri', 'Hafta 15',
    TB(['Ölçü', 'Nasıl bulunur?', '2, 4, 4, 5, 10'],
        ['**Aritmetik ortalama**', 'Toplam ÷ veri sayısı', r'$\frac{25}{5}=5$'],
        ['**Ortanca (medyan)**', 'Küçükten büyüğe dizilir, ortadaki alınır', '4'],
        ['**Tepe değer (mod)**', 'En çok tekrar eden değer', '4'],
        ['**Açıklık**', 'En büyük − en küçük', '8']),
    UL('Veri sayısı **çift** ise medyan ortadaki iki sayının ortalamasıdır.', 'Mod birden fazla olabilir; bütün değerler eşit sayıda tekrarlıyorsa mod **yoktur**.', 'Ortalamadan sapmaların toplamı her zaman **0**’dır.'),
    TRAP('Medyan bulurken veriyi **sıralamayı** unutma. 7, 1, 5 dizisinin medyanı 1 değil 5’tir.'),
    F(r'$\bar{x}=\frac{x_1+x_2+\ldots+x_n}{n}$', r'Ağırlıklı ortalama: $\frac{\text{değer} \cdot \text{ağırlık toplamı}}{\text{ağırlıklar toplamı}}$', r'Toplam $=$ ortalama $\cdot$ veri sayısı'),
    OR('5 sayının ortalaması 12. Bir sayı daha eklenince ortalama 14 oluyor. Eklenen sayı kaçtır?', r'İlk toplam $5 \cdot 12=60$, yeni toplam $6 \cdot 14=84$.', r'Eklenen: $84-60=24$.'),
    OR('Frekans tablosunda 60 puanı 3 kişi, 80 puanı 5 kişi, 100 puanı 2 kişi almış. Ortalama kaçtır?', r'$60 \cdot 3+80 \cdot 5+100 \cdot 2$ $=780$.', r'$\frac{780}{10}=78$. (Puanların kendisinin ortalaması olan 80 yanlıştır.)'),
    OR('Vizenin %40, finalin %60 etkilediği derste vizesi 50 olan öğrenci finalden kaç alırsa ortalaması 62 olur?', r'$50 \cdot 0,4+x \cdot 0,6=62$', r'$0,6x=42$, $x=70$.'),
    H('Hangisi ne zaman?'),
    UL('**Ortalama** bütün değerlerden etkilenir; aşırı büyük ya da küçük (uç) bir değer onu kaydırır.', '**Medyan** uç değerden etkilenmez: maaş, ev fiyatı gibi verilerde daha iyi temsil eder.', '**Mod** sayısal olmayan veride de kullanılır: en çok satılan ayakkabı numarası, en sevilen renk.'),
    P(r'Bütün verilere $a$ eklenirse ortalama, medyan ve mod da $a$ artar, **açıklık değişmez**. Hepsi $k$ ile çarpılırsa ortalama, medyan ve mod $k$ katına çıkar.'),
    SV(sutun(['50', '60', '70', '80', '90'], [2, 5, 8, 4, 1], 'Kişi', 'Puan'), r'Mod 70 (en uzun sütun). 20 kişide medyan 10. ve 11. kişinin ortalamasıdır: 70. Ortalama $\frac{1370}{20}=68,5$.'))

TRAPS = [
    {'t': r'$2^n$ **alt küme** sayısıdır; öz alt küme istenirse 1 çıkar.', 'topic': 'kume'},
    {'t': '“A kümesinde olan” ile “**yalnız** A’da olan” aynı değildir; kesişimi unutma.', 'topic': 'kume'},
    {'t': r'$-3^2=-9$, $(-3)^2=9$.', 'topic': 'sayi'},
    {'t': r'$\sqrt{a+b}$ ifadesi $\sqrt{a}+\sqrt{b}$ **değildir**.', 'topic': 'sayi'},
    {'t': r'$x^2=5x$ denkleminde $x$’e bölme: $x=0$ kökü kaybolur.', 'topic': 'denklem'},
    {'t': r'Kökler toplamı $-\frac{b}{a}$, çarpımı $\frac{c}{a}$. İşareti karıştırma.', 'topic': 'denklem'},
    {'t': 'Eşitsizliği **negatif** sayıya bölünce yön ters döner.', 'topic': 'esitsizlik'},
    {'t': r'$|x|<a$ **aradır**, $|x|>a$ **dışarıdır**; mutlak değer negatif sayıya eşit olamaz.', 'topic': 'esitsizlik'},
    {'t': 'Art arda zam ve indirim toplanmaz; her yüzde **yeni fiyat** üzerinden alınır.', 'topic': 'oran'},
    {'t': 'Basit faizde süre ay ise 1200’e, gün ise 36000’e böl.', 'topic': 'oran'},
    {'t': r'$(f \circ g)(x)$: önce **$g$**, sonra $f$.', 'topic': 'fonksiyon'},
    {'t': r'Tepe noktasında $r=-\frac{b}{2a}$; en küçük değer $r$ değil **$f(r)$**.', 'topic': 'fonksiyon'},
    {'t': r'II. bölgede yalnız sinüs, IV. bölgede yalnız kosinüs pozitiftir.', 'topic': 'trig'},
    {'t': 'Sıra önemliyse permütasyon, değilse **kombinasyon**.', 'topic': 'olasilik'},
    {'t': '“En az bir” sorusunda **1 − hiç** daha kısadır.', 'topic': 'olasilik'},
    {'t': 'Medyan için önce **sırala**; veri sayısı çiftse ortadaki ikisinin ortalamasını al.', 'topic': 'merkez'},
    {'t': 'Frekans tablosunda ortalama alırken değerleri **frekanslarıyla** çarp.', 'topic': 'merkez'},
]
TOPIC_RULES = {
    'kume': r'$s(A \cup B)=s(A)+s(B)-s(A \cap B)$; alt küme sayısı $2^n$.',
    'sayi': r'Aynı tabanda çarpmada üsler toplanır, bölmede çıkarılır. Kök toplamaya dağılmaz.',
    'denklem': r'Çarpımı $c$, toplamı $b$ olan iki sayıyı bul. Kökler toplamı $-\frac{b}{a}$, çarpımı $\frac{c}{a}$.',
    'esitsizlik': r'Negatif sayıya bölünce yön döner. $|x|<a$ ise $-a<x<a$.',
    'oran': r'Doğru orantıda bölüm, ters orantıda çarpım sabittir. Art arda yüzdeler çarpılarak uygulanır.',
    'fonksiyon': r'Bileşkede önce içteki fonksiyon. Parabolde tepe $r=-\frac{b}{2a}$, uç değer $f(r)$.',
    'trig': r'$\sin^2 x+\cos^2 x=1$; açıyı önce dar açıya indir, sonra bölgenin işaretini koy.',
    'olasilik': 'Sıra önemliyse permütasyon, değilse kombinasyon. “En az bir” için 1 − hiç.',
    'frekans': r'Göreli frekans = frekans ÷ toplam; daire açısı = pay ÷ toplam × 360°.',
    'merkez': 'Ortalama = toplam ÷ sayı; medyan için önce sırala; mod en çok tekrar edendir.',
}
