// Tippt man auf das Wort oder den Punkt einer Beschriftung, geht dann wirklich diese Stelle auf? Echte Koordinaten, nicht nur ein Klick-Ereignis
const {F}=require('./sprache');
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();let f=0,n=0;const alle=process.argv[2]==='alle';
await Promise.all([[320,568],[360,640],[360,780],[390,844],[412,915],[430,932],[667,375],[768,1024],[1280,800]].map(async([w,h])=>{
 const p=await b.newPage({viewport:{width:w,height:h},reducedMotion:'reduce'});await p.goto('file://'+process.cwd()+'/'+F);await p.waitForTimeout(700);
 const r=await p.evaluate(()=>{const o=[];for(const g of document.querySelectorAll('.lab')){if(getComputedStyle(g).display==='none'||+getComputedStyle(g).opacity<.1)continue;
   const t=g.querySelector('text'),ks=[...g.querySelectorAll('circle')],k=ks[ks.length-1];const M=e=>{const q=e.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]};
   for(const[was,e]of[['Wort',t],['Punkt',k]]){if(!e)continue;g.scrollIntoView({block:'center'});const[x,y]=M(e);const d=document.elementFromPoint(x,y);const l=d&&d.closest('.lab');
    o.push({z:g.dataset.z,was,x:Math.round(x),y:Math.round(y),trifft:l?l.dataset.z:d?(d.id||d.closest('[id]')?.id||d.tagName):'nichts'})}}return o});
 for(const q of r){n++;if(q.trifft!==q.z){f++;console.log(`${w}x${h}  ${q.was} „${q.z}" trifft ${q.trifft}`)}else if(alle)console.log(`${w}x${h}  ok ${q.was} ${q.z}`)}
 await p.close()}));await b.close();console.log(f?`${f} von ${n} Tipps landen woanders`:`Alle ${n} Tipps treffen`);process.exit(f?1:0)})();
