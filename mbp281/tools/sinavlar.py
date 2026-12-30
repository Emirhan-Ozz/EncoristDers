"""MBP281 sınav provaları: finalin söylenen biçimi, 8 soru, tek şablon, çözümü 45-50 satır (build.py sayar).
İskelet ve yardımcılar denemeler.py'den gelir; durumlar dörtlü, formlar daha uzun, 6. soruda iki kontrol var."""
from denemeler import *
from denemeler import DENEME

def durum4(tek, a, metin, l, son, on=''):
    """l: [(koşul, durum)], on: karşılaştırılan değeri hesaplayan satır"""
    v = '$ortalama' if on else f"${tek}['{a}']"
    k = (on + '\n' if on else '') + ' '.join(f"{'if' if i == 0 else 'elseif'} ({v} {x}) {{\n    $durum = '{d}';\n}}" for i, (x, d) in enumerate(l)) + f" else {{\n    $durum = '{son}';\n}}"
    return (f'Her satırı yazdırmadan önce `if`, `elseif` ve `else` ile `$durum` değerini belirleyin. {metin}', k,
        [(f'Önce ortalamayı bir değişkene al, sonra onu karşılaştır.' if on else f"Karşılaştırılacak değer: `{v}`."), 'Dört durum = bir `if`, iki `elseif`, bir `else`. En uçtaki koşuldan başla; ilk doğru olan çalışır.'])
def kaydet(D_): return f'file_put_contents($dosya, json_encode(${D_}, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));'

# ================================================================ 1. üyelik: ekle + ikinci alanı değiştir
uye = lambda *l: [dict(id=a, ad_soyad=b, paket=c, kalan_gun=d) for a, b, c, d in l]
V = uye((6, 'Barış Tekin', 'Aylık', 3), (11, 'Sude Aras', 'Yıllık', 210), (15, 'Kerem Usta', 'Aylık', 0), (24, 'İlayda Koç', 'Aylık', 19), (32, 'Volkan Eren', 'Yıllık', 7))
V2 = uye((2, 'Naz Uysal', 'Yıllık', 90), (5, 'Efe Dinç', 'Aylık', 1))
k = kontroller('uye_id', 'eklenen_gun', 'id', 'gun', 15, 30, [1, 365, 0, 366, -5, '7.5', 'otuz'], V, V2, uye((1, 'A', 'x', 0), (2, 'B', 'x', 1), (3, 'C', 'x', 7), (4, 'D', 'x', 8), (5, 'E', 'x', 30), (6, 'F', 'x', 31)),
    [C('Kerem Usta’ya 30 gün, Aylık', post=dict(uye_id=15, paket='Aylık', eklenen_gun=30), bak='dosya konum'), C('Kalan günün üstüne ekleme ve paket değişimi', post=dict(uye_id=6, paket='Yıllık', eklenen_gun=365), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(uye_id=2, paket='Aylık', eklenen_gun=10), bak='dosya')],
    [C('Dosyadaki üyeler', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), C('Sınır: 7 ve 8 gün', veri=uye((1, 'A', 'x', 7), (2, 'B', 'x', 8)), bak='~sonuc')], ek=dict(paket='Yıllık'))
k[6] += [C(f'Aylık pakete {x} gün', post=dict(uye_id=15, paket='Aylık', eklenen_gun=x), bos='7', bak='$hata') for x in (31, 32)]
D('sinav1', 'Prova 1 · Spor Salonu Üyeliği', 'spor', '#1d6b52', 'Bir spor salonu üyelik sürelerini takip ediyor. Göreviniz, seçilen üyenin süresini uzatmak, paketini güncellemek ve yakında yenilenmesi gereken üyelikleri saymak.',
  'Kerem Usta için “Aylık” seçip 30 yazın. Kalan gün 0’dan 30’a çıkmalı, yenilenecek üyelik 3’ten 2’ye düşmeli.', 'uyeler.json', 'uyeler', V,
  uye((1, 'Test A', 'Aylık', 0), (2, 'Test B', 'Aylık', 12), (3, 'Test C', 'Yıllık', 150)), POST,
  [oku('uyeler', 'uyeler.json'), dolas('uyeler', 'uye', ('ad_soyad', 'paket', 'kalan_gun'), 'üye'),
   durum4('uye', 'kalan_gun', 'Kalan gün 0 ise “Süresi doldu”, 1–7 ise “Bitiyor”, 8–30 ise “Aktif”, 31 veya daha fazlaysa “Uzun süreli” yazdırın.', [('== 0', 'Süresi doldu'), ('<= 7', 'Bitiyor'), ('<= 30', 'Aktif')], 'Uzun süreli'),
   postal(('uye_id', 'id'), ('paket', 'paket'), ('eklenen_gun', 'gun')), temizle('Bütün alanları doldurun.', '', 'id', 'paket', 'gun'),
   ('Önceki kontrolde hata yoksa iki kontrol yapın. **a)** `$gun` yalnızca rakamlardan oluşan 1–365 arası bir tam sayı değilse `$hata` değişkenine “Gün 1 ile 365 arasında olmalı.” yazın. **b)** Hâlâ hata yoksa ve `$paket` değeri `Aylık` iken gün 31’den fazlaysa “Aylık pakete en çok 31 gün eklenir.” yazın.',
    "if ($hata === '' && (!ctype_digit($gun) || $gun < 1 || $gun > 365)) {\n    $hata = 'Gün 1 ile 365 arasında olmalı.';\n}\nif ($hata === '' && $paket === 'Aylık' && $gun > 31) {\n    $hata = 'Aylık pakete en çok 31 gün eklenir.';\n}",
    ["İki ayrı `if` yaz; ikisi de `$hata === ''` ile başlasın.", 'a şıkkında ret koşulları `||` ile, b şıkkında üç koşul `&&` ile bağlanır.']),
   ('Seçilen üyeyi `id` alanından bulun. `kalan_gun` değerine girilen günü **ekleyin** ve `paket` alanına seçilen paketi yazın. Üye sayısını ve sırasını koruyarak güncel diziyi aynı JSON dosyasına kaydedin.',
    "foreach ($uyeler as $i => $uye) {\n    if ($uye['id'] == $id) {\n        $uyeler[$i]['kalan_gun'] += (int) $gun;\n        $uyeler[$i]['paket'] = $paket;\n    }\n}\n" + kaydet('uyeler'),
    ['Sıra numarasını da al: `foreach ($uyeler as $i => $uye)`.', "`+=` eldekinin üstüne ekler: `$uyeler[$i]['kalan_gun'] += (int) $gun;`", 'İki alan da aynı `if` bloğunda değişir; kaydetme satırı döngüden sonra gelir.']),
   ('`yenilenecekSayisi($liste)` fonksiyonunu tamamlayın. Kalan günü 7 veya daha az olan **üye sayısını** döndürün.',
    "$sayac = 0;\nforeach ($liste as $uye) {\n    if ($uye['kalan_gun'] <= 7) {\n        $sayac++;\n    }\n}\nreturn $sayac;", ['Günleri toplama, üyeleri say: `$sayac++`.', '`return $sayac;` döngünün dışında durur.'])],
  yerles(k, 'uyeler'), dict(uye_id=15, paket='Aylık', eklenen_gun=30), baslik='Spor Salonu Üyeliği', etiket='Yenilenecek üyelik', tablo='Üyeler', kolon='<th>Ad soyad</th><th>Paket</th><th>Kalan gün</th><th>Durum</th>', kayitlar='Üyeleri',
  fn='yenilenecekSayisi', y8='yenilenecek üyelikleri sayın', y4='$id, $paket ve $gun', bosalt='$id = $paket = $gun', y6='Gün sayısını ve paketi doğrulayın.', y7='Seçili üyenin süresini uzatın ve diziyi JSON dosyasına yazın.',
  form=form('Süre uzat', doldur(SECIM, et='Üye', ad='uye_id', sec='Üye seçin', alan='ad_soyad') + '<label>Paket<select name="paket">\n<option value="">Paket seçin</option>\n<option>Aylık</option>\n<option>Yıllık</option>\n</select></label>\n' + giris('Eklenecek gün (1–365)', 'eklenen_gun'), 'Uzat'))

# ================================================================ 2. kantin: stok kontrolü + iki sayaç
kan = lambda *l: [dict(id=a, urun=b, fiyat=c, stok=d, satilan=e) for a, b, c, d, e in l]
V = kan((3, 'Simit', 15, 24, 41), (8, 'Ayran', 20, 2, 38), (12, 'Tost', 60, 0, 26), (17, 'Su', 10, 75, 40), (25, 'Kek', 25, 11, 9))
V2 = kan((1, 'Çay', 12, 90, 5), (4, 'Poğaça', 18, 6, 14), (7, 'Meyve suyu', 30, 15, 14))
k = kontroller('urun_id', 'satis_adedi', 'id', 'adet', 3, 4, [1, 20, 0, 21, -2, '1,5', 'iki'], V, V2, kan((1, 'A', 1, 0, 0), (2, 'B', 1, 1, 0), (3, 'C', 1, 5, 0), (4, 'D', 1, 6, 0), (5, 'E', 1, 50, 0), (6, 'F', 1, 51, 0)),
    [C('4 simit', post=dict(urun_id=3, satis_adedi=4), bak='dosya konum'), C('Stoğun tamamı', post=dict(urun_id=8, satis_adedi=2), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(urun_id=7, satis_adedi=1), bak='dosya')],
    [C('Dosyadaki ürünler', bak='~sonuc'), C('En çok satan ilk sırada değilken', veri=V2, bak='~sonuc'), C('Boş liste', ek='$bosListe = enCokSatan([]);', bak='~bosListe')])
k[6] += [C('Stokta 2 varken 3 ayran', post=dict(urun_id=8, satis_adedi=3), bos='7', bak='$hata'), C('Stokta 2 varken 2 ayran', post=dict(urun_id=8, satis_adedi=2), bos='7', bak='$hata'), C('Stoğu biten ürün', post=dict(urun_id=12, satis_adedi=1), bos='7', bak='$hata')]
D('sinav2', 'Prova 2 · Kantin Satışı', 'kantin', '#96511a', 'Okul kantininde kasadan satış yapılıyor. Göreviniz, satılan ürünü stoktan düşmek, satış sayısını artırmak ve en çok satan ürünü bulmak. Stokta olmayan ürün satılamaz.',
  'Simitten 4 tane satın. Stok 24’ten 20’ye düşmeli. Ayrandan 3 tane isteyince “Stokta bu kadar ürün yok.” yazmalı.', 'urunler.json', 'urunler', V,
  kan((1, 'Test A', 10, 0, 3), (2, 'Test B', 20, 8, 7), (3, 'Test C', 30, 60, 5)), POST,
  [oku('urunler', 'urunler.json'), dolas('urunler', 'urun', ('urun', 'fiyat', 'stok'), 'ürün'),
   durum4('urun', 'stok', 'Stok 0 ise “Tükendi”, 1–5 ise “Azaldı”, 6–50 ise “Var”, 51 veya daha fazlaysa “Bol” yazdırın.', [('== 0', 'Tükendi'), ('<= 5', 'Azaldı'), ('<= 50', 'Var')], 'Bol'),
   postal(('urun_id', 'id'), ('satis_adedi', 'adet')), temizle('Ürün seçin ve adet girin.', '', 'id', 'adet'),
   ('Önceki kontrolde hata yoksa iki kontrol yapın. **a)** `$adet` yalnızca rakamlardan oluşan 1–20 arası bir tam sayı değilse `$hata` değişkenine “Adet 1 ile 20 arasında olmalı.” yazın. **b)** Seçilen ürünü `$urunler` dizisinde bulun; hâlâ hata yoksa ve istenen adet ürünün stoğundan fazlaysa “Stokta bu kadar ürün yok.” yazın.',
    "if ($hata === '' && (!ctype_digit($adet) || $adet < 1 || $adet > 20)) {\n    $hata = 'Adet 1 ile 20 arasında olmalı.';\n}\nforeach ($urunler as $urun) {\n    if ($hata === '' && $urun['id'] == $id && $adet > $urun['stok']) {\n        $hata = 'Stokta bu kadar ürün yok.';\n    }\n}",
    ['b şıkkı için bir `foreach` gerekir: stok bilgisi dizinin içinde.', "Döngüdeki koşul: hata yok, `id` tutuyor, `$adet > $urun['stok']`. Üçü `&&` ile bağlanır."]),
   ('Seçilen ürünü `id` alanından bulun. `stok` değerinden adedi **çıkarın**, `satilan` değerine adedi **ekleyin**. Ürün sayısını ve sırasını koruyarak güncel diziyi aynı JSON dosyasına kaydedin.',
    "foreach ($urunler as $i => $urun) {\n    if ($urun['id'] == $id) {\n        $urunler[$i]['stok'] -= (int) $adet;\n        $urunler[$i]['satilan'] += (int) $adet;\n    }\n}\n" + kaydet('urunler'),
    ['`$urun` kopyadır; `$urunler[$i]` asıl kayıttır.', '`-=` çıkarır, `+=` ekler. Stok yetmezse sayfa buraya hiç gelmez, 6. soru durdurur.', 'Döngü bitince `file_put_contents` ile kaydet.']),
   ('`enCokSatan($liste)` fonksiyonunu tamamlayın. `satilan` değeri en büyük olan ürünün `urun` adını döndürün. Eşitlikte listede önce gelen yazılır. Liste boşsa `"—"` döndürün.',
    "$ad = '—';\n$enCok = -1;\nforeach ($liste as $urun) {\n    if ($urun['satilan'] > $enCok) {\n        $enCok = $urun['satilan'];\n        $ad = $urun['urun'];\n    }\n}\nreturn $ad;", ['İki değişken tut: en büyük satış ve o ürünün adı.', 'Daha büyüğünü görünce **ikisini birden** değiştir. `>` yazarsan eşitlikte ilk ürün kalır.'])],
  yerles(k, 'urunler'), dict(urun_id=3, satis_adedi=4), basla8="return '…';", baslik='Kantin Satışı', etiket='En çok satan', tablo='Ürünler', kolon='<th>Ürün</th><th>Fiyat</th><th>Stok</th><th>Durum</th>', kayitlar='Ürünleri',
  fn='enCokSatan', y8='en çok satan ürünü bulun', y4='$id ve $adet', bosalt='$id = $adet', y6='Adedi ve stoğu kontrol edin.', y7='Stoğu ve satış sayısını değiştirin, diziyi JSON dosyasına yazın.',
  form=form('Satış yap', doldur(SECIM, et='Ürün', ad='urun_id', sec='Ürün seçin', alan='urun') + giris('Adet (1–20)', 'satis_adedi'), 'Sat'))

# ================================================================ 3. vize ve final: ortalama hesabı
nt = lambda *l: [dict(id=a, ad_soyad=b, vize=c, final=d) for a, b, c, d in l]
V = nt((201, 'Aslı Demir', 80, 90), (207, 'Tuna Kılıç', 45, 40), (213, 'Melis Yıldız', 60, 55), (220, 'Arda Şen', 70, 0), (226, 'Eylül Tan', 65, 78))
V2 = nt((1, 'Can Ay', 100, 20), (2, 'Lale Su', 10, 80), (3, 'Umut Er', 50, 50))
ORT = "$ortalama = $ogrenci['vize'] * 0.4 + $ogrenci['final'] * 0.6;"
k = kontroller('ogrenci_id', 'final', 'id', 'final', 220, 64, [0, 100, 101, -1, '85.5', 'yüz'], V, V2, nt((1, 'A', 100, 0), (2, 'B', 49, 50), (3, 'C', 50, 50), (4, 'D', 69, 70), (5, 'E', 70, 70), (6, 'F', 84, 85), (7, 'G', 85, 85)),
    [C('220 numaranın finali 64', post=dict(ogrenci_id=220, vize=70, final=64), bak='dosya konum'), C('İki not birden değişince', post=dict(ogrenci_id=201, vize=0, final=100), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(ogrenci_id=2, vize=55, final=65), bak='dosya')],
    [C('Dosyadaki öğrenciler', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), C('Ortalama tam 50', veri=nt((1, 'A', 50, 50), (2, 'B', 49, 50)), bak='~sonuc')], ek=dict(vize='70'))
k[6] += [C(f'Vize: {x}', post=dict(ogrenci_id=220, vize=x, final=64), bos='7', bak='$hata') for x in (100, 101, 'on')] + [C('İkisi de hatalı: ilk mesaj kalır', post=dict(ogrenci_id=220, vize=200, final=200), bos='7', bak='$hata')]
D('sinav3', 'Prova 3 · Vize ve Final Notu', 'ortalama', '#2b4c8f', 'Bir öğretim görevlisi vize ve final notlarını giriyor. Ortalama, vizenin %40’ı ile finalin %60’ının toplamıdır. Göreviniz notları güncellemek ve dersi geçen öğrencileri saymak.',
  'Arda Şen’in vizesini 70, finalini 64 yapın. Durumu “Kaldı”dan “Geçti”ye dönmeli, geçen öğrenci sayısı 3’ten 4’e çıkmalı.', 'notlar.json', 'notlar', V,
  nt((1, 'Test A', 30, 40), (2, 'Test B', 60, 60), (3, 'Test C', 90, 95)), POST,
  [oku('notlar', 'notlar.json'), dolas('notlar', 'ogrenci', ('ad_soyad', 'vize', 'final'), 'öğrenci'),
   durum4('ogrenci', '', 'Önce ortalamayı bulun: vizenin 0.4 katı ile finalin 0.6 katının toplamı. Ortalama 85 ve üzeriyse “Pekiyi”, 70 ve üzeriyse “İyi”, 50 ve üzeriyse “Geçti”, daha azsa “Kaldı” yazdırın.', [('>= 85', 'Pekiyi'), ('>= 70', 'İyi'), ('>= 50', 'Geçti')], 'Kaldı', ORT),
   postal(('ogrenci_id', 'id'), ('vize', 'vize'), ('final', 'final')), temizle('Öğrenci seçin ve iki notu da girin.', ' Not 0 olabilir.', 'id', 'vize', 'final'),
   ('Önceki kontrolde hata yoksa iki notu ayrı ayrı kontrol edin. Notlar yalnızca rakamlardan oluşan 0–100 arası tam sayılar olmalı. **a)** Vize geçersizse `$hata` değişkenine “Vize 0 ile 100 arasında olmalı.” yazın. **b)** Hâlâ hata yoksa ve final geçersizse “Final 0 ile 100 arasında olmalı.” yazın.',
    "if ($hata === '' && (!ctype_digit($vize) || $vize > 100)) {\n    $hata = 'Vize 0 ile 100 arasında olmalı.';\n}\nif ($hata === '' && (!ctype_digit($final) || $final > 100)) {\n    $hata = 'Final 0 ile 100 arasında olmalı.';\n}",
    ['Aynı kontrolü iki değişken için iki kez yaz.', "İkinci `if` de `$hata === ''` ile başlamalı; yoksa ilk mesajın üstüne yazar.", '`ctype_digit` eksi işaretini zaten reddeder, `< 0` yazman gerekmez.']),
   ('Seçilen öğrenciyi `id` alanından bulun. `vize` ve `final` alanlarına yeni notları **tam sayı** olarak yazın. Öğrenci sayısını ve sırasını koruyarak güncel diziyi aynı JSON dosyasına kaydedin.',
    "foreach ($notlar as $i => $ogrenci) {\n    if ($ogrenci['id'] == $id) {\n        $notlar[$i]['vize'] = (int) $vize;\n        $notlar[$i]['final'] = (int) $final;\n    }\n}\n" + kaydet('notlar'),
    ["Asıl diziyi değiştir: `$notlar[$i]['vize'] = (int) $vize;`", 'İki not aynı `if` bloğunda yazılır.', 'Kaydetme satırı döngü bittikten sonra bir kez çalışır.']),
   ('`gecenSayisi($liste)` fonksiyonunu tamamlayın. Ortalaması 50 veya daha fazla olan **öğrenci sayısını** döndürün. Ortalama 3. sorudaki gibi hesaplanır.',
    "$sayac = 0;\nforeach ($liste as $ogrenci) {\n    " + ORT + "\n    if ($ortalama >= 50) {\n        $sayac++;\n    }\n}\nreturn $sayac;", ['Fonksiyon dışarıdaki `$ortalama` değişkenini görmez; döngüde yeniden hesapla.', 'Koşul doğruysa `$sayac++`, en sonda `return $sayac;`.'])],
  yerles(k, 'notlar'), dict(ogrenci_id=220, vize=70, final=64), baslik='Vize ve Final Notu', etiket='Dersi geçen öğrenci', tablo='Öğrenciler', kolon='<th>Ad soyad</th><th>Vize</th><th>Final</th><th>Durum</th>', kayitlar='Öğrencileri',
  fn='gecenSayisi', y8='geçen öğrencileri sayın', y4='$id, $vize ve $final', bosalt='$id = $vize = $final', y6='Vize ve final notunu doğrulayın.', y7='Seçili öğrencinin iki notunu değiştirin ve diziyi JSON dosyasına yazın.',
  form=form('Not gir', doldur(SECIM, et='Öğrenci', ad='ogrenci_id', sec='Öğrenci seçin', alan='ad_soyad') + giris('Vize (0–100)', 'vize') + giris('Final (0–100)', 'final'), 'Kaydet'))

# ================================================================ 4. sipariş: yeni kayıt + tutar hesabı
sip = lambda *l: [dict(id=a, urun=b, adet=c, tutar=d) for a, b, c, d in l]
V = sip((4, 'Lahmacun', 6, 720), (9, 'Mercimek çorbası', 1, 85), (13, 'Adana dürüm', 5, 1100), (10, 'Künefe', 2, 300))
V2 = sip((70, 'Ayran', 3, 90))
k = kontroller('urun', 'fiyat', 'urun', 'fiyat', 'İskender', 250, [1, 1000, 0, 1001, -10, '99,90', 'yüz'], V, V2, sip((1, 'A', 1, 99), (2, 'B', 1, 100), (3, 'C', 1, 499), (4, 'D', 1, 500), (5, 'E', 1, 999), (6, 'F', 1, 1000)),
    [C('Yeni sipariş', post=dict(urun='İskender', adet=3, fiyat=250), bak='dosya konum'), C('Tek kayıtlı listeye', veri=V2, post=dict(urun='Pide', adet=1, fiyat=140), bak='dosya')],
    [C('Dosyadaki siparişler', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc')], ek=dict(adet='3'))
k[6] += [C(f'Adet: {x}', post=dict(urun='İskender', adet=x, fiyat=250), bos='7', bak='$hata') for x in (1, 20, 0, 21, 'üç')] + [C('İkisi de hatalı: ilk mesaj kalır', post=dict(urun='İskender', adet=50, fiyat=5000), bos='7', bak='$hata')]
D('sinav4', 'Prova 4 · Restoran Siparişi', 'siparis', '#9b2f3f', 'Bir restoran siparişleri kaydediyor. Göreviniz, formdan gelen siparişi tutarını hesaplayarak listenin **sonuna eklemek** ve günün cirosunu bulmak.',
  '“İskender”, 3 adet, 250 lira ekleyin. Yeni siparişin id’si 14, tutarı 750 olmalı; ciro 2205’ten 2955’e çıkmalı.', 'siparisler.json', 'siparisler', V,
  sip((1, 'Test A', 1, 60), (2, 'Test B', 2, 400), (3, 'Test C', 9, 1800)), POST,
  [oku('siparisler', 'siparisler.json'), dolas('siparisler', 'siparis', ('urun', 'adet', 'tutar'), 'sipariş'),
   durum4('siparis', 'tutar', 'Tutar 100’den azsa “Küçük”, 100–499 ise “Normal”, 500–999 ise “Büyük”, 1000 veya daha fazlaysa “Toplu” yazdırın.', [('< 100', 'Küçük'), ('< 500', 'Normal'), ('< 1000', 'Büyük')], 'Toplu'),
   postal(('urun', 'urun'), ('adet', 'adet'), ('fiyat', 'fiyat')), temizle('Bütün alanları doldurun.', '', 'urun', 'adet', 'fiyat'),
   ('Önceki kontrolde hata yoksa iki kontrol yapın. Değerler yalnızca rakamlardan oluşan tam sayılar olmalı. **a)** `$adet` 1–20 arasında değilse `$hata` değişkenine “Adet 1 ile 20 arasında olmalı.” yazın. **b)** Hâlâ hata yoksa ve `$fiyat` 1–1000 arasında değilse “Fiyat 1 ile 1000 arasında olmalı.” yazın.',
    "if ($hata === '' && (!ctype_digit($adet) || $adet < 1 || $adet > 20)) {\n    $hata = 'Adet 1 ile 20 arasında olmalı.';\n}\nif ($hata === '' && (!ctype_digit($fiyat) || $fiyat < 1 || $fiyat > 1000)) {\n    $hata = 'Fiyat 1 ile 1000 arasında olmalı.';\n}",
    ['İki ayrı `if` yaz; yalnız değişken, sınır ve mesaj değişir.', "Ret koşullarını parantez içinde `||` ile bağla, başına `$hata === '' &&` koy."]),
   ('Yeni siparişi `$siparisler` dizisinin **sonuna** ekleyin. `id` değeri, listedeki en büyük `id` değerinin bir fazlası; `tutar` değeri adet ile fiyatın çarpımı olmalı. `adet` ve `tutar` sayı olarak yazılmalı. Alanların sırası `id`, `urun`, `adet`, `tutar`. Güncel diziyi aynı JSON dosyasına kaydedin.',
    "$yeniId = 0;\nforeach ($siparisler as $siparis) {\n    if ($siparis['id'] > $yeniId) {\n        $yeniId = $siparis['id'];\n    }\n}\n$siparisler[] = [\n    'id' => $yeniId + 1,\n    'urun' => $urun,\n    'adet' => (int) $adet,\n    'tutar' => $adet * $fiyat\n];\n" + kaydet('siparisler'),
    ['Önce en büyük id: döngüyle ara ya da `max(array_column($siparisler, \'id\'))` yaz.', "Sona eklemek: `$siparisler[] = ['id' => $yeniId + 1, …];`", 'Çarpmada PHP metinleri sayıya kendisi çevirir: `$adet * $fiyat`. `adet` için `(int)` gerekir.']),
   ('`gunlukCiro($liste)` fonksiyonunu tamamlayın. Bütün siparişlerin `tutar` değerlerinin toplamını döndürün.',
    "$toplam = 0;\nforeach ($liste as $siparis) {\n    $toplam += $siparis['tutar'];\n}\nreturn $toplam;", ['`tutar` zaten adet ile çarpılmış; yeniden çarpma.', '`$toplam` döngüden önce 0, `return` döngüden sonra.'])],
  yerles(k, 'siparisler'), dict(urun='İskender', adet=3, fiyat=250), baslik='Restoran Siparişi', etiket='Günün cirosu', tablo='Siparişler', kolon='<th>Ürün</th><th>Adet</th><th>Tutar</th><th>Durum</th>', kayitlar='Siparişleri',
  fn='gunlukCiro', y8='günün cirosunu hesaplayın', y4='$urun, $adet ve $fiyat', bosalt='$urun = $adet = $fiyat', y6='Adedi ve fiyatı doğrulayın.', y7='Yeni siparişi dizinin sonuna ekleyin ve diziyi JSON dosyasına yazın.',
  form=form('Sipariş ekle', '<label>Ürün<input name="urun"></label>\n' + giris('Adet (1–20)', 'adet') + giris('Birim fiyat (1–1000)', 'fiyat'), 'Ekle'))

# ================================================================ 5. kurs kaydı: kodu kayıtla karşılaştır + sil
kur = lambda *l: [dict(id=a, ad_soyad=b, kurs=c, ucret=d, kod=e) for a, b, c, d, e in l]
V = kur((40, 'Hazal Ergin', 'Gitar', 1800, '2604'), (43, 'Yiğit Bal', 'Resim', 0, '0915'), (47, 'Nehir Acar', 'Piyano', 4200, '7731'), (52, 'Doruk Ateş', 'Satranç', 600, '5080'), (58, 'Ada Polat', 'Gitar', 1400, '3349'))
V2 = kur((1, 'Ege Can', 'Dans', 500, '1212'), (2, 'Mira Sol', 'Resim', 1000, '0044'))
k = kontroller('kayit_id', 'iptal_kodu', 'id', 'kod', 47, 7731, ['123', '12345', '77a1', '-773'], V, V2, kur((1, 'A', 'x', 0, '1'), (2, 'B', 'x', 1, '1'), (3, 'C', 'x', 999, '1'), (4, 'D', 'x', 1000, '1'), (5, 'E', 'x', 2999, '1'), (6, 'F', 'x', 3000, '1')),
    [C('Nehir Acar’ın kaydı silinince', post=dict(kayit_id=47, iptal_kodu='7731'), bak='dosya konum'), C('İlk kayıt silinince', post=dict(kayit_id=40, iptal_kodu='2604'), bak='dosya'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(kayit_id=2, iptal_kodu='0044'), bak='dosya')],
    [C('Dosyadaki kayıtlar', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), C('Boş liste', ek='$bosListe = ortalamaUcret([]);', bak='~bosListe')])
k[6] += [C('0 ile başlayan doğru kod', post=dict(kayit_id=43, iptal_kodu='0915'), bos='7', bak='$hata'), C('Başka kaydın kodu', post=dict(kayit_id=40, iptal_kodu='7731'), bos='7', bak='$hata')]
D('sinav5', 'Prova 5 · Kurs Kaydı İptali', 'kurs', '#54459a', 'Bir halk eğitim merkezi kurs kayıtlarını iptal koduyla siliyor. Göreviniz kodu kontrol etmek, kaydı listeden **silmek** ve kalan kayıtların ortalama ücretini bulmak.',
  'Nehir Acar’ı seçip 7731 yazın. Listede dört kayıt kalmalı, ortalama ücret 1600’den 950’ye düşmeli.', 'kayitlar.json', 'kayitlar', V,
  kur((1, 'Test A', 'Kurs A', 0, '1000'), (2, 'Test B', 'Kurs B', 900, '2000'), (3, 'Test C', 'Kurs C', 3300, '3000')), POST,
  [oku('kayitlar', 'kayitlar.json'), dolas('kayitlar', 'kayit', ('ad_soyad', 'kurs', 'ucret'), 'kayıt'),
   durum4('kayit', 'ucret', 'Ücret 0 ise “Burslu”, 1–999 ise “İndirimli”, 1000–2999 ise “Standart”, 3000 veya daha fazlaysa “Özel ders” yazdırın.', [('== 0', 'Burslu'), ('< 1000', 'İndirimli'), ('< 3000', 'Standart')], 'Özel ders'),
   postal(('kayit_id', 'id'), ('iptal_kodu', 'kod')), temizle('Kayıt seçin ve iptal kodunu girin.', '', 'id', 'kod'),
   ('Önceki kontrolde hata yoksa iki kontrol yapın. **a)** `$kod` tam 4 karakter değilse ya da rakam dışı bir şey içeriyorsa `$hata` değişkenine “Kod 4 rakamdan oluşmalı.” yazın. **b)** Seçilen kaydı `$kayitlar` dizisinde bulun; hâlâ hata yoksa ve kaydın `kod` değeri `$kod` ile aynı değilse “Kod bu kayda ait değil.” yazın.',
    "if ($hata === '' && (!ctype_digit($kod) || strlen($kod) !== 4)) {\n    $hata = 'Kod 4 rakamdan oluşmalı.';\n}\nforeach ($kayitlar as $kayit) {\n    if ($hata === '' && $kayit['id'] == $id && $kayit['kod'] !== $kod) {\n        $hata = 'Kod bu kayda ait değil.';\n    }\n}",
    ['Uzunluk `strlen($kod)`, rakam kontrolü `ctype_digit($kod)`.', "b şıkkında döngü gerekir: kaydı `id` ile bul, `$kayit['kod'] !== $kod` ise hata yaz.", 'Kodu `(int)` ile çevirme: `0915` sayıya dönünce 915 olur.']),
   ('`id` değeri `$id` olan kaydı listeden **silin**. Kalan kayıtların sırası korunmalı, dosyada yine köşeli parantezle başlayan bir **liste** olmalıdır. Güncel diziyi aynı JSON dosyasına kaydedin.',
    "$kalanlar = [];\nforeach ($kayitlar as $kayit) {\n    if ($kayit['id'] != $id) {\n        $kalanlar[] = $kayit;\n    }\n}\n" + kaydet('kalanlar'),
    ['Silmek yerine boş bir dizi aç, **kalacakları** içine ekle.', "Kalacak kaydın koşulu: `$kayit['id'] != $id`.", '`unset()` kullanırsan kaydetmeden önce `array_values()` gerekir.']),
   ('`ortalamaUcret($liste)` fonksiyonunu tamamlayın. Kayıtların `ucret` ortalamasını döndürün. Liste boşsa 0 döndürün.',
    "if (count($liste) === 0) {\n    return 0;\n}\n$toplam = 0;\nforeach ($liste as $kayit) {\n    $toplam += $kayit['ucret'];\n}\nreturn $toplam / count($liste);", ['Boş listede bölen 0 olur; önce onu kontrol et ve `return 0;` yaz.', 'Ortalama = toplam / `count($liste)`.'])],
  yerles(k, 'kayitlar'), dict(kayit_id=47, iptal_kodu='7731'), basla8="return '…';", baslik='Kurs Kaydı İptali', etiket='Ortalama ücret', tablo='Kayıtlar', kolon='<th>Ad soyad</th><th>Kurs</th><th>Ücret</th><th>Durum</th>', kayitlar='Kayıtları',
  fn='ortalamaUcret', y8='ortalama ücreti hesaplayın', y4='$id ve $kod', bosalt='$id = $kod', y6='İptal kodunu doğrulayın.', y7='Seçili kaydı silin ve kalan listeyi JSON dosyasına yazın.',
  form=form('Kaydı iptal et', doldur(SECIM, et='Kayıt', ad='kayit_id', sec='Kayıt seçin', alan='ad_soyad') + giris('İptal kodu (4 rakam)', 'iptal_kodu'), 'İptal et'))

# ================================================================ 6. kiralık ev: GET ile üç ölçütlü arama
GET3 = r'''$sonuclar = [];
$sehir = $enAz = $enCok = '';
// 4 · Adresteki sehir, en_az ve en_cok değerlerini $sehir, $enAz ve $enCok değişkenlerine alın.
{{4}}

// 5 · Değerleri temizleyin; boş kalan sınırlara varsayılan değer verin.
{{5}}

// 6 · Kira sınırlarını doğrulayın.
{{6}}

if ($hata === '') {
    // 7 · Şarta uyan ilanları $sonuclar dizisine ekleyin.
    {{7}}

}'''
ila = lambda *l: [dict(id=a, baslik=b, sehir=c, kira=d) for a, b, c, d in l]
V = ila((501, 'Kordon’da 2+1', 'İzmir', 32000), (504, 'Öğrenciye uygun stüdyo', 'İzmir', 12500), (509, 'Kızılay’da 3+1', 'Ankara', 24000), (515, 'Bahçeli müstakil', 'Bursa', 41000), (522, 'Bornova’da 1+1', 'İzmir', 18000), (530, 'Metroya yakın 1+1', 'Ankara', 9500))
V2 = ila((1, 'Deniz gören', 'Bursa', 28000), (2, 'Çatı katı', 'Bursa', 15000), (3, 'Site içi', 'Ankara', 21000))
g = lambda s='', a='', c='': dict(sehir=s, en_az=a, en_cok=c)
D('sinav6', 'Prova 6 · Kiralık Ev Arama', 'kiralik', '#1f6a86', 'Bir emlak sitesi kiralık evleri şehre ve kira aralığına göre arıyor. Göreviniz aramayı çalıştırmak ve en ucuz ilanı bulmak. Form **GET** ile gönderilir, dosyaya yazılmaz: şarta uyan ilanlar yeni bir diziye toplanır.',
  'İzmir, en az 10000, en çok 20000 aratın. Tabloda iki ilan kalmalı: 12500 ve 18000 liralık evler.', 'ilanlar.json', 'ilanlar', V,
  ila((1, 'Test A', 'İzmir', 8000), (2, 'Test B', 'Ankara', 17000), (3, 'Test C', 'Bursa', 35000)), GET3,
  [oku('ilanlar', 'ilanlar.json'), dolas('sonuclar', 'ilan', ('baslik', 'sehir', 'kira'), 'ilan'),
   durum4('ilan', 'kira', 'Kira 10000’den azsa “Çok uygun”, 10000–19999 ise “Uygun”, 20000–34999 ise “Orta”, 35000 veya daha fazlaysa “Pahalı” yazdırın.', [('< 10000', 'Çok uygun'), ('< 20000', 'Uygun'), ('< 35000', 'Orta')], 'Pahalı'),
   ('Adresteki (GET) `sehir` değerini `$sehir`, `en_az` değerini `$enAz`, `en_cok` değerini `$enCok` değişkenine atayın. Sayfa ilk açıldığında adreste bu değerler yoktur; o zaman üçü de **boş metin** olmalı ve uyarı çıkmamalıdır.',
    "$sehir = $_GET['sehir'] ?? '';\n$enAz = $_GET['en_az'] ?? '';\n$enCok = $_GET['en_cok'] ?? '';", ["`method=\"get\"` olan formun değerleri `$_GET` dizisine gelir.", "Üç satır da aynı kalıp: `$enAz = $_GET['en_az'] ?? '';`"]),
   ('Üç değerin başındaki ve sonundaki boşlukları temizleyin. `$enAz` boşsa `"0"`, `$enCok` boşsa `"100000"` yapın. Şehir boş kalabilir; boş şehir “hepsi” demektir.',
    "$sehir = trim($sehir);\n$enAz = trim($enAz);\n$enCok = trim($enCok);\nif ($enAz === '') {\n    $enAz = '0';\n}\nif ($enCok === '') {\n    $enCok = '100000';\n}", ['Önce üç `trim`, sonra iki ayrı `if`.', 'Boşsa hata verme, varsayılan değeri ata.']),
   ('İki kontrol yapın. **a)** `$enAz` ya da `$enCok` yalnızca rakamlardan oluşmuyorsa `$hata` değişkenine “Kira yalnızca rakamla yazılmalı.” yazın. **b)** Hata yoksa ve `$enAz` değeri `$enCok` değerinden büyükse “En az kira en çok kiradan büyük olamaz.” yazın.',
    "if (!ctype_digit($enAz) || !ctype_digit($enCok)) {\n    $hata = 'Kira yalnızca rakamla yazılmalı.';\n}\nif ($hata === '' && $enAz > $enCok) {\n    $hata = 'En az kira en çok kiradan büyük olamaz.';\n}", ['a şıkkında iki `!ctype_digit(…)` `||` ile bağlanır.', 'İki metin de rakamsa PHP `>` ile onları sayı gibi karşılaştırır.']),
   ('`$ilanlar` dizisini dolaşın. Kirası `$enAz` ile `$enCok` **arasında** olan (sınırlar dahil) ve şehri `$sehir` ile aynı olan ilanları `$sonuclar` dizisine ekleyin. `$sehir` boşsa şehre bakılmamalıdır.',
    "foreach ($ilanlar as $ilan) {\n    if ($ilan['kira'] >= $enAz && $ilan['kira'] <= $enCok && ($sehir === '' || $ilan['sehir'] === $sehir)) {\n        $sonuclar[] = $ilan;\n    }\n}",
    ['Uyan kaydı eklemek: `$sonuclar[] = $ilan;`', "Şehir koşulunu parantez içine al: `($sehir === '' || $ilan['sehir'] === $sehir)`."]),
   ('`enUcuzIlan($liste)` fonksiyonunu tamamlayın. Kirası en düşük ilanın `baslik` değerini döndürün. Liste boşsa `"—"` döndürün.',
    "if (count($liste) === 0) {\n    return '—';\n}\n$enUcuz = $liste[0];\nforeach ($liste as $ilan) {\n    if ($ilan['kira'] < $enUcuz['kira']) {\n        $enUcuz = $ilan;\n    }\n}\nreturn $enUcuz['baslik'];", ['En küçüğü ararken 0’dan başlama; ilk kayıttan başla: `$enUcuz = $liste[0];`', 'Daha ucuzunu görünce kaydın tamamını sakla, en sonda `baslik` alanını döndür.'])],
  yerles({1: [C('Dosyadaki kayıtlar', bak='$@'), C('Dosyada başka kayıtlar varken', veri=V2, bak='$@')], 2: [C('Tablo', bak='tablo'), C('Şehir seçilince', get=g('İzmir'), bak='tablo'), C('Dosyada başka kayıtlar varken', veri=V2, bak='tablo')],
   3: [C('Sınır değerler', veri=ila((1, 'A', 'x', 9999), (2, 'B', 'x', 10000), (3, 'C', 'x', 19999), (4, 'D', 'x', 20000), (5, 'E', 'x', 34999), (6, 'F', 'x', 35000)), bak='tablo')],
   4: [C('Arama yapılınca', get=g('İzmir', 10000, 20000), bos='5 6 7', bak='$sehir $enAz $enCok'), C('Sayfa ilk açılınca', bos='5 6 7', bak='$sehir $enAz $enCok uyari')],
   5: [C('Boşluklu giriş', get=g(' İzmir ', ' 10000 ', '20000  '), bos='6 7', bak='$sehir $enAz $enCok'), C('Sınırlar boş', get=g('Bursa', ' ', ''), bos='6 7', bak='$sehir $enAz $enCok'), C('Yalnız en çok yazılmış', get=g('', '', 15000), bos='6 7', bak='$enAz $enCok')],
   6: [C(f'{a or "boş"} – {c or "boş"}', get=g('', a, c), bos='7', bak='$hata') for a, c in ((10000, 20000), ('on bin', 20000), (10000, '20.000'), (-5, 100), (30000, 20000), (9000, 10000), (15000, 15000), ('', ''))],
   7: [C('İzmir, 10000–20000', get=g('İzmir', 10000, 20000), bak='$sonuclar'), C('Bütün şehirler, en çok 24000', get=g('', '', 24000), bak='$sonuclar'), C('Sınır değerler dahil', get=g('Ankara', 9500, 24000), bak='$sonuclar'), C('Arama yokken', bak='$sonuclar'), C('Uyan ilan yok', get=g('Bursa', 1, 100), bak='$sonuclar')],
   8: [C('Dosyadaki ilanlar', bak='~sonuc'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~sonuc'), C('Boş liste', ek='$bosListe = enUcuzIlan([]);', bak='~bosListe')]}, 'ilanlar'),
  g('İzmir', 10000, 20000), basla8="return '…';", baslik='Kiralık Ev Arama', etiket='En ucuz ilan', tablo='Bulunan ilanlar', kolon='<th>İlan</th><th>Şehir</th><th>Kira</th><th>Durum</th>', kayitlar='Bulunan ilanları',
  fn='enUcuzIlan', y8='en ucuz ilanı bulun',
  form=form('Ev ara', '<label>Şehir<select name="sehir">\n<option value="">Bütün şehirler</option>\n<option>İzmir</option>\n<option>Ankara</option>\n<option>Bursa</option>\n</select></label>\n' + giris('En az kira', 'en_az') + giris('En çok kira', 'en_cok'), 'Ara', 'get'))

# ================================================================ Oyun kütüphanesi: verilen başlangıç dosyası (hazır kod aynen, yalnız boşluklar alan oldu)
# Dosyada yazmayanlar burada belirlendi: etiket sınırları (verideki 30, 59, 60 dakikadan), süre kuralı, hata mesajları, boş ortalamanın 0 olması.
OYUN = r'''<?php
$dosya = __DIR__ . '/oyunlar.json';
$oyunlar = [];
$etiket = '—';
$hata = '';
$gonderildi = false;
$ad = $tur = $sure = '';

// 1. JSON dosyasını okuyup $oyunlar dizisine aktarın.
{{1}}

function ortalamaSure($liste) {
    // 8. En az 30 dakika olan oyunların ortalamasını döndürün.
    {{8}}
}

// 4. POST isteğini kontrol edin. Üç alanı alın.
{{4}}

if ($gonderildi) {
    // 5. Oyun ve tür metinlerini temizleyin. Boş alanı yakalayın.
    {{5}}

    // 6. İlk hatayı koruyarak süreyi doğrulayın.
    {{6}}

    // Hazır kontrol ve yönlendirme
    if ($hata === '' && !$oyunlar) $hata = 'Önce 1. adımı tamamlayın.';
    if ($hata === '') {
        $yeniId = count($oyunlar) + 1;
        $json = null;
        // 7. Oyunu ekleyin. Tüm listeyi aynı dosyaya yazın.
        {{7}}
        if ($json !== null && $json === file_get_contents($dosya)) {
            header('Location: index.php', true, 303);
            exit;
        }
        $hata = $json === null ? 'Form geldi. Kayıt için 7. adımı tamamlayın.' : 'Dosyaya yazılamadı.';
    }
}
function e($x) {return htmlspecialchars((string)$x, ENT_QUOTES, 'UTF-8');}
function satirYaz($ad, $tur, $dakika, $etiket) {
    echo '<tr><td>'.e($ad).'</td><td>'.e($tur).'</td><td>'.e($dakika).'</td><td>'.e($etiket).'</td></tr>';
}
?>
<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Oyun kütüphanesi</title>
<style>
body{background:#fcf6e6;color:#111c39;font:18px system-ui;margin:6% auto;width:min(94%,960px)}h1{font-size:clamp(34px,6vw,68px);letter-spacing:-.05em;margin:12px 0 32px}table{border-collapse:collapse;width:100%;margin:36px 0}td,th{padding:14px 5px;text-align:left;border-bottom:1px solid #a6a6ad}b,th{color:#2245cc}form{display:flex;gap:10px;flex-wrap:wrap;align-items:end}input,button{font:inherit;padding:10px;display:block;border:1px solid #243155;max-width:190px}button{background:#2245cc;color:white;cursor:pointer}p{color:#a62b17}
</style>
<b>MBP281 &nbsp; / &nbsp; PHP</b>
<h1>Dijital oyun kütüphanesi</h1>
<form method="post">
<label>Oyun adı<input name="oyun" id="baslik" value="<?=e($ad)?>"></label>
<label>Tür<input name="tur" value="<?=e($tur)?>"></label>
<label>Süre (dk)<input name="sure" value="<?=e($sure)?>"></label>
<button>Oyun ekle</button></form>
<p><?=e($hata)?></p>
<table><thead><tr><th>Oyun</th><th>Tür</th><th>Dakika</th><th>Etiket</th></tr></thead>
<tbody>
<?php
// 2. Her oyun için satirYaz fonksiyonunu çağırın.
// 3. Çağrıdan önce, döngünün içinde $etiket değerini belirleyin.
{{2a}}
{{3}}
{{2b}}
?>
</tbody></table>
<b><?=count($oyunlar)?> kayıt</b> &nbsp; / &nbsp; Seçilen oyunların ortalama süresi <b><?=e(ortalamaSure($oyunlar))?> dk</b>
</html>
'''
oy = lambda *l: [dict(id=a, oyun=b, tur=c, sure=d) for a, b, c, d in l]
V = oy((1, 'Yörünge', 'Bulmaca', 15), (2, 'Apex Viraj', 'Yarış', 30), (3, 'Adalar', 'Strateji', 59), (4, 'Kıyı', 'Macera', 60), (5, 'Son Portal', 'Macera', 75))
V2 = oy((1, 'Zar', 'Aile', 20), (2, 'Kale', 'Strateji', 90), (3, 'Rota', 'Yarış', 50))
SORU = [
  oku('oyunlar', 'oyunlar.json'),
  ('2a ve 2b alanlarında `foreach` kullanarak `$oyunlar` dizisini dolaşın. Her oyun için hazır `satirYaz()` fonksiyonuna sırasıyla `oyun`, `tur` ve `sure` alanlarının değerlerini ve `$etiket` değişkenini gönderin. Verilen dosyada 2 ve 3 aynı boşluğa yazılır: önce 2a, sonra 3, sonra 2b.',
    ('foreach ($oyunlar as $oyun) {', "    satirYaz($oyun['oyun'], $oyun['tur'], $oyun['sure'], $etiket);\n}"),
    ['2a yalnız döngüyü **açar**: `foreach ($oyunlar as $oyun) {`. Süslü parantez 2b’de kapanır.', "Alanlara köşeli parantezle ulaş: `$oyun['oyun']`. Dördüncü değer `$etiket`."]),
  ('`satirYaz()` çağrısından önce, döngünün içinde `if`, `elseif` ve `else` ile `$etiket` değerini belirleyin. Süre 30 dakikadan azsa “Kısa”, 30–59 ise “Orta”, 60 veya daha fazlaysa “Uzun” yazdırın.',
    "if ($oyun['sure'] < 30) {\n    $etiket = 'Kısa';\n} elseif ($oyun['sure'] < 60) {\n    $etiket = 'Orta';\n} else {\n    $etiket = 'Uzun';\n}",
    ["Karşılaştırılacak değer: `$oyun['sure']`.", 'Sınırlara dikkat: 30 “Orta”, 59 “Orta”, 60 “Uzun”. `< 30` ve `< 60` yeter.']),
  postal(('oyun', 'ad'), ('tur', 'tur'), ('sure', 'sure')),
  ('`$ad` ve `$tur` metinlerinin başındaki ve sonundaki boşlukları temizleyin. `$ad`, `$tur` ya da `$sure` boşsa `$hata` değişkenine “Bütün alanları doldurun.” yazın.',
    "$ad = trim($ad);\n$tur = trim($tur);\nif ($ad === '' || $tur === '' || $sure === '') {\n    $hata = 'Bütün alanları doldurun.';\n}",
    ['`trim()` temizlenmiş metni **döndürür**; sonucu yine aynı değişkene ata.', "Önce temizle, sonra `=== ''` ile bak; üç koşul `||` ile bağlanır."]),
  ('Önceki kontrolde hata yoksa süreyi kontrol edin; ilk hatanın mesajı silinmemelidir. `$sure` yalnızca rakamlardan oluşan, 1 veya daha büyük bir tam sayı değilse `$hata` değişkenine “Süre 1 veya daha büyük bir tam sayı olmalı.” yazın.',
    "if ($hata === '' && (!ctype_digit($sure) || $sure < 1)) {\n    $hata = 'Süre 1 veya daha büyük bir tam sayı olmalı.';\n}",
    ["“İlk hatayı koru” demek: koşulun başına `$hata === ''` koy.", '`ctype_digit($sure)` eksiyi, ondalığı ve harfi reddeder; 0 için ayrıca `$sure < 1` gerekir.']),
  ('Yeni oyunu `$oyunlar` dizisinin **sonuna** ekleyin. `id` için hazır `$yeniId` değişkenini kullanın; alanların sırası `id`, `oyun`, `tur`, `sure`. `sure` tam sayı olarak yazılmalı. Listenin tamamını `$json` değişkenine JSON metni olarak atayıp aynı dosyaya yazın.',
    "$oyunlar[] = [\n    'id' => $yeniId,\n    'oyun' => $ad,\n    'tur' => $tur,\n    'sure' => (int) $sure\n];\n$json = json_encode($oyunlar, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);\nfile_put_contents($dosya, $json);",
    ["Sona eklemek: `$oyunlar[] = ['id' => $yeniId, 'oyun' => $ad, …];`", 'Aşağıdaki hazır kod `$json` ile dosyanın içini karşılaştırır. `$json` boş kalırsa sayfa yönlenmez.', 'Son iki satır: `$json = json_encode($oyunlar, …);` ve `file_put_contents($dosya, $json);`']),
  ('`ortalamaSure($liste)` fonksiyonunu tamamlayın. Yalnızca süresi **en az 30 dakika** olan oyunların `sure` ortalamasını döndürün. Böyle bir oyun yoksa 0 döndürün.',
    "$toplam = 0;\n$adet = 0;\nforeach ($liste as $oyun) {\n    if ($oyun['sure'] >= 30) {\n        $toplam += $oyun['sure'];\n        $adet++;\n    }\n}\nif ($adet === 0) {\n    return 0;\n}\nreturn $toplam / $adet;",
    ['İki değişken tut: `$toplam` ve `$adet`. İkisi de aynı `if` içinde artar.', '`count($liste)` ile bölme; kısa oyunlar da sayılır ve sonuç yanlış çıkar.', '`$adet` 0 ise bölme hata verir; önce onu kontrol et.'])]
k = kontroller('oyun', 'sure', 'ad', 'sure', 'Blok Kule', 46, [1, 45, 0, -5, '7.5', 'kırk'], V, V2, oy((1, 'A', 'x', 1), (2, 'B', 'x', 29), (3, 'C', 'x', 30), (4, 'D', 'x', 59), (5, 'E', 'x', 60), (6, 'F', 'x', 61)),
    [C('Yeni oyun', post=dict(oyun='Blok Kule', tur='Bulmaca', sure=46), bak='dosya konum'), C('Dosyada başka kayıtlar varken', veri=V2, post=dict(oyun='Göl', tur='Macera', sure=5), bak='dosya konum')],
    [C('Dosyadaki oyunlar', bak='~ort'), C('Dosyada başka kayıtlar varken', veri=V2, bak='~ort'), C('Sınır: 29 ve 30 dakika', veri=oy((1, 'A', 'x', 29), (2, 'B', 'x', 30)), bak='~ort'), C('30 dakikalık oyun yok', veri=oy((1, 'A', 'x', 10), (2, 'B', 'x', 29)), bak='~ort')], ek=dict(tur='Bulmaca'))
for c in k[8]: c['ek'] = '$ort = ortalamaSure($oyunlar);' # sonuç dosyada bir değişkene atanmıyor
p = lambda a, t, s: dict(oyun=a, tur=t, sure=s)
k[5] = [C('Boşluklu giriş', post=p('  Blok Kule ', ' Bulmaca  ', 46), bos='6 7', bak='$ad $tur $hata')] + [C(ad, post=x, bos='6 7', bak='$hata') for ad, x in (('Oyun adı boş', p('', 'Bulmaca', 46)), ('Tür yalnız boşluk', p('Blok Kule', '   ', 46)), ('Süre boş', p('Blok Kule', 'Bulmaca', '')), ('Süre 0', p('Blok Kule', 'Bulmaca', 0)))]
DENEME.append(dict(id='sinav0', ad='Verilen Dosya · Oyun Kütüphanesi', klasor='oyun', ozel=1, json='oyunlar.json', degisken='oyunlar', veri=J(V), sayfa=OYUN.rstrip('\n'), css='',
  hikaye='Hazır başlangıç dosyası: oyunları listeleyen, forma yazılan oyunu dosyaya ekleyen bir sayfa. Göreviniz 8 boşluğu doldurmak. Boşluklar dosyada sırayla durmaz: 8. soru en üstte, 2 ve 3 en alttadır; numaraya bakın. Etiket sınırları, süre kuralı ve hata mesajları verilen dosyada yazmıyor, burada örnek olarak belirlendi.',
  son='“Blok Kule”, Bulmaca, 46 dakika ekleyin. Listede altı oyun olmalı, yeni oyunun etiketi “Orta”, ortalama süre 56’dan 54’e inmeli.',
  sorular=[dict(no=n, puan=PUAN[n], metin=m, alan=[dict(id='2a', coz=z[0]), dict(id='2b', coz=z[1])] if n == 2 else [dict(id=str(n), coz=z, **({'basla': "return '—'; // Bu satırı silip çözümünüzü yazın."} if n == 8 else {}))], ipucu=i, kontrol=yerles(k, 'oyunlar')[n]) for n, (m, z, i) in enumerate(SORU, 1)],
  ornek=dict(oyun='Blok Kule', tur='Bulmaca', sure=46), hoca=0))

# Provalar listede önce durur
DENEME.sort(key=lambda d: (not d['id'].startswith('sinav'), d['id'] != 'sinav0'))
def satir(d): return [sum(1 for a in q['alan'] for x in a['coz'].split('\n') if x.strip()) for q in d['sorular']]
