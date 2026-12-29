<?php /* php.py çağırır: php calistir.php <klasör>. Klasördeki _is.json'u okur, index.php'yi istekle çalıştırır, sonucu _son.json'a yazar. */
(static function () {
    $kl = $_SERVER['argv'][1]; chdir($kl); $is = json_decode(file_get_contents('_is.json'), true);
    $_GET = $is['get'] ?? []; $_POST = $is['post'] ?? []; $_REQUEST = $_POST + $_GET; $_SERVER['REQUEST_METHOD'] = $is['method'] ?? 'GET';
    $son = (object) ['uyari' => [], 'hata' => null, 'bitti' => false];
    $duz = static function ($v) use (&$duz) {
        if ($v === null) return ['null']; if (is_bool($v)) return ['bool', $v]; if (is_int($v)) return ['int', $v]; if (is_float($v)) { $s = var_export($v, true); return ['float', str_ends_with($s, '.0') ? substr($s, 0, -2) : $s]; } if (is_string($v)) return ['string', $v];
        if ($v instanceof Closure) return ['Closure']; $o = []; foreach ((is_array($v) ? $v : get_object_vars($v)) as $k => $x) $o[] = [$k, $duz($x)]; return [is_array($v) ? 'array' : 'stdClass', $o];
    };
    set_error_handler(static function ($n, $m, $d, $l) use ($son) { if (!(error_reporting() & $n)) return true; if ($n & (E_DEPRECATED | E_USER_DEPRECATED)) return true; $son->uyari[] = [$m, $l]; return true; });
    set_exception_handler(static function ($e) use ($son) { $son->hata = [get_class($e), $e->getMessage(), $e->getLine()]; });
    register_shutdown_function(static function () use ($son, $duz, $is) {
        $c = ''; while (ob_get_level()) $c = ob_get_clean() . $c;
        $g = []; foreach ($is['bak'] ?? [] as $a) $g[$a] = array_key_exists($a, $GLOBALS) ? $duz($GLOBALS[$a]) : null;
        $e = error_get_last(); if ($e && !$son->hata && ($e['type'] & (E_PARSE | E_ERROR | E_COMPILE_ERROR))) $son->hata = ['Fatal', $e['message'], $e['line']];
        $d = []; foreach (scandir('.') as $f) if (is_file($f) && $f[0] !== '_' && $f !== 'index.php') $d[$f] = file_get_contents($f);
        file_put_contents('_son.json', json_encode(['cikti' => $c, 'uyari' => $son->uyari, 'hata' => $son->hata, 'deger' => $g, 'dosyalar' => (object) $d, 'kod' => http_response_code() ?: 200], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE));
    });
    ob_start();
})();
require $_SERVER['argv'][1] . '/index.php';
