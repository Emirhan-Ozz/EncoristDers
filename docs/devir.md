# Devir notu


**29.12.2026 17:45, soru düzeltmeleri yayında.** Bütün değişiklikler gerekçesiyle `docs/duzeltme.md`'de. Aşağıdaki notlarda "push yok", "yayında değil" ya da "bekçide" denen soru düzeltmesi adımları tamamlandı. Emirhan'ın MPAZ114 içeriği aynen duruyor. "Deniz'e sorulacak" listesi 29.12'de Emirhan'la görüşüldü; sonuçlar ve hâlâ açık üç madde `docs/duzeltme.md` sonunda. Aşağıdaki notlardan ikisi bu yüzden eskidi: MBP251 S18 ve S77 artık C sayılıyor, MBP193 S8'e 50 için `else if` dalı eklendi. MBP191 dersi de bununla yayına alındı.
**29.12.2026 16:20, kullanım kaydı eski hâline döndü (Deniz'in kararı):** varsayılan açık, "Beni kaydetme" ile kapanır; kapatanın tercihi korunur. Aşağıda ve bildirim.md'de "varsayılan kapalı" denen yerler artık geçerli değil.
**02.01.2027, MBP207 konu anlatımı:** `#tekrar` sayfası açıldı, açılış yine `#test` (solda Konu anlatımı, sağda Test). İçerik `mbp207/konu.js`, elle düzenlenmez: `mbp207/tools/konu_build.py` her satırı Python ile çalıştırıp sonucu yazar; değişince `index.html`'de `konu.js?v=` artır. Eski uzun anlatım (`ders.js`) vize bölümleriyle birlikte kapalı duruyor.
**02.01.2027, MBP207 hata türleri:** ayrı renkli konu ve 40 soruluk test (`#tekrar/hatalar`, `#test/konu-hatalar`). Konusu `konu_build.py`, soruları `mbp207/tools/hata_build.py` → `hatalar.js` (her kod Python ile çalıştırılır). `content.js`'te `onemli: true` olan konu kendi kartını ve rengini alır, soruları rastgele finale karışmaz.
## Şu anki durum (29 Aralık 2026)
- **29.12 `origin/main` (d7e159f, Emirhan'ın MPAZ114 güncellemesi) `soru-duzeltme` dalına birleştirildi.** Çakışan `mpaz114/index.html` çözüldü, `questions.js` `tools/build.py` ile yeniden üretildi (hata 0). Onun içeriği eksiksiz: 283 soru, 11 konu (33 kuram sorusu), 25 tuzak, `hoca33` + `final1`–`final6`. Dört düzeltmemiz duruyor; `app.js`'teki eski ilerleme anahtarları da. Sürüm `20270103b` (ana sayfadaki `KAYNAK` dahil).
- **Kontrol** — Node ile iki eski hâlle soru soru karşılaştırıldı. Yerel Chrome'da (görünmez) 6 deneme 100/100, `hoca33`, rastgele, karışık ve 4 konu testi açıldı; eski metinle kayıtlı iki yanlış güncel metinle geldi.
- **Sırada** — Birleştirme commit'i bekçide (merge yarıda bekliyor, `MERGE_HEAD` duruyor). Push yok. Aşağıdaki 29.12 notlarında geçen MPAZ114 `deneme` adları artık `final`.
- **29.12 tarayıcı kontrolü tamamlandı.** 12 ders yerel Chrome’da açıldı. Değişiklikleri kapsayan 51 sabit testte 978/978 doğru, MBP205’te 10 yazılıda tam puan, MBP193’te 36/36 başarılı deneme görüldü. MBP251 puan dışı soruları, GER101 hedef sözcükleri, yanlış ve eksik cevaplar ayrıca denendi. Ayrıntılar `docs/duzeltme.md` başında.
- **Dikkat ve sıradaki adım** — Sabit testlerde kayıtlı anahtar kullanıldı. GER101’de yalnız geçici tarayıcı belleğinde kelime ve fiil havuzu daraltıldı. Puanlama hatası görülmedi. Ders kaynağı bekleyen maddeler “Deniz'e sorulacak” bölümünde kaldı. Görev işaretleme ve Git işlemleri bekçide.

- **29.12 kalan sekiz ders tamamlandı.** BNK297, MBP193, MBP221, MBP251, GER101, MMAT113, MPAZ114 ve MTOI225 düzeltmeleri, üretilen dosyalar, ders ve ana sayfa sürümleri güncellendi. Ayrıntılar ve ders kaynağı gerektirenler `docs/duzeltme.md` içinde. MBP251 S18 ve S77, S7 gibi doğru şıksız ve puan dışı. MBP193 S8 slayt çıktısı korundu.
- **Kontrol** — Üreticiler çalıştı. MBP193 63 görev ve 29 örnekte 200 çalıştırma .NET ile aynı. GER101 verify 24.000 üretimde hata 0, ayrıca 249 çoğul ve 569 anlam sorusunda dört farklı seçenek doğrulandı. Node ile HEAD’e göre kimlikler, deneme sırası, eski yanlış kayıtları ve önbellek bağlantıları kontrol edildi. Tarayıcıda görsel test yapılmadı.
- **Dikkat** — MBP193 genel yorumlayıcı denetimi iki eski fark bildiriyor (double → decimal ve Math.Round(2.675, 2)). 45 program ve 80 hatalı kod için önceki cs.js ile güncel yorumlayıcı çıktıları birebir aynı. S10 için yalnız puanlamada giriş istemi ayrıldı. GER101 verify sözlükte probieren bulunmadığını da bildiriyor.
- **Sırada** — Görev işaretleme, commit ve push bekçide. Deniz’e ayrılan kaynak soruları dışında bu görevde bekleyen işlem yok.

- **29.12 soru düzeltmeleri tamamlandı** — MBP203, MBP205, MBP207, MISG101 kaynakları, üretilen dosyalar, sürümler ve ana sayfadaki ilgili soru bağlantıları güncellendi. Soru bazında eski/yeni ve gerekçeler `docs/duzeltme.md` içinde. Eski ilerleme anahtarları korundu, Yanlışlarım güncel metni getiriyor.
- **Kontrol** — MBP205 ve MBP207 üretimi hata 0, MISG101 320 benzersiz kimlik. Node ile önceki sürüme göre sıra, kimlik, yanlış kayıtları ve yazılı puanları karşılaştırıldı. Java alternatifleri ve Python çıktıları çalıştırıldı. MBP203 üreticisinin soru kısmı çalıştırıldı, özet kaynağı ve çıktısı eşlendi. Tam MariaDB kurulumu repo dışındaki veritabanlarını sıfırladığı için yapılmadı. Değişen SQL örnekleri bellek içi SQLite ile kontrol edildi, tetikleyici sözdizimi uyarlandı.
- **Sırada** — commit ve push bekçide. Tahta S12–13 anahtarları korunuyor. Ders kaynağı bekleyenler `docs/duzeltme.md` içindeki “Deniz'e sorulacak” bölümünde. Bu dalda MBP205 denemeleri eski rapordaki deneme1–3 yerine karma ve final düzeninde, kk12 de artık Kitap sorusu.

- **Bitti, yayında değil (`bildirim` dalı):** "Bu yanlış", "Dersim yok" ve panel sekmeleri. İkinci görev de yapıldı: 12 ders + ana sayfa telefon/masaüstü, iki tema, çevrimdışı ve "Beni kaydetme" açıkken denendi; `main` ile yan yana davranış ve kullanım kaydı aynı. Bir hata düzeltildi (`bildirim.js`: gönderim sürerken gelen ikinci bildirim bir dakika bekliyordu).
- **Bitti, yayında değil: Gizlilik.** Kullanım kaydı varsayılan kapalı, "Kaydı aç" ister; eski sonuçlar ayrı ve işaretsiz kutu. Ağ istekleri sayılarak denendi. Görüntü `docs/bildirim/6-onay.png`. Bu iş ayrı commit olarak kalmalı (istenirse geri alınacak).
- **Bitti, yayında değil: Yeni ad DersDolabı.** Ana sayfa (sekme başlığı, üst bar, küçük başlıklar), panel başlığı, CSV dosya adı, README; üst bardaki işaret ve ana sayfanın simgesi küçük bir dolap oldu. Ders sayfalarında marka adı zaten yoktu; paylaşım (`og:`) etiketi sitede hiç yok. Adres, depo, yollar, localStorage anahtarları, olay ve sunucu adı aynı; kod yorumlarında eski ad duruyor. `main` ile karşılaştırıldı: 12 derste ve ana sayfada eski ilerleme ve bağlantılar aynı; iki boy, iki temada 68'er görünümde eski ad, taşma ve JS hatası yok. Görüntü `docs/bildirim/5-ad.png` (6 numaralı görüntü de yeni adla yeniden çekildi), betik `deneme/ad-sina.mjs` (kendi sunucusu 8125; `mbp251` ve geri sayım için betiğin karşılaştırması yanlış uyarı verebilir, `mbp251` ayrıca denendi).
- **Bitti: `origin/main` birleştirmesi denetlendi** (MBP205 desenler/Spring, `dedem/adlar.js`). "Bu yanlış", DersDolabı adı, kapalı kayıt ve `?v=` yeni içerikte tamam; kod değişmedi, yalnız belgeler. Geçen denetimler: `mbp205/tools/build.py` (hata 0; bu bilgisayarda `py -3 -X utf8` ile), GER101 verify, sunucu, uçtan uca, gizlilik, matris (12 ders + ana sayfa), MBP205'in bütün adresleri (`birlesme.mjs`). Bilinen yanlış uyarılar: `matris.mjs` `mbp251` koyu temada "tema null", GER101 `#oyun/aux`'ta ara sıra "üstü kapalı" (ayrıca bakıldı, düğme açıkta); `ad-sina.mjs` `mbp251` ve geri sayım. `ad-sina.mjs` yerel `main` ile karşılaştırır, yerel `main` eskiyse `origin/main` yaz. Denemeler için yerel `bildirim` tablosu boşaltıldı (yalnız deneme verisi).
- **Dikkat (yayın):** bundan sonra panele yalnız kaydı açanlar düşer, sayılar azalır.
- **Yayın:** adımlar ve geri alma `docs/bildirim.md`'de, görüntüler `docs/bildirim/`'de. **Önce sunucu, sonra site.** Canlıya hiçbir şey gönderilmedi.
- **Bekleyen onay:** bildirim özelliğinin yayına alınması (Deniz).
- **Dikkat:** bilgisayarda 29.12 13:54'te açılmış bir `workerd` (8787 portu) hâlâ çalışıyor; bu oturum başlatmadığı için kapatılmadı. Gerçek telefon, Safari/Firefox ve canlı sunucu denenmedi.
- **Bitti:** Bütün sitenin görünümü yenilendi ("afiş": canlı zemin, koyu mürekkep, noktalı motif). En üste HouseNerd şeridi, en alta "Deniz ve Emirhan tarafından yapıldı." yazısı eklendi (bütün sayfalar). Deniz'in isteğiyle afiş renkleri bir ton koyulaştırıldı ve şerit sabitlendi. Ondan önce İSG 320 soruyla tamamlandı.
- **Bitti (28 Aralık):** Kullanım kaydı ve `/dedem` paneli eklendi, sunucusu yayında (aşağıda "Kullanım kaydı").
- **Bütün final derslerinin sitesi var** (30 Aralık: MBP208 eklendi). ING101 kartı `hidden`; "Hazırlanıyor" başlığı ve ızgarası da kart kalmadığı için `hidden`.
- **Dikkat:** İSG'nin 10 Aralık kayıtlarında Panopto'da slayt yok (yalnız kamera görüntüsü); o dersten soru yazılmadı.

## Kullanım kaydı (28 Aralık 2026)
- **`takip.js`** her sayfada `gezin.js`'ten sonra yüklenir: sayfa, etkin süre, test, cevap, puan, NerdHouse tıklaması. Test olaylarını `canli.js` yollar (`encorist` olayı). Yeni ders sitesine bu satırı da ekle; ders adını `dedem/panel.js`'teki `DERS` listesine yaz.
- **Kim:** tarayıcıya rastgele numara + kişinin isterse yazdığı ad. **Varsayılan kapalı:** `encorist-takip-kapali` `'0'` ise açık, `'1'` ise kişi kapatmış, yoksa seçmemiş (kapalı). Yalnız `'0'` iken numara verilir, olay toplanır. Sayfa altındaki "Kullanım kaydı ve adın" düğmesinden açılır, kapatılır, ad değişir. Kart test çözerken ve `mbp251`'de kendiliğinden çıkmaz. IP kaydedilmez.
- **Panel:** `/dedem` (`dedem/`). Giriş bilgisi repoda yoktur, Deniz'dedir; Cloudflare'de gizli anahtar olarak durur. Değiştirmek: `takip/sunucu` içinde `npx wrangler secret put PANEL_SIFRE`.
- **28 Aralık öncesi:** takipten önce tarayıcılarda biriken puan, yanlış ve cevaplar tarayıcı başına bir kez alınır (`takip.js` → `eskiTopla`; fotoğrafı tarayıcıda durur, yalnız karttaki kutu işaretlenince gider, işaret `encorist-eski-onay`), ayrı `eski` tablosunda durur, panelde ayrı sekmededir. Test adları `dedem/adlar.js`'te. Karttaki bilgi yazısı değişirse `takip.js`'teki `BILGI` artırılır, kart seçim yapmamış olanlara bir kez daha çıkar.
- **Sunucu:** `takip/sunucu/` (Cloudflare Worker + D1, ad `encorist-takip`, Deniz'in hesabı). Değişince `npx wrangler deploy`. Yerelde `.dev.vars` ister (git'e girmez) ve `npx wrangler dev --port 8787`; site localhost'ta kendiliğinden ona bağlanır.

## Bildirimler (29 Aralık 2026)
- **`bildirim.js`** her sayfada `takip.js`'ten hemen sonra yüklenir (ayarları `window.BildirimAyar`'dan alır). Soru kutularını `secici` listesinden tanır; yeni bir soru türünün kutusu farklı sınıftaysa oraya ekle. Görünüm `tema.css`'in başında.
- **Aynı soru:** basılı soru ve şıkların özetinden (`anahtar`) tanınır. Soru metni düzeltilirse yeni soru sayılır. Paneldeki bağlantı soruyu sayfada bulamazsa (rastgele test, "Şansına soru") panel sahibine soruyu pencerede gösterir.
- **Kuyruk:** `encorist-bekleyen-…`, gidenler `encorist-bildirildi-…`. Kullanım kaydının kuyruğundan ayrıdır; kayıt kapalıysa (varsayılan) ad ve numara gitmez, bekleyenlerden de silinir.
- **"Dersim yok"** yalnız `#final` kartlarına bakar; gizli vize kartları (MBP203, MBP221) sayılmaz, o dersler istenebilir. Tam ad ya da kod yazılırsa Gönder kapanır.
- **Sunucu:** `POST /bildirim`, `GET /bildirim`, `POST /bakildi`; tablo `bildirim` (göç `0003`, yalnız ekleme). IP başına dakikada 20. Panelde kişi silinince ("Kayıtlarını sil") o kişinin bildirimleri de silinir.
- **Yerel deneme:** `takip/sunucu/.wrangler/deneme/` (git'e girmez): `node srv.mjs` (site, 8123), `npx wrangler dev --port 8787`, sonra `uctan.mjs` (uçtan uca), `sunucu.mjs`, `ozel.mjs`, `matris.mjs <dersler|ana>` (iki boy, iki tema, çevrimdışı), `goruntu.mjs` (docs görüntüleri); gizlilik için `onay.mjs`, `onay-sayfa.mjs` (`GENIS=1` masaüstü), `onay-251.mjs`, `onay-goruntu.mjs` (yalnız `srv.mjs` ister; 8787 isteklerini `KP` portundaki yalancı sunucuya çevirip sayar, birlikte koşarken farklı `KP` ver); `main` ile karşılaştırma için ayrıca `node eski-srv.mjs` (8124), sonra `kiyas.mjs` / `kiyas3.mjs <dersler>`. `ozel.mjs` "sinirsiz" adımı şıksız soru gelirse hata verir (site hatası değil). `.dev.vars` yalnız uydurma deneme değerleri taşır. Uçtan uca denemeden önce yerel `bildirim` tablosunu boşalt ve iki koşu arasında bir dakika bekle (hız sınırı). Betikler Chrome'u kapatır; yarıda kesilirse `deneme\prof-` ile açılanları elle kapat.

## Bilinmesi gerekenler
- **Vizeyi geri getirmek:** kök `index.html` içinde `VIZE_GIZLI = true` → `false`. Hiçbir şey silinmedi.
- **Repoda Emirhan da çalışıyor:** işe başlamadan `git pull`; kök `index.html` ortak dosya.
- **MBP208 finali:** hoca 70 Bash sorusundan 20 tanesini soracak (Deniz, 1 Ocak); puan dağılımı bilinmiyor, sitede de öyle yazıyor. Öğrenilirse `mbp208/tools/build.py` içindeki `formatNote`.
- **İngilizce (ING101):** kartında `hidden` var; geri sayımda duruyor.
- **Yeni ders hazır olunca:** kartı "Hazırlanıyor" grubundan `.grid.ready` içine taşı, `soon` ve `aria-disabled`'ı kaldır, `href` ver (grup boşsa önce başlıktaki ve ızgaradaki `hidden` kalkar). Geri sayımdaki "Çalış" düğmesi ve takvim bağlantısı kendiliğinden gelir.
- **İSG soruları:** `misg101/tools/sorular1.txt`, `sorular2.txt`, `sorular3.txt` → `py -3 misg101/tools/build.py` (20 soru, 4 farklı şık, tekrar, yasak kelime kontrolü yapar) → `misg101/index.html`'de `questions.js?v=` artır.
- **İşaret görselleri:** `misg101/assets/isaret/`; `tools/isaret.py` ekran görüntülerinden kırpar.

## Tasarım (26 Aralık 2026)
- **Tek kaynak:** renkler, yazı tipleri ve ders motifleri `tema.css`'te; ders sitelerinin bileşenleri (sekme, soru, tablo, kod, sonuç…) `ders.css`'te. Ders klasörlerindeki eski `style.css`, `theme.css`, `neon.css` kaldırıldı.
- **Ders rengi:** `<html data-ders="mbp207">` gibi bir kod yeter; `tema.css`'teki `[data-ders="…"]` satırı rengi (`--h`), ikinci rengi (`--h2`) ve motifi (`--art`) verir. Açık ve koyu tonların hepsi bu renkten türetilir, elle renk yazma.
- **Afiş:** ana sayfanın panosu, hazır ders kartları, ders kapakları, sonuç ekranı ve üstüne gelinen test kartı iki temada da aynı canlı renktedir. `tema.css`'teki "Afiş" bölümü renkleri açık tema değerleriyle yeniden hesaplar; seçici listesi iki yerdedir, ikisini birlikte güncelle. `--l-af` / `--c-af` dersin afiş parlaklığı ve canlılığı, `--kay` büyük dairenin renk kayması.
- **HouseNerd şeridi ve imza:** Şeritte ad **NerdHouse** yazar (Emirhan'ın isteği); oyunun adresi, depo ve `housenerd.svg` HouseNerd olarak durur. her `index.html`'de `<a class="hn">` (gövdenin ilk öğesi) ve `<footer class="imza">` (`</main>` sonrası); görünümü `tema.css`'te, ikisi aynı kuralı paylaşır ve rengini sayfanın temasından alır (elle renk yazma). İmzadaki adlar GitHub sayfalarına gider. Adların ve "HouseNerd"ün yazı tipi yalnız kullanılan harflerle iner: `index.html`'lerdeki `Dela+Gothic+One&text=…` bağlantısı; yeni ad yazarsan harflerini ekle. `housenerd.svg`, HouseNerd'ün `web/assets/img/bina/maskot.svg` dosyasının hareketsiz kopyasıdır. Şerit sayfa kayınca da üstte sabit kalır; boyu `--hn`. Ekranın üstüne yapışan yeni bir öğe `top: var(--ust)` (şerit + üst bar) kullanmalı, yoksa şeridin altında kalır. Yeni ders sitesine ikisini de ekle.
- **Yeni ders:** `tema.css`'e bir `[data-ders]` satırı ekle; sitenin `index.html`'inde `data-ders`, yazı tipi bağlantısı, `../tema.css` ve `../ders.css` olsun; ana sayfadaki karta ve `EXAMS` satırına aynı kodu yaz.
- **Geri / Ana sayfa düğmeleri:** her sayfada `<nav class="gezin">`; görünümü `tema.css`'te, davranışı kökteki `gezin.js`'te. Yeni ders sitesinin üst menüsüne aynı `nav`'ı ve `../gezin.js`'i ekle. Geri, sitede önceki sayfa yoksa bir üst sayfaya çıkar (test → test listesi → ana sayfa).
- **Önbellek:** kökteki bir `.css` ya da `.js` (`tema`, `ders`, `canli`, `pano`, `gecis`, `phase`, `kit`, `gezin`) değişince bütün `index.html`'lerde o dosyanın `?v=` değerini artır.
- **İstisnalar:** `mbp251/` ve kök `index.html` bileşen stillerini kendi içinde tutar, renkleri yine `tema.css`'ten alır. `mbp205/ozet.js` ve `yazili.js` kendi stilini sayfaya ekler.

## Etkileşimler (26 Aralık 2026)
- **`pano.js`** nokta panoyu çizer: dersin `--art` motifi noktalardan oluşur, fareye ve dokunmaya tepki verir, ders değişince yeni motife dönüşür. Hareket yokken döngü tamamen durur; sayfaya sürekli dönen animasyon ekleme (eskiden FPS şikâyeti vardı). `Pano.patlat` doğru cevap patlaması, `temaGecis` düğmeden yayılan tema geçişi.
- **`canli.js` + `canli.css`** dokuz ders sitesinin ortak etkileşimleri: soru haritası, Liste / Tek tek, klavye (A–E, ← →), art arda doğru serisi, sonuçta dolan motif, "Kendini sına", kod kopyalama. Sitelerin `app.js`'ine dokunmaz, sayfadaki ortak sınıfları izler: `.kapak`, `#t-format`, `a.test-card`, `.q`, `.opt`, `#prog`, `#result .score`, `.topic`. Bu adları değiştirirsen `canli.js`'i de güncelle.
- **`gecis.js`** sayfalar arası geçiş (kart kapağa dönüşür), **`phase.js`** aynı site içindeki geçiş (test kartı test başlığına dönüşür).
- **Yeni ders sitesi:** `<head>`'e `../tema.css`, `../gecis.js`, `../ders.css`, `../canli.css`; `</body>` öncesine `../pano.js`, `../canli.js` ve `<i id="son" hidden></i>`. Hazır bir siteden kopyalamak en kolayı.
- **Ana sayfadaki "Şansına soru":** soruları derslerin kendi dosyalarından okur; kök `index.html`'deki `KAYNAK` listesine yeni dersin soru dosyasını ekle. Aramadaki deneme listesi de aynı betiğin sonunda.
- **Tarayıcı kayıtları:** `encorist-tema` (ana sayfa teması), `encorist-odak` (Tek tek modu), `encorist-seri` (en iyi seri). Test sonuçları ve yanlışlar eskisi gibi her sitenin kendi kaydında.

## MPAZ114 finali (29 Aralık 2026)
- **Sınav biçimi (hocanın PDF'i):** 40 soru; 22'si hocanın 33 çalışma sorusundan (11 kuram × 3), 18'i ders notunun 5–10. bölümlerinden. Şıkların sırası değişebilir. Soru başına 2,5 puan bizim varsayımımız.
- **`mpaz114/tools/hoca.py`:** 33 soru, şık ve doğru harf PDF ile aynı; açıklamalar bizim. `qs.py` ders notu soruları (250), `content.py` anlatım, `python3 build.py` üretir ve dağılımı denetler. Sonra `mpaz114/index.html`'de `?v=` artır.
- **Denemeler `final1`–`final6`:** her kuramdan 2, 5–10. bölümlerin her birinden 3 soru. Çalışma soruları denemelerde tekrar eder (her biri 4 denemede, şık sırası farklı), ders notu soruları etmez. Eski `deneme1`–`deneme6` kaldırıldı, adları panel için `dedem/adlar.js`'te "(eski)".
- 1–4. bölümler finalde yok: notları ve konu testleri duruyor, denemelere ve "Karışık 20 soru"ya girmiyor.

## MBP191 (29 Aralık 2026)
- **Sınav uygulamalı:** hoca ölçülü bir şablon verir, öğrenci navbar, menü ve footer'ı olan, telefona uyan basit bir site yazar. **12 Ocak 2027 Salı, 18:15–19:45.** Şablon kâğıtta çıktı olarak veriliyor, kod VS Code'da yazılıyor. Çoktan seçmeli test bilerek yok.
- **`mbp191/sablon.js`** 6 hazır denemeyi (`deneme1` hocanın örnek şablonu) ve rastgele şablonları tek üreticiden kurar: HTML, CSS, ölçü çizgileri, puanlama. Puan navbar, menü, footer ve telefon uyumundan gelecek ama hocanın dağılımı bilinmiyor; bizimki 25 navbar ve menü, 15 footer, 25 telefon, 5 iskelet, 10 banner, 15 kartlar, 5 alt bölüm. "Şablonu yazdır" düğmesi şablonu ölçüleriyle tek A4'e basar (`uygulama.js` → `kagida`).
- **`mbp191/denetle.js`** yazılan sayfayı 1200 ve 375 piksellik gizli çerçevede ölçer. Sınıf adına değil ölçüye ve yazıya bakar; float ya da grid ile yazılan sayfa da tam puan alır. Çerçeveler `sandbox` içinde, yazılan betik çalışmaz.
- Konular `tools/content.py`, 24 parça çalışması `tools/gorevler.py`, resimler `tools/resim.py` (hepsi çizim; hocanın dosyaları repoda yok).
- **Sıra:** `python3 mbp191/tools/build.py`, sonra `node mbp191/tools/denetle.mjs` (Playwright; bütün çözümler, bozuk hâlleri ve 90 rastgele şablon; "hata: 0" olmalı). Canlı örnek değiştiyse betik `yukseklik.json`'u yeniler, build bir kez daha çalıştırılır. Sonra `mbp191/index.html`'de `?v=` artır.
- Kayıtlar: `mbp191-best` (deneme puanları, `g-…` biten çalışmalar), `mbp191-kod` (yazılan kodlar, yarım kalan rastgele şablon).

## MBP205 sadeleştirme (26 Aralık 2026)
- Dört sekme var: **ÖNEMLİ** (`#onemli`, açılış sayfası: tahtadaki 8 final başlığı), **Konular** (`#tekrar` ayrıntılı, `#ozet` kısa özet), **Yazılı prova**, **Test**. Konular açılır başlıklardır.
- **Final biçimi (29 Aralık, Emirhan; kesin değil):** 20 puan tasarım deseni (5 desenden 1'i; ne olduğu, ne yaptığı, nerede kullanıldığı), 40 puan tanım, 40 puan kod yazma. Desenlerden ve Spring'den kod çıkmaz, tanım çıkar. Kodda puanın çoğu anahtar kelimeden gelir (vizede kalıtım sorusu 15 puan: `extends` 10, içerik 5).
- **Final içeriği `mbp205/tools/` altında:** `final_konular.py` (Kargo, generic, exception, koleksiyonlar, Spring Boot, tasarım desenleri), `final_sorular.py` (testler), `final_yazili.py` (yazılı sorular, kod yazma soruları, denemeler). `python build.py` hepsini derleyip denetler, "hata 0" olmalı; sonra `mbp205/index.html`'de `?v=` artır.
- **5 desen:** Factory, Observer, Strategy, Singleton, Builder. Hocanın sunumu yok, desenleri öğrenciler sundu; anlatım genel bilgiden. Çalışma testi `#test/desenler` (`final_sorular.py` → `DESENLER` tablosu), yazılı çalışma `#yazili/desenler`. Dersin Panopto kayıtlarına henüz bakılmadı.
- **Yazılı sınavlar (`final1`–`final5`, rastgele):** tahtadaki 8 başlığın her birinden tek soru: 1 desen (20) + 5 tanım (8) + 2 kod (20). Sınavlar arasında ortak soru yok. `final_yazili.py`'de `desen3()`, `q()`, `kod()` soru ekler; dağılımı, başlıkları ve ortak soruyu `build.py` denetler.
- **Genel sınavlar, test (`karma1`–`karma3`, `rastgele`):** 1 desenin 4 sorusu (20) + 10 konunun hepsi: 8'i tanım testi (40), 2'si kod tamamlama (40). Konu listesi `build.py` → `KONULAR`.
- Kod sorusunun puanı düzenli ifadelerle anahtar kelimelere bakar, kodu çalıştırmaz. Konu anlatımındaki Spring kodları derlenerek denenmedi.
- Vize tahtası ve el yazısı notlar `ozet.js` içinde gizli duruyor (`FINAL_MODE = false` ile görünür).

## GER101 finali (26 Aralık 2026)
- `ger101/` artık final sitesi: Lektion 1–7, ağırlık 5–7. Yapı ve soru biçimi `ger101/BRIEF.md` 9. bölümde.
- İçerik değişince `node ger101/tools/verify.js ger101` çalıştır; `ger101/index.html`'deki `?v=` değerlerini artır.
- Deneme biçimi (2 dinleme, 10 test, 10 fiil, 10 boşluklu metin) ve puanlar varsayım; hoca sayı verirse `content.js`'teki `COURSE.sections` ve denemeler güncellenir.

## Ortak ders motoru (26 Aralık 2026)
- **`motor.js` + `motor.css`** BNK297, MMAT113 ve MBP193'ün ortak motorudur: Genel Tekrar, test, rastgele deneme, Yanlışlarım, formül yazımı (`$\frac{a}{b}$`). Yeni ders için en kısa yol: `mmat113/`'ü kopyala, `tools/` içindeki içerik ve soruları değiştir.
- **`tools/ders_build.py`** üç dersin `tools/build.py`'sinin kullandığı ortak yazıcıdır. `content.js`, `questions.js`, `gorevler.js` elle düzenlenmez; `python <ders>/tools/build.py` üretir. Sonra o dersin `index.html`'inde `?v=` artır; `motor.js` ya da `motor.css` değişirse üçünde birden artır.
- Ders kendi sayfasını eklemek isterse `window.EKLENTI` tanımlar (örnek: `mbp193/uygulama.js`).

## BNK297 ve MMAT113 (26 Aralık 2026)
- **BNK297:** 12 PDF'ten 13 konu, 200 soru, 8×25 deneme. 8 numaralı not elimizde yoktu. Soru sayısı ve şık sayısı varsayım.
- **MMAT113:** haftalık plandan 10 konu, 300 soru, 15 hazır test + havuzdan rastgele 20 soru. `tools/denetle.py` her sorunun cevabını hesapla karşılaştırır; build bunu kendisi çalıştırır.

## MBP193 (26 Aralık 2026)
- Sınav uygulamalı: 20 + 40 + 40 puanlık küçük C# programları. Konular `mbp193/tools/content.py`, görevler ve sınavlar `mbp193/tools/gorevler.py` içinde.
- **`mbp193/cs.js`** tarayıcıda çalışan küçük bir C# yorumlayıcısıdır; yalnız derste geçenleri bilir (metot, `List`, iki boyutlu dizi yok). Sayılar Türkçe Windows'taki gibi yazılır ve okunur (7,5).
- **Denetim (.NET SDK ister):** `python mbp193/tools/build.py` bütün örnekleri ve çözümleri gerçek .NET'te ve `cs.js`'te çalıştırıp karşılaştırır. `cs.js` değişirse ayrıca `python mbp193/tools/yorumlayici_denetle.py`; "fark: 0" olmalı.
- **Kontrol et** yalnız çıktıya bakar: `v` bulunması, `s` sırayla bulunması, `y` bulunmaması gereken değerler; `g` klavyeden girilenler, `r` üretilecek rastgele sayılar.
- Kayıtlar: `mbp193-best` (sınav puanları, `g-…` çözülen uygulamalar), `mbp193-kod` (yazılan kodlar).

## MBP208 Sunucu İşletim Sistemi (30 Aralık 2026)
- **Sekmeler:** Özet (`#tekrar`, 17 konu), Olası Sınav Soruları (`#olasi`, hocanın 70 soruluk Bash testi, hocanın sırası), Bash Uygulamaları (`#bash`, 30 görev), Test (`#test`).
- **Kaynaklar `mbp208/tools/`:** `content.py` (özet), `olasi.py` (fotoğraflardaki 70 soru), `sunum.py` (sunum PDF'indeki 80 sorudan tekrarsız 60), `uygulama.py` (Word'deki 30 uygulama). `content.js`, `questions.js`, `uygulamalar.js` elle düzenlenmez; PDF, Word ve fotoğraflar repoda yok.
- **Üretim:** `py mbp208/tools/build.py` cevapları hocanın anahtarıyla da karşılaştırır. Şıklar karıştırılmaz.
- **Denetim (Git Bash ister, ~35 sn):** `py mbp208/tools/denetle.py` soruları, uygulamaları ve özetteki örnekleri gerçek Bash'te çalıştırır; "hata: 0" olmalı. Soru 1, 2, 64, 65 çalıştırılarak sınanamaz, elle bakıldı.
- **`motor.js`'e eklenenler:** `COURSE.sekmeler` (ek sekme), `COURSE.gruplar` (test listesi başlıkları), sorularda `kod` (`____` cevaptan sonra dolar), `EXAMS` girişinde `mode`, `cozumlu` ("Çözümü göster", puana ve yanlışlara girmez), `bolumlu` (konu başlıkları), `baglar`. Kullanmayan dersler aynı çalışır.
- **Kayıtlar:** `mbp208-best`, `mbp208-best-seen`, `mbp208-best-yanlis`.

## MBP281 (29 Aralık 2026)
- Finalde **yalnız PHP** var. Biçim, hocanın "Final Sınavına Hazırlık" çalışmasından: JSON dosyasını okuyan tek sayfalık PHP, 8 soru / 9 kod alanı, 15-15-10-10-15-10-15-10 puan, 60 dakika. Emirhan'ın 30 Aralık'ta aktardığı biçim: **8 soru, tek şablon, toplam yaklaşık 45–50 satır kod**. Puan dağılımı açıklanmadı. Hocanın ham dosyaları repoda yok.
- Kaynaklar `mbp281/tools/`: konular `content.py`, küçük çalışmalar `gorevler.py`, denemeler `denemeler.py`, sınav provaları `sinavlar.py` (`sinav0`–`sinav6`; çözümü 45–50 satır değilse `build.py` durur). `sinav0` verilen `MBP281_Oyun_Baslangic.zip` dosyasıdır: hazır kod aynen durur; etiket sınırları, süre kuralı ve mesajlar dosyada yazmadığı için bizim seçimimiz. `content.js` ve `gorevler.js` elle düzenlenmez.
- **`php.js`** tarayıcıda çalışan küçük PHP yorumlayıcısı (heredoc ve sınıf yazımı yok), **`sina.js`** puanlama (yazıma değil davranışa bakar), **`uygulama.js`** arayüz ve önizleme.
- **Denetim (XAMPP PHP ve Node ister):** `py mbp281/tools/build.py` örnekleri ve çözümleri gerçek PHP ile `php.js`'te karşılaştırır, ardından `denetle.js`'i çalıştırır. `php.js` değişirse ayrıca `py mbp281/tools/yorumlayici_denetle.py`; "fark: 0" olmalı. Sonra `mbp281/index.html`'de `?v=` artır.
- Kayıtlar: `mbp281-best` (deneme puanları, `g-…` çözülen çalışmalar), `mbp281-kod` (yazılan kodlar).
