// Schwacher Empfang: Solange das Programm fehlt, darf keine halbe Figur dastehen, und danach darf nichts springen.
// Sehr altes Handy: Läuft das Programm gar nicht, muss das Wichtigste trotzdem zu lesen sein.
const http=require('http'),fs=require('fs'),{chromium}=require('playwright');
const S=process.env.SEITE||'neu.html',en=S==='en.html',T=fs.readFileSync('app/'+S,'utf8'),i=T.indexOf('<script>');
(async()=>{const F=[];let n=0;const muss=(gut,was)=>{n++;if(!gut){F.push(was);console.log('FEHLER',was)}};
 // /langsam schickt erst alles bis zum Programm und den Rest auf Zuruf, /kaputt hat ein Programm, das der Browser nicht versteht
 const rest={},srv=http.createServer((q,r)=>{r.writeHead(200,{'content-type':'text/html; charset=utf-8'});if(q.url.startsWith('/kaputt'))return r.end(T.replace('<script>{','<script>{const =;'));if(!q.url.startsWith('/langsam'))return r.end();r.write(T.slice(0,i));rest[q.url]=()=>r.end(T.slice(i))}).listen(0);
 const O='http://localhost:'+srv.address().port,b=await chromium.launch(),W=t=>new Promise(r=>setTimeout(r,t));
 const sieht=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return false;const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.visibility==='visible'&&r.width>0&&r.height>0&&+c.opacity>.01},s);
 const oben=p=>p.evaluate(()=>Math.round(document.querySelector('#buehne').getBoundingClientRect().top+scrollY));
 await Promise.all([[360,740],[390,844],[1280,800]].map(async([w,h])=>{const c=await b.newContext({viewport:{width:w,height:h},locale:en?'en-GB':'de-AT'}),g=w+' breit: ';
  let p=await c.newPage();const A='/langsam'+w,l=p.goto(O+A);while(!rest[A])await W(20);await p.waitForSelector('footer',{state:'attached'});await W(150);
  muss(!await sieht(p,'#fig'),g+'Figur ist schon vor dem Programm zu sehen');muss(!await sieht(p,'#wer')&&!await sieht(p,'#jetzt'),g+'leere Knöpfe vor dem Programm');muss(!await sieht(p,'.nix'),g+'sagt zu früh, dass es nicht läuft');
  await W(1700);muss(await sieht(p,'.laedt'),g+'kein Hinweis, dass noch geladen wird');const y=await oben(p);rest[A]();await l;await W(400);const z=await oben(p);
  muss(Math.abs(y-z)<=1,g+`Bühne springt beim Laden von ${y} auf ${z}`);muss(await sieht(p,'#fig')&&await sieht(p,'#wer'),g+'Figur fehlt nach dem Laden');muss(!await sieht(p,'.laedt')&&!await sieht(p,'.nix'),g+'Ladehinweis bleibt stehen');
  muss(await p.evaluate(()=>['L','R'].every(s=>(document.querySelector(`#arm${s} .bd`).getAttribute('d')||'').length>50)),g+'Arme fehlen');
  await p.evaluate(()=>{location.hash='notfall'});await W(200);muss(await p.evaluate(()=>!!document.querySelector('#nk [data-ns]')),g+'Hilfe-Führung startet nicht');await p.close();
  // Programm läuft nicht
  p=await c.newPage();const E=[];p.on('pageerror',e=>E.push(e.message));await p.goto(O+'/kaputt');await W(250);muss(E.length,g+'das kaputte Programm lief trotzdem, die Prüfung taugt nichts');
  muss(await sieht(p,'.nix')&&!await sieht(p,'.laedt')&&!await sieht(p,'#fig')&&!await sieht(p,'#frage')&&!await sieht(p,'#mischen'),g+'ohne Programm steht Totes da oder der Hinweis fehlt');
  const N=await p.evaluate(()=>({t:document.querySelector('#nk').innerText,r:!!document.querySelector('.rufe[href="tel:144"]').offsetParent,b:document.documentElement.scrollWidth-innerWidth,l:[...document.querySelectorAll('nav a')].filter(a=>a.offsetParent).filter(a=>!document.querySelector(a.hash).offsetHeight).map(a=>a.hash)}));
  muss(/144/.test(N.t)&&(en?/chest/:/Brustkorb/).test(N.t)&&(en?/recovery position/:/Seitenlage/).test(N.t)&&N.r,g+'Erste Hilfe fehlt ohne Programm');muss(N.b<=0,g+'ragt '+N.b+' Pixel hinaus');muss(!N.l.length,g+'Knöpfe ins Leere: '+N.l);
  if(process.argv[2])await p.screenshot({path:`${process.argv[2]}/laden-${S.slice(0,2)}-${w}.png`,fullPage:true});await c.close()}));
 console.log(n,'Punkte geprüft,',F.length?F.length+' Fehler':'alles gut');await b.close();srv.close();srv.closeAllConnections&&srv.closeAllConnections()})();
