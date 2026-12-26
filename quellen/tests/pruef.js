// Statische Prüfung der Daten gegen Figur, Quellen und Drogen
const fs=require('fs'),b=process.cwd()+'/src/',R=f=>fs.readFileSync(b+f,'utf8');
const src=R('_alt.js')+R('daten.js')+R('daten2.js');
const X=new Function(src+';return{S,SRC,M,P,QU,T,W,W2,WI,GR,KU,FIX,DA,MD,ML,LA,SU,ZI,NF,PL,SG,TY}')();
const {S,SRC,M,P,QU,T,W,W2,WI,GR,KU,FIX,DA,MD,ML,LA,SU,ZI,NF,PL,TY}=X;Object.assign(W,W2);
const ids=S.map(s=>s[0]),svg=R('fig.svg'),css=R('fig.css'),rig=R('rig.js'),app=R('app.js');
const fx=new Set([...svg.matchAll(/data-k="([^"]+)"/g)].map(m=>m[1]));[...css.matchAll(/data-fx~=([a-zA-Z]+)/g)].forEach(m=>fx.add(m[1]));[...rig.matchAll(/extra\.has\('([a-z]+)'\)/g)].forEach(m=>fx.add(m[1]));
const pose=new Set([...rig.matchAll(/^([a-z]+):t=>/gm)].map(m=>m[1])),cam=new Set([...app.match(/const CAM=\{(.*?)\};/)[1].matchAll(/([a-z0-9]+):\[/g)].map(m=>m[1]));
let f=0;const bad=(...a)=>{f++;console.log('FEHLER',...a)};
const chk=(wo,a,p,c)=>{(a||'').split(' ').filter(Boolean).forEach(x=>fx.has(x)||bad(wo,'Effekt',x));p&&!pose.has(p)&&bad(wo,'Haltung',p);c&&!cam.has(c)&&bad(wo,'Ausschnitt',c)};
for(const [p,L] of Object.entries(T)){if(!P[p])bad('Stelle',p);chk(p,'',null,P[p][2]);const n=new Set();for(const e of L){const wo=p+'/'+e.n;if(n.has(e.n))bad('doppelt',wo);n.add(e.n);for(const k of['n','z','k','w','h','x','r','a','p'])if(!e[k])bad(wo,'fehlt',k);if(e.h.length!==3)bad(wo,'Schritte',e.h.length);(e.d||'').split(' ').filter(Boolean).forEach(d=>ids.includes(d)||bad(wo,'Droge',d));chk(wo,e.a,e.p,e.c);if(e.q&&!QU[e.q])bad(wo,'Quelle',e.q);if(e.s&&!NF[e.s])bad(wo,'Schritt',e.s);if(e.z==='sos'&&!e.s)console.log('Hinweis: Notfall ohne eigenen Schritt:',wo);if(e.auch&&!P[e.auch])bad(wo,'auch',e.auch);if(!['jetzt','danach','dauer','sos'].includes(e.z))bad(wo,'Zeit',e.z)}}
for(const i of ids){for(const [n,o] of Object.entries({W,WI,KU,MD,SRC}))if(!o[i])bad(i,'fehlt in',n);chk('WI '+i,WI[i][1],WI[i][0]);if(!GR.some(g=>g[1].split(' ').includes(i)))bad(i,'nicht in Gruppe')}
GR.flatMap(g=>g[1].split(' ')).forEach(i=>ids.includes(i)||bad('Gruppe',i));
const find=(p,n)=>T[p]&&T[p].some(e=>e.n===n);FIX.forEach(([t,p,n])=>find(p,n)||bad('FIX',t));Object.entries(ML).forEach(([i,[t,p,n]])=>{const e=T[p]&&T[p].find(e=>e.n===n);e||bad('ML',i,n);e&&!e.d.split(' ').includes(i)&&bad('ML ohne Bezug',i,n)});ZI.forEach(z=>z[3]&&!find(z[3],z[4])&&bad('ZI',z[0]));const ja=i=>Object.values(T).flat().filter(e=>e.z==='jetzt'&&e.d.split(' ').includes(i));for(const [i,l] of Object.entries(TY))l.split('|').forEach(n=>ja(i).filter(e=>e.n===n).length===1||bad('TY',i,n));console.log('jetzt:',ids.map(i=>i+' '+ja(i).length+(TY[i]?'/'+TY[i].split('|').length:'')).join(', '));ids.forEach(i=>ML[i]||console.log('ohne Direktlink:',i));
Object.entries(NF).forEach(([k,s])=>{chk('NF '+k,s.f[0],s.f[1],s.f[2]);s.o.forEach(o=>NF[o[1]]||bad('NF',k,o[1]))});
Object.entries(LA).forEach(([k,[l]])=>l.forEach(([t,n,...v])=>v.reduce((a,b)=>a+b)!==100&&bad('Labor',k,v.join('+'))));
for(const m of [...R('app2.js').matchAll(/\['([^']+)','([a-z]+)','([^']+)'\]/g)])if(P[m[2]]&&!find(m[2],m[3]))bad('Ruhe',m[1],m[3]);
// Mischen: gleich in beide Richtungen
const mixsrc=/const OP=.*?\};/s.exec(require('fs').readFileSync(process.cwd()+'/src/bau.py','utf8'))[0]+R('_mix.txt');
const {mix,all,L}=new Function('S','M',mixsrc+';return{mix,all,L}')(S,M);let zahl=[0,0,0];for(const [a] of all)for(const [c] of all){const x=mix(a,c),y=mix(c,a);if(x[0]!==y[0]||x[1]!==y[1])bad('Mix',a,c,x[0],y[0]);if(!x[1])bad('Mix leer',a,c);if(a<=c)zahl[x[0]]++}
console.log('Beschwerden',Object.values(T).flat().length,'Effekte',fx.size,'Haltungen',pose.size,'Mischungen',zahl.join('/'),'Fehler',f);
const per=ids.map(i=>[i,Object.values(T).flat().filter(e=>e.d.split(' ').includes(i)).length]);console.log(per.map(x=>x.join(' ')).join(', '));
