// Vorschaubild 1200x630 mit den drei Figuren der Seite. Aus dem Ordner quellen: node tests/bild.js aus.png [de|en]
// Schrift: npm pack @fontsource/roboto-condensed, entpackt nach quellen/schrift (oder Ordner in SCHRIFT angeben)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,AUS='thumb.png',L='de']=process.argv,Q=path.join(__dirname,'..'),SCH=process.env.SCHRIFT||path.join(Q,'schrift');
const TX={de:['Gut heimkommen','Was im Körper passiert. Und was hilft.','Augen','Herz','Kiefer','Atmung'],en:['Get home safe','What happens in your body. And what helps.','Eyes','Heart','Jaw','Breathing']}[L];
const f=n=>fs.readFileSync(path.join(SCH,`package/files/roboto-condensed-latin-${n}-normal.woff2`)).toString('base64');
(async()=>{const T=path.join(Q,`app/bild-${L}.html`);fs.writeFileSync(T,fs.readFileSync(path.join(Q,'app/neu.html'),'utf8').replace('view();messen();','view();messen();window.__f=Fig;'));
const b=await chromium.launch();
// 1. Jede Figur einzeln, durchsichtiger Hintergrund, dazu die Punkte für die Linien
const fig=async([w,fx,m,ms])=>{const p=await b.newPage({viewport:{width:460,height:560},deviceScaleFactor:2,colorScheme:'light'});p.on('pageerror',e=>console.log('FEHLER',e.message));await p.goto('file://'+T+'#tipps');await p.waitForTimeout(300);
 await p.addStyleTag({content:'body>*:not(#fig),html,body{background:none!important}body>*:not(#fig){display:none!important}#fig{position:fixed!important;inset:0;width:460px!important;height:560px!important}#labs,.floor,.club{display:none}'});
 await p.evaluate(([w,fx,m])=>{document.body.append(__f.el);__f.koerper(w);__f.nah(true);__f.set(fx,m,[-16,-40,460,560])},[w,fx,m]);await p.waitForTimeout(ms);
 const k=await p.evaluate(()=>{const m=q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]};return{al:m('#gsi .eye'),ar:m('#gsi .eye:nth-of-type(2)'),hz:m('#orga .hz'),mu:m('#gsi .mund'),lu:m('#orga .lunge .lu:nth-of-type(2)')}});
 const s=await p.screenshot({omitBackground:true});await p.close();return{k,b:s.toString('base64')}};
const [F,A,M]=await Promise.all([['f','pupg','tanz',1500],['a','teeth jaw pupg hfast sweat','party',1700],['m','','rave',1560]].map(fig));
// 2. Zusammensetzen: Mitte vorn, die anderen zwei etwas kleiner dahinter
const S=[[F,176,22,.94],[M,592,22,.94],[A,370,-6,1.04]],o=(i,q)=>{const [x,X,Y,s]=S[i];return[X+x.k[q][0]*s,Y+x.k[q][1]*s]};
const p=await b.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});const li=(x,y,[a,b],t,re)=>`<g><path d="M${x},${y}L${a},${b}" fill="none" stroke="#efe7ff" stroke-width="3"/><circle cx="${a}" cy="${b}" r="7" fill="#22103d" stroke="#efe7ff" stroke-width="4"/><text x="${x+(re?10:-10)}" y="${y+14}" text-anchor="${re?'start':'end'}">${t}</text></g>`;
const v=([x,y],a,b)=>[x+a,y+b],fa=v(o(0,'al'),-15,1),fh=v(o(0,'hz'),-6,4),mk=v(o(1,'mu'),30,8),ml=v(o(1,'lu'),10,22);
await p.setContent(`<style>@font-face{font-family:RC;font-weight:800;src:url(data:font/woff2;base64,${f(800)})}@font-face{font-family:RC;font-weight:700;src:url(data:font/woff2;base64,${f(700)})}
*{margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 36%,#6b4bc0 0,#3a2470 40%,#1a0f30 100%)}svg,img{position:absolute}svg{inset:0}text{font:800 42px RC;fill:#fff}h1,p{position:absolute;left:0;right:0;text-align:center;color:#22103d}h1{bottom:60px;font:800 88px/1 RC;letter-spacing:-.5px}p{bottom:24px;font:700 33px/1 RC}</style>
<svg viewBox="0 0 1200 630"><path d="M250,-10L-60,640H330Z" fill="#8d6fe0" opacity=".30"/><path d="M950,-10L870,640H1260Z" fill="#e0457b" opacity=".26"/><path d="M430,-10L560,640H900Z" fill="#2f9c8f" opacity=".20"/><path d="M770,-10L330,640H620Z" fill="#ffd84d" opacity=".10"/></svg>
${S.map(([x,X,Y,s])=>`<img src="data:image/png;base64,${x.b}" style="left:${X}px;top:${Y}px;width:${460*s}px;height:${560*s}px">`).join('')}
<svg viewBox="0 0 1200 630">${li(200,78,fa,TX[2])}${li(200,330,fh,TX[3])}${li(1000,110,mk,TX[4],1)}${li(1000,330,ml,TX[5],1)}<path d="M-10,520C150,470 330,452 600,452C840,452 1010,470 1210,520V640H-10Z" fill="#d8c9ff"/><circle cx="1052" cy="452" r="92" fill="url(#gl)"/><g transform="translate(1046 500) rotate(6) scale(1.650)"><path d="M-22,6V-26H22V6Z" fill="#7c5ad6"/><path d="M-29,-24L0,-50L29,-24Z" fill="#a78bf5"/><path d="M-15,6V-17H-4V6Z" fill="#22103d"/><rect x="3" y="-19" width="13" height="11" fill="#ffd84d"/></g><defs><radialGradient id="gl"><stop offset="0" stop-color="#ffd84d" stop-opacity=".6"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient></defs></svg><h1>${TX[0]}</h1><p>${TX[1]}</p>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:AUS});await b.close();fs.unlinkSync(T)})();
