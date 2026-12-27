// Vollständiger Browser-Test der App
const {F}=require('./sprache');
const {chromium}=require('playwright');const U='file://'+process.cwd()+'/'+F;
let f=0;const seen=new Set();const gr={};const bad=(...a)=>{const k=a.join(' ');if(seen.has(k))return;seen.add(k);f++;const m=k.replace(/^\S+ /,'').replace(/^[^:]*: /,''),g=gr[m]=gr[m]||{n:0,wo:k,s:new Set()};g.n++;g.s.add(k.split(' ')[0])};
const lauf=async(b,w,h,sch,rm)=>{const p=await b.newPage({viewport:{width:w,height:h},colorScheme:sch,reducedMotion:rm?'reduce':'no-preference',hasTouch:w<800});const tag=`${w}${sch[0]}${rm?'R':''}`;
 p.on('pageerror',e=>bad(tag,'SEITENFEHLER',e.message));p.on('console',m=>m.type()==='error'&&bad(tag,'KONSOLE',m.text()));
 await p.goto(U);await p.waitForTimeout(200);
 // Prüfung des sichtbaren Zustands
 await p.evaluate(()=>{window.pr=(wo)=>{const r=[],W=innerWidth,D=document.scrollingElement;if(D.scrollWidth>W)r.push('breiter als Schirm '+D.scrollWidth);
  const sec=[...document.querySelectorAll('main>section')].filter(s=>!s.hidden),t=sec.map(s=>s.innerText).join(' ');if(/undefined|NaN|\[object|null\b|\$\{/.test(t))r.push('kaputter Text: '+t.match(/.{0,40}(undefined|NaN|\[object|null\b|\$\{).{0,20}/)[0]);
  for(const e of document.querySelectorAll('button,a,select,input,summary')){if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')continue;const b=e.getBoundingClientRect();if(!b.width||!b.height)continue;const inl=getComputedStyle(e).display==='inline';if(!inl&&b.height<43.5)r.push(`klein ${Math.round(b.width)}x${Math.round(b.height)}: ${e.tagName} ${(e.textContent||e.id).trim().slice(0,30)}`);if(!inl&&b.width<43.5)r.push(`schmal ${Math.round(b.width)}: ${(e.textContent||e.id).trim().slice(0,30)}`);
   if(e.scrollWidth>e.clientWidth+1&&!inl&&e.tagName!=='SELECT'&&e.tagName!=='INPUT')r.push('Text läuft raus: '+(e.textContent||'').trim().slice(0,40));
   if(!e.closest('.reiter,.reihe')&&(b.left<-1||b.right>W+1))r.push('ragt raus: '+(e.textContent||'').trim().slice(0,40))}
  const tw=document.createTreeWalker(document.querySelector('main'),4);let n;while(n=tw.nextNode()){if(!n.data.trim())continue;const e=n.parentElement;if(e.closest('svg,[hidden],script,option')||!e.offsetParent)continue;const s=parseFloat(getComputedStyle(e).fontSize);if(s<13)r.push('Schrift '+s+': '+n.data.trim().slice(0,30))}
  return r.map(x=>wo+': '+x)}});
 const chk=async wo=>{for(const x of await p.evaluate(w=>pr(w),wo))bad(tag,x)};
 const zu=async(h,erw)=>{await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(60);const s=await p.evaluate(()=>[...document.querySelectorAll('main>section')].filter(s=>!s.hidden).map(s=>s.id).join());if(s!==erw)bad(tag,'#'+h,'zeigt',s);await chk('#'+h)};
 await chk('start');
 for(const [h,e] of [['substanzen','substanzen'],['drogen','substanzen'],['mischen','mischen'],['supplements','supplements'],['tipps','tipps,testen,beratung'],['ablauf','tipps,testen,beratung'],['testen','tipps,testen,beratung'],['beratung','tipps,testen,beratung'],['notfall','notfall'],['koerper','koerper'],['gibtsnicht','koerper']])await zu(h,e);
 // Alles aufklappen
 for(const h of ['supplements','mischen','notfall']){await zu(h,h);await p.evaluate(()=>document.querySelectorAll('main>section:not([hidden]) details').forEach(d=>d.open=true));await p.waitForTimeout(40);await chk('#'+h+' offen')}
 // Alle Stellen und Reiter
 const stellen=await p.evaluate(()=>[...new Set([...document.querySelectorAll('[data-z]')].map(e=>e.dataset.z))]);let nb=0;
 for(const z of stellen){await zu('koerper','koerper');await p.evaluate(z=>document.querySelector(`.lab[data-z=${z}],.ganz [data-z=${z}]`).dispatchEvent(new MouseEvent('click',{bubbles:true})),z);await p.waitForTimeout(25);
  const n=await p.evaluate(()=>document.querySelectorAll('[role=tab]').length);if(!n)bad(tag,z,'keine Reiter');
  for(let i=0;i<n;i++){nb++;await p.evaluate(i=>document.querySelectorAll('[role=tab]')[i].click(),i);const r=await p.evaluate(i=>{const a=document.querySelectorAll('[role=tab]'),s=[...a].filter(x=>x.getAttribute('aria-selected')==='true');return{ok:s.length===1&&s[0]===a[i],li:document.querySelectorAll('#art .tun li').length,t:document.querySelector('#art h3').textContent,off:document.body.classList.contains('offen')}},i);if(!r.ok||r.li!==3||!r.t||!r.off)bad(tag,z,i,JSON.stringify(r));if(w<800||i%3===0)await chk(z+'/'+r.t)}}
 // Alle Drogen, alle Wege, alle Schritte
 const dr=await p.evaluate(()=>[...document.querySelectorAll('#subs [data-d]')].map(e=>e.dataset.d));let nw=0;
 for(const d of dr){await p.evaluate(d=>document.querySelector(`#subs [data-d=${d}]`).click(),d);await p.waitForTimeout(25);await p.evaluate(()=>document.querySelectorAll('#info details').forEach(x=>x.open=true));await chk('Droge '+d);const nr=await p.evaluate(()=>document.querySelectorAll('[data-r]').length);
  for(let r=0;r<nr;r++){await p.evaluate(r=>document.querySelectorAll('[data-r]')[r].click(),r);for(let s=0;s<5;s++){nw++;await p.evaluate(s=>document.querySelector(`[data-st='${s}']`).click(),s);const t=await p.evaluate(()=>[document.getElementById('zt').textContent,document.getElementById('tx').textContent,document.getElementById('go').textContent]);if(t.some(x=>!x||/undefined/.test(x)))bad(tag,d,r,s,t.join('|'));if(s===1)await chk(`${d} Weg ${r}`)}}}
 // Erste Hilfe: jeder erreichbare Schritt
 await zu('notfall','notfall');const auf=['start'],da=new Set();while(auf.length){const k=auf.shift();if(da.has(k))continue;da.add(k);await p.evaluate(k=>{const b=document.createElement('button');b.dataset.ns=k;document.getElementById('nk').append(b);b.click()},k);await p.waitForTimeout(20);await chk('Hilfe '+k);(await p.evaluate(()=>[...document.querySelectorAll('#nk [data-ns]')].map(b=>b.dataset.ns))).forEach(x=>auf.push(x))}
 // Supplements und Orte
 await zu('supplements','supplements');for(const z of await p.evaluate(()=>[...document.querySelectorAll('[data-zi]')].map(b=>b.dataset.zi))){await p.evaluate(z=>document.querySelector(`[data-zi="${z}"]`).click(),z);const n=await p.evaluate(()=>document.querySelectorAll('#sup details').length);if(!n)bad(tag,'Filter',z,'leer');await chk('Filter '+z)}
 await zu('testen','tipps,testen,beratung');for(let i=0;i<6;i++){await p.evaluate(i=>document.querySelector(`[data-ort="${i}"]`).click(),i);await chk('Ort '+i)}
 console.log(tag,'Beschwerden',nb,'Wege',nw,'Hilfe',da.size);await p.close()};
(async()=>{const b=await chromium.launch();
 await Promise.all([[360,640,'light'],[390,844,'dark'],[390,700,'light',1],[700,900,'light'],[1200,800,'light'],[1440,900,'dark']].map(a=>lauf(b,...a)));
 // Mischen: alle Paare
 {const p=await b.newPage({viewport:{width:390,height:844}});await p.goto(U+'#mischen');await p.waitForTimeout(200);const r=await p.evaluate(()=>{const a=document.getElementById('a'),c=document.getElementById('b'),o=[...a.options].map(x=>x.value),bad=[];let n=0;for(const x of o)for(const y of o){a.value=x;c.value=y;c.dispatchEvent(new Event('change'));n++;const t=document.getElementById('res').innerText;if(t.length<40||/undefined/.test(t))bad.push(x+'+'+y);if(document.scrollingElement.scrollWidth>innerWidth)bad.push('breit '+x+y)}return[n,bad]});console.log('Mischen',r[0]);r[1].forEach(x=>bad('Mix',x));await p.close()}
 Object.entries(gr).slice(0,70).forEach(([m,g])=>console.log('✗',m,'|',g.n+'x',[...g.s].join(','),'| z. B.',g.wo.slice(0,70)));console.log(f?f+' Funde, '+Object.keys(gr).length+' verschiedene':'Alles sauber');await b.close()})();
