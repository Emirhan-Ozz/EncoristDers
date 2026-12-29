"""MBP191 konu özetleri: HTML 1-4, CSS 1-3 sunumları ve Flex notu, dersin sırasıyla. K(...) blokları sayfada canlı gösterilir."""
P = lambda x: {'t': 'p', 'text': x}
H = lambda x: {'t': 'h', 'text': x}
UL = lambda *x: {'t': 'ul', 'items': list(x)}
OL = lambda *x: {'t': 'ol', 'items': list(x)}
TB = lambda head, *rows: {'t': 'table', 'head': head, 'rows': [list(r) for r in rows]}
TRAP = lambda x: {'t': 'trap', 'text': x}
TIP = lambda x: {'t': 'tip', 'text': x}
LOW = lambda x: {'t': 'low', 'text': x}


def K(html='', css='', cap='', **k):  # canlı örnek
    return dict(t='kod', html=html.strip('\n'), css=css.strip('\n'), cap=cap, **k)


def KS(html='', css='', cap=''):  # yalnız kalıp, sonucu gösterilmez
    return dict(t='kod', html=html.strip('\n'), css=css.strip('\n'), cap=cap, kalip=1)


T = [
 dict(id='html', title='Web sayfası ve HTML iskeleti', src='Html-1 · slayt 2–16', blocks=[
  TB(['Terim', 'Ne demek?'],
     ['Hosting', 'Sitenin dosyalarını yılın 365 günü açık bir bilgisayarda saklama hizmeti. O bilgisayara **server** (web sunucusu) denir.'],
     ['Domain', 'Sitenin internetteki adı ve adresi (alan adı): `wikipedia.org`'],
     ['Domain uzantısı', 'Adresin sonu; türü, ülkeyi ya da kurumu gösterir: `.com` ticari, `.net` ağ, `.org` organizasyon, `.edu` eğitim, `.gov` devlet']),
  P('**HTML** (Hyper Text Markup Language) bir **işaret dilidir**, programlama dili değildir. Etiketlerden oluşur: `<etiket>içerik</etiket>`. Açılan etiket kapatılır; iç içe açılanlarda **son açılan ilk kapanır**.'),
  H('Her sayfanın iskeleti'),
  KS('''
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fırın & Kahve</title>
    <link rel="stylesheet" href="main.css">
</head>
<body>

    <!-- görünen her şey buraya -->

</body>
</html>''', cap='Sınavda ilk yazılacak kısım'),
  TB(['Satır', 'Görevi'],
     ['`<!DOCTYPE html>`', 'Sayfanın HTML 5 olduğunu belirler, ilk satırdır'],
     ['`<html>`', 'Bütün kodlar bunun içindedir'],
     ['`<head>`', 'Kullanıcının görmediği bilgiler: başlık, karakter seti, anahtar kelimeler'],
     ['`<body>`', 'Kullanıcının gördüğü her şey'],
     ['`<title>`', 'Tarayıcı sekmesindeki başlık, `head` içinde'],
     ['`<meta charset="utf-8">`', 'Türkçe karakterler bozulmasın'],
     ['`<meta name="viewport" …>`', 'Sayfa telefon genişliğine uysun. **Telefon uyumu için şart**'],
     ['`<meta name="keywords" …>`', 'Google için anahtar kelimeler'],
     ['`<meta name="description" …>`', 'Sayfanın kısa açıklaması'],
     ['`<meta name="author" …>`', 'Sayfanın yazarı']),
  TIP('VS Code’da boş bir `.html` dosyasına `!` yazıp Tab’a basınca iskelet kendiliğinden gelir. Buradaki editörde de çalışır. Sınavda da VS Code kullanılacak; Tab çalışmazsa diye iskeleti ezbere de bil.'),
  H('Başlık, paragraf, açıklama satırı'),
  K('''
<h1>En büyük başlık</h1>
<h3>Orta boy başlık</h3>
<h6>En küçük başlık</h6>
<!-- Bu satır sayfada görünmez -->
<p>Paragraf boşluğa      duyarlı
değildir.</p>''', cap='h1 en büyük, h6 en küçük'),
 ]),
 dict(id='metin', title='Yazı etiketleri ve resim', src='Html-2 · slayt 2–12', blocks=[
  TB(['Etiket', 'Ne yapar?', 'Nerede işe yarar?'],
     ['`<b>`', 'Kalın yazı', 'Görünüm'],
     ['`<strong>`', 'Önemli yazı (kalın görünür)', 'Yeni fiyat'],
     ['`<i>`', 'Eğik yazı', 'Görünüm'],
     ['`<em>`', 'Vurgulanmış yazı (eğik görünür)', 'Not'],
     ['`<mark>`', 'Sarı işaretli yazı', 'Kampanya'],
     ['`<del>`', 'Üstü çizili, silinmiş yazı', 'Eski fiyat'],
     ['`<sub>`', 'Alt simge', 'H₂O'],
     ['`<sup>`', 'Üst simge', 'm²'],
     ['`<pre>`', 'Boşlukları ve satırları olduğu gibi gösterir', 'Şiir, kod']),
  K('''
<p>Kruvasan <del>80 TL</del> <strong>56 TL</strong>, <mark>bugün taze</mark>.</p>
<p>H<sub>2</sub>O ve 25 m<sup>2</sup></p>
<pre>pre   boşlukları
   korur</pre>''', cap='Hepsi bir arada'),
  H('Resim'),
  K('<img src="kruvasan.svg" alt="Kruvasan" width="180">', cap='img kapanış etiketi istemez'),
  UL('`src`: resmin yeri ve adı. Klasördeyse `src="img/kruvasan.jpg"`.', '`alt`: resim açılmazsa yerine çıkacak yazı.'),
  TRAP('Dosya adı birebir aynı olmalı: `Kahve.JPG` ile `kahve.jpg` farklıdır. Uzantıyı (`.jpg`, `.png`, `.jpeg`) dosyanın gerçek adından bak.'),
 ]),
 dict(id='baglanti', title='Bağlantı, liste, div ve semantik etiketler', src='Html-3 · slayt 2–13', blocks=[
  H('Bağlantı'),
  UL('`href`: tıklanınca gidilecek adres', '`title`: üstüne gelince çıkan yazı', '`target="_self"`: aynı sekmede (varsayılan), `target="_blank"`: yeni sekmede açar', 'Resme bağlantı: `<a href="…"><img src="…"></a>`', '`href="#iletisim"`: aynı sayfada `id="iletisim"` olan yere iner. Menü bağlantıları için ideal.'),
  TRAP('Dış adreste `https://` şart: `href="www.youtube.com"` yazarsan tarayıcı kendi klasöründe bu adda dosya arar. Slayttaki örnekte bu eksik.'),
  H('Liste'),
  K('''
<ul>
    <li>Ankara</li>
    <li>İzmir</li>
</ul>
<ol>
    <li>Ankara</li>
    <li>İzmir</li>
</ol>''', cap='ul sırasız, ol sıralı'),
  TIP('Menü de bir listedir: `nav` > `ul` > `li` > `a`. Noktaları CSS’te `list-style: none` kaldırır.'),
  H('div ve span'),
  TB(['', '`<div>`', '`<span>`'], ['Türü', 'Blok: satırı kaplar', 'Satır içi: içeriği kadar'], ['Ne için?', 'Sayfayı bölümlere ayırmak', 'Yazının bir parçasını seçmek'], ['Genişlik verilir mi?', 'Evet', 'Hayır']),
  H('Semantik (anlamlı) etiketler'),
  K('''
<header>header</header>
<nav>nav</nav>
<div class="orta">
    <div class="sol">
        <section>section</section>
        <article>article</article>
    </div>
    <aside>aside</aside>
</div>
<footer>footer</footer>''', '''
header, nav, section, article, aside, footer {
    margin: 4px;
    padding: 12px;
    border: 1px solid gray;
    text-align: center;
}
.orta { display: flex; }
.sol { flex-grow: 1; }
aside { width: 130px; }''', cap='Slayttaki yerleşim'),
  TB(['Etiket', 'Şablonda karşılığı'],
     ['`<header>`', 'Sayfanın ya da bölümün başlığı, banner'],
     ['`<nav>`', 'Menünün olduğu bölüm, navbar'],
     ['`<main>`', 'Sayfanın ana içeriği'],
     ['`<section>`', 'Bir bölüm: “Öne çıkan lezzetler”'],
     ['`<article>`', 'Tek başına anlamlı içerik: yazı, kart'],
     ['`<aside>`', 'Sağda ya da solda yan menü'],
     ['`<footer>`', 'En alttaki bilgiler: adres, telefon']),
 ]),
 dict(id='tabloform', title='Tablo, form ve iframe', src='Html-4 · slayt 2–18', blocks=[
  H('Tablo'),
  K('''
<table border="1">
    <tr>
        <th>No</th>
        <th>Telefon</th>
        <th>Fiyat</th>
    </tr>
    <tr>
        <td>1</td>
        <td>Telefon A</td>
        <td rowspan="2">5000</td>
    </tr>
    <tr>
        <td>2</td>
        <td>Telefon B</td>
    </tr>
    <tr>
        <td colspan="3">Fiyatlara KDV dahildir.</td>
    </tr>
</table>''', cap='tr satır, th başlık, td veri'),
  UL('`colspan="3"`: hücre **yana doğru** 3 sütun kaplar.', '`rowspan="2"`: hücre **aşağı doğru** 2 satır kaplar.'),
  TRAP('Doğru yazım `colspan` (slaytta “Collspan” yazıyor). Birleştirdiğin hücre kadar `td` eksilt, yoksa tablo dışarı taşar.'),
  H('Form'),
  UL('`<form action="URL">`: bilgiler nereye gidecek?', '`method="get"`: bilgiler adres çubuğunda **görünür**, şifre için kullanılmaz.', '`method="post"`: adreste görünmez, kişisel bilgiler için.'),
  K('''
<form action="#" method="post">
    <fieldset>
        <label for="ad">Adınız:</label>
        <input type="text" id="ad"><br><br>
        <label for="sifre">Şifre:</label>
        <input type="password" id="sifre"><br><br>
        <input type="radio" id="k" name="boy"> <label for="k">Küçük</label>
        <input type="radio" id="b" name="boy"> <label for="b">Büyük</label><br><br>
        <label for="sehir">Şehir:</label>
        <select id="sehir">
            <option>Ankara</option>
            <option>Aydın</option>
        </select><br><br>
        <textarea rows="3" cols="30"></textarea><br><br>
        <input type="submit" value="Gönder">
        <input type="reset" value="Sıfırla">
    </fieldset>
</form>''', cap='label for = input id'),
  TB(['Alan', 'Ne için?'],
     ['`type="text"`', 'Tek satır yazı'], ['`type="password"`', 'Şifre, noktalı görünür'], ['`type="date"`', 'Takvimden tarih'], ['`type="file"`', 'Dosya yükleme'],
     ['`type="radio"`', 'Seçeneklerden **yalnız biri**. Hepsinin `name` değeri aynı olmalı'], ['`type="checkbox"`', '**Birden fazla** seçim'], ['`<select>` + `<option>`', 'Açılır liste'],
     ['`<textarea>`', 'Geniş yazı alanı: `cols` genişlik, `rows` satır sayısı'], ['`type="submit"`', 'Gönderir; yazısı `value`'], ['`type="reset"`', 'Formu temizler'], ['`<fieldset>`', 'Alanları çerçeve içinde gruplar']),
  P('**iframe**, bir sayfayı başka bir sayfanın içinde gösterir: `<iframe src="sayfa.html" width="300" height="300"></iframe>`. Footer’a harita koymak için kullanılabilir.'),
 ]),
 dict(id='css', title='CSS ekleme ve seçiciler', src='Css-1 · slayt 2–18', blocks=[
  TB(['Yöntem', 'Nereye yazılır?', 'Ne zaman?'],
     ['**Inline**', 'Etiketin içine: `<p style="color: yellow;">`', 'Tek bir öğe'],
     ['**Internal** (dahili)', '`head` içinde `<style> … </style>`', 'Tek sayfa'],
     ['**External** (harici)', 'Ayrı `main.css` dosyası', 'Birden çok sayfa; sınavda en düzenlisi']),
  KS('<link rel="stylesheet" href="main.css">', cap='Harici dosyayı bağlama (head içine)'),
  TRAP('CSS hiç çalışmıyorsa önce bu satıra bak: `rel="stylesheet"` yazılı mı, dosya adı aynı mı, iki dosya aynı klasörde mi?'),
  H('Seçiciler'),
  TB(['Seçici', 'Yazılışı', 'Neyi seçer?'],
     ['Eleman (type)', '`h1 { }`', 'Bütün `h1`’ler'], ['Evrensel', '`* { }`', 'Her şey'], ['ID', '`#name { }`', '`id="name"` olan tek öğe'], ['Class', '`.deneme { }`', '`class="deneme"` olan bütün öğeler'],
     ['Torun', '`ul li { }`', '`ul` içindeki bütün `li`’ler, ne kadar içeride olursa olsun'], ['Çocuk', '`div > h1 { }`', '`div`’in **doğrudan** içindeki `h1`'], ['Bitişik kardeş', '`h1 + p { }`', '`h1`’den **hemen sonra** gelen `p`'],
     ['Nitelik', '`p[title] { }`, `p[title="deneme"] { }`', '`title`’ı olan ya da `title`’ı “deneme” olan `p`'], ['Sıra', '`li:nth-child(2) { }`', '2. sıradaki. `odd` tek, `even` çift'],
     ['Bağlantı', '`a:link`, `a:visited`', 'Ziyaret edilmemiş, edilmiş'], ['Durum', '`a:hover`, `a:focus`, `a:active`', 'Üstüne gelince, odaklanınca, tıklandığı an']),
  K('''
<h1>Başlık</h1>
<p>Hemen sonraki paragraf</p>
<p class="onemli">Sınıfı olan paragraf</p>
<ul>
    <li>Bir</li>
    <li>İki</li>
    <li>Üç</li>
</ul>
<a href="#">Üstüme gel</a>''', '''
h1 + p { color: blue; }
.onemli { color: red; }
li:nth-child(odd) { background-color: yellow; }
a:hover { color: green; }''', cap='Seçiciler iş başında'),
  TRAP('HTML’de `class="kart"` yazarken nokta **yok**, CSS’te `.kart` yazarken nokta **var**. Aynısı `id` ve `#` için de geçerli.'),
  TIP('Şablonda birden çok kez görünen her şeye (kart, fiyat etiketi) `class` ver. `id` sayfada bir kez kullanılır.'),
 ]),
 dict(id='gorunum', title='Yazı, arka plan ve kenarlık', src='Css-1 · slayt 19–23, Css-2 · slayt 10–15', blocks=[
  TB(['Özellik', 'Değerler', 'Ne yapar?'],
     ['`font-size`', '`20px`, `30%`', 'Yazı boyutu'], ['`font-family`', '`Arial, sans-serif`', 'Yazı tipi'], ['`color`', '`red`, `#3b2314`', 'Yazı rengi'], ['`font-weight`', '`bold`, `normal`, `lighter`, `bolder`', 'Kalınlık'], ['`font-style`', '`italic`', 'Eğik yazı'],
     ['`text-align`', '`center`, `left`, `right`, `justify`', 'Yatay hizalama; `justify` iki yana yaslar'], ['`text-decoration`', '`none`, `underline`, `overline`, `line-through`', 'Alt, üst, orta çizgi'], ['`text-indent`', '`50px`', 'İlk satır girintisi'], ['`letter-spacing`', '`3px`', 'Harf aralığı'], ['`text-shadow`', '`2px 2px red`', 'Gölge: yatay, dikey, renk']),
  TRAP('Doğru yazımlar: `line-through`, `underline`, `no-repeat`, `lighter`. Slaytlarda bunların bazıları hatalı yazılmış; yanlış yazılan satırı tarayıcı sessizce atlar.'),
  H('Arka plan'),
  K('<div class="banner">Günlük ve Taze</div>', '''
.banner {
    height: 160px;
    padding: 20px;
    color: white;
    font-size: 28px;
    background-image: url(kapak.svg);
    background-size: cover;
    background-repeat: no-repeat;
}''', cap='Banner’ın arka plan üçlüsü'),
  TB(['Özellik', 'Sonuç'],
     ['`background-color: red`', 'Düz renk'], ['`background-image: url(foto.jpg)`', 'Resim'], ['`background-size: cover`', 'Resim zemini **tamamen kaplar**, taşan kısmı kesilir. Banner için bu'], ['`background-size: contain`', 'Resmin tamamı sığar; boşluk kalırsa resim tekrar eder'],
     ['`background-repeat: no-repeat`', 'Tekrar etmez. `repeat-x` yatayda, `repeat-y` dikeyde tekrar eder']),
  H('Kenarlık'),
  K('<div class="a">solid</div>\n<div class="b">dashed, köşesi yuvarlak</div>', '''
div {
    padding: 10px;
    margin-bottom: 8px;
}
.a { border: 3px solid black; }
.b {
    border: 3px dashed orange;
    border-radius: 15px;
}''', cap='Kısa yazım: kalınlık, şekil, renk'),
  P('Uzun hâli: `border-width` (kalınlık), `border-style` (`solid`, `dashed`, `double`), `border-color` (renk). `border-radius` köşeyi yuvarlar; büyük değer verince buton hap gibi olur.'),
 ]),
 dict(id='kutu', title='Kutu modeli: width, margin, padding', src='Css-2 · slayt 2–9', blocks=[
  P('Her HTML öğesi bir kutudur. İçten dışa: **content** (içerik) → **padding** (iç boşluk) → **border** (kenarlık) → **margin** (dış boşluk).'),
  K('<div class="dis"><div class="kutu">İçerik</div></div>', '''
.dis { background-color: #ffe0b3; }
.kutu {
    width: 200px;
    margin: 20px;
    border: 6px solid green;
    padding: 20px;
    background-color: white;
}''', cap='Turuncu alan margin, yeşil border', ),
  TB(['Özellik', 'Boşluk nerede?', 'Şablonda'],
     ['`margin`', 'Kutunun **dışında**, komşusuyla arasında', 'Başlık ile kartlar arası'], ['`padding`', 'Kutunun **içinde**, içerikle kenar arasında', 'Buton ve kart yazısı, `60px 10%`']),
  UL('Dört yön: `margin-top`, `margin-right`, `margin-bottom`, `margin-left` (padding için de aynı).', 'İki değer: `padding: 60px 10%` → üst ve alt 60px, sağ ve sol %10. **Şablondaki “60px 10%” yazısı budur.**', 'Dört değer saat yönünde: üst, sağ, alt, sol.', 'Kutuyu ortalamak: `width` ver, sonra `margin: 0 auto`.'),
  H('box-sizing'),
  K('<div class="kutu bir">content-box: 340px</div>\n<div class="kutu iki">border-box: 300px</div>', '''
.kutu {
    width: 300px;
    padding: 10px;
    border: 10px solid black;
    margin-bottom: 10px;
}
.bir {
    box-sizing: content-box;
    background-color: tomato;
}
.iki {
    box-sizing: border-box;
    background-color: skyblue;
}''', cap='İkisine de width: 300px verildi'),
  UL('`content-box` (varsayılan): padding ve border genişliğe **eklenir**. 300 + 10 + 10 + 10 + 10 = 340px.', '`border-box`: padding ve border genişliğin **içinde** kalır, kutu 300px olur.'),
  KS(css='''
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}''', cap='CSS dosyasının ilk kuralı'),
  TIP('Şablonda ölçü verildiyse (280px × 300px) bu üç satır şart. Yoksa kartlar büyük çıkar, navbar’ın çevresinde de 8px boşluk kalır.'),
 ]),
 dict(id='konum', title='Float, display ve position', src='Css-3 · slayt 2–13', blocks=[
  H('display'),
  TB(['Değer', 'Yan yana mı?', 'Genişlik, yükseklik', 'Örnek'],
     ['`block`', 'Hayır, yeni satır', 'Verilir', '`div`, `p`, `h1`'], ['`inline`', 'Evet', '**Verilmez**', '`span`, `a`'], ['`inline-block`', 'Evet', 'Verilir', 'Buton yapılan `a`'], ['`flex`', 'İçindekiler yan yana', 'Verilir', 'Navbar, kart sırası'], ['`none`', 'Görünmez', '', 'Gizlenen menü']),
  K('<a class="bir" href="#">inline</a>\n<a class="iki" href="#">inline-block</a>', '''
a {
    background-color: orange;
    width: 160px;
    height: 50px;
}
.iki { display: inline-block; }''', cap='Aynı ölçü, farklı sonuç'),
  H('float'),
  K('''
<div class="kap">
    <img src="kruvasan.svg" alt="Kruvasan">
    <p>Resim sola yaslanır, yazı yanından akar. Kap kutusunda overflow: auto olmasa resim kutunun altından taşardı.</p>
</div>''', '''
.kap {
    border: 2px solid gray;
    overflow: auto;
}
img {
    width: 150px;
    float: left;
    padding-right: 20px;
}''', cap='Resmin yanından yazı akıtma'),
  P('`float` öğeyi normal akıştan çıkarır, sola ya da sağa yaslar. İçindeki uzun öğe kutudan taşarsa dıştaki kutuya `overflow: auto` verilir.'),
  H('position'),
  TB(['Değer', 'Nasıl davranır?', 'Şablonda'],
     ['`static`', 'Varsayılan. `top`, `left` çalışmaz', ''], ['`relative`', 'Yerinde durur, `top`/`left` ile kaydırılır; içindekilere dayanak olur', 'Kart'], ['`absolute`', 'Akıştan çıkar, `relative` olan dış kutuya göre yerleşir', 'Fiyat etiketi'], ['`fixed`', 'Ekrana sabitlenir, kaydırınca da durur', 'Sabit buton'], ['`sticky`', 'Kaydırırken belirlenen yere gelince yapışır', 'Üstte kalan navbar']),
  K('''
<div class="kart">
    <img src="kahve.svg" alt="Kahve">
    <span class="fiyat">56 TL</span>
</div>''', '''
.kart {
    position: relative;
    width: 220px;
}
img {
    display: block;
    width: 100%;
}
.fiyat {
    position: absolute;
    right: 12px;
    bottom: 12px;
    padding: 6px 12px;
    border-radius: 20px;
    background-color: #a0622d;
    color: white;
}''', cap='Dıştaki relative, içteki absolute'),
  TRAP('Dıştaki kutuya `position: relative` yazmazsan etiket sayfanın köşesine gider. Slaytta ünlemlerle işaretlenen kural bu.'),
 ]),
 dict(id='flex', title='Flexbox: yan yana dizme', src='CSS Flex notu (PDF) · sayfa 1–10', blocks=[
  P('`display: flex` **saran kutuya** yazılır, içindeki öğeler yan yana gelir. Navbar, kart sırası, yatay kart ve footer: şablondaki bütün yan yana işler flex ile yapılır.'),
  {'t': 'arac', 'ad': 'flex'},
  H('Saran kutuya yazılanlar'),
  TB(['Özellik', 'Değerler', 'İlk değer'],
     ['`flex-direction`', '`row` soldan sağa · `row-reverse` sağdan sola · `column` yukarıdan aşağı · `column-reverse` aşağıdan yukarı', '`row`'], ['`flex-wrap`', '`nowrap` tek satır · `wrap` sığmayan alta iner · `wrap-reverse` üste çıkar', '`nowrap`'], ['`flex-flow`', 'İkisi birden: `flex-flow: column wrap`', ''],
     ['`justify-content`', 'Yatay hiza: `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly`', '`flex-start`'], ['`align-items`', 'Dikey hiza: `stretch`, `flex-start`, `flex-end`, `center`, `baseline`', '`stretch`'], ['`align-content`', 'Birden çok satır varsa satırların dikey hizası', '`stretch`'], ['`gap`', 'Öğelerin arası: `gap: 20px`', '`0`']),
  UL('`space-between`: ilk öğe en solda, son öğe en sağda. **Navbar ve footer.**', '`space-around`: her öğenin iki yanında eşit boşluk; kenarda yarım kalır.', '`space-evenly`: kenarlar dahil bütün boşluklar eşit.'),
  K('''
<nav>
    <b>Fırın & Kahve</b>
    <ul>
        <li>Ana Sayfa</li>
        <li>Ürünler</li>
    </ul>
</nav>''', '''
nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    background-color: #3b2314;
    color: white;
}
ul {
    display: flex;
    gap: 20px;
    list-style: none;
}''', cap='Navbar: iki ayrı flex'),
  H('İçerideki öğelere yazılanlar'),
  TB(['Özellik', 'Ne yapar?', 'İlk değer'], ['`order`', 'Sırayı değiştirir; küçük olan önce gelir', '`0`'], ['`flex-grow`', 'Boş kalan yeri paylaşır; 2 yazan, 1 yazanın iki katı pay alır', '`0`'], ['`flex-shrink`', 'Yer kalmayınca küçülür; büyük değer daha çok küçülür, `0` hiç küçülmez', '`1`']),
  K('<div class="kap">\n    <article>Yazı: kalan yeri doldurur</article>\n    <aside>Yan menü</aside>\n</div>', '''
.kap {
    display: flex;
    gap: 10px;
}
article {
    flex-grow: 1;
    background-color: khaki;
    padding: 20px;
}
aside {
    width: 120px;
    background-color: skyblue;
    padding: 20px;
}''', cap='Yazı ve yan menü'),
  TRAP('`display: flex` kartın kendisine değil, kartları **saran** kutuya yazılır. Kartlar hâlâ alt alta duruyorsa sebebi büyük ihtimalle budur.'),
  LOW('Hocanın notunda `gap` yok; kartlar arasını `margin` ile de açabilirsin. `gap` daha kısa ve kenarda fazladan boşluk bırakmaz.'),
 ]),
 dict(id='responsive', title='Responsive tasarım: telefona uyum', src='Css-3 · slayt 27–30', blocks=[
  P('**Responsive tasarım**, sayfanın ekran genişliğine göre yeniden şekillenmesidir. İki şey gerekir: HTML’de viewport etiketi, CSS’te `@media` kuralı.'),
  KS('<meta name="viewport" content="width=device-width, initial-scale=1.0">', '''
@media screen and (max-width: 768px) {
    /* ekran 768px ve daha darken geçerli kurallar */
}
@media screen and (min-width: 1200px) {
    /* ekran 1200px ve daha genişken geçerli kurallar */
}''', cap='Kalıp'),
  K('''
<div class="kartlar">
    <div class="kart">Kart 1</div>
    <div class="kart">Kart 2</div>
    <div class="kart">Kart 3</div>
</div>''', '''
.kartlar {
    display: flex;
    gap: 10px;
}
.kart {
    width: 200px;
    height: 80px;
    padding: 10px;
    background-color: khaki;
}
@media screen and (max-width: 500px) {
    .kartlar { flex-direction: column; }
    .kart {
        width: 100%;
        background-color: skyblue;
    }
}''', cap='Çubuğu 500px’in altına çek', kaydir=1),
  H('Telefonda ne değişir?'),
  TB(['Bölüm', 'Bilgisayar', '`@media` içinde'],
     ['Navbar', '`height: 70px`, yan yana', '`flex-direction: column; height: auto;`'], ['Banner yazısı', '`width: 500px`', '`width: 100%;` ve daha küçük `h1`'], ['Kartlar', 'Yan yana', '`flex-direction: column;` ve `.kart { width: 100%; }`'], ['Footer', '`height: 90px`, 3 sütun', '`flex-direction: column; height: auto;`'], ['Yan boşluk', '`padding: 60px 10%`', '`padding: 40px 5%;`']),
  TRAP('`@media` bölümü dosyanın **en sonunda** olmalı. Aynı özelliği alttaki kural ezer; `@media`’yı üste yazarsan telefonda işe yaramaz.'),
  TRAP('Telefonda sayfa sağa kayıyorsa bir kutu sabit genişliktedir. `width: 500px` gibi değerleri telefonda `100%` yap.'),
  TIP('Denemek için tarayıcıda F12’ye bas, telefon simgesine tıkla (Ctrl+Shift+M). Buradaki editörde **Telefon** düğmesi aynı işi görür.'),
 ]),
 dict(id='hareket', title='Geçiş, dönüşüm ve animasyon', src='Css-3 · slayt 14–26', blocks=[
  H('transition: yumuşak geçiş'),
  K('<div class="kutu">Üstüme gel</div>', '''
.kutu {
    width: 130px;
    height: 80px;
    padding: 10px;
    margin: 20px;
    background-color: skyblue;
    transition: background-color 1s, transform 1s;
}
.kutu:hover {
    background-color: orange;
    transform: rotate(10deg) scale(1.2);
}''', cap='Üstüne gel ya da dokun', yuk=140),
  TB(['Özellik', 'Ne belirler?'], ['`transition-property`', 'Hangi özellik geçişli olacak'], ['`transition-duration`', 'Süre: `2s`'], ['`transition-timing-function`', 'Hız akışı: `ease`, `ease-in` (yavaş başlar), `ease-out` (yavaş biter), `ease-in-out`, `linear` (sabit)'], ['`transition-delay`', 'Kaç saniye sonra başlasın'], ['`transition`', 'Hepsi tek satırda: `transition: background-color 2s;`']),
  TRAP('Gecikmenin adı `transition-delay`; slaytta “transform-delay” yazıyor. `transition` satırı `:hover`’a değil, öğenin kendisine yazılır.'),
  H('transform'),
  UL('`rotate(45deg)`: döndürür', '`skew(50deg)`: eğer', '`scale(2)`: büyütür', '`translateX(100px)`: yatayda kaydırır'),
  H('animation ve @keyframes'),
  K('<div class="kutu"></div>', '''
.kutu {
    width: 80px;
    height: 50px;
    background-color: orange;
    animation: buyu 3s 2 forwards;
}
@keyframes buyu {
    from { width: 80px; }
    to { width: 260px; }
}''', cap='Ad, süre, tekrar, bitiş'),
  UL('`animation-name`: hangi `@keyframes`', '`animation-duration`: süre', '`animation-iteration-count`: kaç kere; `infinite` sonsuz', '`animation-fill-mode`: `forwards` son hâlinde kalır, `backwards` ilk hâline döner'),
  KS('<p class="kayan-yazi">Bu metin yatayda sürekli kayar.</p>', '''
.kayan-yazi {
    display: inline-block;
    white-space: nowrap;
    animation: kaydir 25s linear infinite;
}
@keyframes kaydir {
    from { transform: translateX(100vw); }
    to { transform: translateX(-100%); }
}''', cap='Slayttaki kayan yazı'),
  LOW('Şablon sınavında zorunlu görünmüyor; vaktin kalırsa butona `transition` eklemek yeter.'),
 ]),
 dict(id='sablon', title='Şablondan siteye: sınavda izlenecek yol', src='Hocanın örnek şablonu ve bütün konular', blocks=[
  P('Sınav **12 Ocak Salı, 18:15–19:45**; süren 90 dakika. Şablon kâğıtta, çıktı olarak verilir; siteyi VS Code’da yazarsın. Puan navbar, menü, footer ve telefon uyumundan gelecek, dağılımı belli değil.'),
  H('VS Code’da başlangıç'),
  OL('Boş bir klasör aç: **File → Open Folder**. İçine `index.html` ve `main.css` dosyalarını ekle.', '`index.html` içinde `!` yazıp Tab’a bas, `main.css` bağlantısını ekle.', 'Dosyaları **Ctrl+S** ile kaydet, `index.html`’i tarayıcıda aç. Her değişiklikten sonra kaydedip sayfayı yenile.', 'Telefon görünümü: tarayıcıda **F12**, sonra **Ctrl+Shift+M**.'),
  UL('Kâğıtta renk kodu yazmıyorsa yakın bir renk seç. VS Code’da CSS’teki rengin üstüne gelince renk seçici açılır.', 'Resim dosyası verilmezse yerini boş bırakma: aynı ölçüde bir kutuya `background-color` ver.'),
  H('Yazma sırası'),
  P('Şablona bakıp önce **kutuları**, sonra **ölçüleri**, en son **renkleri** oku. Aynı sırayı her şablonda kullan.'),
  OL('**İskelet**: `<!DOCTYPE html>`, `head`, viewport, `main.css` bağlantısı.', '**Bütün HTML**: `nav`, `header`, `section`, `footer`. Önce içerik tamam olsun, görünüşe bakma.', '**Sıfırlama**: `* { margin: 0; padding: 0; box-sizing: border-box; }`', '**Navbar**: `height`, `display: flex`, `space-between`.', '**Banner**: `height`, arka plan resmi, yazı kutusu, buton.', '**Tek kart**: ölçü, resim, yazı, fiyat etiketi. Bir kart olunca hepsi olur.', '**Kart sırası**: saran kutuya `display: flex` ve `gap`.', '**Footer**: `height`, `display: flex`.', '**Telefon**: `@media` en sona.', '**Kontrol**: bilgisayar ve telefon genişliğinde bak, resim adlarını ve parantezleri gözden geçir.'),
  H('Şablondaki yazı ne demek?'),
  TB(['Şablonda', 'CSS’te'],
     ['Navbar yanında 70px', '`nav { height: 70px; }`'], ['Banner yanında 450px', '`.banner { height: 450px; }`'], ['Yazının üstünde 500px', '`.banner-yazi { width: 500px; }`'], ['60px 10%', '`.urunler { padding: 60px 10%; }`'], ['280px × 300px', '`.kart { width: 280px; height: 300px; }`'], ['Kartlar arasında 20px', '`.kartlar { display: flex; gap: 20px; }`'], ['Footer yanında 90px', '`footer { height: 90px; }`'], ['En üstte 1200px', 'Şablonun çizildiği ekran genişliği. `body`’ye sabit genişlik verme, telefonda taşar']),
  H('Sayfanın kaba HTML’i'),
  KS('''
<nav>
    <div class="logo">Site Adı</div>
    <ul class="menu"> … </ul>
</nav>

<header class="banner">
    <div class="banner-yazi"> h1, p, buton </div>
</header>

<section class="urunler">
    <h2>BAŞLIK</h2>
    <div class="kartlar">
        <div class="kart"> resim, fiyat, ad, açıklama </div>
        <!-- aynı karttan 3 tane -->
    </div>
</section>

<footer>
    <div> … </div>
    <div> … </div>
    <div> … </div>
</footer>''', cap='Neredeyse her şablona uyar'),
  TIP('Zaman azalırsa öncelik: iskelet, navbar ve menü, footer, `@media`, sonra banner ve kartlar. Hepsi az çok görünen bir sayfa, tek bölümü kusursuz olandan iyidir.'),
 ]),
]

TRAPS = [
 dict(t='`<link rel="stylesheet" href="main.css">` yoksa ya da ad yanlışsa **hiçbir CSS çalışmaz**.', topic='css'),
 dict(t='viewport etiketi yoksa `@media` telefonda beklediğin gibi çalışmaz; sayfa küçülmüş masaüstü gibi görünür.', topic='responsive'),
 dict(t='`@media` bölümü CSS dosyasının **en sonunda** olmalı.', topic='responsive'),
 dict(t='`display: flex` öğelere değil, onları **saran** kutuya yazılır.', topic='flex'),
 dict(t='`box-sizing: border-box` yoksa padding genişliğe eklenir; 280px’lik kart 320px olur.', topic='kutu'),
 dict(t='`* { margin: 0; padding: 0; }` yoksa navbar’ın çevresinde beyaz boşluk kalır.', topic='kutu'),
 dict(t='Fiyat etiketi `absolute` ise kart `relative` olmalı.', topic='konum'),
 dict(t='CSS’te sınıf noktayla (`.kart`), kimlik kareyle (`#kart`) seçilir; HTML’de işaret yazılmaz.', topic='css'),
 dict(t='Telefonda sağa kayma varsa sabit `px` genişlikli bir kutu vardır; `@media` içinde `width: 100%` yap.', topic='responsive'),
 dict(t='Resim çıkmıyorsa ad, uzantı ya da klasör yanlıştır. Büyük küçük harf ve Türkçe karakter fark eder.', topic='metin'),
 dict(t='Her satır `;` ile biter, her `{` için bir `}` olur. Bir eksik, altındaki kuralları da bozar.', topic='css'),
 dict(t='Radyo butonlarının `name` değeri aynı olmalı, yoksa ikisi birden seçilir.', topic='tabloform'),
]
