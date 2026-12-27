// Verdeckt die Uhr auf der Bühne eine Beschriftung oder einen Knopf? In allen Größen, ganzer Körper und nah dran
const {F}=require('./sprache');
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();let f=0;const zeig=process.argv[2]==='rects';
await Promise.all([[320,568],[360,640],[360,740],[390,844],[412,915],[430,932],[667,375],[844,390],[932,430],[768,1024],[1024,768],[1280,800]].map(async([w,h])=>{
 const p=await b.newPage({viewport:{width:w,height:h},reducedMotion:'reduce'});await p.goto('file://'+process.cwd()+'/'+F);await p.waitForTimeout(500);
 for(const nah of [0,1]){if(nah){await p.evaluate(()=>document.querySelector('.lab[data-z=kiefer]').dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(500)}
  const r=await p.evaluate(()=>{const S=document.getElementById('buehne').getBoundingClientRect(),R=e=>{const q=e.getBoundingClientRect();return q.width&&q.height&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'?[q.left-S.left,q.top-S.top,q.right-S.left,q.bottom-S.top].map(Math.round):null};
   const o={};for(const g of document.querySelectorAll('#buehne .lab')){const t=g.querySelector('text');if(t&&+getComputedStyle(g).opacity>.1&&getComputedStyle(g).display!=='none'){const q=R(t);if(q)o['„'+g.textContent.trim()+'“']=q}}
   for(const id of ['ruhk','uhrk','zur','wer']){const e=document.getElementById(id);if(e&&e.offsetParent){const q=R(e);if(q)o['#'+id]=q}}
   return{u:document.getElementById('jetzt').offsetParent?R(document.getElementById('jetzt')):null,o,b:[Math.round(S.width),Math.round(S.height)]}});
  const x=r.u?Object.entries(r.o).filter(([,q])=>q[0]<r.u[2]&&q[2]>r.u[0]&&q[1]<r.u[3]&&q[3]>r.u[1]).map(e=>e[0]):[];if(x.length||!r.u)f++;
  console.log(`${w}x${h}`,nah?'nah ':'ganz','Uhr',JSON.stringify(r.u),x.length?'VERDECKT '+x.join(', '):r.u?'frei':'FEHLT');
  if(zeig&&!nah)console.log('    Bühne',r.b.join('x'),Object.entries(r.o).filter(([k,q])=>q[1]<70).map(([k,q])=>k+JSON.stringify(q)).join(' '))}
 await p.close()}));await b.close();console.log(f?f+' Stellen verdeckt oder ohne Uhr':'Uhr überall frei');process.exit(f?1:0)})();
