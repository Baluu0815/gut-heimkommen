// Geht die veröffentlichte Seite durch wie jemand am Handy: node tests/live.js
const{chromium,devices}=require('playwright');const U='https://baluu0815.github.io/gut-heimkommen/';let f=0;const ok=(b,t)=>{console.log(b?'ok':'✗ ',t);if(!b)f++};
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{});const x=await b.newContext({...(devices['Galaxy S24']||devices['Pixel 7']),timezoneId:'Europe/Vienna',locale:'de-AT'}),p=await x.newPage(),err=[],host=new Set();
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));x.on('request',r=>host.add(new URL(r.url()).host));
const t=Date.now();await p.goto(U,{timeout:45000});ok(true,'lädt in '+((Date.now()-t)/1000).toFixed(1)+' s');await p.waitForTimeout(1200);await p.screenshot({path:'l2.png'});
const sicht=()=>p.evaluate(()=>[...document.querySelectorAll('h1,h2,h3')].filter(h=>h.offsetParent).slice(0,5).map(h=>h.textContent.trim()).join(' | '));
ok(await p.evaluate(()=>Promise.race([navigator.serviceWorker.ready.then(r=>!!r.active),new Promise(r=>setTimeout(r,8000,false))])),'Offline-Teil aktiv');await p.waitForTimeout(1200);
await p.locator('.lab[data-z=kiefer] text').tap();await p.waitForTimeout(900);let s=await sicht();ok(/Kiefer/.test(s),'Kiefer an der Figur antippen: '+s.slice(0,70));await p.screenshot({path:'l3.png'});
await p.goto(U);await p.waitForTimeout(500);await p.fill('#frage','wie viel wasser');await p.waitForTimeout(500);ok(/halber Liter/.test(await p.evaluate(()=>document.body.innerText)),'„wie viel wasser" bekommt die Antwort');
// Uhr: raus und wieder rein beginnt vorn, und oben links geht es zur Auswahl
await p.goto(U);await p.waitForTimeout(500);const titel=()=>p.evaluate(()=>document.querySelector('#info h2').textContent),tipp=async q=>{await p.locator(q).first().tap();await p.waitForTimeout(450)};
await tipp('#uhrk');await tipp('[data-ud=mdma]');await tipp('[data-ut="60"]');s=await titel();ok(/noch stärker|kommt grad/.test(s),'Uhr zeigt den Berg: '+s);await tipp('#zur');s=await titel();ok(/Wann ist es vorbei/.test(s),'oben links zur Auswahl: '+s);await tipp('#zur');await tipp('#uhrk');s=await titel();ok(/Wann ist es vorbei/.test(s),'raus und wieder rein: '+s);
for(const [n,re] of [['Drogen',/MDMA/],['Mischen',/Misch/],['Supplements',/Magnesium|Supplement/],['Tipps',/./],['Notfall',/144/]]){await p.locator('nav a, nav button').filter({hasText:n}).first().click();await p.waitForTimeout(500);ok(re.test(await p.evaluate(()=>document.body.innerText)),'Reiter '+n+' geht auf')}
ok(await p.locator('footer a[href="mailto:gutheimkommen@proton.me"]').count()===1,'Mailadresse in der Fußzeile');
// Weiterschicken: Was würde das Handy ans Teilen-Menü geben? Die Vorschau muss auch wirklich da sein
await p.evaluate(()=>{window.gab=null;Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true});Object.defineProperty(navigator,'share',{configurable:true,value:d=>{window.gab=d;return Promise.resolve()}})});
await p.locator('nav a').filter({hasText:'Tipps'}).first().click();await p.waitForTimeout(400);await p.locator('#teil').tap();await p.waitForTimeout(300);s=(await p.evaluate(()=>window.gab&&window.gab.text))||'';
ok(s.includes('\n'+U+'\n')&&/Substanzen/.test(s),'Weiterschicken gibt Text und Startadresse mit, '+s.length+' Zeichen');
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'nichts ragt seitlich hinaus');ok([...host].join()==='baluu0815.github.io','ruft nur die eigene Seite auf: '+[...host].join(', '));
await x.setOffline(true);await p.goto(U,{timeout:20000});await p.waitForTimeout(700);ok(await p.evaluate(()=>!!document.querySelector('#fig')),'ohne Netz da, Figur dabei');
ok(!err.length,'keine Fehler '+err.slice(0,3).join(' / '));await b.close();console.log(f?f+' durchgefallen':'Live-Seite: alles gut');process.exit(f?1:0)})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,400));process.exit(1)});
