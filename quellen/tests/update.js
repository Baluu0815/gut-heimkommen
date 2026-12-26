// Update, während die Seite offen ist: nachgestelltes claude.hot. Bleibt der Ort? Wird nichts Persönliches weitergereicht?
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let f=0;const url='file://'+process.cwd()+'/app/neu.html';
const mach=async(art,daten,hash='')=>{const c=await b.newContext({viewport:{width:390,height:760}}),p=await c.newPage();p.on('pageerror',e=>{f++;console.log('FEHLER',e.message)});
 await p.addInitScript(([art,daten])=>{if(art==='ohne')return;const hot={snapshot:x=>{window.__s=x},data:daten};if(art==='sofort')hot.ready=x=>x(daten||{});if(art==='gleich')hot.ready=x=>setTimeout(()=>x(daten||{}),150);window.claude={hot}},[art,daten]);
 await p.goto(url+hash);await p.waitForTimeout(350);return p};
const wo=p=>p.evaluate(()=>{const s=[...document.querySelectorAll('main>section')].find(x=>!x.hidden).id;return s+' | '+(s==='notfall'?document.querySelector('#nk h3').textContent:s==='koerper'?document.querySelector('#info h2').textContent:document.querySelector('main>section:not([hidden]) h2').textContent)+' | '+Math.round(scrollY)});
const WEGE={start:[],ruhe:['[data-ruhe] >> visible=true'],uhr:['#uhrk','[data-ud=lsd]','[data-ut="120"]'],droge:['[data-d=koka]'],karte:['[data-d=keta]','.neb [data-o]'],mischen:['nav a[href="#mischen"]'],tipps:['nav a[href="#tipps"]'],notfall:['nav a[href="#notfall"]'],druecken:['nav a[href="#notfall"]','[data-ns=atmung]','[data-ns=druecken]']};
await Promise.all(['sofort','gleich','nurdaten'].map(async art=>{for(const [n,k] of Object.entries(WEGE)){const p=await mach(art,null);for(const x of k){await p.locator(x).first().click();await p.waitForTimeout(120)}
 if(n==='ruhe'||n==='tipps')await p.evaluate(()=>scrollTo(0,300));await p.waitForTimeout(80);
 const vor=await wo(p),d=await p.evaluate(()=>JSON.parse(JSON.stringify(__s()))),hash=await p.evaluate(()=>location.hash);await p.context().close();
 const roh=JSON.stringify(d);if(/koka|keta|lsd|mdma|\d{9,}/i.test(roh)||Object.keys(d).join()!=='o,s,y'){f++;console.log('ZU VIEL',roh)}
 for(const h of['',hash]){const q=await mach(art,d,h),nach=await wo(q),gut=/^(uhr)$/.test(n)?/Wann ist es vorbei\?/.test(nach):/^(droge|karte)$/.test(n)?/Was ist grad los/.test(nach):nach===vor;if(!gut)f++;
  if(!gut)console.log(gut?'ok':'FALSCH',art,n,roh,'|',vor,'→',nach);if(n==='ruhe'){await q.click('#zur');await q.waitForTimeout(150);if(!/Was ist grad los/.test(await wo(q))){f++;console.log('FALSCH zurück')}}await q.context().close()}}}));
for(const m of[{o:'constructor',s:'toString',y:'x'},{o:5},'text',{o:'notfall',s:'gibtsnicht',y:-5},{o:'ruhe',y:1e9}]){const p=await mach('gleich',m);console.log('Unsinn',JSON.stringify(m),'→',await wo(p));await p.context().close()}
const p=await mach('ohne',null);console.log('ohne claude →',await wo(p));console.log(f?f+' Fehler':'alles gut');await b.close()})()
