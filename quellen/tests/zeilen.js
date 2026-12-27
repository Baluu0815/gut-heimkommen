// Zu enge Zeilen und zu lange Knöpfe in allen Ansichten finden (Handy 360 und 390)
const {F}=require('./sprache');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let n=0;
await Promise.all([360,390].map(async w=>{const p=await b.newPage({viewport:{width:w,height:844},hasTouch:true});await p.goto('file://'+process.cwd()+'/'+F);
const pr=async wo=>{const r=await p.evaluate(()=>{const o=[];const s=e=>e.checkVisibility();
for(const e of document.querySelectorAll('main summary')){if(!s(e))continue;const g=document.createRange();g.selectNodeContents(e);const t=g.getBoundingClientRect(),k=e.getBoundingClientRect(),a=Math.min(t.top-k.top,k.bottom-t.bottom);if(a<7)o.push(['eng '+a.toFixed(0)+'px',e.innerText.slice(0,60)])}
for(const e of document.querySelectorAll('main .chip,main .bt,nav a')){if(!s(e))continue;const t=e.innerText.trim();if(t.length>42||e.getBoundingClientRect().height>64)o.push(['langer Knopf '+Math.round(e.getBoundingClientRect().height)+'px',t.slice(0,60)])}
return o});for(const x of r){n++;console.log(w,wo,x.join(' | '))}};
await pr('start');for(const h of['substanzen','mischen','supplements','tipps','testen','notfall']){await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(80);await pr(h)}
await p.evaluate(()=>{location.hash='testen'});await p.waitForTimeout(60);for(let i=0;i<6;i++){await p.evaluate(i=>document.querySelector(`[data-ort="${i}"]`).click(),i);await pr('Ort '+i)}
const ds=await p.evaluate(()=>[...new Set([...document.querySelectorAll('#subs [data-d]')].map(e=>e.dataset.d))]);for(const d of ds){await p.evaluate(d=>{location.hash='koerper';document.querySelector(`#subs [data-d="${d}"]`).click()},d);await p.waitForTimeout(40);await p.evaluate(()=>document.querySelectorAll('#info details').forEach(x=>x.open=true));await pr('Droge '+d)}
await p.close()}));console.log('Auffälliges:',n);await b.close()})();
