/* Bilerek gönderilen bildirimler kullanım kaydından ve onun kuyruğundan bağımsızdır. */
(function () {
  'use strict';
  const { sunucu, kapali, no, oku, yaz, ders } = window.BildirimAyar;
  const bekleyen = 'encorist-bekleyen-', gitti = 'encorist-bildirildi-';
  const bellek = new Map();
  const al = k => oku(k) || bellek.get(k);
  function sakla(k, v) {
    yaz(k, v);
    if (!v || oku(k) === v) bellek.delete(k);
    else bellek.set(k, v);
  }
  function anahtarlar() {
    const liste = new Set(bellek.keys());
    try { Object.keys(localStorage).forEach(k => liste.add(k)); } catch {}
    return [...liste].filter(k => k.startsWith(bekleyen));
  }
  function anonimlestir() {
    for (const k of anahtarlar()) {
      const v = JSON.parse(al(k) || 'null');
      if (v && v.z) { delete v.z; delete v.ad; sakla(k, JSON.stringify(v)); }
    }
  }
  addEventListener('kayitkapali', anonimlestir);
  /* Gönderim sürerken gelen çağrı sıraya girer: yeni bildirim bir dakika beklemez, ileti doğru çıkar */
  let sira = Promise.resolve();
  const bosalt = () => (sira = sira.then(yolla));
  async function yolla() {
    if (!navigator.onLine) return;
    try {
      if (kapali()) anonimlestir();
      for (const k of anahtarlar()) {
        const body = al(k);
        if (!body) continue;
        const r = await fetch(sunucu + '/bildirim', { method: 'POST', body, keepalive: true });
        if (r.ok && (await r.json()).ok) {
          sakla(gitti + k.slice(bekleyen.length), '1');
          sakla(k, null);
        } else if (r.status === 400 || r.status === 413) {
          sakla(k, null);
        } else break;
      }
    } catch { /* yeniden bağlanınca veya sonraki sayfada dene */ }
  }
  addEventListener('online', bosalt);
  addEventListener('pageshow', bosalt);
  setInterval(bosalt, 60000);

  const secici = '.q, .yz-q, .pv-q[data-i], .gorev, .ds-q, .ds-ex, .kd-soru, #g-alan, #pSoru, .topic, .review-main .konu, details.ornek';
  const yazi = node => node ? node.textContent.replace(/\s+/g, ' ').trim() : '';
  /* "A" harfi ayrı öğededir: "AOtomobil" yerine "A) Otomobil" */
  const sikYazi = o => o ? yazi(o).replace(yazi(o.firstElementChild), h => /^\S$/.test(h) ? h + ') ' : h) : '';
  const cok = (q, s) => [...q.querySelectorAll(s)];
  function iz(s) {
    let a = 2166136261, b = 5381;
    for (let i = 0; i < s.length; i++) {
      a = Math.imul(a ^ s.charCodeAt(i), 16777619);
      b = Math.imul(b, 33) ^ s.charCodeAt(i);
    }
    return [a, b].map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  function icerik(q) {
    // Yalnız basılı soru ve seçenekler. Editörler, açık cevaplar ve sonuçlar alınmaz.
    const baslik = q.matches('.topic,.konu') ? 'h2' :
      '.q-text, .qt, .soru, .gorev-m, .qh > span:last-child, .g-soru, .s-metin, summary, :scope > p';
    const soru = cok(q, baslik).map(yazi).join(' ') || yazi(q.querySelector('h3,h2,h1'));
    const ek = cok(q, '.durum,.oncul,.codeblock pre,.s-kod,.reading,.g-alt,.g-sik,.opts .opt,.g-op,.s-sik button,.q-img,.tbl-wrap')
      .map(e => {
        if (e.matches('img')) return e.getAttribute('src');
        if (!e.matches('.reading')) return e.textContent.trim();
        const c = e.cloneNode(true);
        c.querySelectorAll('.g-bos').forEach(b => b.replaceWith('___'));
        return yazi(c);
      });
    const metin = [soru, ...ek].join('\n');
    /* "Ekranda ne görünür?" gibi sorular panelde koddan ayırt edilir (canli.js ile aynı) */
    const kod = yazi(q.querySelector('.codeblock pre,.s-kod'));
    return { soru: (soru + (kod && !q.matches('.topic,.konu') ? ' · ' + kod : '')).slice(0, 160), metin: metin.slice(0, 3500), anahtar: iz(metin),
      resim: q.querySelector('.q-img')?.getAttribute('src') || '' };
  }
  function bilgi(q) {
    const ana = q.id === 'pSoru', konu = q.matches('.topic,.konu');
    const secim = q.querySelector('.opt.sel,.opt.wrong,.g-op.wrong,.s-sik .yanlis') ||
      (!q.matches('.is-bad,.no') && q.querySelector('.is-ok .opt.right,.ok .opt.right,.g-op.right,.s-sik .dogru'));
    const bosluk = cok(q, '.g-bos span').map((s, i) => yazi(s) && (i + 1) + '. ' + yazi(s)).filter(Boolean);
    const bas = q.closest('.topic,.konu') || document;
    const ad = yazi(bas.querySelector('.test-head h1,.pv-head h2,.topic-head h2,#app h1,.kapak h1'));
    return { ...icerik(q), tur: 'soru', ders: ana ? q.dataset.kod : ders,
      test: (ana ? 'Şansına soru' : konu ? 'Genel tekrar' : ad || document.title).slice(0, 120),
      no: Number(yazi(q.querySelector('.qn,.gorev-bas .n,.topic-head .n')).match(/\d+/)?.[0]) ||
        Number(q.dataset.i) + 1 || cok(document, secici).indexOf(q) + 1,
      sik: (bosluk.join(', ') || sikYazi(secim) || q.dataset.secilen || '').slice(0, 160),
      yol: /^#[\w/-]+$/.test(location.hash) ? location.hash.slice(0, 180) : '' };
  }
  function ekle(q) {
    if (q.querySelector(':scope > .bildir') || (q.id === 'pSoru' && !q.querySelector('.s-sik'))) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'bildir'; b.textContent = 'Bu yanlış';
    b.onclick = e => { e.stopPropagation(); formAc(bilgi(q)); };
    q.append(b);
  }
  const kok = document.querySelector('#app,#list,#pSoru');
  function tara() { if (kok.matches(secici)) ekle(kok); cok(kok, secici).forEach(ekle); }
  if (kok) {
    tara();
    /* Sınırsız test ve oyunlar soruyu iç kutuda yeniler, o yüzden her değişiklikte bakılır (düğmesi olan atlanır) */
    new MutationObserver(tara).observe(kok, { childList: true, subtree: true });
  }

  const sade = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/ı/g, 'i').replace(/[^a-z0-9]/g, '');
  /* Gizli vize kartları sayılmaz: yalnız vizesi olan ders istenebilir */
  function eslesme(f) {
    const aranan = sade(f.elements.ders.value);
    const kutu = f.querySelector('.eslesme');
    kutu.replaceChildren();
    if (aranan.length < 3) return false;
    let tam = false;
    const gordu = new Set();
    for (const a of document.querySelectorAll('#final a.card[data-ders][href]')) {
      const kod = a.dataset.ders;
      if (gordu.has(kod)) continue;
      const ad = a.querySelector('h2')?.firstChild.textContent || '';
      const adlar = [kod, sade(ad), kod + sade(ad)];
      /* kart yazısındaki tam sözcük de sayılır: "Java", "Python" */
      const gecen = a.textContent.split(/[^\p{L}\d#]+/u).some(x => sade(x) === aranan);
      if (!gecen && !adlar.some(x => x.includes(aranan))) continue;
      gordu.add(kod);
      tam ||= adlar.includes(aranan);
      const link = document.createElement('a');
      link.href = a.href; link.textContent = kod.toUpperCase() + ' · ' + ad + ' →';
      kutu.append(link);
    }
    if (gordu.size) kutu.prepend('Bu dersler hazır');
    return tam;
  }
  const istek = document.getElementById('dersYok');
  if (istek) {
    istek.hidden = false;
    istek.onclick = () => formAc({ tur: 'ders' });
    document.addEventListener('dersiste', e => formAc({ tur: 'ders' }, e.detail));
  }
  function formAc(veri, arama = '') {
    const soru = veri.tur === 'soru', d = document.createElement('dialog');
    d.className = 'bildirim'; d.setAttribute('aria-labelledby', 'bildirim-bas');
    d.innerHTML = '<form><h2 id="bildirim-bas">' + (soru ? 'Bu yanlış' : 'Dersim yok') + '</h2>' +
      (soru ? '<fieldset><legend>Neyi düzeltelim?</legend>' +
        ['Cevap yanlış', 'Soru belirsiz', 'Yazım hatası'].map(n => '<label><input type="radio" name="neden" required value="' + n + '"> ' + n + '</label>').join('') + '</fieldset>'
        : '<label>Ders adı ya da kodu<input name="ders" required maxlength="100" pattern=".*\\S.*"></label><div class="eslesme" aria-live="polite"></div>' +
        '<label>Bölüm / üniversite (isteğe bağlı)<input name="bolum" maxlength="120"></label><label>Sınav tarihi (isteğe bağlı)<input type="date" name="tarih" max="9999-12-31"></label>') +
      '<label>Not (isteğe bağlı, en çok 300 karakter)<textarea name="not" maxlength="300" rows="3"></textarea></label>' +
      '<small>Kullanım kaydı kapalıyken de bildirimin gider; adın ve kişi numaran gönderilmez.</small>' +
      '<p role="status"></p><div><button type="button">Vazgeç</button> <button type="submit">Gönder</button></div></form>';
    document.body.append(d);
    const f = d.querySelector('form'), durum = f.querySelector('p'), gonder = f.querySelector('[type=submit]');
    let degisti = false;
    function kontrol() { gonder.disabled = eslesme(f); }
    if (!soru) {
      f.elements.ders.value = arama.trim().slice(0, 100);
      f.elements.ders.oninput = kontrol;
      kontrol();
    }
    f.oninput = () => { degisti = true; durum.textContent = ''; };
    d.onkeydown = e => e.stopPropagation();
    function vazgec() { if (!degisti || confirm('Kaydetmeden çıkılsın mı?')) d.close(); }
    d.oncancel = e => { e.preventDefault(); vazgec(); };
    f.querySelector('[type=button]').onclick = vazgec;
    d.onclose = () => d.remove();
    f.onsubmit = async e => {
      e.preventDefault();
      if (gonder.disabled || (!soru && eslesme(f))) return;
      const v = { ...veri, ...Object.fromEntries(new FormData(f)), id: no() };
      const k = soru ? v.ders + '-' + v.anahtar + '-' + v.neden : v.id;
      if (al(gitti + k) || al(bekleyen + k)) {
        durum.textContent = 'Bu bildirimi daha önce aldık.'; return;
      }
      if (!kapali()) { v.z = oku('encorist-kim') || ''; v.ad = oku('encorist-ad') || ''; }
      sakla(bekleyen + k, JSON.stringify(v));
      degisti = false;
      f.replaceChildren(durum);
      durum.textContent = 'Teşekkürler! Bildirimin sıraya alındı.';
      setTimeout(() => d.close(), 1900);
      await bosalt();
      if (al(gitti + k)) durum.textContent = 'Teşekkürler! Bildirimin ulaştı.';
      else if (!al(bekleyen + k)) durum.textContent = 'Bildirim kabul edilmedi.';
      else durum.textContent = 'Teşekkürler! Bağlantı kurulunca göndereceğiz.';
    };
    d.showModal();
  }

  // Rastgele test ve kişisel yanlış listelerinde aynı soru yeniden çıkmayabilir.
  async function soruyaGit() {
    const p = new URLSearchParams(location.search), hedef = p.get('soru'), id = p.get('bildirim');
    if (!hedef || !id || !kok) return;
    const q = cok(kok, secici).find(x => icerik(x).anahtar === hedef);
    if (q) {
      for (let e = q; e; e = e.parentElement) if (e.matches('details')) e.open = true;
      q.dispatchEvent(new CustomEvent('soruyagit', { bubbles: true }));
      q.scrollIntoView({ block: 'center' });
      q.classList.add('bildirim-hedef');
      return;
    }
    const token = oku('encorist-panel');
    if (!token) return;
    try {
      const r = await fetch(sunucu + '/bildirim?id=' + encodeURIComponent(id), { headers: { authorization: 'Bearer ' + token } });
      if (!r.ok) return;
      const v = await r.json(), d = document.createElement('dialog');
      d.className = 'bildirim';
      d.innerHTML = '<h2></h2><p></p><button type="button">Kapat</button>';
      d.querySelector('h2').textContent = v.test + ' · Soru ' + v.no;
      d.querySelector('p').textContent = v.metin || v.soru;
      if (v.resim) { const img = new Image(); img.src = v.resim; d.querySelector('p').append(img); }
      d.querySelector('button').onclick = () => d.close();
      d.onclose = () => d.remove();
      document.body.append(d); d.showModal();
    } catch { /* ders kullanılabilir */ }
  }
  if (location.search) addEventListener('load', () => setTimeout(soruyaGit, 450));
})();
