"""MBP208 Sunucu İşletim Sistemi · konu özetleri.
Kaynak: sunum soruları (PDF), 30 Bash uygulaması (Word) ve hocanın 70 soruluk Bash testi (fotoğraflar).
Kod örneklerinin yanındaki ekran görüntüsü uygulama.py'deki biçimdedir; denetle.py gerçek Bash'te çalıştırıp karşılaştırır."""

T = []
def topic(id, grup, title, src, *blocks):
    T.append({'id': id, 'grup': grup, 'title': title, 'src': src, 'blocks': list(blocks)})
P = lambda s: {'t': 'p', 'text': s}
H = lambda s: {'t': 'h', 'text': s}
UL = lambda *a: {'t': 'ul', 'items': list(a)}
TB = lambda head, *rows: {'t': 'table', 'head': head, 'rows': [list(r) for r in rows]}
TRAP = lambda s: {'t': 'trap', 'text': s}
TIP = lambda s: {'t': 'tip', 'text': s}
CRON = {'t': 'arac', 'ad': 'cron'}
def KOD(kod, ekran=None, arg=(), once=''):
    b = {'t': 'kod', 'kod': kod.strip('\n')}
    if ekran is not None: b.update(ekran=ekran.strip('\n'), arg=list(arg), once=once)
    return b

L, B = 'linux', 'bash'
# ===================================================================== Linux
topic('aile', L, 'Dağıtımlar tek tabloda', 'Bütün sunumlar',
    P('Linux aslında yalnız **çekirdektir**. Dağıtım; çekirdek, paket yöneticisi ve hazır programların bir araya gelmiş hâlidir. Sunum sorularının çoğu iki şeyi sorar: **neyi temel alır** ve **paket nasıl kurulur**.'),
    TB(['Dağıtım', 'Temeli', 'Paket aracı', 'Akılda kalsın'],
        ['**Debian**', 'Kendisi', '`apt` · .deb', '1993, Ian Murdock, gönüllü topluluk'],
        ['**Ubuntu**', 'Debian', '`apt` · .deb', 'LTS sürümü 5 yıl destek'],
        ['**Pardus**', 'Debian', '`apt` · .deb', 'TÜBİTAK, ücretsiz'],
        ['**Kali**', 'Debian', '`apt` · .deb', 'Offensive Security, 600+ araç'],
        ['**Parrot OS**', 'Debian', '`apt` · .deb', 'Güvenlik araçları: Nmap, Wireshark'],
        ['**Fedora**', 'Kendisi', '`dnf` · .rpm', 'RHEL’in öncüsü (upstream)'],
        ['**Rocky Linux**', 'RHEL uyumlu', '`dnf` · .rpm', 'Birebir uyum, 10 yıl destek'],
        ['**AlmaLinux**', 'RHEL uyumlu', '`dnf` · .rpm', 'CloudLinux başlattı, 2021'],
        ['**openSUSE**', 'SUSE', '`zypper` · .rpm', 'Leap ve Tumbleweed'],
        ['**Porteus**', 'Slackware', '.xzm modülü', 'Slax’ten ayrıldı, 300–400 MB'],
        ['**Pisi Linux**', 'Eski Pardus', '`pisi`', 'KDE Plasma, 2.4 = Karagül']),
    H('Aynı iş, farklı komut'),
    TB(['İş', 'Debian ailesi', 'Red Hat ailesi', 'openSUSE', 'Pisi'],
        ['Paket kur', '`apt install`', '`dnf install`', '`zypper install`', '`pisi it`'],
        ['Paket kaldır', '`apt remove`', '`dnf remove`', '`zypper remove`', '`pisi rm`'],
        ['Listeyi yenile', '`apt update`', '`dnf check-update`', '`zypper refresh`', '`pisi ur`'],
        ['Hepsini güncelle', '`apt upgrade`', '`dnf upgrade`', '`zypper update`', '`pisi up`']),
    P('Sistemi değiştiren komutların başına **`sudo`** gelir: `sudo apt install tree`.'),
    TRAP('`apt update` programları **güncellemez**, yalnız paket listesini yeniler. Programları güncelleyen `apt upgrade`’dir.'))

topic('debian', L, 'Debian ve Ubuntu', 'Debian ve Ubuntu sunumları',
    P('**Debian** en eski dağıtımlardandır; 1993’te **Ian Murdock** başlattı. Arkasında şirket yoktur, **gönüllü bir topluluk** geliştirir ve özgürdür. Paketleri **.deb** uzantılıdır.'),
    P('Debian tabanlılar: Ubuntu, Linux Mint, Kali, Parrot, Pardus. **Arch Linux** bu aileden değildir.'),
    P('**Ubuntu**’nun LTS (uzun süreli destek) sürümleri standart olarak **5 yıl** güvenlik güncellemesi alır. LTS olmayan ara sürümlerde bu süre 9 aydır.'),
    KOD('''
sudo apt update                 # paket listesini yenile
sudo apt upgrade                # kurulu paketleri güncelle
sudo apt install nginx          # paketi kur
sudo systemctl restart nginx    # servisi yeniden başlat
lsb_release -a                  # dağıtım adı ve sürümü
df -h                           # disk: dolu ve boş alan
'''),
    TRAP('`reboot` bütün makineyi yeniden başlatır. Tek bir servis için `systemctl restart servis` yazılır.'))

topic('pardus', L, 'Pardus ve Pisi Linux', 'Pardus (bilgi ve teknik) ve Pisi Linux sunumları',
    P('**Pardus**’u **TÜBİTAK** geliştirir. Ücretsizdir, açık kaynaktır ve **Debian** tabanlıdır. Program kurmak için **Pardus Mağaza** ya da APT kullanılır.'),
    P('2013’te kendi **PiSi** altyapısını bırakıp Debian’a geçti. Kazancı: **60.000’den fazla** kararlı paket, uzun süreli güvenlik yamaları ve sunucu standartlarına uyum.'),
    TB(['Araç', 'Görevi'],
        ['**LiderAhenk**', 'Binlerce cihazı merkezden yönetir'],
        ['**Engerek**', 'Kimlik doğrulamayı sağlar'],
        ['**Pardus Sunucu**', 'Grafik arayüzü yoktur: RAM ~150 MB’a düşer, kaynak servislere kalır, saldırı yüzeyi küçülür']),
    H('Pisi Linux'),
    P('Eski Pardus’un **PiSi** paket yöneticisini sürdüren dağıtımdır. Masaüstü **KDE Plasma**, 2.4 sürümünün kod adı **Karagül**.'),
    TB(['Komut', 'İşi', 'Araç', 'İşi'],
        ['`pisi it`', 'Kur (install)', '**Kaptan**', 'İlk açılışta tema ve ağ ayarı'],
        ['`pisi rm`', 'Kaldır (remove)', '**YALI**', 'Sistemi kurar'],
        ['`pisi ur`', 'Depoyu yenile (update-repo)', '**ÇOMAR**', 'Yapılandırmayı yönetir'],
        ['`pisi lr`', 'Depoları listele (list-repo)', '**Müdür**', 'Sistemin açılışını yönetir']),
    TRAP('PiSi’yi bugün Pardus değil, **Pisi Linux** kullanır. Pardus’ta `apt` vardır.'))

topic('guvenlik', L, 'Kali ve Parrot OS', 'Kali Linux ve Parrot OS sunumları',
    P('**Kali Linux**’u **Offensive Security** geliştirir. 1.0 sürümü **2013**’te çıktı, **600’den fazla** araçla gelir. **Parrot OS** da Debian tabanlı bir güvenlik dağıtımıdır.'),
    TB(['Araç', 'Ne yapar?'],
        ['**Nmap**', 'Açık portları tarar; sızma testinin **tarama** aşaması'],
        ['**Wireshark**', 'Ağ paketlerini yakalar ve inceler'],
        ['**Aircrack-ng**', 'Kablosuz ağ güvenliğini sınar'],
        ['**Meterpreter**', 'Sızma sonrasında hedefte çalışır'],
        ['**Dradis**', 'Bulguları toplar, raporlar']),
    H('Nmap parametreleri'),
    TB(['Yazım', 'Anlamı'], ['`-sV`', '**Servis sürümü** tespiti'], ['`-O`', 'İşletim sistemi tahmini'], ['`-p-`', 'Bütün portlar'], ['`-sS`', 'Gizli SYN taraması']),
    H('Temel dosya komutları'),
    TB(['Komut', 'İşi'], ['`mkdir`', 'Klasör oluşturur'], ['`ls`', 'Klasördekileri listeler'], ['`cat`', 'Dosyanın içini gösterir'], ['`pwd`', 'Bulunduğun dizini yazar']))

topic('redhat', L, 'Fedora, Rocky ve AlmaLinux', 'Fedora, Rocky Linux ve AlmaLinux sunumları',
    P('Üçü de **Red Hat Enterprise Linux (RHEL)** çevresindedir ve paketi **dnf** ile kurar. Fedora RHEL’den **önce** gelir, Rocky ile Alma RHEL’in **ücretsiz karşılığıdır**.'),
    TB(['', 'Fedora', 'Rocky Linux', 'AlmaLinux'],
        ['**RHEL ile ilişkisi**', 'Öncü (upstream): yenilik önce burada denenir', 'Birebir (bug-for-bug) uyumlu', 'ABI uyumlu'],
        ['**Akılda kalsın**', 'Paket yöneticisi DNF5', 'Ana sürüm 10 yıl güncellenir', 'CloudLinux başlattı, AlmaLinux OS Foundation yönetir']),
    UL('**ABI uyumu:** RHEL için derlenmiş program yeniden derlenmeden çalışır.',
       '**Neden 2021?** CentOS odağını CentOS Stream’e kaydırınca ücretsiz ve uzun destekli bir dağıtım boşluğu doğdu.',
       '**AlmaLinux masaüstü:** DVD ISO’da Workstation seçilirse GNOME kurulur; Live ISO kurmadan denetir.'),
    KOD('''
sudo dnf install tree           # paketi kur
sudo dnf upgrade                # bütün paketleri güncelle
sudo dnf system-upgrade         # bir sonraki ana sürüme geç
systemctl status firewalld      # güvenlik duvarının durumu
'''),
    H('Sunucuda iki klasik sorun'),
    TB(['Belirti', 'Neden', 'Çözüm'],
        ['httpd çalışıyor, sayfa dışarıdan açılmıyor', 'Güvenlik duvarında http izni yok', '`firewall-cmd --permanent --add-service=http` ve `firewall-cmd --reload`'],
        ['Dosya izinleri doğru, yine 403 hatası', 'SELinux etiketi yanlış', '`restorecon` ile etiketi düzelt']),
    TRAP('`setenforce 0` ya da `chmod 777` hatayı gizler ama güvenliği bozar; doğru cevap **`restorecon`**.'))

topic('suse', L, 'openSUSE ve Porteus', 'openSUSE ve Porteus sunumları',
    TB(['', 'Leap', 'Tumbleweed'],
        ['**Güncelleme**', 'Sabit, düzenli sürüm', 'Sürekli güncellenir (rolling release)'],
        ['**Kime uygun?**', 'Kararlılık isteyen sunucuya', 'Hep en yeniyi isteyene']),
    P('Paketler **zypper** ile aranır, kurulur, kaldırılır ve güncellenir. Servisler her yerde olduğu gibi **systemctl** ile yönetilir.'),
    KOD('''
sudo zypper install apache2     # kur
sudo systemctl start apache2    # başlat
# tarayıcı: http://localhost → test sayfası açılıyorsa sunucu çalışıyor
'''),
    P('**Snapshot** sistemin o anki durumunu kaydeder; sorun çıkarsa geri dönülür. **Tam yedek yerine geçmez**, çünkü aynı diskte durur.'),
    H('Porteus'),
    P('**Slackware** tabanlıdır, **Slax**’ten ayrılmıştır. USB’den çalışır, 300–400 MB’tır. Uygulamalar **.xzm modülü** olarak çift tıkla eklenir.'),
    TB(['Açılış seçeneği', 'Ne yapar?'], ['**Copy2RAM**', 'Bütün sistemi RAM’e kopyalar'], ['**Always Fresh**', 'Her açılışta temiz sistem verir']),
    TRAP('Porteus’un varsayılan kullanıcısı **root**’tur: tam yetkilidir, yanlış bir işlem sisteme zarar verebilir.'))

topic('komut', L, 'Sunucu komutları bir arada', 'Sunumlarda geçen komutlar',
    TB(['Komut', 'Ne yapar?'],
        ['`systemctl start nginx`', 'Servisi başlatır'], ['`systemctl stop nginx`', 'Servisi durdurur'], ['`systemctl restart nginx`', 'Servisi yeniden başlatır'],
        ['`systemctl status nginx`', 'Servisin **anlık durumunu** gösterir'], ['`journalctl -u nginx -f`', 'Servisin kayıtlarını **canlı** izler'],
        ['`df -h`', '**Disk** kullanımı'], ['`free -h`', '**Bellek** (RAM) kullanımı'], ['`lsb_release -a`', 'Dağıtım ve sürüm bilgisi'],
        ['`uname`', 'Çekirdek bilgisi'], ['`whoami`', 'Hangi kullanıcıyım?']),
    TRAP('`df` **diski**, `free` **belleği** gösterir. Şıklarda yan yana gelirler.'))

# ===================================================================== Bash
topic('betik', B, 'Betik, değişken ve girdi', 'Olası sorular 1–7 · Uygulama 1, 2',
    P('**Betik** (script), alt alta yazılmış komutların durduğu metin dosyasıdır. İlk satırı **shebang**’dir: `#!/bin/bash`, yani “beni Bash çalıştırsın”.'),
    KOD('''
#!/bin/bash
read -r -p "Ad: " ad
bugun=$(date +%d.%m.%Y)
echo "Merhaba $ad, bugün $bugun"
''', '''
> Ad: Ece
Merhaba Ece, bugün {\\d\\d\\.\\d\\d\\.\\d{4}|13.01.2027}
'''),
    TB(['Yazım', 'Anlamı'],
        ['`ad="Ali"`', 'Değer ata. Eşittirin yanında **boşluk yok**, başta `$` yok'],
        ['`"$ad"`', 'Değeri kullan. `$` yalnız okurken yazılır'],
        ['`read -r ad`', 'Klavyeden oku, `ad` değişkenine yaz'],
        ['`$(komut)`', 'Komutun **çıktısını** yerine koy'],
        ['`type cd`', 'Komut ne? `cd` kabuğun içinde yerleşiktir']),
    P('Çalıştırmak için önce izin verilir: `chmod +x ornek.sh`, sonra `./ornek.sh`. İzin vermeden de `bash ornek.sh` ile çalışır.'),
    TRAP('`ad = "Ali"` **hatalıdır**: Bash bunu `ad` adında bir komut sanır. `read -r "$ad"` da yanlıştır; değişkenin değeri değil **adı** verilir.'))

topic('yonlendirme', B, 'Yönlendirme ve boru hattı', 'Olası sorular 8–13 · Uygulama 3, 4, 5',
    TB(['İşaret', 'Ne yapar?', 'Örnek'],
        ['`>`', 'Dosyaya yazar, **eskiyi siler**', '`pwd > konum.txt`'],
        ['`>>`', 'Dosyanın **sonuna ekler**', '`date >> konum.txt`'],
        ['`<`', 'Dosyayı **girdi** yapar', '`wc -l < ogrenci.txt`'],
        ['`2>`', 'Yalnız **hatayı** yönlendirir', '`ls olmayan.txt 2> hata.log`'],
        ['`|`', 'Çıktıyı sonraki **komuta** verir', '`sort isimler.txt | uniq -c`']),
    KOD('''
#!/bin/bash
printf "%s\\n" Ali Ece Ali > isimler.txt
wc -l < isimler.txt
sort isimler.txt | uniq -c
''', '''
3
      2 Ali
      1 Ece
'''),
    P('Akış numaraları: **0** girdi, **1** normal çıktı, **2** hata çıktısı. `> /dev/null 2>&1` ikisini birden çöpe atar.'),
    TRAP('`uniq` yalnız **yan yana** duran aynı satırları birleştirir. Önce `sort` yazılmazsa sayılar yanlış çıkar.'))

topic('kosul', B, 'Aritmetik ve if', 'Olası sorular 14–23 · Uygulama 6–10',
    TB(['Yazım', 'Ne için?', 'Örnek'],
        ['`$(( ))`', 'Hesapla, sonucu ver', '`toplam=$((a+b))`'],
        ['`(( ))`', '**Sayı** karşılaştır', '`if (( n >= 60 )); then`'],
        ['`[[ ]]`', '**Metin** karşılaştır', '`if [[ "$a" == "$b" ]]; then`'],
        ['`[ ]`', '**Dosya** sına', '`if [ -f "$dosya" ]; then`']),
    KOD('''
#!/bin/bash
read -r -p "Not: " not
if (( not < 0 || not > 100 )); then
    echo "Geçersiz"
elif (( not >= 60 )); then
    echo "Geçti"
else
    echo "Kaldı"
fi
''', '''
> Not: 60
Geçti
'''),
    UL('`%` **kalanı** verir: çift sayı `n % 2 == 0`, 4’e bölünme `n % 4 == 0`.', '`&&` **ve**: ikisi de doğru olmalı. `||` **veya**: biri yeter.',
       'Aralık **içi** `&&` ister (`n >= 0 && n <= 100`), aralık **dışı** `||` ister.', 'En büyük: `a >= b && a >= c`. En küçük: `a <= b && a <= c`.'),
    TRAP('Bash **tam sayı** böler: `$((7/2))` 3 verir. Yüzde hesabında önce çarp, sonra böl: `(v*40 + f*60)/100`.'),
    TRAP('Karşılaştırma `==`, atama `=`. Ayrıca `then` ve `fi` unutulmaz.'))

topic('dosya', B, 'Dosya sınamaları', 'Olası sorular 24–28 · Uygulama 11, 12',
    TB(['Sınama', 'Doğruysa', 'İngilizcesi'],
        ['`-f`', 'Normal dosya var', '**f**ile'], ['`-d`', 'Dizin var', '**d**irectory'], ['`-r`', 'Okunabilir', '**r**ead'], ['`-w`', 'Yazılabilir', '**w**rite'], ['`-x`', 'Çalıştırılabilir', 'e**x**ecute']),
    KOD('''
#!/bin/bash
read -r -p "Yol: " yol
if [ -f "$yol" ]; then
    echo "Dosya"
elif [ -d "$yol" ]; then
    echo "Dizin"
else
    echo "Yok"
fi
''', '''
> Yol: /tmp
Dizin
'''),
    TRAP('Köşeli parantezin **içinde boşluk** şarttır: `[ -f "$yol" ]`. `[-f "$yol"]` hata verir.'))

topic('case', B, 'case yapısı', 'Olası sorular 29–34 · Uygulama 13, 14',
    P('Tek bir değeri birçok kalıpla karşılaştırır; menülerde uzun `if-elif` yerine kullanılır.'),
    KOD('''
#!/bin/bash
read -r -p "Gün (1-7): " gun
case "$gun" in
    6|7) echo "Hafta sonu" ;;
    [1-5]) echo "Hafta içi" ;;
    *) echo "Geçersiz" ;;
esac
''', '''
> Gün (1-7): 7
Hafta sonu
'''),
    TB(['Kalıp', 'Yakaladığı'], ['`6|7`', '6 **veya** 7'], ['`[1-5]`', '1’den 5’e tek karakter'], ['`*.txt`', '.txt ile biten her şey'], ['`?`', 'Tam bir karakter'], ['`*`', 'Geri kalan her şey, en sona yazılır']),
    TRAP('`case` satırı **`in`** ile biter (`then` ile değil), dallar **`;;`** ile, yapının tamamı **`esac`** ile kapanır.'))

topic('for', B, 'for döngüsü', 'Olası sorular 35–40 · Uygulama 15, 16, 17',
    P('Kaç kez döneceği belliyse `for` kullanılır. Üç parçası var: **başlangıç; koşul; artış**.'),
    KOD('''
#!/bin/bash
toplam=0
for (( i=2; i<=10; i+=2 )); do
    toplam=$((toplam+i))
done
echo "Toplam: $toplam"

for ders in "Bash" "Veri Tabanı"; do
    echo "$ders"
done
''', '''
Toplam: 30
Bash
Veri Tabanı
'''),
    TB(['Kalıp', 'Yazım', 'Başlangıç'],
        ['**Topla**', '`toplam=$((toplam+i))`', '`toplam=0`'], ['**Say**', '`adet=$((adet+1))`', '`adet=0`'], ['**Çarp**', '`sonuc=$((sonuc*i))`', '`sonuc=1`']),
    TRAP('`i<10` 9’da biter, `i<=10` 10’u da alır. Saymakla toplamayı da karıştırma: sayarken **1** eklenir.'))

topic('while', B, 'while ve until', 'Olası sorular 41–51 · Uygulama 18–22',
    TB(['', 'while', 'until'], ['**Ne zaman döner?**', 'Koşul **doğruyken**', 'Koşul **yanlışken**'], ['**Koşula ne yazılır?**', 'Devam koşulu', 'Bitiş koşulu'], ['**“0 girilene kadar”**', '`while (( n != 0 ))`', '`until (( n == 0 ))`']),
    KOD('''
#!/bin/bash
n=123
toplam=0
while (( n>0 )); do
    toplam=$((toplam+n%10))
    n=$((n/10))
done
echo "Basamak toplamı: $toplam"
''', '''
Basamak toplamı: 6
'''),
    UL('`n%10` son basamağı **alır**, `n/10` son basamağı **atar**.', 'Menü kalıbı: `while` + `read` + `case`; seçim 0 olunca biter.', '`sleep 1` her turda bir saniye bekletir.'),
    TRAP('Döngünün içinde sayaç değişmezse (`((i--))`, `n=$((n/10))`) döngü **hiç bitmez**.'),
    TRAP('`[[ "$secim" == [1-5] ]]` kalıptır, 1–5 arasını yakalar. Tırnak konursa (`"[1-5]"`) düz yazı olur.'))

topic('ortam', B, 'Hazır değişkenler', 'Olası sorular 52–57 · Uygulama 23, 24, 25',
    TB(['Değişken', 'Tuttuğu', 'Değişken', 'Tuttuğu'],
        ['`$HOME`', 'Ev dizini', '`$RANDOM`', 'Rastgele sayı (0–32767)'],
        ['`$PWD`', 'Bulunulan dizin', '`$SECONDS`', 'Betik başlayalı geçen saniye'],
        ['`$OLDPWD`', 'Bir önceki dizin', '`$BASH_VERSION`', 'Bash sürümü'],
        ['`$SHELL`', 'Varsayılan kabuk', '`$EUID`', 'Etkin kullanıcı numarası (root 0)'],
        ['`$USER`', 'Kullanıcı adı', '`$PATH`', 'Komutların arandığı dizinler'],
        ['`$TERM`', 'Terminal türü', '`$PPID`', 'Üst sürecin numarası']),
    KOD('''
#!/bin/bash
sayi=$((RANDOM%20+1))
echo "1-20 arası: $sayi"
SECONDS=0
sleep 2
echo "Geçen süre: $SECONDS"
''', '''
1-20 arası: {\\d+|14}
Geçen süre: {[23]|2}
'''),
    TIP('Rastgele sayı kuralı: `RANDOM % kaç sayı + en küçük`. 1–6 için `RANDOM%6+1`, 10–20 için `RANDOM%11+10`.'))

topic('parametre', B, 'Parametreler ve çıkış kodu', 'Olası sorular 58–63 · Uygulama 26, 27, 28',
    TB(['Yazım', 'Anlamı'],
        ['`$0`', 'Betiğin çağrıldığı ad'], ['`$1`, `$2`', 'Birinci, ikinci parametre'], ['`$#`', 'Parametre **sayısı**'],
        ['`"$@"`', 'Bütün parametreler, **ayrı ayrı**'], ['`"$*"`', 'Bütün parametreler, **tek metin**'],
        ['`$?`', 'Son komutun **çıkış kodu**: 0 başarılı'], ['`$$` ve `$!`', 'Bu kabuğun ve arka plandaki son işin numarası']),
    KOD('''
#!/bin/bash
echo "Adet: $#, ilk: $1"
for p in "$@"; do
    echo "- $p"
done
ls olmayan.txt 2> /dev/null
echo "Çıkış kodu: $?"
''', '''
$ bash ornek.sh "Veri Bilimi" Linux
Adet: 2, ilk: Veri Bilimi
- Veri Bilimi
- Linux
Çıkış kodu: 2
''', arg=['Veri Bilimi', 'Linux']),
    TRAP('`$?` her komuttan sonra değişir. Lazımsa **hemen** sakla: `durum=$?`.'))

topic('cron', B, 'crontab ile zamanlama', 'Olası sorular 64–70 · Uygulama 29, 30',
    P('Cron, komutları belli zamanlarda kendiliğinden çalıştırır. Her satırda **beş zaman alanı** ve ardından komut vardır.'),
    TB(['Sıra', 'Alan', 'Değer', '`30 8 * * 1-5`'],
        ['1', '**Dakika**', '0–59', '30'], ['2', '**Saat**', '0–23', '8'], ['3', '**Ayın günü**', '1–31', 'her gün'], ['4', '**Ay**', '1–12', 'her ay'], ['5', '**Haftanın günü**', '0–7 (1 pazartesi, 0 ve 7 pazar)', 'pazartesi–cuma']),
    TB(['İşaret', 'Anlamı', 'Örnek'], ['`*`', 'Hepsi', '`15 3 * * *` her gün 03:15'], ['`,`', 'Liste', '`0 9,17 * * *` saat 9 ve 17'], ['`-`', 'Aralık', '`0 8 * * 1-5` hafta içi 08:00'], ['`*/`', 'Her … birimde', '`*/10 * * * *` 10 dakikada bir']),
    CRON,
    TB(['Komut', 'İşi'], ['`crontab -l`', 'Görevleri **listeler**'], ['`crontab -e`', 'Tabloyu **düzenler**'], ['`crontab -r`', 'Bütün tabloyu **siler**']),
    TRAP('Önce **dakika**, sonra saat yazılır. 03:15 → `15 3`, `3 15` değil.'))

TRAPS = [
    {'t': 'Atamada boşluk olmaz: `ad="Ali"` doğru, `ad = "Ali"` hatalı.', 'topic': 'betik'},
    {'t': '`>` eski içeriği siler, `>>` sona ekler.', 'topic': 'yonlendirme'},
    {'t': '`uniq` yalnız yan yana duranları birleştirir; önce `sort`.', 'topic': 'yonlendirme'},
    {'t': 'Aralığın dışını sorarken `||`, içini sorarken `&&`.', 'topic': 'kosul'},
    {'t': '`while` koşul doğruyken döner, `until` koşul doğru **olana kadar**.', 'topic': 'while'},
    {'t': '`n%10` son basamağı alır, `n/10` atar.', 'topic': 'while'},
    {'t': '1–20 için `RANDOM%20+1`; `RANDOM%20` 0–19 verir.', 'topic': 'ortam'},
    {'t': '`$#` parametre **sayısı**, `$1` ilk parametre, `$?` çıkış kodu.', 'topic': 'parametre'},
    {'t': 'Cron sırası: **dakika saat gün ay haftanın günü**.', 'topic': 'cron'},
    {'t': '`crontab -l` listeler, `-e` düzenler, `-r` hepsini siler.', 'topic': 'cron'},
    {'t': '`apt update` listeyi yeniler, `apt upgrade` programları günceller.', 'topic': 'aile'},
    {'t': 'Ubuntu LTS 5 yıl, Rocky Linux 10 yıl.', 'topic': 'redhat'},
    {'t': 'Snapshot yedek değildir.', 'topic': 'suse'},
    {'t': 'SELinux yüzünden 403: `restorecon`; `setenforce 0` ya da `chmod 777` değil.', 'topic': 'redhat'},
]
TOPIC_RULES = {
    'debian': '`update` listeyi, `upgrade` programları yeniler; servis işi `systemctl`’dir.',
    'pardus': 'Pardus Debian tabanlıdır (`apt`), PiSi ise Pisi Linux’tadır.',
    'guvenlik': 'Nmap portları tarar, Wireshark paketleri inceler.',
    'redhat': 'Fedora, Rocky ve Alma `dnf` kullanır; Fedora RHEL’in öncüsü, diğer ikisi karşılığıdır.',
    'suse': 'openSUSE `zypper`, Porteus `.xzm` modülü kullanır.',
    'betik': 'Atarken `$` ve boşluk yok, okurken `$` var.',
    'yonlendirme': '`>` siler ve yazar, `>>` ekler, `<` okur, `2>` hatayı alır, `|` komuta verir.',
    'kosul': 'Sayı `(( ))`, metin `[[ ]]`; “ve” `&&`, “veya” `||`.',
    'dosya': '`-f` dosya, `-d` dizin, `-r` okuma, `-w` yazma, `-x` çalıştırma.',
    'case': '`case … in`, dal sonu `;;`, kapanış `esac`; `*` geri kalan her şey.',
    'for': 'Başlangıç; koşul; artış. Koşul doğru kaldıkça döner.',
    'while': '`while` devam koşulu, `until` bitiş koşulu ister.',
    'ortam': 'Hazır değişkenler büyük harflidir; `RANDOM % kaç sayı + en küçük`.',
    'parametre': '`$0` ad, `$1` ilk, `$#` kaç tane, `"$@"` hepsi ayrı ayrı, `$?` çıkış kodu.',
    'cron': 'Dakika, saat, ayın günü, ay, haftanın günü.',
}
