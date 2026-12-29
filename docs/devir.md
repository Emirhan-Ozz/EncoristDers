# Devir notu

## Şu anki durum (26 Aralık 2026)
- **Bitti:** Bütün sitenin görünümü yenilendi ("afiş": canlı zemin, koyu mürekkep, noktalı motif). En üste HouseNerd şeridi, en alta "Deniz ve Emirhan tarafından yapıldı." yazısı eklendi (bütün sayfalar). Deniz'in isteğiyle afiş renkleri bir ton koyulaştırıldı ve şerit sabitlendi. Ondan önce İSG 320 soruyla tamamlandı.
- **Bitti (28 Aralık):** Kullanım kaydı ve `/dedem` paneli eklendi, sunucusu yayında (aşağıda "Kullanım kaydı").
- **Sıradaki:** sitesi olmayan iki ders: MBP281 İnternet Programcılığı II (7 Ocak) ve MBP208 Sunucu İşletim Sistemi (13 Ocak). İkisi için de materyal ve sınav biçimi gerekiyor; hocalardan bekleniyor.
- **Bekleyen onay:** yok.
- **Dikkat:** İSG'nin 10 Aralık kayıtlarında Panopto'da slayt yok (yalnız kamera görüntüsü); o dersten soru yazılmadı.

## Kullanım kaydı (28 Aralık 2026)
- **`takip.js`** her sayfada `gezin.js`'ten sonra yüklenir: sayfa, etkin süre, test, cevap, puan, NerdHouse tıklaması. Test olaylarını `canli.js` yollar (`encorist` olayı). Yeni ders sitesine bu satırı da ekle; ders adını `dedem/panel.js`'teki `DERS` listesine yaz.
- **Kim:** tarayıcıya rastgele numara + kişinin isterse yazdığı ad. Sayfa altındaki "Kullanım kaydı ve adın" düğmesinden ad değişir, kayıt kapatılır. IP kaydedilmez.
- **Panel:** `/dedem` (`dedem/`). Giriş bilgisi repoda yoktur, Deniz'dedir; Cloudflare'de gizli anahtar olarak durur. Değiştirmek: `takip/sunucu` içinde `npx wrangler secret put PANEL_SIFRE`.
- **28 Aralık öncesi:** takipten önce tarayıcılarda biriken puan, yanlış ve cevaplar tarayıcı başına bir kez alınır (`takip.js` → `eskiTopla`, bilgi kartı görüldükten sonra gider), ayrı `eski` tablosunda durur, panelde ayrı sekmededir. Test adları `dedem/adlar.js`'te. Karttaki bilgi yazısı değişirse `takip.js`'teki `BILGI` artırılır, kart herkese bir kez daha çıkar.
- **Sunucu:** `takip/sunucu/` (Cloudflare Worker + D1, ad `encorist-takip`, Deniz'in hesabı). Değişince `npx wrangler deploy`. Yerelde `.dev.vars` ister (git'e girmez) ve `npx wrangler dev --port 8787`; site localhost'ta kendiliğinden ona bağlanır.

## Bilinmesi gerekenler
- **Vizeyi geri getirmek:** kök `index.html` içinde `VIZE_GIZLI = true` → `false`. Hiçbir şey silinmedi.
- **Repoda Emirhan da çalışıyor:** işe başlamadan `git pull`; kök `index.html` ortak dosya.
- **İngilizce (ING101):** kartında `hidden` var; geri sayımda duruyor.
- **Yeni ders hazır olunca:** kartı "Hazırlanıyor" grubundan `.grid.ready` içine taşı, `soon` ve `aria-disabled`'ı kaldır, `href` ver. Geri sayımdaki "Çalış" düğmesi ve takvim bağlantısı kendiliğinden gelir.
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
