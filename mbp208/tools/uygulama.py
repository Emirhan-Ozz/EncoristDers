"""MBP208 · 30 Bash uygulaması (notlardaki Word dosyası). Görev ve çözümler dosyadakiyle aynıdır; "püf" bizim.
u(ad, konu, görev, kod, ekran, püf, arg)
  ekran  terminal görüntüsü: '> Soru: yanıt' klavyeden girilen satır, '$ komut' yazılan komut, '# …' not, gerisi betiğin çıktısı.
         denetle.py betiği aynı girdiyle çalıştırıp çıktıyı karşılaştırır. {…} arası düzenli ifadedir (sisteme göre değişen yer)."""
U = []
def u(ad, konu, gorev, kod, ekran, puf, arg=(), once='', dosya='ornek.sh'):
    U.append(dict(no=len(U) + 1, ad=ad, konu=konu, gorev=gorev, kod=kod.strip('\n'), ekran=ekran.strip('\n'), puf=puf, arg=list(arg), once=once, dosya=dosya))

u('Kullanıcı bilgileri', 'betik', 'Ad ve bölüm bilgilerini ayrı ayrı okuyup tek satırda gösteriniz.', '''
#!/bin/bash
read -r -p "Ad: " ad
read -r -p "Bölüm: " bolum
echo "$ad - $bolum"
''', '''
> Ad: Ece
> Bölüm: Bilgisayar
Ece - Bilgisayar
''', '`read -p` soruyu ekrana yazıp aynı satırda yanıt bekler; ayrıca `echo` gerekmez.')

u('Komut çıktısını değişkene alma', 'betik', 'Bulunulan dizini ve bugünün tarihini değişkenlere atayıp yazdırınız.', '''
#!/bin/bash
konum=$(pwd)
tarih=$(date +%d.%m.%Y)
echo "Dizin: $konum"
echo "Tarih: $tarih"
''', '''
Dizin: {/\\S*|/home/ogrenci}
Tarih: {\\d\\d\\.\\d\\d\\.\\d{4}|13.01.2027}
''', '`$(komut)` komutun çıktısını verir. Atamada eşittirin yanında boşluk olmaz.')

u('Dosyaya kayıt ekleme', 'yonlendirme', 'Kullanıcıdan alınan iki ders adını `dersler.txt` dosyasına yazınız. İlk kayıt eski içeriğin üzerine yazılmalı, ikinci kayıt sona eklenmelidir.', '''
#!/bin/bash
read -r -p "İlk ders: " d1
read -r -p "İkinci ders: " d2
printf "%s\\n" "$d1" > dersler.txt
printf "%s\\n" "$d2" >> dersler.txt
cat dersler.txt
''', '''
> İlk ders: Linux
> İkinci ders: Bash
Linux
Bash
''', 'İlk satırda `>` (sil ve yaz), ikincide `>>` (sona ekle). İkisi de `>` olsaydı dosyada yalnız Bash kalırdı.', once="echo eski > dersler.txt")

u('Boru hattı ile tekrar sayma', 'yonlendirme', 'Linux, Bash, Linux, Bash, Linux kayıtlarını dosyaya yazıp her kaydın tekrar sayısını `ozet.txt` dosyasına aktarınız.', '''
#!/bin/bash
printf "%s\\n" Linux Bash Linux Bash Linux > liste.txt
sort liste.txt | uniq -c > ozet.txt
cat ozet.txt
''', '''
      2 Bash
      3 Linux
''', '`uniq` yalnız yan yana duran aynı satırları sayar; bu yüzden önce `sort` gelir.')

u('Hata çıktısını yönlendirme', 'yonlendirme', 'Kullanıcıdan dosya yolu alınız. `ls` komutunun hata çıktısını `hata.log` dosyasına yönlendiriniz.', '''
#!/bin/bash
read -r -p "Dosya yolu: " yol
ls -- "$yol" 2> hata.log
cat hata.log
''', '''
> Dosya yolu: olmayan.txt
ls: cannot access 'olmayan.txt': No such file or directory
''', '`2>` yalnız hatayı dosyaya yollar. `--`, tireyle başlayan bir ad seçenek sanılmasın diye konur.')

u('Ağırlıklı sınav notu', 'kosul', 'Vize ve final notlarını okuyunuz. Vize %40, final %60 ağırlıklı olsun. Tam sayı ortalaması 60 veya üzerindeyse geçti yazdırınız.', '''
#!/bin/bash
read -r -p "Vize: " v
read -r -p "Final: " f
ort=$(( (v*40 + f*60)/100 ))
echo "Ortalama: $ort"
if (( ort >= 60 )); then
    echo "Geçti"
else
    echo "Kaldı"
fi
''', '''
> Vize: 50
> Final: 80
Ortalama: 68
Geçti
''', 'Bash ondalık bilmez, o yüzden 0,4 ile değil **40 ile çarpıp** en sonda 100’e bölersin.')

u('Bölünebilme', 'kosul', 'Bir tam sayının 4 ve 6 ile aynı anda tam bölünüp bölünmediğini belirleyiniz.', '''
#!/bin/bash
read -r -p "Sayı: " n
if (( n % 4 == 0 && n % 6 == 0 )); then
    echo "Her ikisine bölünür"
else
    echo "Her ikisine bölünmez"
fi
''', '''
> Sayı: 24
Her ikisine bölünür
''', '“Aynı anda” demek `&&` demektir. 8 yalnız 4’e bölünür, bu yüzden “bölünmez” çıkar.')

u('Üç sayıdan en küçüğü', 'kosul', 'Üç tam sayı okuyup en küçük değeri if-elif-else ile bulunuz. Eşitlik durumlarını da kapsayınız.', '''
#!/bin/bash
read -r -p "Üç sayı (boşlukla): " a b c
if (( a <= b && a <= c )); then
    echo "$a"
elif (( b <= a && b <= c )); then
    echo "$b"
else
    echo "$c"
fi
''', '''
> Üç sayı (boşlukla): 8 3 3
3
''', 'Eşitlik `<=` ile kapsanır. `read a b c` tek satırdaki üç değeri sırayla dağıtır.')

u('Sıcaklık sınıflandırma', 'kosul', 'Tam sayı sıcaklık 0 altında ise Don, 0–29 ise Normal, 30 ve üzerinde ise Sıcak yazdırınız.', '''
#!/bin/bash
read -r -p "Sıcaklık: " t
if (( t < 0 )); then
    echo "Don"
elif (( t < 30 )); then
    echo "Normal"
else
    echo "Sıcak"
fi
''', '''
> Sıcaklık: 30
Sıcak
''', '`elif`’e gelindiyse sayı zaten 0 ya da büyüktür; `t >= 0` diye ayrıca sormak gerekmez.')

u('Metin karşılaştırma', 'kosul', 'İki kullanıcı adı okuyunuz. Büyük/küçük harfe duyarlı biçimde eşitliklerini kontrol ediniz.', '''
#!/bin/bash
read -r -p "İlk ad: " a
read -r -p "İkinci ad: " b
if [[ "$a" == "$b" ]]; then
    echo "Eşit"
else
    echo "Farklı"
fi
''', '''
> İlk ad: Linux
> İkinci ad: linux
Farklı
''', 'Metin için `[[ ]]`, sayı için `(( ))`. `[[` ile `]]`’nin iç yanında boşluk şarttır.')

u('Dosya ve dizin ayrımı', 'dosya', 'Girilen yol normal dosya ise Dosya, dizin ise Dizin, aksi halde Diğer veya mevcut değil yazdırınız.', '''
#!/bin/bash
read -r -p "Yol: " yol
if [ -f "$yol" ]; then
    echo "Dosya"
elif [ -d "$yol" ]; then
    echo "Dizin"
else
    echo "Diğer veya mevcut değil"
fi
''', '''
> Yol: /tmp
Dizin
''', '`-f` normal dosya, `-d` dizin. Yol tırnak içinde olmalı; yoksa boşluklu adlar bölünür.')

u('Dosya izinleri', 'dosya', 'Normal dosyanın mevcut olup olmadığını, mevcutsa okuma ve çalıştırma izinlerini ayrı ayrı kontrol ediniz.', '''
#!/bin/bash
read -r -p "Dosya: " d
if [ -f "$d" ]; then
    if [ -r "$d" ]; then echo "Okunabilir"
    else echo "Okunamaz"; fi
    if [ -x "$d" ]; then echo "Çalıştırılabilir"
    else echo "Çalıştırılamaz"; fi
else
    echo "Dosya bulunamadı"
fi
''', '''
> Dosya: not.txt
Okunabilir
Çalıştırılamaz
''', 'İzinler birbirinden bağımsızdır; bu yüzden `elif` değil, **iki ayrı** `if` yazılır.', once='echo a > not.txt')

u('Dosya uzantısı', 'case', '`case` ile .txt, .sh ve .log uzantılarını sınıflandırınız. Diğerlerinde bilinmeyen tür mesajı veriniz.', '''
#!/bin/bash
read -r -p "Dosya adı: " d
case "$d" in
    *.txt) echo "Metin" ;;
    *.sh) echo "Kabuk betiği" ;;
    *.log) echo "Günlük" ;;
    *) echo "Bilinmeyen tür" ;;
esac
''', '''
> Dosya adı: rapor.log
Günlük
''', '`*.log` “.log ile biten her şey” demektir. Kalıp tırnaksız yazılır, `*)` dalı en sonda durur.')

u('İşlem menüsü', 'case', 'İki tam sayı ve işlem seçimi alınız. 1 toplama, 2 çarpma, 3 kalan hesaplama olsun. Sıfıra göre kalan hesaplanmasın.', '''
#!/bin/bash
read -r -p "İki sayı: " a b
read -r -p "1-Topla 2-Çarp 3-Kalan: " secim
case "$secim" in
    1) echo "$((a+b))" ;;
    2) echo "$((a*b))" ;;
    3) if (( b == 0 )); then echo "Geçersiz bölen"
       else echo "$((a%b))"; fi ;;
    *) echo "Geçersiz seçim" ;;
esac
''', '''
> İki sayı: 17 5
> 1-Topla 2-Çarp 3-Kalan: 3
2
''', 'Bir dalın içine `if` yazılabilir; dal yine `;;` ile kapanır.')

u('Tek sayıların toplamı', 'for', '1 ile n arasındaki tek sayıları `for` ile toplayınız. n pozitif tam sayı olsun.', '''
#!/bin/bash
read -r -p "n: " n
toplam=0
for ((i=1; i<=n; i++)); do
    if (( i%2 != 0 )); then
        toplam=$((toplam+i))
    fi
done
echo "Toplam: $toplam"
''', '''
> n: 7
Toplam: 16
''', '1 + 3 + 5 + 7 = 16. `toplam=0` döngüden **önce** yazılır; içeride yazılırsa her turda sıfırlanır.')

u('Küplerin hesaplanması', 'for', '1’den n’ye kadar sayıların küplerini `for` döngüsüyle yazdırınız.', '''
#!/bin/bash
read -r -p "n: " n
for ((i=1; i<=n; i++)); do
    echo "$i: $((i*i*i))"
done
''', '''
> n: 3
1: 1
2: 8
3: 27
''', 'Tırnak içinde de `$((…))` hesaplanır, ayrı bir değişkene gerek yoktur.')

u('Başarı sayacı', 'for', 'Beş öğrencinin 0–100 arası notlarını alınız. 60 ve üzeri alanların ve kalanların sayısını hesaplayınız.', '''
#!/bin/bash
gecen=0
kalan=0
for ((i=1; i<=5; i++)); do
    read -r -p "$i. not: " n
    if (( n>=60 )); then
        gecen=$((gecen+1))
    else
        kalan=$((kalan+1))
    fi
done
echo "Geçen: $gecen, Kalan: $kalan"
''', '''
> 1. not: 60
> 2. not: 40
> 3. not: 80
> 4. not: 59
> 5. not: 100
Geçen: 3, Kalan: 2
''', 'İki sayaç, tek `if-else`. 60 geçer, çünkü koşul `>=`.')

u('Basamak sayısı', 'while', 'Negatif olmayan tam sayının basamak sayısını `while` ile bulunuz. Sıfırın bir basamağı vardır.', '''
#!/bin/bash
read -r -p "Sayı: " n
adet=1
while (( n>=10 )); do
    n=$((n/10))
    adet=$((adet+1))
done
echo "Basamak: $adet"
''', '''
> Sayı: 1050
Basamak: 4
''', '`adet` 1’den başlar ve koşul `n>=10`’dur; böylece 0 için de doğru sonuç (1) çıkar.')

u('Sayının tersini bulma', 'while', 'Negatif olmayan tam sayının rakamlarını `while` ile ters sırada bir tam sayı olarak oluşturunuz.', '''
#!/bin/bash
read -r -p "Sayı: " n
ters=0
while (( n>0 )); do
    ters=$((ters*10+n%10))
    n=$((n/10))
done
echo "Ters: $ters"
''', '''
> Sayı: 1234
Ters: 4321
''', '`n%10` son rakamı alır, `ters*10` öncekileri bir basamak sola kaydırır. 120 için sonuç 21’dir; baştaki sıfır düşer.')

u('Birikim hedefi', 'while', 'Her ay 450 TL biriktiren kişinin 2000 TL hedefine kaç ayda ulaşacağını `until` ile hesaplayınız.', '''
#!/bin/bash
ay=0
birikim=0
until (( birikim>=2000 )); do
    ay=$((ay+1))
    birikim=$((birikim+450))
done
echo "Ay: $ay, Birikim: $birikim TL"
''', '''
Ay: 5, Birikim: 2250 TL
''', '`until`’e bitiş koşulu yazılır: “hedefe ulaşılana kadar”. 4 ayda 1800 TL olur, yetmez.')

u('Geçerli seçim alma', 'while', 'Kullanıcı A, B veya C girene kadar `until` ile tekrar giriş isteyiniz.', '''
#!/bin/bash
secim=""
until [[ "$secim" == A || "$secim" == B || "$secim" == C ]]; do
    read -r -p "A/B/C: " secim || exit 1
done
echo "Seçim: $secim"
''', '''
> A/B/C: D
> A/B/C: B
Seçim: B
''', '`|| exit 1`: girdi biterse (Ctrl + D) `read` başarısız olur ve betik sonsuza kadar dönmez.')

u('Tekrarlanan sistem menüsü', 'while', '0 girilene kadar menü gösteriniz. 1 tarih, 2 çalışma dizini, 3 kullanıcı kimliği bilgilerini göstersin.', '''
#!/bin/bash
secim=""
while [[ "$secim" != 0 ]]; do
    read -r -p "1-Tarih 2-Dizin 3-Kimlik 0-Çıkış: " secim || break
    case "$secim" in
        1) date ;;
        2) pwd ;;
        3) id ;;
        0) echo "Çıkış" ;;
        *) echo "Geçersiz seçim" ;;
    esac
done
''', '''
> 1-Tarih 2-Dizin 3-Kimlik 0-Çıkış: 2
{/\\S*|/home/ogrenci}
> 1-Tarih 2-Dizin 3-Kimlik 0-Çıkış: 0
Çıkış
''', 'Menü kalıbı: `while` + `read` + `case`. `secim=""` ile başladığı için döngüye en az bir kez girilir.')

u('Ortam değişkenleri', 'ortam', 'Ev dizini, çalışma dizini, varsayılan kabuk ve terminal türünü ortam değişkenleriyle yazdırınız.', '''
#!/bin/bash
echo "Ev: $HOME"
echo "Dizin: $PWD"
echo "Kabuk: $SHELL"
echo "Terminal: $TERM"
''', '''
Ev: /home/ogrenci
Dizin: {/\\S*|/home/ogrenci/betikler}
Kabuk: /bin/bash
Terminal: xterm-256color
''', 'Ortam değişkenleri büyük harflidir ve hazır gelir. Tanımsız olan boş görünür, hata vermez.', once='export HOME=/home/ogrenci SHELL=/bin/bash TERM=xterm-256color')

u('Rastgele zar atma', 'ortam', '`RANDOM` ile üç adet 1–6 arası zar değeri üretip toplamlarını yazdırınız.', '''
#!/bin/bash
toplam=0
for ((i=1; i<=3; i++)); do
    zar=$((RANDOM%6+1))
    echo "Zar: $zar"
    toplam=$((toplam+zar))
done
echo "Toplam: $toplam"
''', '''
Zar: {[1-6]|2}
Zar: {[1-6]|6}
Zar: {[1-6]|3}
Toplam: {\\d+|11}
''', '`RANDOM%6` 0–5 verir, `+1` ile 1–6 olur. Sonuç her çalıştırmada değişir.')

u('Çalışma süresi', 'ortam', '`SECONDS` değişkenini sıfırlayınız. İki saniye bekleyip geçen süreyi yazdırınız.', '''
#!/bin/bash
SECONDS=0
sleep 2
echo "Geçen süre: $SECONDS saniye"
''', '''
Geçen süre: {[23]|2} saniye
''', '`SECONDS` kendiliğinden artar; ölçmek istediğin yerin hemen önünde 0 yaparsın.')

u('Parametrelerle dikdörtgen alanı', 'parametre', 'Komut satırından iki pozitif tam sayı alınız. Parametre sayısı iki değilse uyarı veriniz; aksi halde alanı hesaplayınız.', '''
#!/bin/bash
if (( $# != 2 )); then
    echo "İki parametre gerekli"
    exit 1
fi
echo "Alan: $(($1*$2))"
''', '''
$ bash ornek.sh 4 7
Alan: 28
''', 'Önce `$#` denetlenir. `exit 1` betiği hata koduyla bitirir, alttaki satır çalışmaz.', arg=['4', '7'])

u('Parametreleri numaralandırma', 'parametre', 'Komut satırından verilen tüm parametreleri sırasıyla numaralandırınız ve toplam parametre sayısını gösteriniz.', '''
#!/bin/bash
i=1
for p in "$@"; do
    echo "$i: $p"
    i=$((i+1))
done
echo "Adet: $#"
''', '''
$ bash ornek.sh "Veri Bilimi" Linux
1: Veri Bilimi
2: Linux
Adet: 2
''', 'Tırnaklı `"$@"` boşluklu parametreyi bütün tutar. Tırnaksız `$@` ile “Veri” ve “Bilimi” ayrılırdı.', arg=['Veri Bilimi', 'Linux'])

u('Çıkış durum kodu', 'parametre', 'Parametre olarak bir dosya yolu alınız. `ls` komutunun çıkış kodunu `$?` ile saklayıp başarı durumunu yazdırınız.', '''
#!/bin/bash
if (( $# != 1 )); then exit 1; fi
ls -- "$1" > /dev/null 2>&1
kod=$?
if (( kod == 0 )); then
    echo "Başarılı"
else
    echo "Başarısız: $kod"
fi
''', '''
$ bash ornek.sh /tmp
Başarılı
''', '`> /dev/null 2>&1` hem çıktıyı hem hatayı çöpe atar. `$?` hemen bir değişkene alınır, yoksa sonraki komut onu değiştirir.', arg=['/tmp'])

u('Crontab zamanlama', 'cron', '`/home/ogrenci/rapor.sh` betiğini hafta içi her gün 08:30’da çalıştıracak crontab satırını yazınız.', '''
30 8 * * 1-5 /bin/bash /home/ogrenci/rapor.sh
''', '''
$ crontab -e
# açılan dosyaya bu satır eklenir
''', 'Dakika 30, saat 8, haftanın günü 1-5 (pazartesi–cuma). Aradaki iki yıldız ayın günü ve aydır.', dosya='crontab')

u('Otomatik disk raporu', 'cron', 'Disk kullanımını tarih bilgisiyle `/home/ogrenci/disk.log` dosyasına ekleyen `disk.sh` betiğini yazınız. Her 15 dakikada çalıştıracak cron satırını da veriniz.', '''
#!/bin/bash
date >> /home/ogrenci/disk.log
df -h >> /home/ogrenci/disk.log
''', '''
$ crontab -e
# açılan dosyaya eklenecek satır:
*/15 * * * * /bin/bash /home/ogrenci/disk.sh
''', 'Her saatin 00, 15, 30 ve 45. dakikasında kayıt düşer. `>>` olmasaydı her seferinde eski kayıt silinirdi.', dosya='disk.sh')
