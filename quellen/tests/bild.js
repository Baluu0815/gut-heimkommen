// Vorschaubild 1200x630 aus der Figur der App. node bild.js out.png [millisekunden]
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,out='thumb.png',ms='1700']=process.argv;
const h=fs.readFileSync('app/neu.html','utf8').replace(/view\(\);messen\(\);\s*\}<\/script>/,'view();messen();window.__f=Fig}</script>');fs.writeFileSync('app/bild.html',h);
const f=n=>fs.readFileSync(`schrift/package/files/roboto-condensed-latin-${n}-normal.woff2`).toString('base64');
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630},colorScheme:'dark',deviceScaleFactor:1});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/app/bild.html');
await p.addStyleTag({content:`@font-face{font-family:RC;font-weight:800;src:url(data:font/woff2;base64,${f(800)})}@font-face{font-family:RC;font-weight:700;src:url(data:font/woff2;base64,${f(700)})}
#tb{position:fixed;inset:0;z-index:999;background:radial-gradient(circle at 50% 38%,#4b2c91 0,#2a1a4a 42%,#1a0f30 100%);overflow:hidden}#tb>*{position:absolute;inset:0;width:1200px;height:630px}#tb .r text{font:800 42px RC;fill:#fff}#tb h1{inset:auto 0 60px;height:auto;margin:0;text-align:center;font:800 88px/1 RC;color:#22103d;letter-spacing:-.5px}#tb p{inset:auto 0 24px;height:auto;max-width:none;margin:0;text-align:center;font:700 33px/1 RC;color:#22103d}`});
await p.evaluate(()=>{const F=__f,t=document.createElement('div');t.id='tb';
 t.innerHTML=`<svg viewBox="0 0 1200 630"><path d="M250,-10L-60,640H330Z" fill="#8d6fe0" opacity=".30"/><path d="M950,-10L870,640H1260Z" fill="#e0457b" opacity=".32"/><path d="M430,-10L560,640H900Z" fill="#2f9c8f" opacity=".20"/><path d="M770,-10L330,640H620Z" fill="#ff8a5c" opacity=".14"/></svg><div id="tf"></div>
 <svg class="r" viewBox="0 0 1200 630"><g fill="none" stroke="#efe7ff" stroke-width="3"><path id="l1"/><path id="l2"/><path id="l3"/><path id="l4"/></g><g fill="#22103d" stroke="#efe7ff" stroke-width="4"><circle id="c1" r="8"/><circle id="c2" r="8"/><circle id="c3" r="8"/><circle id="c4" r="8"/></g>
 <text x="408" y="214" text-anchor="end">Hitze</text><text x="408" y="344" text-anchor="end">Herz</text><text x="786" y="86">Augen</text><text x="786" y="206">Kiefer</text>
 
 <defs><radialGradient id="gl"><stop offset="0" stop-color="#ffd84d" stop-opacity=".75"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient></defs><circle cx="852" cy="422" r="96" fill="url(#gl)"/><path d="M-10,520C150,470 330,452 600,452C840,452 1010,470 1210,520V640H-10Z" fill="#d8c9ff"/><g transform="translate(846 465) rotate(2.500) scale(1.750)"><path d="M-22,4V-26H22V4Z" fill="#7c5ad6"/><path d="M-29,-24L0,-50L29,-24Z" fill="#a78bf5"/><path d="M-15,4V-17H-4V4Z" fill="#22103d"/><rect x="3" y="-19" width="13" height="11" fill="#ffd84d"/></g></svg>
 <h1>Gut heimkommen</h1><p>Was im Körper passiert. Und was hilft.</p>`;document.body.append(t);document.getElementById('tf').append(F.el);F.weg();F.nah(true);F.set('teeth jaw mass pupg sweat hfast','party',[-242,-8,916,481]);document.body.classList.remove('heim')});
await p.waitForTimeout(+ms);
await p.evaluate(()=>{const $=i=>document.getElementById(i),s=__f.el.querySelector?__f.el:document,mid=(q,dx=0,dy=0)=>{const r=document.querySelector(q).getBoundingClientRect();return[r.x+r.width/2+dx,r.y+r.height/2+dy]};
 const auge=[...document.querySelectorAll('#head .eye')].map(e=>e.getBoundingClientRect()).sort((a,b)=>b.x-a.x)[0],J=mid('#head .jaw'),hz=mid('#torso .hz'),A=[auge.x+auge.width/2,auge.y+auge.height/2],kopf=mid('#head .hirn');window.__k={A,J,hz,kopf};
 const setz=(i,x,y,[a,b])=>{$('l'+i).setAttribute('d',`M${x},${y}L${a},${b}`);$('c'+i).setAttribute('cx',a);$('c'+i).setAttribute('cy',b)};
 setz(1,420,200,[kopf[0]-40,kopf[1]+12]);setz(2,420,330,[hz[0]-24,hz[1]-4]);setz(3,774,72,[A[0]+23,A[1]-4]);setz(4,774,192,[J[0]+44,J[1]-2])});
console.log(await p.evaluate(()=>JSON.stringify({k:__k,ids:[...document.querySelectorAll('#fig [id]')].map(e=>e.id).join(' '),kl:[...document.querySelectorAll('#head g,#torso g')].map(e=>e.getAttribute('class')).filter(Boolean).join(' ')})));
await p.screenshot({path:out});await b.close()})()
