# Hata bildirimi ve "Dersim yok"

`bildirim` dalında, **henüz yayında değil**. Yayın Deniz'in onayıyla: **önce sunucu, sonra site.**

## Ne eklendi
- **"Bu yanlış":** her dersin soru kutusunun altında küçük düğme (test, deneme, genel tekrar, yazılı, uygulama görevi, `mbp251`, ana sayfadaki "Şansına soru"). Üç seçenek + en çok 300 karakter not. Ders, test, soru numarası, sorunun ilk 160 karakteri ve seçilen şık kendiliğinden gider. Aynı tarayıcıdan aynı soruya aynı bildirim ikinci kez gitmez.
- **"Dersim yok":** ana sayfada ders listesinin sonunda ve arama sonuç bulamayınca. Ders sitede varsa göndermeden önce gösterilir.
- **Kullanım kaydı kapalıyken** bildirim yine gider, ad ve kişi numarası gitmez.
- **Çevrimdışıyken** (ya da sunucuya ulaşılamazsa) tarayıcıda bekler, sonra gider.
- **Panel (`/dedem`):** "Bildirimler" ve "İstenen dersler". Bakılmamışlar üstte, aynı soruya gelenler tek satırda, bağlantı soruyu açar, "Bakıldı" işareti.
- **Sunucu:** `POST /bildirim`, `GET /bildirim`, `POST /bakildi`, yeni `bildirim` tablosu (göç `0003`, yalnız ekleme), IP başına dakikada 20 istek. `/olay`, `/eski` ve eski veriler aynı.
- **Dosyalar:** `bildirim.js` (yeni), `tema.css`'in başı, `takip.js` (3 küçük satır), `kit.js` (aramada "Dersim yok"), `canli.js` (bağlantıdan soruya gitme), bütün `index.html`'lerde betik satırı ve `?v=`, `dedem/`, `takip/sunucu/`.

| Soru altında (telefon) | Form (telefon, koyu) |
|---|---|
| ![](bildirim/1-soru-telefon.png) | ![](bildirim/2-form-telefon-koyu.png) |

| Dersim yok (telefon) | Panel |
|---|---|
| ![](bildirim/3-dersim-yok-telefon.png) | ![](bildirim/4-panel-bildirimler.png) |

Görüntülerdeki kayıtlar uydurmadır (yerel deneme).

## Gizlilik: kayıt varsayılan kapalı (ayrı commit)
- Kişi "Kaydı aç" demeden hiçbir olay, süre, kişi numarası ya da eski sonuç gitmez; sıraya da girmez. Önceki sürümde sırada kalmış olaylar silinir.
- **Bugüne kadar açık seçim yapmamış herkes** (adını yazmış olanlar dahil) kapalı başlar ve bir kez sorulur. Kart kapatılırsa ya da görmezden gelinirse kayıt kapalı kalır, yeniden sorulmaz. "Beni kaydetme" demiş olana hiç sorulmaz.
- **Eski sonuçlar** ayrı ve işaretsiz bir kutudur; yalnız henüz gönderilmemiş eski sonucu olana görünür.
- Sayfa altındaki "Kullanım kaydı ve adın" düğmesi her an açar ve kapatır; açık olan öbür sekmeler de hemen uyar.
- `/dedem`'deki "Bu cihazı say" düğmesi de kaydı açar (o tarayıcı için açık seçimdir).
- **Dosyalar:** `takip.js`, `bildirim.js` (formdaki tek cümle), `dedem/panel.js` (o düğme), `?v=` satırları. Sunucu ve veritabanı değişmedi.

![](bildirim/6-onay.png)

## Yeni ad: DersDolabı
Görünen ad ve üst bardaki işaret değişti. Adres, depo adı ve tarayıcı kayıtları aynı; eski bağlantılar ve ilerleme korunur.

![](bildirim/5-ad.png)

## Yayına alma (sırayla)
Sunucu önce gitmeli: site önce çıkarsa bildirimler gönderilemeyip tarayıcılarda bekler, panel sekmeleri de çalışmaz.

**1. Sunucu** (`takip/sunucu` klasöründe, `bildirim` dalındayken; Deniz'in Cloudflare hesabı)
```
npx wrangler d1 migrations list encorist-takip --remote
```
Listede **yalnız** `0003_bildirim.sql` bekliyor görünmeli. `0001` ya da `0002` de görünüyorsa dur, uygulama (o ikisi var olan tabloyu yeniden kurmaya çalışır).
```
npx wrangler d1 migrations apply encorist-takip --remote
npx wrangler deploy
```
Kontrol: sitenin şimdiki hâli çalışıyor, `/dedem` açılıyor, yeni kayıtlar geliyor.

**2. Site** (ana klasörde; Emirhan da çalıştığı için önce güncelle)
```
git checkout main
git pull
git merge --no-ff bildirim
git push
```
Çakışma çoğunlukla `index.html`'lerdeki `?v=` satırlarında olur: büyük olan sürüm kalsın, `bildirim.js` satırı silinmesin.

**3. Canlı kontrol** (GitHub Pages yayını bitince)
- Bir derste "Bu yanlış" gönder: "Bildirimin ulaştı" yazmalı.
- Ana sayfada "Dersim yok" gönder.
- `/dedem`'de ikisi de görünmeli, bağlantı soruyu açmalı. Deneme kayıtlarını "Bakıldı" yap.
- Gizli pencerede ana sayfayı aç: 3-4 saniye sonra "Kullanım kaydını açar mısın?" kartı çıkmalı. Tarayıcının ağ sekmesinde (F12) `encorist-takip` adresine istek **olmamalı**; "Kaydı aç" deyince `/olay` isteği görünmeli.

**Yayından sonra beklenen:** paneldeki yeni kayıtlar belirgin biçimde azalır, çünkü yalnız "Kaydı aç" diyenler görünür. Bu bir arıza değildir. Sunucudaki eski kayıtlar olduğu gibi durur. Kendi cihazının sayılmasını istiyorsan kartta ya da panelde kaydı aç.

## Geri alma
**Site** (çoğu sorunda yeterli; sunucu yerinde kalabilir):
```
git checkout main
git pull
git revert -m 1 <birleştirme commit'i>
git push
```

**Yalnız gizlilik değişikliği** (bildirimler kalsın): "Gizlilik" görevinin commit'ini `git revert <commit>` ile geri al, sonra bütün `index.html`'lerde `takip.js` ve `bildirim.js`'in `?v=` değerini yeni bir değere çıkar. Dikkat: eski sürümde seçim yapmamış herkes yeniden kaydedilir.

**Sunucu:**
```
cd takip/sunucu
npx wrangler rollback
```
Önceki Worker sürümüne döner. `bildirim` tablosunu **silme**: eski sürüm ona dokunmaz, gelen bildirimler durur. Yalnız sunucu geri alınırsa yeni bildirimler tarayıcılarda bekler, sunucu dönünce gider.

## Denenen (29 Aralık 2026, yerel sunucu + başsız Chrome)
- 12 ders ve ana sayfa; 360 px telefon ve 1280 px masaüstü; koyu ve açık tema; "Beni kaydetme" açık; çevrimdışı gönderip bağlanınca gitmesi. Düğme ekranda ve tıklanabilir, form taşmıyor, yatay kayma yok, JavaScript hatası yok, kimlik gitmiyor.
- `main` ile yan yana aynı hareketler: soru yazıları, puanlar, tarayıcı kayıtları ve kullanım kaydı olayları aynı. Görülen tek oynama ilk açılıştaki sayfa adı ve olay sırasıdır; `main` kendisiyle karşılaştırıldığında da sayfa olayı sayısı oynuyor (zamanlama).
- **Bulunan ve düzeltilen hata:** bir bildirim yoldayken ikincisi gönderilirse, çevrimiçi kişiye "Bağlantı kurulunca göndereceğiz" deniyor ve bildirim bir dakika bekliyordu.
- **Gizlilik:** siteden sunucuya giden her istek sayılarak denendi. Seçim yapmamış kişide 12 ders ve ana sayfa, test çözme ve sayfadan çıkma dahil istek yok. Kapatınca açık iki sekmeden de istek yok. "Bu yanlış" ve "Dersim yok" adsız gidiyor. Eski sonuç yalnız kutu işaretlenince, bir kez gidiyor.
- **`main` birleştirildikten sonra** (MBP205: 5 tasarım deseni, Spring, yeni sınavlar) yeniden: MBP205'in bütün adresleri 360 ve 1280 px'te açıldı, her soruda düğme var ve 1438 bildirimin hepsi sunucu denetiminden geçti, adsız. 12 ders + ana sayfa iki boy ve iki temada, gerçek yerel sunucuyla uçtan uca ve gizlilik denemeleri yeniden koşuldu. Yeni sayfalar için kod ya da `?v=` değişikliği gerekmedi.
- Denenmeyen: gerçek telefon, Safari/Firefox, canlı sunucu.
