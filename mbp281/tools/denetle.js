/* node mbp281/tools/denetle.js : çözümler geçer, boş ve hatalı kodlar geçmez, başka türlü yazılmış doğru kodlar geçer. gorevler.js üretilmiş olmalı. */
const path = require('path'), fs = require('fs'), S = require('../sina.js');
const w = {}; new Function('window', fs.readFileSync(path.join(__dirname, '../gorevler.js'), 'utf8'))(w);
let hata = 0, n = 0; const de = m => { hata++; console.log(m); };
const D = Object.fromEntries(w.DENEMELER.map(d => [d.id, d]));
for (const d of w.DENEMELER) {
  const c = S.cozumler(d);
  for (const s of d.sorular) {
    n++; const r = S.soruSina(d, s.no, c); if (!r.ok) de(`${d.id} s${s.no} çözüm geçmedi: ${JSON.stringify(r.l.filter(x => !x.ok))}`);
    if (r.l.some(x => x.uyari.length)) de(`${d.id} s${s.no} çözüm uyarı veriyor ${JSON.stringify(r.l.map(x => x.uyari))}`);
    const tek = {}; s.alan.forEach(a => tek[a.id] = c[a.id]); if (!S.soruSina(d, s.no, tek).ok) de(`${d.id} s${s.no} tek başına geçmedi`);
    for (const k of [';', '$x = 1;', '// yorum']) { const y = { ...c }; s.alan.forEach(a => y[a.id] = k); if (S.soruSina(d, s.no, y).ok) de(`${d.id} s${s.no} "${k}" ile geçti`); }
  }
}
for (const g of w.GOREVLER) { n++; const r = S.gorevSina(g, g.cozum); if (!r.every(x => x.ok) || r.some(x => x.uyari.length)) de(`${g.id} çözüm geçmedi`); for (const k of [';', g.basla || ';']) if (S.gorevSina(g, k).every(x => x.ok)) de(`${g.id} "${k.slice(0, 30)}" ile geçti`); }
// [deneme, soru, geçmeli mi, alanlar]
const T = [
  ['deneme1', 1, 1, { 1: '$json = file_get_contents($dosya);\n$kitaplar = json_decode($json, true) ?? [];' }],
  ['deneme1', 1, 1, { 1: 'if (file_exists($dosya)) {\n$kitaplar = json_decode(file_get_contents($dosya), associative: true);\n}' }],
  ['deneme1', 1, 1, { 1: '$kitaplar = json_decode(file_get_contents("kitaplar.json"), TRUE);' }],
  ['deneme1', 1, 0, { 1: '$kitaplar = json_decode(file_get_contents($dosya));' }],
  ['deneme1', 1, 0, { 1: '$kitaplar = file_get_contents($dosya);' }],
  ['deneme1', 2, 1, { '2a': 'foreach ($kitaplar as $k) {', '2b': 'satirYaz($k["kitap_adi"], $k["yazar"], $k["stok"], $durum);\n}' }],
  ['deneme1', 2, 1, { '2a': 'foreach ($kitaplar as $i => $k):', '2b': 'satirYaz($k["kitap_adi"], $k["yazar"], $k["stok"], $durum);\nendforeach;' }],
  ['deneme1', 2, 0, { '2a': 'foreach ($kitaplar as $k) {', '2b': 'satirYaz($k["yazar"], $k["kitap_adi"], $k["stok"], $durum);\n}' }],
  ['deneme1', 2, 0, { '2a': 'foreach ($kitaplar as $k) {', '2b': 'satirYaz($k["kitap_adi"], $k["yazar"], $k["stok"], $durum);' }],
  ['deneme1', 3, 1, { '2a': 'foreach ($kitaplar as $k) {', 3: 'if ($k["stok"] === 0) $durum = "Tükendi";\nelseif ($k["stok"] >= 1 && $k["stok"] <= 3) $durum = "Az kaldı";\nelse $durum = "Yeterli";' }],
  ['deneme1', 3, 1, { 3: '$s = $kitap["stok"];\nif ($s >= 4) { $durum = "Yeterli"; } elseif ($s > 0) { $durum = "Az kaldı"; } else { $durum = "Tükendi"; }' }],
  ['deneme1', 3, 0, { 3: 'if ($kitap["stok"] <= 3) { $durum = "Az kaldı"; } elseif ($kitap["stok"] == 0) { $durum = "Tükendi"; } else { $durum = "Yeterli"; }' }],
  ['deneme1', 3, 0, { 3: 'if ($kitap["stok"] == 0) { $durum = "Tükendi"; } elseif ($kitap["stok"] < 3) { $durum = "Az kaldı"; } else { $durum = "Yeterli"; }' }],
  ['deneme1', 3, 0, { 3: 'if ($kitap["stok"] = 0) { $durum = "Tükendi"; } elseif ($kitap["stok"] <= 3) { $durum = "Az kaldı"; } else { $durum = "Yeterli"; }' }],
  ['deneme1', 4, 1, { 4: 'if ($_SERVER["REQUEST_METHOD"] == "POST") {\n$gonderildi = true;\n$id = $_POST["kitap_id"];\n$stok = $_POST["yeni_stok"];\n}' }],
  ['deneme1', 4, 1, { 4: 'if (isset($_POST["kitap_id"])) { $gonderildi = true; $id = trim($_POST["kitap_id"]); $stok = $_POST["yeni_stok"] ?? ""; }' }],
  ['deneme1', 4, 0, { 4: '$gonderildi = true; $id = $_POST["kitap_id"] ?? ""; $stok = $_POST["yeni_stok"] ?? "";' }],
  ['deneme1', 4, 0, { 4: 'if ($_SERVER["REQUEST_METHOD"] === "POST") { $gonderildi = true; $id = $_POST["id"] ?? ""; $stok = $_POST["stok"] ?? ""; }' }],
  ['deneme1', 4, 0, { 4: 'if ($_SERVER["REQUEST_METHOD"] === "post") { $gonderildi = true; $id = $_POST["kitap_id"]; $stok = $_POST["yeni_stok"]; }' }],
  ['deneme1', 5, 1, { 5: '$id = trim($id); $stok = trim($stok);\nif (strlen($id) == 0 || strlen($stok) == 0) $hata = "Kitap seçin ve stok girin.";' }],
  ['deneme1', 5, 0, { 5: '$id = trim($id); $stok = trim($stok);\nif (empty($id) || empty($stok)) { $hata = "Kitap seçin ve stok girin."; }' }],
  ['deneme1', 5, 0, { 5: 'trim($id); trim($stok);\nif ($id === "" || $stok === "") { $hata = "Kitap seçin ve stok girin."; }' }],
  ['deneme1', 5, 0, { 5: '$id = trim($id); $stok = trim($stok);\nif ($id === "" && $stok === "") { $hata = "Kitap seçin ve stok girin."; }' }],
  ['deneme1', 6, 1, { 6: 'if ($hata === "" && !preg_match("/^[0-9]{1,2}$/", $stok)) { $hata = "0 ile 99 arasında bir tam sayı girin."; }' }],
  ['deneme1', 6, 1, { 6: 'if (!$hata) { $s = filter_var($stok, FILTER_VALIDATE_INT, ["options" => ["min_range" => 0, "max_range" => 99]]); if ($s === false) { $hata = "0 ile 99 arasında bir tam sayı girin."; } }' }],
  ['deneme1', 6, 0, { 6: 'if (!ctype_digit($stok) || $stok > 99) { $hata = "0 ile 99 arasında bir tam sayı girin."; }' }],
  ['deneme1', 6, 0, { 6: 'if ($hata === "" && ($stok < 0 || $stok > 99)) { $hata = "0 ile 99 arasında bir tam sayı girin."; }' }],
  ['deneme1', 6, 0, { 6: 'if ($hata === "" && (!is_numeric($stok) || $stok < 0 || $stok > 99)) { $hata = "0 ile 99 arasında bir tam sayı girin."; }' }],
  ['deneme1', 7, 1, { 7: 'foreach ($kitaplar as &$k) { if ($k["id"] === (int)$id) { $k["stok"] = intval($stok); break; } }\nunset($k);\nfile_put_contents($dosya, json_encode($kitaplar));' }],
  ['deneme1', 7, 1, { 7: 'for ($i = 0; $i < count($kitaplar); $i++) { if ($kitaplar[$i]["id"] == $id) { $kitaplar[$i]["stok"] = (int)$stok; } }\nfile_put_contents($dosya, json_encode($kitaplar, JSON_PRETTY_PRINT));' }],
  ['deneme1', 7, 1, { 7: '$kitaplar = array_map(function ($k) use ($id, $stok) { if ($k["id"] == $id) $k["stok"] = (int)$stok; return $k; }, $kitaplar);\nfile_put_contents($dosya, json_encode($kitaplar));' }],
  ['deneme1', 7, 0, { 7: 'foreach ($kitaplar as $k) { if ($k["id"] == $id) { $k["stok"] = (int)$stok; } }\nfile_put_contents($dosya, json_encode($kitaplar));' }],
  ['deneme1', 7, 0, { 7: 'foreach ($kitaplar as $i => $k) { if ($k["id"] === $id) { $kitaplar[$i]["stok"] = (int)$stok; } }\nfile_put_contents($dosya, json_encode($kitaplar));' }],
  ['deneme1', 7, 0, { 7: 'foreach ($kitaplar as $i => $k) { if ($k["id"] == $id) { $kitaplar[$i]["stok"] = $stok; } }\nfile_put_contents($dosya, json_encode($kitaplar));' }],
  ['deneme1', 7, 0, { 7: '$kitaplar[$id]["stok"] = (int)$stok;\nfile_put_contents($dosya, json_encode($kitaplar));' }],
  ['deneme1', 7, 0, { 7: 'foreach ($kitaplar as $i => $k) { if ($k["id"] == $id) { $kitaplar[$i]["stok"] = (int)$stok; } }' }],
  ['deneme1', 8, 1, { 8: 'return array_sum(array_map(fn($k) => max(0, 5 - $k["stok"]), $liste));' }],
  ['deneme1', 8, 0, { 8: '$t = 0; foreach ($liste as $k) { $t += 5 - $k["stok"]; } return $t;' }],
  ['deneme1', 8, 0, { 8: '$t = 0; foreach ($liste as $k) { if ($k["stok"] < 5) { $t += 5 - $k["stok"]; } return $t; }' }],
  ['deneme1', 8, 0, { 8: '$t = 0; foreach ($liste as $k) { if ($k["stok"] < 5) { $t += 5 - $k["stok"]; } } echo $t;' }],
  ['deneme1', 8, 0, { 8: 'while (true) { $x = 1; }' }],
  ['deneme3', 8, 1, { 8: 'return count($liste) ? round(array_sum(array_column($liste, "puan")) / count($liste), 1) : 0;' }],
  ['deneme3', 8, 0, { 8: '$t = 0; foreach ($liste as $o) { $t += $o["puan"]; } return round($t / count($liste), 1);' }],
  ['deneme4', 7, 0, { 7: 'foreach ($konserler as $i => $k) { if ($k["id"] == $id) { $konserler[$i]["kalan"] -= (int)$adet; } }\nfile_put_contents($dosya, json_encode($konserler));' }],
  ['deneme4', 7, 1, { 7: 'foreach ($konserler as $i => $k) { if ($k["id"] == $id) { $konserler[$i]["kalan"] -= $adet; if ($konserler[$i]["kalan"] < 0) $konserler[$i]["kalan"] = 0; } }\nfile_put_contents($dosya, json_encode($konserler));' }],
  ['deneme6', 7, 1, { 7: '$gorevler[] = ["id" => max(array_column($gorevler, "id")) + 1, "baslik" => $baslik, "ders" => $ders, "sure" => (int)$sure];\nfile_put_contents($dosya, json_encode($gorevler));' }],
  ['deneme6', 7, 0, { 7: '$gorevler[] = ["id" => count($gorevler) + 1, "baslik" => $baslik, "ders" => $ders, "sure" => (int)$sure];\nfile_put_contents($dosya, json_encode($gorevler));' }],
  ['deneme7', 7, 1, { 7: 'foreach ($randevular as $i => $r) { if ($r["id"] == $id && $r["kod"] == $kod) unset($randevular[$i]); }\nfile_put_contents($dosya, json_encode(array_values($randevular)));' }],
  ['deneme7', 7, 0, { 7: 'foreach ($randevular as $i => $r) { if ($r["id"] == $id && $r["kod"] == $kod) unset($randevular[$i]); }\nfile_put_contents($dosya, json_encode($randevular));' }],
  ['deneme7', 7, 0, { 7: 'foreach ($randevular as $i => $r) { if ($r["id"] == $id) unset($randevular[$i]); }\nfile_put_contents($dosya, json_encode(array_values($randevular)));' }],
  ['deneme8', 4, 0, { 4: '$sehir = $_GET["sehir"]; $gun = $_GET["gun"];' }],
  ['deneme8', 7, 1, { 7: '$sonuclar = array_filter($kargolar, fn($k) => $k["gun"] >= $gun && ($sehir === "" || $k["sehir"] == $sehir));\n$sonuclar = array_values($sonuclar);' }],
  ['deneme8', 7, 0, { 7: 'foreach ($kargolar as $k) { if ($k["gun"] >= $gun && $sehir === "" || $k["sehir"] === $sehir) { $sonuclar[] = $k; } }' }],
];
for (const [id, no, iyi, kod] of T) { n++; const r = S.soruSina(D[id], no, kod); if (r.ok !== !!iyi) de(`${id} s${no} ${iyi ? 'geçmeliydi' : 'geçmemeliydi'}: ${JSON.stringify(kod)} ${JSON.stringify(r.l.filter(x => !x.ok).slice(0, 2))}`); if (process.argv[2] === 'mesaj' && !r.ok) console.log(id, no, '→', r.l.filter(x => !x.ok)[0]); }
console.log(`${n} deneme, hata: ${hata}`); process.exit(hata ? 1 : 0);
