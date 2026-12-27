// Geht die Seite nach dem Öffnen ganz ohne Netz?
const {F}=require('./sprache');
const {chromium}=require('playwright');const http=require('http'),fs=require('fs');(async()=>{const t=fs.readFileSync(F);const s=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(t)}).listen(0,'127.0.0.1');await new Promise(r=>s.once('listening',r));const U='http://127.0.0.1:'+s.address().port+'/';
const b=await chromium.launch(),c=await b.newContext({viewport:{width:390,height:844},hasTouch:true}),p=await c.newPage();let n=0,e=0;await p.goto(U);await p.waitForTimeout(300);p.on('request',r=>{n++;console.log('ANFRAGE',r.url())});p.on('pageerror',x=>{e++;console.log('FEHLER',x.message)});await c.setOffline(true);
for(const h of['substanzen','mischen','supplements','tipps','testen','notfall','koerper']){await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(80)}
for(const d of['mdma','keta','koka']){await p.evaluate(d=>document.querySelector(`#reihe [data-d=${d}]`).click(),d);await p.waitForTimeout(150);await p.evaluate(()=>document.getElementById('zur').click());await p.waitForTimeout(80)}
await p.evaluate(()=>document.getElementById('ruhk').click());await p.waitForTimeout(150);console.log('Titel ohne Netz:',await p.textContent('#info h2'));console.log('Anfragen nach dem Öffnen:',n,'Fehler:',e);await b.close();s.close()})();
