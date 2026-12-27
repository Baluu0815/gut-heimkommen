// Geht die veröffentlichte Seite durch wie jemand am Handy, auf Deutsch und auf Englisch: node tests/live.js
// Vor dem Hochladen geht dasselbe am eigenen Rechner: node tests/live.js lokal
const{chromium,devices}=require('playwright');const ECHT='https://baluu0815.github.io/gut-heimkommen/',LOKAL=process.argv[2]==='lokal',A=LOKAL?'http://localhost:8123/gut-heimkommen/':ECHT;let f=0;
const L=[
 {n:'Deutsch ',u:A,s:'de',ort:'de-AT',kiefer:/Kiefer/,wasser:['wie viel wasser',/halber Liter/],not:['wacht nimmer auf',/^144 anrufen/],berg:/noch stärker|kommt grad/,uhr:/Wann ist es vorbei/,nav:[['Drogen',/MDMA/],['Mischen',/Misch/],['Supplements',/Magnesium/],['Tipps',/checkit!/],['Notfall',/144/]],tipps:'Tipps',teil:/29 Substanzen/},
 {n:'Englisch',u:A+'en.html',s:'en',ort:'en-GB',kiefer:/Jaw/,wasser:['how much water',/half a litre/],not:['she wont wake up',/^Call 144/],berg:/still getting stronger|kicking in|coming up|just starting/,uhr:/When will it be over/,nav:[['Drugs',/MDMA/],['Mixing',/mix/i],['Supplements',/Magnesium/],['Tips',/checkit!/],['Emergency',/144/]],tipps:'Tips',teil:/29 substances/}];
const lauf=async(b,l)=>{const ok=(g,t)=>{console.log(g?'ok':'✗ ',l.n,t);if(!g)f++};
const x=await b.newContext({...(devices['Galaxy S24']||devices['Pixel 7']),timezoneId:'Europe/Vienna',locale:l.ort}),p=await x.newPage(),err=[],host=new Set();p.setDefaultTimeout(15000);
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));x.on('request',r=>host.add(new URL(r.url()).host));
const U=l.u,t=Date.now();await p.goto(U,{timeout:45000});ok(await p.evaluate(()=>document.documentElement.lang)===l.s,'lädt in '+((Date.now()-t)/1000).toFixed(1)+' s, Sprache stimmt');await p.waitForTimeout(1200);await p.screenshot({path:`l-${l.s}1.png`});
const alles=()=>p.evaluate(()=>document.body.innerText),sicht=()=>p.evaluate(()=>[...document.querySelectorAll('h1,h2,h3')].filter(h=>h.offsetParent).slice(0,5).map(h=>h.textContent.trim()).join(' | '));
ok(await p.evaluate(()=>Promise.race([navigator.serviceWorker.ready.then(r=>!!r.active),new Promise(r=>setTimeout(r,8000,false))])),'Offline-Teil aktiv');await p.waitForTimeout(1200);
// Die Linie zur Figur bewegt sich mit, darum mit dem Finger auf die Schrift statt auf Stillstand warten
const k=await p.locator('.lab[data-z=kiefer] text').boundingBox();await p.touchscreen.tap(k.x+k.width/2,k.y+k.height/2);await p.waitForTimeout(900);let s=await sicht();ok(l.kiefer.test(s),'Kiefer an der Figur antippen: '+s.slice(0,70));await p.screenshot({path:`l-${l.s}2.png`});
await p.goto(U);await p.waitForTimeout(500);await p.fill('#frage',l.wasser[0]);await p.waitForTimeout(500);ok(l.wasser[1].test(await alles()),`„${l.wasser[0]}“ bekommt die Antwort`);
await p.fill('#frage',l.not[0]);await p.waitForTimeout(300);s=await p.locator('#hits').innerText();ok(l.not[1].test(s),`„${l.not[0]}“ führt zu 144: `+s.replace(/\s+/g,' ').slice(0,50));
// Uhr: raus und wieder rein beginnt vorn, und oben links geht es zur Auswahl
await p.goto(U);await p.waitForTimeout(500);const titel=()=>p.evaluate(()=>document.querySelector('#info h2').textContent),tipp=async q=>{await p.locator(q).first().tap();await p.waitForTimeout(450)};
await tipp('#uhrk');await tipp('[data-ud=mdma]');await tipp('[data-ut="60"]');s=await titel();ok(l.berg.test(s),'Uhr zeigt den Berg: '+s);await tipp('#zur');s=await titel();ok(l.uhr.test(s),'oben links zur Auswahl: '+s);await tipp('#zur');await tipp('#uhrk');s=await titel();ok(l.uhr.test(s),'raus und wieder rein: '+s);
for(const [n,re] of l.nav){await p.locator('nav a, nav button').filter({hasText:n}).first().click();await p.waitForTimeout(500);ok(re.test(await alles()),'Reiter '+n+' geht auf')}
ok(await p.locator('footer a[href="mailto:gutheimkommen@proton.me"]').count()===1,'Mailadresse in der Fußzeile');
// Weiterschicken: Was würde das Handy ans Teilen-Menü geben? Die Vorschau muss auch wirklich da sein
await p.evaluate(()=>{window.gab=null;Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true});Object.defineProperty(navigator,'share',{configurable:true,value:d=>{window.gab=d;return Promise.resolve()}})});
await p.locator('nav a').filter({hasText:l.tipps}).first().click();await p.waitForTimeout(400);await p.locator('#teil').tap();await p.waitForTimeout(300);s=(await p.evaluate(()=>window.gab&&window.gab.text))||'';ok(s.includes('\n'+U.replace(A,ECHT)+'\n')&&l.teil.test(s),'Weiterschicken gibt Text und Adresse mit, '+s.length+' Zeichen');
const og=await p.evaluate(()=>[document.querySelector('meta[property="og:url"]').content,document.querySelector('meta[property="og:image"]').content]),bild=await x.request.get(og[1].replace(ECHT,A));ok(og[0]===U.replace(A,ECHT)&&bild.ok()&&/image\/jpeg/.test(bild.headers()['content-type']||''),'Vorschaubild ist da: '+og[1].split('/').pop());
// Sprache wechseln: derselbe Bereich, dann wieder zurück
await p.locator('footer [data-spr]').first().tap();await p.waitForTimeout(1500);s=await p.evaluate(()=>document.documentElement.lang+' '+location.hash);ok(s===(l.s==='de'?'en':'de')+' #tipps','andere Sprache, derselbe Bereich: '+s);await p.locator('footer [data-spr]').first().tap();await p.waitForTimeout(1500);s=await p.evaluate(()=>document.documentElement.lang+' '+location.hash);ok(s===l.s+' #tipps','und wieder zurück: '+s);
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'nichts ragt seitlich hinaus');ok([...host].join()===new URL(A).host,'ruft nur die eigene Seite auf: '+[...host].join(', '));
await x.setOffline(true);await p.goto(U,{timeout:20000});await p.waitForTimeout(700);ok(await p.evaluate(()=>!!document.querySelector('#fig')&&document.documentElement.lang)===l.s,'ohne Netz da, Figur dabei');
ok(!err.length,'keine Fehler '+err.slice(0,3).join(' / '));await x.close()};
(async()=>{const W=require('path').join(__dirname,'..','..'),fs=require('fs'),TY={html:'text/html',js:'text/javascript',png:'image/png',jpg:'image/jpeg',webmanifest:'application/manifest+json'};
const server=LOKAL&&require('http').createServer((q,a)=>{const n=q.url.split('?')[0].replace('/gut-heimkommen/','')||'index.html',d=require('path').join(W,n);if(!/^[a-z0-9.-]+$/.test(n)||!fs.existsSync(d)){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':TY[n.split('.').pop()]||'text/plain'});a.end(fs.readFileSync(d))}).listen(8123);
const b=await chromium.launch(!LOKAL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{});for(const r of await Promise.allSettled(L.map(l=>lauf(b,l))))if(r.status==='rejected'){f++;console.log('ABBRUCH',r.reason.message.slice(0,400))}
await b.close();if(server)server.close();console.log(f?f+' durchgefallen':'Live-Seite: alles gut');process.exit(f?1:0)})();
