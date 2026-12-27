// Viele Knöpfe finden ihre Beschwerde über den Namen. Beim Übersetzen darf dabei kein Verweis reißen. Läuft in beiden Sprachen
const {F}=require('./sprache'),fs=require('fs'),h=fs.readFileSync(F,'utf8');
const js=[...h.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
let f=0,n=0;const bad=(...a)=>{f++;console.log('FEHLER',...a)};
// Nur die Datenteile, ohne die Seite zu starten: alles bis zum ersten Zugriff auf das Dokument
const D=js.slice(js.indexOf('const S=['),js.indexOf('// ---- Figur')>0?js.indexOf('// ---- Figur'):undefined);
const hol=(N)=>{const i=js.search(new RegExp('(^|[;\\n])const '+N+'=','m'));if(i<0)return null;let k=js.indexOf('=',js.indexOf('const '+N+'=',i))+1,t=0,q='';for(let j=k;;j++){const c=js[j];if(q){if(c==='\\')j++;else if(c===q)q='';continue}if(c==="'"||c==='"'||c==='`'){q=c;continue}if('[{('.includes(c))t++;if(']})'.includes(c))t--;if(t===0&&(c===';'||c===','))return js.slice(k,j)}};
const LINK=new Proxy({},{has:(_,k)=>typeof k==='string'&&!['Object','Array','eval'].includes(k),get:(_,k)=>k===Symbol.unscopables?undefined:k in W?W[k]:(W[k]=lies(k))}),W={};
function lies(N){const s=hol(N);if(s==null)return undefined;return new Function('_',`with(_){return(${s})}`)(LINK)}
const [S,P,T,FIX,ML,TY,ZI,GN,GH,GR,KU,DA]=['S','P','T','FIX','ML','TY','ZI','GN','GH','GR','KU','DA'].map(lies);
const ids=S.map(s=>s[0]),alle=Object.values(T).flat(),find=(p,x)=>T[p]&&T[p].filter(e=>e.n===x).length===1;
for(const p in T){const s=new Set();for(const e of T[p]){n++;if(s.has(e.n))bad('zweimal derselbe Name',p,e.n);s.add(e.n)}}
FIX.forEach(([x,p,b])=>{n++;find(p,b)||bad('Schnellwahl',x,b)});
for(const i in ML){const [x,p,b]=ML[i];n++;find(p,b)||bad('Verweis der Droge',i,b)}
for(const i in TY)for(const b of TY[i].split('|')){n++;alle.filter(e=>e.n===b&&e.z==='jetzt'&&e.d.split(' ').includes(i)).length===1||bad('Typisch bei',i,b)}
ZI.forEach(z=>{n++;z[3]&&!find(z[3],z[4])&&bad('Supplements',z[0],z[4])});
GN.forEach(g=>g[0].split('|').forEach(b=>{n++;alle.some(e=>e.n===b)||bad('Hinweis Frau, Mann',b)}));
for(const k of 'fm')GH[k].forEach(([x,p,b])=>{n++;find(p,b)||bad('Startseite',k,x,b)});
// Und alle übrigen Dreierlisten [Text, Stelle, Beschwerde], etwa bei „Alles zu viel“ und in der Uhr
for(const m of js.matchAll(/\['([^']+)','([a-z]+)','([^']+)'\]/g))if(P[m[2]]){n++;find(m[2],m[3])||bad('Liste',m[1],m[2],m[3])}
ids.forEach(i=>{n++;KU[i]||bad('Kurzname fehlt',i)});
console.log(n,'Verweise geprüft, Fehler:',f);process.exit(f?1:0);
