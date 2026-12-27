// Lässt alle Prüfungen laufen und sagt ehrlich, welche durchgefallen sind. Was mit @en endet, prüft die englische Fassung.
// Aufruf aus dem Ordner, in dem app/ und src/ liegen:  node tests/lauf.js
// Die meisten Skripte schreiben ihr Ergebnis nur hin und enden immer mit 0. Darum wird hier der Text beurteilt, nicht nur der Endwert.
const {spawn}=require('child_process'),P=require('path'),os=require('os');
const URTEIL={
 pruef:/Fehler 0\b/, test:/^Alles sauber$/m, test2:/alles gut/, zeilen:/Auffälliges: 0\b/, doppelt:/doppelte Felder 0\b/,
 quer:t=>/sichtbar: true/.test(t)&&!/sichtbar: false/.test(t),
 // Mindestens 36 Pixel hoch, die Mitte trifft das Richtige, nichts ragt hinaus
 tipp:t=>{const h=[...t.matchAll(/kleinste Fläche \d+x(\d+)/g)].map(m=>+m[1]);return h.length===10&&Math.min(...h)>=36&&!/Mitte trifft|ragt raus/.test(t)},
 offline:/Öffnen: 0 Fehler: 0\b/, weg:/alles gut/, update:/alles gut/, suche3:/alles gut/, sprung:/Kein Rücksprung/, platz:/Uhr überall frei/, trifft:/^Alle \d+ Tipps treffen$/m, netz:/alles gut/, teil:/alles gut/, verweise:/Fehler: 0\b/, sucheen:/alles gut/, deutsch:/alles englisch/, laden:/alles gut$/m,
 kontrast:t=>(t.match(/alles über 4,5:1/g)||[]).length===2};
// Der Figurentest dauert am längsten, darum je Bildschirmgröße einzeln
const GROSS=['wertest 390 844','wertest 320 568','wertest 1280 800'];for(const g of GROSS)URTEIL[g]=/Fehler: 0\b/;
// Dieselben Prüfungen für die englische Seite. Nicht dabei ist, was nur den Bau, die Vorschau auf claude.ai oder die deutsche Suche betrifft
for(const n of ['wertest 390 844','wertest 320 568','wertest 1280 800','test','zeilen','doppelt','quer','tipp','offline','platz','trifft','teil','kontrast','verweise','laden'])URTEIL[n+' @en']=URTEIL[n];
// Diese zeigen nur etwas zum Durchlesen und urteilen selber nicht
const ANSICHT=['datum','such','luecken','zeitcheck','ziehen','woerter'];
const eins=n=>new Promise(r=>{let t='';const an=Date.now(),[d,...w]=n.split(' '),en=w.at(-1)==='@en'&&w.pop();const c=spawn(process.execPath,[P.join(__dirname,d+'.js'),...w],{cwd:process.cwd(),env:{...process.env,SEITE:en?'en.html':'neu.html'}});
 c.stdout.on('data',d=>t+=d);c.stderr.on('data',d=>t+=d);c.on('close',k=>{const u=URTEIL[n],gut=k===0&&(!u||(u.test?u.test(t):u(t)));r({n,gut,k,t,s:Math.round((Date.now()-an)/1000)})})});
(async()=>{const nur=process.argv.slice(2),L=nur.length?nur:[...GROSS,...GROSS.map(g=>g+' @en'),...Object.keys(URTEIL).filter(n=>!n.startsWith('wertest')),...ANSICHT],E=[];let i=0;
 await Promise.all(Array.from({length:Math.max(2,os.cpus().length)},async()=>{while(i<L.length)E.push(await eins(L[i++]))}));
 E.sort((a,b)=>L.indexOf(a.n)-L.indexOf(b.n));
 for(const e of E){console.log(e.gut?(URTEIL[e.n]?'ok      ':'läuft   '):'FEHLER  ',e.n,'·',e.s+' s');if(!e.gut)console.log(e.t.trim().split('\n').slice(-6).map(x=>'          '+x.slice(0,220)).join('\n'))}
 const f=E.filter(e=>!e.gut).length,j=E.filter(e=>URTEIL[e.n]).length;
 console.log(`\n${j} Prüfungen mit Urteil, ${E.length-j} nur zum Durchlesen, durchgefallen: ${f}`);process.exit(f?1:0)})();
