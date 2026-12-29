"""python mbp281/tools/yorumlayici_denetle.py → php.js'i gerçek PHP ile karşılaştırır; "fark: 0" olmalı."""
import sys
sys.dont_write_bytecode = True
sys.stdout.reconfigure(encoding='utf-8')
from php import farklar
V = r'''$n=['a'=>1,'b'=>[2,3,'c'=>4]]; $l=[5,3,9,1]; $s="Kürk Mantolu"; $k=[['id'=>12,'ad'=>'Çay','stok'=>0],['id'=>27,'ad'=>'Süt','stok'=>3],['id'=>5,'ad'=>'Un','stok'=>7]];'''
T = r'''
echo 1+2 . "a", 2+3*4-1, -2**2, 7%3, -7%3, 2**10, 2**-1, 10/4, 10/5, "5"+"5.5", "1.5"+1;
var_dump(0.1+0.7, 1e3, 1.0, 100000000000000000000, 1/3, 1.5e-7, round(3.14159,2), round(1234.5), round(-2.5), round(1.005,2), floor(5), 5.0/2, 6.0/2, (int)"12abc", (int)3.99, (float)"1.5x", (bool)"0", (bool)"0.0", (string)false, (array)"a", intdiv(7,2), 0.1+0.2==0.3);
echo 0.1+0.2, "|", 1.0, "|", 1e15, "|", 1e14+0.5, "|", 2.50, "|", 1/3, "|", 0.00001, "|", 1e-5*3;
var_dump("abc"==0, "1"=="01", "10"=="1e1", 100=="1e2", null==false, []==false, "0"==false, ""==null, "a"=="A", null=="0", 0=="", "5"===5, 1.0===1, [1,2]==[2=>1], ["a"=>1]==["a"=>"1"], "abc"<"abd", "10"<"9", "10"<"9a", 5<=>3, "a"<=>"b", [1,2]<=>[1,3], true>false, null<1);
foreach ($k as $i => $u) { if ($u['stok'] === 0) $d='yok'; elseif ($u['stok'] <= 3) $d='az'; else $d='var'; echo "$i:{$u['ad']}-$u[stok]-$d\n"; }
foreach ($k as &$u) { $u['stok'] += 2; } unset($u); echo json_encode($k), json_encode($k, JSON_UNESCAPED_UNICODE|JSON_PRETTY_PRINT);
foreach ($k as $i => $u) { if ($u['id']==27) { $k[$i]['stok'] = 50; break; } } print_r($k); var_dump($k);
foreach ($k as $i => $u) { if ($u['id']==12) { unset($k[$i]); } } echo json_encode($k), json_encode(array_values($k));
$k[] = ['id'=>max(array_column($k,'id'))+1,'ad'=>'Yeni','stok'=>1]; echo count($k), json_encode(end($k));
function f($a, $b = 2, ...$c) { return $a + $b + count($c); } echo f(1), f(1,1), f(1,1,1,1), f(b: 5, a: 1);
function g(&$x) { $x++; } $z = 1; g($z); g($z); echo $z; g($n['a']); echo $n['a'];
function h(int $x): string { return $x * 2; } var_dump(h("4"), h(3));
function h(int $x) { return $x; } echo h("abc");
function t($l) { $s = 0; foreach ($l as $x) { if ($x['stok'] < 5) $s += 5 - $x['stok']; } return $s; } echo t($k); echo t([]);
function r($n) { return $n <= 1 ? 1 : $n * r($n - 1); } echo r(5), r(17), r(25);
function sayac() { static $c = 0; return ++$c; } sayac(); sayac(); echo sayac();
$q = 5; function gl() { global $q; $q *= 2; return $q; } echo gl(), $q;
function yok() { return $q; } echo yok();
$x = 10; $fn = fn($y) => $x + $y; $f2 = function ($y) use ($x, &$z) { $z = $y; return $x; }; $x = 20; echo $fn(1), $f2(7), $z;
echo implode(',', array_map(fn($u) => $u['ad'], $k)), array_sum(array_column($k, 'stok')), json_encode(array_filter($k, fn($u) => $u['stok'] > 0)), array_reduce($l, fn($t, $x) => $t + $x, 0);
usort($k, fn($a, $b) => $a['stok'] <=> $b['stok']); echo json_encode($k); usort($k, fn($a, $b) => strcmp($b['ad'], $a['ad'])); echo json_encode($k);
sort($l); echo implode(' ', $l); rsort($l); echo implode(' ', $l); $m = ['b'=>2,'a'=>3,'c'=>1]; asort($m); echo json_encode($m); arsort($m); echo json_encode($m); ksort($m); echo json_encode($m); krsort($m); echo json_encode($m);
echo strlen($s), mb_strlen($s), strtoupper($s), mb_strtoupper("ışık çay"), ucfirst("elma armut"), ucwords("elma armut"), trim("  a b "), "|", rtrim("5,,", ','), ltrim("007", '0'), str_replace('a','o',$s), substr("abcdef",1,3), substr("abcdef",-2), mb_substr($s,1,3), strrev("abc"), str_repeat("ab",3), str_pad("5",3,"0",STR_PAD_LEFT);
var_dump(strpos("abc","c"), strpos("abc","z"), strpos("abc","a"), str_contains("abc","bc"), str_contains("abc",""), str_starts_with("abc","ab"), str_ends_with("abc","bc"), explode(",","a,b,,c"), explode(",","a,b,c",2), implode("-",[1,null,true,2.5]));
var_dump(is_numeric("5"), is_numeric("5a"), is_numeric(" 5"), is_numeric("5 "), is_numeric("1e5"), is_numeric(""), is_numeric("."), ctype_digit("123"), ctype_digit("12.3"), ctype_digit("-5"), ctype_digit(""), ctype_alpha("abç"), is_int("5"), is_int(5), is_string("a"), is_array([]));
var_dump(filter_var("42",FILTER_VALIDATE_INT), filter_var(" 42 ",FILTER_VALIDATE_INT), filter_var("-0",FILTER_VALIDATE_INT), filter_var("4.0",FILTER_VALIDATE_INT), filter_var("",FILTER_VALIDATE_INT), filter_var("100",FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>99]]), filter_var("0",FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>99]]), filter_var("3.5",FILTER_VALIDATE_FLOAT), filter_var("a@b.co",FILTER_VALIDATE_EMAIL), filter_var("a@b",FILTER_VALIDATE_EMAIL), filter_var("yes",FILTER_VALIDATE_BOOLEAN));
var_dump(preg_match('/^\d{1,2}$/', "42"), preg_match('/^[0-9]+$/', "4a"), preg_match('/^(\d+)-(\w+)$/', "12-ab", $m), $m, preg_match('/^\d+$/', "5\n"), preg_replace('/\s+/', ' ', "a   b \n c"));
var_dump(json_decode('{"a":{"b":[1,2.5,"x",null,true]},"5":1}', true), json_decode('[1,'), json_last_error(), json_last_error_msg(), json_decode('"x"'), json_decode('{"a":1}')->a, json_decode(''), json_decode('{}', true), json_decode('[{"stok":3}]')[0]);
$o = json_decode('[{"stok":3}]'); foreach ($o as $x) echo $x->stok; echo $o[0]['stok'];
echo json_encode(['a'=>1.0,'b'=>0.1,'c'=>null,'d'=>"tırnak\" / \\ \n",'e'=>[],'f'=>[1=>1],'g'=>[0=>1,1=>2]]), json_encode("ğ/"), json_encode("ğ/", JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES), json_encode((object)[]), json_encode([[]], JSON_PRETTY_PRINT);
echo htmlspecialchars("<b>\"a\" & 'b'</b>", ENT_QUOTES, 'UTF-8'), htmlspecialchars("<i>'"), strip_tags("<b>a</b>"), nl2br("a\nb"), number_format(1234567.891,2), number_format(1234567.891,2,',','.'), number_format(0.5), number_format(1234), number_format(-1234.567,1);
printf("%05.2f|%5d|%-5s|%05d|%s|%%|%x|%'*8s\n", 3.14159, 42, "ab", 42, true, 255, "x"); echo sprintf("%02d:%02d", 5, 7), sprintf("%.1f", 2.25), sprintf("%.2f", 1.005), sprintf("%d", "12abc");
echo $yok; echo $n['yok']; echo $l[9]; echo $n['b']['x']['y']; echo "[$yok]"; $yok2++; echo $yok2; $yok3 .= 'a'; $yok4['a'] += 5; echo $yok4['a'];
echo $yok ?? 'v', $n['yok'] ?? 'w', isset($n['a']), isset($n['b']['c'], $n['b'][0]), isset($yok['a']['b']) ? 1 : 0, empty("0") ? 'bos' : 'dolu', empty($n['z']), empty([]), empty("a") ? 1 : 0; $h ??= 5; $h ??= 6; echo $h;
$w = 5; echo $w['a']; foreach (null as $x) echo $x; foreach ("abc" as $x) echo 1; echo "x" . [1];
echo "abc"[1], "abc"[-1], "abc"[5];
$st = "abc"; echo $st['ad'];
echo "abc" * 1;
echo "5 elma" + 3, [] + 1;
echo 5 / 0;
echo 5 % 0;
echo tanimsiz(5);
echo strlen();
echo count(5);
echo SABIT;
echo ad;
f3(1); function f3($a, $b) {}
file_get_contents('yok.json'); var_dump(file_exists('yok.json'), file_put_contents('a.txt', "çay\n"), file_put_contents('a.txt', "b", FILE_APPEND), file_get_contents('a.txt'), file('a.txt', FILE_IGNORE_NEW_LINES), file_exists(__DIR__ . '/a.txt'));
$i = 0; while (true) { if (++$i == 3) continue; if ($i > 5) break; echo $i; } do { echo $i--; } while ($i > 3); for ($i = 0, $j = 10; $i < $j; $i += 3, $j--) echo "$i,$j ";
for ($i = 1; $i <= 3; $i++) { for ($j = 1; $j <= 3; $j++) { if ($j == 2) continue 2; if ($i == 3) break 2; echo $i . $j . ' '; } }
switch ("2") { case 1: echo 'bir'; case 2: echo 'iki'; case 3: echo 'uc'; break; default: echo 'def'; } switch (9) { default: echo 'd'; break; case 1: echo 1; } echo match(true) { 5 > 3 => 'evet', default => 'hayir' };
echo match(5) { 1, 2 => 'a' };
if ($n): echo 1; elseif (0): echo 2; else: echo 3; endif; foreach ($l as $x): echo $x; endforeach; for ($i=0;$i<2;$i++): echo $i; endfor; while ($i--): echo 'w'; endwhile;
$a = 5; $b = $a++ + ++$a; echo $a, $b; $a -= 2; $a *= 3; $a .= 'x'; echo $a; $c = $d = 4; echo $c + $d; $t = true ? 'a' : 'b'; echo $t; echo 0 ?: 'elvis'; echo !true ? 1 : 2; if (!$e = 0) echo 'atandi';
[$p, $q] = [1, 2]; [$p, $q] = [$q, $p]; echo $p, $q; ['id' => $id, 'ad' => $ad] = $k[1]; echo $id, $ad; foreach ($k as ['ad' => $a1]) echo $a1; list(, $son) = [1, 2]; echo $son;
$b = $n; $b['a'] = 99; echo $n['a']; $r = &$n['a']; $r = 7; echo $n['a']; $kop = $n; $r = 8; echo $kop['a'];
echo <<<X
a
X;
var_dump(in_array("3", [1,2,3]), in_array("3", [1,2,3], true), array_search(9, $l), array_search(99, $l), array_key_exists('a', $n), array_keys($n), array_merge([1,2],['a'=>1],[3]), [1,2]+[5,6,7], array_slice($l,1,2), array_slice($l,-1), array_unique([1,"1",2,2]), array_reverse($l), array_flip(['a','b']), array_combine(['x','y'],[1,2]), array_fill(0,2,'a'), range(1,5), range(0,10,5), range('a','c'), range(5,3), array_pop($l), array_shift($l), $l, array_push($l, 1, 2), array_unshift($l, 0), $l);
$sp = [1,2,3,4]; $si = array_splice($sp, 1, 2); echo json_encode([$sp, $si]); array_splice($sp, 1, 0, ['x']); echo json_encode($sp); echo min(3,1,2), max([4,8]), max('10', 9), max(1.5, 1), array_key_last([1,2]), array_product([2,"3"]), abs(-5.5), sqrt(16), pow(2,3), max("a","b");
echo array_sum(['3', 'x', 2.5]); echo array_sum([]), max([]);
print("p\n"); echo PHP_EOL, "a\tb\\n\$x \x41", 'a\n\'', "\u{e7}"; print_r("x"); print_r([1,['a'=>null,'b'=>false]]); var_export([1,'a'=>[true,null,1.0,'x\'y']]); echo gettype(1.5), gettype(null);
define('SINIR', 5); const UST = 9; echo SINIR + UST; exit("bitti"); echo "asla";
header('Location: index.php', true, 303); exit; echo 'x';
try { echo intdiv(1, 0); } catch (DivisionByZeroError $e) { echo $e->getMessage(); } finally { echo 'son'; } try { throw new Exception('olmadi'); } catch (Exception $e) { echo $e->getMessage(); } $j = json_decode('{', true, 512, JSON_THROW_ON_ERROR);
$dd = ['x' => ['y' => ['z' => 1]]]; $dd['x']['y']['w'] = 2; $dd['yeni'][] = 1; $dd['yeni'][] = 2; unset($dd['x']['y']['z']); echo json_encode($dd); $ls = [3 => 'a']; $ls[] = 'b'; $ls['5'] = 'c'; $ls["x"] = 1; $ls[true] = 't'; echo json_encode($ls); var_dump(array_is_list([1]));
echo "Toplam: " . 5 + 3;
echo "Stok: " . 5 - 1 . "x";
echo "$k[1]", "\n";
echo array_find([1,5,9], fn($x) => $x > 3), json_encode(array_any([1,2], fn($x) => $x > 1)); $wk = [1,2]; array_walk($wk, function (&$v, $key) { $v = $v * 10 + $key; }); echo json_encode($wk); echo ucfirst(strtolower("ALI")), wordwrap("abc"), lcfirst("Abc"), substr_count("abab","ab"), str_word_count("a b c");
$a = 5 echo $a;
if ($n { echo 1; }
foreach ($k as $u { echo 1; }
echo 'a;
if (1) { echo 1;
if (1) echo 1; else if (0) echo 2; } echo 3;
if (1 < 2 < 3) echo 1;
$x = [1, 2; echo 1;
5 = $x;
$a = ; echo 1;
'''.strip('\n').split('\n')
def ayir(t):
    o, i = [], 0
    while i < len(t):
        if '<<<X' in t[i]: i += 3; continue  # heredoc: editör bilmiyor
        o.append(t[i]); i += 1
    return o
T = ayir(T)
isler = [dict(kaynak='<?php ' + V + '\n' + x, bak=['a', 'b', 'k', 'l', 'm', 'x', 'yok2']) for x in T]
SAYFA = r'''<?php $x = trim($_POST['x'] ?? ''); $g = $_GET['g'] ?? 'yok'; $h = ''; if ($_SERVER['REQUEST_METHOD'] === 'POST') { if ($x === '') $h = 'bos'; else { file_put_contents(__DIR__ . '/v.json', json_encode(['x' => $x], JSON_UNESCAPED_UNICODE)); header('Location: index.php'); exit; } } ?>
<!doctype html>
<p><?= htmlspecialchars($h) ?></p>
<?php if ($h) { ?><b>hata</b><?php } else { ?>
  <i>ok</i>
<?php } ?>
<?php foreach ([1,2] as $a): // yorum ?>
<li><?= $a ?></li>
<?php endforeach; ?>
<?= $_POST['yok'] ?> <?php echo $g ?>

son'''
for post, get, m in (({}, {}, 'GET'), ({'x': ' ç '}, {}, 'POST'), ({'x': '  '}, {'g': 'a&b'}, 'POST')): isler.append(dict(kaynak=SAYFA, post=post, get=get, method=m, bak=['x', 'h', 'g'], dosyalar={'v.json': '{}'}))
fark, P, S = farklar(isler)
for i, a, p, s in fark: print(f'--- {isler[i]["kaynak"].split(chr(10), 1)[1][:160]}\n  {a}\n  PHP: {str(p)[:900]}\n  JS : {str(s)[:900]}')
print(f'{len(isler)} deneme, fark: {len(fark)}')
sys.exit(bool(fark))
