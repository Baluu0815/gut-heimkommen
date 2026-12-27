// Weiterschicken: richtiger Text, richtige Adresse, und ein Ausweg, wenn das Gerät kein Teilen-Menü hat
const {F,EN,t}=require('./sprache');
const{chromium}=require('playwright'),fs=require('fs'),P=require('path');let f=0;const ok=(b,t)=>{console.log(b?'ok':'✗ ',t);if(!b)f++};
const U='file://'+process.cwd()+'/'+F,ADR=(fs.readFileSync(P.join(__dirname,'..','..',EN?'en.html':'index.html'),'utf8').match(/og:url" content="([^"]+)"/)||[])[1];
const fehler=n=>`Promise.reject(new DOMException('x','${n}'))`;
// Name, was das Gerät kann, was danach dastehen soll
const FALL=[
 ['Teilen-Menü geht',{share:'Promise.resolve()'},{geteilt:1}],
 ['Teilen abgebrochen',{share:fehler('AbortError'),clip:'Promise.resolve()'},{geteilt:1}],
 ['Teilen verboten, kopieren geht',{share:fehler('NotAllowedError'),clip:'Promise.resolve()'},{geteilt:1,kopiert:1,m:EN?/^Copied/:/^Kopiert/}],
 ['altes Teilen hängt noch',{share:fehler('InvalidStateError'),clip:'Promise.resolve()'},{geteilt:1,kopiert:1,m:EN?/^Copied/:/^Kopiert/}],
 ['Gerät sagt, es kann das nicht teilen',{share:'Promise.resolve()',kann:false,clip:'Promise.resolve()'},{kopiert:1,m:EN?/^Copied/:/^Kopiert/}],
 ['kein Teilen-Menü',{clip:'Promise.resolve()'},{kopiert:1,m:EN?/^Copied/:/^Kopiert/}],
 ['nur der alte Weg zum Kopieren',{clip:fehler('NotAllowedError'),alt:true},{alt:1,m:EN?/^Copied/:/^Kopiert/}],
 ['gar nichts geht',{clip:fehler('NotAllowedError'),alt:false},{alt:1,m:EN?/copy it yourself/:/kopier ihn selbst/,feld:true}]];
(async()=>{const b=await chromium.launch();
await Promise.all(FALL.map(async([n,k,s])=>{const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true}),err=[];p.setDefaultTimeout(4000);p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
 await p.addInitScript(`window.L={geteilt:[],kopiert:[],alt:0};const S=(n,v)=>Object.defineProperty(Navigator.prototype,n,{configurable:true,get:()=>v});
  S('share',${k.share?`d=>{L.geteilt.push(d);return ${k.share}}`:'undefined'});S('canShare',${k.share?`()=>${k.kann!==false}`:'undefined'});S('clipboard',{writeText:t=>{L.kopiert.push(t);return ${k.clip||fehler('NotAllowedError')}}});
  document.execCommand=()=>{L.alt++;return ${!!k.alt}}`);
 // Aufruf mitten aus einem Bereich: Der Bereich darf nicht im Link landen
 await p.goto(U+'#supplements');await p.waitForTimeout(400);await p.locator('#teil').tap();await p.waitForTimeout(250);
 const r=await p.evaluate(()=>({L,m:document.getElementById('teilm').textContent,feld:!document.getElementById('teilt').hidden,wert:document.getElementById('teilt').value,mark:document.getSelection().toString().length,breit:document.documentElement.scrollWidth<=innerWidth}));
 ok(r.L.geteilt.length===(s.geteilt||0)&&r.L.kopiert.length===(s.kopiert||0)+(s.alt?1:0)&&r.L.alt===(s.alt||0),n+': geteilt '+r.L.geteilt.length+', kopiert '+r.L.kopiert.length+', alter Weg '+r.L.alt);
 ok(s.m?s.m.test(r.m):r.m==='','  Meldung: '+(r.m||'keine'));ok(r.feld===!!s.feld,'  Feld zum Selberkopieren '+(r.feld?'da':'nicht da'));ok(r.breit,'  nichts ragt hinaus');
 const t=[...r.L.geteilt.map(d=>d.text),...r.L.kopiert,...(r.feld?[r.wert]:[])];ok(t.length>0&&new Set(t).size===1,'  überall derselbe Text');
 if(n===FALL[0][0]){const x=t[0],A=x.match(/https?:\/\/\S+/g)||[],w=await p.evaluate(()=>({k:document.querySelectorAll('#subs .kachel').length,nav:[...document.querySelectorAll('nav a')].map(a=>a.textContent.trim())}));
  ok(A.length===1&&A[0]===ADR,'  Link ist die Startseite, wie in der Vorschau: '+A.join(' '));ok(x.indexOf('http')<x.indexOf('@'),'  Link steht vor der Mailadresse, sonst sucht sich WhatsApp die falsche Vorschau');
  ok(x.includes(w.k+(EN?' substances':' Substanzen')),'  Zahl der Substanzen stimmt: '+w.k);ok(w.nav.length===6&&w.nav.every(q=>x.includes(' '+q+': ')),'  ein Satz zu jedem Bereich: '+w.nav.join(', '));
  ok((x.match(/\S+@\S+/g)||[]).join()==='gutheimkommen@proton.me','  nur die öffentliche Mailadresse');ok(Object.keys(r.L.geteilt[0]).sort().join()==='text,title','  sonst wird nichts mitgegeben')}
 if(s.m){await p.locator('nav a').filter({hasText:EN?'Tips':'Tipps'}).tap();await p.waitForTimeout(250);ok(await p.evaluate(()=>document.getElementById('teilm').textContent===''&&document.getElementById('teilt').hidden),'  beim Weitergehen ist die Meldung wieder weg')}
 ok(!err.length,'  keine Fehler '+err.join(' / '));await p.close()}));
// Wo der Knopf steht und wo nicht
const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true});p.setDefaultTimeout(4000);const da=()=>p.evaluate(()=>!!document.getElementById('teil').offsetParent);
for(const [h,s] of [['',true],['#substanzen',true],['#mischen',true],['#supplements',true],['#tipps',true],['#notfall',false]]){await p.goto('about:blank');await p.goto(U+h);await p.waitForTimeout(250);ok(await da()===s,`Knopf ${s?'da':'nicht da'}: ${h||'Start'}`)}
await p.goto('about:blank');await p.goto(U);await p.waitForTimeout(250);await p.locator('#ruhk').tap();await p.waitForTimeout(300);ok(!await da(),'Knopf nicht da: Mir ist grad alles zu viel');await p.locator('nav a').filter({hasText:EN?'Tips':'Tipps'}).tap();await p.waitForTimeout(300);ok(await da(),'danach in den Tipps wieder da');
await b.close();console.log(f?f+' durchgefallen':'Weiterschicken: alles gut');process.exit(f?1:0)})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,300));process.exit(1)});
