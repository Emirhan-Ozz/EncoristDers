"""MBP281 PHP konu özeti. K(...) kodları derlemede gerçek PHP'de çalışır, çıktıları oradan yazılır. Yalnız PHP: sınavda HTML, CSS ve JavaScript sorulmuyor."""
import json
P = lambda x: {'t': 'p', 'text': x}
H = lambda x: {'t': 'h', 'text': x}
UL = lambda *x: {'t': 'ul', 'items': list(x)}
OL = lambda *x: {'t': 'ol', 'items': list(x)}
TB = lambda head, *rows: {'t': 'table', 'head': head, 'rows': [list(r) for r in rows]}
TRAP = lambda x: {'t': 'trap', 'text': x}
TIP = lambda x: {'t': 'tip', 'text': x}
LOW = lambda x: {'t': 'low', 'text': x}
def K(kod, cap='', **k):
    if 'dosyalar' in k: k['dosyalar'] = {a: json.dumps(b, ensure_ascii=False, indent=2) for a, b in k['dosyalar'].items()}
    return {'t': 'kod', 'kod': kod.strip('\n'), 'cap': cap, **k}
def KS(kod, cap=''): return {'t': 'kod', 'kod': kod.strip('\n'), 'cap': cap, 'kalip': 1}
KJ = {'kitaplar.json': [dict(id=12, ad='Eylül', stok=0), dict(id=27, ad='Huzur', stok=1), dict(id=34, ad='Çalıkuşu', stok=6)]}
OKU = "$dosya = __DIR__ . '/kitaplar.json';\n$kitaplar = json_decode(file_get_contents($dosya), true);\n"

T = [
 dict(id='iskelet', title='Sınav dosyası nasıl akar?', src='Hocanın çalışma dosyası · index.php', blocks=[
  P('Finalde **8 soru** var, hepsi **tek şablondan**; toplam yaklaşık **45–50 satır** kod yazacaksın. Sınav ve Çalışma bölümündeki provalar bu boyda.'),
  P('Hocanın çalışmasında tek bir `index.php` var: hazır kodun içinde **8 numaralı boşluk** bırakılmış. Dosyanın akışını bilirsen her boşlukta hangi değişkenin elinde olduğunu da bilirsin.'),
  TB(['Alan', 'Ne isteniyor?', 'Kalıp', 'Puan'],
     ['1', 'JSON dosyasını diziye çevir', '`json_decode(file_get_contents($dosya), true)`', '15'],
     ['2', 'Diziyi dolaş, `satirYaz()` çağır', '`foreach ($kitaplar as $kitap) { … }`', '15'],
     ['3', 'Duruma göre metin seç', '`if / elseif / else`', '10'],
     ['4', 'Form geldi mi, değerleri al', "`$_SERVER['REQUEST_METHOD']`, `$_POST`", '10'],
     ['5', 'Boşlukları temizle, boşu yakala', "`trim()`, `=== ''`", '15'],
     ['6', 'Tam sayı ve aralık kontrolü', '`ctype_digit()`, `||`', '10'],
     ['7', 'Kaydı bul, değiştir, dosyaya yaz', '`foreach … $i =>`, `file_put_contents`', '15'],
     ['8', 'Fonksiyonda toplam hesapla', '`$toplam += …`, `return`', '10']),
  P('Dosya her açılışta **yukarıdan aşağı** bir kez çalışır:'),
  OL('JSON okunur, `$kitaplar` dolar (1).', 'Form gönderildiyse değerler alınır, temizlenir, doğrulanır (4, 5, 6).', 'Hata yoksa kayıt değişir, dosyaya yazılır, sayfa yeniden açılır (7).', 'Toplam hesaplanır (8).', 'HTML basılırken tablo satırları üretilir (2, 3).'),
  TIP('En çok puan getiren üç kalıp: JSON oku, `foreach` ile gez, JSON yaz. Bu üçünü ezbere yazabilecek hâle gel; 1, 2 ve 7. sorular toplam 45 puan. Satırların yaklaşık yarısı ise 3, 7 ve 8. sorularda.'),
  UL('Hazır kodu değiştirme; yalnız numaralı alanlara yaz.', 'Boşluklar dosyada sırayla durmayabilir: fonksiyon (8) en üstte, tablo (2 ve 3) en altta olabilir. Sıraya değil numaraya bak.', 'Değişken adlarını soruda yazdığı gibi kullan: `$kitaplar`, `$hata`, `$durum`. Aşağıdaki hazır kod o adları bekliyor.', '1. soruda takılırsan “test modu” devreye girer: 2, 3 ve 8’i üç örnek kitapla deneyebilirsin.'),
  LOW('Puanlar hocanın çalışma kâğıdındaki dağılımdır. Finalde konu ve sayılar değişebilir, aynı becerilerin sorulması beklenir.'),
 ]),
 dict(id='temel', title='Değişken, echo ve hesap', src='Genel tekrar 1 · değer değişimi', blocks=[
  P('PHP kodu `<?php` ile başlar. Değişken adı `$` ile, satır `;` ile biter. Tür yazılmaz, değere göre belirlenir.'),
  K('''
$ad = 'Klavye';      // metin (string)
$stok = 18;          // tam sayı (int)
$fiyat = 249.90;     // ondalık (float)
$satista = true;     // doğru/yanlış (bool)

echo $ad . ': ' . $stok . "\\n";
echo "$ad: $stok adet\\n";
echo '$ad: tek tırnakta değişken okunmaz';
''', 'Metin birleştirme: nokta ya da çift tırnak'),
  TB(['İşlem', 'Uzun yazım', 'Kısa yazım'], ['Ekle', '`$x = $x + 3;`', '`$x += 3;`'], ['Çıkar', '`$x = $x - 3;`', '`$x -= 3;`'], ['Bir artır', '`$x = $x + 1;`', '`$x++;`'], ['Metne ekle', "`$s = $s . 'a';`", "`$s .= 'a';`"]),
  K('''
$stok = 18;
$stok - 4;      // hesaplanır, saklanmaz
$stok += 3;
echo "Stok: " . $stok;
''', 'Hangi satır stoğu değiştirdi?'),
  TRAP('`$stok - 4;` hiçbir şeyi değiştirmez. Sonucun kalması için `=` ya da `-=` gerekir.'),
  TRAP('Dizi elemanını çift tırnağın içinde yazacaksan süslü paranteze al: `"{$kitap[\'ad\']}"`. Emin değilsen nokta ile birleştir.'),
  UL('`(int) "5"` metni tam sayıya çevirir. Formdan gelen **her şey metindir**.', '`var_dump($x);` değeri türüyle birlikte gösterir; hata ararken en işe yarayan satırdır.'),
 ]),
 dict(id='kosul', title='Karşılaştırma ve if / elseif / else', src='Genel tekrar 2, 3, 4 · hocanın 3. sorusu', blocks=[
  TB(['İşaret', 'Anlamı', 'Örnek'], ['`==`', 'Değer eşit', '`"40" == 40` → true'], ['`===`', 'Değer **ve tür** eşit', '`"40" === 40` → false'], ['`!=` `!==`', 'Eşit değil', '`$id != 5`'], ['`<` `<=` `>` `>=`', 'Küçük, büyük', '`$stok <= 3`'], ['`&&`', 've: ikisi de doğru', '`$x >= 0 && $x <= 99`'], ['`||`', 'veya: biri yeter', '`$x < 0 || $x > 99`'], ['`!`', 'değil', '`!ctype_digit($x)`']),
  K('''
$stok = 3;
if ($stok == 0) {
    $durum = 'Tükendi';
} elseif ($stok <= 3) {
    $durum = 'Az kaldı';
} else {
    $durum = 'Yeterli';
}
echo $durum;
''', 'Hocanın 3. sorusunun kalıbı'),
  P('Koşullar yukarıdan aşağı denenir. **İlk doğru olan çalışır, gerisi atlanır.** Bu yüzden dar koşul önce yazılır.'),
  TRAP('`if ($puan >= 60)` önce yazılırsa 92 de oraya girer, `elseif ($puan >= 90)` hiç çalışmaz.'),
  TRAP('`if ($stok = 0)` karşılaştırma değil **atamadır**: stoğu 0 yapar ve koşul hep yanlış olur. İki eşittir yaz.'),
  K('''
foreach ([3, 4, 12, 13] as $beden) {
    if ($beden < 4 || $beden > 12) {
        echo $beden . " ret\\n";
    } else {
        echo $beden . " kabul\\n";
    }
}
''', 'Aralık dışını yakalamak: ||'),
  TIP('Yazdıktan sonra **sınır değerleri** dene: 0, 1, 3, 4. `<` ile `<=` farkı yalnız sınırda görünür.'),
 ]),
 dict(id='dongu', title='for ve while', src='Genel tekrar 5, 6', blocks=[
  TB(['Döngü', 'Ne zaman?'], ['`for`', 'Kaç kez döneceği belli'], ['`while`', 'Koşul doğru oldukça, tur sayısı belli değil'], ['`foreach`', 'Bir dizinin bütün elemanları (sınavda en çok bu)']),
  K('''
$toplam = 3;
for ($i = 2; $i <= 6; $i += 2) {
    $toplam += $i;
    echo "i = $i, toplam = $toplam\\n";
}
''', 'for (başlangıç; koşul; artış)'),
  K('''
$kalan = 9;
while ($kalan > 2) {
    $kalan -= 3;
    echo $kalan . ' ';
}
''', 'Koşul tur başında sorulur'),
  P('Son turda `$kalan` 3’tür, `3 > 2` doğru olduğu için bir kez daha girilir ve ekrana 0 yazılır.'),
  UL('`break` döngüyü bitirir, `continue` bu turu atlayıp sıradakine geçer.', 'Toplam ve sayaç döngüden **önce** 0 yapılır, sonuç döngüden **sonra** yazdırılır.'),
  TRAP('`while` içinde koşulu değiştiren satırı unutursan döngü bitmez, sayfa yüklenmez.'),
 ]),
 dict(id='dizi', title='Diziler: sıra, anahtar, çok boyutlu', src='Genel tekrar 8', blocks=[
  K('''
$renkler = ['mavi', 'yeşil', 'sarı'];            // sıra numarasıyla
$kitap = ['ad' => 'Eylül', 'stok' => 4];         // anahtarla
$kitaplar = [                                    // çok boyutlu
    ['ad' => 'Eylül', 'stok' => 4],
    ['ad' => 'Huzur', 'stok' => 7]
];

echo $renkler[0] . "\\n";
echo $kitap['ad'] . "\\n";
echo $kitaplar[1]['stok'];
''', 'Üç dizi türü'),
  P('Çok boyutlu dizide önce **kayıt**, sonra **alan** seçilir: `$kitaplar[1][\'stok\']`. JSON dosyasından gelen veri de bu biçimdedir.'),
  TB(['İş', 'Kod'], ['Alanı değiştir', "`$kitaplar[0]['stok'] = 9;`"], ['Sona ekle', "`$kitaplar[] = ['ad' => 'Yaban', 'stok' => 1];`"], ['Kaç eleman?', '`count($kitaplar)`'], ['Eleman sil', '`unset($kitaplar[0]);`'], ['Sırayı yeniden numarala', '`array_values($kitaplar)`'], ['Bir alanın bütün değerleri', "`array_column($kitaplar, 'stok')`"], ['En büyük, toplam', '`max($dizi)`, `array_sum($dizi)`']),
  TRAP('Sıra 0’dan başlar. Üç elemanlı dizinin son elemanı `[2]`’dir.'),
  TRAP('Anahtarı tırnaksız yazma: `$kitap[ad]` hata verir, `$kitap[\'ad\']` doğrudur. Büyük/küçük harf de önemlidir.'),
  K('''
$kitaplar = [['ad' => 'Eylül', 'stok' => 4]];
print_r($kitaplar);
''', 'Dizinin içini görmek: print_r'),
 ]),
 dict(id='foreach', title='foreach ile listeyi gezmek', src='Genel tekrar 9, 12, 13 · hocanın 2. sorusu', blocks=[
  K('''
$kitaplar = [
    ['ad' => 'Eylül', 'stok' => 0],
    ['ad' => 'Huzur', 'stok' => 7]
];
foreach ($kitaplar as $kitap) {
    echo $kitap['ad'] . ' → ' . $kitap['stok'] . "\\n";
}
foreach ($kitaplar as $i => $kitap) {
    echo $i . ': ' . $kitap['ad'] . "\\n";
}
''', 'Yalnız değer, ya da sıra => değer'),
  P('Hocanın 2. sorusunda döngü iki parçaya bölünmüş: 2a’da `foreach` **açılır**, araya 3. sorunun `if`’i girer, 2b’de satır yazdırılıp `}` ile **kapanır**.'),
  KS('''
// 2a
foreach ($kitaplar as $kitap) {
    // 3: $durum burada belirlenir
    // 2b
    satirYaz($kitap['kitap_adi'], $kitap['yazar'], $kitap['stok'], $durum);
}
''', 'Üç alan birlikte'),
  H('Dört hazır kalıp'),
  K('''
$adetler = [3, 8, 5, 10];
$toplam = 0;
$sayac = 0;
$enBuyuk = $adetler[0];
$secilen = [];
foreach ($adetler as $adet) {
    $toplam += $adet;                                // toplam
    if ($adet >= 5) { $sayac++; }                    // sayma
    if ($adet > $enBuyuk) { $enBuyuk = $adet; }      // en büyük
    if ($adet >= 8) { $secilen[] = $adet; }          // süzme
}
echo "$toplam, $sayac, $enBuyuk, " . implode(' ve ', $secilen);
''', 'Toplam, sayma, en büyük, süzme'),
  TRAP('`$toplam = $adet;` yazarsan yalnız son değer kalır. Toplamak için `+=`.'),
  TRAP('Sayaç satırının `if` bloğunun **içinde** olduğundan emin ol. Kapsamı girinti değil süslü parantez belirler.'),
 ]),
 dict(id='fonksiyon', title='Fonksiyon ve return', src='Genel tekrar 10 · hocanın 8. sorusu', blocks=[
  K('''
function siparisAdedi($liste) {
    $toplam = 0;
    foreach ($liste as $kitap) {
        if ($kitap['stok'] < 5) {
            $toplam += 5 - $kitap['stok'];
        }
    }
    return $toplam;
}

$kitaplar = [['stok' => 0], ['stok' => 3], ['stok' => 9]];
echo siparisAdedi($kitaplar);
''', 'Hocanın 8. sorusu: 5 + 2 + 0 = 7'),
  P('Fonksiyon parametreyle değer alır, `return` ile **tek bir değer verir**. `return` çalışınca fonksiyon biter.'),
  UL('Fonksiyonun içinde dışarıdaki değişken görünmez. Sana gelen veri `$liste`’dir, `$kitaplar` değil.', 'Boş liste gelebilir: ortalama alırken önce `count($liste) === 0` kontrolü yap.', '`max(0, 5 - $stok)` eksiyi 0’a çeken kısa yoldur.'),
  TRAP('`if` koymadan `5 - stok` toplarsan stoğu 9 olan kitap toplamdan 4 düşürür.'),
  TRAP('`return` satırını döngünün içine koyarsan yalnız ilk kayıt hesaplanır.'),
  TRAP('`echo` ile `return` aynı şey değildir. `echo` o anda ekrana yazar, `return` değeri çağırana verir.'),
  K('''
function rafEcho($n) { echo $n + 2; }
function rafReturn($n) { return $n + 2; }

echo 'Raf: ' . rafReturn(5) . "\\n";
echo 'Raf: ' . rafEcho(5);
''', 'İkinci satırda 7 neden öne geçti?'),
 ]),
 dict(id='json', title='JSON dosyası okuma ve yazma', src='Hocanın 1. ve 7. sorusu', blocks=[
  TB(['Yön', 'Adım 1', 'Adım 2'], ['Okuma', '`file_get_contents($dosya)` → metin', '`json_decode($metin, true)` → dizi'], ['Yazma', '`json_encode($dizi, …)` → metin', '`file_put_contents($dosya, $metin)`']),
  K(OKU + '''
echo count($kitaplar) . " kitap var\\n";
echo $kitaplar[1]['ad'];
''', 'Okuma: 1. sorunun cevabı tek satır', dosyalar=KJ),
  TRAP('`json_decode` içindeki **`true`** unutulursa kayıtlar dizi değil nesne olur. `$kitap[\'ad\']` yazınca “Cannot use object of type stdClass as array” hatası gelir.'),
  K(OKU + '''
$kitaplar[1]['stok'] = 5;
$metin = json_encode($kitaplar, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
file_put_contents($dosya, $metin);
''', 'Yazma: diziyi değiştir, metne çevir, kaydet', dosyalar=KJ),
  UL('`JSON_UNESCAPED_UNICODE`: Türkçe harfler `\\u00e7` yerine okunur yazılır.', '`JSON_PRETTY_PRINT`: dosyayı alt alta, girintili yazar. İkisi `|` ile birleştirilir, ikisi de isteğe bağlıdır.', '`__DIR__` dosyanın bulunduğu klasördür. Sınavda yol `$dosya` içinde hazır gelir.', 'Dosya bozuksa `json_decode` hata vermez, `null` döndürür.'),
  TRAP('Sıra karışmasın: önce **okunur, sonra çözülür**; yazarken önce **kodlanır, sonra yazılır**. `file_put_contents($dosya, $kitaplar)` JSON yazmaz.'),
 ]),
 dict(id='form', title='Formdan veri almak: GET ve POST', src='Genel tekrar 7, 13 · hocanın 4. sorusu', blocks=[
  TB(['', 'GET', 'POST'], ['Değer nerede?', 'Adreste: `raf.php?bolum=B2`', 'İsteğin içinde, adreste görünmez'], ['PHP’de', "`$_GET['bolum']`", "`$_POST['bolum']`"], ['Ne için?', 'Arama, süzme', 'Kaydetme, güncelleme, silme']),
  K('''
$gonderildi = false;
$id = $stok = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $gonderildi = true;
    $id = $_POST['kitap_id'] ?? '';
    $stok = $_POST['yeni_stok'] ?? '';
}
var_dump($gonderildi, $id, $stok);
''', 'Hocanın 4. sorusu (form gönderilmiş hâli)', post={'kitap_id': '27', 'yeni_stok': '5'}),
  UL('Anahtar, HTML’deki **`name`** değeridir; `id` değil. `<input name="yeni_stok">` → `$_POST[\'yeni_stok\']`.', "`?? ''` değer hiç gelmediyse boş metin verir, uyarıyı önler.", 'Gelen değer her zaman metindir: 5 değil `"5"`.'),
  TRAP("`'POST'` büyük harfle yazılır. `=== 'post'` hiçbir zaman doğru olmaz."),
  TRAP('`$gonderildi = true;` satırı `if` bloğunun **içinde** olmalı. Dışında kalırsa sayfa her açılışta hata mesajı gösterir.'),
  K('''
$raf = $_GET['raf'] ?? '';
echo $raf === '' ? 'Raf seçilmedi' : "Seçilen raf: $raf";
''', 'stok.php?raf=A adresi', get={'raf': 'A'}),
 ]),
 dict(id='dogrulama', title='Doğrulama: trim, boşluk, sayı, aralık', src='Hocanın 5. ve 6. sorusu', blocks=[
  P('Formdan gelen değere güvenilmez. Sıra hep aynıdır: **temizle → boş mu? → biçimi doğru mu?** Mesaj `$hata` değişkenine yazılır; `$hata` boş kaldıysa her şey yolundadır.'),
  K('''
$hata = '';
$id = ' 27 ';
$stok = '150';

// 5: temizle, boşu yakala
$id = trim($id);
$stok = trim($stok);
if ($id === '' || $stok === '') {
    $hata = 'Kitap seçin ve stok girin.';
}
// 6: önceki hata yoksa sayıyı kontrol et
if ($hata === '' && (!ctype_digit($stok) || $stok > 99)) {
    $hata = '0 ile 99 arasında bir tam sayı girin.';
}
echo $hata;
''', '5. ve 6. soru birlikte'),
  TB(['Giriş', '`ctype_digit`', '`is_numeric`', "`=== ''`", '`empty`'], ['`"5"`', 'true', 'true', 'false', 'false'], ['`"0"`', 'true', 'true', 'false', '**true**'], ['`"-1"`', 'false', '**true**', 'false', 'false'], ['`"3.5"`', 'false', '**true**', 'false', 'false'], ['`"abc"`', 'false', 'false', 'false', 'false'], ['`""`', 'false', 'false', 'true', 'true']),
  TRAP('`empty($stok)` kullanma: `"0"` da boş sayılır. Soruda özellikle “Stok değeri 0 olabilir” yazıyor.'),
  TRAP('`is_numeric` tek başına yetmez; `3.5` ve `-1` de geçer. “Yalnızca rakamlardan oluşan” deniyorsa `ctype_digit`.'),
  TRAP("6. sorunun başına `$hata === ''` koymazsan boş alanda ilk mesaj silinir, ikincisi görünür."),
  TRAP('`trim($id);` tek başına bir şey değiştirmez. `$id = trim($id);` yaz.'),
  LOW('Başka bir yol: `filter_var($stok, FILTER_VALIDATE_INT, [\'options\' => [\'min_range\' => 0, \'max_range\' => 99]])`. Geçersizse `false` döner; sonuç 0 olabileceği için `=== false` ile karşılaştır.'),
 ]),
 dict(id='kayit', title='Kayıt güncelleme, ekleme, silme', src='Hocanın 7. sorusu', blocks=[
  P('Üçü de aynı biçimde biter: diziyi değiştir, sonra **bütün diziyi** dosyaya yaz.'),
  K(OKU + '''$id = '27';
$stok = '5';

foreach ($kitaplar as $i => $kitap) {
    if ($kitap['id'] == $id) {
        $kitaplar[$i]['stok'] = (int) $stok;
    }
}
file_put_contents($dosya, json_encode($kitaplar, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
''', 'Güncelleme: hocanın 7. sorusu', dosyalar=KJ),
  TRAP('Döngüdeki `$kitap` **kopyadır**. `$kitap[\'stok\'] = 5;` diziyi değiştirmez; `$kitaplar[$i][\'stok\']` yaz.'),
  TRAP('Formdan gelen `$id` metin (`"27"`), dosyadaki sayı (`27`). `===` hiç eşleşmez: `==` kullan ya da `(int) $id` yaz.'),
  TRAP('`(int)` koymazsan dosyaya `5` yerine `"5"` yazılır. Soru “tam sayı olarak” diyor.'),
  K(OKU + '''
$yeniId = max(array_column($kitaplar, 'id')) + 1;
$kitaplar[] = ['id' => $yeniId, 'ad' => 'Yaban', 'stok' => 2];
echo $yeniId . ', toplam ' . count($kitaplar);
''', 'Ekleme: en büyük id + 1', dosyalar=KJ),
  K(OKU + '''$id = '27';

$kalanlar = [];
foreach ($kitaplar as $kitap) {
    if ($kitap['id'] != $id) {
        $kalanlar[] = $kitap;
    }
}
echo json_encode($kalanlar, JSON_UNESCAPED_UNICODE);
''', 'Silme: silinecek dışındakileri topla', dosyalar=KJ),
  TRAP('`unset($kitaplar[1])` sırada boşluk bırakır, JSON `{` ile başlar. Ardından `$kitaplar = array_values($kitaplar);` yaz.'),
  H('Kayıttan sonra yönlendirme'),
  KS('''
header('Location: index.php', true, 303);
exit;
''', 'Hazır verilen satırlar'),
  P('Sayfa yeniden açılır, böylece yenile düğmesine basınca form ikinci kez gönderilmez. `exit` yazılmazsa kod altta çalışmaya devam eder. `header()` çağrısından önce ekrana hiçbir şey yazılmış olmamalıdır.'),
 ]),
 dict(id='html', title='HTML içinde PHP ve güvenli çıktı', src='Genel tekrar 11 · hazır yardımcılar', blocks=[
  P('Hazır kodda karşına çıkan üç yazım. Bunları **yazman** istenmese de okuyabilmen gerekir.'),
  TB(['Yazım', 'Anlamı'], ['`<?= $x ?>`', '`<?php echo $x; ?>` ile aynı'], ['`<?php if ($test) { ?> … <?php } ?>`', 'Arada kalan HTML yalnız koşul doğruysa basılır'], ['`<?php foreach (…) { ?> … <?php } ?>`', 'Arada kalan HTML her turda bir kez basılır']),
  K('''
<?php $kitaplar = [['id' => 12, 'ad' => 'Eylül'], ['id' => 27, 'ad' => 'Huzur']]; ?>
<select name="kitap_id">
<?php foreach ($kitaplar as $kitap) { ?>
  <option value="<?= $kitap['id'] ?>"><?= $kitap['ad'] ?></option>
<?php } ?>
</select>
''', 'Diziden açılır liste'),
  K('''
$metin = "<u>R&B</u>";
echo htmlspecialchars($metin, ENT_QUOTES, 'UTF-8');
''', 'Kaynakta görünen hâli'),
  P('Tarayıcı bunu ekranda `<u>R&B</u>` olarak **yazar**, altını çizmez. Kullanıcıdan gelen metin sayfaya basılmadan önce `htmlspecialchars` ile çevrilir; yoksa birinin yazdığı kod herkesin sayfasında çalışır. Hocanın dosyasındaki `temiz()` bunu yapar.'),
  TRAP('Numaralı alanlar zaten `<?php … ?>` içindedir. Oraya bir daha `<?php` yazma.'),
 ]),
 dict(id='oturum', title='Parola ve oturum (kısa)', src='Proje rehberi', blocks=[
  LOW('Projede vardı, final çalışma sorularında yok. Yalnız kalıbı tanı.'),
  KS('''
$hash = password_hash('gizli123', PASSWORD_DEFAULT);   // kaydederken
if (password_verify($girilen, $hash)) { … }            // girişte

session_start();                       // her sayfanın en başında
$_SESSION['kullanici'] = $ad;          // giriş yapıldı
if (!isset($_SESSION['kullanici'])) {  // korunan sayfa
    header('Location: giris.php');
    exit;
}
session_destroy();                     // çıkış
''', 'Kayıt, giriş, koruma, çıkış'),
  UL('Parola düz metin olarak saklanmaz, `password_hash` sonucu saklanır.', 'Karşılaştırma `==` ile değil `password_verify` ile yapılır.'),
 ]),
]

TRAPS = [
 dict(topic='json', t='`json_decode(…, true)`: `true` yoksa nesne gelir, `$kitap[\'ad\']` çalışmaz.'),
 dict(topic='kayit', t='`foreach` içindeki `$kitap` kopyadır. Diziyi `$kitaplar[$i][\'stok\']` ile değiştir.'),
 dict(topic='kayit', t='Formdan gelen id metin, dosyadaki sayı: `==` ya da `(int)`. `===` eşleşmez.'),
 dict(topic='dogrulama', t='`empty("0")` true’dur. Boş kontrolünde `=== \'\'` kullan.'),
 dict(topic='dogrulama', t='`trim($x);` yetmez, sonucu geri ata: `$x = trim($x);`'),
 dict(topic='dogrulama', t='“Yalnız rakam” = `ctype_digit`. `is_numeric` eksiyi ve ondalığı da kabul eder.'),
 dict(topic='dogrulama', t='Aralık dışı `||`, aralık içi `&&`.'),
 dict(topic='kosul', t='`=` atar, `==` karşılaştırır. `if ($stok = 0)` stoğu siler.'),
 dict(topic='kosul', t='İlk doğru koşul çalışır; dar olanı üste yaz.'),
 dict(topic='foreach', t='2a’da açılan `{` 2b’de kapanır. Unutulursa bütün sayfa hata verir.'),
 dict(topic='fonksiyon', t='Fonksiyonda `return` döngünün dışında, `echo` değil.'),
 dict(topic='fonksiyon', t='Toplam `+=` ister ve döngüden önce 0 olur.'),
 dict(topic='form', t='`$_POST` anahtarı `name`’dir, `id` değil. `\'POST\'` büyük harf.'),
 dict(topic='kayit', t='Diziyi değiştirmek dosyayı değiştirmez; sonunda `file_put_contents` gerekir.'),
]
