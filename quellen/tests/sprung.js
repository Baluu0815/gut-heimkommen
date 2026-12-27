// Springt die Figur beim Wechsel der Bewegung kurz in die falsche Richtung?
const{chromium}=require('playwright'),fs=require('fs');(async()=>{
let h=fs.readFileSync('app/neu.html','utf8');
const a=/(blend=[^;]*;const u=blend,e=[^;]*;)/,z=/(view\(\);messen\(\);[^\n]*)\n\}<\/script>/;if(!a.test(h)||!z.test(h))throw Error('Anker weg');
h=h.replace(a,'$1(window.__e=window.__e||[]).push([+u.toFixed(3),+e.toFixed(3)]);').replace(z,'$1window.__f=Fig}</script>');
fs.writeFileSync('app/sprung.html',h);
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});
await p.goto('file://'+process.cwd()+'/app/sprung.html');await p.waitForTimeout(800);
const c=await p.context().newCDPSession(p);let schlecht=0;
for(const rate of [1,6]){await c.send('Emulation.setCPUThrottlingRate',{rate});
 const r=await p.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));const f=['tanz','ruhig','wank','frost','rave','muede','panik','weich'];const out=[];
  for(let i=0;i<24;i++){window.__e=[];
   // Wechsel aus einem Bildtakt heraus, wie beim Antippen auf einem langsamen Handy
   await new Promise(r=>requestAnimationFrame(()=>{const t=performance.now();while(performance.now()-t<12+i%4*12);__f.set('',f[i%8],'');r()}));await W(120);out.push(window.__e[0])}
  return out.filter(Boolean)});
 const neg=r.filter(x=>x[0]<0);schlecht+=neg.length;
 console.log('CPU /'+rate+':',r.length,'Wechsel,',neg.length,'mit Rücksprung, schlimmster Wert:',Math.min(...r.map(x=>x[1])));}
await b.close();console.log(schlecht?'FEHLER: die Figur springt rückwärts':'Kein Rücksprung');process.exit(schlecht?1:0)})()
