/* MBP191 sınav şablonları: tema + ölçülerden şablonun kodunu, ölçü çizgilerini, denetim kurallarını ve puanlamayı üretir.
   Hazır denemeler ve "Rastgele şablon" aynı üreticiyi kullanır. Tarayıcıda window.Sablon, Node'da require. */
(function (kok) {
  'use strict';
  var LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', KISA = 'Lorem ipsum dolor sit amet, consectetur.';

  // urun: [resim, ad, fiyat]; yatay: [resim, ad, fiyat]; renk: şablondaki renkler
  var TEMA = {
    firin: { ad: 'Fırın & Kahve', menu: ['Ana Sayfa', 'Ürünler', 'İletişim'], h1: 'Günlük ve Taze', p: LOREM, buton: 'Menüyü İncele', baslik: 'ÖNE ÇIKAN LEZZETLER',
      urun: [['kruvasan', 'Kruvasan', '56 TL'], ['cheesecake', 'San Sebastian', '143 TL'], ['kahve', 'Filtre Kahve', '56 TL'], ['simit', 'Simit', '20 TL']],
      yatay: [['kahvalti', 'Kahve & Kruvasan', '160 TL'], ['tatli', 'Tatlı & Filtre Kahve', '160 TL']],
      footer: [['Adres', 'Çarşı Caddesi No: 12<br>Merkez'], ['Telefon', '(026) 323 4553'], ['Açılış–Kapanış', '09:00 – 19:00<br>10:00 – 15:00']],
      tablo: ['GÜNÜN MENÜSÜ', ['Saat', 'Ürün', 'Fiyat'], [['08:00', 'Kahvaltı tabağı', '180 TL'], ['12:00', 'Sandviç ve çay', '120 TL'], ['16:00', 'Tatlı ve kahve', '160 TL']]],
      form: ['SİPARİŞ FORMU', 'Ürün', ['Kruvasan', 'San Sebastian', 'Simit']], aside: ['Fırınımızın Hikâyesi', 'Kategoriler', ['Ekmekler', 'Tatlılar', 'Kahveler']],
      renk: { nav: '#3b2314', vurgu: '#e8a04c', zemin: '#faebd7', etiket: '#a0622d', buton: '#cdb67c', butonYazi: '#3b2314', footer: '#1c1c24' } },
    kitap: { ad: 'Kitap Köşesi', menu: ['Ana Sayfa', 'Kitaplar', 'İletişim'], h1: 'Yeni Bir Sayfa Aç', p: LOREM, buton: 'Kitaplara Bak', baslik: 'ÇOK SATANLAR',
      urun: [['roman', 'Aşk Romanı', '210 TL'], ['polisiye', 'Polisiye', '185 TL'], ['siir', 'Şiir Kitabı', '120 TL'], ['cocuk', 'Çocuk Kitabı', '95 TL']],
      yatay: [['set1', 'Roman & Şiir', '300 TL'], ['set2', 'Polisiye & Çocuk', '260 TL']],
      footer: [['Adres', 'Okul Sokak No: 5<br>Merkez'], ['Telefon', '(026) 555 1020'], ['Çalışma Saatleri', '09:00 – 20:00<br>Pazar kapalı']],
      tablo: ['KAMPANYALAR', ['Kitap', 'Eski Fiyat', 'Yeni Fiyat'], [['Aşk Romanı', '260 TL', '210 TL'], ['Polisiye', '230 TL', '185 TL'], ['Şiir Kitabı', '150 TL', '120 TL']]],
      form: ['KİTAP İSTEĞİ', 'Tür', ['Roman', 'Polisiye', 'Şiir']], aside: ['Ayın Kitabı', 'Türler', ['Roman', 'Polisiye', 'Çocuk']],
      renk: { nav: '#1f2d47', vurgu: '#e8c15a', zemin: '#eef2f7', etiket: '#b8433f', buton: '#e8c15a', butonYazi: '#1f2d47', footer: '#131c2b' } },
    saksi: { ad: 'Yeşil Saksı', menu: ['Ana Sayfa', 'Bitkiler', 'İletişim'], h1: 'Evine Doğa Gelsin', p: LOREM, buton: 'Bitkileri Gör', baslik: 'HAFTANIN BİTKİLERİ',
      urun: [['monstera', 'Monstera', '450 TL'], ['kaktus', 'Kaktüs', '120 TL'], ['orkide', 'Orkide', '380 TL'], ['sukulent', 'Sukulent', '75 TL']],
      yatay: [['ikili1', 'Kaktüs & Sukulent', '180 TL'], ['ikili2', 'Monstera & Orkide', '790 TL']],
      footer: [['Adres', 'Bahçe Yolu No: 8<br>Merkez'], ['Telefon', '(026) 444 7080'], ['Çalışma Saatleri', '08:30 – 18:30<br>Pazar kapalı']],
      tablo: ['SULAMA TAKVİMİ', ['Bitki', 'Sulama', 'Işık'], [['Monstera', 'Haftada 1', 'Yarı gölge'], ['Kaktüs', 'Ayda 1', 'Bol güneş'], ['Orkide', '10 günde 1', 'Aydınlık']]],
      form: ['BAKIM SORUSU SOR', 'Bitki', ['Monstera', 'Kaktüs', 'Orkide']], aside: ['Saksı Nasıl Değiştirilir?', 'Bakım Rehberi', ['Sulama', 'Işık', 'Gübre']],
      renk: { nav: '#1f4a33', vurgu: '#b9dd8c', zemin: '#f0f6ea', etiket: '#d0744a', buton: '#b9dd8c', butonYazi: '#1f4a33', footer: '#122118' } },
    rota: { ad: 'Rota Tur', menu: ['Ana Sayfa', 'Turlar', 'İletişim'], h1: 'Yola Çıkma Zamanı', p: LOREM, buton: 'Turları İncele', baslik: 'POPÜLER TURLAR',
      urun: [['kapadokya', 'Kapadokya', '4500 TL'], ['deniz', 'Mavi Tur', '6200 TL'], ['dag', 'Yayla Turu', '3100 TL'], ['kule', 'Şehir Turu', '2400 TL']],
      yatay: [['kapadokya-dag', 'Kapadokya & Yayla', '7000 TL'], ['deniz-kule', 'Mavi Tur & Şehir', '8000 TL']],
      footer: [['Adres', 'İstasyon Meydanı No: 3<br>Merkez'], ['Telefon', '(026) 777 2030'], ['Çalışma Saatleri', '09:00 – 18:00<br>Cumartesi 10:00 – 14:00']],
      tablo: ['TUR TARİHLERİ', ['Tur', 'Kalkış', 'Süre'], [['Kapadokya', '12 Mayıs', '3 gün'], ['Mavi Tur', '20 Haziran', '5 gün'], ['Yayla Turu', '4 Temmuz', '2 gün']]],
      form: ['REZERVASYON', 'Tur', ['Kapadokya', 'Mavi Tur', 'Yayla Turu']], aside: ['Neden Rota Tur?', 'Bölgeler', ['İç Anadolu', 'Ege', 'Karadeniz']],
      renk: { nav: '#12384a', vurgu: '#ffd45e', zemin: '#eaf4f8', etiket: '#e5533d', buton: '#ffd45e', butonYazi: '#12384a', footer: '#0c2230' } },
    pati: { ad: 'Pati Dostu', menu: ['Ana Sayfa', 'Hizmetler', 'İletişim'], h1: 'Dostların Bize Emanet', p: LOREM, buton: 'Randevu Al', baslik: 'HİZMETLERİMİZ',
      urun: [['kopek', 'Köpek Bakımı', '600 TL'], ['kedi', 'Kedi Bakımı', '500 TL'], ['kus', 'Kuş Oteli', '150 TL'], ['tavsan', 'Tavşan Oteli', '200 TL']],
      yatay: [['kopek-kedi', 'Köpek & Kedi Paketi', '950 TL'], ['kus-tavsan', 'Kuş & Tavşan Paketi', '300 TL']],
      footer: [['Adres', 'Park Caddesi No: 21<br>Merkez'], ['Telefon', '(026) 333 9090'], ['Çalışma Saatleri', '09:00 – 19:00<br>Acil: 24 saat']],
      tablo: ['AŞI TAKVİMİ', ['Hayvan', 'Aşı', 'Ne Zaman?'], [['Köpek', 'Karma aşı', '8 haftalık'], ['Kedi', 'Karma aşı', '9 haftalık'], ['Tavşan', 'Kontrol', 'Yılda 1']]],
      form: ['RANDEVU FORMU', 'Dostun', ['Köpek', 'Kedi', 'Kuş']], aside: ['İlk Gün Evde', 'Yazılar', ['Beslenme', 'Tüy bakımı', 'Oyun']],
      renk: { nav: '#5b2f22', vurgu: '#ffc29f', zemin: '#fff3ec', etiket: '#357fb3', buton: '#ffc29f', butonYazi: '#5b2f22', footer: '#2a1916' } },
    spor: { ad: 'Form Spor', menu: ['Ana Sayfa', 'Dersler', 'İletişim'], h1: 'Bugün Başla', p: LOREM, buton: 'Üye Ol', baslik: 'DERSLERİMİZ',
      urun: [['dambil', 'Ağırlık', '900 TL'], ['kettlebell', 'Kettlebell', '750 TL'], ['yoga', 'Yoga', '650 TL'], ['top', 'Pilates', '700 TL']],
      yatay: [['guc', 'Güç Paketi', '1500 TL'], ['esneklik', 'Esneklik Paketi', '1200 TL']],
      footer: [['Adres', 'Stadyum Yolu No: 4<br>Merkez'], ['Telefon', '(026) 222 6060'], ['Çalışma Saatleri', '07:00 – 23:00<br>Pazar 09:00 – 18:00']],
      tablo: ['DERS PROGRAMI', ['Gün', 'Ders', 'Saat'], [['Pazartesi', 'Yoga', '18:00'], ['Çarşamba', 'Pilates', '19:00'], ['Cuma', 'Kettlebell', '20:00']]],
      form: ['ÜYELİK FORMU', 'Ders', ['Ağırlık', 'Yoga', 'Pilates']], aside: ['Isınmadan Başlama', 'Antrenmanlar', ['Bacak', 'Sırt', 'Karın']],
      renk: { nav: '#241f4a', vurgu: '#b8aef5', zemin: '#f2f0fb', etiket: '#c64e74', buton: '#b8aef5', butonYazi: '#241f4a', footer: '#15122b' } }
  };

  // nav, banner, yazi (metin kutusu), ortali, dolgu, n, w, h, ara, alt: yatay|tablo|form|aside, footer
  var DENEME = [
    { id: 'deneme1', ad: 'Deneme 1 · Fırın & Kahve', tema: 'firin', nav: 70, banner: 450, yazi: 500, dolgu: 60, n: 3, w: 280, h: 300, ara: 20, alt: 'yatay', footer: 90, hoca: 1 },
    { id: 'deneme2', ad: 'Deneme 2 · Kitap Köşesi', tema: 'kitap', nav: 80, banner: 400, yazi: 550, dolgu: 50, n: 4, w: 220, h: 280, ara: 20, alt: 'tablo', footer: 100 },
    { id: 'deneme3', ad: 'Deneme 3 · Yeşil Saksı', tema: 'saksi', nav: 60, banner: 500, yazi: 600, ortali: 1, dolgu: 70, n: 3, w: 300, h: 320, ara: 30, alt: 'yatay', footer: 80 },
    { id: 'deneme4', ad: 'Deneme 4 · Rota Tur', tema: 'rota', nav: 70, banner: 480, yazi: 520, dolgu: 60, n: 3, w: 290, h: 340, ara: 25, alt: 'form', footer: 120 },
    { id: 'deneme5', ad: 'Deneme 5 · Pati Dostu', tema: 'pati', nav: 75, banner: 380, yazi: 450, dolgu: 40, n: 4, w: 210, h: 260, ara: 20, alt: 'aside', footer: 90 },
    { id: 'deneme6', ad: 'Deneme 6 · Form Spor', tema: 'spor', nav: 90, banner: 420, yazi: 600, ortali: 1, dolgu: 55, n: 3, w: 260, h: 280, ara: 40, alt: 'tablo', footer: 110 }
  ];
  var ALT = { yatay: '2 yatay kart', tablo: 'Tablo', form: 'Form', aside: 'Yazı ve yan menü' };

  function rastgele(r) { // r: 0–1 arası sayı üreten işlev
    r = r || Math.random; function sec(l) { return l[Math.floor(r() * l.length)]; }
    var n = sec([3, 3, 4]);
    return { id: 'rastgele', ad: 'Rastgele şablon', tema: sec(Object.keys(TEMA)), nav: sec([60, 70, 80, 90]), banner: sec([350, 400, 450, 500]), yazi: sec([450, 500, 550, 600]), ortali: r() < .35 ? 1 : 0, dolgu: sec([40, 50, 60, 70]),
      n: n, w: n === 3 ? sec([260, 280, 300]) : sec([200, 210, 220]), h: n === 3 ? sec([280, 300, 320, 340]) : sec([260, 280, 300]), ara: n === 3 ? sec([20, 25, 30]) : sec([20, 25]), alt: sec(Object.keys(ALT)), footer: sec([80, 90, 100, 110, 120]) };
  }

  function html(p) {
    var t = TEMA[p.tema], a = p.alt, alt = '';
    if (a === 'yatay') alt = '\n        <div class="yataylar">\n' + t.yatay.map(function (y) {
      return '            <div class="yatay">\n                <img src="' + y[0] + '.svg" alt="' + y[1] + '">\n                <div class="kart-yazi">\n                    <h3>' + y[1] + '</h3>\n                    <p>' + KISA + '</p>\n                </div>\n                <span class="fiyat">' + y[2] + '</span>\n            </div>\n';
    }).join('') + '        </div>';
    var son = '';
    if (a === 'tablo') son = '\n    <!-- TABLO -->\n    <section class="bilgi">\n        <h2>' + t.tablo[0] + '</h2>\n        <table>\n            <tr>\n' + t.tablo[1].map(function (x) { return '                <th>' + x + '</th>\n'; }).join('') + '            </tr>\n' +
      t.tablo[2].map(function (r) { return '            <tr>\n' + r.map(function (x) { return '                <td>' + x + '</td>\n'; }).join('') + '            </tr>\n'; }).join('') + '        </table>\n    </section>\n';
    if (a === 'form') son = '\n    <!-- FORM -->\n    <section class="bilgi">\n        <h2>' + t.form[0] + '</h2>\n        <form action="#" method="post">\n            <label for="ad">Adınız:</label>\n            <input type="text" id="ad">\n\n            <label for="tarih">Tarih:</label>\n            <input type="date" id="tarih">\n\n            <label for="secim">' + t.form[1] + ':</label>\n            <select id="secim">\n' +
      t.form[2].map(function (x) { return '                <option>' + x + '</option>\n'; }).join('') + '            </select>\n\n            <label for="mesaj">Mesajınız:</label>\n            <textarea id="mesaj" rows="4"></textarea>\n\n            <input type="submit" value="Gönder" class="buton">\n        </form>\n    </section>\n';
    if (a === 'aside') son = '\n    <!-- YAZI VE YAN MENÜ -->\n    <section class="icerik">\n        <article>\n            <h2>' + t.aside[0] + '</h2>\n            <p>' + LOREM + ' Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>\n            <p>' + LOREM + ' Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>\n        </article>\n        <aside>\n            <h3>' + t.aside[1] + '</h3>\n            <ul>\n' +
      t.aside[2].map(function (x) { return '                <li><a href="#">' + x + '</a></li>\n'; }).join('') + '            </ul>\n        </aside>\n    </section>\n';
    return '<!DOCTYPE html>\n<html lang="tr">\n<head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>' + t.ad + '</title>\n    <link rel="stylesheet" href="main.css">\n</head>\n<body>\n\n' +
      '    <!-- NAVBAR -->\n    <nav>\n        <div class="logo">' + t.ad + '</div>\n        <ul class="menu">\n' + t.menu.map(function (m, i) { return '            <li><a href="' + ['#', '#urunler', '#iletisim'][i] + '"' + (i ? '' : ' class="aktif"') + '>' + m + '</a></li>\n'; }).join('') + '        </ul>\n    </nav>\n\n' +
      '    <!-- BANNER -->\n    <header class="banner">\n        <div class="banner-yazi">\n            <h1>' + t.h1 + '</h1>\n            <p>' + t.p + '</p>\n            <a href="#urunler" class="buton">' + t.buton + '</a>\n        </div>\n    </header>\n\n' +
      '    <!-- KARTLAR -->\n    <section class="urunler" id="urunler">\n        <h2>' + t.baslik + '</h2>\n        <div class="kartlar">\n' + t.urun.slice(0, p.n).map(function (u) {
        return '            <div class="kart">\n                <img src="' + u[0] + '.svg" alt="' + u[1] + '">\n                <span class="fiyat">' + u[2] + '</span>\n                <div class="kart-yazi">\n                    <h3>' + u[1] + '</h3>\n                    <p>' + KISA + '</p>\n                </div>\n            </div>\n';
      }).join('') + '        </div>' + alt + '\n    </section>\n' + son +
      '\n    <!-- FOOTER -->\n    <footer id="iletisim">\n' + t.footer.map(function (f) { return '        <div>\n            <h4>' + f[0] + '</h4>\n            <p>' + f[1] + '</p>\n        </div>\n'; }).join('') + '    </footer>\n\n</body>\n</html>\n';
  }

  function css(p) {
    var r = TEMA[p.tema].renk, a = p.alt, yg = (p.n * p.w + (p.n - 1) * p.ara - p.ara) / 2, k = p.h - 100; // yatay kartlar üstteki sırayla aynı genişlikte
    var s = '* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}\nbody {\n    font-family: Arial, sans-serif;\n    background-color: ' + r.zemin + ';\n}\n\n' +
      '/* NAVBAR */\nnav {\n    height: ' + p.nav + 'px;\n    padding: 0 10%;\n    background-color: ' + r.nav + ';\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\n.logo {\n    color: white;\n    font-size: 24px;\n    font-weight: bold;\n}\n.menu {\n    display: flex;\n    gap: 24px;\n    list-style: none;\n}\n.menu a {\n    color: white;\n    text-decoration: none;\n    padding-bottom: 4px;\n}\n.menu a:hover, .menu .aktif {\n    color: ' + r.vurgu + ';\n    border-bottom: 2px solid ' + r.vurgu + ';\n}\n\n' +
      '/* BANNER */\n.banner {\n    height: ' + p.banner + 'px;\n    padding: 0 10%;\n    background-image: url(' + kapak(p) + ');\n    background-size: cover;\n    background-position: center;\n    display: flex;\n    align-items: center;\n' + (p.ortali ? '    justify-content: center;\n    text-align: center;\n' : '') + '}\n.banner-yazi {\n    width: ' + p.yazi + 'px;\n    color: white;\n}\n.banner h1 {\n    font-size: 48px;\n    margin-bottom: 14px;\n}\n.banner p {\n    font-size: 18px;\n    line-height: 1.5;\n    margin-bottom: 24px;\n}\n.buton {\n    display: inline-block;\n    padding: 12px 24px;\n    border-radius: 30px;\n    background-color: ' + r.buton + ';\n    color: ' + r.butonYazi + ';\n    font-weight: bold;\n    text-decoration: none;\n}\n\n' +
      '/* KARTLAR */\n.urunler {\n    padding: ' + p.dolgu + 'px 10%;\n}\nh2 {\n    text-align: center;\n    font-size: 30px;\n    margin-bottom: 36px;\n}\n.kartlar {\n    display: flex;\n    justify-content: center;\n    gap: ' + p.ara + 'px;\n}\n.kart {\n    position: relative;\n    width: ' + p.w + 'px;\n    height: ' + p.h + 'px;\n    background-color: white;\n    border-radius: 12px;\n    overflow: hidden;\n}\n.kart img {\n    display: block;\n    width: 100%;\n    height: ' + k + 'px;\n    object-fit: cover;\n}\n.fiyat {\n    position: absolute;\n    top: ' + (k - 14) + 'px;\n    right: 12px;\n    padding: 6px 12px;\n    border-radius: 20px;\n    background-color: ' + r.etiket + ';\n    color: white;\n    font-size: 13px;\n    font-weight: bold;\n}\n.kart-yazi {\n    padding: 18px 14px 0;\n}\n.kart-yazi h3 {\n    font-size: 17px;\n    margin-bottom: 6px;\n}\n.kart-yazi p {\n    font-size: 13px;\n    line-height: 1.4;\n    color: #555;\n}\n';
    if (a === 'yatay') s += '\n/* YATAY KARTLAR */\n.yataylar {\n    display: flex;\n    justify-content: center;\n    gap: ' + p.ara + 'px;\n    margin-top: ' + p.ara + 'px;\n}\n.yatay {\n    position: relative;\n    display: flex;\n    width: ' + yg + 'px;\n    height: 180px;\n    background-color: white;\n    border-radius: 12px;\n    overflow: hidden;\n}\n.yatay img {\n    width: 45%;\n    height: 100%;\n    object-fit: cover;\n}\n.yatay .fiyat {\n    top: auto;\n    bottom: 12px;\n}\n';
    if (a === 'tablo') s += '\n/* TABLO */\n.bilgi {\n    padding: 0 10% ' + p.dolgu + 'px;\n}\ntable {\n    width: 100%;\n    border-collapse: collapse;\n    background-color: white;\n}\nth, td {\n    padding: 12px;\n    border: 1px solid #ccc;\n    text-align: left;\n}\nth {\n    background-color: ' + r.nav + ';\n    color: white;\n}\n';
    if (a === 'form') s += '\n/* FORM */\n.bilgi {\n    padding: 0 10% ' + p.dolgu + 'px;\n}\nform {\n    width: 500px;\n    margin: 0 auto;\n}\nlabel {\n    display: block;\n    margin-bottom: 6px;\n}\ninput, select, textarea {\n    width: 100%;\n    padding: 10px;\n    margin-bottom: 16px;\n    border: 1px solid #ccc;\n    border-radius: 6px;\n    font-family: Arial, sans-serif;\n}\nform .buton {\n    width: auto;\n    padding: 12px 24px;\n    margin-bottom: 0;\n    border: none;\n    border-radius: 30px;\n}\n';
    if (a === 'aside') s += '\n/* YAZI VE YAN MENÜ */\n.icerik {\n    display: flex;\n    gap: 30px;\n    padding: 0 10% ' + p.dolgu + 'px;\n}\narticle {\n    flex: 1;\n}\narticle h2 {\n    text-align: left;\n    margin-bottom: 14px;\n}\narticle p {\n    line-height: 1.6;\n    margin-bottom: 12px;\n}\naside {\n    width: 280px;\n    padding: 20px;\n    background-color: white;\n    border-radius: 12px;\n}\naside ul {\n    margin: 12px 0 0 20px;\n}\naside li {\n    margin-bottom: 8px;\n}\naside a {\n    color: ' + r.nav + ';\n}\n';
    s += '\n/* FOOTER */\nfooter {\n    height: ' + p.footer + 'px;\n    padding: 0 10%;\n    background-color: ' + r.footer + ';\n    color: white;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\nfooter h4 {\n    font-size: 14px;\n    margin-bottom: 5px;\n}\nfooter p {\n    font-size: 12px;\n    line-height: 1.4;\n}\n\n' +
      '/* TELEFON */\n@media screen and (max-width: 768px) {\n    nav {\n        height: auto;\n        flex-direction: column;\n        gap: 12px;\n        padding: 16px 5%;\n    }\n    .banner {\n        height: 350px;\n        padding: 0 5%;\n' + (p.ortali ? '' : '        background-position: left;\n') + '    }\n    .banner-yazi {\n        width: 100%;\n    }\n    .banner h1 {\n        font-size: 34px;\n    }\n    .urunler' + (a === 'tablo' || a === 'form' ? ', .bilgi' : a === 'aside' ? ', .icerik' : '') + ' {\n        padding: 40px 5%;\n    }\n    .kartlar' + (a === 'yatay' ? ', .yataylar' : a === 'aside' ? ', .icerik' : '') + ' {\n        flex-direction: column;\n    }\n    .kart' + (a === 'yatay' ? ', .yatay' : a === 'form' ? ', form' : a === 'aside' ? ', aside' : '') + ' {\n        width: 100%;\n    }\n    footer {\n        height: auto;\n        flex-direction: column;\n        gap: 18px;\n        padding: 25px 5%;\n        text-align: center;\n    }\n}\n';
    return s;
  }

  // Ölçü çizgileri: s seçici, t: h yükseklik, w genişlik, wh ikisi, pad üst dolgu, ara iki öğe arası; yer: sol/sag dış kenar, ic içeride
  function olcu(p) {
    var o = [{ s: 'body', t: 'w', yer: 'ust' }, { s: 'nav', t: 'h', yer: 'sol' }, { s: 'nav', t: 'h', yer: 'sag' }, { s: '.banner', t: 'h', yer: 'sol' }, { s: '.banner-yazi', t: 'w', r: 2 },
      { s: '.urunler', t: 'pad', y: p.dolgu + 'px 10%' }, { s: '.kart', t: 'wh', r: 3 }, { s: '.kart', t: 'ara', i: p.alt === 'aside' ? 0 : p.n - 2 }, { s: 'footer', t: 'h', yer: 'sol' }, { s: 'footer', t: 'h', yer: 'sag' }];
    if (p.alt === 'yatay') o.push({ s: '.yatay', t: 'ara', i: 0 });
    if (p.alt === 'form') o.push({ s: 'form', t: 'w', r: 2 });
    if (p.alt === 'aside') o.push({ s: 'aside', t: 'w', r: 2 });
    return o;
  }

  function kural(p) {
    var t = TEMA[p.tema], urun = t.urun.slice(0, p.n), alt = {
      yatay: ['Yatay kartlar', 5, [[2, 'yatayYan', { l: t.yatay }], [1, 'yatayAra', { l: t.yatay, ara: p.ara }], [2, 'yatayResim', { l: t.yatay }]]],
      tablo: ['Tablo', 5, [[2, 'tablo', { sat: 4, sut: 3 }], [2, 'tabloBaslik', { l: t.tablo[1] }], [1, 'tabloStil', {}]]],
      form: ['Form', 5, [[2, 'formAlan', { l: ['input[type=text]', 'input[type=date]', 'select', 'textarea'] }], [1, 'formEtiket', { n: 4 }], [1, 'formGonder', {}], [1, 'genislik', { s: 'form', w: 500, ad: 'Form' }]]],
      aside: ['Yazı ve yan menü', 5, [[2, 'asideYan', {}], [1, 'genislik', { s: 'aside', w: 280, ad: 'Yan menü (`<aside>`)' }], [2, 'asideListe', { n: 3 }]]]
    }[p.alt];
    // Hoca navbar, menü, footer ve telefon uyumundan puan verecek; dağılımı bilinmiyor. O kısımlar 65, kalanı 35 puan.
    return [
      ['HTML iskeleti', 5, [[2, 'iskelet', {}], [2, 'viewport', {}], [1, 'cssBagli', {}]]],
      ['Navbar ve menü', 25, [[4, 'barVar', { ad: t.ad }], [7, 'barBoy', { h: p.nav }], [7, 'barDuzen', { ad: t.ad }], [7, 'barLink', { n: 3 }]]],
      ['Banner', 10, [[3, 'bannerBoy', { y: t.h1, h: p.banner }], [2, 'bannerResim', { y: t.h1, d: kapak(p) }], [3, 'bannerKutu', { y: t.h1, w: p.yazi, h: p.banner, ortali: p.ortali }], [2, 'buton', { y: t.buton }]]],
      ['Kartlar', 15, [[2, 'baslikOrta', { y: t.baslik }], [2, 'dolgu', { y: t.baslik, d: p.dolgu }], [5, 'kart', { n: p.n, w: p.w, h: p.h, l: urun }], [3, 'kartAra', { n: p.n, w: p.w, h: p.h, ara: p.ara, l: urun }], [3, 'kartIc', { l: urun }]]],
      alt,
      ['Footer', 15, [[7, 'footerBoy', { h: p.footer }], [8, 'footerSutun', { n: 3 }]]],
      ['Telefon uyumu', 25, [[5, 'telMedya', {}], [8, 'telTasma', {}], [6, 'telKart', { l: urun }], [6, 'telMenu', { n: 3 }]]]
    ];
  }

  function kapak(p) { return p.ortali ? 'zemin.svg' : 'kapak.svg'; } // yazı ortadaysa resimler iki kenarda
  function resimler(p) { var t = TEMA[p.tema]; return [kapak(p)].concat(t.urun.slice(0, p.n).concat(p.alt === 'yatay' ? t.yatay : []).map(function (u) { return u[0] + '.svg'; })); }
  function renkler(p) { var r = TEMA[p.tema].renk; return [['Navbar', r.nav], ['Aktif bağlantı', r.vurgu], ['Sayfa zemini', r.zemin], ['Buton', r.buton], ['Fiyat etiketi', r.etiket], ['Footer', r.footer]]; }
  function olculer(p) {
    return [['Navbar', p.nav + 'px yüksek'], ['Banner', p.banner + 'px yüksek'], ['Banner yazısı', p.yazi + 'px geniş' + (p.ortali ? ', ortada' : '')], ['Kart bölümü dolgusu', p.dolgu + 'px 10%'], [p.n + ' kart', p.w + ' × ' + p.h + 'px, araları ' + p.ara + 'px']]
      .concat(p.alt === 'yatay' ? [['2 yatay kart', 'eşit genişlikte, araları ' + p.ara + 'px']] : p.alt === 'tablo' ? [['Tablo', '1 başlık satırı, 3 satır, 3 sütun']] : p.alt === 'form' ? [['Form', '500px geniş, ortada']] : [['Yan menü', '280px geniş, yazının sağında']])
      .concat([['Footer', p.footer + 'px yüksek, 3 sütun']]);
  }
  kok.Sablon = { TEMA: TEMA, DENEME: DENEME, ALT: ALT, rastgele: rastgele, html: html, css: css, olcu: olcu, kural: kural, resimler: resimler, renkler: renkler, olculer: olculer };
  if (typeof module !== 'undefined') module.exports = kok.Sablon;
})(typeof window === 'undefined' ? {} : window);
