"""MBP208 · Olası sınav soruları: hocanın 70 soruluk Bash testi (fotoğraflardan okundu, tekrarlar ayıklandı).
Soru, kod, şık ve doğru harf hocanınki ile aynıdır; çözümler bizim.
s(no, soru, kod, [A, B, C, D], doğru harf, çözüm, sına, neden)
  kod    ____ boşluktur
  sına   d(...) listesi: doğru şık hepsinden geçmeli, her yanlış şık en az birinde takılmalı (denetle.py çalıştırır)
         metin ise elle doğrulandı demektir, nedeni yazar
  neden  {harf: o şık neden olmaz}"""
O = []
_t = [None]
def konu(t): _t[0] = t
def d(bek, girdi='', arg=(), once='', sonra='', yerine=None):
    return dict(bek=bek, girdi=girdi, arg=list(arg), once=once, sonra=sonra, yerine=yerine)
def s(no, soru, kod, opts, a, exp, sina, neden=None):
    O.append(dict(no=no, topic=_t[0], q=soru, kod=kod, opts=opts, a='ABCD'.index(a), exp=exp, sina=sina,
                  why={'ABCD'.index(h): x for h, x in (neden or {}).items()}))

# ============================================================ 1-7
konu('betik')
s(1, 'Betik doğrudan çalıştırıldığında Bash yorumlayıcısını seçiniz.', '____\necho "Merhaba"',
  ['/bin/bash', '#!/bin/false', '#!/bin/bash', '#!bash --version'], 'C',
  'Betiğin ilk satırına **shebang** denir: `#!` işareti ve ardından yorumlayıcının tam yolu. `./ornek.sh` yazınca sistem bu satıra bakıp dosyayı Bash ile açar.',
  'shebang yazımı; dosya izni Windows’ta sınanamaz',
  {'A': 'Başında `#!` yok; bu satır shebang değil, sıradan bir komuttur.', 'B': '`/bin/false` hiçbir şey yapmadan hata koduyla çıkan bir programdır.', 'D': 'Tam yol yok ve `--version` betiği çalıştırmaz, sürüm yazar.'})
s(2, 'Betik dosyasına çalıştırma izni ekleyiniz.', 'touch ornek.sh\n____ ornek.sh',
  ['chmod +x', 'cat', 'read', 'chmod -x'], 'A',
  '`chmod` dosya iznini değiştirir, `+x` çalıştırma (execute) iznini **ekler**. İzin olmadan `./ornek.sh` “Permission denied” der; `bash ornek.sh` ise izinsiz de çalışır.',
  'chmod; dosya izni Windows’ta sınanamaz',
  {'B': '`cat` dosyanın içeriğini ekrana yazar.', 'C': '`read` klavyeden değer okur.', 'D': 'Eksi işareti izni **kaldırır**.'})
s(3, 'Ad değişkenine Ali değerini atayınız.', '____\necho "$ad"',
  ['ad="Ali"', 'ad = "Ali"', 'ad=="Ali"', '$ad="Ali"'], 'A',
  'Atamada eşittirin iki yanında **boşluk olmaz** ve değişkenin başına `$` konmaz. `$` yalnız değeri okurken kullanılır.',
  [d('Ali')],
  {'B': 'Boşluk yüzünden Bash `ad` adında bir komut arar.', 'C': 'Değişkene `=Ali` yazılır; fazladan eşittir değerin parçası olur.', 'D': '`$ad` önce değerine açılır, ortaya atama değil hatalı bir komut çıkar.'})
s(4, 'Kullanıcıdan adı okuyup ad değişkenine kaydediniz.', 'echo "Adınız:"\n____\necho "$ad"',
  ['read -r ad', 'printf ad', 'read -r "$ad"', 'echo ad'], 'A',
  '`read` klavyeden bir satır okuyup adı verilen değişkene yazar; değişken adı **`$` olmadan** verilir. `-r` ters bölü işaretini olduğu gibi bırakır.',
  [d('Adınız:\nEce', 'Ece\n')],
  {'B': 'Ekrana “ad” yazar, değer okumaz.', 'C': '`"$ad"` değişkenin adı değil içindeki (boş) değerdir.', 'D': 'Ekrana “ad” yazar, değer okumaz.'})
s(5, 'Bugünün tarihini değişkene komut çıktısı olarak atayınız.', 'tarih=____\necho "$tarih"',
  ['"date +%d.%m.%Y"', 'date', '${date}', '$(date +%d.%m.%Y)'], 'D',
  '**`$(komut)`** komutu çalıştırır ve çıktısını yerine koyar (komut ikamesi). `+%d.%m.%Y` gün.ay.yıl biçimini verir.',
  [d(r'(\d\d\.\d\d\.\d{4})\n\1', sonra='date +%d.%m.%Y')],
  {'A': 'Tırnak içindeki yazı atanır, komut çalışmaz.', 'B': 'Değişkene “date” sözcüğü yazılır.', 'C': '`${date}` date adlı **değişkenin** değeridir, komut değil.'})
s(6, 'Varsayılan oturum kabuğunu gösteren değişkeni seçiniz.', 'echo "Kabuk: ____"',
  ['$LANG', '$PWD', '$SHELL', '$HOME'], 'C',
  '`$SHELL` kullanıcının varsayılan kabuğunun yolunu tutar, örneğin `/bin/bash`.',
  [d('Kabuk: /bin/bash', once='SHELL=/bin/bash; LANG=C')],
  {'A': 'Dil ayarıdır.', 'B': 'Bulunulan dizindir.', 'D': 'Kullanıcının ev dizinidir.'})
s(7, 'cd komutunun kabuk yerleşiği olup olmadığını gösteriniz.', '____ cd',
  ['type', 'uniq', 'read', 'sort'], 'A',
  '`type` bir komutun ne olduğunu söyler. `type cd` çıktısı: `cd is a shell builtin`, yani **kabuğun içinde yerleşik** komut.',
  [d('cd is a shell builtin', once='export LC_ALL=C')])

# ============================================================ 8-13
konu('yonlendirme')
s(8, 'Konum bilgisini dosyaya yazınız; eski içerik silinsin.', 'pwd ____ konum.txt',
  ['2>', '<', '>>', '>'], 'D',
  '`>` çıktıyı dosyaya yazar ve **eski içeriği siler**. Dosya yoksa oluşturur.',
  [d('1\n0', once="printf 'eski\\n' > konum.txt", sonra='grep -c . konum.txt; grep -c eski konum.txt')],
  {'A': 'Yalnız hata iletilerini yönlendirir.', 'B': 'Dosyayı **girdi** yapar, dosyaya yazmaz.', 'C': 'Eski içeriği korur, sona ekler.'})
s(9, 'Tarih bilgisini mevcut dosyanın sonuna ekleyiniz.', 'date ____ konum.txt',
  ['>>', '<', '>', '2>'], 'A',
  '`>>` çıktıyı dosyanın **sonuna ekler**, eskiler durur. Günlük (log) tutarken hep bu kullanılır.',
  [d('2\n1', once="printf 'eski\\n' > konum.txt", sonra='grep -c . konum.txt; grep -c eski konum.txt')],
  {'C': 'Tek `>` eski içeriği siler.', 'D': 'Yalnız hata iletilerini yönlendirir.'})
s(10, 'Dosyayı standart girdi olarak kullanıp satır sayısını bulunuz.', 'wc -l ____ ogrenci.txt',
  ['2>', '<', '>', '>>'], 'B',
  '`<` dosyayı komutun **girdisi** yapar. `wc -l < ogrenci.txt` yalnız sayıyı yazar; `wc -l ogrenci.txt` ise yanına dosya adını da ekler.',
  [d('3', once="printf 'Ali\\nEce\\nCan\\n' > ogrenci.txt")],
  {'C': '`>` dosyaya yazar; üstelik `ogrenci.txt` boşalır.'})
s(11, 'Yalnızca hata çıktısını hata.log dosyasına yönlendiriniz.', 'ls olmayan.txt ____ hata.log',
  ['<', '>', '>>', '2>'], 'D',
  'Akışların numarası var: 0 girdi, 1 normal çıktı, **2 hata çıktısı**. `2>` yalnız hatayı dosyaya yollar.',
  [d('var', sonra='[ -s hata.log ] && echo var')],
  {'B': '`>` yalnız normal çıktıyı (1) alır; hata ekranda kalır, dosya boş olur.', 'C': '`>>` da normal çıktıyı alır, hatayı değil.'})
s(12, 'Sıralanan isimleri uniq komutuna aktarınız.', 'sort isimler.txt ____ uniq -c',
  ['|', '<', '>>', '>'], 'A',
  '`|` (boru) soldaki komutun çıktısını sağdaki **komutun** girdisi yapar.',
  [d('2 Ali\n1 Ece', once="printf 'Ali\\nEce\\nAli\\n' > isimler.txt")],
  {'C': 'Yönlendirme komuta değil dosyaya gider: `uniq` adında bir dosya oluşur.', 'D': 'Yönlendirme komuta değil dosyaya gider: `uniq` adında bir dosya oluşur.'})
s(13, 'Tekrarlanan bitişik satırların adetlerini gösteriniz.', 'sort isimler.txt | ____',
  ['uniq', 'cat', 'uniq -c', 'wc -l'], 'C',
  '`uniq` yalnız **yan yana** duran aynı satırları birleştirir, `-c` (count) her birinin kaç kez geçtiğini yazar. Aynı satırlar yan yana gelsin diye önce `sort` çalışır.',
  [d('2 Ali\n1 Ece', once="printf 'Ali\\nEce\\nAli\\n' > isimler.txt")],
  {'A': 'Tekrarları siler ama adet yazmaz.', 'D': 'Tek bir sayı verir: toplam satır.'})

# ============================================================ 14-23
konu('kosul')
s(14, 'İki tam sayının toplamını hesaplayınız.', 'a=12\nb=8\nsonuc=____\necho "$sonuc"',
  ['"a+b"', '$((a-b))', '$((a*b))', '$((a+b))'], 'D',
  '**`$(( ))`** içindeki işlemi hesaplar ve sonucu verir: 12 + 8 = 20. İçeride değişkenlerin başına `$` koymak gerekmez.',
  [d('20')], {'A': 'Hesap yapılmaz, ekrana `a+b` yazısı çıkar.'})
s(15, 'Sayı çift ise mesaj yazdırınız.', 'read -r n\nif (( ____ )); then\n    echo "Çift"\nfi',
  ['n % 2 == 1', 'n % 2 != 0', 'n / 2 == 0', 'n % 2 == 0'], 'D',
  '`%` **kalanı** verir. 2 ile bölümünden kalan 0 ise sayı çifttir.',
  [d('Çift', '4\n'), d('', '7\n'), d('', '1\n')],
  {'A': 'Bu, tek sayıları yakalar.', 'B': 'Bu da tek sayıları yakalar.', 'C': '`/` bölümü verir; yalnız 0 ve 1 gibi sayılarda doğru olur.'})
s(16, 'Sayı negatif ise mesaj yazdırınız.', 'read -r n\nif (( ____ )); then\n    echo "Negatif"\nfi',
  ['n >= 0', 'n > 0', 'n == 0', 'n < 0'], 'D',
  'Negatif sayı sıfırdan küçüktür: `n < 0`. Sıfırın kendisi negatif değildir.',
  [d('Negatif', '-3\n'), d('', '0\n'), d('', '5\n')])
s(17, 'Not 60 veya üzerindeyse öğrenci geçsin.', 'read -r not\nif (( ____ )); then\n    echo "Geçti"\nfi',
  ['not > 60', 'not <= 60', 'not < 60', 'not >= 60'], 'D',
  '“60 **veya üzeri**” 60’ı da kapsar, o yüzden `>=`.',
  [d('Geçti', '60\n'), d('Geçti', '85\n'), d('', '59\n')], {'A': '60 alan öğrenci geçemez.'})
s(18, 'İki sayı eşitse mesaj yazdırınız.', 'read -r a\nread -r b\nif (( ____ )); then echo "Eşit"; fi',
  ['a < b', 'a > b', 'a == b', 'a != b'], 'C',
  'Eşitlik karşılaştırması **çift** eşittirle yapılır. Tek `=` karşılaştırmaz, atama yapar.',
  [d('Eşit', '5\n5\n'), d('', '5\n6\n'), d('', '6\n5\n')])
s(19, 'İlk sayı büyük değilse ikinci sayının büyüklüğünü sınayan dalı tamamlayınız.',
  'if (( a > b )); then\n    echo "$a"\n____ (( b > a )); then\n    echo "$b"\nelse\n    echo "Eşit"\nfi',
  ['case', 'done', 'elif', 'else'], 'C',
  '`elif` “değilse **ve** şu koşul doğruysa” demektir; kendi koşulunu ve `then`’ini ister. Koşulsuz son dal `else`’tir.',
  [d('5', once='a=5; b=3'), d('5', once='a=3; b=5'), d('Eşit', once='a=4; b=4')],
  {'D': '`else` koşul almaz, ardından `then` gelemez.'})
s(20, 'Sayı hem 4 hem 6 ile tam bölünüyorsa koşul doğru olsun.', 'if (( n % 4 == 0 ____ n % 6 == 0 )); then\n    echo "Uygun"\nfi',
  ['!=', '+', '||', '&&'], 'D',
  '“Hem … hem …” **ve** demektir: `&&`. İki koşul birden doğru olmalıdır (12, 24, 36…).',
  [d('Uygun', once='n=24'), d('', once='n=8'), d('', once='n=6'), d('', once='n=7')],
  {'C': '`||` ile 8 de uygun çıkar; oysa 6’ya bölünmez.'})
s(21, 'Not 0–100 aralığı dışındaysa hata veriniz.', 'if (( not < 0 ____ not > 100 )); then\n    echo "Geçersiz"\nfi',
  ['==', '||', '*', '&&'], 'B',
  'Aralığın **dışı**: 0’dan küçük **veya** 100’den büyük. Birinin doğru olması yeter: `||`.',
  [d('Geçersiz', once='not=-1'), d('Geçersiz', once='not=101'), d('', once='not=50')],
  {'D': 'Bir sayı aynı anda hem 0’dan küçük hem 100’den büyük olamaz; koşul hiç doğru olmaz.'})
s(22, 'İki metin aynıysa mesaj yazdırınız.', 'if [[ "$a" ____ "$b" ]]; then\n    echo "Aynı"\nfi',
  ['==', '-lt', '!=', '-gt'], 'A',
  '`[[ ]]` içinde metinler `==` ile karşılaştırılır; büyük/küçük harf farkı sayılır (Linux ≠ linux).',
  [d('Aynı', once='a=Linux; b=Linux'), d('', once='a=Linux; b=linux')],
  {'B': '`-lt` sayılar içindir: küçüktür.', 'C': '“Aynı değilse” demektir.', 'D': '`-gt` sayılar içindir: büyüktür.'})
s(23, 'Birinci sayının diğer ikisinden küçük olmadığını kontrol ediniz.', 'if (( ____ )); then echo "$a"; fi',
  ['a > b && a < c', 'a >= b && a >= c', 'a >= b || a >= c', 'a <= b && a <= c'], 'B',
  '“Küçük olmamak” büyük **ya da eşit** olmaktır: `>=`. İki sayıya karşı da doğru olmalı, bu yüzden `&&`. Üç sayının en büyüğü böyle bulunur.',
  [d('5', once='a=5; b=3; c=4'), d('5', once='a=5; b=5; c=5'), d('', once='a=2; b=3; c=1')],
  {'C': '`||` ile 2, 3, 1 için de doğru olur; oysa 2, 3’ten küçüktür.', 'D': 'Bu en **küçüğü** bulur.'})

# ============================================================ 24-28
konu('dosya')
s(24, 'Normal dosyanın varlığını kontrol ediniz.', 'read -r dosya\nif [ ____ "$dosya" ]; then\n    echo "Dosya mevcut"\nfi',
  ['-w', '-d', '-x', '-f'], 'D',
  '`-f` (file): yol var **ve** normal bir dosya. Dizinler için yanlış döner.',
  [d('Dosya mevcut', 'not.txt\n', once='echo a > not.txt; mkdir klasor'), d('', 'klasor\n', once='echo a > not.txt; mkdir klasor')])
s(25, 'Dizinin varlığını kontrol ediniz.', 'read -r yol\nif [ ____ "$yol" ]; then echo "Dizin"; fi',
  ['-w', '-d', '-f', '-r'], 'B',
  '`-d` (directory): yol var **ve** bir dizin.',
  [d('Dizin', 'klasor\n', once='echo a > not.txt; mkdir klasor'), d('', 'not.txt\n', once='echo a > not.txt; mkdir klasor')])
s(26, 'Dosyanın okunabilirliğini sınayınız.', 'if [ -f "$dosya" ]; then\n    if [ ____ "$dosya" ]; then echo "Okunabilir"; fi\nfi',
  ['-x', '-r', '-w', '-d'], 'B', '`-r` (read): dosyayı **okuma** iznin var.',
  [d('Okunabilir', once='dosya=not.txt; echo a > not.txt; chmod 444 not.txt', sonra='chmod 644 not.txt')])
s(27, 'Dosyanın yazılabilirliğini sınayınız.', 'if [ ____ "$dosya" ]; then echo "Yazılabilir"; fi',
  ['-w', '-d', '-r', '-x'], 'A', '`-w` (write): dosyaya **yazma** iznin var.',
  [d('Yazılabilir', once='dosya=not.txt; echo a > not.txt'), d('', once='dosya=not.txt; echo a > not.txt; chmod 444 not.txt', sonra='chmod 644 not.txt')])
s(28, 'Dosyanın çalıştırılabilirliğini sınayınız.', 'if [ ____ "$dosya" ]; then echo "Çalıştırılabilir"; fi',
  ['-d', '-x', '-r', '-w'], 'B', '`-x` (execute): dosyayı **çalıştırma** iznin var. Bu izin `chmod +x` ile verilir.',
  [d('Çalıştırılabilir', once="dosya=a.sh; printf '#!/bin/bash\\n' > a.sh; chmod +x a.sh"), d('', once='dosya=not.txt; echo a > not.txt')])

# ============================================================ 29-34
konu('case')
s(29, 'Case yapısında seçimi belirleyen satırı tamamlayınız.', 'read -r secim\n____\n    1) echo "Başla" ;;\n    *) echo "Geçersiz" ;;\nesac',
  ['case "$secim" in', 'for "$secim" in', 'if "$secim" in', 'case "$secim" then'], 'A',
  'Kalıp: **`case değer in`** … **`esac`**. `esac`, `case`’in tersten yazılışıdır.',
  [d('Başla', '1\n'), d('Geçersiz', '9\n')], {'D': '`then` yalnız `if` ile kullanılır; `case` `in` ister.'})
s(30, 'Case dalını sonlandırınız.', 'case "$secim" in\n    1) echo "Tarih" ____\n    2) echo "Konum" ;;\nesac',
  ['done', ';;', 'then', 'fi'], 'B',
  'Her dal **`;;`** ile biter. `done` döngüyü, `fi` ise `if`’i kapatır.',
  [d('Tarih', once='secim=1'), d('Konum', once='secim=2')])
s(31, '6 veya 7 değerlerini hafta sonu olarak eşleştiriniz.', 'case "$gun" in\n    ____) echo "Hafta sonu" ;;\n    *) echo "Diğer" ;;\nesac',
  ['6&7', '67', '6,7', '6|7'], 'D',
  '`case` kalıbında **`|` “veya”** demektir: `6|7)` ikisini de yakalar.',
  [d('Hafta sonu', once='gun=6'), d('Hafta sonu', once='gun=7'), d('Diğer', once='gun=3')],
  {'B': 'Yalnız 67 değerini yakalar.', 'C': 'Yalnız “6,7” yazısını yakalar.'})
s(32, 'Diğer tüm seçimleri yakalayan kalıbı tamamlayınız.', 'case "$secim" in\n    1) echo "Başla" ;;\n    ____) echo "Geçersiz" ;;\nesac',
  ['?', '[1-9]', '*', '0'], 'C',
  '`*` her şeyle eşleşir ve **en sona** yazılır; üstteki dallara uymayan her değer buraya düşer.',
  [d('Başla', once='secim=1'), d('Geçersiz', once='secim=9'), d('Geçersiz', once='secim=55'), d('Geçersiz', once='secim=x')],
  {'A': '`?` tam **bir** karakter yakalar; 55 dışarıda kalır.', 'B': 'Yalnız tek bir rakamı (1–9) yakalar.'})
s(33, 'txt uzantılı dosya adlarını eşleştiriniz.', 'case "$dosya" in\n    ____) echo "Metin dosyası" ;;\n    *) echo "Diğer" ;;\nesac',
  ['.txt', '*txt.', '*.txt', 'txt*'], 'C',
  '`*.txt`: önünde ne olursa olsun `.txt` ile **biten** ad.',
  [d('Metin dosyası', once='dosya=rapor.txt'), d('Diğer', once='dosya=rapor.sh'), d('Diğer', once='dosya=txtler')],
  {'A': 'Yalnız adı tam olarak “.txt” olan dosyayı yakalar.', 'D': '`txt` ile **başlayan** adları yakalar.'})
s(34, 'İkinci sayı sıfır değilse tam sayı bölmesi yapınız.', 'case "$secim" in\n    4) if (( ____ )); then echo "$((a/b))"; fi ;;\nesac',
  ['a == b', 'b != 0', 'b == 0', 'a != 0'], 'B',
  'Sıfıra bölünemez, o yüzden **bölen** (b) sınanır: `b != 0`.',
  [d('5', once='secim=4; a=10; b=2'), d('', once='secim=4; a=10; b=0'), d('0', once='secim=4; a=0; b=5')],
  {'D': 'Bölüneni sınar; b sıfırsa yine “division by 0” hatası çıkar.'})

# ============================================================ 35-40
konu('for')
s(35, '1’den 10’a kadar tüm sayıları yazdırınız.', 'for (( i=1; ____; i++ )); do\n    echo "$i"\ndone',
  ['i < 10', 'i <= 10', 'i >= 10', 'i == 10'], 'B',
  'Döngü ortadaki koşul **doğru kaldıkça** döner. 10 da yazılsın diye `<=` gerekir.',
  [d('1\n2\n3\n4\n5\n6\n7\n8\n9\n10')], {'A': '9’da biter.', 'C': 'i 1’ken koşul yanlıştır, döngü hiç başlamaz.', 'D': 'i 1’ken koşul yanlıştır, döngü hiç başlamaz.'})
s(36, '2, 4, 6, 8, 10 sayılarını yazdırınız.', 'for (( i=2; i<=10; ____ )); do\n    echo "$i"\ndone',
  ['i+=2', 'i++', 'i+=3', 'i--'], 'A', '`i+=2`, `i=i+2` demektir; sayaç her turda **2 artar**.',
  [d('2\n4\n6\n8\n10')], {'B': '2, 3, 4, 5… diye birer birer gider.', 'C': '2, 5, 8 yazar.', 'D': 'i hep küçülür, döngü bitmez.'})
s(37, 'Üç ders adını ayrı ayrı döngüye alınız.', 'for ders ____ "Bash" "Linux" "Veri Tabanı"; do\n    echo "$ders"\ndone',
  ['in', 'then', 'case', 'do'], 'A',
  'Liste üzerinde dönen kalıp: **`for değişken in liste; do`**. Tırnak sayesinde “Veri Tabanı” bölünmez, tek öğe kalır.',
  [d('Bash\nLinux\nVeri Tabanı')])
s(38, '1’den 5’e kadar sayıların karelerini yazdırınız.', 'for (( i=1; i<=5; i++ )); do\n    echo "____"\ndone',
  ['$((i*2))', '$((i+i))', '$((i*i))', '$((i%2))'], 'C', 'Kare, sayının **kendisiyle çarpımıdır**: 1, 4, 9, 16, 25.',
  [d('1\n4\n9\n16\n25')], {'A': 'İki katını verir: 2, 4, 6, 8, 10.', 'B': 'İki katını verir: 2, 4, 6, 8, 10.'})
s(39, '1’den 10’a kadar sayıların toplamını biriktiriniz.', 'toplam=0\nfor (( i=1; i<=10; i++ )); do\n    toplam=____\ndone\necho "$toplam"',
  ['$((toplam-i))', '$((i))', '$((toplam+i))', '$((toplam+1))'], 'C',
  'Biriktirme kalıbı: **yeni toplam = eski toplam + i**. Sonuç 55.',
  [d('55')], {'B': 'Eski toplam unutulur, son değer (10) kalır.', 'D': 'Turları sayar: 10.'})
s(40, 'Beş sayıdan pozitif olanların adedini artırınız.', 'adet=0\nfor (( i=1; i<=5; i++ )); do\n    read -r n\n    if (( n>0 )); then adet=____; fi\ndone',
  ['$((i+1))', '$((adet+n))', '$((adet+1))', '$((adet-1))'], 'C',
  'Saymak için her bulduğunda **1 eklersin**. Sayının kendisini eklersen adet değil toplam çıkar.',
  [d('3', '3\n-1\n0\n5\n2\n', sonra='echo "$adet"')], {'B': 'Pozitiflerin **toplamını** bulur.'})

# ============================================================ 41-51
konu('while')
s(41, '5’ten 1’e geri sayınız.', 'i=5\nwhile (( i>=1 )); do\n    echo "$i"\n    ____\ndone',
  ['((i++))', '((i--))', '((i+=2))', 'i=5'], 'B', '`((i--))` sayacı her turda **1 azaltır**; i 0 olunca koşul yanlış olur ve döngü biter.',
  [d('5\n4\n3\n2\n1')], {'A': 'i büyür, koşul hep doğru kalır: sonsuz döngü.', 'C': 'i büyür, koşul hep doğru kalır: sonsuz döngü.', 'D': 'i hep 5 kalır: sonsuz döngü.'})
s(42, '0 girilene kadar sayı okumaya devam ediniz.', 'read -r n\nwhile (( ____ )); do\n    echo "$n"\n    read -r n\ndone',
  ['n == 0', 'n < 0', 'n != 0', 'n > 0'], 'C',
  '`while` koşul **doğruyken** döner. “0 girilene kadar”, n 0 **olmadığı sürece** devam demektir: `n != 0`.',
  [d('3\n5', '3\n5\n0\n'), d('-2\n7', '-2\n7\n0\n')], {'D': 'Negatif bir sayı girilince de durur.'})
s(43, '0–12 aralığındaki n sayısının faktöriyelini hesaplayınız.', 'sonuc=1\ni=1\nwhile (( i<=n )); do\n    sonuc=____\n    ((i++))\ndone',
  ['$((i*i))', '$((sonuc+i))', '$((sonuc-i))', '$((sonuc*i))'], 'D',
  'Faktöriyel 1’den n’ye kadar **çarpımdır**; bu yüzden `sonuc` 1’den başlar. 5! = 120, 0! = 1.',
  [d('120', once='n=5', sonra='echo "$sonuc"'), d('1', once='n=0', sonra='echo "$sonuc"')])
s(44, 'Pozitif n sayısının son basamağını elde ediniz.', 'while (( n>0 )); do\n    basamak=____\n    echo "$basamak"\n    n=$((n/10))\ndone',
  ['$((n%10))', '$((n/10))', '$((n*10))', '$((n+10))'], 'A', '10’a bölümünden **kalan** son basamaktır: 123 % 10 = 3.',
  [d('3\n2\n1', once='n=123')], {'B': 'Son basamağı **atar**: 123 / 10 = 12.'})
s(45, 'Basamak toplamı için son basamağı attıktan sonra döngüyü sürdürünüz.', 'while (( n>0 )); do\n    toplam=$((toplam+n%10))\n    n=____\ndone',
  ['$((n*10))', '$((n%10))', '$((n/10))', '$((n+1))'], 'C',
  'Tam sayı bölmesi son basamağı **atar**: 123 / 10 = 12. n 0 olunca döngü biter. `%10` alır, `/10` atar.',
  [d('6', once='n=123; toplam=0', sonra='echo "$toplam"')], {'B': 'n son basamakta takılı kalır: sonsuz döngü.', 'D': 'n büyür: sonsuz döngü.'})
s(46, 'Her turda bir saniye bekleyiniz.', 'while (( i>0 )); do\n    echo "$i"\n    ____\n    ((i--))\ndone',
  ['sleep 1', 'sleep 0', 'echo 1', 'read -r i'], 'A', '`sleep` verilen **saniye** kadar bekler.',
  [d('2\n1\ntamam', once='i=2; SECONDS=0', sonra='(( SECONDS >= 2 )) && echo tamam')], {'D': 'Beklemez, klavyeden yeni bir i okur ve sayacı bozar.'})
s(47, 'Yanıt evet olana kadar tekrar giriş isteyiniz.', 'yanit=""\nuntil [[ ____ ]]; do\n    read -r yanit\ndone',
  ['"$yanit" == ""', '"$yanit" == "evet"', '"$yanit" != "evet"', '"$yanit" == "hayır"'], 'B',
  '`until` koşul **doğru olana kadar** döner; bu yüzden koşula **bitiş durumu** yazılır.',
  [d('evet', 'hayır\nevet\nson\n', sonra='echo "$yanit"')], {'A': 'Yanıt baştan boş, koşul hemen doğru: döngü hiç çalışmaz.', 'C': 'Bu, `while` için doğru koşuldu. `until` ile döngü hiç çalışmaz.'})
s(48, '1’den 8’e kadar sayıları until ile yazdırınız.', 'i=1\nuntil (( ____ )); do\n    echo "$i"\n    ((i++))\ndone',
  ['i == 1', 'i >= 8', 'i < 8', 'i > 8'], 'D', '8 de yazılsın diye döngü ancak i **8’i geçince** bitmelidir: `i > 8`.',
  [d('1\n2\n3\n4\n5\n6\n7\n8')], {'A': 'Koşul baştan doğru, döngü hiç çalışmaz.', 'B': '8’e gelince durur, son yazılan 7 olur.', 'C': 'Koşul baştan doğru, döngü hiç çalışmaz.'})
s(49, 'Birikim 1500 TL veya üzerine çıkana kadar 400 TL ekleyiniz.', 'birikim=0\nuntil (( ____ )); do\n    birikim=$((birikim+400))\ndone',
  ['birikim < 1500', 'birikim <= 1500', 'birikim == 1500', 'birikim >= 1500'], 'D',
  'Bitiş durumu “1500 **veya üzeri**”: `>=`. 400, 800, 1200, 1600 → 4 turda biter.',
  [d('1600', sonra='echo "$birikim"')], {'C': 'Birikim 1200’den 1600’e atlar, tam 1500 olmaz: sonsuz döngü.'})
s(50, '1–5 arasında tek rakam girilene kadar giriş isteyiniz.', 'secim=""\nuntil [[ "$secim" == ____ ]]; do\n    read -r secim\ndone',
  ['[1-5]', '[1-9]', '[0-5]', '"[1-5]"'], 'A',
  '`[1-5]` 1’den 5’e **tek bir karakter** yakalayan kalıptır; 55 uymaz.',
  [d('3', '9\n0\n55\n3\n', sonra='echo "$secim"')], {'D': 'Tırnak kalıbı düz yazıya çevirir; yalnız “[1-5]” yazılırsa eşleşir.'})
s(51, 'Menü 0 seçilene kadar tekrar gösterilsin.', 'secim=""\nwhile [[ ____ ]]; do\n    read -r secim\n    case "$secim" in\n        1) pwd ;;\n        0) echo "Çıkış" ;;\n    esac\ndone',
  ['"$secim" != "1"', '"$secim" == "0"', '"$secim" == "1"', '"$secim" != "0"'], 'D',
  '`while` ile “0 seçilene kadar”, seçim 0 **olmadığı sürece** dön demektir.',
  [d(r'/\S*\nÇıkış', '1\n0\n')], {'B': 'Seçim baştan boş, koşul yanlış: menü hiç açılmaz.', 'C': 'Seçim baştan boş, koşul yanlış: menü hiç açılmaz.'})

# ============================================================ 52-57
konu('ortam')
s(52, 'Ev dizinini gösteriniz.', 'echo "Ev dizini: ____"', ['$TERM', '$PWD', '$HOME', '$PATH'], 'C',
  '`$HOME` kullanıcının ev dizinidir: `/home/ogrenci`. `cd` tek başına yazılınca da buraya gider.',
  [d('Ev dizini: /home/ogrenci', once='HOME=/home/ogrenci')], {'A': 'Terminal türüdür.', 'D': 'Komutların arandığı dizinlerin listesidir.'})
s(53, 'Mevcut çalışma dizinini gösteriniz.', 'echo "Konum: ____"', ['$OLDPWD', '$PWD', '$SHELL', '$USER'], 'B',
  '`$PWD` (print working directory) **şu an** bulunduğun dizindir; `pwd` komutuyla aynı şeyi verir.',
  [d(r'Konum: (\S+)\n\1', sonra='pwd')], {'A': 'Bir **önceki** dizindir (`cd -` buraya döner).'})
s(54, 'Bash sürümünü gösteriniz.', 'echo "Sürüm: ____"', ['$BASH_VERSION', '$UID', '$PPID', '$BASH'], 'A',
  '`$BASH_VERSION` sürüm numarasını verir, örneğin `5.2.21(1)-release`.',
  [d(r'Sürüm: \d+\.\d+.*')], {'B': 'Kullanıcı numarasıdır.', 'C': 'Üst sürecin numarasıdır.', 'D': 'Bash programının **yoludur**.'})
s(55, '1–20 arasında rastgele tam sayı üretiniz.', 'sayi=____\necho "$sayi"',
  ['$((RANDOM%20+1))', '$((RANDOM%20))', '$((RANDOM%19+1))', '$((RANDOM%21+1))'], 'A',
  '`RANDOM%20` 0–19 verir; **1 ekleyince** 1–20 olur. Genel kural: `RANDOM % adet + en küçük`.',
  [d('1 20', yerine='RANDOM=7; e=99; b=-1; for ((k=0;k<3000;k++)); do s=____; ((s<e)) && e=$s; ((s>b)) && b=$s; done; echo "$e $b"')],
  {'B': '0–19 üretir.', 'C': '1–19 üretir.', 'D': '1–21 üretir.'})
s(56, 'Betiğin başlangıcından itibaren ölçülen süreyi sıfırlayıp ölçünüz.', '____=0\nsleep 2\necho "$SECONDS"',
  ['SECONDS', 'UID', 'RANDOM', 'BASH_VERSION'], 'A',
  '`SECONDS` betik başladığından beri geçen saniyeyi **kendiliğinden** sayar. 0 atarsan sayaç baştan başlar.',
  [d('2|3', once='SECONDS=100')])
s(57, 'Etkin kullanıcı kimliğini yazdırınız.', 'echo "Etkin kimlik: ____"', ['$BASHPID', '$EUID', '$RANDOM', '$PPID'], 'B',
  '`$EUID` (effective user ID) **etkin** kullanıcı numarasıdır; root için 0’dır. Betik `sudo` ile mi çalışıyor diye buna bakılır.',
  [d(r'Etkin kimlik: (\d+)\n\1', sonra='id -u')], {'A': 'Çalışan Bash sürecinin numarasıdır.', 'D': 'Üst sürecin numarasıdır.'})

# ============================================================ 58-63
konu('parametre')
s(58, 'Komut satırından gönderilen ilk parametreyi yazdırınız.', '#!/bin/bash\necho "İlk: ____"', ['$#', '$1', '$0', '$2'], 'B',
  'Parametreler sırayla `$1`, `$2`, `$3`… içinde gelir. İlki `$1`’dir.',
  [d('İlk: elma', arg=['elma', 'armut'])], {'A': 'Parametre **sayısıdır**.', 'C': 'Betiğin adıdır.'})
s(59, 'Parametre sayısının tam olarak iki olduğunu kontrol ediniz.', 'if (( ____ == 2 )); then\n    echo "İki parametre"\nfi', ['$1', '$#', '$?', '$2'], 'B',
  '`$#` kaç parametre geldiğini verir.',
  [d('İki parametre', arg=['5', '9']), d('', arg=['2']), d('', arg=['2', '2', '2'])], {'A': 'İlk parametrenin değeridir, sayısı değil.'})
s(60, 'İki tam sayı parametresinin çarpımını hesaplayınız.', 'if (( $# == 2 )); then\n    echo "____"\nfi',
  ['$(( $1 + $2 ))', '$(( $1 / $2 ))', '$(( $1 * $2 ))', '$(( $1 - $2 ))'], 'C',
  'Çarpma işareti `*`. Parametrelerde `$` **yazılır**; `1 * 2` yazılsaydı sayıların kendisi çarpılırdı.', [d('28', arg=['4', '7'])])
s(61, 'Boşluk içeren parametreleri de ayrı ayrı koruyarak dolaşınız.', 'for p in ____; do\n    echo "$p"\ndone', ['$#', '"$*"', '"$@"', '$0'], 'C',
  '**`"$@"`** her parametreyi ayrı ve bütün tutar: “Veri Bilimi” bölünmez.',
  [d('Veri Bilimi\nLinux', arg=['Veri Bilimi', 'Linux'])], {'B': '`"$*"` hepsini **tek** bir metinde birleştirir, döngü bir kez döner.'})
s(62, 'Son çalıştırılan komutun çıkış durumunu saklayınız.', 'ls dosya.txt\ndurum=____\necho "$durum"', ['$!', '$#', '$?', '$$'], 'C',
  '`$?` son komutun çıkış kodudur: **0 başarılı**, sıfırdan farklı her değer hata. Araya başka komut girerse değişir, o yüzden hemen saklanır.',
  [d('2'), d('dosya.txt\n0', once='echo a > dosya.txt')], {'A': 'Arka planda başlatılan son sürecin numarasıdır.', 'B': 'Parametre sayısıdır.', 'D': 'Çalışan kabuğun süreç numarasıdır.'})
s(63, 'Betik adını (çağrıldığı biçimde) gösteriniz.', 'echo "Betik: ____"', ['$#', '$?', '$0', '$1'], 'C',
  '`$0` betiğin **çağrıldığı** addır: `./ornek.sh` diye çalıştırılırsa `./ornek.sh` yazar.', [d('Betik: betik.sh', arg=['elma'])])

# ============================================================ 64-70
konu('cron')
s(64, 'Kullanıcının mevcut zamanlanmış görevlerini listeleyiniz.', 'crontab ____', ['-e', '-r', '-u', '-l'], 'D',
  '`-l` (list) görevleri **listeler**.', 'crontab seçenekleri; Windows’ta yok',
  {'A': 'Tabloyu düzenlemek için açar.', 'B': 'Bütün tabloyu **siler**, sormaz bile.', 'C': 'Başka bir kullanıcıyı seçmek içindir, tek başına iş yapmaz.'})
s(65, 'Kullanıcının zamanlanmış görev tablosunu düzenleyiniz.', 'crontab ____', ['-l', '-r', '-i', '-e'], 'D',
  '`-e` (edit) tabloyu metin düzenleyicide açar.', 'crontab seçenekleri; Windows’ta yok',
  {'A': 'Yalnız listeler.', 'B': 'Bütün tabloyu **siler**.', 'C': '`-r` ile birlikte, silmeden önce sormak içindir.'})
B1, B2 = '____ /bin/bash /home/ogrenci/rapor.sh', '____ /bin/bash /home/ogrenci/kontrol.sh'
s(66, 'Betiği her gün saat 03:15’te çalıştırınız.', B1, ['* 3 15 * *', '15 3 * * *', '3 15 * * *', '15 * 3 * *'], 'B',
  'Sıra hep aynı: **dakika saat gün ay haftanın günü**. Dakika 15, saat 3, gerisi her gün.', 'cron: 03:15',
  {'A': 'Ayın 15’inde, saat 3 boyunca her dakika çalışır.', 'C': 'Dakika ve saat yer değişmiş: her gün 15:03.', 'D': 'Ayın 3’ünde, her saatin 15. dakikasında çalışır.'})
s(67, 'Betiği her 10 dakikada bir çalıştırınız.', B2, ['*/10 * * * *', '10 * * * *', '0 10 * * *', '* */10 * * *'], 'A',
  '`*/10` “her 10’da bir” demektir ve **dakika** alanına yazılır: 00, 10, 20, 30, 40, 50.', 'cron: 10 dakikada bir',
  {'B': 'Saatte bir, 10. dakikada çalışır.', 'C': 'Günde bir, saat 10:00’da çalışır.', 'D': 'Saat 0, 10 ve 20 boyunca her dakika çalışır.'})
s(68, 'Betiği pazartesi–cuma saat 08:00’de çalıştırınız.', B1, ['0 8 1-5 * *', '0 8 * * 1-5', '8 0 * * 1-5', '0 8 * 1-5 *'], 'B',
  'Haftanın günü **beşinci** alandır; 1 pazartesi, 5 cuma.', 'cron: hafta içi 08:00',
  {'A': 'Ayın 1’inden 5’ine kadar çalışır.', 'C': 'Hafta içi 00:08’de çalışır.', 'D': 'Ocak–mayıs arasında her gün çalışır.'})
s(69, 'Betiği her ayın ilk günü saat 00:30’da çalıştırınız.', B1, ['30 0 * * 1', '0 30 1 * *', '30 1 * * *', '30 0 1 * *'], 'D',
  'Dakika 30, saat 0, **ayın günü** 1. Ayın günü üçüncü alandır.', 'cron: ayın 1’i 00:30',
  {'A': '1 beşinci alanda: her **pazartesi** 00:30.', 'B': 'Saat 30 olamaz, geçersiz satır.', 'C': 'Her gün 01:30’da çalışır.'})
s(70, 'Betiği her gün 09:00 ve 17:00’de çalıştırınız.', B1, ['9,17 0 * * *', '0 9,17 * * *', '0 9-17 * * *', '0 9,17 1 * *'], 'B',
  'Virgül **liste** yapar: saat 9 ve 17. Tire ise aralıktır.', 'cron: 09:00 ve 17:00',
  {'A': '00:09 ve 00:17’de çalışır.', 'C': '9’dan 17’ye kadar **her saat başı** çalışır.', 'D': 'Yalnız ayın 1’inde çalışır.'})
