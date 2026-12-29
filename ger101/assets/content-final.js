/* Final konuları: Schritte international Neu 1, Lektion 5–7 (vize sonrası). content.js'ten sonra yüklenir ve konuları başa ekler.
   Kurallar kitabın Grammatikübersicht'inden; örnek cümleler bizim. Blok tipleri app.js renderBlock'ta (klammer: fiil parantezi tablosu). */
(function () {
  var F = [
    {
      id: 'perfekt', title: 'Perfekt: geçmiş zaman (kuruluş)', src: 'Lektion 7 (C, D) · Grammatikübersicht “Perfekt” · Test Lektion 7/3',
      blocks: [
        { t: 'p', text: '**Ne işe yarar?** Olmuş bitmiş bir şeyi anlatır: yaptım, gittim, yedim. İki parçası var: **haben / sein** (2. sırada, çekilir) + **Partizip II** (cümlenin **en sonunda**, hiç değişmez).' },
        { t: 'klammer', head: ['1', 'haben / sein', 'orta', 'Partizip II (en son)'], rows: [
          ['Ich', 'habe', 'gestern Tennis', 'gespielt'],
          ['Lara', 'hat', 'eine Suppe', 'gekocht'],
          ['Wir', 'sind', 'am Sonntag nach Köln', 'gefahren'],
          ['Gestern', 'habe', 'ich lange', 'geschlafen'],
          ['Was', 'hast', 'du am Wochenende', 'gemacht'],
          ['', 'Hast', 'du schon', 'gegessen']
        ] },
        { t: 'p', text: '**Yardımcı fiiller çekilir**, Partizip sabit kalır:' },
        { t: 'table', head: ['', '`haben`', 'örnek', '`sein`', 'örnek'], rows: [
          ['ich', '**habe**', 'ich habe gelernt', '**bin**', 'ich bin gegangen'],
          ['du', '**hast**', 'du hast gelernt', '**bist**', 'du bist gegangen'],
          ['er / es / sie', '**hat**', 'er hat gelernt', '**ist**', 'sie ist gegangen'],
          ['wir', '**haben**', 'wir haben gelernt', '**sind**', 'wir sind gegangen'],
          ['ihr', '**habt**', 'ihr habt gelernt', '**seid**', 'ihr seid gegangen'],
          ['sie / Sie', '**haben**', 'sie haben gelernt', '**sind**', 'Sie sind gegangen']
        ] },
        { t: 'ul', items: [
          '**Olumsuz:** `nicht` / `kein` Partizip’ten önce: `Ich habe nicht geschlafen.` · `Ich habe keinen Kuchen gegessen.`',
          '**W-sorusu:** `Wo hast du gewohnt?` · **Evet/hayır sorusu:** yardımcı fiil başa: `Bist du mit dem Auto gekommen?`'
        ] },
        { t: 'trap', text: 'Partizip’i ortaya koyma: `Ich habe gespielt Tennis.` YANLIŞ → `Ich habe Tennis **gespielt**.`' },
        { t: 'tip', text: 'Boşluk ikinci sıradaysa **haben / sein** çekimi, cümlenin sonundaysa **Partizip II** ister. Önce boşluğun yerine bak.' }
      ]
    },
    {
      id: 'partizip', title: 'Partizip II: ge…t ve ge…en', src: 'Lektion 7 (C, D) · Grammatikübersicht “Perfekt” · Çekimler sekmesindeki tam liste',
      blocks: [
        { t: 'p', text: 'İki kalıp var. Düzenli fiiller **ge + kök + t**, düzensizler **ge + (değişen kök) + en**.' },
        { t: 'table', head: ['ge … **t** (düzenli)', '', 'ge … **en** (ezber)', ''], rows: [
          ['machen', 'ge**mach**t', 'essen', 'ge**gess**en'],
          ['kaufen', 'ge**kauf**t', 'lesen', 'ge**les**en'],
          ['spielen', 'ge**spiel**t', 'schlafen', 'ge**schlaf**en'],
          ['lernen', 'ge**lern**t', 'sehen', 'ge**seh**en'],
          ['kochen', 'ge**koch**t', 'treffen', 'ge**troff**en (e → o)'],
          ['hören', 'ge**hör**t', 'sprechen', 'ge**sproch**en (e → o)'],
          ['tanzen', 'ge**tanz**t', 'finden', 'ge**fund**en (i → u)'],
          ['üben', 'ge**üb**t', 'trinken', 'ge**trunk**en (i → u)'],
          ['frühstücken', 'ge**frühstück**t', 'schreiben', 'ge**schrieb**en (ei → ie)'],
          ['grillen', 'ge**grill**t', 'gehen (sein)', 'ge**gang**en'],
          ['suchen · sagen · leben', 'gesucht · gesagt · gelebt', 'fahren · kommen (sein)', 'gefahren · gekommen']
        ] },
        { t: 'ul', items: [
          'Kök **-t / -d** ile (ya da regnen, zeichnen gibi) bitiyorsa araya **-e-**: `gearbeit**e**t`, `gekost**e**t`, `geregn**e**t`, `gezeichn**e**t`.',
          '`haben` → **gehabt**.',
          'Ayrılan fiilde **ge araya** girer: `kennen|lernen` → kennen**ge**lernt, `auf|räumen` → auf**ge**räumt, `ein|kaufen` → ein**ge**kauft, `auf|stehen` → auf**ge**standen.',
          '**-ieren** ile bitenler **ge- almaz**: `telefoniert`, `fotografiert`, `studiert`, `probiert`.',
          '**be- / ver-** ile başlayanlar da **ge- almaz**: `bezahlt`, `vermietet`, `vergessen`, `begonnen`.'
        ] },
        { t: 'trap', text: '`ge**g**essen` (iki g), `getr**u**nken`, `gef**u**nden`, `gesch**rie**ben`: ünlüsü değişenler en sık kaçan noktalar.' },
        { t: 'low', text: 'Kitap Lektion 7’de yalnızca basit ge…t / ge…en biçimlerini öğretiyor. Ayrılan, -ieren ve be-/ver- kuralları sonraki kitapların konusu; soruda görürsen şaşırma diye burada.' }
      ]
    },
    {
      id: 'seinhaben', title: 'Perfekt: haben mi, sein mı?', src: 'Lektion 7 (D) · Grammatikübersicht “Perfekt mit sein” · Test Lektion 7/3',
      blocks: [
        { t: 'p', text: '**Bir yerden bir yere hareket** (A → B) varsa **sein**. Geri kalan neredeyse her şey **haben**.' },
        { t: 'table', head: ['**sein** ile', 'örnek', '**haben** ile', 'örnek'], rows: [
          ['gehen → gegangen', 'Ich **bin** ins Kino gegangen.', 'machen → gemacht', 'Ich **habe** Sport gemacht.'],
          ['fahren → gefahren', 'Er **ist** Fahrrad gefahren.', 'schlafen → geschlafen', 'Er **hat** lange geschlafen.'],
          ['kommen → gekommen', 'Sie **sind** aus Polen gekommen.', 'arbeiten → gearbeitet', 'Sie **hat** viel gearbeitet.'],
          ['wandern → gewandert', 'Wir **sind** in den Bergen gewandert.', 'essen / trinken', 'Wir **haben** Pizza gegessen.'],
          ['spazieren gehen', 'Wir **sind** spazieren gegangen.', 'lesen / schreiben', 'Ich **habe** ein Buch gelesen.']
        ] },
        { t: 'ul', items: [
          'Kitaptaki sein’li üç temel fiil: **gehen, fahren, kommen**. Bunları kesin ezberle.',
          'Hareket olmasa da sein alanlar: `bleiben` → ist geblieben, `aufstehen` → ist aufgestanden.'
        ] },
        { t: 'trap', text: '`tanzen, arbeiten, spielen, grillen` hareketli görünür ama yer değiştirme yoktur → **haben**: `Wir **haben** getanzt.`' },
        { t: 'trap', text: '`Ich **bin** Fahrrad gefahren.` ama `Ich **habe** Fußball gespielt.` İkisi de spor; fark, fiilin fahren / spielen olması.' }
      ]
    },
    {
      id: 'schonmal', title: 'gestern, früher, schon einmal, noch nie', src: 'Lektion 7 (C, D, E) · Test Lektion 7/4, 7/5',
      blocks: [
        { t: 'table', head: ['Kelime', 'Anlamı', 'Örnek'], rows: [
          ['`gestern`', 'dün', '`Gestern habe ich gelernt.`'],
          ['`früher`', 'eskiden', '`Früher habe ich oft Tennis gespielt.`'],
          ['`am Wochenende` · `letzte Woche`', 'hafta sonu · geçen hafta', '`Am Wochenende sind wir gewandert.`'],
          ['`schon einmal` / `schon mal`', 'daha önce (hiç) (soruda)', '`Bist du schon einmal Ski gefahren?`'],
          ['`einmal` · `zweimal`', 'bir kez · iki kez', '`Ja, einmal.`'],
          ['`(schon) oft` · `öfter`', 'sık sık · birkaç kez', '`Ja, schon oft.`'],
          ['`noch nie`', 'hiç (…medim)', '`Nein, noch nie.`'],
          ['`lange nicht` · `lange kein-`', 'uzun zamandır … -medi', '`Ich habe lange nicht getanzt.`']
        ] },
        { t: 'tip', text: '„Hast du schon einmal …?“ sorusuna cevap: **Ja, schon oft / einmal** ya da **Nein, noch nie**.' },
        { t: 'trap', text: '`noch nie` zaten olumsuz: `Ich habe **noch nie** Klavier gespielt.` Yanına ayrıca nicht gelmez.' }
      ]
    },
    {
      id: 'trennbar', title: 'Ayrılan fiiller (trennbare Verben)', src: 'Lektion 5 (A) · Grammatikübersicht “Trennbare Verben” · Test Lektion 5/3',
      blocks: [
        { t: 'p', text: 'Fiil 2. sırada çekilir, **önek cümlenin sonuna** gider. Mastarda ve modal fiille birlikte ise **bitişik** yazılır.' },
        { t: 'klammer', head: ['1', 'fiil', 'orta', 'önek (en son)'], rows: [
          ['Ich', 'stehe', 'um sieben Uhr', 'auf'],
          ['Lara', 'räumt', 'die Küche', 'auf'],
          ['Am Freitag', 'kaufen', 'wir im Supermarkt', 'ein'],
          ['Wann', 'fängt', 'der Kurs', 'an'],
          ['', 'Rufst', 'du heute Abend deine Eltern', 'an'],
          ['Er', 'sieht', 'am Abend', 'fern']
        ] },
        { t: 'table', head: ['Fiil', 'Anlamı', 'er / es / sie'], rows: [
          ['auf|stehen', 'kalkmak', 'steht … auf'],
          ['auf|räumen', 'toplamak', 'räumt … auf'],
          ['ein|kaufen', 'alışveriş yapmak', 'kauft … ein'],
          ['an|rufen', 'telefonla aramak', 'ruft … an'],
          ['an|fangen', 'başlamak', 'f**ä**ngt … an'],
          ['fern|sehen', 'televizyon izlemek', 's**ie**ht … fern'],
          ['kennen|lernen', 'tanışmak', 'lernt … kennen'],
          ['los|gehen', 'yola çıkmak', 'geht … los'],
          ['aus|sehen', 'görünmek', 's**ie**ht … aus'],
          ['spazieren gehen', 'yürüyüşe çıkmak', 'geht … spazieren']
        ] },
        { t: 'trap', text: 'Çekerken öneki yapışık bırakma: `Ich aufstehe um sieben.` YANLIŞ → `Ich **stehe** um sieben **auf**.`' },
        { t: 'trap', text: 'Modal fiille ayrılmaz: `Ich möchte früh **aufstehen**.` · `Kannst du **einkaufen**?`' },
        { t: 'trap', text: '`frühstücken` ayrılmaz: `Er **frühstückt** um acht.` (stückt früh YANLIŞ)' }
      ]
    },
    {
      id: 'vokal', title: 'Ünlüsü değişen fiiller (du / er)', src: 'Lektion 3 (E), 5 (A, D), 6 (B, D) · Grammatikübersicht “Verben” · Test Lektion 5/3, 6/2',
      blocks: [
        { t: 'p', text: 'Değişim **yalnız du ve er/es/sie** kişilerinde olur. ich, wir, ihr, sie/Sie normal kökle çekilir.' },
        { t: 'table', head: ['', 'schlafen', 'fahren', 'anfangen', 'lesen', 'sehen'], rows: [
          ['ich', 'schlafe', 'fahre', 'fange an', 'lese', 'sehe'],
          ['du', 'schl**ä**fst', 'f**ä**hrst', 'f**ä**ngst an', 'l**ie**st', 's**ie**hst'],
          ['er / es / sie', 'schl**ä**ft', 'f**ä**hrt', 'f**ä**ngt an', 'l**ie**st', 's**ie**ht'],
          ['wir', 'schlafen', 'fahren', 'fangen an', 'lesen', 'sehen'],
          ['ihr', 'schlaft', 'fahrt', 'fangt an', 'lest', 'seht'],
          ['sie / Sie', 'schlafen', 'fahren', 'fangen an', 'lesen', 'sehen']
        ] },
        { t: 'table', head: ['', 'essen', 'treffen', 'nehmen', 'sprechen', 'vergessen'], rows: [
          ['ich', 'esse', 'treffe', 'nehme', 'spreche', 'vergesse'],
          ['du', '**i**sst', 'tr**i**ffst', 'n**imm**st', 'spr**i**chst', 'verg**i**sst'],
          ['er / es / sie', '**i**sst', 'tr**i**fft', 'n**imm**t', 'spr**i**cht', 'verg**i**sst'],
          ['wir', 'essen', 'treffen', 'nehmen', 'sprechen', 'vergessen'],
          ['ihr', 'esst', 'trefft', 'nehmt', 'sprecht', 'vergesst'],
          ['sie / Sie', 'essen', 'treffen', 'nehmen', 'sprechen', 'vergessen']
        ] },
        { t: 'ul', items: [
          '**a → ä:** schlafen, fahren, anfangen, gefallen (`es gef**ä**llt mir`).',
          '**e → ie:** lesen, sehen, fernsehen, aussehen.',
          '**e → i:** essen, treffen, sprechen, vergessen, geben (gibt), helfen (hilft), nehmen (n**imm**t).',
          'Kök **-t / -d** ile bitenlerde ünlü değişmez, araya **-e-** girer: arbeiten → du arbeit**e**st, er arbeit**e**t, ihr arbeit**e**t. Aynısı: finden, kosten, antworten, reiten, chatten.'
        ] },
        { t: 'trap', text: '`nehmen` iki kez şaşırtır: du ni**mm**st, er ni**mm**t (çift m, h düşer). ihr ne**hm**t normaldir.' },
        { t: 'trap', text: '`ihr` kişisinde ünlü değişmez: `ihr fahrt`, `ihr lest`, `ihr schlaft`.' }
      ]
    },
    {
      id: 'modal', title: 'können · wollen · möchte', src: 'Lektion 6 (C), Lektion 7 (A, B) · Grammatikübersicht “Modalverben” · Test Lektion 7/2, 7/4',
      blocks: [
        { t: 'table', head: ['', '`können` (-ebilmek)', '`wollen` (istemek, kararlı)', '`möchte` (istemek, kibar)'], rows: [
          ['ich', '**kann**', '**will**', '**möchte**'],
          ['du', 'kannst', 'willst', 'möchtest'],
          ['er / es / sie', '**kann**', '**will**', '**möchte**'],
          ['wir', 'können', 'wollen', 'möchten'],
          ['ihr', 'könnt', 'wollt', 'möchtet'],
          ['sie / Sie', 'können', 'wollen', 'möchten']
        ] },
        { t: 'p', text: '**ich = er/es/sie** ve er/es/sie’de **-t yok**: er kann, sie will, er möchte. Asıl fiil **mastar** hâlinde en sona gider:' },
        { t: 'klammer', head: ['1', 'modal', 'orta', 'mastar (en son)'], rows: [
          ['Ich', 'kann', 'gut', 'schwimmen'],
          ['Sofia', 'will', 'am Abend', 'fernsehen'],
          ['Was', 'möchtest', 'du', 'trinken'],
          ['', 'Könnt', 'ihr Gitarre', 'spielen'],
          ['Am Samstag', 'wollen', 'wir einen Ausflug', 'machen']
        ] },
        { t: 'ul', items: [
          '**Yetenek derecesi:** `sehr gut` · `gut` · `ein bisschen` · `nicht so gut` · `gar nicht`: `Ich kann gar nicht singen.`',
          '**Öneri:** `Wollen wir ins Kino gehen?` → `Ja, gern. / Gute Idee!` ya da `Tut mir leid, ich kann leider nicht.`',
          '`möchte` tek başına isimle de olur: `Ich möchte einen Kaffee.`'
        ] },
        { t: 'trap', text: '`er kannt`, `sie willt` YOK → `er **kann**`, `sie **will**`. İkinci fiil çekilmez: `Er kann gut **kochen**.` (kocht değil)' }
      ]
    },
    {
      id: 'akkusativ', title: 'Akkusativ: den, einen, keinen', src: 'Lektion 6 (B) · Grammatikübersicht “Artikel: Akkusativ” · Test Lektion 6/3, 6/4',
      blocks: [
        { t: 'p', text: '“**Neyi / kimi?**” sorusunun cevabı (nesne) Akkusativ olur. Değişen **yalnızca maskulin (der)**; diğerleri Nominativ ile aynı.' },
        { t: 'table', head: ['', 'maskulin', 'neutral', 'feminin', 'çoğul'], rows: [
          ['Nominativ (özne)', '**der** · ein · kein · mein', 'das · ein · kein · mein', 'die · eine · keine · meine', 'die · – · keine · meine'],
          ['Akkusativ (nesne)', '**den · einen · keinen · meinen**', 'das · ein · kein · mein', 'die · eine · keine · meine', 'die · – · keine · meine']
        ] },
        { t: 'table', head: ['Nominativ', 'Akkusativ'], rows: [
          ['Wo ist **der** Käse?', 'Ich nehme **den** Käse.'],
          ['Das ist **ein** Apfel.', 'Ich möchte **einen** Apfel.'],
          ['Das ist **kein** Hund.', 'Wir haben **keinen** Hund.'],
          ['Das ist **mein** Computer.', 'Ich brauche **meinen** Computer.'],
          ['Hier ist **das** Brot / **die** Cola.', 'Ich nehme **das** Brot / **die** Cola. (aynı)']
        ] },
        { t: 'ul', items: [
          '**Akkusativ isteyen fiiller:** haben, nehmen, möchte, kaufen, brauchen, essen, trinken, suchen, finden, sehen, lesen, treffen, machen, kennen; ayrıca **es gibt**.',
          '`es gibt` + Akkusativ: `Hier gibt es **einen** Park.`',
          '**sein** ve **heißen** Akkusativ almaz: `Das ist **ein** Stuhl.`'
        ] },
        { t: 'trap', text: '`Das ist einen Tisch.` YANLIŞ. sein’den sonra Nominativ: `Das ist **ein** Tisch.` ama `Ich brauche **einen** Tisch.`' },
        { t: 'tip', text: 'Üç adım: (1) kelimenin artikeli ne? (2) der değilse değişiklik yok. (3) der ise özne mi nesne mi? Nesneyse sona **-en** gelir: den, einen, keinen, meinen, deinen.' }
      ]
    },
    {
      id: 'position', title: 'Cümlede fiilin yeri (2. sıra)', src: 'Lektion 5 (D) · Grammatikübersicht “Verb: Position im Satz”',
      blocks: [
        { t: 'p', text: 'Düz cümlede ve W-sorusunda çekimli fiil **daima 2. sırada**. Cümle zamanla başlarsa **özne fiilin arkasına** geçer.' },
        { t: 'table', head: ['1. sıra', '2. sıra (fiil)', 'devamı'], rows: [
          ['Robert', '**macht**', 'am Nachmittag Sport.'],
          ['Am Nachmittag', '**macht**', '**Robert** Sport.'],
          ['Sport', '**macht**', 'Robert am Nachmittag.'],
          ['Wann', '**macht**', 'Robert Sport?'],
          ['–', '**Macht**', 'Robert am Nachmittag Sport?']
        ] },
        { t: 'trap', text: '`Am Montag ich gehe ins Kino.` YANLIŞ → `Am Montag **gehe ich** ins Kino.` Türkçe ve İngilizce mantığı burada yanıltır.' },
        { t: 'ul', items: [
          '“2. sıra” ikinci kelime değil **ikinci öge** demek: `Am Samstag um neun Uhr` tek ögedir → `Am Samstag um neun Uhr **fängt** der Kurs an.`',
          '`und`, `oder`, `aber` sıra kaplamaz: `Ich lerne, **aber** ich bin müde.`'
        ] }
      ]
    },
    {
      id: 'uhrzeit', title: 'Saatler (Uhrzeit)', src: 'Lektion 5 (B, E) · Test Lektion 5/2',
      blocks: [
        { t: 'p', text: '**Wie spät ist es? / Wie viel Uhr ist es?** · **Um wie viel Uhr? / Wann?** (saat kaçta)' },
        { t: 'table', head: ['Saat', 'Günlük dil', 'Resmî (anons, plan)'], rows: [
          ['9.00', 'neun (Uhr)', 'neun Uhr'],
          ['9.05', 'fünf nach neun', 'neun Uhr fünf'],
          ['9.15', '**Viertel nach** neun', 'neun Uhr fünfzehn'],
          ['9.20', 'zwanzig nach neun', 'neun Uhr zwanzig'],
          ['9.25', 'fünf **vor halb** zehn', 'neun Uhr fünfundzwanzig'],
          ['9.30', '**halb zehn**', 'neun Uhr dreißig'],
          ['9.35', 'fünf **nach halb** zehn', 'neun Uhr fünfunddreißig'],
          ['9.40', 'zwanzig vor zehn', 'neun Uhr vierzig'],
          ['9.45', '**Viertel vor** zehn', 'neun Uhr fünfundvierzig'],
          ['9.55', 'fünf vor zehn', 'neun Uhr fünfundfünfzig'],
          ['21.30', 'halb zehn (abends)', 'einundzwanzig Uhr dreißig']
        ] },
        { t: 'trap', text: '**halb zehn = 9.30**, 10.30 değil. Almanca “ona yarım var” diye düşünür.' },
        { t: 'ul', items: [
          '`kurz vor zwölf` = 12’ye az var · `kurz nach zwölf` = 12’yi az geçiyor · `gleich zwölf` = birazdan 12.',
          '`Es ist **schon** zehn.` (o kadar geç oldu mu!) · `Es ist **erst** zehn.` (daha on, erken).',
          'Tek başına 1: `Es ist **eins**.` ama `Es ist **ein** Uhr.`'
        ] }
      ]
    },
    {
      id: 'zeit', title: 'Zaman edatları: am · um · im · in der · von … bis', src: 'Lektion 5 (C, D), Lektion 6 (E) · Grammatikübersicht “Präpositionen: temporal” · Test Lektion 5/4',
      blocks: [
        { t: 'table', head: ['Edat', 'Ne ile', 'Örnek'], rows: [
          ['**am**', 'gün', '`am Montag`, `am Wochenende`, `am Samstag`'],
          ['**am**', 'gün bölümü', '`am Morgen`, `am Vormittag`, `am Mittag`, `am Nachmittag`, `am Abend`'],
          ['**in der**', 'yalnız gece', '`in der Nacht`'],
          ['**um**', 'saat', '`um acht Uhr`, `um halb neun`, `um Viertel vor acht`'],
          ['**im**', 'mevsim, ay', '`im Sommer`, `im Winter`, `im Januar`'],
          ['**von … bis**', 'aralık', '`von Montag bis Freitag`, `von neun bis fünf (Uhr)`']
        ] },
        { t: 'p', text: '**Günler:** Montag · Dienstag · Mittwoch · Donnerstag · Freitag · Samstag (Sonnabend) · Sonntag. **Gün bölümleri:** Morgen · Vormittag · Mittag · Nachmittag · Abend · Nacht. Hepsi **der**, tek istisna **die Nacht**.' },
        { t: 'trap', text: '`am Nacht` YANLIŞ → **in der Nacht**. `im Montag` YANLIŞ → **am** Montag.' },
        { t: 'tip', text: '**Buluşma ayarlama:** `Hast du am Freitag Zeit?` → `Ja, da habe ich Zeit. / Tut mir leid, am Freitag habe ich keine Zeit.` → `Um wie viel Uhr?` → `Um acht. Passt das?`' }
      ]
    },
    {
      id: 'doch', title: 'ja · nein · doch', src: 'Lektion 6 (C) · Test Lektion 6/5',
      blocks: [
        { t: 'table', head: ['Soru', 'Olumlu cevap', 'Olumsuz cevap'], rows: [
          ['`Hast du Hunger?`', '**Ja.** (Evet, açım.)', '**Nein.** (Hayır, aç değilim.)'],
          ['`Hast du keinen Hunger?`', '**Doch.** (Hayır, açım!)', '**Nein.** (Evet, aç değilim.)'],
          ['`Kommst du nicht?`', '**Doch**, ich komme.', '**Nein**, ich komme nicht.']
        ] },
        { t: 'p', text: 'Soruda **nicht / kein** varsa olumlu cevap **doch** ile verilir. Soruda olumsuzluk yoksa doch kullanılmaz.' },
        { t: 'trap', text: 'Olumsuz soruda Türkçe “evet, yok” dersin; Almanca **Nein** der: `Habt ihr kein Brot? – **Nein**, wir haben kein Brot.`' },
        { t: 'tip', text: 'Cevabın devamına bak: devam cümlesi **olumluysa doch / ja**, **olumsuzsa nein**.' }
      ]
    },
    {
      id: 'wetter', title: 'Hava, yönler, mevsimler', src: 'Lektion 6 (A, E) · Test Lektion 6/1, 6/4',
      blocks: [
        { t: 'p', text: '**Wie ist das Wetter?** → hava cümlelerinde özne **es**.' },
        { t: 'table', head: ['İsim', 'Sıfat / fiil', 'Türkçe'], rows: [
          ['die Sonne', 'Die Sonne **scheint**. · Es ist **sonnig**.', 'güneşli'],
          ['der Regen', 'Es **regnet**.', 'yağmurlu'],
          ['der Schnee', 'Es **schneit**.', 'karlı'],
          ['die Wolke, -n', 'Es ist **bewölkt**. · Es gibt viele Wolken.', 'bulutlu'],
          ['der Wind, -e', 'Es ist **windig**.', 'rüzgârlı'],
          ['das Grad', 'Es **sind** 25 Grad. · Es sind minus drei Grad.', '25 derece · −3'],
          ['–', 'Es ist **heiß / warm / kalt**.', 'çok sıcak / sıcak / soğuk']
        ] },
        { t: 'p', text: '**Yönler (hepsi der):** `im Norden` (kuzeyde) · `im Süden` (güneyde) · `im Westen` (batıda) · `im Osten` (doğuda).' },
        { t: 'p', text: '**Mevsimler (der Frühling, das Frühjahr, der Sommer, der Herbst, der Winter):** `im Frühling / im Frühjahr` · `im Sommer` · `im Herbst` · `im Winter`.' },
        { t: 'trap', text: 'Derece çoğul: `Es **sind** 20 Grad.` Yalnız 1 için tekil: `Es **ist** minus ein Grad.`' },
        { t: 'trap', text: '`Es ist regnet.` YANLIŞ → `Es **regnet**.` Fiil zaten yüklem; sıfatla ise `Es ist sonnig.`' }
      ]
    },
    {
      id: 'freizeit', title: 'Hobiler, beğenme, öneri, öğrenme', src: 'Lektion 6 (D), Lektion 7 (A, B, E) · Test Lektion 6/2, 6/6, 7/1, 7/5',
      blocks: [
        { t: 'table', head: ['fiil + isim', 'Türkçe'], rows: [
          ['Fußball / Tennis **spielen**', 'futbol / tenis oynamak'],
          ['Gitarre / Klavier **spielen**', 'gitar / piyano çalmak'],
          ['Fahrrad / Ski / Auto **fahren**', 'bisiklet / kayak / araba sürmek'],
          ['Freunde **treffen**', 'arkadaşlarla buluşmak'],
          ['Musik **hören** · Briefe / E-Mails **schreiben**', 'müzik dinlemek · mektup / e-posta yazmak'],
          ['einen Ausflug / Sport / ein Picknick **machen**', 'gezi / spor / piknik yapmak'],
          ['ins Kino / in einen Klub / spazieren **gehen**', 'sinemaya / kulübe / yürüyüşe gitmek']
        ] },
        { t: 'ul', items: [
          '**Sorular:** `Was machst du in der Freizeit?` · `Was sind deine Hobbys?` · `Was machst du gern?`',
          '**gern** fiilden sonra: `Ich tanze **gern**.` · Tercih: `Ich trinke **lieber** Tee.` · Olumsuz: `Ich koche **nicht gern**.`',
          '**finden + sıfat:** `Ich finde Krimis toll / interessant / langweilig.` · **gefallen:** `Gefallen dir Krimis?` → `Ja, sehr.`',
          '`Lesen macht **Spaß**.` · `Sport ist für mich **wichtig**.` · `Mein Hobby ist **Lesen**.` (isim olunca büyük harf)',
          '**Öneri:** `Wollen wir grillen?` · `Hast du Lust?` · kabul: `Ja, super! / Gern. / Gute Idee!` · ret: `Tut mir leid, ich habe keine Zeit.`',
          '**Öğrenme ipuçları:** Vokabeln lernen, Musik hören, Filme auf Deutsch sehen, Zeitung lesen, mit Freunden sprechen.'
        ] },
        { t: 'trap', text: 'gefallen’de özne beğenilen şeydir. Tekil: `**Gefällt** dir der Film?` · çoğul: `**Gefallen** dir Krimis?`' }
      ]
    }
  ];
  F.forEach(function (t) { t.fin = true; });
  window.TOPICS = F.concat(window.TOPICS);
  var OYUN = { perfekt: 'aux', partizip: 'partizip', seinhaben: 'aux', trennbar: 'cekim', vokal: 'cekim', akkusativ: 'akkusativ', uhrzeit: 'saat', verben: 'cekim', artikel: 'artikel', plural: 'plural' };
  window.TOPICS.forEach(function (t) { t.oyun = OYUN[t.id]; });

  Object.assign(window.TOPIC_RULES = window.TOPIC_RULES || {}, {
    perfekt: 'haben / sein **2. sırada** çekilir, **Partizip II en sonda** ve değişmez: Ich **habe** gestern Tennis **gespielt**.',
    partizip: 'Düzenli: **ge + kök + t** (gemacht). Düzensiz: **ge … en** (gegessen, getrunken, gefunden, geschrieben, getroffen, gesprochen).',
    seinhaben: 'A → B hareket (gehen, fahren, kommen, wandern) → **sein**; diğerleri → **haben**.',
    schonmal: 'Schon einmal …? → **Ja, schon oft / einmal.** · **Nein, noch nie.**',
    trennbar: 'Fiil 2. sırada, **önek en sonda**: Ich **stehe** um sieben **auf**. Modal fiille bitişik: Ich möchte **aufstehen**.',
    vokal: 'Ünlü yalnız **du** ve **er/es/sie**’de değişir: a → ä (fährst), e → i / ie (triffst, liest, nimmst). Kök -t/-d: araya **-e-** (arbeitest).',
    modal: 'ich = er/es/sie ve **-t yok**: kann, will, möchte. Asıl fiil **mastar** olarak en sonda.',
    akkusativ: 'Yalnız maskulin değişir: der → **den**, ein → **einen**, kein → **keinen**, mein → **meinen**. sein’den sonra Nominativ.',
    position: 'Çekimli fiil **daima 2. öge**: Am Montag **gehe ich** ins Kino.',
    uhrzeit: '**halb zehn = 9.30**. Viertel nach = çeyrek geçiyor, Viertel vor = çeyrek var.',
    zeit: '**am** + gün / gün bölümü · **um** + saat · **im** + mevsim / ay · **in der** Nacht · **von … bis**.',
    doch: 'Soruda nicht / kein varsa olumlu cevap **Doch**, olumsuz cevap **Nein**.',
    wetter: 'Özne **es**: Es regnet · Es ist sonnig · Es **sind** 20 Grad. Yön ve mevsim: **im** Norden, **im** Winter.',
    freizeit: '**spielen** (Fußball, Gitarre) · **fahren** (Fahrrad, Ski) · **treffen** (Freunde) · **gern** fiilden sonra.'
  });

  window.TRAPS = [
    { t: 'Perfekt’te Partizip **en sonda**: `Ich habe gestern Tennis **gespielt**.` (Ich habe gespielt Tennis YANLIŞ)', topic: 'perfekt' },
    { t: '**gehen, fahren, kommen → sein**: `Ich **bin** nach Berlin gefahren.` (habe gefahren YANLIŞ)', topic: 'seinhaben' },
    { t: '`tanzen, arbeiten, spielen` hareketli görünse de **haben**: `Wir **haben** getanzt.`', topic: 'seinhaben' },
    { t: 'Düzensiz Partizipler ezber: ge**gess**en, getr**u**nken, gef**u**nden, getr**o**ffen, gespr**o**chen, geschr**ie**ben.', topic: 'partizip' },
    { t: 'Önek sona: `Ich **stehe** um sieben **auf**.` Ama modal fiille bitişik: `Ich möchte **aufstehen**.`', topic: 'trennbar' },
    { t: 'Ünlü yalnız du / er’de değişir: du f**ä**hrst, er n**imm**t, sie l**ie**st; ama ihr **fahrt**, ihr **nehmt**, ihr **lest**.', topic: 'vokal' },
    { t: '`er kann`, `sie will`, `er möchte`: **-t yok**. İkinci fiil mastar ve en sonda: `Er kann gut **kochen**.`', topic: 'modal' },
    { t: 'Akkusativ’de yalnız **der** değişir: `Ich nehme **den** / **einen** Salat.` das, die ve çoğul aynı kalır.', topic: 'akkusativ' },
    { t: '`Das ist **ein** Tisch.` (sein → Nominativ) ama `Ich brauche **einen** Tisch.`', topic: 'akkusativ' },
    { t: 'Cümle zamanla başlarsa özne fiilin arkasına: `Am Montag **gehe ich** ins Kino.`', topic: 'position' },
    { t: '**halb zehn = 9.30**. (10.30 = halb elf)', topic: 'uhrzeit' },
    { t: '**am** Montag, **am** Abend, **um** acht, **im** Sommer; tek istisna **in der** Nacht.', topic: 'zeit' },
    { t: 'Olumsuz soruya olumlu cevap **Doch**: `Hast du keine Zeit? – **Doch**, ich habe Zeit.`', topic: 'doch' },
    { t: '`Es **sind** 20 Grad.` · `Es **regnet**.` (Es ist regnet YANLIŞ)', topic: 'wetter' }
  ].concat(window.TRAPS);
})();
