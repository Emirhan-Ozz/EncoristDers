# Devir notu

## Şu anki durum (24 Aralık 2026)
- **Bitti:** vize gizlendi, final sayfası sadeleşti, `misg101/` (İSG) açıldı: 10 konu testi + 2 deneme (240 soru) + rastgele final + Yanlışlarım.
- **Sıradaki:** 24 Aralık'taki son İSG dersinin (genel tekrar) ekran görüntüleri gelecek; yeni/vurgulanan konulara göre soru eklenecek.
- **Bekleyen onay:** yok.

## Bilinmesi gerekenler
- **Vizeyi geri getirmek:** kök `index.html` içinde `VIZE_GIZLI = true` → `false`. Hiçbir şey silinmedi.
- **Repoda Emirhan da çalışıyor:** işe başlamadan `git pull`; kök `index.html` ortak dosya.
- **İngilizce (ING101):** kartında `hidden` var; geri sayımda duruyor.
- **Yeni ders hazır olunca:** kartı "Hazırlanıyor" grubundan `.grid.ready` içine taşı, `soon` ve `aria-disabled`'ı kaldır, `href` ver. Geri sayımdaki "Çalış" düğmesi ve takvim bağlantısı kendiliğinden gelir.
- **İSG soruları:** `misg101/tools/sorular1.txt`, `sorular2.txt` → `py -3 misg101/tools/build.py` (20 soru, 4 farklı şık, tekrar, yasak kelime kontrolü yapar) → `misg101/index.html`'de `questions.js?v=` artır.
- **İşaret görselleri:** `misg101/assets/isaret/`; `tools/isaret.py` ekran görüntülerinden kırpar.

## Tasarım (26 Aralık 2026)
- **Tek kaynak:** renkler, yazı tipleri ve ders motifleri `tema.css`'te; ders sitelerinin bileşenleri (sekme, soru, tablo, kod, sonuç…) `ders.css`'te. Ders klasörlerindeki eski `style.css`, `theme.css`, `neon.css` kaldırıldı.
- **Ders rengi:** `<html data-ders="mbp207">` gibi bir kod yeter; `tema.css`'teki `[data-ders="…"]` satırı rengi (`--h`), ikinci rengi (`--h2`) ve motifi (`--art`) verir. Açık ve koyu tonların hepsi bu renkten türetilir, elle renk yazma.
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

## GER101 finali (26 Aralık 2026)
- `ger101/` artık final sitesi: Lektion 1–7, ağırlık 5–7. Yapı ve soru biçimi `ger101/BRIEF.md` 9. bölümde.
- İçerik değişince `node ger101/tools/verify.js ger101` çalıştır; `ger101/index.html`'deki `?v=` değerlerini artır.
- Deneme biçimi (2 dinleme, 10 test, 10 fiil, 10 boşluklu metin) ve puanlar varsayım; hoca sayı verirse `content.js`'teki `COURSE.sections` ve denemeler güncellenir.
