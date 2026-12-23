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
