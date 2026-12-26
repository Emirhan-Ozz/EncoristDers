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
- **Önbellek:** `tema.css`, `ders.css`, `kit.js` veya `gezin.js` değişince bütün `index.html`'lerde `?v=` artır.
- **İstisnalar:** `mbp251/` ve kök `index.html` bileşen stillerini kendi içinde tutar, renkleri yine `tema.css`'ten alır. `mbp205/ozet.js` ve `yazili.js` kendi stilini sayfaya ekler.
