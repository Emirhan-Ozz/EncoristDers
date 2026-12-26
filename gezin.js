/* Gezinme: her sayfadaki "Geri" ve "Ana sayfa" düğmeleri (<nav class="gezin">, görünümü tema.css'te).
   Ana sayfa düz bağlantıdır. Geri, bu sitede bir önceki sayfa varsa ona döner; sayfa doğrudan açıldıysa
   (paylaşılan bağlantı, yeni sekme) siteden dışarı atmaz, bir üst sayfaya çıkar: test → test listesi → ana sayfa. */
(function () {
  'use strict';
  var geri = document.querySelector('.gezin .geri');
  if (!geri) return;
  var gezildi = false, yukari = false;

  function oncekiVar() {
    if (window.navigation && typeof navigation.canGoBack === 'boolean') return navigation.canGoBack;
    var r = document.referrer; /* eski tarayıcılar */
    return gezildi || (!!r && r.indexOf(location.origin + '/') === 0);
  }
  function tazele() {
    /* ana sayfada: dönülecek yer yoksa Geri gizli */
    if (geri.hasAttribute('data-yoksa-gizle')) geri.hidden = !oncekiVar();
  }

  geri.addEventListener('click', function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (oncekiVar()) { e.preventDefault(); history.back(); return; }
    var ust = /^#([^\/]+)\/./.exec(location.hash);
    /* replace: geçmişe yeni adım eklenmez, yoksa ikinci Geri aynı teste dönerdi */
    if (ust) { e.preventDefault(); yukari = true; location.replace('#' + ust[1]); }
  });
  window.addEventListener('hashchange', function () { if (yukari) yukari = false; else gezildi = true; tazele(); });
  window.addEventListener('pageshow', tazele);
  tazele();
})();
