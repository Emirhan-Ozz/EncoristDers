"""MBP191 parça çalışmaları. G(...) her çalışma için başlangıç kodunu, çözümü ve denetim kurallarını verir.
Kural: (ad, {parametre}) ya da (ad, {parametre}, 'listede görünecek yazı'); kuralların kendisi denetle.js'te.
Denetim: node mbp191/tools/denetle.mjs (çözüm hepsini geçer, başlangıç kodu geçmez)."""
G_ = []
GRUPLAR = [('html', 'HTML iskeleti ve etiketler'), ('css', 'CSS temeli'), ('parca', 'Şablonun parçaları'), ('tel', 'Telefona uyarlama'), ('hata', 'Hata avı')]
F = dict(nav='#3b2314', vurgu='#e8a04c', zemin='#faebd7', etiket='#a0622d', buton='#cdb67c', footer='#1c1c24')


def rgb(h):
    return 'rgb(%d, %d, %d)' % tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def sayfa(govde, baslik='Fırın & Kahve', bas='    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n', link='    <link rel="stylesheet" href="main.css">\n'):
    return f'<!DOCTYPE html>\n<html lang="tr">\n<head>\n    <meta charset="utf-8">\n{bas}    <title>{baslik}</title>\n{link}</head>\n<body>\n{govde.strip(chr(10))}\n</body>\n</html>\n'


def G(id, grup, konu, ad, metin, kural, ipucu, h='', c='', bh=None, bc=None, **k):
    """h, c: çözüm. bh, bc: başlangıç kodu (verilmezse HTML çözümle aynı, CSS boş)."""
    h, c = h.strip('\n') + '\n', c.strip('\n') + '\n' if c else ''
    g = dict(id=id, grup=grup, konu=konu, ad=ad, metin=metin.strip().split('\n'), cozum=dict(h=h, c=c),
             html=h if bh is None else (bh.strip('\n') + '\n' if bh else ''), css='' if bc is None else bc.strip('\n') + '\n',
             kural=[[1, x[0], x[1]] + list(x[2:]) for x in kural], ipucu=ipucu, tema='firin')
    if k.get('resim'): k['resim'] = [x + '.svg' for x in k['resim'].split()]
    if k.get('renk'): k['renk'] = [[a, F[b]] for a, b in k['renk']]
    g.update(k); G_.append(g)


SIFIR = '* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}\n'
NAV = '''
    <nav>
        <div class="logo">Fırın & Kahve</div>
        <ul class="menu">
            <li><a href="#" class="aktif">Ana Sayfa</a></li>
            <li><a href="#urunler">Ürünler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
        </ul>
    </nav>
'''
NAVCSS = '''nav {
    height: 70px;
    padding: 0 10%;
    background-color: #3b2314;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.logo {
    color: white;
    font-size: 24px;
    font-weight: bold;
}
.menu {
    display: flex;
    gap: 24px;
    list-style: none;
}
.menu a {
    color: white;
    text-decoration: none;
}
.menu a:hover, .menu .aktif {
    color: #e8a04c;
    border-bottom: 2px solid #e8a04c;
}
'''
URUN = [('kruvasan', 'Kruvasan', '56 TL'), ('cheesecake', 'San Sebastian', '143 TL'), ('kahve', 'Filtre Kahve', '56 TL')]
YATAY = [('kahvalti', 'Kahve & Kruvasan', '160 TL'), ('tatli', 'Tatlı & Filtre Kahve', '160 TL')]


def kart(u, fiyat=True):
    return f'''            <div class="kart">
                <img src="{u[0]}.svg" alt="{u[1]}">
''' + (f'                <span class="fiyat">{u[2]}</span>\n' if fiyat else '') + f'''                <div class="kart-yazi">
                    <h3>{u[1]}</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur.</p>
                </div>
            </div>
'''


KARTCSS = '''.kart {
    position: relative;
    width: 280px;
    height: 300px;
    background-color: white;
    border-radius: 12px;
    overflow: hidden;
}
.kart img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
}
.fiyat {
    position: absolute;
    top: 186px;
    right: 12px;
    padding: 6px 12px;
    border-radius: 20px;
    background-color: #a0622d;
    color: white;
    font-size: 13px;
}
.kart-yazi {
    padding: 18px 14px 0;
}
.kart-yazi p {
    font-size: 13px;
    margin-top: 6px;
}
'''
KARTLAR = '''
    <section class="urunler">
        <h2>ÖNE ÇIKAN LEZZETLER</h2>
        <div class="kartlar">
''' + ''.join(map(kart, URUN)) + '''        </div>
    </section>
'''
GOVDE = SIFIR + 'body {\n    font-family: Arial, sans-serif;\n    background-color: #faebd7;\n}\n'

# ---------- HTML ----------
G('iskelet', 'html', 'html', 'Boş sayfadan iskelet kur', '''
Boş dosyadan başla ve sayfanın iskeletini yaz: `<!DOCTYPE html>`, `html`, `head`, `body`.
`head` içinde karakter seti, viewport, başlık (**Fırın & Kahve**) ve `main.css` bağlantısı olsun. `body` içine bir `h1` ve bir `p` koy.''',
  [('iskelet', {}), ('viewport', {}), ('cssBagli', {}), ('metin', dict(s='title', y='Fırın & Kahve'), 'Başlık: Fırın & Kahve'), ('sayi', dict(s='body h1', n=1), '`body` içinde `h1`'), ('sayi', dict(s='body p', n=1), '`body` içinde `p`')],
  ['İlk satır `<!DOCTYPE html>`, sonra `<html>` açılır. Her açılan etiket kapanır.', '`head` içi: `<meta charset="utf-8">`, viewport `meta`’sı, `<title>`, `<link rel="stylesheet" href="main.css">`.', 'Bu iskeleti ezberle: sınavda ilk 1 dakikada yazılacak kısım bu.'],
  h=sayfa('    <h1>Fırın & Kahve</h1>\n    <p>Günlük ve taze ürünler.</p>'), c='body {\n    font-family: Arial, sans-serif;\n    margin: 30px;\n}\nh1 {\n    color: #a0622d;\n}', bh='', bc='body {\n    font-family: Arial, sans-serif;\n    margin: 30px;\n}\nh1 {\n    color: #a0622d;\n}', ac='html', en=700)
G('metin', 'html', 'metin', 'Ürün tanıtımı: yazı etiketleri ve resim', '''
Kruvasan için küçük bir tanıtım yaz: `h2` başlık, altında `kruvasan.svg` resmi (genişlik 250, `alt` yazısı olsun), altında bir paragraf.
Paragrafta eski fiyat **80 TL** üstü çizili, yeni fiyat **56 TL** önemli yazı, **Bugün taze** yazısı sarı işaretli olsun.''',
  [('sayi', dict(s='h2', n=1)), ('nitelik', dict(s='img[src*="kruvasan.svg"]', a='alt'), 'Resim ve `alt` yazısı'), ('boyut', dict(s='img', w=250), 'Resim 250px geniş'), ('metin', dict(s='p del', y='80 TL'), 'Eski fiyat `<del>` ile'), ('metin', dict(s='p strong', y='56 TL'), 'Yeni fiyat `<strong>` ile'), ('metin', dict(s='p mark', y='Bugün taze'), 'Sarı işaret `<mark>` ile')],
  ['Resim: `<img src="kruvasan.svg" alt="Kruvasan" width="250">`. `img` kapanış etiketi istemez.', 'Üstü çizili `<del>`, önemli `<strong>`, sarı işaret `<mark>`.'],
  h=sayfa('''
    <h2>Kruvasan</h2>
    <img src="kruvasan.svg" alt="Kruvasan" width="250">
    <p>Fiyatı <del>80 TL</del> <strong>56 TL</strong>. <mark>Bugün taze</mark> çıktı.</p>'''), bh=sayfa('\n    <!-- buraya yaz -->\n'), ac='html', tek='html', en=700, resim='kruvasan')
G('menu', 'html', 'baglanti', 'Menü listesi ve bağlantılar', '''
`nav` içinde sırasız bir liste kur. Üç madde olsun ve her maddede bir bağlantı bulunsun: **Ana Sayfa** (`#`), **Ürünler** (`#urunler`), **Harita** (`https://maps.google.com`).
Harita yeni sekmede açılsın. Listenin altına `id`’si `urunler` olan bir `section` koy, içine `h2` yaz.''',
  [('sayi', dict(s='nav ul > li > a', n=3), '`nav` > `ul` > `li` > `a`, 3 tane'), ('metin', dict(s='nav a[href="#"]', y='Ana Sayfa')), ('metin', dict(s='nav a[href="#urunler"]', y='Ürünler'), 'Ürünler `#urunler` adresine gidiyor'), ('nitelik', dict(s='nav a[href^="http"]', a='target', v='_blank'), 'Harita yeni sekmede açılıyor'), ('sayi', dict(s='section#urunler h2', n=1), '`section id="urunler"` ve içinde `h2`')],
  ['Madde kalıbı: `<li><a href="#">Ana Sayfa</a></li>`', 'Yeni sekme: `target="_blank"`.', '`href="#urunler"` sayfada `id="urunler"` olan yere kaydırır.'],
  h=sayfa('''
    <nav>
        <ul>
            <li><a href="#">Ana Sayfa</a></li>
            <li><a href="#urunler">Ürünler</a></li>
            <li><a href="https://maps.google.com" target="_blank">Harita</a></li>
        </ul>
    </nav>
    <section id="urunler">
        <h2>Ürünler</h2>
    </section>'''), bh=sayfa('\n    <!-- buraya yaz -->\n'), ac='html', tek='html', en=700)
G('semantik', 'html', 'baglanti', 'Semantik iskelet', '''
Hazır CSS dosyası etiketleri boyuyor. Sen yalnız HTML’i yaz: sırayla `header`, `nav`, `main` ve `footer`. `main` içinde `section` ve onun yanında `aside` olsun, `section` içinde bir `article` bulunsun.
Her kutunun içine kendi adını yaz.''',
  [('etiket', dict(l=['header', 'nav', 'main', 'footer'])), ('sayi', dict(s='main > section', n=1), '`section`, `main` içinde'), ('sayi', dict(s='main > aside', n=1), '`aside`, `main` içinde'), ('sayi', dict(s='section article', n=1), '`article`, `section` içinde'), ('sayi', dict(s='header ~ nav ~ main ~ footer', n=1), 'Sıra: header, nav, main, footer')],
  ['Önce dört dış kutuyu alt alta yaz, sonra `main`’in içini doldur.', '`article`, `section`’ın içinde; `aside`, `section`’ın kardeşi.'],
  h=sayfa('''
    <header>header</header>
    <nav>nav</nav>
    <main>
        <section>
            section
            <article>article</article>
        </section>
        <aside>aside</aside>
    </main>
    <footer>footer</footer>'''), c='header, nav, section, article, aside, footer {\n    margin: 8px;\n    padding: 16px;\n    border: 2px solid #a0622d;\n    border-radius: 8px;\n}\nmain {\n    display: flex;\n}\nsection {\n    flex-grow: 1;\n}\narticle {\n    height: 90px;\n}\naside {\n    width: 180px;\n}',
  bh=sayfa('\n    <!-- buraya yaz -->\n'), bc='header, nav, section, article, aside, footer {\n    margin: 8px;\n    padding: 16px;\n    border: 2px solid #a0622d;\n    border-radius: 8px;\n}\nmain {\n    display: flex;\n}\nsection {\n    flex-grow: 1;\n}\narticle {\n    height: 90px;\n}\naside {\n    width: 180px;\n}', ac='html', en=700)
G('tablo', 'html', 'tabloform', 'Fiyat tablosu', '''
Üç sütunlu bir tablo yap. İlk satır bütün tabloyu kaplayan **Fiyat Listesi** başlığı, ikinci satır **Ürün, Gramaj, Fiyat** başlıkları olsun.
Altına iki ürün satırı ekle: Kruvasan, 80 g, 56 TL ve Simit, 100 g, 20 TL.''',
  [('sayi', dict(s='table tr', n=4), '4 satır'), ('nitelik', dict(s='tr:first-child th', a='colspan', v='3'), 'İlk hücre 3 sütunu birleştiriyor'), ('tabloBaslik', dict(l=['Ürün', 'Gramaj', 'Fiyat'])), ('sayi', dict(s='table td', n=6), '6 veri hücresi (`<td>`)')],
  ['Satır `<tr>`, başlık hücresi `<th>`, veri hücresi `<td>`.', 'Yan yana hücre birleştirme: `<th colspan="3">Fiyat Listesi</th>`. O satırda başka hücre olmaz.'],
  h=sayfa('''
    <table>
        <tr>
            <th colspan="3">Fiyat Listesi</th>
        </tr>
        <tr>
            <th>Ürün</th>
            <th>Gramaj</th>
            <th>Fiyat</th>
        </tr>
        <tr>
            <td>Kruvasan</td>
            <td>80 g</td>
            <td>56 TL</td>
        </tr>
        <tr>
            <td>Simit</td>
            <td>100 g</td>
            <td>20 TL</td>
        </tr>
    </table>'''), c='table {\n    width: 100%;\n    border-collapse: collapse;\n}\nth, td {\n    padding: 10px;\n    border: 1px solid #999;\n}', bh=sayfa('\n    <!-- buraya yaz -->\n'), bc='table {\n    width: 100%;\n    border-collapse: collapse;\n}\nth, td {\n    padding: 10px;\n    border: 1px solid #999;\n}', ac='html', en=600)
G('form', 'html', 'tabloform', 'Sipariş formu', '''
Bir sipariş formu yaz: **Adınız** (metin), **Şifre**, **Teslim tarihi**, **Ürün** (açılır liste, 3 seçenek), **Boy** (Küçük / Büyük, yalnız biri seçilebilsin), **Not** (geniş yazı alanı) ve **Gönder** butonu.
Ad, şifre, tarih, ürün ve not alanlarının `label`’ı tıklanınca alan seçilsin. Form bilgileri adreste görünmeden gönderilsin.''',
  [('nitelik', dict(s='form', a='method', v='post', yok='Bilgiler adreste görünmesin: `method="post"`.'), 'Form `post` ile gönderiliyor'), ('formAlan', dict(l=['input[type=text]', 'input[type=password]', 'input[type=date]', 'select', 'textarea'])), ('sayi', dict(s='select option', n=3), 'Listede 3 seçenek'), ('formEtiket', dict(n=5)), ('sayi', dict(s='input[type=radio][name]:not([name=""])', n=2), '2 radyo butonu, `name` yazılı'), ('kaynak', dict(re='type="radio"[^>]*name="([^"]+)"[\\s\\S]*type="radio"[^>]*name="\\1"|name="([^"]+)"[^>]*type="radio"[\\s\\S]*name="\\2"[^>]*type="radio"', yok='İki radyo butonunun `name` değeri aynı olmalı; yoksa ikisi birden seçilir.'), 'Radyo butonlarının `name` değeri aynı'), ('formGonder', {})],
  ['`<label for="ad">` ile `<input id="ad">` aynı adı taşırsa birbirine bağlanır.', 'Radyo: `<input type="radio" id="k" name="boy">` ve ikincisi de `name="boy"`.', 'Açılır liste: `<select id="urun"><option>Kruvasan</option>…</select>`'],
  h=sayfa('''
    <form action="#" method="post">
        <label for="ad">Adınız:</label>
        <input type="text" id="ad">

        <label for="sifre">Şifre:</label>
        <input type="password" id="sifre">

        <label for="tarih">Teslim tarihi:</label>
        <input type="date" id="tarih">

        <label for="urun">Ürün:</label>
        <select id="urun">
            <option>Kruvasan</option>
            <option>San Sebastian</option>
            <option>Filtre Kahve</option>
        </select>

        <p>Boy:</p>
        <input type="radio" id="kucuk" name="boy">
        <label for="kucuk">Küçük</label>
        <input type="radio" id="buyuk" name="boy">
        <label for="buyuk">Büyük</label>

        <label for="not">Not:</label>
        <textarea id="not" rows="4" cols="30"></textarea>

        <input type="submit" value="Gönder">
    </form>'''), bh=sayfa('\n    <!-- buraya yaz -->\n'), c='body {\n    font-family: Arial, sans-serif;\n    margin: 20px;\n}\ninput, select, textarea {\n    margin: 6px 10px 12px 0;\n    padding: 6px;\n}', bc='body {\n    font-family: Arial, sans-serif;\n    margin: 20px;\n}\ninput, select, textarea {\n    margin: 6px 10px 12px 0;\n    padding: 6px;\n}', ac='html', en=560)

# ---------- CSS temeli ----------
G('secici', 'css', 'css', 'Doğru seçiciyi yaz', '''
HTML hazır, ona dokunma. CSS ile: bütün `h1`’ler **mavi**; `onemli` sınıfı **kırmızı**; `duyuru` kimlikli kutunun arka planı **sarı**; listenin **tek** sıradaki maddeleri **yeşil**; bağlantının üstüne gelince **turuncu** olsun.
Renkler: `blue`, `red`, `yellow`, `green`, `orange`.''',
  [('stil', dict(s='h1', o='color', v='rgb(0, 0, 255)'), '`h1` mavi'), ('stil', dict(s='.onemli', o='color', v='rgb(255, 0, 0)'), '`onemli` sınıfı kırmızı'), ('stil', dict(s='#duyuru', o='backgroundColor', v='rgb(255, 255, 0)'), '`duyuru` arka planı sarı'), ('stil', dict(s='li:nth-child(odd)', o='color', v='rgb(0, 128, 0)'), 'Tek maddeler yeşil'), ('stil', dict(s='li:nth-child(even)', o='color', v='rgb(0, 0, 0)', yok='Çift maddeler boyanmamalı: `li:nth-child(odd)` kullan.'), 'Çift maddeler siyah kaldı'), ('kaynak', dict(css=1, re=r'a:hover\s*\{[^}]*color\s*:\s*orange', yok='`a:hover { color: orange; }` yok.'), 'Bağlantı üstüne gelince turuncu')],
  ['Etiket: `h1`, sınıf: `.onemli`, kimlik: `#duyuru`.', 'Tek sıradakiler: `li:nth-child(odd)`.', 'Üstüne gelince: `a:hover`.'],
  h=sayfa('''
    <h1>Fırın & Kahve</h1>
    <p>Bugün hava güzel.</p>
    <p class="onemli">Kruvasan bitmek üzere!</p>
    <div id="duyuru">Pazar günü kapalıyız.</div>
    <ul>
        <li>Kruvasan</li>
        <li>Simit</li>
        <li>Kahve</li>
        <li>Çay</li>
    </ul>
    <a href="#">Menüye git</a>'''), c='h1 {\n    color: blue;\n}\n.onemli {\n    color: red;\n}\n#duyuru {\n    background-color: yellow;\n}\nli:nth-child(odd) {\n    color: green;\n}\na:hover {\n    color: orange;\n}', ac='css', en=600)
G('yazi', 'css', 'gorunum', 'Yazı, arka plan ve kenarlık', '''
Duyuru kutusunu CSS ile biçimlendir. Kutunun arka planı `#faebd7`, kenarlığı 3px kesikli (`dashed`) ve `#a0622d`, köşeleri 15px yuvarlak olsun.
Başlık ortada, 32px ve `#3b2314`; paragraf iki yana yaslı (`justify`); bağlantının altı çizili olmasın.''',
  [('stil', dict(s='.kutu', o='backgroundColor', v=rgb('#faebd7')), 'Arka plan rengi'), ('stil', dict(s='.kutu', o='borderTopStyle', v='dashed'), 'Kesikli kenarlık'), ('stil', dict(s='.kutu', o='borderTopWidth', v=3), 'Kenarlık 3px'), ('stil', dict(s='.kutu', o='borderTopLeftRadius', v=15), 'Köşeler 15px yuvarlak'), ('stil', dict(s='h2', o='textAlign', v='center'), 'Başlık ortada'), ('stil', dict(s='h2', o='fontSize', v=32), 'Başlık 32px'), ('stil', dict(s='p', o='textAlign', v='justify'), 'Paragraf iki yana yaslı'), ('stil', dict(s='a', o='textDecorationLine', v='none', yok='`text-decoration: none` yok.'), 'Bağlantı çizgisiz')],
  ['Kenarlık tek satırda: `border: 3px dashed #a0622d;`', 'Köşe: `border-radius`, hizalama: `text-align`, alt çizgi: `text-decoration`.'],
  h=sayfa('''
    <div class="kutu">
        <h2>Hafta Sonu Kampanyası</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</p>
        <a href="#">Ayrıntılar</a>
    </div>'''), c='.kutu {\n    background-color: #faebd7;\n    border: 3px dashed #a0622d;\n    border-radius: 15px;\n    padding: 20px;\n}\nh2 {\n    text-align: center;\n    font-size: 32px;\n    color: #3b2314;\n}\np {\n    text-align: justify;\n}\na {\n    text-decoration: none;\n}', bc='.kutu {\n    padding: 20px;\n}', ac='css', en=600)
G('kutumodeli', 'css', 'kutu', 'Kutu modeli: 300px gerçekten 300px olsun', '''
İki kutu var. İkisi de ekranda **tam 300 × 150px** yer kaplasın; içlerinde 20px `padding`, çevrelerinde 10px `solid black` kenarlık olsun. Aralarında 30px boşluk bırak.
İpucu: padding ve kenarlık genişliğe eklenmesin.''',
  [('boyut', dict(s='#bir', w=300, h=150)), ('boyut', dict(s='#iki', w=300, h=150)), ('stil', dict(s='.kutu', o='paddingLeft', v=20), 'Padding 20px'), ('stil', dict(s='.kutu', o='borderLeftWidth', v=10), 'Kenarlık 10px'), ('stil', dict(s='.kutu', o='boxSizing', v='border-box'), '`box-sizing: border-box`'), ('stil', dict(s='#bir', o='marginBottom', v=30), 'Alttaki boşluk 30px')],
  ['Varsayılan `content-box`: 300 + 20 + 20 + 10 + 10 = 360px olur.', '`box-sizing: border-box` yazınca padding ve kenarlık 300px’in içinde kalır.'],
  h=sayfa('    <div class="kutu" id="bir">Birinci kutu</div>\n    <div class="kutu" id="iki">İkinci kutu</div>'), c='.kutu {\n    width: 300px;\n    height: 150px;\n    padding: 20px;\n    border: 10px solid black;\n    background-color: #faebd7;\n    box-sizing: border-box;\n}\n#bir {\n    margin-bottom: 30px;\n}', bc='.kutu {\n    width: 300px;\n    height: 150px;\n    background-color: #faebd7;\n}', ac='css', en=600, olcu=[dict(s='#bir', t='wh', r=3), dict(s='#iki', t='wh', r=3)])
G('gecis', 'css', 'hareket', 'Buton: üstüne gelince yavaşça değişsin', '''
`.buton` bağlantısını butona çevir: arka planı `#cdb67c`, iç boşluğu 12px 24px, köşeleri 30px yuvarlak, alt çizgisi yok.
Üstüne gelince arka planı `#a0622d` olsun ve biraz büyüsün. Değişim **0.5 saniyede** yumuşak gerçekleşsin.''',
  [('stil', dict(s='.buton', o='backgroundColor', v=rgb('#cdb67c')), 'Buton rengi'), ('stil', dict(s='.buton', o='paddingLeft', v=24), 'İç boşluk'), ('stil', dict(s='.buton', o='borderTopLeftRadius', v=30), 'Yuvarlak köşe'), ('stil', dict(s='.buton', o='transitionDuration', v='0.5s', yok='`.buton` için `transition: 0.5s` yok.'), 'Geçiş 0.5 saniye'), ('stil', dict(s='.buton', o='display', v=['inline-block', 'block', 'flex'], yok='`transform` inline öğede çalışmaz: `display: inline-block` ver.'), '`display: inline-block`'), ('kaynak', dict(css=1, re=r'\.buton:hover\s*\{[^}]*background', yok='`.buton:hover` içinde arka plan rengi yok.'), 'Üstüne gelince renk değişiyor'), ('kaynak', dict(css=1, re=r':hover\s*\{[^}]*transform\s*:\s*scale\(', yok='`.buton:hover` içinde `transform: scale(1.1)` yok.'), 'Üstüne gelince büyüyor')],
  ['`transition` butonun kendisine yazılır, `:hover` kısmına değil.', 'Büyütme: `transform: scale(1.1);`', '`a` satır içi bir etikettir; `transform` çalışsın diye `display: inline-block` ver.'],
  h=sayfa('    <a href="#" class="buton">Menüyü İncele</a>'), c='body {\n    margin: 40px;\n    font-family: Arial, sans-serif;\n}\n.buton {\n    display: inline-block;\n    padding: 12px 24px;\n    border-radius: 30px;\n    background-color: #cdb67c;\n    color: #3b2314;\n    text-decoration: none;\n    transition: 0.5s;\n}\n.buton:hover {\n    background-color: #a0622d;\n    transform: scale(1.1);\n}', bc='body {\n    margin: 40px;\n    font-family: Arial, sans-serif;\n}', ac='css', en=420)

# ---------- Şablonun parçaları ----------
G('navbar', 'parca', 'flex', '1. Navbar ve menü', '''
Şablonun en üstündeki çubuğu yaz: 70px yüksek, sayfanın tam genişliğinde, yanlardan %10 boşluklu. Site adı solda, üç menü bağlantısı sağda.
Bağlantıların altı çizili olmasın, liste noktaları görünmesin; `aktif` bağlantı turuncu ve altı çizgili olsun.''',
  [('barBoy', dict(h=70)), ('barDuzen', dict(ad='Fırın & Kahve')), ('barLink', dict(n=3)), ('stil', dict(s='nav', o='backgroundColor', v=rgb(F['nav'])), 'Navbar rengi'), ('stil', dict(s='.aktif', o='color', v=rgb(F['vurgu'])), 'Aktif bağlantı turuncu')],
  ['Önce sıfırla: `* { margin: 0; padding: 0; box-sizing: border-box; }`', 'Site adı ile menüyü iki uca aç: `nav { display: flex; justify-content: space-between; align-items: center; }`', 'Menü maddeleri de yan yana gelmeli: `.menu { display: flex; list-style: none; gap: 24px; }`'],
  h=sayfa(NAV), c=SIFIR + 'body {\n    font-family: Arial, sans-serif;\n}\n' + NAVCSS, ac='css', renk=[('Navbar', 'nav'), ('Aktif bağlantı', 'vurgu')], olcu=[dict(s='nav', t='h', yer='sol'), dict(s='body', t='w', yer='ust')])
BAN = '''
    <header class="banner">
        <div class="banner-yazi">
            <h1>Günlük ve Taze</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <a href="#" class="buton">Menüyü İncele</a>
        </div>
    </header>
'''
BANCSS = '''.banner {
    height: 450px;
    padding: 0 10%;
    background-image: url(kapak.svg);
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
}
.banner-yazi {
    width: 500px;
    color: white;
}
.banner h1 {
    font-size: 48px;
    margin-bottom: 14px;
}
.banner p {
    line-height: 1.5;
    margin-bottom: 24px;
}
.buton {
    display: inline-block;
    padding: 12px 24px;
    border-radius: 30px;
    background-color: #cdb67c;
    color: #3b2314;
    text-decoration: none;
}
'''
G('banner', 'parca', 'gorunum', '2. Banner', '''
450px yüksekliğinde, sayfayı boydan boya kaplayan banner’ı yaz. Arka planında `kapak.svg` zemini tamamen kaplasın.
Yazılar 500px genişliğinde bir kutuda, solda ve dikeyde ortada dursun; altında yuvarlak köşeli buton olsun.''',
  [('bannerBoy', dict(y='Günlük ve Taze', h=450)), ('bannerResim', dict(y='Günlük ve Taze', d='kapak.svg')), ('bannerKutu', dict(y='Günlük ve Taze', w=500, h=450)), ('stil', dict(s='.banner', o='alignItems', v='center', yok='Yazı dikeyde ortada değil: `display: flex; align-items: center`.'), 'Yazı dikeyde ortada'), ('buton', dict(y='Menüyü İncele'))],
  ['Arka plan üçlüsü: `background-image: url(kapak.svg);` `background-size: cover;` `background-position: center;`', 'Dikeyde ortalama: `.banner { display: flex; align-items: center; }`', 'Yazı rengini beyaz yapmayı unutma, zemin koyu.'],
  h=sayfa(BAN), c=SIFIR + 'body {\n    font-family: Arial, sans-serif;\n}\n' + BANCSS, bc=SIFIR + 'body {\n    font-family: Arial, sans-serif;\n}', ac='css', resim='kapak', renk=[('Buton', 'buton'), ('Buton yazısı', 'nav')], olcu=[dict(s='.banner', t='h', yer='sol'), dict(s='.banner-yazi', t='w', r=2)])
G('kart', 'parca', 'kutu', '3. Tek kart', '''
Tek bir ürün kartı yap: 280 × 300px, beyaz, köşeleri 12px yuvarlak. Resim kartın üst kısmını boydan boya kaplasın ve 200px yüksek olsun; köşelerden taşmasın.
Resmin altında ürün adı ve kısa açıklama, kenarlardan biraz içeride dursun.''',
  [('boyut', dict(s='.kart', w=280, h=300)), ('stil', dict(s='.kart', o='borderTopLeftRadius', v=12), 'Köşeler 12px yuvarlak'), ('stil', dict(s='.kart', o='overflowX', v=['hidden', 'clip'], yok='Resmin köşeleri karttan taşıyor: `overflow: hidden` ver.'), 'Resim köşelerden taşmıyor'), ('boyut', dict(s='.kart img', w=280, h=200)), ('stil', dict(s='.kart', o='backgroundColor', v='rgb(255, 255, 255)'), 'Kart beyaz'), ('kaynak', dict(css=1, re=r'padding\s*:\s*[1-9]|padding-(left|top)\s*:\s*[1-9]', yok='Yazı kartın kenarına yapışık: yazı kutusuna `padding` ver.'), 'Yazıda iç boşluk')],
  ['Resim: `width: 100%; height: 200px; object-fit: cover;`', 'Yuvarlak köşeyi resme de uygulatmak için karta `overflow: hidden`.', 'Padding’i karta değil, yazıları saran kutuya ver; yoksa resim de içeri çekilir.'],
  h=sayfa(kart(URUN[0], False)), c=GOVDE + '.kart {\n    width: 280px;\n    height: 300px;\n    margin: 30px auto;\n    background-color: white;\n    border-radius: 12px;\n    overflow: hidden;\n}\n.kart img {\n    display: block;\n    width: 100%;\n    height: 200px;\n    object-fit: cover;\n}\n.kart-yazi {\n    padding: 16px;\n}\n.kart-yazi p {\n    font-size: 13px;\n    margin-top: 6px;\n}', bc=GOVDE, ac='css', en=600, resim='kruvasan', olcu=[dict(s='.kart', t='wh', r=3)])
G('fiyat', 'parca', 'konum', '4. Resmin üstündeki fiyat etiketi', '''
Kart hazır. Fiyatı, şablondaki gibi resmin **sağ alt kenarına binen** yuvarlak bir etikete çevir: sağdan 12px içeride, arka planı `#a0622d`, yazısı beyaz.
Etiket karta göre konumlanmalı, sayfaya göre değil.''',
  [('stil', dict(s='.kart', o='position', v='relative', yok='Karta `position: relative` ver.'), 'Kart `position: relative`'), ('etiketYer', dict(y='56 TL', sag=12)), ('stil', dict(s='.fiyat', o='backgroundColor', v=rgb(F['etiket'])), 'Etiket rengi'), ('stil', dict(s='.fiyat', o='color', v='rgb(255, 255, 255)'), 'Yazı beyaz'), ('kaynak', dict(css=1, re=r'\.fiyat\s*\{[^}]*border-radius', yok='Etikete `border-radius` ver.'), 'Yuvarlak köşe')],
  ['Dıştaki kutu `position: relative`, içteki etiket `position: absolute`. Slayttaki ünlemli kural bu.', 'Resim 200px yüksek; etiket yarıya kadar aşağı sarksın diye `top: 186px; right: 12px;`'],
  h=sayfa(kart(URUN[0])), c=GOVDE + '.kart {\n    margin: 30px auto;\n}\n' + KARTCSS, bc=GOVDE + '.kart {\n    width: 280px;\n    height: 300px;\n    margin: 30px auto;\n    background-color: white;\n    border-radius: 12px;\n    overflow: hidden;\n}\n.kart img {\n    display: block;\n    width: 100%;\n    height: 200px;\n    object-fit: cover;\n}\n.kart-yazi {\n    padding: 18px 14px 0;\n}\n.kart-yazi p {\n    font-size: 13px;\n    margin-top: 6px;\n}', ac='css', en=600, resim='kruvasan', renk=[('Etiket', 'etiket')])
G('kartlar', 'parca', 'flex', '5. Üç kart yan yana', '''
Kart bölümünü tamamla: bölümün dolgusu **60px 10%**, başlık ortada; üç kart yan yana, sayfanın ortasında ve araları **20px**.
Kartın kendi biçimi hazır, yalnız `.urunler`, `h2` ve `.kartlar` kurallarını yaz.''',
  [('baslikOrta', dict(y='ÖNE ÇIKAN LEZZETLER')), ('dolgu', dict(y='ÖNE ÇIKAN LEZZETLER', d=60)), ('kart', dict(n=3, w=280, h=300, l=URUN)), ('kartAra', dict(n=3, w=280, h=300, ara=20, l=URUN)), ('stil', dict(s='.kartlar', o='justifyContent', v='center', yok='Kartlar ortada değil: `justify-content: center`.'), 'Kartlar ortada')],
  ['Üstten 60px, yanlardan %10: `padding: 60px 10%;`', 'Kartları saran kutu: `display: flex; justify-content: center; gap: 20px;`'],
  h=sayfa(KARTLAR), c=GOVDE + '.urunler {\n    padding: 60px 10%;\n}\nh2 {\n    text-align: center;\n    margin-bottom: 36px;\n}\n.kartlar {\n    display: flex;\n    justify-content: center;\n    gap: 20px;\n}\n' + KARTCSS, bc=GOVDE + KARTCSS + '\n/* buraya yaz */', ac='css', resim='kruvasan cheesecake kahve', olcu=[dict(s='.urunler', t='pad', y='60px 10%'), dict(s='.kart', t='wh', r=3), dict(s='.kart', t='ara', i=1)])
YAT = '\n    <div class="yataylar">\n' + ''.join(f'''        <div class="yatay">
            <img src="{u[0]}.svg" alt="{u[1]}">
            <div class="yazi">
                <h3>{u[1]}</h3>
                <p>Lorem ipsum dolor sit amet, consectetur.</p>
            </div>
        </div>
''' for u in YATAY) + '    </div>\n'
G('yatay', 'parca', 'flex', '6. İki yatay kart', '''
Şablonun alt sırasındaki geniş kartları yaz: iki kart yan yana, her biri **430 × 180px**, araları **20px**, sayfanın ortasında.
Kartın içinde resim solda (kartın %45’i, tam yükseklikte), yazı sağda dursun.''',
  [('boyut', dict(s='.yatay', w=430, h=180)), ('yatayYan', dict(l=YATAY)), ('yatayAra', dict(l=YATAY, ara=20)), ('yatayResim', dict(l=YATAY)), ('boyut', dict(s='.yatay img', h=180), 'Resim kartın tam yüksekliğinde')],
  ['Burada iki ayrı flex var: `.yataylar` kartları, `.yatay` ise resim ile yazıyı yan yana koyar.', '`.yatay img { width: 45%; height: 100%; object-fit: cover; }`'],
  h=sayfa(YAT), c=GOVDE + '.yataylar {\n    display: flex;\n    justify-content: center;\n    gap: 20px;\n    padding: 40px 0;\n}\n.yatay {\n    display: flex;\n    width: 430px;\n    height: 180px;\n    background-color: white;\n    border-radius: 12px;\n    overflow: hidden;\n}\n.yatay img {\n    width: 45%;\n    height: 100%;\n    object-fit: cover;\n}\n.yazi {\n    padding: 20px;\n}\n.yazi p {\n    font-size: 14px;\n    margin-top: 8px;\n}', bc=GOVDE, ac='css', resim='kahvalti tatli', olcu=[dict(s='.yatay', t='wh', r=3), dict(s='.yatay', t='ara', i=0)])
FOOT = '''
    <footer>
        <div>
            <h4>Adres</h4>
            <p>Çarşı Caddesi No: 12</p>
        </div>
        <div>
            <h4>Telefon</h4>
            <p>(026) 323 4553</p>
        </div>
        <div>
            <h4>Açılış–Kapanış</h4>
            <p>09:00 – 19:00</p>
        </div>
    </footer>
'''
G('footer', 'parca', 'flex', '7. Footer', '''
Sayfanın altındaki bilgileri **hem HTML hem CSS** olarak yaz: `footer` içinde üç sütun olsun: **Adres**, **Telefon**, **Açılış–Kapanış**. Her sütunda küçük başlık (`h4`) ve altında bilgi bulunsun.
Footer 90px yüksek, sayfa genişliğinde, zemini `#1c1c24`, yazısı beyaz.''',
  [('footerBoy', dict(h=90)), ('footerSutun', dict(n=3)), ('sayi', dict(s='footer h4', n=3), '3 küçük başlık (`h4`)'), ('metin', dict(s='footer', y='Telefon'), 'Telefon sütunu'), ('stil', dict(s='footer', o='backgroundColor', v=rgb(F['footer'])), 'Footer rengi'), ('stil', dict(s='footer', o='color', v='rgb(255, 255, 255)'), 'Yazı beyaz')],
  ['Her sütun bir `div`: içinde `h4` ve `p`.', '`footer { display: flex; justify-content: space-between; align-items: center; }`', 'Yükseklik 90px’i geçiyorsa yazı boyutunu küçült, `margin` ve `padding`’i sıfırla.'],
  h=sayfa(FOOT), c=SIFIR + 'body {\n    font-family: Arial, sans-serif;\n}\nfooter {\n    height: 90px;\n    padding: 0 10%;\n    background-color: #1c1c24;\n    color: white;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\nfooter h4 {\n    font-size: 15px;\n    margin-bottom: 6px;\n}\nfooter p {\n    font-size: 13px;\n}', bh=sayfa('\n    <!-- buraya yaz -->\n'), bc=SIFIR + 'body {\n    font-family: Arial, sans-serif;\n}', ac='html', renk=[('Footer', 'footer')], olcu=[dict(s='footer', t='h', yer='sol')])
YAN = '''
    <section class="icerik">
        <article>
            <h2>Fırınımızın Hikâyesi</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </article>
        <aside>
            <h3>Kategoriler</h3>
            <ul>
                <li><a href="#">Ekmekler</a></li>
                <li><a href="#">Tatlılar</a></li>
                <li><a href="#">Kahveler</a></li>
            </ul>
        </aside>
    </section>
'''
G('yanmenu', 'parca', 'flex', '8. Yazı ve yan menü', '''
Şablonda yan menü (sidebar) çıkarsa: yazı solda kalan yeri doldursun, `aside` sağda **280px** genişlikte dursun. Aralarında 30px boşluk, bölümün dolgusu 40px 10% olsun.
Yan menünün zemini beyaz, iç boşluğu 20px.''',
  [('asideYan', {}), ('genislik', dict(s='aside', w=280, ad='Yan menü')), ('stil', dict(s='.icerik', o='columnGap', v=30), 'Aralarında 30px'), ('dolgu', dict(y='Fırınımızın Hikâyesi', d=40)), ('stil', dict(s='aside', o='paddingLeft', v=20), 'Yan menüde 20px iç boşluk')],
  ['Saran kutu: `display: flex; gap: 30px;`', 'Yazıya `flex-grow: 1` ver; kalan yeri o doldurur.', 'Yan menü daralıyorsa `flex-shrink: 0` ekle.'],
  h=sayfa(YAN), c=GOVDE + '.icerik {\n    display: flex;\n    gap: 30px;\n    padding: 40px 10%;\n}\narticle {\n    flex-grow: 1;\n}\narticle p {\n    margin-top: 12px;\n    line-height: 1.6;\n}\naside {\n    flex-shrink: 0;\n    width: 280px;\n    padding: 20px;\n    background-color: white;\n    border-radius: 12px;\n}\naside ul {\n    margin: 12px 0 0 20px;\n}', bc=GOVDE, ac='css', olcu=[dict(s='.icerik', t='pad', y='40px 10%'), dict(s='aside', t='w', r=2)])

# ---------- Telefon ----------
G('telnavbar', 'tel', 'responsive', 'Navbar telefona sığsın', '''
Navbar bilgisayarda hazır. 768px ve altındaki ekranlarda site adı üstte, menü onun altında ve ikisi de ortada olsun; çubuk içeriği kadar uzasın.
Menü bağlantıları telefonda da görünmeli. Yalnız `@media` bölümünü yaz.''',
  [('telMedya', {}), ('barBoy', dict(h=70)), ('stil', dict(s='nav', o='flexDirection', v='column', tel=1, yok='Telefonda `nav` için `flex-direction: column` yok.'), 'Telefonda site adı üstte, menü altta'), ('telMenu', dict(n=3)), ('telTasma', dict(az=10))],
  ['`@media screen and (max-width: 768px) { … }` dosyanın **en sonuna** yazılır.', 'Alt alta: `flex-direction: column;` İçeriği kadar uzasın: `height: auto;`', 'Parantezlere dikkat: `@media` kendi `{ }` çiftini ister, içindeki kural da kendi çiftini.'],
  h=sayfa(NAV), c=SIFIR + 'body {\n    font-family: Arial, sans-serif;\n}\n' + NAVCSS + '\n@media screen and (max-width: 768px) {\n    nav {\n        flex-direction: column;\n        height: auto;\n        gap: 12px;\n        padding: 16px 5%;\n    }\n}', bc=SIFIR + 'body {\n    font-family: Arial, sans-serif;\n}\n' + NAVCSS + '\n/* telefon kuralını buraya yaz */', ac='css', tel=1)
G('telkart', 'tel', 'responsive', 'Kartlar alt alta gelsin', '''
Üç kart bilgisayarda yan yana duruyor, telefonda ise sıkışıyor. 768px ve altında kartlar alt alta gelsin ve bölümün tam genişliğini kaplasın; yan boşluk %5 olsun.''',
  [('telMedya', {}), ('kart', dict(n=3, w=280, h=300, l=URUN), 'Bilgisayarda 3 kart 280 × 300px kaldı'), ('telKart', dict(l=URUN)), ('stil', dict(s='.kart', o='width', v=337, tel=1, yok='Telefonda kart bölümü doldurmuyor: `.kart { width: 100%; }`.'), 'Kart telefonda tam genişlikte'), ('telTasma', {})],
  ['`.kartlar { flex-direction: column; }`', '`.kart { width: 100%; }` ve `.urunler { padding: 40px 5%; }`'],
  h=sayfa(KARTLAR), c=GOVDE + '.urunler {\n    padding: 60px 10%;\n}\nh2 {\n    text-align: center;\n    margin-bottom: 36px;\n}\n.kartlar {\n    display: flex;\n    justify-content: center;\n    gap: 20px;\n}\n' + KARTCSS + '\n@media screen and (max-width: 768px) {\n    .urunler {\n        padding: 40px 5%;\n    }\n    .kartlar {\n        flex-direction: column;\n    }\n    .kart {\n        width: 100%;\n    }\n}', bc=GOVDE + '.urunler {\n    padding: 60px 10%;\n}\nh2 {\n    text-align: center;\n    margin-bottom: 36px;\n}\n.kartlar {\n    display: flex;\n    justify-content: center;\n    gap: 20px;\n}\n' + KARTCSS + '\n/* telefon kuralını buraya yaz */', ac='css', resim='kruvasan cheesecake kahve', tel=1)
G('teltasma', 'tel', 'responsive', 'Sağa kayan sayfayı düzelt', '''
Bu sayfa bilgisayarda düzgün, telefonda ise sağa kayıyor. Nedenleri: sabit genişlikli yazı kutusu, geniş resim ve yan yana kalan footer.
Bilgisayar görünümünü bozmadan telefonda taşmayı bitir. Banner yazısı telefonda ekranı aşmasın, footer sütunları alt alta gelsin.''',
  [('telMedya', {}), ('telTasma', {}), ('bannerKutu', dict(y='Günlük ve Taze', w=500, h=450), 'Bilgisayarda yazı kutusu 500px kaldı'), ('boyut', dict(s='.foto', w=600), 'Bilgisayarda resim 600px kaldı'), ('yan', dict(s='footer div', n=3, alt=1, tel=1), 'Telefonda footer sütunları alt alta'), ('yan', dict(s='footer div', n=3), 'Bilgisayarda footer yan yana kaldı')],
  ['Üst çubuktan **Telefon**’a geç ve hangi kutunun dışarı çıktığına bak.', 'Sabit `px` genişlikleri telefonda `width: 100%` yap.', 'Footer: `flex-direction: column; height: auto;`'],
  h=sayfa(BAN + '    <img src="kahvalti.svg" alt="Kahvaltı" class="foto">\n' + FOOT), c=GOVDE + BANCSS + '.foto {\n    display: block;\n    width: 600px;\n    margin: 40px auto;\n}\nfooter {\n    height: 90px;\n    padding: 0 10%;\n    background-color: #1c1c24;\n    color: white;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\nfooter div {\n    width: 220px;\n    flex-shrink: 0;\n}\n\n@media screen and (max-width: 768px) {\n    .banner-yazi, .foto {\n        width: 100%;\n    }\n    footer {\n        flex-direction: column;\n        height: auto;\n        gap: 16px;\n        padding: 24px 5%;\n    }\n}',
  bc=GOVDE + BANCSS.replace('    width: 500px;\n', '    width: 500px;\n    flex-shrink: 0;\n') + '.foto {\n    display: block;\n    width: 600px;\n    margin: 40px auto;\n}\nfooter {\n    height: 90px;\n    padding: 0 10%;\n    background-color: #1c1c24;\n    color: white;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\nfooter div {\n    width: 220px;\n    flex-shrink: 0;\n}\n\n/* telefon kuralını buraya yaz */', ac='css', resim='kapak kahvalti', tel=1)

# ---------- Hata avı ----------
G('hatabag', 'hata', 'css', 'CSS neden çalışmıyor?', '''
Sayfa yazıldı ama hiç renk yok. `main.css` doğru; hata **HTML** tarafında. Üç hata var: bağlantı satırı, bir sınıf adı ve kapanmayan bir etiket.
Düzeltince başlık ortada, uyarı kutusu turuncu, alttaki yazı normal kalınlıkta olmalı.''',
  [('cssBagli', {}), ('stil', dict(s='.uyari', o='backgroundColor', v='rgb(255, 165, 0)'), 'Uyarı kutusu turuncu'), ('stil', dict(s='h1', o='textAlign', v='center'), 'Başlık ortada'), ('stil', dict(s='.alt', o='fontWeight', v='400', yok='Alttaki yazı hâlâ kalın: `<b>` etiketi kapanmamış.'), 'Alttaki yazı kalın değil')],
  ['`<link>` satırına bak: `rel` ne olmalı, dosyanın adı ne?', 'CSS’te `.uyari` yazıyor; HTML’deki sınıf adı aynı mı? Türkçe harf kullanma.', '`<b>` açılmış ama kapanmış mı?'],
  h=sayfa('''
    <h1>Fırın & Kahve</h1>
    <div class="uyari">Bugün <b>son gün</b>!</div>
    <p class="alt">Yarın yeni ürünler geliyor.</p>'''), c='h1 {\n    text-align: center;\n}\n.uyari {\n    padding: 20px;\n    background-color: orange;\n}\n.alt {\n    color: gray;\n}',
  bh=sayfa('''
    <h1>Fırın & Kahve</h1>
    <div class="uyarı">Bugün <b>son gün!</div>
    <p class="alt">Yarın yeni ürünler geliyor.</p>''', link='    <link href="style.css">\n'), bc='h1 {\n    text-align: center;\n}\n.uyari {\n    padding: 20px;\n    background-color: orange;\n}\n.alt {\n    color: gray;\n}', ac='html', en=600)
G('hatacss', 'hata', 'css', 'Bozuk CSS’i onar', '''
HTML doğru, hatalar `main.css` içinde. Dört hata var: yanlış seçici işareti, unutulan noktalı virgül, kapanmayan süslü parantez ve yanlış yazılmış bir özellik.
Düzeltince kutu 300px geniş ve sarı, başlık kırmızı, paragraf ortada olmalı.''',
  [('stil', dict(s='#kutu', o='backgroundColor', v='rgb(255, 255, 0)'), 'Kutu sarı'), ('boyut', dict(s='#kutu', w=300), 'Kutu 300px geniş'), ('stil', dict(s='h2', o='color', v='rgb(255, 0, 0)'), 'Başlık kırmızı'), ('stil', dict(s='p', o='textAlign', v='center'), 'Paragraf ortada')],
  ['HTML’de `id="kutu"` yazıyor. `id` hangi işaretle seçilir?', 'Her satır `;` ile biter. Eksikse alttaki satır da çalışmaz.', 'Doğru yazım: `background-color`.'],
  h=sayfa('    <div id="kutu">\n        <h2>Duyuru</h2>\n        <p>Pazar günü kapalıyız.</p>\n    </div>'), c='#kutu {\n    width: 300px;\n    background-color: yellow;\n}\nh2 {\n    color: red;\n}\np {\n    text-align: center;\n}', bc='.kutu {\n    width: 300px\n    backgroung-color: yellow;\n}\nh2 {\n    color: red;\n\np {\n    text-align: center;\n}', ac='css', tek='css', en=600)
G('hataflex', 'hata', 'flex', 'Kartlar neden yan yana gelmiyor?', '''
`display: flex` yazılmış ama kartlar hâlâ alt alta. Ayrıca her kart 280px yerine 320px çıkıyor.
İki hatayı düzelt: üç kart 280 × 300px olsun ve aralarında 20px ile yan yana dursun.''',
  [('kart', dict(n=3, w=280, h=300, l=URUN)), ('kartAra', dict(n=3, w=280, h=300, ara=20, l=URUN))],
  ['`display: flex` yan yana gelecek öğelere değil, onları **saran** kutuya yazılır.', '280 + 20 + 20 = 320. Padding genişliğe eklenmiş: `box-sizing: border-box`.'],
  h=sayfa('    <div class="kartlar">\n' + ''.join(kart(u) for u in URUN) + '    </div>'), c='.kartlar {\n    display: flex;\n    gap: 20px;\n}\n.kart {\n    box-sizing: border-box;\n    width: 280px;\n    height: 300px;\n    padding: 20px;\n    background-color: #faebd7;\n}\n.kart img {\n    width: 100%;\n    height: 130px;\n    object-fit: cover;\n}', bc='.kart {\n    display: flex;\n    gap: 20px;\n    width: 280px;\n    height: 300px;\n    padding: 20px;\n    background-color: #faebd7;\n}\n.kart img {\n    width: 100%;\n    height: 130px;\n    object-fit: cover;\n}', ac='css', tek='css', resim='kruvasan cheesecake kahve')
