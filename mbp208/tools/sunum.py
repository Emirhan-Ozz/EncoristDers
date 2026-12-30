"""MBP208 · Sunum soruları: notlardaki PDF (16 bölüm, 80 soru). Aynı olan bölümler (Fedora, Parrot, Ubuntu ikinci kez;
openSUSE'nin başka sözlerle yazılmışı) çıkarıldı, 60 farklı soru kaldı. Soru, şık ve doğru harf PDF'teki gibidir; açıklamalar bizim.
s(kaynak, soru, [şıklar], doğru harf, açıklama)"""
S = []
_t = [None]
def konu(t): _t[0] = t
def s(kaynak, soru, opts, a, exp): S.append(dict(topic=_t[0], kaynak=kaynak, q=soru, opts=opts, a='ABCDE'.index(a), exp=exp))

# ============================================================ Debian ve Ubuntu
konu('debian')
s('Debian', 'Debian projesi, Linux dünyasının en eski dağıtımlarından biridir. Bu proje ilk olarak kim tarafından ve hangi yıl başlatılmıştır?',
  ['Linus Torvalds, 1991', 'Ian Murdock, 1993', 'Mark Shuttleworth, 2004', 'Richard Stallman, 1983', 'Bill Gates, 1995'], 'B',
  'Diğer adlar da tanıdık: Torvalds 1991’de Linux **çekirdeğini**, Stallman 1983’te GNU’yu, Shuttleworth 2004’te **Ubuntu**’yu başlattı.')
s('Debian', 'Debian’da bir programı kurmadan önce paket listesinin güncel olması gerekir. Paket listesini yenilemek için terminalde hangi komut kullanılır?',
  ['`sudo apt update`', '`sudo apt remove`', '`sudo apt install`', '`sudo apt clean`', '`sudo apt open`'], 'A',
  '`update` yalnız **listeyi** yeniler, hiçbir programı güncellemez. Programları güncelleyen `apt upgrade`’dir.')
s('Debian', 'Debian’da yazılımlar paketler halinde dağıtılır. Debian tabanlı sistemlerde kullanılan bu paket dosyalarının uzantısı hangisidir?',
  ['.exe', '.dmg', '.deb', '.rpm', '.apk'], 'C', '`.deb` Debian ailesinin, `.rpm` Red Hat ve SUSE ailesinin paketidir. `.exe` Windows, `.dmg` macOS, `.apk` Android dosyasıdır.')
s('Debian', 'Pek çok popüler dağıtım Debian temel alınarak geliştirilmiştir. Aşağıdakilerden hangisi Debian tabanlı bir dağıtım değildir?',
  ['Ubuntu', 'Linux Mint', 'Kali Linux', 'Pardus', 'Arch Linux'], 'E', 'Arch Linux bağımsızdır ve `pacman` kullanır. Mint, Ubuntu üzerinden Debian’a dayanır.')
s('Debian', 'Debian’ın genel özelliklerini en doğru anlatan ifade aşağıdakilerden hangisidir?',
  ['Yalnızca ücretli ve kapalı kaynaklı bir sistemdir', 'Gönüllü topluluk tarafından geliştirilen özgür bir sistemdir', 'Yalnızca oyun oynamak için tasarlanmıştır', 'Tek bir şirket tarafından geliştirilir', 'Yalnızca telefonlarda çalışır'], 'B',
  'Debian’ın arkasında şirket yoktur; dünyanın her yerinden **gönüllüler** geliştirir.')
s('Ubuntu', 'Ubuntu dağıtımının kimlik ve sürüm bilgilerini görüntülemek için hangi komut uygundur?',
  ['`uname -p`', '`lsb_release -a`', '`whoami`', '`pstree`'], 'B', '`lsb_release -a` dağıtım adını, sürüm numarasını ve kod adını yazar. `uname` çekirdeği, `whoami` kullanıcıyı, `pstree` süreç ağacını gösterir.')
s('Ubuntu', 'Ubuntu LTS sürümleri standart olarak kaç yıl güvenlik güncellemesi alır?', ['9 ay', '2 yıl', '5 yıl', '20 yıl'], 'C',
  'LTS uzun süreli destek demektir: **5 yıl**. 9 ay, LTS olmayan ara sürümlerin süresidir. LTS sürümleri 2 yılda bir çıkar.')
s('Ubuntu', 'Ubuntu’da APT paket depo indekslerini güncellemek için hangi komut kullanılır?', ['`sudo apt update`', '`sudo apt delete`', '`sudo rm update`', '`sudo apt clear`'], 'A',
  'İndeks, depolardaki paketlerin listesidir. `apt delete` ve `apt clear` diye komut yoktur.')
s('Ubuntu', 'Ubuntu Server’da nginx hizmetini yeniden başlatan komut hangisidir?', ['`sudo reboot nginx`', '`sudo systemctl restart nginx`', '`sudo killall nginx`', '`sudo free nginx`'], 'B',
  'Kalıp hep aynı: `systemctl` + ne yapılacağı + servis adı. `reboot` servisi değil **makineyi** yeniden başlatır, `killall` süreci öldürür ve geri açmaz.')
s('Ubuntu', 'Bağlı dosya sistemlerindeki kullanılan ve boş disk alanını görüntüleyen komut hangisidir?', ['`free`', '`df`', '`cal`', '`history`'], 'B',
  '`df` (disk free) **diski**, `free` **belleği** (RAM) gösterir. `-h` ile okunur birimler gelir: `df -h`.')

# ============================================================ Pardus ve Pisi
konu('pardus')
s('Pardus', 'Pardus işletim sisteminin geliştirilme süreci hangi kurum bünyesinde yürütülmektedir?',
  ['Türkiye Bilimsel ve Teknolojik Araştırma Kurumu (TÜBİTAK)', 'Bilgi Teknolojileri ve İletişim Kurumu (BTK)', 'Türkiye Cumhuriyet Merkez Bankası (TCMB)', 'Cumhurbaşkanlığı Dijital Dönüşüm Ofisi'], 'A',
  'Pardus’u **TÜBİTAK** (ULAKBİM) geliştirir.')
s('Pardus', 'Pardus hangi açık kaynaklı işletim sistemi ailesini temel almaktadır?', ['Fedora', 'Debian', 'Arch Linux', 'openSUSE'], 'B',
  'Pardus 2013’ten beri **Debian** tabanlıdır; bu yüzden `apt` ve `.deb` kullanır.')
s('Pardus', 'Pardus’ta kullanıcıların uygulama kurmak, kaldırmak veya güncellemek için sıklıkla kullandığı temel araç aşağıdakilerden hangisidir?',
  ['Pardus Mağaza (veya APT paket yönetim sistemi)', 'Registry Editor', 'Homebrew', 'Chocolatey'], 'A', 'Registry Editor ve Chocolatey Windows’a, Homebrew macOS’e aittir.')
s('Pardus', 'Pardus işletim sistemi kullanıcılar için nasıl bir fiyatlandırmaya sahiptir?',
  ['Aylık abonelik ile satılır', 'Ücretsizdir ve açık kaynak kodludur', 'Sadece devlet kurumlarına ücretli olarak verilir', 'İlk 1 ay ücretsiz, sonrasında ücretlidir'], 'B', 'Lisans ücreti yoktur, kaynak kodu herkese açıktır.')
s('Pardus', 'Pardus kullanmanın kurumlar ve son kullanıcılar açısından öne çıkan avantajlarından biri aşağıdakilerden hangisi değildir?',
  ['Açık kaynak kodlu olması ve lisans maliyetlerinin bulunmaması', 'Güvenlik ve veri gizliliği açısından denetlenebilir yapı sunması', 'Yalnızca yüksek donanımlı oyun bilgisayarlarında çalışabilmesi', 'Türkçeleştirme ve yerelleştirme desteğinin güçlü olması'], 'C',
  'Tersine, Pardus sıradan ve eski bilgisayarlarda da çalışır. Soruda **değildir** dendiğine dikkat et.')
s('Pardus teknik', 'Pardus’un 2013 yılında kendi PiSi altyapısını bırakıp Debian tabanına geçmesinin sunucu sistemleri açısından en kritik kazanımı nedir?',
  ['Grafik arayüzün daha modern bir görünüme kavuşması', '60.000’den fazla kararlı pakete erişim, uzun süreli güvenlik yamaları (LTS) ve uluslararası sunucu standartlarıyla tam uyumluluk', 'Lisans ücreti alınmaya başlanarak kurumsal destek sağlanması', 'Windows uygulamalarının doğrudan çalıştırılabilmesi'], 'B',
  'Küçük bir ekibin tek tek hazırladığı paketler yerine Debian’ın büyük ve sınanmış deposu kullanılabildi.')
s('Pardus teknik', 'Binlerce istemci ve sunucunun bulunduğu bir kamu kurumunda Pardus cihazların merkezi yönetimi ve kimlik doğrulaması hangi yerli araçlarla sağlanır?',
  ['Active Directory ve Group Policy', 'Pardus Mağaza ve Synaptic', 'LiderAhenk ve Engerek', 'Kaptan ve ÇOMAR'], 'C',
  '**LiderAhenk** cihazları merkezden yönetir, **Engerek** kimlik doğrulamayı sağlar. Active Directory ve Group Policy bunların Windows’taki karşılığıdır.')
s('Pardus teknik', 'Üretim ortamındaki bir Pardus sunucuda depo listesini yenilemek ve kurulu tüm paketleri güvenlik açıklarına karşı güncellemek için hangi komut dizisi çalıştırılır?',
  ['`sudo apt update && sudo apt upgrade`', '`sudo dnf check-update`', '`sudo apt remove && sudo apt clean`', '`sudo zypper refresh`'], 'A',
  'Önce liste (`update`), sonra paketler (`upgrade`). `&&` ikinciyi ancak birincisi **başarılıysa** çalıştırır.')
s('Pardus teknik', 'Veri merkezlerinde Pardus Masaüstü yerine grafik arayüzü bulunmayan Pardus Sunucu sürümünün tercih edilmesinin temel teknik nedeni nedir?',
  ['Daha fazla oyun ve multimedya desteği sunması', 'Görsel efektlerin ve temaların artması', 'Yalnızca sunucu sürümünün açık kaynak olması', 'Grafik katmanı olmadığından RAM tüketiminin ~150 MB’a düşmesi, kaynakların servislere ayrılması ve saldırı yüzeyinin küçülmesi'], 'D',
  'Çalışan yazılım azaldıkça hem kaynak kalır hem de saldırılabilecek açık azalır.')
s('Pardus teknik', 'Pardus sunucuda çalışan bir web servisinin (örneğin Nginx) anlık durumunu denetlemek ve hata kayıtlarını canlı izlemek için hangi komutlar kullanılır?',
  ['`top` ve `free -h`', '`systemctl status nginx` ve `journalctl -u nginx -f`', '`service nginx stop` ve `rm nginx.log`', '`df -h` ve `lsblk`'], 'B',
  '`status` servisin durumunu gösterir. `journalctl`’de `-u` servisi seçer, `-f` yeni kayıtları **canlı** akıtır.')
s('Pisi Linux', 'Pisi Linux’un kullandığı paket yöneticisi hangisidir?', ['APT', 'PiSi', 'DNF', 'Pacman'], 'B', 'Adını da buradan alır. PiSi, eski Pardus’un paket yöneticisiydi.')
s('Pisi Linux', 'Pisi Linux’ta paket kurmak için hangi komut kullanılır?', ['`pisi it`', '`pisi rm`', '`pisi ur`', '`pisi lr`'], 'A', '`it` install (kur), `rm` remove (kaldır), `ur` update-repo (depoyu yenile), `lr` list-repo (depoları listele).')
s('Pisi Linux', 'Pisi Linux’un varsayılan masaüstü ortamı hangisidir?', ['GNOME', 'XFCE', 'KDE Plasma', 'Cinnamon'], 'C', 'Pisi Linux **KDE Plasma** ile gelir.')
s('Pisi Linux', 'Pisi Linux 2.4 sürümünün kod adı nedir?', ['Nar', 'Atatürk', 'Ankara Çiğdemi', 'Karagül'], 'D', '2.4’ün kod adı **Karagül**’dür.')
s('Pisi Linux', 'İlk açılışta tema ve ağ ayarlarını yaptıran sihirbaz hangisidir?', ['ÇOMAR', 'Kaptan', 'YALI', 'Müdür'], 'B',
  '**Kaptan** ilk açılış sihirbazıdır. YALI sistemi kurar, ÇOMAR yapılandırmayı, Müdür açılışı yönetir.')

# ============================================================ Kali ve Parrot
konu('guvenlik')
s('Kali', 'Kali Linux’u geliştiren kuruluş hangisidir?', ['Canonical', 'VMware', 'Offensive Security', 'Oracle'], 'C', 'Canonical Ubuntu’yu geliştirir; VMware ve Oracle sanallaştırma ürünleriyle bilinir.')
s('Kali', 'Kali Linux 1.0 hangi yıl yayımlanmıştır?', ['2013', '2006', '2015', '2020'], 'A', 'Kali, BackTrack’in devamı olarak **2013**’te çıktı.')
s('Kali', 'Kali Linux’ta yaklaşık kaç araç hazır gelir?', ['60+', '600+', '200+', '6000+'], 'B', '600’den fazla güvenlik aracı kurulu gelir ya da depodan kurulabilir.')
s('Kali', 'Sızma testinin tarama aşamasında kullanılan araç hangisidir?', ['Meterpreter', 'Dradis', 'Nmap', 'Aircrack-ng'], 'C',
  'Nmap açık portları ve servisleri bulur. Meterpreter sızma **sonrasında**, Dradis raporlamada, Aircrack-ng kablosuz ağlarda kullanılır.')
s('Kali', 'Nmap’te `-sV` parametresi ne işe yarar?', ['İşletim sistemi tahmini', 'Servis sürümü tespiti', 'Tüm portları tarama', 'Gizli SYN taraması'], 'B',
  'V, version (sürüm) demektir. Diğerleri: işletim sistemi `-O`, bütün portlar `-p-`, gizli SYN `-sS`.')
s('Parrot OS', 'Parrot OS hangi dağıtımı temel alır?', ['Fedora', 'Debian', 'Arch', 'Ubuntu'], 'B', 'Kali gibi Parrot da doğrudan **Debian** tabanlıdır.')
s('Parrot OS', 'Klasör oluşturmak için hangi komut kullanılır?', ['`cat`', '`ls`', '`mkdir`', '`pwd`'], 'C', '`mkdir` make directory’nin kısaltmasıdır. `cat` dosya içeriğini, `ls` klasördekileri, `pwd` bulunduğun yeri gösterir.')
s('Parrot OS', 'Nmap hangi amaçla kullanılır?', ['Port taraması', 'Müzik', 'Metin düzenleme', 'Çizim'], 'A', 'Bir makinede hangi **portların açık** olduğunu bulur.')
s('Parrot OS', 'Wireshark neyi inceler?', ['Temalar', 'Dosyalar', 'Ekran ayarları', 'Ağ paketleri'], 'D', 'Ağdan geçen paketleri yakalar ve içini gösterir.')
s('Parrot OS', 'APT hangi işlemi yapar?', ['Ses kaydı', 'Paket yönetimi', 'Resim çizme', 'Ekran ayarı'], 'B', 'APT, Debian ailesinin paket yönetim aracıdır: kurar, günceller, kaldırır.')

# ============================================================ Fedora, Rocky, AlmaLinux
konu('redhat')
s('Fedora', 'Fedora Linux’ta resmi depolardan paket kurmak, güncellemek ve kaldırmak için kullanılan varsayılan paket yöneticisi hangisidir?', ['APT', 'Pacman', 'DNF5', 'Zypper'], 'C',
  'Fedora **DNF5** kullanır; komut yine `dnf` diye yazılır. APT Debian’ın, Pacman Arch’ın, Zypper openSUSE’nin aracıdır.')
s('Fedora', 'Fedora’da sistemdeki kurulu tüm paketleri en güncel sürüme yükseltmek için kullanılan komut hangisidir?', ['`sudo dnf upgrade`', '`sudo dnf clean all`', '`sudo dnf remove *`', '`dnf repolist`'], 'A',
  '`clean all` önbelleği temizler, `repolist` depoları listeler. DNF’te `apt update` gibi ayrı bir liste yenileme adımı gerekmez.')
s('Fedora', 'Fedora’da varsayılan güvenlik duvarı servisinin anlık çalışma durumunu incelemek için hangi komut uygundur?', ['`uname -f`', '`df -h firewalld`', '`systemctl status firewalld`', '`cat /etc/firewalld`'], 'C',
  'Güvenlik duvarı da bir servistir, adı **firewalld**. Her servisin durumuna `systemctl status` ile bakılır.')
s('Fedora', 'Fedora’nın Red Hat Enterprise Linux (RHEL) ekosistemindeki temel rolü aşağıdakilerden hangisidir?',
  ['Yalnızca eski donanımlar için sadeleştirilmiş bir yedek dağıtım olması', 'Windows uygulamalarını doğrudan çalıştırmak için geliştirilmiş bir öykünücü olması', 'Sadece ücretli kurumsal lisansla indirilebilen kapalı kaynaklı bir sürüm olması', 'Yeni Linux teknolojilerinin test edilip olgunlaştırıldığı öncü (upstream) geliştirme platformu olması'], 'D',
  'Yenilik önce Fedora’da denenir, oturunca RHEL’e girer. Upstream, “akıntının yukarısı” demektir.')
s('Fedora', 'Fedora’da kurulu bir sistemi dosyalar silinmeden bir sonraki ana sürüme yükseltmek için kullanılan DNF alt komutu hangisidir?', ['`dnf system-upgrade`', '`dnf format-next`', '`rpm --new-release`', '`dnf dist-clean`'], 'A',
  '`dnf upgrade` paketleri, `dnf system-upgrade` ise **sürümü** yükseltir (örneğin 43’ten 44’e). Diğer üçü yoktur.')
s('Rocky Linux', 'Rocky Linux hangi işletim sistemiyle birebir (bug-for-bug) uyumludur?', ['Ubuntu Server', 'Red Hat Enterprise Linux', 'Debian', 'SUSE Linux Enterprise'], 'B', '“Hatasına kadar aynı” demektir: RHEL’de nasıl çalışıyorsa Rocky’de de öyle çalışır, ama ücretsizdir.')
s('Rocky Linux', 'Bir Rocky Linux ana sürümü kaç yıl boyunca güncelleme alır?', ['3 yıl', '5 yıl', '10 yıl', '15 yıl'], 'C', 'Rocky **10 yıl**, Ubuntu LTS standart olarak **5 yıl**. İkisini karıştırma.')
s('Rocky Linux', 'Rocky Linux’ta paket kurmak için hangi komut kullanılır?', ['`apt install`', '`pacman -S`', '`zypper install`', '`dnf install`'], 'D', 'Red Hat ailesi (Fedora, RHEL, Rocky, AlmaLinux) **dnf** kullanır.')
s('Rocky Linux', 'Demoda httpd çalışıyordu ama sayfa dışarıdan açılmadı. Neden?', ['SELinux kapalıydı', 'Güvenlik duvarında http izni yoktu', 'Apache kurulmamıştı', 'Sunucunun adı yanlıştı'], 'B',
  'Servis çalışsa da güvenlik duvarı dışarıdan gelen isteği keser. İzin: `sudo firewall-cmd --permanent --add-service=http`, sonra `sudo firewall-cmd --reload`.')
s('Rocky Linux', 'SELinux yüzünden 403 hatası alan bir dosya için doğru çözüm hangisi?', ['`setenforce 0`', '`chmod 777`', '`restorecon`', '`reboot`'], 'C',
  '`restorecon` dosyanın SELinux **etiketini** olması gerekene döndürür. `setenforce 0` korumayı kapatır, `chmod 777` herkese izin verir; ikisi de sorunu çözmez, güvenliği bozar.')
s('AlmaLinux', 'AlmaLinux nedir ve kim tarafından başlatılmıştır?',
  ['Ubuntu tabanlı bir masaüstü dağıtımıdır; Canonical başlatmıştır.', 'Ücretli, kapalı kaynaklı bir kurumsal sistemdir; Red Hat başlatmıştır.', 'Ücretsiz, açık kaynaklı bir kurumsal Linux dağıtımıdır; CloudLinux başlatmıştır, bugün AlmaLinux OS Foundation yönetir.', 'Arch tabanlı bir topluluk dağıtımıdır; Linux Foundation başlatmıştır.'], 'C',
  'Başlatan **CloudLinux**, bugün yöneten **AlmaLinux OS Foundation**.')
s('AlmaLinux', 'AlmaLinux neden 2021’de ortaya çıktı?',
  ['CentOS projesi odağını CentOS Stream’e kaydırınca, CentOS Linux kullanıcıları için ücretsiz ve uzun süre desteklenen bir dağıtım ihtiyacı doğdu.', 'Debian projesi geliştirmeyi bıraktığı için yerine yeni bir dağıtım gerekti.', 'RHEL tamamen ücretsiz hale geldiği için ona rakip olmak amaçlandı.', 'Ubuntu LTS desteği sona erdiği için sunucular yeni bir sisteme taşındı.'], 'A',
  'CentOS Linux, RHEL’in ücretsiz karşılığıydı. O bırakılınca boşluğu **AlmaLinux** ve **Rocky Linux** doldurdu.')
s('AlmaLinux', 'RHEL ile ABI uyumluluğu ne sağlar?',
  ['Debian (.deb) paketlerinin AlmaLinux’a doğrudan kurulabilmesini', 'Uygun RHEL ana sürümü için derlenmiş yazılımların AlmaLinux’ta yeniden derlenmeden çalışmasını', 'Windows uygulamalarının emülatör olmadan çalışmasını', 'Grafik arayüzün daha hızlı açılmasını'], 'B',
  'ABI, **derlenmiş** programın sistemle konuşma biçimidir. Biçim aynıysa RHEL için derlenen program olduğu gibi çalışır.')
s('AlmaLinux', 'AlmaLinux masaüstünde nasıl kullanılır?',
  ['Masaüstü desteği yoktur, yalnızca komut satırıyla kullanılır.', 'Yalnızca ücretli bir eklenti ile KDE kurulabilir.', 'DVD ISO kurulumunda Workstation seçilerek GNOME kurulabilir; Live ISO ile GNOME veya KDE kurulum yapmadan denenebilir.', 'Yalnızca uzaktan SSH ile bağlanılarak masaüstü görüntülenebilir.'], 'C',
  '**DVD ISO** kurar, **Live ISO** kurmadan denetir.')
s('AlmaLinux', 'AlmaLinux’ta bir paket (örneğin tree) nasıl kurulur?', ['`sudo apt install tree`', '`sudo pacman -S tree`', '`sudo zypper in tree`', '`sudo dnf install tree`'], 'D', 'RHEL uyumlu olduğu için **dnf** kullanır.')

# ============================================================ openSUSE ve Porteus
konu('suse')
s('openSUSE', 'openSUSE’nin Leap ve Tumbleweed sürümleri arasındaki temel fark nedir?',
  ['Leap yalnızca sunucular için tasarlanmıştır, Tumbleweed ise sadece masaüstü kullanıcılarına yöneliktir.', 'Leap sabit (düzenli) sürümdür; Tumbleweed ise sürekli güncellenen (rolling release) bir sürümdür.', 'Leap ücretli kurumsal sürümü temsil ederken, Tumbleweed tamamen ücretsiz topluluk sürümüdür.', 'Leap farklı bir çekirdek mimarisi kullanırken, Tumbleweed sadece bulut tabanlı sistemlerde çalışır.'], 'B',
  'İkisi de ücretsizdir. Sunucuda kararlılık için **Leap**, hep en yeniyi isteyen için **Tumbleweed**.')
s('openSUSE', 'openSUSE’de komut satırı üzerinden program (paket) aramak, kurmak, kaldırmak ve güncellemek için hangi paket yönetim aracı kullanılır?', ['apt', 'dnf', 'zypper', 'pacman'], 'C',
  '`zypper` openSUSE’ye özgüdür. Paketleri `.rpm`’dir ama aracı dnf değildir.')
s('openSUSE', 'Linux sistemlerde bir servisi (örneğin Apache web sunucusunu) başlatmak için hangi komut kullanılır?',
  ['service (Örneğin: `sudo service apache2`)', 'systemctl (Örneğin: `sudo systemctl start apache2`)', 'zypper (Örneğin: `sudo zypper start apache2`)', 'daemon (Örneğin: `sudo daemon run apache2`)'], 'B',
  'Servisler **systemctl** ile yönetilir: `start`, `stop`, `restart`, `status`, `enable`. `zypper` paket kurar, servis başlatmaz.')
s('openSUSE', 'Sistem yönetiminde “Snapshot” (anlık görüntü) özelliği ne işe yarar?',
  ['Sistemin o anki durumunu kaydeder; bir sorun çıkarsa önceki duruma dönülmesini sağlar ancak tam yedek yerine geçmez.', 'Tüm kişisel dosyaları ve işletim sistemini harici bir diske sıkıştırarak kalıcı bir tam yedek oluşturur.', 'Sistemdeki gereksiz önbellek dosyalarını temizleyerek diskte boş alan açar ve performansı artırır.', 'Donanım arızalarına karşı verileri otomatik olarak bulut sunucularına eşzamanlı kopyalar.'], 'A',
  'Snapshot **aynı diskte** durur; disk bozulursa o da gider. Bu yüzden yedek yerine geçmez.')
s('openSUSE', 'Kurulan bir web sunucusunun yerel bilgisayarda sorunsuz çalışıp çalışmadığını tarayıcı üzerinden en basit nasıl kontrol ederiz?',
  ['Tarayıcının adres çubuğuna `http://192.168.1.255` yazıp ağ taraması yaparak', 'Tarayıcının geliştirici konsolunu açıp `ping apache2` komutunu çalıştırarak', 'Tarayıcıya `http://localhost` yazarak; varsayılan test sayfası açılıyorsa sunucu çalışıyordur.', 'Tarayıcı ayarlarından DNS önbelleğini temizleyip `https://opensuse.local` adresine girerek'], 'C',
  '`localhost` bilgisayarın **kendisidir** (127.0.0.1). Sayfa burada açılıp dışarıdan açılmıyorsa güvenlik duvarına bakılır.')
s('Porteus', 'Porteus hangi Linux dağıtımını temel alır ve hangi projeden ayrılmıştır?', ['Debian tabanlı, Knoppix’ten ayrılmıştır', 'Slackware tabanlı, Slax’ten ayrılmıştır', 'Ubuntu tabanlı, Puppy’den ayrılmıştır', 'Arch tabanlı, Tiny Core’dan ayrılmıştır'], 'B',
  'Temeli **Slackware**, ayrıldığı proje **Slax**.')
s('Porteus', 'Porteus’ta uygulamalar hangi dosya biçimiyle paketlenir ve nasıl etkinleştirilir?', ['.deb paketi, apt ile kurulur', '.rpm paketi, yeniden başlatarak etkinleşir', '.xzm modülü, çift tıklayarak sisteme eklenir', '.iso dosyası, USB’ye yeniden yazılarak etkinleşir'], 'C',
  'Uygulama kurulmaz, **.xzm modülü** çalışan sisteme eklenir. Modüler yapı bu demektir.')
s('Porteus', 'Copy2RAM ile Always Fresh açılış seçenekleri arasındaki fark nedir?',
  ['Copy2RAM tüm sistemi RAM’e kopyalar, Always Fresh her açılışta temiz sistem verir', 'Copy2RAM değişiklikleri USB’ye kaydeder, Always Fresh sistemi RAM’e kopyalar', 'İkisi de aynı işi yapar, yalnızca adları farklıdır', 'Copy2RAM güvenli moddur, Always Fresh kalıcılık sağlar'], 'A',
  'Adları söylüyor: **RAM’e kopyala** (hızlanır, USB çıkarılabilir) ve **hep taze** (değişiklikler saklanmaz).')
s('Porteus', 'Porteus’un varsayılan kullanıcısı kimdir ve bu neden dikkat gerektirir?', ['guest, yetkileri çok kısıtlı olduğu için', 'admin, parolası olmadığı için', 'root, tam yetkili olduğu için yanlış işlem sisteme zarar verebilir', 'user, sunucuya bağlandığı için'], 'C',
  '`root` Linux’ta her şeye yetkisi olan kullanıcıdır; sistem ona “emin misin” demez.')
s('Porteus', 'Porteus, Ubuntu Live gibi bir sistemden hangi yönlerle ayrılır?', ['apt paketleri kullanır ve birkaç GB boyutundadır', 'Modüler ve hafif yapıdadır, yaklaşık 300–400 MB’tır', 'Yalnızca sabit diske kurulabilir', 'Debian tabanlıdır ve .deb paketleri kullanır'], 'B',
  'Ubuntu Live birkaç GB’tır ve apt kullanır; Porteus 300–400 MB’tır ve modüllerle büyür.')
