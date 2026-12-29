"""MBP281 küçük çalışmalar. Öğrencinin kodu `on` (hazır değişkenler) ile `son` (sınama satırı) arasına girer; çıktı ve dosyalar çözümünkiyle aynı olmalı.
G(kimlik, konu, ad, metin, çözüm, testler, ipuçları, basla: editörde hazır duran kod)"""
import json
G_ = []
def T(on='', son='', **k):
    t = {}
    if on: t['on'] = on
    if son: t['son'] = son
    if 'dosyalar' in k: k['dosyalar'] = {a: b if isinstance(b, str) else json.dumps(b, ensure_ascii=False, indent=2) for a, b in k['dosyalar'].items()}
    return {**t, **k}
def G(id, konu, ad, metin, cozum, testler, ipucu, basla=None):
    o = dict(id=id, konu=konu.split(), ad=ad, metin=metin.strip().split('\n'), cozum=cozum.strip('\n'), testler=testler, ipucu=ipucu)
    if basla: o['basla'] = basla.strip('\n')
    G_.append(o)

# ---------------------------------------------------------------- değişken ve echo
G('etiket', 'temel', 'Raf etiketi', 'Hazır değişkenleri kullanarak tek satır yazdır: `Fare: 250 TL`. Ad ve fiyat değişkenden gelmeli.', '''
echo $ad . ': ' . $fiyat . ' TL';
''', [T("$ad = 'Fare';\n$fiyat = 250;"), T("$ad = 'Klavye';\n$fiyat = 900;")], ['Metinler nokta (`.`) ile birleştirilir.', 'Çift tırnak da olur: `"$ad: $fiyat TL"`. Tek tırnakta değişken okunmaz.'])
G('kdv', 'temel', 'KDV’li tutar', '`$fiyat` ve `$adet` hazır. Önce ara toplamı bul, sonra %20 KDV ekle ve yalnız sonucu yazdır.', '''
$araToplam = $fiyat * $adet;
$toplam = $araToplam * 1.20;
echo $toplam;
''', [T('$fiyat = 100;\n$adet = 3;'), T('$fiyat = 45;\n$adet = 2;')], ['%20 eklemek 1.20 ile çarpmaktır.', 'Sonucu bir değişkene **ata**; `$fiyat * $adet;` tek başına hiçbir şeyi değiştirmez.'])
G('stoksat', 'temel', 'Hatayı bul: stok azalmıyor', 'Aşağıdaki kod satıştan sonraki stoğu yazmalı ama hep eski stoğu yazıyor. Düzelt.', '''
$stok -= $satilan;
echo "Kalan: $stok";
''', [T('$stok = 18;\n$satilan = 4;'), T('$stok = 7;\n$satilan = 7;')], ['`$stok - $satilan;` hesaplar ama sonucu hiçbir yere yazmaz.', '`$stok = $stok - $satilan;` ya da `$stok -= $satilan;`'], '''
$stok - $satilan;
echo "Kalan: $stok";
''')

# ---------------------------------------------------------------- koşul
G('stokdurum', 'kosul', 'Stok durumu', '`$stok` 0 ise `Tükendi`, 1–3 ise `Az kaldı`, 4 ve üzeriyse `Yeterli` yazdır.', '''
if ($stok == 0) {
    echo 'Tükendi';
} elseif ($stok <= 3) {
    echo 'Az kaldı';
} else {
    echo 'Yeterli';
}
''', [T(f'$stok = {x};') for x in (0, 1, 3, 4, 50)], ['Üç sonuç için `if`, `elseif`, `else`.', 'İkinci koşula gelindiyse stok zaten 0 değildir; `<= 3` yeter.'])
G('kargoucret', 'kosul', 'Kargo ücreti', 'Tutar 500 ve üzeriyse ya da müşteri üyeyse (`$uye` true) `Ücretsiz`, değilse `60 TL` yazdır.', '''
if ($tutar >= 500 || $uye) {
    echo 'Ücretsiz';
} else {
    echo '60 TL';
}
''', [T('$tutar = 500;\n$uye = false;'), T('$tutar = 100;\n$uye = true;'), T('$tutar = 499;\n$uye = false;')], ['“ya da” için `||` kullanılır.', '`$uye` zaten true ya da false; `== true` yazmana gerek yok.'])
G('siralama', 'kosul', 'Hatayı bul: Üstün çıkmıyor', '90 ve üzeri `Üstün`, 60–89 `Geçti`, altı `Tekrar` olmalı. 92 için `Geçti` yazıyor. Düzelt.', '''
if ($puan >= 90) {
    echo 'Üstün';
} elseif ($puan >= 60) {
    echo 'Geçti';
} else {
    echo 'Tekrar';
}
''', [T(f'$puan = {x};') for x in (92, 90, 89, 60, 59)], ['92, `>= 60` koşulunu da sağlar; ilk doğru koşul çalışır, ötekiler atlanır.', 'Büyük sınırı önce sor.'], '''
if ($puan >= 60) {
    echo 'Geçti';
} elseif ($puan >= 90) {
    echo 'Üstün';
} else {
    echo 'Tekrar';
}
''')

# ---------------------------------------------------------------- for / while
G('cifttoplam', 'dongu', 'Çift sayıların toplamı', '1’den `$son` değerine kadar (dahil) çift sayıları topla ve toplamı yazdır.', '''
$toplam = 0;
for ($i = 2; $i <= $son; $i += 2) {
    $toplam += $i;
}
echo $toplam;
''', [T('$son = 10;'), T('$son = 7;'), T('$son = 1;')], ['Toplam döngüden önce 0 olur.', '2’den başlayıp ikişer artır ya da `$i % 2 == 0` ile sor.'])
G('kacgun', 'dongu', 'Stok kaç gün yeter?', 'Her gün `$gunluk` adet satılıyor. Stok bitene kadar kaç gün geçer? `while` ile say ve gün sayısını yazdır.', '''
$gun = 0;
while ($stok > 0) {
    $stok -= $gunluk;
    $gun++;
}
echo $gun;
''', [T('$stok = 20;\n$gunluk = 6;'), T('$stok = 9;\n$gunluk = 3;'), T('$stok = 0;\n$gunluk = 5;')], ['Koşul: stok hâlâ varken dön.', 'Döngünün içinde stoğu azaltmayı unutursan sonsuza girer.'])

# ---------------------------------------------------------------- diziler
KIT = "$kitaplar = [\n    ['ad' => 'Aylak Adam', 'yazar' => 'Yusuf Atılgan', 'stok' => 3],\n    ['ad' => 'Çalıkuşu', 'yazar' => 'Reşat Nuri Güntekin', 'stok' => 8],\n    ['ad' => 'Eylül', 'yazar' => 'Mehmet Rauf', 'stok' => 0]\n];"
KIT2 = "$kitaplar = [\n    ['ad' => 'Kuyucaklı Yusuf', 'yazar' => 'Sabahattin Ali', 'stok' => 5],\n    ['ad' => 'Huzur', 'yazar' => 'Ahmet Hamdi Tanpınar', 'stok' => 1]\n];"
G('ikinci', 'dizi', 'İkinci kitabın yazarı', '`$kitaplar` çok boyutlu bir dizi. **İkinci** kitabın yazarını yazdır.', '''
echo $kitaplar[1]['yazar'];
''', [T(KIT), T(KIT2)], ['Sıra 0’dan başlar: ikinci kayıt `[1]`.', 'Önce kaydı, sonra alanı seç: `$kitaplar[1][\'yazar\']`.'])
G('alandegis', 'dizi', 'Alan değiştir, kayıt ekle', 'İlk kitabın stoğunu 10 yap. Sonra dizinin sonuna adı `Huzur`, yazarı `Tanpınar`, stoğu 2 olan bir kitap ekle.', '''
$kitaplar[0]['stok'] = 10;
$kitaplar[] = ['ad' => 'Huzur', 'yazar' => 'Tanpınar', 'stok' => 2];
''', [T(KIT, 'echo json_encode($kitaplar, JSON_UNESCAPED_UNICODE);')], ['Var olan alana atama yapmak onu değiştirir.', 'Boş köşeli parantez `[]` sona ekler.'])

# ---------------------------------------------------------------- foreach
G('listele', 'foreach', 'Kitapları listele', 'Her kitabı ayrı satırda `Aylak Adam (3)` biçiminde yazdır. Satır sonuna `<br>` koy.', '''
foreach ($kitaplar as $kitap) {
    echo $kitap['ad'] . ' (' . $kitap['stok'] . ')<br>';
}
''', [T(KIT), T(KIT2)], ['`foreach ($kitaplar as $kitap) { … }`', 'Alanı tırnakla yaz: `$kitap[\'ad\']`.'])
G('esiktoplam', 'foreach', 'Şarta uyanları topla', '`$raf` değişkenindeki rafta duran ve adedi **en az 4** olan kayıtların adetlerini topla, toplamı yazdır.', '''
$toplam = 0;
foreach ($kayitlar as $kayit) {
    if ($kayit['raf'] === $raf && $kayit['adet'] >= 4) {
        $toplam += $kayit['adet'];
    }
}
echo $toplam;
''', [T("$raf = '%s';\n$kayitlar = [\n    ['raf' => 'A', 'adet' => 4],\n    ['raf' => 'B', 'adet' => 7],\n    ['raf' => 'A', 'adet' => 6],\n    ['raf' => 'A', 'adet' => 2]\n];" % x) for x in 'ABC'], ['İki şart birden: `&&`.', '`+=` yerine `=` yazarsan yalnız son değer kalır.'])
G('sayac', 'foreach', 'Hatayı bul: sayaç fazla', 'Kod 5 ve üzeri sayıları yazıp kaç tane olduğunu söylemeli. `9 5 / 3` yazıyor, `9 5 / 2` olmalı. Düzelt.', '''
$adet = 0;
foreach ($sayilar as $sayi) {
    if ($sayi >= 5) {
        echo $sayi . ' ';
        $adet++;
    }
}
echo '/ ' . $adet;
''', [T('$sayilar = [2, 9, 5];'), T('$sayilar = [1, 2, 3];'), T('$sayilar = [5, 6];')], ['Sayaç her turda artıyor; yalnız `if` içindeyken artmalı.', 'Kapsamı girinti değil süslü parantez belirler.'], '''
$adet = 0;
foreach ($sayilar as $sayi) {
    if ($sayi >= 5) {
        echo $sayi . ' ';
    }
    $adet++;
}
echo '/ ' . $adet;
''')
G('endusuk', 'foreach', 'Stoğu en az olan', 'Stoğu en az olan kitabın **adını** yazdır.', '''
$enAz = $kitaplar[0];
foreach ($kitaplar as $kitap) {
    if ($kitap['stok'] < $enAz['stok']) {
        $enAz = $kitap;
    }
}
echo $enAz['ad'];
''', [T(KIT), T(KIT2), T(KIT.replace("'stok' => 3", "'stok' => -1"))], ['İlk kitabı “en az” say, daha azını görünce değiştir.', 'Yalnız sayıyı değil bütün kaydı sakla; sonunda adını yazacaksın.'])

# ---------------------------------------------------------------- fonksiyon
G('indirim', 'fonksiyon', 'İndirim fonksiyonu', '`indirimli($fiyat, $yuzde)` fonksiyonunu yaz: indirim yapılmış fiyatı **döndürsün**.', '''
function indirimli($fiyat, $yuzde) {
    return $fiyat - $fiyat * $yuzde / 100;
}
''', [T(son="echo indirimli(200, 10) . ' ' . indirimli(80, 25) . ' ' . indirimli(50, 0);"), T(son='echo indirimli(1000, 50) + 1;')], ['İndirim tutarı = fiyat × yüzde / 100.', '`echo` değil `return` kullan.'])
G('eksiktoplam', 'fonksiyon', 'Eksikleri toplayan fonksiyon', '`eksik($liste, $hedef)`: her kaydın `stok` alanını `$hedef` değerine tamamlamak için gereken toplam adedi döndürsün. Hedefi geçenler hesaba katılmaz.', '''
function eksik($liste, $hedef) {
    $toplam = 0;
    foreach ($liste as $kayit) {
        if ($kayit['stok'] < $hedef) {
            $toplam += $hedef - $kayit['stok'];
        }
    }
    return $toplam;
}
''', [T(KIT, 'echo eksik($kitaplar, 5);'), T(KIT, 'echo eksik($kitaplar, 10);'), T(son='echo eksik([], 5);')], ['Hocanın 8. sorusunun aynısı; 5 yerine `$hedef` geliyor.', '`return` satırı döngüden sonra gelir.'])
G('returnecho', 'fonksiyon', 'Hatayı bul: 7Raf:', 'Ekranda `Raf: 7` yazmalı ama `7Raf: ` yazıyor. Düzelt.', '''
function rafNo($n) {
    return $n + 2;
}
echo 'Raf: ' . rafNo($sayi);
''', [T('$sayi = 5;'), T('$sayi = 11;')], ['`echo` fonksiyon çağrıldığı anda yazar, geriye değer vermez.', 'Fonksiyon sonucu `return` ile vermeli.'], '''
function rafNo($n) {
    echo $n + 2;
}
echo 'Raf: ' . rafNo($sayi);
''')
G('ortalama', 'fonksiyon', 'Boş listede çökmeyen ortalama', '`ortalama($sayilar)` fonksiyonunu yaz: ortalamayı bir basamağa yuvarlayıp döndürsün, dizi boşsa 0 döndürsün.', '''
function ortalama($sayilar) {
    if (count($sayilar) === 0) {
        return 0;
    }
    $toplam = 0;
    foreach ($sayilar as $sayi) {
        $toplam += $sayi;
    }
    return round($toplam / count($sayilar), 1);
}
''', [T(son='echo ortalama([70, 85, 90]);'), T(son='echo ortalama([]);'), T(son='echo ortalama([4]);')], ['Boş dizide `count` 0’dır ve sıfıra bölmek hata verir.', '`round($x, 1)`'])

# ---------------------------------------------------------------- json
JK = [dict(id=3, ad='Çay', stok=12), dict(id=8, ad='Süt', stok=0), dict(id=5, ad='Şeker', stok=4)]
JK2 = [dict(id=1, ad='Un', stok=2)]
G('jsonoku', 'json', 'JSON dosyasını oku', '`$dosya` içindeki JSON’u diziye çevir ve ürün adlarını virgülle ayırarak yazdır: `Çay, Süt, Şeker`.', '''
$urunler = json_decode(file_get_contents($dosya), true);
$adlar = [];
foreach ($urunler as $urun) {
    $adlar[] = $urun['ad'];
}
echo implode(', ', $adlar);
''', [T("$dosya = __DIR__ . '/urunler.json';", dosyalar={'urunler.json': JK}), T("$dosya = __DIR__ . '/urunler.json';", dosyalar={'urunler.json': JK2})], ['Oku: `file_get_contents`, çevir: `json_decode(…, true)`.', 'Adları bir diziye topla, `implode(\', \', $adlar)` ile birleştir.'])
G('jsonyaz', 'json', 'Diziyi JSON dosyasına yaz', '`$urunler` dizisini `$dosya` yoluna JSON olarak kaydet. Türkçe harfler `\\u00c7` gibi değil okunur yazılsın.', '''
file_put_contents($dosya, json_encode($urunler, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
''', [T("$dosya = __DIR__ . '/urunler.json';\n$urunler = [['id' => 1, 'ad' => 'Çay'], ['id' => 2, 'ad' => 'Şeker']];", "echo str_contains(file_get_contents($dosya), 'Çay') ? 'Türkçe harfler okunuyor' : 'Türkçe harfler okunmuyor';")], ['Sıra: `json_encode` diziyi metne çevirir, `file_put_contents` metni yazar.', 'Seçenek: `JSON_UNESCAPED_UNICODE`.'])
G('jsonnesne', 'json', 'Hatayı bul: nesne geldi', 'Kod “Cannot use object of type stdClass as array” hatası veriyor. Tek bir şey ekleyerek düzelt.', '''
$urunler = json_decode(file_get_contents($dosya), true);
echo $urunler[0]['ad'];
''', [T("$dosya = __DIR__ . '/urunler.json';", dosyalar={'urunler.json': JK}), T("$dosya = __DIR__ . '/urunler.json';", dosyalar={'urunler.json': JK2})], ['`json_decode` ikinci parametre almazsa kayıtları nesne yapar.'], '''
$urunler = json_decode(file_get_contents($dosya));
echo $urunler[0]['ad'];
''')

# ---------------------------------------------------------------- form
G('getoku', 'form', 'Adresten değer oku', 'Adres `raf.php?bolum=B2`. `bolum` değerini yazdır; adreste yoksa `Bölüm seçilmedi` yaz. Uyarı çıkmamalı.', '''
$bolum = $_GET['bolum'] ?? '';
if ($bolum === '') {
    echo 'Bölüm seçilmedi';
} else {
    echo $bolum;
}
''', [T(get={'bolum': 'B2'}), T(get={}), T(get={'bolum': 'C7'})], ['Adresteki değer `$_GET` dizisindedir.', '`?? \'\'` değer yoksa boş metin verir.'])
G('postoku', 'form', 'Yalnız form gelince çalış', 'Form `method="post"` ile gönderiliyor, alanları `name="ad"` ve `name="adet"`. Form geldiyse `Çay x 3` biçiminde yazdır, sayfa normal açıldıysa `Formu doldurun` yaz.', '''
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $ad = $_POST['ad'] ?? '';
    $adet = $_POST['adet'] ?? '';
    echo $ad . ' x ' . $adet;
} else {
    echo 'Formu doldurun';
}
''', [T(post={'ad': 'Çay', 'adet': '3'}), T(), T(post={'ad': 'Süt', 'adet': '12'})], ['Soru: istek POST mu? `$_SERVER[\'REQUEST_METHOD\'] === \'POST\'`', 'Dizideki anahtar, `input` etiketinin `name` değeridir (`id` değil).'])

# ---------------------------------------------------------------- doğrulama
G('bosluk', 'dogrulama', 'Boşlukları temizle, boşu yakala', 'Formdan `ad` geliyor. Baştaki ve sondaki boşlukları temizle. Boş kaldıysa `Ad girin.`, doluysa `Merhaba Ece` yazdır.', '''
$ad = trim($_POST['ad'] ?? '');
if ($ad === '') {
    echo 'Ad girin.';
} else {
    echo 'Merhaba ' . $ad;
}
''', [T(post={'ad': '  Ece '}, son="echo '|' . strlen($ad);"), T(post={'ad': '    '}), T(post={'ad': '0'})], ['`$ad = trim($ad);` sonucu geri atamak şart. Kontrol için adı `$ad` değişkeninde tut.', "`empty('0')` true verir; `=== ''` kullan."])
G('aralik', 'dogrulama', '0–99 arası tam sayı', '`$stok` metin olarak geliyor. Yalnız rakamlardan oluşan 0–99 arası bir sayıysa `Kabul`, değilse `Ret` yazdır.', '''
if (ctype_digit($stok) && $stok <= 99) {
    echo 'Kabul';
} else {
    echo 'Ret';
}
''', [T(f"$stok = '{x}';") for x in ('0', '99', '100', '-1', '3.5', 'abc', '')], ['`ctype_digit` yalnız rakam varsa true verir; eksi işareti, nokta ve boş metin false olur.', '`is_numeric` yetmez: `3.5` ve `-1` de sayısaldır.'])
G('retkosulu', 'dogrulama', 'Hatayı bul: hiçbir şey reddedilmiyor', '4–12 arası (sınırlar dahil) kabul edilecek. Kod her sayıyı kabul ediyor. Düzelt.', '''
if ($beden < 4 || $beden > 12) {
    echo 'Reddedildi';
} else {
    echo 'Kabul';
}
''', [T(f'$beden = {x};') for x in (3, 4, 12, 13)], ['Bir sayı aynı anda hem 4’ten küçük hem 12’den büyük olamaz.', 'Aralık **dışı** için `||`, aralık **içi** için `&&`.'], '''
if ($beden < 4 && $beden > 12) {
    echo 'Reddedildi';
} else {
    echo 'Kabul';
}
''')

# ---------------------------------------------------------------- kayıt
DS = "$dosya = __DIR__ . '/urunler.json';\n$urunler = json_decode(file_get_contents($dosya), true);\n"
G('guncelle', 'kayit', 'Kaydı id ile güncelle', '`$id` numaralı ürünün stoğunu `$stok` yap ve dosyaya kaydet. İkisi de formdan metin olarak gelmiş gibi düşün; stok tam sayı yazılmalı.', '''
foreach ($urunler as $i => $urun) {
    if ($urun['id'] == $id) {
        $urunler[$i]['stok'] = (int) $stok;
    }
}
file_put_contents($dosya, json_encode($urunler, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
''', [T(DS + "$id = '8';\n$stok = '25';", dosyalar={'urunler.json': JK}), T(DS + "$id = '5';\n$stok = '0';", dosyalar={'urunler.json': JK})], ['`foreach ($urunler as $i => $urun)` ile sırayı da al.', '`$urunler[$i][\'stok\'] = (int) $stok;`', 'Döngüden sonra dosyaya yaz.'])
G('ekle', 'kayit', 'Yeni kayıt ekle', 'Adı `$ad`, stoğu 0 olan yeni bir ürün ekle ve dosyaya kaydet. `id`, en büyük id’nin bir fazlası olmalı. Alan sırası `id`, `ad`, `stok`.', '''
$yeniId = max(array_column($urunler, 'id')) + 1;
$urunler[] = ['id' => $yeniId, 'ad' => $ad, 'stok' => 0];
file_put_contents($dosya, json_encode($urunler, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
''', [T(DS + "$ad = 'Kahve';", dosyalar={'urunler.json': JK}), T(DS + "$ad = 'Tuz';", dosyalar={'urunler.json': JK2})], ['`array_column($urunler, \'id\')` bütün id’leri dizi yapar, `max` en büyüğünü verir.', '`$urunler[] = [...]` sona ekler.'])
G('sil', 'kayit', 'Kaydı sil', '`$id` numaralı ürünü listeden çıkar ve kalanları dosyaya kaydet. Dosyada yine düzgün bir liste kalmalı.', '''
$kalanlar = [];
foreach ($urunler as $urun) {
    if ($urun['id'] != $id) {
        $kalanlar[] = $urun;
    }
}
file_put_contents($dosya, json_encode($kalanlar, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
''', [T(DS + "$id = '8';", dosyalar={'urunler.json': JK}), T(DS + "$id = '99';", dosyalar={'urunler.json': JK})], ['Silinecek dışındakileri yeni diziye ekle.', '`unset` kullanırsan ardından `array_values()` gerekir.'])
G('kopya', 'kayit', 'Hatayı bul: stok değişmiyor', 'Kod bütün ürünlerin stoğunu 1 artırmalı ama dizi aynı kalıyor. Düzelt.', '''
foreach ($urunler as $i => $urun) {
    $urunler[$i]['stok'] = $urun['stok'] + 1;
}
''', [T("$urunler = [['ad' => 'Çay', 'stok' => 2], ['ad' => 'Süt', 'stok' => 0]];", 'echo json_encode($urunler, JSON_UNESCAPED_UNICODE);')], ['`$urun` o kaydın kopyasıdır; onu değiştirmek diziye dokunmaz.', 'Diziye `$urunler[$i]` ile yaz.'], '''
foreach ($urunler as $urun) {
    $urun['stok'] = $urun['stok'] + 1;
}
''')

# ---------------------------------------------------------------- html içinde php
G('guvenli', 'html', 'Kullanıcı metnini güvenle yaz', '`$yorum` kullanıcıdan geliyor. İçindeki etiketler çalışmadan, yazıldığı gibi görünsün diye `<p>…</p>` içinde güvenle yazdır.', '''
echo '<p>' . htmlspecialchars($yorum, ENT_QUOTES, 'UTF-8') . '</p>';
''', [T("$yorum = '<b>Harika</b> & ucuz';"), T("$yorum = 'Güzel \"ürün\"';")], ['`htmlspecialchars($yorum, ENT_QUOTES, \'UTF-8\')`', '`<p>` etiketi senin, onu fonksiyonun dışında bırak.'])
G('secenek', 'html', 'Açılır liste seçenekleri', 'Her kitap için bir satır üret: `<option value="12">Eylül</option>`. Değer `id`, yazı `ad` olmalı.', '''
foreach ($kitaplar as $kitap) {
    echo '<option value="' . $kitap['id'] . '">' . $kitap['ad'] . '</option>';
}
''', [T("$kitaplar = [\n    ['id' => 12, 'ad' => 'Eylül'],\n    ['id' => 27, 'ad' => 'Huzur']\n];"), T("$kitaplar = [['id' => 5, 'ad' => 'Çalıkuşu']];")], ['HTML metnini tek tırnağa al; içindeki çift tırnaklar sorun çıkarmaz.', 'Parçaları nokta ile birleştir.'])
