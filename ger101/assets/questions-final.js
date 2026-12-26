/* GER101 final soruları. Biçim: 2 dinleme (hoeren) · 10 test (test) · 10 fiil çekimi (fiil) · 1 metin, 10 boşluk (metin).
   tl5–tl7: Arbeitsbuch "Test Lektion" görevleri (cümleler kısaltıldı), cevaplar kitabın "Lösungen zu den Tests" sayfasından.
   Diğer bütün cümle, diyalog ve metinler kitabın kelime ve yapılarıyla bizim yazdıklarımız.
   Çoktan seçmelide ve metin boşluklarında doğru şık yazarken hep İLK sıradadır; M() ve G() sabit tohumla karıştırır. */
(function () {
  var M = window.__Q.M, F = window.__Q.F, C = window.__Q.C;
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  /* ---- yardımcılar ---- */
  /* k: sorunun kimliği (Yanlışlarım, az görülen ve arama); aynı soru cümlesini paylaşan sorular karışmasın */
  function D(topic, listen, voices, q, opts, exp) { return M({ k: 'dinleme|' + listen.slice(0, 80), sec: 'hoeren', topic: topic, listen: listen, voices: voices.split(' '), q: q, opts: opts, exp: exp }); }
  function T(topic, q, opts, exp, why) { return M({ k: q + '|' + opts[0], sec: 'test', topic: topic, q: q, opts: opts, exp: exp, why: why }); }
  function V(topic, code, ans, exp) { return F({ sec: 'fiil', topic: topic, q: 'Fiili doğru biçimde yaz.', code: code, ans: [].concat(ans), exp: exp }); }
  function P(topic, code, a, b, exp) { return C({ sec: 'fiil', topic: topic, q: 'Perfekt kur: haben / sein + Partizip II.', code: code, blanks: [[].concat(a), [].concat(b)], exps: exp }); }
  function E(topic, q, code, ans, exp) { return F({ topic: topic, q: q, code: code, ans: [].concat(ans), exp: exp }); }
  /* metin doldurma: gaps = [[doğru, yanlış, yanlış], açıklama] */
  function G(topic, title, text, gaps) {
    return { k: 'metin|' + title, type: 'cloze', sec: 'metin', topic: topic, title: title, q: 'Metni oku, her boşluk için doğru şıkkı seç.', text: text,
      gaps: gaps.map(function (g, k) {
        var o = g[0].slice(), r = hash(title + k + o.join('/')) % 6, sira = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][r];
        return { o: sira.map(function (x) { return o[x]; }), a: sira.indexOf(0), exp: g[1] };
      }) };
  }

  /* ================= Kitaptaki Test Lektion 5–7 ================= */
  var tl5 = [
    C({ topic: 'zeit', src: 'Test L5 · Aufgabe 1', title: '1 Ordnen Sie zu.', q: 'Kelimeler: der Abend · der Mittag · die Nacht (a örnek: 5–9 Uhr → **der Morgen**)',
      code: 'b  12–13 Uhr   {{1}}\nc  17–22 Uhr   {{2}}\nd  22–5 Uhr    {{3}}', blanks: [['der Mittag'], ['der Abend'], ['die Nacht']],
      exps: ['12–13 Uhr = **der Mittag**', '17–22 Uhr = **der Abend**', '22–5 Uhr = **die Nacht** (tek die!)'] }),
    C({ topic: 'uhrzeit', src: 'Test L5 · Aufgabe 2', title: '2 Uhrzeiten', q: 'Kitapta saate çizdiriyor; burada rakamla yaz. (a örnek: dreizehn Uhr fünfzehn → **13.15**)',
      code: 'b  fünf nach halb drei   {{1}}\nc  zwölf Uhr zehn        {{2}}\nd  Viertel vor neun      {{3}}', blanks: [['2.35', '2:35', '14.35', '14:35', '02.35', '02:35'], ['12.10', '12:10'], ['8.45', '8:45', '20.45', '20:45', '08.45', '08:45']],
      exps: ['halb drei = 2.30, beş geçiyor → **2.35**', '**12.10**', 'dokuza çeyrek var → **8.45**'] }),
    C({ topic: 'trennbar', src: 'Test L5 · Aufgabe 3', title: '3 Ergänzen Sie.', q: 'Fiilleri çek. (a örnek: Paul **steht** um halb acht **auf**.)',
      code: 'b  Er {{1}} (frühstücken) und {{2}} die Küche {{3}} (aufräumen).\nc  Er {{4}} (arbeiten) bis 11.30 Uhr.\nd  Am Mittag {{5}} (essen) er im Restaurant\n   und dann {{6}} er ein bisschen {{7}} (spazieren gehen).',
      blanks: [['frühstückt'], ['räumt'], ['auf'], ['arbeitet'], ['isst'], ['geht'], ['spazieren']],
      exps: ['er **frühstückt** (ayrılmaz)', 'er **räumt** …', '… **auf** (önek en sonda)', 'kök -t → er arbeit**e**t', 'essen: e → i, er **isst**', 'er **geht** …', '… **spazieren** en sonda'] }),
    C({ topic: 'zeit', src: 'Test L5 · Aufgabe 4', title: '4 am – um – von – bis', q: 'Doğru edatı yaz. (a örnek: Wann hast du Zeit? – **Um** zwölf.)',
      code: 'b  ◆ Wann machst du Pause?   ○ {{1}} zwölf {{2}} eins.\nc  ◆ Arbeitest du lange?     ○ Nein, nur {{3}} 13 {{4}} 15 Uhr.\nd  ◆ Wann chatten wir?       ○ {{5}} Freitag, okay?', blanks: [['Von'], ['bis'], ['von'], ['bis'], ['Am']],
      exps: ['aralık: **Von** …', '… **bis**', 'nur **von** …', '… **bis**', 'gün → **Am** Freitag'] }),
    C({ topic: 'zeit', src: 'Test L5 · Aufgabe 5', title: '5 Ordnen Sie zu.', q: 'Cümleler: da habe ich Zeit · Ich gehe gern ins Kino · Hast du am Freitag Zeit · Um wie viel Uhr · Ich koche nicht gern',
      code: '◆ Hallo, Merve. {{1}}? (a)\n○ Nein, tut mir leid. Am Freitag arbeite ich. (b)\n◆ Am Abend auch?\n○ Nein, {{2}}. (c)\n◆ Gut, dann kochen wir zusammen!\n○ Ach nein. {{3}}. (d)\n◆ Oh! Was machst du gern?\n○ {{4}}. (e)\n◆ Ich auch! Dann gehen wir ins Kino.\n○ Gut. {{5}}? (f)\n◆ Um acht.',
      blanks: [['Hast du am Freitag Zeit'], ['da habe ich Zeit'], ['Ich koche nicht gern'], ['Ich gehe gern ins Kino'], ['Um wie viel Uhr']],
      exps: ['**Hast du am Freitag Zeit?**', 'Nein, **da habe ich Zeit**.', '**Ich koche nicht gern.**', '**Ich gehe gern ins Kino.**', '**Um wie viel Uhr?** – Um acht.'] })
  ];
  var tl6 = [
    C({ topic: 'wetter', src: 'Test L6 · Aufgabe 1', title: '1 Bilden Sie Wörter und ordnen Sie zu.', q: 'Hecelerden kelime kur. Heceler: ken · den · mer · ne · net · reg · Som · Son · Sü · ter · Wet · Wol (f örnek: Temperaturen)',
      code: 'Das {{1}} (a) morgen: Am Vormittag gibt es viele {{2}} (b) und Regen,\nbesonders im {{3}} (c). Nur im Norden scheint die {{4}} (d).\nAm Nachmittag {{5}} (e) es auch dort. Am Samstag sind es 25 Grad –\nder {{6}} (g) kommt!', blanks: [['Wetter'], ['Wolken'], ['Süden'], ['Sonne'], ['regnet'], ['Sommer']],
      exps: ['das **Wetter** (Wet-ter)', 'viele **Wolken** (Wol-ken)', 'im **Süden** (Sü-den)', 'die **Sonne** (Son-ne)', 'es **regnet** (reg-net)', 'der **Sommer** (Som-mer)'] }),
    C({ topic: 'freizeit', src: 'Test L6 · Aufgabe 2', title: '2 Ergänzen Sie.', q: 'Kitapta resimli; burada Türkçe ipucuyla. (A örnek: Pauline **schwimmt** gern.)',
      code: 'Sie {{1}} (B: dağda yürümek) auch gern oder sie {{2}} (C: kayak yapmak, 2 kelime).\nSie {{3}} (D: dans etmek) Flamenco und sie {{4}} (E: koşmak).', blanks: [['wandert'], ['fährt Ski'], ['tanzt'], ['joggt']],
      exps: ['wandern → sie **wandert**', 'Ski fahren → sie **fährt Ski** (a → ä)', 'tanzen → sie **tanzt**', 'joggen → sie **joggt**'] }),
    C({ topic: 'akkusativ', src: 'Test L6 · Aufgabe 3', title: '3 Ergänzen Sie die Endung, wo nötig.', q: 'Kelimenin tamamını yaz: ein / eine / einen, kein / keine / keinen. (a örnek: Oma hat **kein** Eis.)',
      code: 'b  Oma hat leider auch {{1}} (kein-) Kuchen und {{2}} (kein-) Pommes.\nc  Aber sie hat {{3}} (ein-) Salat mit Ei und {{4}} (ein-) Käsebrot.\nd  Marie möchte lieber {{5}} (ein-) Currywurst.', blanks: [['keinen'], ['keine'], ['einen'], ['ein'], ['eine']],
      exps: ['der Kuchen → **keinen**', 'die Pommes (Pl.) → **keine**', 'der Salat → **einen**', 'das Käsebrot → **ein**', 'die Currywurst → **eine**'] }),
    C({ topic: 'akkusativ', src: 'Test L6 · Aufgabe 4', title: '4 der – den – im', q: 'Doğru kelimeyi yaz. (b örnek: Mir gefällt **der** Norden.)',
      code: 'a  Ich finde {{1}} Sommer schön. {{2}} Sommer ist es warm.\nb  Mir gefällt der Norden. {{3}} Norden ist es oft windig.\nc  {{4}} Herbst gefällt mir. {{5}} Herbst gibt es viele Farben.', blanks: [['den'], ['Im'], ['Im'], ['Der'], ['Im']],
      exps: ['finden + Akkusativ → **den** Sommer', 'mevsimde → **Im** Sommer', 'yönde → **Im** Norden', 'özne → **Der** Herbst gefällt mir', '**Im** Herbst'] }),
    C({ topic: 'doch', src: 'Test L6 · Aufgabe 5', title: '5 Ja – Nein – Doch', q: 'Parantezdeki yüze göre cevap ver. (a örnek: Hast du einen Hund? 🙁 → **Nein**)',
      code: 'b  Gefällt dir das Wetter nicht?       🙂  {{1}}.\nc  Nimmst du noch eine Pizza?          🙂  {{2}}.\nd  Trinkst du nicht auch gern Kaffee?  🙁  {{3}}.', blanks: [['Doch'], ['Ja'], ['Nein']],
      exps: ['olumsuz soru + olumlu cevap → **Doch**', 'olumlu soru + olumlu cevap → **Ja**', 'olumsuz cevap hep → **Nein**'] }),
    C({ topic: 'freizeit', src: 'Test L6 · Aufgabe 6', title: '6 Schreiben Sie Fragen in der du-Form.', q: 'Cevaba uyan soruyu yaz. (a örnek: **Was ist dein Lieblingssport?** – Mein Lieblingssport ist Klettern.)',
      code: 'b  {{1}}?\n   – Meine Hobbys sind Fotografieren und Wandern.\nc  {{2}}?\n   – Nein, Krimis gefallen mir nicht.\nd  {{3}}?\n   – In der Freizeit treffe ich meine Freunde.', blanks: [['Was sind deine Hobbys'], ['Gefallen dir Krimis'], ['Was machst du in der Freizeit', 'Was machst du in deiner Freizeit']],
      exps: ['**Was sind deine Hobbys?**', '**Gefallen dir Krimis?** (çoğul → gefallen)', '**Was machst du in der Freizeit?**'] })
  ];
  var tl7 = [
    C({ topic: 'freizeit', src: 'Test L7 · Aufgabe 1', title: '1 Was passt nicht?', q: 'Gruba uymayanı yaz. (a örnek: Ski fahren – **Kuchen backen** – reiten – Tennis spielen)',
      code: 'b  E-Mails schreiben – Klavier spielen – stricken – klettern      {{1}}\nc  fotografieren – schlafen – malen – singen                      {{2}}\nd  Grammatik üben – Wörter lernen – Hausaufgaben machen – kochen  {{3}}\ne  die Politik – das Klavier – die Psychologie – die Mathematik   {{4}}',
      blanks: [['E-Mails schreiben'], ['schlafen'], ['kochen'], ['das Klavier', 'Klavier']], exps: ['**E-Mails schreiben** hobi değil', '**schlafen** yaratıcı bir uğraş değil', '**kochen** ders çalışmak değil', '**das Klavier** ders / bilim dalı değil'] }),
    C({ topic: 'modal', src: 'Test L7 · Aufgabe 2', title: '2 wollen oder können', q: 'wollen ya da können, doğru çekimle. (b örnek: **Willst** du mitkommen?)',
      code: '◆ Am Wochenende {{1}} (a) Nadja und ich reiten gehen. Willst du mitkommen?\n○ Gern. Aber ich {{2}} (c) gar nicht reiten.\n◆ Kein Problem. Das {{3}} (d) du lernen.\n○ Okay. Wann {{4}} (e) ihr denn losfahren?\n◆ Am Nachmittag. Wir {{5}} (f) uns um 14.30 Uhr treffen.', blanks: [['wollen'], ['kann'], ['kannst'], ['wollt'], ['wollen']],
      exps: ['Nadja und ich = wir → **wollen**', 'yetenek: ich **kann** gar nicht …', 'du **kannst** das lernen', 'ihr **wollt**', 'wir **wollen**'] }),
    C({ topic: 'perfekt', src: 'Test L7 · Aufgabe 3', title: '3 sein oder haben + Partizip', q: 'Perfekt kur. (a örnek: Was **hast** du am Sonntag **gemacht**?)',
      code: 'b  Ich {{1}} lange {{2}} (schlafen).\nc  Dann {{3}} ich {{4}} (frühstücken).\nd  Am Nachmittag {{5}} ich zu Fred {{6}} (fahren).\ne  Wir {{7}} Tennis {{8}} (spielen).', blanks: [['habe'], ['geschlafen'], ['habe'], ['gefrühstückt'], ['bin'], ['gefahren'], ['haben'], ['gespielt']],
      exps: ['schlafen → **habe**', '**geschlafen**', '**habe**', '**gefrühstückt**', 'fahren → hareket → **bin**', '**gefahren**', '**haben**', '**gespielt**'] }),
    C({ topic: 'modal', src: 'Test L7 · Aufgabe 4', title: '4 Schreiben Sie Sätze.', q: 'Kelimeleri cümleye diz. (a örnek: **Wollen wir am Wochenende einen Ausflug machen?**)',
      code: '○ Ja, gute Idee. Ich {{1}} (b).    (lange – keinen Ausflug – gemacht)\n  Was {{2}} (c)?                    (du – möchten – machen)\n◆ Wir {{3}} (d).                    (Fahrrad fahren – können)\n○ Oh ja! Wann {{4}} (e)?            (wir – wollen – losfahren)', blanks: [['habe lange keinen Ausflug gemacht'], ['möchtest du machen'], ['können Fahrrad fahren'], ['wollen wir losfahren']],
      exps: ['Ich **habe lange keinen Ausflug gemacht**. (machen → haben)', 'Was **möchtest du machen**?', 'Wir **können Fahrrad fahren**.', 'Wann **wollen wir losfahren**?'] }),
    C({ topic: 'schonmal', src: 'Test L7 · Aufgabe 5', title: '5 Ordnen Sie zu.', q: 'İfadeler: Den Tipp finde ich gut · Ja, super · das finde ich wichtig · nicht so gern · Nein, noch nie',
      code: '◆ Spaß haben beim Lernen – {{1}} (a). Hast du gute Tipps?\n○ Du kannst joggen und Musik auf Deutsch hören.\n◆ Ach nein (b). Ich jogge {{2}} (c).\n○ Hm, hast du schon einmal einen Deutsch-Tag gemacht?\n◆ {{3}} (d). Wie geht das?\n○ Du hörst einen Tag lang nur Musik auf Deutsch.\n◆ {{4}} (e)! Das kann ich machen. {{5}} (f).', blanks: [['das finde ich wichtig'], ['nicht so gern'], ['Nein, noch nie', 'Nein noch nie'], ['Ja, super', 'Ja super'], ['Den Tipp finde ich gut']],
      exps: ['… **das finde ich wichtig**', 'Ich jogge **nicht so gern**', 'schon einmal? → **Nein, noch nie**', '**Ja, super!**', '**Den Tipp finde ich gut.** (Akkusativ)'] })
  ];

  /* ================= Deneme final 1–6 ================= */
  var f1 = [
    D('uhrzeit', 'Hallo Nina, hier ist Paul. Gehen wir am Samstag ins Kino?\nAm Samstag kann ich leider nicht. Aber am Sonntag habe ich Zeit.\nGut, dann am Sonntag. Um halb acht?\nJa, das passt.', 'ym yw ym yw', 'Wann gehen Nina und Paul ins Kino?', ['Am Sonntag um 19.30 Uhr.', 'Am Samstag um 19.30 Uhr.', 'Am Sonntag um 20.30 Uhr.', 'Am Samstag um 20.30 Uhr.'], '**am Sonntag**, **halb acht** = 7.30 / 19.30. Cumartesi Nina’nın vakti yok.'),
    D('perfekt', 'Was hast du am Wochenende gemacht, Eva?\nAm Samstag habe ich lange geschlafen und dann ein Buch gelesen.\nUnd am Sonntag?\nAm Sonntag bin ich mit Freunden gewandert.', 'm w m w', 'Was hat Eva am Sonntag gemacht?', ['Sie ist gewandert.', 'Sie hat lange geschlafen.', 'Sie hat ein Buch gelesen.', 'Sie ist ins Kino gegangen.'], '`Am Sonntag bin ich mit Freunden **gewandert**.` Uyumak ve kitap cumartesi.'),
    T('perfekt', 'Wir ____ gestern Pizza gegessen.', ['haben', 'sind', 'hat', 'habt'], 'essen → **haben**; wir **haben** … gegessen.', { 1: 'essen’de yer değiştirme yok; **sein** olmaz.', 3: '`habt` ihr kişisidir.' }),
    T('seinhaben', 'Am Samstag ____ Jonas nach Hamburg gefahren.', ['ist', 'hat', 'bin', 'haben'], 'fahren → A’dan B’ye hareket → **sein**; Jonas = er → **ist**.', { 1: '`fahren` haben değil **sein** ile.' }),
    T('trennbar', 'Welcher Satz ist richtig?', ['Ich stehe um sechs Uhr auf.', 'Ich aufstehe um sechs Uhr.', 'Ich auf um sechs Uhr stehe.', 'Um sechs Uhr ich stehe auf.'], 'Fiil 2. sırada, önek en sonda: Ich **stehe** um sechs Uhr **auf**.', { 1: 'Çekimli fiilde önek bitişik kalmaz.', 3: 'Zamanla başlayınca: Um sechs Uhr **stehe ich** auf.' }),
    T('akkusativ', 'Ich nehme ____ Salat mit Ei, bitte.', ['den', 'der', 'das', 'die'], 'der Salat, nehmen + Akkusativ → **den** Salat.', { 1: 'Nesne olduğu için der → **den**.' }),
    T('modal', 'Mein Bruder ____ sehr gut kochen.', ['kann', 'kannt', 'können', 'kannst'], 'er → **kann** (‑t yok).', { 1: 'Modal fiillerde er/es/sie **-t almaz**.' }),
    T('zeit', 'Der Kurs ist ____ Montag ____ Freitag.', ['von … bis', 'am … um', 'um … bis', 'von … am'], 'Aralık → **von** Montag **bis** Freitag.'),
    T('uhrzeit', '„Es ist halb neun.“ Wie spät ist es?', ['8.30 Uhr', '9.30 Uhr', '9.15 Uhr', '8.45 Uhr'], '**halb neun** = dokuza yarım var = 8.30.', { 1: '9.30 = halb **zehn**.' }),
    T('doch', 'Hast du keinen Hunger? – ____, ich möchte eine Suppe.', ['Doch', 'Ja', 'Nein', 'Kein'], 'Soruda **keinen** var, cevap olumlu → **Doch**.', { 1: 'Olumsuz soruya olumlu cevap **ja** ile verilmez.' }),
    T('possessiv', 'Frau Klein, wie heißt ____ Tochter?', ['Ihre', 'Ihr', 'deine', 'dein'], 'Resmî (Frau Klein) + die Tochter → **Ihre**.', { 2: '`deine` samimi; Frau + soyad → Sie.' }),
    T('plural', 'Ich brauche drei ____.', ['Äpfel', 'Apfel', 'Apfels', 'Apfeln'], 'der Apfel → die **Äpfel**.'),
    V('vokal', 'Er ____ am Sonntag sehr lange. (schlafen)', 'schläft', 'schlafen: a → ä, er **schläft**.'),
    V('vokal', 'Wann ____ du nach Berlin? (fahren)', 'fährst', 'fahren: a → ä, du **fährst**.'),
    V('trennbar', 'Meine Schwester ____ die Küche auf. (aufräumen)', 'räumt', 'sie **räumt** … auf.'),
    V('trennbar', 'Der Film ____ um acht Uhr an. (anfangen)', 'fängt', 'anfangen: a → ä, er **fängt** … an.'),
    V('modal', '____ ihr Gitarre spielen? (können)', 'Könnt', 'ihr **könnt** (ö geri gelir).'),
    V('modal', 'Ich ____ heute nicht einkaufen. (wollen)', 'will', 'ich **will** (e almaz).'),
    P('perfekt', 'Ich {{1}} am Vormittag Deutsch {{2}}. (lernen)', 'habe', 'gelernt', ['ich **habe**', 'lernen → **gelernt** (ge…t)']),
    P('seinhaben', '{{1}} du gestern ins Kino {{2}}? (gehen)', 'Bist', 'gegangen', ['gehen → sein: du **bist**', 'gehen → **gegangen**']),
    V('partizip', 'Wir haben im Supermarkt Brot und Käse ____. (kaufen)', 'gekauft', 'kaufen → **gekauft**.'),
    V('verben', 'Sara ____ in einem Café. (arbeiten)', 'arbeitet', 'Kök -t → araya e: sie arbeit**e**t.'),
    G('perfekt', 'E-Mail: Mein Samstag', 'Lieber Tom,\nam Samstag {{1}} ich lange geschlafen. Um zehn Uhr habe ich mit meiner Schwester {{2}}. Am Nachmittag {{3}} wir nach Bonn gefahren. Dort haben wir Freunde {{4}} und ein Picknick gemacht. Ich habe {{5}} Salat gegessen und Cola {{6}}. {{7}} sechs Uhr hat es geregnet. Wir sind schnell nach Hause {{8}}. Am Abend haben wir einen Film {{9}}. Und du? Was {{10}} du am Wochenende gemacht?\nViele Grüße\nPaula', [
      [['habe', 'bin', 'hat'], 'schlafen → haben, ich **habe**.'], [['gefrühstückt', 'frühstücken', 'gefrühstücken'], 'Partizip: ge…t → **gefrühstückt**.'], [['sind', 'haben', 'seid'], 'fahren → sein, wir **sind**.'],
      [['getroffen', 'getrefft', 'treffen'], 'treffen → **getroffen** (e → o).'], [['einen', 'ein', 'eine'], 'der Salat, nesne → **einen**.'], [['getrunken', 'getrinkt', 'trinken'], 'trinken → **getrunken** (i → u).'],
      [['Um', 'Am', 'Im'], 'saat → **um**.'], [['gegangen', 'gegeht', 'gehen'], 'gehen → **gegangen**.'], [['gesehen', 'gesieht', 'sehen'], 'sehen → **gesehen**.'], [['hast', 'bist', 'hat'], 'machen → haben, du **hast**.']])
  ];
  var f2 = [
    D('wetter', 'Und jetzt das Wetter für morgen.\nIm Norden regnet es den ganzen Tag. Es sind nur zwölf Grad.\nIm Süden scheint die Sonne. Dort sind es fünfundzwanzig Grad.\nIm Westen ist es bewölkt und windig.', 'w w w w', 'Wie ist das Wetter morgen im Süden?', ['Es ist sonnig und warm.', 'Es regnet und es sind 12 Grad.', 'Es ist bewölkt und windig.', 'Es schneit und es ist kalt.'], '`Im Süden **scheint die Sonne**, fünfundzwanzig Grad.` 12 derece kuzeyde, bulut batıda.'),
    D('akkusativ', 'Guten Tag, was möchten Sie?\nIch nehme den Hamburger mit Pommes, bitte.\nUnd was möchten Sie trinken?\nEinen Orangensaft. Ach nein, lieber einen Kaffee.', 'w m w m', 'Was nimmt der Mann?', ['Einen Hamburger mit Pommes und einen Kaffee.', 'Einen Hamburger mit Pommes und einen Orangensaft.', 'Nur einen Kaffee.', 'Einen Salat und einen Kaffee.'], 'Portakal suyundan vazgeçiyor: `Ach nein, **lieber einen Kaffee**.`'),
    T('partizip', 'Ich habe mit Frau Berg ____.', ['gesprochen', 'gesprecht', 'gesprechen', 'gesprocht'], 'sprechen → **gesprochen** (e → o, ge…en).'),
    T('seinhaben', 'Welcher Satz ist richtig?', ['Wir haben im Klub getanzt.', 'Wir sind im Klub getanzt.', 'Wir haben im Klub tanzen.', 'Wir getanzt haben im Klub.'], 'tanzen → **haben** + getanzt (en sonda).', { 1: 'Dansta A → B hareketi yok; **haben**.' }),
    T('position', 'Am Abend ____.', ['sehe ich fern', 'ich sehe fern', 'ich fernsehe', 'fernsehe ich'], 'Zamanla başlayınca fiil 2. sırada, özne arkasında: Am Abend **sehe ich** fern.'),
    T('akkusativ', 'Hast du ____ Bruder?', ['einen', 'ein', 'eine', 'kein'], 'der Bruder, haben + Akkusativ → **einen**.'),
    T('modal', 'Was ____ du trinken?', ['möchtest', 'möchte', 'möchten', 'möchtet'], 'du **möchtest**.'),
    T('zeit', '____ Winter fahre ich gern Ski.', ['Im', 'Am', 'Um', 'In der'], 'Mevsim → **im** Winter.'),
    T('wetter', 'Heute ist es warm. Es ____ 25 Grad.', ['sind', 'seid', 'macht', 'gibt'], '25 çoğul → Es **sind** 25 Grad.'),
    T('schonmal', 'Bist du schon einmal Ski gefahren? – Nein, ____.', ['noch nie', 'schon oft', 'einmal', 'gestern'], 'Nein ile → **noch nie** (hiç).'),
    T('artikel', 'Das ist ____ Lampe. Das ist ein Stuhl!', ['keine', 'kein', 'nicht', 'keinen'], 'die Lampe, sein’den sonra Nominativ → **keine**.'),
    T('pronomen', 'Der Schrank ist schön. Was kostet ____?', ['er', 'es', 'sie', 'den'], 'der Schrank → **er**.'),
    V('vokal', 'Lara ____ gern Krimis. (lesen)', 'liest', 'lesen: e → ie, sie **liest**.'),
    V('vokal', '____ du einen Kaffee? (nehmen)', 'Nimmst', 'nehmen: du **nimmst** (çift m).'),
    V('trennbar', 'Ich ____ meine Mutter am Sonntag an. (anrufen)', 'rufe', 'ich **rufe** … an.'),
    V('trennbar', 'Tim und Anna ____ im Supermarkt ein. (einkaufen)', 'kaufen', 'sie (onlar) **kaufen** … ein.'),
    V('modal', 'Sofia ____ kein Fleisch essen. (wollen)', 'will', 'sie (tekil) **will** (‑t yok).'),
    V('modal', 'Er ____ heute nicht kommen. (können)', 'kann', 'er **kann**.'),
    P('perfekt', 'Lara {{1}} ein Stück Kuchen {{2}}. (essen)', 'hat', 'gegessen', ['Lara = sie → **hat**', 'essen → **gegessen** (iki g)']),
    P('seinhaben', 'Meine Eltern {{1}} nach Wien {{2}}. (fahren)', 'sind', 'gefahren', ['fahren → sein, onlar **sind**', 'fahren → **gefahren**']),
    V('partizip', 'Hast du gestern Hausaufgaben ____? (machen)', 'gemacht', 'machen → **gemacht**.'),
    V('verben', '____ ihr heute Abend Zeit? (haben)', 'Habt', 'ihr **habt**.'),
    G('trennbar', 'Paul lernt Deutsch', 'Paul kommt {{1}} Polen und wohnt jetzt in Köln. Er {{2}} von Montag bis Freitag in einem Supermarkt. Er {{3}} jeden Tag um sechs Uhr {{4}}. Am Abend {{5}} er einen Deutschkurs. Der Kurs fängt {{6}} halb sieben an. Paul {{7}} schon gut lesen, aber das Schreiben ist schwer. Er {{8}} jeden Tag zehn Vokabeln. Gestern hat er mit Freunden Deutsch {{9}}. Das {{10}} Spaß gemacht!', [
      [['aus', 'in', 'nach'], 'aus + ülke: kommen **aus**.'], [['arbeitet', 'arbeit', 'arbeiten'], 'er arbeit**e**t.'], [['steht', 'stehe', 'aufsteht'], 'auf|stehen: er **steht** … auf.'], [['auf', 'an', 'ein'], 'aufstehen → önek **auf** en sonda.'],
      [['hat', 'habt', 'ist'], 'einen Kurs haben → er **hat**.'], [['um', 'am', 'im'], 'saat → **um** halb sieben.'], [['kann', 'kannt', 'könnt'], 'er **kann** + mastar.'], [['lernt', 'lernst', 'lernen'], 'er **lernt**.'], [['gesprochen', 'gesprecht', 'sprechen'], 'hat … **gesprochen**.'], [['hat', 'ist', 'haben'], 'Das **hat** Spaß gemacht.']])
  ];
  var f3 = [
    D('zeit', 'Stadtbibliothek, guten Tag.\nGuten Tag. Wann ist die Bibliothek geöffnet?\nVon Dienstag bis Freitag von zehn bis achtzehn Uhr und am Samstag von zehn bis vierzehn Uhr.\nUnd am Montag?\nAm Montag ist die Bibliothek geschlossen.', 'w om w om w', 'Wann ist die Bibliothek geschlossen?', ['Am Montag.', 'Am Dienstag.', 'Am Freitag.', 'Am Samstag.'], '`**Am Montag** ist die Bibliothek **geschlossen**.` (geöffnet = açık)'),
    D('freizeit', 'Sag mal, Leon, kannst du Tennis spielen?\nNein, gar nicht. Aber ich kann gut schwimmen.\nSuper! Wollen wir am Freitag schwimmen gehen?\nJa, gern. Um drei?\nUm drei habe ich keine Zeit. Um vier, okay?\nOkay!', 'yw ym yw ym yw ym', 'Was machen die zwei am Freitag?', ['Sie gehen um vier Uhr schwimmen.', 'Sie gehen um drei Uhr schwimmen.', 'Sie spielen um vier Uhr Tennis.', 'Sie spielen um drei Uhr Fußball.'], 'Tenis bilmiyor → schwimmen; saat 3 olmuyor → **um vier**.'),
    T('perfekt', 'Was ____ ihr am Sonntag gemacht?', ['habt', 'haben', 'seid', 'hat'], 'machen → haben; ihr **habt**.'),
    T('partizip', 'Hast du schon einen Kaffee ____?', ['getrunken', 'getrinkt', 'getrunkt', 'getrinken'], 'trinken → **getrunken** (i → u).'),
    T('vokal', 'Nina ____ am Wochenende Freunde.', ['trifft', 'trefft', 'treffe', 'triffst'], 'treffen: e → i, sie **trifft**.', { 1: '`trefft` ihr kişisidir.' }),
    T('trennbar', 'Der Kurs fängt um neun Uhr ____.', ['an', 'auf', 'ein', 'aus'], '**an**fangen → fängt … **an**.'),
    T('akkusativ', 'Das ist ____ Computer. Ich brauche ____ Computer.', ['ein … einen', 'einen … ein', 'ein … ein', 'einen … einen'], 'sein → Nominativ **ein**; brauchen → Akkusativ **einen**.'),
    T('uhrzeit', '10.45 Uhr = Es ist ____.', ['Viertel vor elf', 'Viertel nach elf', 'Viertel vor zehn', 'halb elf'], '11’e çeyrek var → **Viertel vor elf**.'),
    T('doch', 'Trinkst du nicht gern Kaffee? – ____, ich trinke lieber Tee.', ['Nein', 'Doch', 'Ja', 'Gern'], 'Devamı olumsuz anlamda (çayı tercih ediyor) → **Nein**.'),
    T('freizeit', 'Was passt? Gitarre ____', ['spielen', 'fahren', 'treffen', 'gehen'], 'Çalgı ve top oyunu → **spielen**.'),
    T('zahlen', '78 = ____', ['achtundsiebzig', 'siebenundachtzig', 'siebzigundacht', 'achtundsiebzehn'], 'Birler önce: acht-und-**siebzig**.'),
    T('satz', '____ kommen Sie? – Aus Spanien.', ['Woher', 'Wo', 'Wie', 'Wer'], 'Nereden → **Woher**.'),
    V('trennbar', 'Wann ____ du morgen auf? (aufstehen)', 'stehst', 'du **stehst** … auf.'),
    V('trennbar', 'Er ____ jeden Abend fern. (fernsehen)', 'sieht', 'fernsehen: e → ie, er **sieht** … fern.'),
    V('vokal', '____ du gern Fisch? (essen)', 'Isst', 'du **isst**.'),
    V('vokal', 'Ihr ____ immer mit dem Bus. (fahren)', 'fahrt', 'ihr’de ünlü değişmez: **fahrt**.'),
    V('modal', 'Mein Vater ____ einen Tee. (möchten)', 'möchte', 'er **möchte** (‑t yok).'),
    V('modal', '____ du am Samstag mitkommen? (wollen)', 'Willst', 'du **willst**.'),
    P('perfekt', 'Wir {{1}} am Sonntag nichts {{2}}. (machen)', 'haben', 'gemacht', ['wir **haben**', '**gemacht**']),
    P('seinhaben', 'Wann {{1}} Sie nach Deutschland {{2}}? (kommen)', 'sind', 'gekommen', ['kommen → sein, Sie **sind**', '**gekommen**']),
    V('partizip', 'Ich habe eine E-Mail ____. (schreiben)', 'geschrieben', 'schreiben → **geschrieben** (ei → ie).'),
    V('verben', 'Ihr ____ aber gut Deutsch! (sprechen)', 'sprecht', 'ihr **sprecht** (ünlü değişmez).'),
    G('wetter', 'E-Mail von der Insel', 'Liebe Anna,\nwir machen Urlaub auf einer Insel im Norden. Das Wetter ist super: Die Sonne {{1}} und es {{2}} 24 Grad. Nur gestern hat es {{3}}. Am Vormittag {{4}} wir spazieren oder schwimmen. {{5}} Mittag essen wir Fisch. Hier gibt es {{6}} Supermarkt und {{7}} Café. Jan {{8}} jeden Tag Fahrrad. Ich lese lieber und schlafe viel. Morgen {{9}} wir einen Ausflug machen. Was machst du? {{10}} du auch Ferien?\nLiebe Grüße\nMarie', [
      [['scheint', 'schein', 'scheinen'], 'die Sonne **scheint**.'], [['sind', 'seid', 'gibt'], 'es **sind** 24 Grad.'], [['geregnet', 'geregnen', 'regnet'], 'hat es **geregnet**.'], [['gehen', 'geht', 'gegangen'], 'wir **gehen** spazieren.'], [['Am', 'Im', 'Um'], 'gün bölümü → **Am** Mittag.'],
      [['einen', 'ein', 'eine'], 'es gibt + Akkusativ, der Supermarkt → **einen**.'], [['ein', 'einen', 'eine'], 'das Café → **ein**.'], [['fährt', 'fahrt', 'fahre'], 'er **fährt** Fahrrad.'], [['wollen', 'wollt', 'will'], 'wir **wollen** … machen.'], [['Hast', 'Bist', 'Habt'], 'Ferien haben → **Hast** du …?']])
  ];
  var f4 = [
    D('trennbar', 'Wann stehen Sie auf, Frau Huber?\nIch stehe um Viertel nach sechs auf. Dann frühstücke ich.\nUnd wann fangen Sie mit der Arbeit an?\nUm halb acht. Ich arbeite bis vier Uhr.', 'm w m w', 'Wann fängt Frau Huber mit der Arbeit an?', ['Um 7.30 Uhr.', 'Um 6.15 Uhr.', 'Um 8.30 Uhr.', 'Um 16.00 Uhr.'], '**halb acht** = 7.30. 6.15 kalkış saati, 16.00 bitiş.'),
    D('freizeit', 'Hallo Omar! Du sprichst so gut Deutsch. Wie lernst du?\nIch habe einen Kurs gemacht und ich sehe jeden Abend Filme auf Deutsch.\nLiest du auch Zeitungen auf Deutsch?\nNein, das ist noch sehr schwer. Aber ich höre viel Musik.', 'yw ym yw ym', 'Was macht Omar nicht?', ['Er liest keine Zeitungen auf Deutsch.', 'Er hört keine Musik.', 'Er sieht keine Filme auf Deutsch.', 'Er hat keinen Kurs gemacht.'], 'Gazete sorusuna: `Nein, das ist noch sehr schwer.` Gerisini yapıyor.'),
    T('seinhaben', 'Ich ____ gestern bis acht Uhr gearbeitet.', ['habe', 'bin', 'hat', 'ist'], 'arbeiten → **haben**; ich **habe**.'),
    T('perfekt', 'Welcher Satz ist richtig?', ['Gestern habe ich Fußball gespielt.', 'Gestern ich habe Fußball gespielt.', 'Gestern habe ich gespielt Fußball.', 'Gestern ich Fußball gespielt habe.'], 'habe 2. sırada, özne arkasında, Partizip en sonda.'),
    T('partizip', 'Was ist richtig? lesen → ____', ['gelesen', 'gelest', 'geliest', 'gelesten'], 'lesen → **gelesen**.'),
    T('modal', 'Kannst du gut singen? – Nein, ____ nicht.', ['gar', 'sehr', 'gern', 'kein'], '**gar nicht** = hiç.'),
    T('akkusativ', 'Wir haben ____ Hund.', ['keinen', 'kein', 'keine', 'nicht'], 'der Hund, Akkusativ → **keinen**.'),
    T('trennbar', 'Ich möchte heute ____.', ['einkaufen', 'kaufe ein', 'kaufen ein', 'eingekauft'], 'Modal fiille mastar bitişik ve sonda: **einkaufen**.'),
    T('zeit', 'Frau Lenz arbeitet ____ Nacht.', ['in der', 'am', 'im', 'um'], 'Tek istisna: **in der** Nacht.'),
    T('wetter', '„Es ist bewölkt.“ Was gibt es?', ['viele Wolken', 'viel Schnee', 'viel Sonne', 'viel Wind'], 'bewölkt ← die **Wolke** (bulut).'),
    T('wohnung', 'Das Bett ist nicht breit. Es ist ____.', ['schmal', 'hell', 'teuer', 'alt'], 'breit ↔ **schmal**.'),
    T('essen', '____ ein Kilo Tomaten? – 2 Euro 49.', ['Wie viel kostet', 'Wie viele', 'Wer kostet', 'Wo ist'], 'Fiyat sorusu: **Wie viel kostet** …?'),
    V('vokal', 'Maria ____ ihre Freunde im Café. (treffen)', 'trifft', 'sie **trifft**.'),
    V('vokal', '____ ihr die Zeitung? (lesen)', 'Lest', 'ihr **lest** (ünlü değişmez).'),
    V('trennbar', 'Wir ____ heute Abend fern. (fernsehen)', 'sehen', 'wir **sehen** … fern.'),
    V('trennbar', 'Wann ____ die Kurse an? (anfangen)', 'fangen', 'die Kurse = onlar → **fangen** … an.'),
    V('modal', 'Du ____ sehr gut tanzen. (können)', 'kannst', 'du **kannst**.'),
    V('modal', 'Was ____ ihr am Wochenende machen? (wollen)', 'wollt', 'ihr **wollt**.'),
    P('perfekt', 'Ich {{1}} gestern eine Suppe {{2}}. (kochen)', 'habe', 'gekocht', ['ich **habe**', 'kochen → **gekocht**']),
    P('seinhaben', 'Am Samstag {{1}} Lena in den Bergen {{2}}. (wandern)', 'ist', 'gewandert', ['wandern → sein, Lena **ist**', '**gewandert**']),
    V('partizip', 'Habt ihr den Film schon ____? (sehen)', 'gesehen', 'sehen → **gesehen**.'),
    V('vokal', 'Das Wetter ____ mir nicht. (gefallen)', ['gefällt', 'gefaellt'], 'das Wetter = es → **gefällt** (a → ä).'),
    G('akkusativ', 'Im Restaurant', '◆ Guten Tag! Was {{1}} Sie?\n○ Ich nehme {{2}} Salat mit Schinken, bitte.\n◆ Und was trinken Sie?\n○ {{3}} Orangensaft, bitte. Haben Sie auch {{4}} Dessert?\n◆ Ja, heute haben wir Schokoladenkuchen.\n○ Gut, dann nehme ich {{5}} Stück Kuchen.\n◆ {{6}} Sie keinen Kaffee?\n○ {{7}}, gern! Mit Milch, bitte.\n…\n◆ {{8}} das Essen gut geschmeckt?\n○ Ja, sehr gut. Was {{9}} das zusammen?\n◆ 18 Euro 50.\n○ Hier, bitte. Ich {{10}} hier schon oft gegessen und komme gern wieder!', [
      [['möchten', 'möchte', 'möchtet'], 'Sie **möchten**.'], [['den', 'der', 'das'], 'der Salat → Akkusativ **den**.'], [['Einen', 'Ein', 'Eine'], 'der Orangensaft → **einen**.'], [['ein', 'einen', 'eine'], 'das Dessert → **ein**.'], [['ein', 'einen', 'eine'], 'das Stück → **ein**.'],
      [['Möchten', 'Möchtet', 'Möchte'], 'Sie **möchten**.'], [['Doch', 'Ja', 'Nein'], 'Soruda keinen, cevap olumlu → **Doch**.'], [['Hat', 'Ist', 'Haben'], 'das Essen **hat** geschmeckt.'], [['kostet', 'koste', 'kosten'], 'das **kostet**.'], [['habe', 'bin', 'hat'], 'essen → ich **habe** … gegessen.']])
  ];
  var f5 = [
    D('uhrzeit', 'Hallo Sara, hier ist Ben. Ich mache am Freitag eine Party.\nAm Freitag? Da arbeite ich leider bis zehn Uhr.\nKein Problem. Die Party fängt um neun Uhr an. Du kannst auch später kommen.\nGut, dann komme ich um halb elf.', 'ym yw ym yw', 'Wann kommt Sara?', ['Um 22.30 Uhr.', 'Um 21.00 Uhr.', 'Um 22.00 Uhr.', 'Um 23.30 Uhr.'], '**halb elf** = 10.30 / 22.30. 21.00 partinin başlangıcı.'),
    D('wetter', 'Papa, was machen wir morgen? Gehen wir wandern?\nNein, Mia. Morgen regnet es.\nDann gehen wir ins Museum!\nDas Museum ist morgen geschlossen. Wir backen einen Kuchen, okay?\nJa, super!', 'g m g m g', 'Was machen Mia und Papa morgen?', ['Sie backen einen Kuchen.', 'Sie gehen wandern.', 'Sie gehen ins Museum.', 'Sie machen ein Picknick.'], 'Yağmur → yürüyüş yok; müze kapalı → **Kuchen backen**.'),
    T('perfekt', '____ Sie schon gefrühstückt, Herr Lang?', ['Haben', 'Sind', 'Habt', 'Hat'], 'frühstücken → haben; Sie → **Haben**.'),
    T('seinhaben', 'Welches Verb bildet das Perfekt mit „sein“?', ['kommen', 'arbeiten', 'schlafen', 'spielen'], '**kommen** → ist gekommen. Diğerleri haben.'),
    T('schonmal', '____ habe ich in Ankara gewohnt, jetzt wohne ich in Berlin.', ['Früher', 'Morgen', 'Gleich', 'Nie'], '**früher** = eskiden.'),
    T('vokal', 'Du ____ heute müde aus.', ['siehst', 'sehst', 'seht', 'sieht'], 'aussehen: e → ie, du **siehst** … aus.'),
    T('akkusativ', 'Ich lese ____ Krimi auf Deutsch.', ['einen', 'ein', 'eine', 'der'], 'der Krimi, lesen + Akkusativ → **einen**.'),
    T('modal', 'Wollen wir ins Kino ____?', ['gehen', 'geht', 'gegangen', 'gehe'], 'Modal fiille ikinci fiil **mastar**: gehen.'),
    T('position', 'Um acht Uhr ____.', ['frühstückt die Familie', 'die Familie frühstückt', 'die Familie frühstücken', 'frühstücken die Familie'], 'Fiil 2. sırada; die Familie tekil → **frühstückt**.'),
    T('freizeit', 'Gefallen dir Krimis? – ____', ['Ja, sehr.', 'Ja, am Montag.', 'Ja, ich gefalle.', 'Ja, ich bin Krimi.'], 'Kısa cevap: **Ja, sehr.** / Nein, nicht so gut.'),
    T('person', 'Ich bin nicht verheiratet. Ich bin ____.', ['ledig', 'geboren', 'Kinder', 'Familienstand'], '**ledig** = bekar.'),
    T('begruessung', 'Am Telefon. Das Gespräch ist zu Ende. Was sagen Sie?', ['Auf Wiederhören!', 'Auf Wiedersehen!', 'Guten Tag!', 'Guten Appetit!'], 'Telefonda **Auf Wiederhören** (hören = duymak).'),
    V('vokal', 'Der Bus ____ um 8.15 Uhr. (fahren)', 'fährt', 'er **fährt**.'),
    V('vokal', 'Du ____ sehr wenig. (schlafen)', 'schläfst', 'du **schläfst**.'),
    V('trennbar', 'Ich ____ am Samstag nicht auf. (aufräumen)', 'räume', 'ich **räume** … auf.'),
    V('trennbar', 'Wir ____ um neun Uhr los. (losgehen)', 'gehen', 'wir **gehen** … los.'),
    V('modal', '____ du reiten? (können)', 'Kannst', 'du **kannst**.'),
    V('modal', 'Paul ____ Psychologie studieren. (wollen)', 'will', 'er **will**.'),
    P('perfekt', '{{1}} du das Buch schon {{2}}? (lesen)', 'Hast', 'gelesen', ['du **hast**', 'lesen → **gelesen**']),
    P('seinhaben', 'Wir {{1}} am Abend spazieren {{2}}. (gehen)', 'sind', 'gegangen', ['gehen → sein, wir **sind**', '**gegangen**']),
    V('partizip', 'Die Kinder haben den ganzen Tag ____. (spielen)', 'gespielt', 'spielen → **gespielt**.'),
    V('verben', 'Was ____ das Fahrrad? (kosten)', 'kostet', 'Kök -t → kost**e**t.'),
    G('trennbar', 'Ein Tag von Elena', 'Elena arbeitet in einem Kaufhaus und {{1}} zwei Kinder. Sie {{2}} um halb sechs auf und macht das Frühstück. Um sieben Uhr {{3}} die Kinder los. Dann {{4}} Elena mit dem Bus zur Arbeit. Sie arbeitet {{5}} acht bis vierzehn Uhr. Am Nachmittag kauft sie {{6}} und räumt die Wohnung auf. {{7}} Abend kocht sie. Ihr Mann Viktor {{8}} nicht so gut kochen, aber er macht den Salat. Dann sehen sie zusammen {{9}}. Um elf Uhr {{10}} Elena schon.', [
      [['hat', 'habt', 'haben'], 'sie **hat**.'], [['steht', 'stehe', 'stehen'], 'sie **steht** … auf.'], [['gehen', 'geht', 'gehst'], 'die Kinder = onlar → **gehen** … los.'], [['fährt', 'fahrt', 'fahren'], 'fahren: sie **fährt**.'], [['von', 'um', 'am'], '**von** acht bis vierzehn Uhr.'],
      [['ein', 'an', 'auf'], '**ein**|kaufen → kauft … ein.'], [['Am', 'Im', 'Um'], '**Am** Abend.'], [['kann', 'kannst', 'können'], 'er **kann**.'], [['fern', 'auf', 'aus'], '**fern**|sehen → sehen … fern.'], [['schläft', 'schlaft', 'schlafe'], 'schlafen: sie **schläft**.']])
  ];
  var f6 = [
    D('schonmal', 'Herr Yilmaz, sind Sie schon einmal nach Österreich gefahren?\nJa, schon oft. Meine Tochter wohnt in Wien.\nUnd sind Sie dort schon einmal Ski gefahren?\nNein, noch nie. Aber ich bin dort oft gewandert.', 'w om w om', 'Was hat Herr Yilmaz noch nie gemacht?', ['Er ist noch nie Ski gefahren.', 'Er ist noch nie nach Österreich gefahren.', 'Er ist noch nie gewandert.', 'Er hat noch nie eine Reise gemacht.'], 'Kayak sorusuna: `Nein, **noch nie**.` Avusturya’ya sık gitmiş, yürüyüş de yapmış.'),
    D('uhrzeit', 'Guten Tag und willkommen auf dem Schiff.\nUnsere Tour beginnt um zehn Uhr dreißig.\nIm Café gibt es Kaffee, Tee und Kuchen.\nWir wünschen Ihnen viel Spaß!', 'm m m m', 'Wann beginnt die Tour?', ['Um halb elf.', 'Um halb zehn.', 'Um zehn Uhr.', 'Um halb zwölf.'], 'zehn Uhr dreißig = 10.30 = **halb elf**.'),
    T('partizip', 'Ich habe das Handy nicht ____.', ['gefunden', 'gefindet', 'gefinden', 'gefundet'], 'finden → **gefunden** (i → u).'),
    T('perfekt', 'Anna und Tom ____ nach Hause gegangen.', ['sind', 'haben', 'ist', 'seid'], 'gehen → sein; onlar **sind**.'),
    T('akkusativ', 'Ich suche ____ Stuhl.', ['meinen', 'mein', 'meine', 'meiner'], 'der Stuhl, suchen + Akkusativ → **meinen**.'),
    T('trennbar', 'Welche Frage ist richtig?', ['Wann kaufst du ein?', 'Wann einkaufst du?', 'Wann du kaufst ein?', 'Wann kaufst ein du?'], 'W-kelimesi + çekimli fiil + özne + … önek.'),
    T('zeit', 'Wann hast du Kurs? – ____ Dienstag ____ neun Uhr.', ['Am … um', 'Um … am', 'Im … um', 'Am … am'], 'Gün → **am**, saat → **um**.'),
    T('uhrzeit', 'Es ist 11.58 Uhr. Es ist ____ zwölf.', ['kurz vor', 'kurz nach', 'halb', 'Viertel vor'], '12’ye az var → **kurz vor** zwölf.'),
    T('doch', 'Kommst du nicht mit? – ____, ich komme mit!', ['Doch', 'Ja', 'Nein', 'Nicht'], 'Olumsuz soru + olumlu cevap → **Doch**.'),
    T('wetter', 'Im Winter ist es kalt und es ____ oft.', ['schneit', 'Schnee', 'scheint', 'windig'], 'Fiil gerekir: es **schneit**.'),
    T('plural', 'Ich habe zwei ____ gekauft. (das Buch)', ['Bücher', 'Buchs', 'Büche', 'Buchen'], 'das Buch → die **Bücher**.'),
    T('verben', 'Woher ____ ihr?', ['seid', 'sind', 'bist', 'ist'], 'ihr **seid**.'),
    V('vokal', 'Mein Vater ____ gern Auto. (fahren)', 'fährt', 'er **fährt**.'),
    V('vokal', 'Was ____ ihr am Mittag? (essen)', 'esst', 'ihr **esst** (ünlü değişmez).'),
    V('trennbar', '____ du gern fern? (fernsehen)', 'Siehst', 'du **siehst** … fern.'),
    V('trennbar', 'Er ____ jeden Sonntag seine Oma an. (anrufen)', 'ruft', 'er **ruft** … an.'),
    V('modal', '____ wir am Samstag grillen? (wollen)', 'Wollen', 'Öneri: **Wollen** wir …?'),
    V('modal', 'Ich ____ leider nicht kommen. (können)', 'kann', 'ich **kann**.'),
    P('perfekt', 'Gestern {{1}} Tim Freunde {{2}}. (treffen)', 'hat', 'getroffen', ['Tim = er → **hat**', 'treffen → **getroffen**']),
    P('seinhaben', '{{1}} ihr mit dem Auto {{2}}? (kommen)', 'Seid', 'gekommen', ['kommen → sein, ihr **seid**', '**gekommen**']),
    V('partizip', 'Ich habe heute noch keinen Tee ____. (trinken)', 'getrunken', 'trinken → **getrunken**.'),
    V('verben', 'Wie lange ____ du jeden Tag? (arbeiten)', 'arbeitest', 'du arbeit**e**st.'),
    G('modal', 'Luca und Nora', 'Hallo, ich bin Luca. In {{1}} Freizeit mache ich viel Sport. Ich spiele Tennis und {{2}} gern Ski. Meine Freundin Nora {{3}} lieber Bücher. Sie {{4}} auch sehr gut Klavier spielen. {{5}} Sommer möchten wir nach Deutschland {{6}}. Wir {{7}} schon einen Deutschkurs gemacht. Nora hat früher in Berlin {{8}}. Ich bin noch {{9}} nach Berlin gefahren. Habt ihr {{10}} Tipp für uns?', [
      [['der', 'die', 'den'], 'Kalıp: in **der** Freizeit.'], [['fahre', 'fährt', 'spiele'], 'Ski **fahren** → ich fahre.'], [['liest', 'lest', 'lese'], 'lesen: sie **liest**.'], [['kann', 'kannt', 'können'], 'sie **kann**.'], [['Im', 'Am', 'Um'], 'mevsim → **Im** Sommer.'],
      [['fahren', 'gefahren', 'fährt'], 'möchten + mastar → **fahren**.'], [['haben', 'sind', 'hat'], 'machen → wir **haben**.'], [['gewohnt', 'gewohnen', 'wohnt'], 'wohnen → **gewohnt**.'], [['nie', 'nein', 'kein'], 'noch **nie** = hiç.'], [['einen', 'ein', 'eine'], 'der Tipp, Akkusativ → **einen**.']])
  ];

  /* ================= Ek metinler ================= */
  var metin = [
    ['m1', 'Tagebuch: Meine Woche', 'Perfekt: haben / sein ve Partizip', G('perfekt', 'Tagebuch: Meine Woche', 'Montag: Ich bin um sieben Uhr ins Café {{1}} und habe dort {{2}}. Dann {{3}} ich bis vier Uhr gearbeitet.\nDienstag: Am Abend {{4}} meine Schwester gekommen. Wir haben Pizza {{5}} und Tee {{6}}.\nMittwoch: Ich habe lange mit Mama {{7}} und Vokabeln {{8}}.\nDonnerstag: Ich {{9}} mit dem Fahrrad nach Potsdam gefahren. Dort habe ich ein Buch {{10}}.', [
      [['gegangen', 'gegehen', 'geht'], 'bin … **gegangen**.'], [['gefrühstückt', 'gefrühstücken', 'frühstücke'], 'habe … **gefrühstückt**.'], [['habe', 'bin', 'hat'], 'arbeiten → **habe**.'], [['ist', 'hat', 'bin'], 'kommen → sein: sie **ist** gekommen.'], [['gegessen', 'geessen', 'gegesst'], '**gegessen**: iki g.'],
      [['getrunken', 'getrinkt', 'getrunkt'], '**getrunken**.'], [['gesprochen', 'gesprecht', 'gesprocht'], '**gesprochen**.'], [['gelernt', 'gelernen', 'lernt'], '**gelernt**.'], [['bin', 'habe', 'ist'], 'fahren → ich **bin**.'], [['gekauft', 'gekaufen', 'kauft'], '**gekauft**.']])],
    ['m2', 'Chat: Hast du Zeit?', 'am / um / von … bis, buluşma ayarlama', G('zeit', 'Chat: Hast du Zeit?', 'Jana: Hallo Felix! Hast du {{1}} Samstag Zeit?\nFelix: Am Vormittag {{2}} ich. Aber {{3}} drei Uhr habe ich Zeit.\nJana: Super! {{4}} wir ins Museum gehen?\nFelix: Hm, das Museum ist nur {{5}} zehn bis zwei geöffnet.\nJana: Oh. Und {{6}} Abend? Der neue Film {{7}} um Viertel nach acht an.\nFelix: Das {{8}} gut! Kommt Lisa auch?\nJana: Nein, sie hat {{9}} Zeit. Sie arbeitet in {{10}} Nacht.\nFelix: Okay, dann bis Samstag!', [
      [['am', 'um', 'im'], 'gün → **am**.'], [['arbeite', 'arbeitet', 'arbeiten'], 'ich **arbeite**.'], [['um', 'am', 'von'], 'saat → **um**.'], [['Wollen', 'Wollt', 'Willst'], '**Wollen** wir …?'], [['von', 'um', 'am'], '**von** … bis.'], [['am', 'im', 'um'], '**am** Abend.'], [['fängt', 'fangt', 'fange'], 'er **fängt** … an.'], [['passt', 'passe', 'passen'], 'Das **passt** gut.'], [['keine', 'kein', 'nicht'], 'die Zeit → **keine** Zeit.'], [['der', 'die', 'den'], 'in **der** Nacht.']])],
    ['m3', 'Im Supermarkt', 'Akkusativ: den, einen, keinen', G('akkusativ', 'Im Supermarkt', 'Herr Kaya macht heute Abend {{1}} Salat und {{2}} Suppe. Er braucht noch Tomaten, Käse und {{3}} Brot. Im Supermarkt gibt es heute {{4}} Angebot: Ein Kilo Äpfel kostet nur 99 Cent! Herr Kaya nimmt {{5}} Äpfel und {{6}} Käse. „Haben Sie auch {{7}} Kuchen?“, fragt er. „Nein, wir haben heute leider {{8}} Kuchen, aber der Apfelsaft ist sehr gut.“ Herr Kaya nimmt {{9}} Apfelsaft. Zu Hause sieht er: Er hat {{10}} Milch vergessen!', [
      [['einen', 'ein', 'eine'], 'der Salat → **einen**.'], [['eine', 'ein', 'einen'], 'die Suppe → **eine**.'], [['ein', 'einen', 'eine'], 'das Brot → **ein**.'], [['ein', 'einen', 'eine'], 'das Angebot → **ein**.'], [['die', 'den', 'das'], 'çoğul → **die**.'], [['den', 'der', 'das'], 'der Käse → **den**.'], [['einen', 'ein', 'eine'], 'der Kuchen → **einen**.'], [['keinen', 'kein', 'keine'], 'der Kuchen → **keinen**.'], [['den', 'der', 'das'], 'der Apfelsaft → **den**.'], [['die', 'der', 'den'], 'die Milch → **die**.']])],
    ['m4', 'E-Mail an Oma', 'Hava, yönler, mevsimler', G('wetter', 'E-Mail an Oma', 'Hallo Oma,\nhier in Hamburg ist {{1}} Wetter schlecht. Es {{2}} schon drei Tage und es ist sehr {{3}}. Im {{4}} von Deutschland ist es oft so. In München {{5}} die Sonne, sagt Papa. Dort sind es 28 {{6}}! Wir können heute nicht {{7}}. Ich bleibe zu Hause und {{8}} ein Buch. {{9}} Winter gibt es hier oft Schnee. Ich finde {{10}} Schnee toll!\nViele Grüße\nEmma', [
      [['das', 'der', 'die'], '**das** Wetter.'], [['regnet', 'regnen', 'geregnet'], 'es **regnet**.'], [['windig', 'Wind', 'Winter'], 'es ist + sıfat → **windig**.'], [['Norden', 'Süden', 'Osten'], 'Hamburg → im **Norden**.'], [['scheint', 'schneit', 'scheinen'], 'die Sonne **scheint**.'], [['Grad', 'Uhr', 'Euro'], 'sıcaklık → **Grad**.'], [['grillen', 'gegrillt', 'grillt'], 'können + mastar → **grillen**.'], [['lese', 'liest', 'lest'], 'ich **lese**.'], [['Im', 'Am', 'Um'], '**Im** Winter.'], [['den', 'der', 'das'], 'der Schnee, finden + Akkusativ → **den**.']])],
    ['m5', 'Familie Aydin macht Kurse', 'können, wollen, möchte', G('modal', 'Familie Aydin macht Kurse', 'Frau Aydin {{1}} einen Tanzkurs machen. Sie {{2}} schon ein bisschen tanzen, aber nicht so gut. Der Kurs {{3}} am Montag um 19 Uhr an. Herr Aydin tanzt {{4}} gern. Er möchte lieber {{5}} lernen. Die Kinder {{6}} auch einen Kurs machen. „{{7}} wir Klavier spielen lernen?“, fragen sie. „Ja, gern. Aber dann {{8}} ihr jeden Tag, okay?“, sagt Herr Aydin. Jetzt {{9}} die ganze Familie. Lernen {{10}} Spaß!', [
      [['will', 'willt', 'wollt'], 'sie **will** (‑t yok).'], [['kann', 'kannt', 'kannst'], 'sie **kann**.'], [['fängt', 'fangt', 'fangen'], 'der Kurs **fängt** … an.'], [['nicht', 'kein', 'keinen'], '**nicht** gern.'], [['kochen', 'kocht', 'gekocht'], 'möchte … kochen lernen → mastar.'], [['wollen', 'will', 'wollt'], 'onlar **wollen**.'], [['Können', 'Könnt', 'Kann'], '**Können** wir …?'], [['übt', 'übst', 'üben'], 'ihr **übt**.'], [['lernt', 'lernen', 'lernst'], 'die Familie tekil → **lernt**.'], [['macht', 'hat', 'ist'], 'Kalıp: Spaß **machen**.']])],
    ['m6', 'Selin stellt sich vor', 'Lektion 1–4 tekrarı', G('verben', 'Selin stellt sich vor', 'Hallo! Ich {{1}} Selin und komme aus {{2}} Türkei. Ich wohne {{3}} Hannover. Meine Wohnung {{4}} drei Zimmer. {{5}} Küche ist klein, aber hell. Das Sofa ist neu. {{6}} ist blau und sehr modern. {{7}} Bruder heißt Deniz. Er {{8}} Türkisch, Deutsch und Englisch. Wir haben {{9}} Auto, aber zwei {{10}}.', [
      [['heiße', 'heißt', 'heißen'], 'ich **heiße**.'], [['der', 'die', 'den'], 'aus **der** Türkei.'], [['in', 'aus', 'nach'], 'wohnen **in**.'], [['hat', 'habt', 'ist'], 'die Wohnung **hat**.'], [['Die', 'Der', 'Das'], '**die** Küche.'], [['Es', 'Er', 'Sie'], 'das Sofa → **es**.'], [['Mein', 'Meine', 'Meinen'], 'der Bruder, özne → **mein**.'], [['spricht', 'sprecht', 'spreche'], 'er **spricht**.'], [['kein', 'keinen', 'keine'], 'das Auto → **kein**.'], [['Fahrräder', 'Fahrrads', 'Fahrrade'], 'das Fahrrad → die **Fahrräder**.']])]
  ];

  /* ================= Konu testleri için ek sorular ================= */
  var DZ = 'Kelimelerden cümle kur.';
  var ek = {
    perfekt: [
      T('perfekt', 'Ich ____ gestern ein Buch gelesen.', ['habe', 'bin', 'hat', 'haben'], 'lesen → haben; ich **habe**.'),
      T('perfekt', 'Perfekt cümlesinde Partizip II nerede durur?', ['Cümlenin en sonunda', '2. sırada', 'Cümlenin başında', 'Özneden hemen önce'], 'haben / sein 2. sırada, **Partizip en sonda**.'),
      E('perfekt', DZ, '(habe – gemacht – ich – Hausaufgaben)  →  Ich ____.', 'habe Hausaufgaben gemacht', 'Ich **habe** Hausaufgaben **gemacht**.'),
      E('perfekt', DZ, '(Tennis – hast – gespielt – du)  →  ____?', 'Hast du Tennis gespielt', 'Evet/hayır sorusu: yardımcı fiil başta: **Hast du** Tennis gespielt?'),
      T('perfekt', 'Welcher Satz ist richtig?', ['Ich habe nicht gut geschlafen.', 'Ich nicht habe gut geschlafen.', 'Ich habe geschlafen nicht gut.', 'Ich bin nicht gut geschlafen.'], 'nicht, Partizip’ten önce; schlafen → haben.'),
      T('perfekt', 'Was hast du gestern gemacht? – ____', ['Ich habe einen Film gesehen.', 'Ich sehe einen Film.', 'Ich will einen Film sehen.', 'Ich habe einen Film sehen.'], 'Perfekt soruya Perfekt cevap: habe … **gesehen**.')
    ],
    partizip: [
      E('partizip', 'Partizip II yaz.', 'spielen → ____', 'gespielt', 'ge + spiel + t = **gespielt**.'),
      E('partizip', 'Partizip II yaz.', 'essen → ____', 'gegessen', '**gegessen** (ge + g + essen).'),
      E('partizip', 'Partizip II yaz.', 'schreiben → ____', 'geschrieben', 'ei → ie: **geschrieben**.'),
      E('partizip', 'Partizip II yaz.', 'arbeiten → ____', 'gearbeitet', 'Kök -t → ge**arbeitet**.'),
      E('partizip', 'Partizip II yaz.', 'treffen → ____', 'getroffen', 'e → o: **getroffen**.'),
      T('partizip', 'Welches Partizip ist falsch?', ['geschlaft', 'gelernt', 'gelesen', 'gekommen'], 'schlafen → **geschlafen**.'),
      T('partizip', 'Hangi fiilin Partizip’i **-t** ile biter?', ['lernen', 'sprechen', 'finden', 'lesen'], 'lernen düzenli → **gelernt**. Diğerleri: gesprochen, gefunden, gelesen.')
    ],
    seinhaben: [
      T('seinhaben', 'Er ____ mit dem Bus gekommen.', ['ist', 'hat', 'bin', 'haben'], 'kommen → **sein**; er **ist**.'),
      T('seinhaben', 'Welches Verb bildet das Perfekt mit „haben“?', ['schlafen', 'gehen', 'fahren', 'kommen'], 'schlafen → **hat** geschlafen. Diğer üçü sein.'),
      T('seinhaben', 'Meine Freunde ____ nach Italien gefahren.', ['sind', 'haben', 'ist', 'seid'], 'fahren → sein; onlar **sind**.'),
      E('seinhaben', 'haben / sein fiilini çek.', 'Ich ____ Kaffee getrunken.', 'habe', 'trinken → **haben**.'),
      E('seinhaben', 'haben / sein fiilini çek.', 'Wir ____ gestern ins Theater gegangen.', 'sind', 'gehen → **sein**; wir sind.'),
      T('seinhaben', 'Welcher Satz ist falsch?', ['Ich habe nach Berlin gefahren.', 'Ich bin ins Kino gegangen.', 'Ich habe Tennis gespielt.', 'Ich habe gut geschlafen.'], 'fahren → Ich **bin** nach Berlin gefahren.')
    ],
    schonmal: [
      T('schonmal', 'Hast du schon einmal Klavier gespielt? – ____', ['Ja, schon oft.', 'Ja, noch nie.', 'Nein, schon oft.', 'Doch, noch nie.'], 'Ja + **schon oft / einmal**; Nein + **noch nie**.'),
      T('schonmal', '„gestern“ ne demek?', ['dün', 'yarın', 'bugün', 'eskiden'], 'gestern = **dün**, heute = bugün, morgen = yarın, früher = eskiden.'),
      E('schonmal', 'Hiç oynamadım.', 'Ich habe noch ____ Tennis gespielt.', 'nie', '**noch nie** = hiç.'),
      T('schonmal', '„öfter“ ne demek?', ['birkaç kez, sıkça', 'hiç', 'bir kez', 'dün'], 'oft = sık, **öfter** = birkaç kez / sıkça, einmal = bir kez, nie = hiç.'),
      T('schonmal', 'Uzun zamandır dans etmedim. = Ich habe ____ nicht getanzt.', ['lange', 'gestern', 'einmal', 'früher'], '**lange nicht** = uzun zamandır … -medim.'),
      T('schonmal', 'Welche Antwort passt? „Bist du schon einmal geritten?“', ['Ja, einmal.', 'Ja, morgen.', 'Um acht Uhr.', 'Nein, lieber Tee.'], 'Kaç kez: **einmal**, zweimal, schon oft.')
    ],
    trennbar: [
      T('trennbar', 'Ich ____ am Samstag das Zimmer ____.', ['räume … auf', 'aufräume … –', 'räume … ein', 'stehe … auf'], 'auf|räumen → **räume** … **auf**.'),
      T('trennbar', 'Kannst du bitte Mama ____?', ['anrufen', 'rufst an', 'rufen an', 'anrufst'], 'Modal fiille bitişik mastar: **anrufen**.'),
      E('trennbar', DZ, '(ein – kauft – am Freitag – Tim)  →  Tim ____.', 'kauft am Freitag ein', 'Tim **kauft** am Freitag **ein**.'),
      T('trennbar', 'Hangisi ayrılan fiil DEĞİL?', ['frühstücken', 'aufstehen', 'anrufen', 'einkaufen'], '`Er **frühstückt**.` Ayrılmaz.'),
      E('trennbar', 'Öneki yaz.', 'Er sieht am Abend ____. (fernsehen)', 'fern', '**fern**|sehen.'),
      E('trennbar', 'Öneki yaz.', 'Wann geht ihr ____? (losgehen)', 'los', '**los**|gehen.')
    ],
    vokal: [
      T('vokal', 'Tim ____ den Hamburger.', ['nimmt', 'nehmt', 'nimt', 'nehmst'], 'er **nimmt** (çift m).'),
      T('vokal', 'Wann ____ ihr nach Köln?', ['fahrt', 'fährt', 'fahren', 'fährst'], 'ihr’de ünlü değişmez: **fahrt**.'),
      V('vokal', 'Was ____ du gern? (lesen)', 'liest', 'du **liest**.'),
      V('vokal', 'Lena ____ vier Sprachen. (sprechen)', 'spricht', 'sie **spricht**.'),
      V('vokal', 'Tim ____ immer das Handy. (vergessen)', 'vergisst', 'er **vergisst**.'),
      T('vokal', 'Hangi kişide ünlü DEĞİŞMEZ?', ['ihr', 'du', 'er', 'sie (tekil)'], 'Yalnız du ve er/es/sie değişir: ihr **schlaft**, ihr **lest**.')
    ],
    modal: [
      T('modal', 'Lara ____ heute nicht arbeiten.', ['will', 'willt', 'wollt', 'wollen'], 'sie (tekil) **will**.'),
      V('modal', 'Ihr ____ schon gut Deutsch sprechen. (können)', 'könnt', 'ihr **könnt**.'),
      E('modal', DZ, '(kann – ich – schwimmen – gut)  →  Ich ____.', 'kann gut schwimmen', 'Ich **kann** gut **schwimmen**.'),
      T('modal', 'Möchtest du einen Tee? – ____', ['Nein danke, lieber einen Kaffee.', 'Ja, am Montag.', 'Nein, noch nie.', 'Ja, ich heiße Tee.'], '**lieber** = tercihen.'),
      T('modal', 'Hiç dans edemem. = Ich kann ____ tanzen.', ['gar nicht', 'sehr gut', 'ein bisschen', 'nicht so gut'], '**gar nicht** = hiç.'),
      E('modal', DZ, '(wir – machen – wollen – einen Ausflug)  →  ____?', 'Wollen wir einen Ausflug machen', 'Öneri: **Wollen wir** einen Ausflug **machen**?')
    ],
    akkusativ: [
      E('akkusativ', 'ein / eine / einen yaz.', 'Ich brauche ____ Tisch.', 'einen', 'der Tisch → **einen**.'),
      E('akkusativ', 'kein / keine / keinen yaz.', 'Sie haben ____ Kinder.', 'keine', 'Çoğul → **keine**.'),
      E('akkusativ', 'der / den yaz.', 'Wo ist ____ Käse?', 'der', 'Özne → Nominativ **der** Käse.'),
      E('akkusativ', 'der / den yaz.', 'Ich nehme ____ Käse.', 'den', 'Nesne → **den** Käse.'),
      T('akkusativ', 'Hier gibt es ____ Supermarkt.', ['einen', 'ein', 'eine', 'der'], 'es gibt + Akkusativ, der Supermarkt → **einen**.'),
      T('akkusativ', 'Welcher Satz ist richtig?', ['Das ist ein Hund.', 'Das ist einen Hund.', 'Ich habe ein Hund.', 'Ich habe eine Hund.'], 'sein → Nominativ: **ein** Hund. (Ich habe **einen** Hund.)'),
      T('akkusativ', 'Akkusativ’de hangi cinsin artikeli değişir?', ['maskulin (der)', 'feminin (die)', 'neutral (das)', 'çoğul (die)'], 'Yalnız **der → den**.')
    ],
    position: [
      T('position', 'Am Sonntag ____ lange.', ['schlafe ich', 'ich schlafe', 'schlafen ich', 'ich schlafen'], 'Am Sonntag **schlafe ich** lange.'),
      E('position', DZ, '(geht – ins Kino – er – am Freitag)  →  Am Freitag ____.', 'geht er ins Kino', 'Am Freitag **geht er** ins Kino.'),
      E('position', DZ, '(Tim – Fußball – spielt – am Abend)  →  Am Abend ____.', 'spielt Tim Fußball', 'Am Abend **spielt Tim** Fußball.'),
      T('position', 'Welcher Satz ist richtig?', ['Heute kaufe ich nicht ein.', 'Heute ich kaufe nicht ein.', 'Heute einkaufe ich nicht.', 'Heute ich einkaufe nicht.'], 'Heute (1) **kaufe** (2) ich …'),
      T('position', 'Am Morgen trinke ich Kaffee. = Ich ____.', ['trinke am Morgen Kaffee', 'am Morgen trinke Kaffee', 'Kaffee trinke am Morgen', 'am Morgen Kaffee trinke'], 'Ich **trinke** …: fiil yine 2. sırada.'),
      E('position', DZ, '(hat – gearbeitet – Lara – gestern)  →  Gestern ____.', 'hat Lara gearbeitet', 'Gestern **hat Lara gearbeitet**.')
    ],
    uhrzeit: [
      T('uhrzeit', '7.30 Uhr = ____', ['halb acht', 'halb sieben', 'Viertel vor acht', 'halb neun'], '8’e yarım var → **halb acht**.'),
      T('uhrzeit', '„Viertel nach drei“ = ____', ['3.15 Uhr', '2.45 Uhr', '3.45 Uhr', '3.04 Uhr'], 'nach = geçiyor → **3.15**.'),
      T('uhrzeit', '„fünf vor halb zwei“ = ____', ['1.25 Uhr', '1.35 Uhr', '2.25 Uhr', '1.55 Uhr'], 'halb zwei = 1.30, beş var → **1.25**.'),
      T('uhrzeit', '19.45 Uhr, resmî okunuş:', ['neunzehn Uhr fünfundvierzig', 'Viertel vor acht', 'neun Uhr fünfundvierzig', 'neunzehn Uhr vierundfünfzig'], 'Resmî dilde 24 saat + dakika: **neunzehn Uhr fünfundvierzig**. (Günlük: Viertel vor acht)'),
      E('uhrzeit', 'Rakamla yaz (ör. 8.15).', '„halb sieben“ am Morgen = ____ Uhr', ['6.30', '6:30', '06.30', '06:30'], 'halb sieben = **6.30**.'),
      T('uhrzeit', 'Es ist ____ zehn Uhr. Ich habe noch viel Zeit.', ['erst', 'schon', 'bis', 'halb'], '**erst** = daha (erken). schon = o kadar oldu.')
    ],
    zeit: [
      T('zeit', '____ Wochenende schlafe ich lange.', ['Am', 'Im', 'Um', 'In der'], '**am** Wochenende.'),
      E('zeit', 'Edatı yaz.', 'Das Museum ist ____ Montag geschlossen.', 'am', 'gün → **am**.'),
      E('zeit', 'Edatı yaz.', 'Ich stehe ____ halb sieben auf.', 'um', 'saat → **um**.'),
      T('zeit', 'Er arbeitet ____ neun ____ fünf.', ['von … bis', 'um … am', 'am … bis', 'im … um'], 'Aralık: **von** neun **bis** fünf.'),
      T('zeit', 'Welcher Tag kommt nach Mittwoch?', ['Donnerstag', 'Dienstag', 'Freitag', 'Montag'], 'Montag, Dienstag, Mittwoch, **Donnerstag**, Freitag …'),
      T('zeit', 'Hangisi YANLIŞ?', ['am Nacht', 'am Abend', 'im Sommer', 'um acht'], '**in der** Nacht.')
    ],
    doch: [
      T('doch', 'Möchtest du keinen Kuchen? – ____, sehr gern!', ['Doch', 'Ja', 'Nein', 'Kein'], 'keinen + olumlu cevap → **Doch**.'),
      T('doch', 'Hast du einen Bruder? – ____, er heißt Ali.', ['Ja', 'Doch', 'Nein', 'Nicht'], 'Soruda olumsuzluk yok → **Ja**.'),
      T('doch', 'Hast du kein Auto? – ____, ich fahre Fahrrad.', ['Nein', 'Doch', 'Ja', 'Kein'], 'Arabası yok → **Nein**.'),
      E('doch', 'ja / nein / doch yaz.', 'Sprichst du nicht Deutsch? – ____, ein bisschen.', 'Doch', 'Olumsuz soru, olumlu cevap → **Doch**.'),
      E('doch', 'ja / nein / doch yaz.', 'Ist das Museum heute nicht geöffnet? – ____, es ist geschlossen.', 'Nein', 'Kapalı → **Nein**.')
    ],
    wetter: [
      T('wetter', 'Im Sommer ____ oft die Sonne.', ['scheint', 'regnet', 'schneit', 'ist'], 'die Sonne **scheint**.'),
      E('wetter', 'Fiili yaz (der Regen).', 'Ich bleibe zu Hause. Es ____.', 'regnet', 'der Regen → es **regnet**.'),
      T('wetter', '„rüzgârlı“ = ____', ['windig', 'sonnig', 'bewölkt', 'warm'], 'der Wind → **windig**.'),
      T('wetter', 'Hamburg liegt ____ von Deutschland.', ['im Norden', 'am Norden', 'in Norden', 'um Norden'], 'Yön → **im** Norden.'),
      T('wetter', 'Welche Jahreszeit kommt nach dem Winter?', ['der Frühling', 'der Herbst', 'der Sommer', 'der Montag'], 'Winter → **Frühling** → Sommer → Herbst.'),
      T('wetter', '−5 °C = ____', ['minus fünf Grad', 'fünf minus Grad', 'Grad minus fünf', 'fünf Grad heiß'], '**minus** fünf Grad.')
    ],
    freizeit: [
      T('freizeit', 'Was passt? Fahrrad ____', ['fahren', 'spielen', 'machen', 'treffen'], 'Fahrrad / Ski / Auto **fahren**.'),
      T('freizeit', 'Wollen wir heute grillen? – ____', ['Gute Idee!', 'Nein, noch nie.', 'Ja, gestern.', 'Im Norden.'], 'Öneriye kabul: **Gute Idee! / Ja, gern.**'),
      T('freizeit', 'Ich trinke nicht gern Kaffee. Ich trinke ____ Tee.', ['lieber', 'sehr', 'gut', 'gleich'], '**lieber** = daha çok severek.'),
      T('freizeit', 'Hangisi spor DEĞİL?', ['lesen', 'schwimmen', 'joggen', 'Tennis spielen'], 'lesen = okumak.'),
      E('freizeit', 'Kelimeyi yaz (eğlence).', 'Lesen macht ____!', ['Spaß', 'Spass'], 'Spaß machen = eğlenceli olmak.'),
      T('freizeit', 'Was sind deine Hobbys? – ____', ['Kochen und Wandern.', 'Am Montag um acht.', 'Ja, sehr gut.', 'Im Norden.'], 'İsim olarak kullanılan fiil büyük harf: **K**ochen, **W**andern.')
    ]
  };

  /* ================= Listeye ekleme ================= */
  var FIN = [f1, f2, f3, f4, f5, f6];
  window.EXAMS = [
    { id: 'tl5', group: 'hoca', mode: 'practice', featured: true, title: 'Test Lektion 5', desc: 'AB s. 61 · gün bölümleri, saat, ayrılan fiiller, am/um/von–bis', questions: tl5 },
    { id: 'tl6', group: 'hoca', mode: 'practice', featured: true, title: 'Test Lektion 6', desc: 'AB s. 73 · hava, hobiler, Akkusativ, ja/nein/doch', questions: tl6 },
    { id: 'tl7', group: 'hoca', mode: 'practice', featured: true, title: 'Test Lektion 7', desc: 'AB s. 84 · können/wollen, Perfekt, cümle kurma', questions: tl7 }
  ].concat(window.EXAMS || []);
  FIN.forEach(function (qs, i) {
    window.EXAMS.push({ id: 'final' + (i + 1), group: 'final', title: 'Deneme final ' + (i + 1), desc: '2 dinleme · 10 test · 10 fiil çekimi · 1 metin (10 boşluk)', questions: qs });
  });
  metin.forEach(function (m) { window.EXAMS.push({ id: m[0], group: 'metin', mode: 'practice', title: m[1], desc: m[2] + ' · 10 boşluk', questions: [m[3]] }); });

  /* ß içeren cevaba "ss" yazımı da kabul */
  function ss(l) { l.slice().forEach(function (x) { if (x.indexOf('ß') >= 0) l.push(x.replace(/ß/g, 'ss')); }); }
  window.EXAMS.concat(Object.keys(ek).map(function (k) { return { questions: ek[k] }; })).forEach(function (e) { e.questions.forEach(function (q) { if (q.ans) ss(q.ans); if (q.blanks) q.blanks.forEach(function (b) { ss(b.ans); }); }); });

  var TQ = window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  Object.keys(ek).forEach(function (k) { TQ[k] = (TQ[k] || []).concat(ek[k]); });
  FIN.forEach(function (qs) { qs.forEach(function (q) { if (q.type !== 'cloze' && TQ[q.topic]) TQ[q.topic].push(q); }); });
})();
