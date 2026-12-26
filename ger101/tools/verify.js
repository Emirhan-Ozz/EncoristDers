const fs=require('fs'),vm=require('vm');
const dir=process.argv[2];
const ctx={window:{},Math,console};ctx.window.window=ctx.window;vm.createContext(ctx);
for(const f of ['content.js','content-final.js','words.js','words-final.js','verbs.js','questions.js','questions-2.js','questions-final.js']) vm.runInContext(fs.readFileSync(dir+'/assets/'+f,'utf8'),ctx,{filename:f});
const W=ctx.window; let err=0, n=0; const E=(m)=>{err++;console.log('HATA:',m)};
const topics=new Set(W.TOPICS.map(t=>t.id));
function chk(q,where){
  n++;
  if(!q.topic||!topics.has(q.topic)) E(where+' topic yok: '+q.q);
  if(!q.q) E(where+' q yok');
  if(q.listen){ const nl=q.listen.split('\n').filter(x=>x.trim()).length; if(!q.voices||q.voices.length!==nl) E(where+' ses sayısı≠satır '+q.listen.slice(0,30)); }
  if(q.type==='mc'){
    if(!(q.a>=0&&q.a<q.opts.length)) E(where+' a aralık dışı '+q.q);
    if(new Set(q.opts).size!==q.opts.length) E(where+' tekrar eden şık '+q.q);
    if(!q.exp) E(where+' exp yok');
  } else if(q.type==='fill'){
    if((q.code.match(/____/g)||[]).length!==1) E(where+' fill boşluk sayısı '+q.code);
    if(!q.ans||!q.ans.length||q.ans.some(a=>!a)) E(where+' ans boş');
  } else if(q.type==='code'){
    const m=(q.code.match(/\{\{(\d)\}\}/g)||[]);
    if(m.length!==q.blanks.length) E(where+' blank sayısı '+m.length+'≠'+q.blanks.length+' '+q.title);
    m.forEach((x,i)=>{ if(x!=='{{'+(i+1)+'}}') E(where+' sıra '+x); });
    if(q.exps.length!==q.blanks.length) E(where+' exps sayısı '+q.title);
  } else if(q.type==='cloze'){
    const m=(q.text.match(/\{\{(\d+)\}\}/g)||[]);
    if(q.gaps.length!==10||m.length!==10) E(where+' metin boşluk sayısı '+m.length+'/'+q.gaps.length);
    m.forEach((x,i)=>{ if(x!=='{{'+(i+1)+'}}') E(where+' metin sırası '+x); });
    q.gaps.forEach((g,i)=>{ if(new Set(g.o).size!==3) E(where+' metin şıkkı tekrar '+(i+1)); if(!(g.a>=0&&g.a<3)||!g.exp) E(where+' metin cevabı '+(i+1)); });
  } else if(q.type==='open'){ if(!q.model) E(where+' model yok'); }
  else E(where+' tip? '+q.type);
}
W.EXAMS.forEach(e=>e.questions.forEach((q,i)=>chk(q,e.id+'#'+(i+1))));
Object.keys(W.TOPIC_QUESTIONS).forEach(t=>{ if(!W.TOPIC_QUESTIONS[t].length) E('boş konu '+t); W.TOPIC_QUESTIONS[t].forEach((q,i)=>chk(q,'konu-'+t+'#'+(i+1)));});
// deneme biçimleri: final 2+10+10+1, vize 5+10+5+2; ikisi de 100 puan
const eskiSec=q=>q.listen?'hoeren':q.text?'lesen':q.type==='open'?'yazma':'grammatik';
function bicim(grup,sec,liste,adet){
  const ex=W.EXAMS.filter(e=>e.group===grup); if(ex.length!==adet) E(grup+' deneme sayısı '+ex.length);
  ex.forEach(e=>{
    const ord=e.questions.map(sec), bek=[].concat(...liste.map(x=>Array(x.n).fill(x.id)));
    if(ord.join()!==bek.join()) E(e.id+' sıra '+ord.join());
    const pts=e.questions.reduce((t,q)=>t+liste.find(x=>x.id===sec(q)).each,0); if(pts!==100) E(e.id+' puan '+pts);
  });
}
bicim('final',q=>q.sec,W.COURSE.sections,6); bicim('eski',eskiSec,W.COURSE.vizeSections,3);
// finallerde ağırlık vize sonrası konularda, aynı soru iki denemede yok
const yeni=new Set(W.TOPICS.filter(t=>t.fin).map(t=>t.id)), gor={};
W.EXAMS.filter(e=>e.group==='final').forEach(e=>{
  const o=e.questions.filter(q=>yeni.has(q.topic)).length/e.questions.length; if(o<.75) E(e.id+' vize sonrası oranı '+o.toFixed(2));
  e.questions.forEach(q=>{ const k=(q.listen||q.code||q.text||'')+q.q+(q.type==='mc'?q.opts[q.a]:''); if(gor[k]) E('iki kez: '+k.slice(0,80)); gor[k]=1; });
});
// dinleme: her satıra bir konuşmacı sesi
if (W.__voiceMiss && W.__voiceMiss.length) E('ses ataması yok: '+W.__voiceMiss.join(' | '));
// doğru şık dağılımı
const dist=[0,0,0,0,0]; let mcs=0;
const all=new Set(); W.EXAMS.forEach(e=>e.questions.forEach(q=>all.add(q))); Object.values(W.TOPIC_QUESTIONS).forEach(l=>l.forEach(q=>all.add(q)));
all.forEach(q=>{ if(q.type==='mc'){dist[q.a]++;mcs++;} });
// kelimeler
const seen={}; W.WORDS.forEach(w=>{
  if(![1,2,3,4,5,6,7].includes(w.l)) E('lektion '+w.w);
  if(!w.t) E('tr yok '+w.w);
  const key=(w.a||'')+w.w; if(seen[key]) E('çift kelime '+key); seen[key]=1;
  if(w.a && !['der','die','das','der/das','die/das'].includes(w.a)) E('artikel '+w.w);
  if(w.a && !w.pl && w.p===undefined) E('çoğul alanı yok '+w.w);
  if(w.a && w.p && /^[a-zäöü]/.test(w.p)) E('çoğul küçük harf '+w.w);
});
// Test Lektion cevapları kitabın Lösungen sayfasıyla
const L={tl5:[['der Mittag','der Abend','die Nacht'],['2.35','12.10','8.45'],['frühstückt','räumt','auf','arbeitet','isst','geht','spazieren'],['Von','bis','von','bis','Am'],['Hast du am Freitag Zeit','da habe ich Zeit','Ich koche nicht gern','Ich gehe gern ins Kino','Um wie viel Uhr']],
 tl6:[['Wetter','Wolken','Süden','Sonne','regnet','Sommer'],['wandert','fährt Ski','tanzt','joggt'],['keinen','keine','einen','ein','eine'],['den','Im','Im','Der','Im'],['Doch','Ja','Nein'],['Was sind deine Hobbys','Gefallen dir Krimis','Was machst du in der Freizeit']],
 tl7:[['E-Mails schreiben','schlafen','kochen','das Klavier'],['wollen','kann','kannst','wollt','wollen'],['habe','geschlafen','habe','gefrühstückt','bin','gefahren','haben','gespielt'],['habe lange keinen Ausflug gemacht','möchtest du machen','können Fahrrad fahren','wollen wir losfahren'],['das finde ich wichtig','nicht so gern','Nein, noch nie','Ja, super','Den Tipp finde ich gut']],
 tl1:[['Guten Morgen','Guten Abend','Auf Wiedersehen','Tschüs','Gute Nacht'],['Straße','Hausnummer','Postleitzahl','Stadt','Land','Telefon','E-Mail'],['Woher','was','Wer'],['heißt','heiße','komme','sprichst','spreche'],['ist','heißen','bin','ist'],['Entschuldigung','Ich buchstabiere','Danke','Einen Moment','Tut mir leid']],
 tl2:[['Mutter','Bruder','Schwester','Sohn','Tochter','Opa','Oma'],['neun','sechzehn','dreizehn','elf','zwanzig'],['geboren','Hauptstadt','Familie','ledig'],['Ihre','Sie','mein','dein','Er','Deine','sie'],['kommen','leben','sprechen','spricht','seid'],['Habt','bin','habe','ist','hat'],['Und dir','Wie geht es Ihnen','wo wohnen Sie','Wie ist Ihre Adresse']],
 tl3:[['Kartoffeln','Becher','Joghurt','Flaschen','Mineralwasser'],['Kaufst du bitte Brot','Was möchten Sie','Brauchen wir Orangen','Was brauchen wir'],['keine','ein','eine','keine','ein','kein','eine'],['Kuchen','Würstchen','Kiwis','Eier','Brote'],['Haben Sie','Wie viel kostet','Sonst noch etwas','Nein, danke']],
 tl4:[['alt','hässlich','schmal','dunkel','groß'],['das Wohnzimmer','der Schreibtisch','der Sessel','der Kühlschrank','die Lampe'],['die Wohnzimmer','die Schreibtische','die Sessel','die Kühlschränke','die Lampen'],['Er','Es','sie','Sie'],['nicht','keine','keine'],['Sag mal','gefällt mir gut','neu und modern','Oh, das ist schön','Wie groß sind sie','er findet']]};
// app.js ile aynı eşleştirme
function norm(x){return x.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[.!?,]+$/g,'').replace(/[’`]/g,"'").replace(/\s+/g,' ').trim();}
function match(inp,ans){const s=inp.trim().replace(/\s+/g,' ');const c=[s,s.replace(/^["']+|["']+$/g,'').trim(),s.replace(/;$/,'').trim()];return ans.some(a=>c.some(x=>x&&norm(x)===norm(a)));}
Object.keys(L).forEach(id=>{const ex=W.EXAMS.find(e=>e.id===id); L[id].forEach((row,k)=>{const q=ex.questions[k]; if(row.length!==q.blanks.length) return E(id+' görev '+(k+1)+' sayı'); row.forEach((v,j)=>{ if(!match(v,q.blanks[j].ans)) E(id+' görev '+(k+1)+' boşluk '+(j+1)+': kitap cevabı "'+v+'" kabul edilmiyor'); });});});
// çekimler: kuraldan bağımsız, elle yazılmış karşılaştırma listesi (Grammatikübersicht + Lektion 5–7 tabloları)
const C={fahren:'fahre fährst fährt fahren fahrt fahren',schlafen:'schlafe schläfst schläft schlafen schlaft schlafen',lesen:'lese liest liest lesen lest lesen',sehen:'sehe siehst sieht sehen seht sehen',treffen:'treffe triffst trifft treffen trefft treffen',nehmen:'nehme nimmst nimmt nehmen nehmt nehmen',essen:'esse isst isst essen esst essen',sprechen:'spreche sprichst spricht sprechen sprecht sprechen',arbeiten:'arbeite arbeitest arbeitet arbeiten arbeitet arbeiten',finden:'finde findest findet finden findet finden',vergessen:'vergesse vergisst vergisst vergessen vergesst vergessen',helfen:'helfe hilfst hilft helfen helft helfen',geben:'gebe gibst gibt geben gebt geben','können':'kann kannst kann können könnt können',wollen:'will willst will wollen wollt wollen','möchten':'möchte möchtest möchte möchten möchtet möchten',sein:'bin bist ist sind seid sind',haben:'habe hast hat haben habt haben',wandern:'wandere wanderst wandert wandern wandert wandern',tanzen:'tanze tanzt tanzt tanzen tanzt tanzen','heißen':'heiße heißt heißt heißen heißt heißen',gefallen:'gefalle gefällst gefällt gefallen gefallt gefallen',zeichnen:'zeichne zeichnest zeichnet zeichnen zeichnet zeichnen',reiten:'reite reitest reitet reiten reitet reiten',grillen:'grille grillst grillt grillen grillt grillen',wohnen:'wohne wohnst wohnt wohnen wohnt wohnen',lernen:'lerne lernst lernt lernen lernt lernen',
 anfangen:'fange_an fängst_an fängt_an fangen_an fangt_an fangen_an',fernsehen:'sehe_fern siehst_fern sieht_fern sehen_fern seht_fern sehen_fern',aufstehen:'stehe_auf stehst_auf steht_auf stehen_auf steht_auf stehen_auf',einkaufen:'kaufe_ein kaufst_ein kauft_ein kaufen_ein kauft_ein kaufen_ein',anrufen:'rufe_an rufst_an ruft_an rufen_an ruft_an rufen_an','aufräumen':'räume_auf räumst_auf räumt_auf räumen_auf räumt_auf räumen_auf'};
const VB={}; W.VERBS.forEach(v=>{ if(VB[v.inf]) E('çift fiil '+v.inf); VB[v.inf]=v; if(v.f.length!==6||v.f.some(x=>!x)) E('çekim eksik '+v.inf); if(!v.p&&v.tur!=='m') E('Partizip yok '+v.inf); });
Object.keys(C).forEach(k=>{ const g=VB[k]&&VB[k].f.join(' '), b=C[k].split(' ').map(x=>x.replace('_',' ')).join(' '); if(g!==b) E('çekim '+k+': '+g+' ≠ '+b); });
// kitapta geçen Partizipler (Lektion 7)
const PZ={haben:'gemacht gespielt gelernt gekauft gekocht gehört getanzt geübt gefrühstückt gegrillt gesucht gesagt gelebt gewohnt geliebt gekostet gearbeitet geregnet gezeichnet gehabt gegessen gelesen geschlafen gesehen getroffen gesprochen gefunden getrunken geschrieben kennengelernt'.split(' '),sein:'gegangen gefahren gekommen gewandert'.split(' ')};
Object.keys(PZ).forEach(a=>PZ[a].forEach(p=>{ const v=W.VERBS.find(x=>x.p===p); if(!v||v.aux!==a||!v.k) E('Partizip '+a+' '+p); }));
// her fiil kelime listesinde de var mı
const kel=new Set(W.WORDS.map(w=>w.w.replace(/ \(.*/,'')));
const yok=W.VERBS.filter(v=>!kel.has(v.inf)).map(v=>v.inf);
// üreticiler: 300 tur, şıklar benzersiz, cevap aralıkta, doğru şık veriyle aynı
let ur=0;
for(let t=0;t<300;t++) for(const k of ['simdiki','perfekt','yardimci','akkusativ']) W.URET[k](20).forEach(q=>{
  ur++; if(!(q.a>=0&&q.a<q.opts.length)||new Set(q.opts).size!==q.opts.length||q.opts.length<2||!topics.has(q.topic)||/undefined/.test(JSON.stringify(q))) E('üretici '+k+' '+JSON.stringify(q).slice(0,160));
  if(k==='akkusativ'){ const m=/ ____ (\S+?)[.?]/.exec(q.q); if(!m) E('akk biçim '+q.q); const nom=/^(Das ist|Das sind|Wo ist|Wo sind)/.test(q.q), de=q.opts[q.a], mas=/maskulin/.test(q.exp);
    if(mas && nom===/en$/.test(de)) E('akk hâl '+q.q+' → '+de); }
});
console.log('Soru:',n,'(benzersiz',all.size,') · MC doğru şık dağılımı A-E:',dist.join('/'),'· kelime:',W.WORDS.length,'· isim:',W.WORDS.filter(w=>w.a).length,'· fiil:',W.VERBS.length,'· üretilen soru:',ur);
if(yok.length) console.log('Kelime listesinde olmayan fiiller:',yok.join(', '));
console.log(err?('TOPLAM HATA: '+err):'0 hata');
process.exit(err?1:0);
