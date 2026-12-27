// Der Offline-Teil auf dem Webspace: aktuell mit Netz, da ohne Netz, und bei zähem Netz nach drei Sekunden die gespeicherte Fassung
const http=require('http'),fs=require('fs'),P=require('path'),{chromium}=require('playwright');
const W=P.join(__dirname,'..','..'),TY={html:'text/html',js:'text/javascript',png:'image/png',jpg:'image/jpeg',webmanifest:'application/manifest+json'};
let titel='Fassung A',warten=0,f=0;const ok=(b,t)=>{console.log(b?'ok':'✗',t);if(!b)f++};
const s=http.createServer((q,a)=>{const n=q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0].slice(1),d=P.join(W,n);
 if(!fs.existsSync(d)){a.writeHead(404);return a.end()}let i=fs.readFileSync(d);if(/^(index|en)\.html$/.test(n))i=String(i).replace(/<title>[^<]*/,'<title>'+titel);
 setTimeout(()=>{a.writeHead(200,{'content-type':TY[n.split('.').pop()]||'text/plain','cache-control':'no-store'});a.end(i)},warten)});
s.listen(0,async()=>{const U='http://localhost:'+s.address().port+'/',b=await chromium.launch(),x=await b.newContext(),p=await x.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto(U);await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(600);
 titel='Fassung B';await p.reload();ok(await p.title()==='Fassung B','mit Netz gleich die neue Fassung: '+await p.title());await p.waitForTimeout(400);
 titel='Fassung C';warten=9000;let t=Date.now();await p.reload();t=Date.now()-t;ok(await p.title()==='Fassung B'&&t<6000,`zähes Netz: gespeicherte Fassung nach ${(t/1000).toFixed(1)} s`);
 warten=0;await x.setOffline(true);await p.waitForTimeout(200);await p.reload();ok(/^Fassung/.test(await p.title())&&await p.evaluate(()=>!!document.querySelector('#fig')),'ohne Netz da, Figur dabei');
 // Ohne Netz geht auch der Wechsel der Sprache, hin und zurück, und der Bereich bleibt
 const spr=()=>p.evaluate(()=>document.documentElement.lang+' '+location.pathname+location.hash+' '+!!document.querySelector('#fig'));await p.evaluate(()=>{location.hash='mischen'});await p.waitForTimeout(150);await p.locator('footer [data-spr]').first().click();await p.waitForTimeout(700);let w=await spr();ok(w==='en /en.html#mischen true','ohne Netz auf Englisch: '+w);await p.locator('footer [data-spr]').first().click();await p.waitForTimeout(700);w=await spr();ok(w==='de /#mischen true','und zurück auf Deutsch: '+w);
 const m=await p.evaluate(async()=>{const o=[];for(const k of await caches.keys())for(const r of await (await caches.open(k)).keys())o.push(new URL(r.url).pathname);return{o,l:localStorage.length,s:sessionStorage.length,c:document.cookie}});
 ok(!m.l&&!m.s&&!m.c&&m.o.every(u=>/^\/(|index\.html|en\.html|manifest(-en)?\.webmanifest|icon-[a-z0-9]+\.png|sw\.js|vorschau(-en)?\.jpg)$/.test(u)),'gespeichert ist nur die Seite selbst: '+m.o.join(' '));
 ok(!err.length,'keine Fehler '+err.join());await b.close();s.close();console.log(f?f+' durchgefallen':'Offline-Teil: alles gut');process.exit(f?1:0)});
