// Prüft den Umschalter Frau, Mann, Divers in allen Zuständen
const {F,EN,t}=require('./sprache');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{
const h=fs.readFileSync(F,'utf8').replace(/view\(\);messen\(\);\s*\}<\/script>/,'view();messen();window.__t={GN,GH,GS,GD,T,alle,bei,wer,zuS,zuD,S,Fig,get kp(){return kp},get st(){return st},get reit(){return reit}}}</script>');const nur=process.argv[2]?[process.argv.slice(2).map(Number)]:[[390,844],[320,568],[1280,800]],D='app/wer'+(EN?'-en':'')+(process.argv[2]||'')+'.html',LOS=t('Was ist grad los?'),OFT=[t('Bei Frauen oft anders'),t('Bei Männern oft anders')].map(x=>x+'|'+LOS);
// Sucht nach etwas, das bei dieser Figur versteckt ist
const SUCH=(EN?[['m','missed period'],['f','erection won t go down'],['f','binder'],['m','birth control pill']]:[['m','regel bleibt aus'],['f','dauererektion'],['f','binder'],['m','antibabypille']]).map((x,i)=>[...x,t(['Regel bleibt aus','Erektion geht nicht weg','Überhitzt','Speiben, kotzen'][i])]);fs.writeFileSync(D,h);
let fehl=[],n=0;const ok=(b,t)=>{n++;if(!b)fehl.push(t)};
const b=await chromium.launch();
for(const [w,hh] of nur){
 const p=await b.newPage({viewport:{width:w,height:hh}});p.on('pageerror',e=>fehl.push('JS '+e.message));p.on('console',m=>m.type()==='error'&&fehl.push('CON '+m.text()));
 await p.goto('file://'+process.cwd()+'/'+D);await p.waitForTimeout(300);
 if(w===390){const r=await p.evaluate(()=>{const f=[],{GN,GH,GS,GD,T,alle,S}=__t,N=new Set(alle.map(o=>o.e.n));
  GN.forEach(g=>{g[0].split('|').forEach(x=>N.has(x)||f.push('GN fehlt '+x));if(!/^[fmb]$/.test(g[1]))f.push('GN wer '+g[1]);if(!g[3]||!g[3].length)f.push('GN ohne Quelle '+g[0]);g[3].forEach(u=>new URL(u))});
  for(const k of 'fm')GH[k].forEach(([t,p,n])=>{const o=alle.find(o=>o.p===p&&o.e.n===n);if(!o)return f.push('GH fehlt '+n);if(o.e.g&&o.e.g!==k)f.push('GH versteckt '+n);if(!o.e.g&&!GN.some(g=>g[1]===k&&g[0].split('|').includes(n)))f.push('GH ohne Hinweis '+k+' '+n)});
  // Jeder Hinweis soll auch über die Startseite erreichbar sein
  GN.filter(g=>g[1]!=='b').forEach(g=>g[0].split('|').some(n=>GH[g[1]].some(x=>x[2]===n))||f.push('Hinweis nicht auf der Startseite: '+g[1]+' '+g[0]));
  for(const i in GS){if(!S.some(s=>s[0]===i))f.push('GS fehlt '+i);GS[i].forEach(x=>{if(!x[2].length)f.push('GS ohne Quelle');x[2].forEach(u=>new URL(u))})}
  return f});r.forEach(x=>fehl.push(x));n+=100}
 for(const k of ['f','m','a','m','f','a']){
  await p.click(`#wer [data-fig=${k}]`);await p.waitForTimeout(620);
  const z=await p.evaluate(()=>({kp:__t.kp,w:document.getElementById('fig').dataset.wer,an:[...document.querySelectorAll('#wer [aria-pressed=true]')].map(b=>b.dataset.fig).join(),lz:[...document.querySelectorAll('.lab')].filter(l=>l.querySelector('.lz').getAttribute('d')).map(l=>l.dataset.z).join(),al:document.querySelectorAll('.lab[aria-label]').length,ch:[...document.querySelectorAll('.ganz .zg')].length,h2:[...document.querySelectorAll('#info h2')].map(x=>x.textContent).join('|'),minus:document.querySelectorAll('[data-o="-1"]').length,quer:document.documentElement.scrollWidth-innerWidth,tr:document.getElementById('dreh').getAnimations().length,sc:document.getElementById('dreh').getBoundingClientRect().width}));
  ok(z.kp===k&&z.w===k&&z.an===k,`${w} ${k}: Zustand ${JSON.stringify(z)}`);ok(z.minus===0,`${w} ${k}: Chip ohne Ziel`);ok(z.quer<=0,`${w} ${k}: quer ${z.quer}`);ok(z.sc>60,`${w} ${k}: Figur bleibt schmal ${z.sc}`);
  ok(k==='a'?!z.lz&&!z.al&&!z.ch:z.lz.length>8&&z.al===z.lz.split(',').length&&z.ch===2,`${w} ${k}: Zeichen ${z.lz} ${z.al} ${z.ch}`);ok(k==='a'?z.h2===LOS:OFT.includes(z.h2),`${w} ${k}: Überschriften ${z.h2}`);
  if(w===390&&k!=='a')console.log(k,z.lz);
 }
 // Alle Beschwerden und alle Drogen in allen drei Figuren
 for(const k of 'afm'){const r=await p.evaluate(async k=>{const f=[];let n=0;const {wer,zuS,zuD,T,S,alle}=__t,wart=()=>new Promise(r=>setTimeout(r,12));wer(k);await wart();
   for(const pp in T){zuS(pp);await wart();await wart();for(let i=0;i<__t.reit.length;i++){document.getElementById('r'+i).click();const e=__t.reit[i],a=document.getElementById('art');n++;
     if(k!=='a'&&e.g&&e.g!==k)f.push(k+' zeigt '+e.n);if(/undefined|NaN|\[object/.test(a.innerHTML))f.push(k+' kaputt '+e.n);if(document.documentElement.scrollWidth>innerWidth)f.push(k+' quer '+e.n);
     const soll=__t.GN.filter(g=>g[0].split('|').includes(e.n)&&(k==='a'||g[1]===k||(g[1]==='b'&&k==='m'))),ist=a.querySelectorAll('.gn>div').length;if(ist!==soll.length)f.push(`${k} ${e.n}: ${ist} statt ${soll.length} Hinweise`);
     const tz=!!document.getElementById('r'+i).querySelector('.zg'),ts=k!=='a'&&(e.g===k||__t.GN.some(g=>g[1]===k&&g[0].split('|').includes(e.n)));if(tz!==ts)f.push(`${k} ${e.n}: Reiter-Zeichen ${tz}`);
     soll.forEach(g=>g[3].forEach(u=>{if(![...a.querySelectorAll('.q a')].some(x=>x.getAttribute('href')===u))f.push('Quelle fehlt '+e.n+' '+u)}))}}
   for(const s of S){zuD(s[0]);await wart();await wart();n++;const i=document.getElementById('info');if(/undefined|NaN|\[object/.test(i.innerHTML))f.push(k+' Droge kaputt '+s[0]);const ist=document.querySelectorAll('#gs .gn>div').length,soll=(__t.GS[s[0]]||[]).filter(x=>k==='a'||x[0]===k).length;if(ist!==soll)f.push(`${k} ${s[0]}: ${ist}/${soll}`);
     const v=[...i.querySelectorAll('#neb [data-o]')].map(c=>alle[c.dataset.o].e).filter(e=>k!=='a'&&e.g&&e.g!==k);if(v.length)f.push(k+' '+s[0]+' zeigt '+v.map(e=>e.n))}
   return{f,n}},k);n+=r.n;fehl.push(...r.f.map(x=>w+' '+x))}
 // Droge offen: umschalten lässt Aufgeklapptes offen und startet den Ablauf nicht neu
 await p.evaluate(()=>{__t.wer('a');__t.zuD('mdma')});await p.waitForTimeout(200);
 const d=await p.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));document.querySelector('[data-st="3"]').click();await W(50);const D=[...document.querySelectorAll('#info details')];D[2].open=true;D[0].open=false;const v=D.map(x=>x.open).join(),z=document.getElementById('zt').textContent,play=document.getElementById('play').firstChild;document.querySelector('#wer [data-fig=f]').click();await W(700);return{v,n:[...document.querySelectorAll('#info details')].map(x=>x.open).join(),z,z2:document.getElementById('zt').textContent,g:play===document.getElementById('play').firstChild}});
 ok(d.v===d.n&&d.z===d.z2&&d.g,`${w} Droge umschalten ${JSON.stringify(d)}`);
 // Zurück merkt sich Aufgeklapptes auch nach dem Umschalten
 const e=await p.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));document.querySelector('#neb details [data-o]').click();await W(120);document.querySelector('#wer [data-fig=m]').click();await W(100);document.getElementById('zur').click();await W(200);return[...document.querySelectorAll('#info details')].filter(x=>x.open).map(x=>x.firstElementChild.textContent.replace(/ \(.*/,'')).join('|')});ok(e===t('In den Tagen danach'),`${w} Zurück: offen ist ${e}`);
 // Versteckte Beschwerde über die Suche: dann Divers
 const s=await p.evaluate(async SUCH=>{const W=t=>new Promise(r=>setTimeout(r,t)),o=[];for(const [k,q,n] of SUCH){__t.wer(k);location.hash='koerper';await W(80);const i=document.getElementById('frage');i.value=q;i.dispatchEvent(new Event('input'));await W(20);const b=document.querySelector('#hits .chip');const t=b&&b.textContent;b&&b.click();await W(120);o.push([q,t,__t.kp,__t.st.e&&__t.st.e.n===n,document.querySelectorAll('#art .gn').length,document.getElementById('msg').textContent])}return o},SUCH);
 s.forEach(x=>{ok(x[2]==='a'&&x[3],w+' Suche '+JSON.stringify(x));if(w===390)console.log(JSON.stringify(x))});
 // Schnell hintereinander klicken
 const c=await p.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));location.hash='koerper';await W(80);for(const k of ['f','m','a','f','a','m','f'])document.querySelector(`#wer [data-fig=${k}]`).click();await W(900);const g=document.getElementById('dreh');return[__t.kp,document.getElementById('fig').dataset.wer,getComputedStyle(g).transform,g.getAnimations().length]});ok(c[0]==='f'&&c[1]==='f'&&/none|matrix\(1, 0, 0, 1/.test(c[2])&&c[3]===0,w+' schnell '+JSON.stringify(c));
 // Knopf „Alles zeigen“
 const g=await p.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));document.querySelector('.alls').click();await W(700);return[__t.kp,scrollY,document.activeElement.dataset.fig]});ok(g[0]==='a'&&g[1]===0&&g[2]==='a',w+' Alles zeigen '+JSON.stringify(g));
 // Atmen, Uhr, Notfall: kein Umschalter
 for(const q of ['[data-ruhe]','[data-uhr]']){const v=await p.evaluate(async q=>{const W=t=>new Promise(r=>setTimeout(r,t));location.hash='koerper';await W(80);[...document.querySelectorAll(q)].find(x=>x.offsetParent).click();await W(150);return document.getElementById('wer').offsetParent===null},q);ok(v,w+' '+q+' zeigt Umschalter')}
 await p.close()}
console.log('Prüfungen:',n,'Fehler:',fehl.length);fehl.slice(0,40).forEach(x=>console.log(' -',x));await b.close()})()
