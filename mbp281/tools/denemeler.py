"""MBP281 denemeleri: hocanın çalışma dosyasıyla aynı iskelet (8 numaralı alan, 100 puan), başka konular.
{{n}} öğrencinin doldurduğu alandır. Her sorunun kontrolleri çözümün verdiği sonuçla karşılaştırılır:
C(ad, post/get, veri, bos='5 6': bu alanlar boş sayılır, bak: '$x' değişken, '~x' gevşek sayı, 'tablo', 'dosya', 'konum')."""
import json
PUAN = {1: 15, 2: 15, 3: 10, 4: 10, 5: 15, 6: 10, 7: 15, 8: 10}

SAYFA = r'''<?php
$dosya = __DIR__ . '/@json@';
$@D@ = [];
$hata = '';
$durum = '—';

// 1 · JSON dosyasından $@D@ dizisini oluşturun.
{{1}}

// Hazır test verileri
$test = !is_array($@D@) || !$@D@;
if ($test) {
    $@D@ = [
@test@
    ];
}

@islem@

// 8 · Geçici dönüş satırını kaldırın ve @y8@.
function @fn@($liste) {
    {{8}}
}
$sonuc = @fn@($@D@);

// Hazır arayüz yardımcıları
function temiz($metin) {
    return htmlspecialchars((string) $metin, ENT_QUOTES, 'UTF-8');
}
function satirYaz($ad, $bilgi, $sayi, $durum) {
    echo '<tr><td>' . temiz($ad) . '</td><td>' . temiz($bilgi) . '</td><td>' . temiz($sayi) .
         '</td><td><span>' . temiz($durum) . '</span></td></tr>';
}
?>
<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>@baslik@</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main>
<section>
<h1>@baslik@</h1>
<aside>@etiket@<strong><?= temiz($sonuc) ?></strong></aside>
</section>
<?php if ($test) { ?><p>Test modu: üç örnek kayıt kullanılıyor, dosyaya yazma kapalı.</p><?php } ?>
<article>
<div>
<h2>@tablo@</h2>
<table>
<thead><tr>@kolon@</tr></thead>
<tbody>
<?php
// 2a · @kayitlar@ sırayla dolaşın.
{{2a}}

// 3 · Bu kaydın durumunu belirleyin.
{{3}}

// 2b · satirYaz() fonksiyonunu çağırın ve döngüyü kapatın.
{{2b}}

?>
</tbody>
</table>
</div>
@form@
</article>
</main>
</body>
</html>
'''
POST = r'''$gonderildi = false;
@bosalt@ = '';
// 4 · POST ise $gonderildi, @y4@ değişkenlerini doldurun.
{{4}}

if ($gonderildi) {
    // 5 · Alanları temizleyin ve boşluk kontrolü yapın.
    {{5}}

    // 6 · @y6@
    {{6}}

    // Hazır kayıt koruması
    if ($test && $hata === '') {
        $hata = 'Kaydetmek için 1. soruyu tamamlayın.';
    }
    if ($hata === '') {
        // 7 · @y7@
        {{7}}

        // Hazır yönlendirme
        header('Location: index.php', true, 303);
        exit;
    }
}'''
GET = r'''$sonuclar = [];
$sehir = $gun = '';
// 4 · Adresteki sehir ve gun değerlerini $sehir ve $gun değişkenlerine alın.
{{4}}

// 5 · İki değeri temizleyin, gün boşsa "0" yapın.
{{5}}

// 6 · Gün değerini doğrulayın.
{{6}}

if ($hata === '') {
    // 7 · Şarta uyan kargoları $sonuclar dizisine ekleyin.
    {{7}}

}'''
CSS = '''*{box-sizing:border-box}
body{margin:0;background:#f4f5f2;color:#1d2733;font:16px/1.5 "Segoe UI",Arial,sans-serif}
main{max-width:1080px;margin:0 auto;padding:28px 22px}
section{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:18px;margin-bottom:22px}
h1{margin:0;font-size:32px;line-height:1.2}
h2{margin:0 0 14px;font-size:19px}
aside{background:@renk@;color:#fff;border-radius:12px;padding:12px 20px;min-width:180px;font-size:15px}
aside strong{display:block;font-size:30px;line-height:1.2}
article{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;align-items:start}
div,form{background:#fff;border:1px solid #dde1e4;border-radius:12px;padding:20px}
div{overflow:auto}
table{width:100%;border-collapse:collapse;text-align:left}
th{color:#56636f;font-size:14px}
th,td{padding:11px 8px;border-bottom:1px solid #e6eaec}
span{color:@renk@;font-weight:600}
label{display:block;margin-top:12px;font-weight:600;font-size:15px}
input,select,button{display:block;width:100%;margin-top:5px;padding:10px;font:inherit;border:1px solid #bcc6cd;border-radius:8px;background:#fff}
button{margin-top:18px;border:0;background:@renk@;color:#fff;font-weight:600;cursor:pointer}
output{display:block;margin-top:12px;color:#a02727}
p{color:#56636f}
@media(max-width:760px){article{grid-template-columns:1fr}h1{font-size:26px}}
'''
SECIM = '''<label>@et@<select name="@ad@">
<option value="">@sec@</option>
<?php foreach ($@D@ as $secenek) { ?>
<option value="<?= temiz($secenek['id']) ?>"><?= temiz($secenek['@alan@']) ?></option>
<?php } ?>
</select></label>
'''
def giris(et, ad): return f'<label>{et}<input name="{ad}" inputmode="numeric"></label>\n'
def form(baslik, ic, dugme, yol='post'):
    return f'<form method="{yol}" novalidate>\n<h2>{baslik}</h2>\n{ic}<button type="submit">{dugme}</button>\n<output role="alert"><?= temiz($hata) ?></output>\n</form>'
def doldur(s, **k):
    for a, b in k.items(): s = s.replace(f'@{a}@', b)
    return s
def J(l): return json.dumps(l, ensure_ascii=False, indent=2)
def phpD(l): return ',\n'.join('        [' + ', '.join(f"'{k}'=>" + (f"'{v}'" if isinstance(v, str) else str(v)) for k, v in x.items()) + ']' for x in l)
def C(ad, post=None, get=None, veri=None, bos='', bak='', ek=''):
    c = dict(ad=ad, bak=bak.split())
    if post is not None: c['post'] = {k: str(v) for k, v in post.items()}
    if get is not None: c['get'] = {k: str(v) for k, v in get.items()}
    if veri is not None: c['veri'] = J(veri)
    if bos: c['bos'] = bos.split()
    if ek: c['ek'] = ek
    return c

DENEME = []
def D(id, ad, klasor, renk, hikaye, son, jsonad, D_, veri, test, islem, sorular, kontrol, ornek, basla8="return '—';", hoca=0, **k):
    k.setdefault('kayitlar', 'Kayıtları')
    s = doldur(SAYFA, islem=islem); s = doldur(s, **k); s = doldur(s, json=jsonad, D=D_, test=phpD(test))
    assert '@' not in s.replace('@media', ''), s[s.index('@') - 40:][:90]
    q = []
    for n, (metin, coz, ip) in enumerate(sorular, 1):
        alan = [dict(id='2a', coz=coz[0]), dict(id='2b', coz=coz[1])] if n == 2 else [dict(id=str(n), coz=coz.strip('\n'))]
        if n == 8: alan[0]['basla'] = basla8
        q.append(dict(no=n, puan=PUAN[n], metin=metin, alan=alan, ipucu=ip, kontrol=kontrol[n]))
    DENEME.append(dict(id=id, ad=ad, klasor=klasor, hikaye=hikaye, son=son, json=jsonad, degisken=D_, veri=J(veri), sayfa=s, css=CSS.replace('@renk@', renk), sorular=q, ornek=ornek, hoca=hoca))

def oku(D_, js): return (f'`$dosya` değişkeninde yolu verilen `{js}` dosyasını okuyun. İçeriği çok boyutlu bir PHP dizisine dönüştürüp `${D_}` değişkenine atayın. Kayıtların bilgilerine alan adlarıyla erişilebilmelidir.',
    f'${D_} = json_decode(file_get_contents($dosya), true);', ['İki iş var: dosyayı **metin** olarak oku, sonra metni diziye çevir.', '`file_get_contents($dosya)` metni verir, `json_decode(..., true)` diziye çevirir. `true` unutulursa nesne gelir.'])
def dolas(D_, tek, a, ad): return (f'2a ve 2b alanlarında `foreach` kullanarak `${D_}` dizisini dolaşın. Her {ad} için hazır `satirYaz()` fonksiyonuna sırasıyla `{a[0]}`, `{a[1]}` ve `{a[2]}` alanlarının değerlerini ve `$durum` değişkenini gönderin.',
    (f'foreach (${D_} as ${tek}) {{', f"    satirYaz(${tek}['{a[0]}'], ${tek}['{a[1]}'], ${tek}['{a[2]}'], $durum);\n}}"),
    [f'2a yalnız döngüyü **açar**: `foreach (${D_} as ${tek}) {{`. Süslü parantez 2b’de kapanır.', f"Alanlara köşeli parantezle ulaş: `${tek}['{a[0]}']`. Dördüncü değer `$durum`."])
def durum(tek, a, ad, d1, s1, d2, s2, d3, k1, k2, m): return (f'Her satırı yazdırmadan önce `if`, `elseif` ve `else` ile `$durum` değerini belirleyin. {m}',
    f"if (${tek}['{a}'] {k1}) {{\n    $durum = '{d1}';\n}} elseif (${tek}['{a}'] {k2}) {{\n    $durum = '{d2}';\n}} else {{\n    $durum = '{d3}';\n}}",
    [f"Karşılaştırılacak değer döngüdeki kaydın alanı: `${tek}['{a}']`.", 'Koşullar yukarıdan aşağı denenir; ilk doğru olan çalışır, ötekilere bakılmaz.'])
def postal(*c): # (alan, değişken)
    l = ' ve '.join([', '.join(f'`{a}` değerini `${v}`' for a, v in c[:-1]), f'`{c[-1][0]}` değerini `${c[-1][1]}`'])
    return (f'Yalnızca POST isteğinde `$gonderildi` değerini `true` yapın. Formdaki {l} değişkenine atayın.',
        "if ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $gonderildi = true;\n" + '\n'.join(f"    ${v} = $_POST['{a}'] ?? '';" for a, v in c) + '\n}',
        ["İstek türü `$_SERVER['REQUEST_METHOD']` içindedir; değeri büyük harfle `'POST'`.", f"Form alanı `name` ile okunur: `$_POST['{c[0][0]}'] ?? ''`."])
def temizle(hata, not_, *v):
    return (f'{" ve ".join([", ".join("`$" + x + "`" for x in v[:-1]), "`$" + v[-1] + "`"])} değerlerinin başındaki ve sonundaki boşlukları temizleyin. Alanlardan biri boşsa `$hata` değişkenine “{hata}” yazın.{not_}',
        '\n'.join(f'${x} = trim(${x});' for x in v) + '\nif (' + ' || '.join(f"${x} === ''" for x in v) + f") {{\n    $hata = '{hata}';\n}}",
        ['`trim()` temizlenmiş metni **döndürür**; sonucu yine aynı değişkene ata.', "Boşluğu `=== ''` ile ara. `empty()` kullanırsan `\"0\"` da boş sayılır."])
def aralik(v, a, b, hata, ne): return (f'Önceki kontrolde hata yoksa {ne} kontrol edin. Yalnızca rakamlardan oluşan {a}–{b} arası tam sayıları kabul edin. Geçersiz girişte `$hata` değişkenine “{hata}” yazın. Hatalı girişlerde dosya değişmemelidir.',
        f"if ($hata === '' && (!ctype_digit(${v}) || ${v} < {a} || ${v} > {b})) {{\n    $hata = '{hata}';\n}}" if a else f"if ($hata === '' && (!ctype_digit(${v}) || ${v} > {b})) {{\n    $hata = '{hata}';\n}}",
        ["Koşulun başına `$hata === ''` koy; yoksa 5. sorunun mesajının üstüne yazarsın.", f'`ctype_digit(${v})` metnin yalnız rakamlardan oluştuğunu söyler. Ret koşulları `||` ile bağlanır.'])
def kontroller(f1, f2, v1, v2, id, iyi, kotu, veri, veri2, sinir, kayit, sonuclar, ek=None):
    """f: form alanı, v: değişken; ek: üçüncü form alanı {ad: değer}"""
    e = ek or {}; ev = ' '.join('$' + x for x in e); P = lambda a, b, **k: {f1: a, f2: b, **{**e, **k}}
    return {1: [C('Dosyadaki kayıtlar', bak='$@'), C('Dosyada başka kayıtlar varken', veri=veri2, bak='$@')],
        2: [C('Tablo', bak='tablo'), C('Dosyada başka kayıtlar varken', veri=veri2, bak='tablo')],
        3: [C('Sınır değerler', veri=sinir, bak='tablo')],
        4: [C('Form gönderilince (POST)', post=P(id, iyi), bos='5 6 7', bak=f'$gonderildi ${v1} ${v2} {ev}'), C('Sayfa normal açılınca (GET)', bos='5 6 7', bak='$gonderildi')],
        5: [C('Boşluklu giriş', post=P(f'  {id} ', f' {iyi}  '), bos='6 7', bak=f'${v1} ${v2} $hata'), C('Seçim boş', post=P('', iyi), bos='6 7', bak='$hata'), C('Sayı alanı boş', post=P(id, ''), bos='6 7', bak='$hata'), C('Yalnız boşluk yazılmış', post=P(id, '   '), bos='6 7', bak='$hata'), C('Değer 0', post=P(id, '0'), bos='6 7', bak='$hata')] + [C('Üçüncü alan boş', post=P(id, iyi, **{x: ' '}), bos='6 7', bak='$hata') for x in e],
        6: [C(f'Giriş: {x}', post=P(id, x), bos='7', bak='$hata') for x in kotu] + [C('Alan boşken 5. sorunun mesajı kalır', post=P(id, ''), bos='7', bak='$hata'), C('Hatalı girişte dosya aynı kalır', post=P(id, 'abc'), bak='dosya')],
        7: kayit, 8: sonuclar}
def yerles(k, D_):
    for l in k.values():
        for c in l: c['bak'] = ['$' + D_ if b == '$@' else b for b in c['bak']]
    return k

# ================================================================ 1. hocanın çalışması
kitap = lambda *l: [dict(id=a, kitap_adi=b, yazar=c, stok=d) for a, b, c, d in l]
V = kitap((12, 'Kürk Mantolu Madonna', 'Sabahattin Ali', 0), (27, 'Puslu Kıtalar Atlası', 'İhsan Oktay Anar', 1), (34, 'Aylak Adam', 'Yusuf Atılgan', 3), (48, 'Sinekli Bakkal', 'Halide Edib Adıvar', 4), (59, 'Saatleri Ayarlama Enstitüsü', 'Ahmet Hamdi Tanpınar', 6))
V2 = kitap((3, 'Çalıkuşu', 'Reşat Nuri Güntekin', 2), (8, 'Tutunamayanlar', 'Oğuz Atay', 9))
D('deneme1', 'Deneme 1 · Kitap Stok Takibi', 'kitap', '#11675b', 'Bir kitabevinde sayım yapıldı. Göreviniz, seçilen kitabın stok bilgisini güncellemek ve eksik kitaplar için toplam sipariş miktarını hesaplamak.',
  'Puslu Kıtalar Atlası’nın stoğunu 1’den 5’e değiştirin. Sipariş miktarı 12’den 8’e düşmeli, tabloda hâlâ beş kitap bulunmalıdır.', 'kitaplar.json', 'kitaplar', V,
  kitap((11, 'Test A', 'Yazar A', 0), (24, 'Test B', 'Yazar B', 3), (36, 'Test C', 'Yazar C', 6)), POST,
  [oku('kitaplar', 'kitaplar.json'), dolas('kitaplar', 'kitap', ('kitap_adi', 'yazar', 'stok'), 'kitap'),
   durum('kitap', 'stok', 'kitap', 'Tükendi', 0, 'Az kaldı', 0, 'Yeterli', '== 0', '<= 3', 'Stok 0 ise “Tükendi”, 1 ile 3 arasındaysa “Az kaldı”, 4 veya daha fazlaysa “Yeterli” yazdırın.'),
   postal(('kitap_id', 'id'), ('yeni_stok', 'stok')), temizle('Kitap seçin ve stok girin.', ' Stok değeri 0 olabilir.', 'id', 'stok'), aralik('stok', 0, 99, '0 ile 99 arasında bir tam sayı girin.', 'stok değerini'),
   ('Seçilen kitabı `id` alanından bulun. Yalnızca o kitabın `stok` alanına girilen yeni değeri **tam sayı** olarak yazın. Örneğin stok 1 iken 5 girilirse yeni stok 5 olmalıdır. Kitap sayısını ve sırasını koruyarak güncel diziyi aynı JSON dosyasına kaydedin.',
    "foreach ($kitaplar as $i => $kitap) {\n    if ($kitap['id'] == $id) {\n        $kitaplar[$i]['stok'] = (int) $stok;\n    }\n}\nfile_put_contents($dosya, json_encode($kitaplar, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));",
    ['`foreach` içindeki `$kitap` bir **kopyadır**; değişikliği `$kitaplar[$i][\'stok\']` üzerinden yap.', 'Formdan gelen `$id` metin, dosyadaki `id` sayıdır: `==` kullan ya da `(int) $id` ile çevir.', 'Kaydetmek: `file_put_contents($dosya, json_encode($kitaplar, ...))`.']),
   ('`siparisAdedi($liste)` fonksiyonunu tamamlayın. Her kitaptan en az 5 adet bulunması için toplam kaç adet sipariş gerektiğini **döndürün**. Örneğin 3 adet varsa 2 adet gerekir. Tüm kitapların stoğu en az 5 ise sonuç 0 olmalıdır.',
    "$toplam = 0;\nforeach ($liste as $kitap) {\n    if ($kitap['stok'] < 5) {\n        $toplam += 5 - $kitap['stok'];\n    }\n}\nreturn $toplam;",
    ['Toplamı döngüden önce 0 yap.', 'Yalnız stoğu 5’ten az olan kitaplar için `5 - stok` ekle; yoksa fazla stok toplamı düşürür.', '`return` döngünün **dışında**, en sonda durur.'])],
  yerles(kontroller('kitap_id', 'yeni_stok', 'id', 'stok', 27, 5, [0, 99, 100, -1, '3.5', 'abc', '5a'], V, V2, kitap((1, 'A', 'x', 0), (2, 'B', 'x', 1), (3, 'C', 'x', 3), (4, 'D', 'x', 4), (5, 'E', 'x', 20)),
    [C('27 numaralı kitabın stoğu 5', post=dict(kitap_id=27, yeni_stok=5), bak='dosya konum'), C('Son kitabın stoğu 0', post=dict(kitap_id=59, yeni_stok=0), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(kitap_id=3, yeni_stok=40), bak='dosya')],
    [C('Dosyadaki kitaplar', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), C('Bütün stoklar yeterli', veri=kitap((1, 'A', 'x', 5), (2, 'B', 'x', 30)), bak='~sonuc')]), 'kitaplar'),
  dict(kitap_id=27, yeni_stok=5), hoca=1, baslik='Kitap Stok Takibi', etiket='Sipariş edilecek adet', tablo='Kitap stokları', kolon='<th>Kitap adı</th><th>Yazar</th><th>Stok</th><th>Durum</th>', kayitlar='Kitapları',
  fn='siparisAdedi', y8='sipariş miktarını hesaplayın', y4='$id ve $stok', bosalt='$id = $stok', y6='Stok miktarını doğrulayın.', y7='Seçili kitabın stoğunu değiştirin ve diziyi JSON dosyasına yazın.',
  form=form('Stok güncelle', doldur(SECIM, et='Kitap', ad='kitap_id', sec='Kitap seçin', alan='kitap_adi') + giris('Yeni stok (0–99)', 'yeni_stok'), 'Güncelle'))

# ================================================================ 2. kafe
mal = lambda *l: [dict(id=a, ad=b, tedarikci=c, miktar=d) for a, b, c, d in l]
V = mal((4, 'Filtre kahve', 'Kordon Gıda', 14), (9, 'Süt', 'Ege Süt', 0), (15, 'Çikolata sosu', 'Kordon Gıda', 7), (22, 'Karton bardak', 'Alsancak Ambalaj', 60), (31, 'Limon', 'Pazar', 9))
V2 = mal((2, 'Çay', 'Rize Tarım', 25), (6, 'Şeker', 'Pazar', 3))
D('deneme2', 'Deneme 2 · Kafe Malzeme Takibi', 'kafe', '#8a4b1f', 'Kafenin deposunda sayım yapıldı. Göreviniz, seçilen malzemenin miktarını güncellemek ve her malzemeden en az 20 birim bulunması için kaç birim alınacağını hesaplamak.',
  'Sütün miktarını 0’dan 20’ye çıkarın. Alınacak birim 50’den 30’a düşmeli.', 'malzemeler.json', 'malzemeler', V,
  mal((1, 'Test A', 'Firma A', 0), (2, 'Test B', 'Firma B', 5), (3, 'Test C', 'Firma C', 30)), POST,
  [oku('malzemeler', 'malzemeler.json'), dolas('malzemeler', 'malzeme', ('ad', 'tedarikci', 'miktar'), 'malzeme'),
   durum('malzeme', 'miktar', '', 'Bitti', 0, 'Azaldı', 0, 'Yeterli', '== 0', '< 10', 'Miktar 0 ise “Bitti”, 1 ile 9 arasındaysa “Azaldı”, 10 veya daha fazlaysa “Yeterli” yazdırın.'),
   postal(('malzeme_id', 'id'), ('yeni_miktar', 'miktar')), temizle('Malzeme seçin ve miktar girin.', ' Miktar 0 olabilir.', 'id', 'miktar'), aralik('miktar', 0, 200, '0 ile 200 arasında bir tam sayı girin.', 'miktarı'),
   ('Seçilen malzemeyi `id` alanından bulun ve yalnızca onun `miktar` alanına yeni değeri **tam sayı** olarak yazın. Kayıt sayısını ve sırasını koruyarak diziyi aynı JSON dosyasına kaydedin.',
    "foreach ($malzemeler as $i => $malzeme) {\n    if ($malzeme['id'] == $id) {\n        $malzemeler[$i]['miktar'] = (int) $miktar;\n    }\n}\nfile_put_contents($dosya, json_encode($malzemeler, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));",
    ['Döngüde sıra numarasını da al: `foreach ($malzemeler as $i => $malzeme)`.', "Asıl diziyi değiştir: `$malzemeler[$i]['miktar'] = (int) $miktar;`", 'Kaydetme satırı döngü bittikten **sonra** gelir.']),
   ('`alinacakMiktar($liste)` fonksiyonunu tamamlayın. Her malzemeden en az 20 birim bulunması için toplam kaç birim alınması gerektiğini döndürün. Hepsi 20 ve üzeriyse sonuç 0 olmalıdır.',
    "$toplam = 0;\nforeach ($liste as $malzeme) {\n    if ($malzeme['miktar'] < 20) {\n        $toplam += 20 - $malzeme['miktar'];\n    }\n}\nreturn $toplam;", ['Eksik olan miktar `20 - miktar`.', 'Miktarı 20’den fazla olanları `if` ile dışarıda bırak.'])],
  yerles(kontroller('malzeme_id', 'yeni_miktar', 'id', 'miktar', 9, 20, [0, 200, 201, -5, '2,5', 'on'], V, V2, mal((1, 'A', 'x', 0), (2, 'B', 'x', 1), (3, 'C', 'x', 9), (4, 'D', 'x', 10), (5, 'E', 'x', 99)),
    [C('Sütün miktarı 20', post=dict(malzeme_id=9, yeni_miktar=20), bak='dosya konum'), C('İlk malzeme 0', post=dict(malzeme_id=4, yeni_miktar=0), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(malzeme_id=6, yeni_miktar=150), bak='dosya')],
    [C('Dosyadaki malzemeler', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), C('Hepsi yeterli', veri=mal((1, 'A', 'x', 20), (2, 'B', 'x', 90)), bak='~sonuc')]), 'malzemeler'),
  dict(malzeme_id=9, yeni_miktar=20), baslik='Kafe Malzeme Takibi', etiket='Alınacak birim', tablo='Depodaki malzemeler', kolon='<th>Malzeme</th><th>Tedarikçi</th><th>Miktar</th><th>Durum</th>', kayitlar='Malzemeleri',
  fn='alinacakMiktar', y8='alınacak miktarı hesaplayın', y4='$id ve $miktar', bosalt='$id = $miktar', y6='Miktarı doğrulayın.', y7='Seçili malzemenin miktarını değiştirin ve diziyi JSON dosyasına yazın.',
  form=form('Miktar güncelle', doldur(SECIM, et='Malzeme', ad='malzeme_id', sec='Malzeme seçin', alan='ad') + giris('Yeni miktar (0–200)', 'yeni_miktar'), 'Güncelle'))

# ================================================================ 3. not girişi
ogr = lambda *l: [dict(id=a, ad_soyad=b, bolum=c, puan=d) for a, b, c, d in l]
V = ogr((101, 'Elif Şahin', 'Bilgisayar Programcılığı', 72), (104, 'Mert Kaya', 'Bilgisayar Programcılığı', 49), (110, 'Zeynep Uçar', 'Web Tasarımı', 50), (117, 'Can Öztürk', 'Web Tasarımı', 88), (125, 'Derya Işık', 'Bilgisayar Programcılığı', 0))
V2 = ogr((7, 'Ali Gün', 'Web Tasarımı', 65), (9, 'Ece Su', 'Web Tasarımı', 70), (12, 'Oya Ak', 'Web Tasarımı', 33))
D('deneme3', 'Deneme 3 · Sınav Notu Girişi', 'notlar', '#2f4fa3', 'Öğretim görevlisi sınav notlarını sisteme giriyor. Göreviniz, seçilen öğrencinin notunu güncellemek ve sınıf ortalamasını hesaplamak.',
  'Derya Işık’ın notunu 0’dan 61’e değiştirin. Ortalama 51.8’den 64’e çıkmalı.', 'ogrenciler.json', 'ogrenciler', V,
  ogr((1, 'Test A', 'Bölüm A', 40), (2, 'Test B', 'Bölüm B', 60), (3, 'Test C', 'Bölüm C', 90)), POST,
  [oku('ogrenciler', 'ogrenciler.json'), dolas('ogrenciler', 'ogrenci', ('ad_soyad', 'bolum', 'puan'), 'öğrenci'),
   durum('ogrenci', 'puan', '', 'Kaldı', 0, 'Geçti', 0, 'Başarılı', '< 50', '< 70', 'Puan 50’den azsa “Kaldı”, 50 ile 69 arasındaysa “Geçti”, 70 veya daha fazlaysa “Başarılı” yazdırın.'),
   postal(('ogrenci_id', 'id'), ('yeni_puan', 'puan')), temizle('Öğrenci seçin ve not girin.', ' Not 0 olabilir.', 'id', 'puan'), aralik('puan', 0, 100, 'Not 0 ile 100 arasında olmalı.', 'notu'),
   ('Seçilen öğrenciyi `id` alanından bulun. Yalnızca onun `puan` alanına yeni notu **tam sayı** olarak yazın. Öğrenci sayısını ve sırasını koruyarak diziyi aynı JSON dosyasına kaydedin.',
    "foreach ($ogrenciler as $i => $ogrenci) {\n    if ($ogrenci['id'] == $id) {\n        $ogrenciler[$i]['puan'] = (int) $puan;\n    }\n}\nfile_put_contents($dosya, json_encode($ogrenciler, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));",
    ['`$ogrenci` kopyadır; `$ogrenciler[$i]` asıl kayıttır.', '`(int) $puan` metni tam sayıya çevirir.', 'Döngüden sonra `file_put_contents` ile kaydet.']),
   ('`sinifOrtalamasi($liste)` fonksiyonunu tamamlayın. Bütün puanların ortalamasını `round()` ile **virgülden sonra bir basamağa** yuvarlayıp döndürün. Liste boşsa 0 döndürün.',
    "if (count($liste) === 0) {\n    return 0;\n}\n$toplam = 0;\nforeach ($liste as $ogrenci) {\n    $toplam += $ogrenci['puan'];\n}\nreturn round($toplam / count($liste), 1);", ['Ortalama = toplam / `count($liste)`.', 'Boş listede bölen 0 olur; önce onu kontrol et ve `return 0;` yaz.', '`round($x, 1)` bir basamağa yuvarlar.'])],
  yerles(kontroller('ogrenci_id', 'yeni_puan', 'id', 'puan', 125, 61, [0, 100, 101, -1, '85.5', 'yetmiş'], V, V2, ogr((1, 'A', 'x', 0), (2, 'B', 'x', 49), (3, 'C', 'x', 50), (4, 'D', 'x', 69), (5, 'E', 'x', 70), (6, 'F', 'x', 100)),
    [C('125 numaranın notu 61', post=dict(ogrenci_id=125, yeni_puan=61), bak='dosya konum'), C('İlk öğrencinin notu 0', post=dict(ogrenci_id=101, yeni_puan=0), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(ogrenci_id=9, yeni_puan=100), bak='dosya')],
    [C('Dosyadaki öğrenciler', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), C('Boş liste', ek='$bosListe = sinifOrtalamasi([]);', bak='~bosListe')]), 'ogrenciler'),
  dict(ogrenci_id=125, yeni_puan=61), baslik='Sınav Notu Girişi', etiket='Sınıf ortalaması', tablo='Öğrenciler', kolon='<th>Ad soyad</th><th>Bölüm</th><th>Puan</th><th>Durum</th>', kayitlar='Öğrencileri',
  fn='sinifOrtalamasi', y8='ortalamayı hesaplayın', y4='$id ve $puan', bosalt='$id = $puan', y6='Notu doğrulayın.', y7='Seçili öğrencinin notunu değiştirin ve diziyi JSON dosyasına yazın.',
  form=form('Not gir', doldur(SECIM, et='Öğrenci', ad='ogrenci_id', sec='Öğrenci seçin', alan='ad_soyad') + giris('Yeni not (0–100)', 'yeni_puan'), 'Kaydet'))

# ================================================================ 4. bilet
kon = lambda *l: [dict(id=a, konser=b, salon=c, kalan=d, fiyat=e) for a, b, c, d, e in l]
V = kon((5, 'Caz Gecesi', 'Küçük Salon', 4, 350), (11, 'Yaylı Dörtlü', 'Ana Salon', 120, 200), (16, 'Türkü Akşamı', 'Açık Hava', 0, 150), (23, 'Rock Festivali', 'Açık Hava', 21, 500), (30, 'Çocuk Korosu', 'Ana Salon', 20, 80))
V2 = kon((1, 'Piyano Resitali', 'Ana Salon', 15, 100), (2, 'Halk Dansları', 'Açık Hava', 60, 90))
D('deneme4', 'Deneme 4 · Konser Bilet Satışı', 'bilet', '#7a2f6b', 'Bir kültür merkezi gişeden bilet satıyor. Göreviniz, satılan bileti kalan adetten düşmek ve elde kalan biletlerin toplam değerini hesaplamak. Bu kez yeni değer yazılmaz, **eldekinden çıkarılır**.',
  'Rock Festivali için 2 bilet satın. Kalan 21’den 19’a, biletlerin toplam değeri 37500’den 36500’e düşmeli.', 'konserler.json', 'konserler', V,
  kon((1, 'Test A', 'Salon A', 0, 100), (2, 'Test B', 'Salon B', 10, 100), (3, 'Test C', 'Salon C', 50, 100)), POST,
  [oku('konserler', 'konserler.json'), dolas('konserler', 'konser', ('konser', 'salon', 'kalan'), 'konser'),
   durum('konser', 'kalan', '', 'Tükendi', 0, 'Son biletler', 0, 'Satışta', '== 0', '<= 20', 'Kalan 0 ise “Tükendi”, 1 ile 20 arasındaysa “Son biletler”, 21 veya daha fazlaysa “Satışta” yazdırın.'),
   postal(('konser_id', 'id'), ('bilet_adedi', 'adet')), temizle('Konser seçin ve bilet adedini girin.', ' `"0"` boş sayılmaz; onu 6. soru reddeder.', 'id', 'adet'), aralik('adet', 1, 10, 'Bir seferde 1 ile 10 arasında bilet alınabilir.', 'bilet adedini'),
   ('Seçilen konseri `id` alanından bulun. `kalan` değerinden satılan adedi **çıkarın**. Eldekinden fazla bilet istenirse kalan 0 olmalı, eksiye düşmemelidir. Güncel diziyi aynı JSON dosyasına kaydedin.',
    "foreach ($konserler as $i => $konser) {\n    if ($konser['id'] == $id) {\n        $konserler[$i]['kalan'] = max(0, $konser['kalan'] - (int) $adet);\n    }\n}\nfile_put_contents($dosya, json_encode($konserler, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));",
    ["Yeni kalan = `$konser['kalan'] - (int) $adet`.", 'Eksiye düşmesin diye `max(0, …)` kullan ya da `if` ile 0 yap.', 'Sonra diziyi `json_encode` ile dosyaya yaz.']),
   ('`kalanDeger($liste)` fonksiyonunu tamamlayın. Her konser için `kalan` ile `fiyat` alanlarını çarpın ve bu değerlerin toplamını döndürün.',
    "$toplam = 0;\nforeach ($liste as $konser) {\n    $toplam += $konser['kalan'] * $konser['fiyat'];\n}\nreturn $toplam;", ['Her turda `kalan * fiyat` ekle.', '`$toplam +=` kullan; yalnız `=` yazarsan son konserin değeri kalır.'])],
  yerles(kontroller('konser_id', 'bilet_adedi', 'id', 'adet', 23, 2, [1, 10, 0, 11, -2, '1.5', 'iki'], V, V2, kon((1, 'A', 'x', 0, 1), (2, 'B', 'x', 1, 1), (3, 'C', 'x', 20, 1), (4, 'D', 'x', 21, 1)),
    [C('Rock Festivali’ne 2 bilet', post=dict(konser_id=23, bilet_adedi=2), bak='dosya konum'), C('4 bilet kalmışken 9 bilet', post=dict(konser_id=5, bilet_adedi=9), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(konser_id=1, bilet_adedi=10), bak='dosya')],
    [C('Dosyadaki konserler', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc')]), 'konserler'),
  dict(konser_id=23, bilet_adedi=2), baslik='Konser Bilet Satışı', etiket='Kalan biletlerin değeri', tablo='Konserler', kolon='<th>Konser</th><th>Salon</th><th>Kalan</th><th>Durum</th>', kayitlar='Konserleri',
  fn='kalanDeger', y8='kalan biletlerin değerini hesaplayın', y4='$id ve $adet', bosalt='$id = $adet', y6='Bilet adedini doğrulayın.', y7='Satılan bileti kalandan düşün ve diziyi JSON dosyasına yazın.',
  form=form('Bilet sat', doldur(SECIM, et='Konser', ad='konser_id', sec='Konser seçin', alan='konser') + giris('Bilet adedi (1–10)', 'bilet_adedi'), 'Sat'))

# ================================================================ 5. depo giriş/çıkış
uru = lambda *l: [dict(id=a, urun=b, raf=c, adet=d) for a, b, c, d in l]
V = uru((3, 'Klavye', 'A1', 12), (7, 'Fare', 'A2', 10), (13, 'Monitör', 'B1', 0), (19, 'USB kablo', 'C4', 45), (28, 'Kulaklık', 'B3', 6))
V2 = uru((1, 'Hoparlör', 'D1', 30), (4, 'Şarj aleti', 'D2', 2))
D('deneme5', 'Deneme 5 · Depo Giriş ve Çıkış', 'depo', '#a3472a', 'Depoya ürün giriyor ve depodan ürün çıkıyor. Göreviniz, seçilen işleme göre adedi artırmak ya da azaltmak ve kritik ürünleri saymak. Formda bu kez **üç** alan var.',
  'Monitör için “Giriş” seçip 15 yazın. Adet 0’dan 15’e çıkmalı, kritik ürün sayısı 3’ten 2’ye düşmeli.', 'urunler.json', 'urunler', V,
  uru((1, 'Test A', 'R1', 0), (2, 'Test B', 'R2', 8), (3, 'Test C', 'R3', 40)), POST,
  [oku('urunler', 'urunler.json'), dolas('urunler', 'urun', ('urun', 'raf', 'adet'), 'ürün'),
   durum('urun', 'adet', '', 'Boş', 0, 'Kritik', 0, 'Yeterli', '== 0', '<= 10', 'Adet 0 ise “Boş”, 1 ile 10 arasındaysa “Kritik”, 11 veya daha fazlaysa “Yeterli” yazdırın.'),
   postal(('urun_id', 'id'), ('hareket', 'hareket'), ('miktar', 'miktar')), temizle('Bütün alanları doldurun.', '', 'id', 'hareket', 'miktar'), aralik('miktar', 1, 50, 'Miktar 1 ile 50 arasında olmalı.', 'miktarı'),
   ('Seçilen ürünü `id` alanından bulun. `$hareket` değeri `giris` ise `adet` alanına miktarı **ekleyin**, `cikis` ise **çıkarın**. Adet 0’ın altına düşmemelidir. Güncel diziyi aynı JSON dosyasına kaydedin.',
    "foreach ($urunler as $i => $urun) {\n    if ($urun['id'] == $id) {\n        if ($hareket === 'giris') {\n            $urunler[$i]['adet'] += (int) $miktar;\n        } else {\n            $urunler[$i]['adet'] = max(0, $urun['adet'] - (int) $miktar);\n        }\n    }\n}\nfile_put_contents($dosya, json_encode($urunler, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));",
    ['Ürünü bulduktan sonra içeride ikinci bir `if` aç: `if ($hareket === \'giris\')`.', '`+=` ekler. Çıkışta `max(0, …)` eksiye düşmeyi önler.', 'Kaydetme satırı `foreach` bittikten sonra bir kez çalışır.']),
   ('`kritikSayisi($liste)` fonksiyonunu tamamlayın. Adedi 10 veya daha az olan **ürün sayısını** döndürün.',
    "$sayac = 0;\nforeach ($liste as $urun) {\n    if ($urun['adet'] <= 10) {\n        $sayac++;\n    }\n}\nreturn $sayac;", ['Adetleri toplama, kayıtları say: `$sayac++`.', 'Sayaç satırı `if` bloğunun içinde olmalı.'])],
  yerles(kontroller('urun_id', 'miktar', 'id', 'miktar', 13, 15, [1, 50, 0, 51, -3, '4,5', 'x'], V, V2, uru((1, 'A', 'x', 0), (2, 'B', 'x', 1), (3, 'C', 'x', 10), (4, 'D', 'x', 11)),
    [C('Monitöre 15 giriş', post=dict(urun_id=13, hareket='giris', miktar=15), bak='dosya konum'), C('Klavyeden 5 çıkış', post=dict(urun_id=3, hareket='cikis', miktar=5), bak='dosya'), C('6 kulaklık varken 40 çıkış', post=dict(urun_id=28, hareket='cikis', miktar=40), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(urun_id=4, hareket='giris', miktar=8), bak='dosya')],
    [C('Dosyadaki ürünler', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc')], ek=dict(hareket='giris')), 'urunler'),
  dict(urun_id=13, hareket='giris', miktar=15), baslik='Depo Giriş ve Çıkış', etiket='Kritik ürün sayısı', tablo='Ürünler', kolon='<th>Ürün</th><th>Raf</th><th>Adet</th><th>Durum</th>', kayitlar='Ürünleri',
  fn='kritikSayisi', y8='kritik ürünleri sayın', y4='$id, $hareket ve $miktar', bosalt='$id = $hareket = $miktar', y6='Miktarı doğrulayın.', y7='Harekete göre adedi değiştirin ve diziyi JSON dosyasına yazın.',
  form=form('Hareket ekle', doldur(SECIM, et='Ürün', ad='urun_id', sec='Ürün seçin', alan='urun') + '<label>Hareket<select name="hareket">\n<option value="">Hareket seçin</option>\n<option value="giris">Giriş</option>\n<option value="cikis">Çıkış</option>\n</select></label>\n' + giris('Miktar (1–50)', 'miktar'), 'Kaydet'))

# ================================================================ 6. görev ekleme
gor = lambda *l: [dict(id=a, baslik=b, ders=c, sure=d) for a, b, c, d in l]
V = gor((2, 'JSON okuma tekrarı', 'PHP', 30), (5, 'Tablo sorguları', 'Veri Tabanı', 90), (9, 'Kelime listesi', 'Almanca', 20), (6, 'Form doğrulama', 'PHP', 60))
V2 = gor((40, 'Sunum hazırla', 'Girişimcilik', 45))
D('deneme6', 'Deneme 6 · Görev Listesine Ekleme', 'gorevler', '#1f6f8b', 'Bir öğrenci çalışma planını tutuyor. Göreviniz, formdan gelen görevi listenin **sonuna eklemek** ve toplam çalışma süresini hesaplamak. Güncelleme yok, yeni kayıt var.',
  '“Döngü soruları”, PHP, 40 dakika ekleyin. Listede beş görev olmalı, yeni görevin id’si 10, toplam süre 240 olmalı.', 'gorevler.json', 'gorevler', V,
  gor((1, 'Test A', 'Ders A', 15), (2, 'Test B', 'Ders B', 45), (3, 'Test C', 'Ders C', 80)), POST,
  [oku('gorevler', 'gorevler.json'), dolas('gorevler', 'gorev', ('baslik', 'ders', 'sure'), 'görev'),
   durum('gorev', 'sure', '', 'Kısa', 0, 'Orta', 0, 'Uzun', '<= 30', '<= 60', 'Süre 30 veya daha azsa “Kısa”, 31 ile 60 arasındaysa “Orta”, 60’tan fazlaysa “Uzun” yazdırın.'),
   postal(('baslik', 'baslik'), ('ders', 'ders'), ('sure', 'sure')), temizle('Bütün alanları doldurun.', '', 'baslik', 'ders', 'sure'), aralik('sure', 5, 180, 'Süre 5 ile 180 dakika arasında olmalı.', 'süreyi'),
   ('Yeni görevi `$gorevler` dizisinin **sonuna** ekleyin. `id` değeri, listedeki en büyük `id` değerinin bir fazlası olmalı. `sure` tam sayı olarak yazılmalı. Alanların sırası `id`, `baslik`, `ders`, `sure`. Güncel diziyi aynı JSON dosyasına kaydedin.',
    "$yeniId = 0;\nforeach ($gorevler as $gorev) {\n    if ($gorev['id'] > $yeniId) {\n        $yeniId = $gorev['id'];\n    }\n}\n$gorevler[] = [\n    'id' => $yeniId + 1,\n    'baslik' => $baslik,\n    'ders' => $ders,\n    'sure' => (int) $sure\n];\nfile_put_contents($dosya, json_encode($gorevler, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));",
    ['En büyük id için döngüyle ara ya da `max(array_column($gorevler, \'id\'))` yaz. `count() + 1` yanlış olur: silinmiş kayıtlar var.', "Sona eklemek: `$gorevler[] = ['id' => …, 'baslik' => $baslik, …];`", 'Sonra diziyi dosyaya yaz.']),
   ('`toplamSure($liste)` fonksiyonunu tamamlayın. Bütün görevlerin `sure` değerlerinin toplamını döndürün.',
    "$toplam = 0;\nforeach ($liste as $gorev) {\n    $toplam += $gorev['sure'];\n}\nreturn $toplam;", ['Toplam döngüden önce 0.', '`return` döngüden sonra.'])],
  yerles({**kontroller('baslik', 'sure', 'baslik', 'sure', 'Döngü soruları', 40, [5, 180, 4, 181, '30 dk', '7.5'], V, V2, gor((1, 'A', 'x', 5), (2, 'B', 'x', 30), (3, 'C', 'x', 31), (4, 'D', 'x', 60), (5, 'E', 'x', 61)),
    [C('Yeni görev', post=dict(baslik='Döngü soruları', ders='PHP', sure=40), bak='dosya konum'), C('Tek kayıtlı listeye', veri=V2, post=dict(baslik='Özet çıkar', ders='Matematik', sure=25), bak='dosya')],
    [C('Dosyadaki görevler', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc')], ek=dict(ders='PHP'))}, 'gorevler'),
  dict(baslik='Döngü soruları', ders='PHP', sure=40), baslik='Çalışma Planı', etiket='Toplam süre (dakika)', tablo='Görevler', kolon='<th>Görev</th><th>Ders</th><th>Süre</th><th>Durum</th>', kayitlar='Görevleri',
  fn='toplamSure', y8='toplam süreyi hesaplayın', y4='$baslik, $ders ve $sure', bosalt='$baslik = $ders = $sure', y6='Süreyi doğrulayın.', y7='Yeni görevi dizinin sonuna ekleyin ve diziyi JSON dosyasına yazın.',
  form=form('Görev ekle', '<label>Görev<input name="baslik"></label>\n<label>Ders<input name="ders"></label>\n' + giris('Süre (5–180 dakika)', 'sure'), 'Ekle'))

# ================================================================ 7. randevu iptali
ran = lambda *l: [dict(id=a, musteri=b, hizmet=c, sure=d, kod=e) for a, b, c, d, e in l]
V = ran((14, 'Selin Ak', 'Saç kesimi', 45, '4821'), (18, 'Burak Tan', 'Sakal', 20, '0427'), (21, 'Ayşe Gül', 'Boya', 120, '9130'), (33, 'Onur Çelik', 'Saç kesimi', 60, '5502'))
V2 = ran((2, 'Deniz Er', 'Fön', 30, '1111'), (3, 'İpek Al', 'Boya', 90, '0007'))
D('deneme7', 'Deneme 7 · Randevu İptali', 'randevu', '#5b4aa0', 'Bir kuaför salonu randevuları onay koduyla iptal ediyor. Göreviniz, kodu doğru girilen randevuyu listeden **silmek** ve en uzun randevunun süresini bulmak.',
  'Ayşe Gül’ü seçip 9130 yazın. Listede üç randevu kalmalı, en uzun süre 120’den 60’a düşmeli.', 'randevular.json', 'randevular', V,
  ran((1, 'Test A', 'Hizmet A', 15, '1000'), (2, 'Test B', 'Hizmet B', 45, '2000'), (3, 'Test C', 'Hizmet C', 90, '3000')), POST,
  [oku('randevular', 'randevular.json'), dolas('randevular', 'randevu', ('musteri', 'hizmet', 'sure'), 'randevu'),
   durum('randevu', 'sure', '', 'Kısa', 0, 'Normal', 0, 'Uzun', '< 30', '<= 60', 'Süre 30’dan azsa “Kısa”, 30 ile 60 arasındaysa “Normal”, 60’tan fazlaysa “Uzun” yazdırın.'),
   postal(('randevu_id', 'id'), ('onay_kodu', 'kod')), temizle('Randevu seçin ve onay kodunu girin.', '', 'id', 'kod'),
   ('Önceki kontrolde hata yoksa onay kodunu kontrol edin. Kod **tam 4 karakter** olmalı ve yalnızca rakamlardan oluşmalıdır. Geçersiz girişte `$hata` değişkenine “Onay kodu 4 rakamdan oluşmalı.” yazın.',
    "if ($hata === '' && (!ctype_digit($kod) || strlen($kod) !== 4)) {\n    $hata = 'Onay kodu 4 rakamdan oluşmalı.';\n}", ['Uzunluk için `strlen($kod)`, rakam kontrolü için `ctype_digit($kod)`.', 'Kodu `(int)` ile sayıya çevirme: `0427` sayıya dönünce 427 olur.']),
   ('`id` değeri `$id`, `kod` değeri `$kod` ile eşleşen randevuyu listeden **silin**. İkisi birden tutmuyorsa liste değişmemelidir. Kalan randevuların sırası korunmalı, dosyada yine köşeli parantezle başlayan bir **liste** olmalıdır. Güncel diziyi aynı JSON dosyasına kaydedin.',
    "$kalanlar = [];\nforeach ($randevular as $randevu) {\n    if ($randevu['id'] == $id && $randevu['kod'] === $kod) {\n        continue;\n    }\n    $kalanlar[] = $randevu;\n}\nfile_put_contents($dosya, json_encode($kalanlar, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));",
    ['En kolay yol: boş bir dizi aç, silinecek kayıt **dışındakileri** içine ekle.', '`unset($randevular[$i])` kullanırsan sırada boşluk kalır ve JSON `{` ile başlar; `array_values()` ile düzelt.', 'İki koşul `&&` ile bağlanır.']),
   ('`enUzunSure($liste)` fonksiyonunu tamamlayın. En uzun randevunun `sure` değerini döndürün. Liste boşsa 0 döndürün.',
    "$enUzun = 0;\nforeach ($liste as $randevu) {\n    if ($randevu['sure'] > $enUzun) {\n        $enUzun = $randevu['sure'];\n    }\n}\nreturn $enUzun;", ['Başta `$enUzun = 0;` de, daha büyüğünü görünce değiştir.', 'Kısa yol: `max(array_column($liste, \'sure\'))`, ama boş listede hata verir.'])],
  yerles(kontroller('randevu_id', 'onay_kodu', 'id', 'kod', 21, 9130, ['0427', '123', '12345', '12a4', '-123'], V, V2, ran((1, 'A', 'x', 29, '1'), (2, 'B', 'x', 30, '1'), (3, 'C', 'x', 60, '1'), (4, 'D', 'x', 61, '1')),
    [C('Doğru kodla iptal', post=dict(randevu_id=21, onay_kodu='9130'), bak='dosya konum'), C('0 ile başlayan kod', post=dict(randevu_id=18, onay_kodu='0427'), bak='dosya'), C('Yanlış kod', post=dict(randevu_id=14, onay_kodu='9130'), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(randevu_id=2, onay_kodu='1111'), bak='dosya')],
    [C('Dosyadaki randevular', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), C('Boş liste', ek='$bosListe = enUzunSure([]);', bak='~bosListe')]), 'randevular'),
  dict(randevu_id=21, onay_kodu='9130'), baslik='Randevu İptali', etiket='En uzun randevu (dakika)', tablo='Randevular', kolon='<th>Müşteri</th><th>Hizmet</th><th>Süre</th><th>Durum</th>', kayitlar='Randevuları',
  fn='enUzunSure', y8='en uzun süreyi bulun', y4='$id ve $kod', bosalt='$id = $kod', y6='Onay kodunu doğrulayın.', y7='Eşleşen randevuyu silin ve kalan listeyi JSON dosyasına yazın.',
  form=form('Randevu iptal et', doldur(SECIM, et='Randevu', ad='randevu_id', sec='Randevu seçin', alan='musteri') + giris('Onay kodu (4 rakam)', 'onay_kodu'), 'İptal et'))

# ================================================================ 8. kargo arama (GET)
kar = lambda *l: [dict(id=a, alici=b, sehir=c, gun=d) for a, b, c, d in l]
V = kar((301, 'Hakan Yurt', 'İzmir', 1), (305, 'Pelin Koç', 'Ankara', 6), (312, 'Emre Sarı', 'İzmir', 4), (318, 'Gizem Ünal', 'Bursa', 2), (327, 'Tolga Er', 'İzmir', 8))
V2 = kar((1, 'Nil Ay', 'Bursa', 3), (2, 'Kaan Öz', 'Ankara', 3), (3, 'Su Can', 'Bursa', 9))
def K8(ad, **k): return C(ad, **k)
D('deneme8', 'Deneme 8 · Kargo Arama', 'kargo', '#376b2f', 'Bir kargo şubesi bekleyen paketleri şehre ve bekleme gününe göre arıyor. Göreviniz aramayı çalıştırmak. Bu kez form **GET** ile gönderilir, dosyaya yazılmaz: şarta uyan kayıtlar yeni bir diziye toplanır.',
  'İzmir ve en az 4 gün aratın. Adreste ?sehir=İzmir&gun=4 görünmeli, tabloda iki kargo kalmalı.', 'kargolar.json', 'kargolar', V,
  kar((1, 'Test A', 'İzmir', 0), (2, 'Test B', 'Ankara', 3), (3, 'Test C', 'Bursa', 7)), GET,
  [oku('kargolar', 'kargolar.json'), dolas('sonuclar', 'kargo', ('alici', 'sehir', 'gun'), 'kargo'),
   durum('kargo', 'gun', '', 'Yolda', 0, 'Bekliyor', 0, 'Gecikti', '<= 2', '<= 5', 'Gün 0–2 ise “Yolda”, 3–5 ise “Bekliyor”, 6 veya daha fazlaysa “Gecikti” yazdırın.'),
   ('Adresteki (GET) `sehir` değerini `$sehir`, `gun` değerini `$gun` değişkenine atayın. Sayfa ilk açıldığında adreste bu değerler yoktur; o zaman ikisi de **boş metin** olmalı ve uyarı çıkmamalıdır.', "$sehir = $_GET['sehir'] ?? '';\n$gun = $_GET['gun'] ?? '';", ["`method=\"get\"` olan formun değerleri `$_GET` dizisine gelir.", "`$_GET['gun'] ?? ''`: değer yoksa boş metin verir."]),
   ('`$sehir` ve `$gun` değerlerinin başındaki ve sonundaki boşlukları temizleyin. `$gun` boşsa değerini `"0"` yapın. Şehir boş kalabilir; boş şehir “hepsi” demektir.', "$sehir = trim($sehir);\n$gun = trim($gun);\nif ($gun === '') {\n    $gun = '0';\n}", ['Önce `trim`, sonra boşluk kontrolü.', "Boşsa hata verme, varsayılan değer ata: `$gun = '0';`"]),
   ('`$gun` yalnızca rakamlardan oluşan 0–30 arası bir tam sayı değilse `$hata` değişkenine “Gün 0 ile 30 arasında olmalı.” yazın.', "if (!ctype_digit($gun) || $gun > 30) {\n    $hata = 'Gün 0 ile 30 arasında olmalı.';\n}", ['`!ctype_digit($gun)` rakam dışı girişi yakalar.', 'İki ret koşulu `||` ile bağlanır.']),
   ('`$kargolar` dizisini dolaşın. Bekleme günü `$gun` değerine **eşit veya büyük** olan ve şehri `$sehir` ile aynı olan kargoları `$sonuclar` dizisine ekleyin. `$sehir` boşsa şehre bakılmamalıdır.',
    "foreach ($kargolar as $kargo) {\n    if ($kargo['gun'] >= $gun && ($sehir === '' || $kargo['sehir'] === $sehir)) {\n        $sonuclar[] = $kargo;\n    }\n}", ['Uyan kaydı eklemek: `$sonuclar[] = $kargo;`', "Şehir koşulu: `($sehir === '' || $kargo['sehir'] === $sehir)`. Parantezi unutma, `&&` önce çalışır."]),
   ('`enCokBekleyen($liste)` fonksiyonunu tamamlayın. En çok gündür bekleyen kargonun `alici` adını döndürün. Liste boşsa `"—"` döndürün.',
    "$ad = '—';\n$enCok = -1;\nforeach ($liste as $kargo) {\n    if ($kargo['gun'] > $enCok) {\n        $enCok = $kargo['gun'];\n        $ad = $kargo['alici'];\n    }\n}\nreturn $ad;", ['İki değişken tut: şimdiye kadarki en büyük gün ve o kaydın alıcısı.', 'Daha büyüğünü görünce **ikisini birden** değiştir.'])],
  yerles({1: [K8('Dosyadaki kayıtlar', bak='$@'), K8('Dosyada başka kayıtlar varken', veri=V2, bak='$@')], 2: [K8('Tablo', bak='tablo'), K8('Şehir seçilince', get=dict(sehir='İzmir', gun=''), bak='tablo'), K8('Dosyada başka kayıtlar varken', veri=V2, bak='tablo')],
   3: [K8('Sınır değerler', veri=kar((1, 'A', 'x', 0), (2, 'B', 'x', 2), (3, 'C', 'x', 3), (4, 'D', 'x', 5), (5, 'E', 'x', 6)), bak='tablo')],
   4: [K8('Arama yapılınca', get=dict(sehir='İzmir', gun=4), bos='5 6 7', bak='$sehir $gun'), K8('Sayfa ilk açılınca', bos='5 6 7', bak='$sehir $gun uyari')],
   5: [K8('Boşluklu giriş', get=dict(sehir=' İzmir ', gun=' 4 '), bos='6 7', bak='$sehir $gun'), K8('Gün boş', get=dict(sehir='', gun='  '), bos='6 7', bak='$sehir $gun')],
   6: [K8(f'Gün: {x}', get=dict(sehir='', gun=x), bos='7', bak='$hata') for x in (0, 30, 31, -1, '2.5', 'üç')] + [K8('Gün boş bırakılınca', get=dict(sehir='', gun=''), bos='7', bak='$hata')],
   7: [K8('İzmir, en az 4 gün', get=dict(sehir='İzmir', gun=4), bak='$sonuclar'), K8('Bütün şehirler, en az 6 gün', get=dict(sehir='', gun=6), bak='$sonuclar'), K8('Arama yokken', bak='$sonuclar'), K8('Uyan kargo yok', get=dict(sehir='Bursa', gun=20), bak='$sonuclar')],
   8: [K8('Dosyadaki kargolar', bak='~sonuc'), K8('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), K8('Boş liste', ek='$bosListe = enCokBekleyen([]);', bak='~bosListe')]}, 'kargolar'),
  dict(sehir='İzmir', gun=4), basla8="return '…';", baslik='Kargo Arama', etiket='En çok bekleyen alıcı', tablo='Bulunan kargolar', kolon='<th>Alıcı</th><th>Şehir</th><th>Gün</th><th>Durum</th>', kayitlar='Bulunan kargoları',
  fn='enCokBekleyen', y8='en çok bekleyen alıcıyı bulun',
  form=form('Kargo ara', '<label>Şehir<select name="sehir">\n<option value="">Bütün şehirler</option>\n<option>İzmir</option>\n<option>Ankara</option>\n<option>Bursa</option>\n</select></label>\n' + giris('En az gün (0–30)', 'gun'), 'Ara', 'get'))
