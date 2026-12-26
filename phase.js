/* Site içi faz geçişi (örtüşmeli faz + süzülme, ~280 ms).
   Sayfayı değiştiren hashchange dinleyicilerini View Transitions API ile sarar:
   eski görünüm hafif bulanıklaşıp yukarı süzülerek çıkarken yenisi aynı anda aşağıdan netleşerek gelir.
   Üst bar (body > header) yerinden kıpırdamaz. Desteklemeyen tarayıcıda ya da "hareketi azalt" açıkken
   hiçbir şey değişmez, sayfa normal şekilde açılır.
   data-scroll: aynı bölüm içinde sadece kaydırma yapan adresler için efekti atla
     "tekrar" → #tekrar/a → #tekrar/b geçişinde efekt yok
     "*"      → ilk parçası aynı olan (test hariç) geçişlerde efekt yok */
(function () {
  var me = document.currentScript;
  var scroll = ((me && me.getAttribute('data-scroll')) || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  if (!document.startViewTransition) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');

  var css = document.createElement('style');
  css.id = 'phase-css';
  css.textContent =
    'html:active-view-transition-type(phase)::view-transition-old(root){animation:220ms cubic-bezier(.4,0,1,1) both phase-out}' +
    'html:active-view-transition-type(phase)::view-transition-new(root){animation:280ms cubic-bezier(0,0,.2,1) both phase-in}' +
    'html:active-view-transition-type(phase) body>header{view-transition-name:phase-top}' +
    'html:active-view-transition-type(phase)::view-transition-group(phase-top),' +
    'html:active-view-transition-type(phase)::view-transition-old(phase-top),' +
    'html:active-view-transition-type(phase)::view-transition-new(phase-top){animation:none}' +
    'html:active-view-transition-type(phase)::view-transition-old(phase-top){display:none}' +
    'html:active-view-transition-type(phase)::view-transition{pointer-events:none}' +
    '@keyframes phase-out{to{opacity:0;transform:translateY(-8px)}}' +
    '@keyframes phase-in{from{opacity:0;transform:translateY(12px)}}' +
    '::view-transition-group(bolum){animation-duration:.42s;animation-timing-function:cubic-bezier(.22,1,.3,1);overflow:clip;border-radius:24px}' +
    '::view-transition-old(bolum),::view-transition-new(bolum){height:100%;width:100%;object-fit:cover;object-position:left top;animation-duration:.26s}';
  (document.head || document.documentElement).appendChild(css);

  function first(h) { return (h || '').replace(/^#\/?/, '').split('/')[0]; }
  function rest(h) { return (h || '').replace(/^#\/?/, '').split('/').slice(1).join('/'); }
  var last = location.hash, prev = last;
  function wanted(from, to) {
    if (reduce && reduce.matches) return false;
    var a = first(from), b = first(to);
    if (a === b && a !== 'test' && rest(to)) {
      if (scroll.indexOf('*') !== -1 || scroll.indexOf(a) !== -1) return false;
    }
    return true;
  }

  /* Tıklanan test kartı test başlığına dönüşür (geri dönünce tersi); kapaklar birbirine */
  var kart = null;
  document.addEventListener('click', function (e) { kart = e.target.closest ? e.target.closest('a.test-card') : null; }, true);
  function ekranda(el) { if (!el) return null; var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width ? el : null; }
  function bolum(h, eski) {
    if (first(h) === 'test' && rest(h)) return ekranda(document.querySelector('.test-head'));
    var id = first(eski) === 'test' && rest(eski);
    return ekranda(id ? document.querySelector('a.test-card[href="#test/' + id + '"]') : document.querySelector('.kapak, #t-format'));
  }

  var add = window.addEventListener;
  window.addEventListener = function (type, fn, opts) {
    if (type !== 'hashchange' || typeof fn !== 'function') return add.call(this, type, fn, opts);
    var wrapped = function (e) {
      var from = prev, to = location.hash;
      if (!wanted(from, to)) return fn.call(this, e);
      var self = this;
      try {
        var teste = first(to) === 'test' && rest(to), a = teste ? ekranda(kart && kart.isConnected ? kart : null) : bolum(from, to), b = null;
        if (a) a.style.viewTransitionName = 'bolum';
        var vt = document.startViewTransition({ update: function () {
          fn.call(self, e);
          if (a) a.style.viewTransitionName = '';
          b = a && bolum(to, from); if (b) b.style.viewTransitionName = 'bolum';
        }, types: ['phase'] });
        vt.ready.catch(function () { /* yenisi başladı, bu atlandı */ });
        vt.finished.then(function () { if (b) b.style.viewTransitionName = ''; }, function () { if (b) b.style.viewTransitionName = ''; });
      } catch (err) {
        fn.call(self, e);
      }
    };
    return add.call(this, type, wrapped, opts);
  };
  // Önce bu çalışır (ilk kaydedilen dinleyici): bir önceki adresi saklar
  add.call(window, 'hashchange', function () { prev = last; last = location.hash; });
})();
