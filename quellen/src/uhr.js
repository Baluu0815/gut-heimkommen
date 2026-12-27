// ---- Wann ist es vorbei? Eine Frage nach der anderen, dann ein Berg. Läuft nur in diesem Tab
// Minuten seit dem Nehmen: spürbar frühestens, spätestens, am stärksten von, bis (0: nicht bekannt), vorbei frühestens, spätestens. Zuletzt Stunden Nachspiel.
// Vorbei heißt: frühester Beginn plus kürzeste Dauer bis spätester Beginn plus längste Dauer. Lieber zu spät als zu früh
const UZ={mdma:[[20,60,90,180,260,420,72]],speed:[[5,10,0,0,365,730,24],[30,45,120,240,390,765,24]],meth:[[5,15,0,0,375,1815,48],[30,60,0,0,390,1860,48],[0,2,0,0,360,1800,48]],koka:[[3,5,10,25,35,90,4]],crack:[[0,1,1,5,5,15,4]],mmc4:[[3,10,0,0,65,150,24],[30,45,45,120,150,345,24]],mmc:[[10,20,0,0,160,290,24],[30,60,0,0,270,420,24]],cmc:[[10,30,0,0,70,210,12],[30,60,0,0,150,300,12]],pvp:[[5,20,0,0,125,440,48],[15,30,0,0,135,450,48]],keta:[[5,15,15,45,45,195,4],[15,30,0,0,45,210,4]],lsd:[[30,90,120,240,480,840,24]],pilz:[[30,60,90,180,270,480,24]],cb:[[20,60,60,150,260,540,4],[1,10,0,0,125,250,4]],can:[[1,10,10,45,65,250,24],[30,120,120,240,270,720,24]],syn:[[0,5,0,0,180,480,24]],dmt:[[0,1,1,5,5,25,1]],lach:[[0,1,0,0,2,6,.5]],pop:[[0,1,0,0,2,6,.5]]};
const PM='https://pmc.ncbi.nlm.nih.gov/articles/',PB='https://pubmed.ncbi.nlm.nih.gov/',TS='https://github.com/TripSit/drugs';
const UQ={mdma:PM+'PMC6969135/',speed:[PM+'PMC6969135/',PB+'3663788/'],koka:PB+'10983846/',mmc4:PM+'PMC5026738/',mmc:PM+'PMC12449331/',keta:PM+'PMC5869899/',lsd:[PM+'PMC9018810/',PM+'PMC6969135/'],pilz:PM+'PMC9018810/',cb:PB+'37253161/',can:PM+'PMC8221366/',dmt:PM+'PMC13039932/'};
// Hier zählt nicht die Uhrzeit
const UN={ghb:'Meistens wirkt es 1 bis 3 Stunden, danach bist du noch zwei bis vier Stunden benommen. Das Gefährliche ist aber, dass jemand ganz plötzlich weg sein kann.',alk:'Dein Körper baut nur rund 0,1 bis 0,15 Promille pro Stunde ab, schneller geht es nicht. Und nach dem letzten Glas kann es noch eine Weile stärker werden.',benzo:'Je nach Mittel 4 bis über 12 Stunden, und benommen kannst du noch viel länger sein.',opi:'Es kann stundenlang dauern, und der Atem kann auch später noch aussetzen.',nita:'Auch wer wieder aufwacht, kann noch einmal aufhören zu atmen.',tram:'Es kommt verzögert und dauert mehrere Stunden. Dazu drohen Krampfanfälle.',prega:'Es kommt verzögert und dauert viele Stunden.',dxm:'Der Rausch kann bis zu 6 Stunden dauern. Steckt Paracetamol in der Packung, kommt die Gefahr aber erst Tage später. Ruf gleich 01 406 43 43 an, auch wenn es dir gut geht.',nbom:'Das ist kaum erforscht und dauert viele Stunden. Nicht allein bleiben, bis alles vorbei ist.',pmma:'Es kommt später als MDMA und dauert viele Stunden. Die Gefahr ist die Hitze.',nacht:'Es dauert unberechenbar lang. Das gehört ins Spital: 144 anrufen.'};
// uh: was gerade gewählt ist. ul: die letzte fertige Uhr, damit man sie nach einem Ausflug nicht neu stellen muss
const U0={d:'',v:-1,t:0},uh={...U0};let blick=null,uf='',ul=null;
const RO={Nase:'über die Nase',Schlucken:'geschluckt',Rauchen:'geraucht',Essen:'gegessen',Einatmen:'eingeatmet'};
const UI='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2.500"/></svg>';
const uZ=()=>UZ[uh.d][uh.v],uJ=()=>(Date.now()-uh.t)/6e4;
const uz=(ms,voll)=>{const d=new Date(ms),m=d.getMinutes();return d.getHours()+(m||voll?':'+String(m).padStart(2,'0'):'')};
const wt=(ms,k)=>ms-Date.now()>18*36e5||Date.now()-ms>18*36e5?new Date(ms).toLocaleDateString('de-AT',{weekday:k?'short':'long'}).replace('.',''):'';
const uhrz=ms=>wt(ms)?wt(ms)+', '+uz(ms)+' Uhr':uz(ms)==='0'?'Mitternacht':uz(ms)+' Uhr',zwi=(a,b)=>`zwischen ${/^\d+(:\d+)? Uhr$/.test(uhrz(a))&&/^\d+(:\d+)? Uhr$/.test(uhrz(b))?uz(a):uhrz(a)} und ${uhrz(b)}`;
const geg=(ms,g)=>{const x=wt(ms)?`am ${wt(ms)} gegen ${uz(ms)} Uhr`:'gegen '+uhrz(ms);return g?x[0].toUpperCase()+x.slice(1):x};
const uP=(z,t)=>t<z[1]?0:t>=z[5]+z[6]*60?7:t>=z[5]?6:t>=z[4]?5:!z[3]?4:t<z[2]?1:t<z[3]?2:3;
const UT=[['Das kommt grad erst','kommt es grad erst'],['Es wird noch stärker','wird es noch stärker'],['Jetzt ist es meistens am stärksten','ist es am stärksten'],['Das Stärkste ist meistens vorbei','ist das Stärkste vorbei'],['Du bist mittendrin','bist du mittendrin'],['Das klingt jetzt aus','klingt es aus'],['Jetzt kommt das Danach','kommt das Danach'],['Das sollte vorbei sein','sollte es vorbei sein']];
// Der Berg: weiche Linie durch wenige Punkte, ohne Zacken und ohne Überschwinger
const uT=z=>z[5]*1.17,uX=(z,t)=>12+336*Math.min(1,Math.max(0,t/uT(z)));
const uH=z=>{const T=uT(z),s=z[3]?z[2]:Math.min(z[1]*1.600,(z[1]+z[4])/2),k=z[3]||Math.max(s*1.050,z[4]*.72),P=[];
 for(const [t,h] of [[0,.02],[z[0],.05],[Math.max(s,T*.050),1],[Math.max(k,T*.090),1],[z[4],.45],[z[5],.05],[T,.02]])if(!P.length||t-P[P.length-1][0]>T*.012)P.push([t,h]);
 const n=P.length,D=[],m=[];for(let i=0;i<n-1;i++)D[i]=(P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]);
 for(let i=0;i<n;i++)m[i]=i===0?D[0]:i===n-1?D[n-2]:D[i-1]*D[i]<=0?0:2*D[i-1]*D[i]/(D[i-1]+D[i]);
 return t=>{t=Math.min(T,Math.max(0,t));let i=0;while(i<n-2&&t>P[i+1][0])i++;const h=P[i+1][0]-P[i][0],u=(t-P[i][0])/h;return(2*u**3-3*u*u+1)*P[i][1]+(u**3-2*u*u+u)*h*m[i]+(3*u*u-2*u**3)*P[i+1][1]+(u**3-u*u)*h*m[i+1]}};
const uY=h=>150-82*h;
const bergBild=z=>{const f=uH(z),T=uT(z),kurz=z[5]<=100,L=[...Array(113).keys()].map(i=>{const x=12+3*i;return`${x},${uY(f((x-12)/336*T)).toFixed(1)}`}).join('L'),a=uX(z,z[4]),b=uX(z,z[5]),st=uSt(z),
 lab=(m,i)=>kurz?(i?m+' Min.':i===0?'0':m):(m=>(wt(m,1)?wt(m,1)+' ':'')+uz(m,1))(i===0?uh.t:uR(uh.t+m*6e4,st));
 return`<svg viewBox="0 0 360 192" aria-hidden="true"><defs><clipPath id="ucl"><rect id="ucr" y="0" width="12" height="192"/></clipPath></defs>
 <text class="uno" x="350" y="19" text-anchor="end">So ungefähr,</text><text class="uno" x="350" y="35" text-anchor="end">bei jedem anders</text>
 <path class="ubf" d="M12,150L${L}L348,150Z"/><path class="ubp" clip-path="url(#ucl)" d="M12,150L${L}L348,150Z"/><path class="ubl" d="M${L}"/>
 <path class="ubo" d="M6,150H354"/><path class="ube" d="M${a.toFixed(1)},150H${b.toFixed(1)}"/>
 <g class="uha" transform="translate(337 150)"><path class="uh1" d="M-13,0V-15H13V0Z"/><path class="uh2" d="M-17,-14L0,-29L17,-14Z"/><path class="uh3" d="M-8,0V-10H-1V0Z"/><rect class="uh4" x="3" y="-11" width="7" height="6"/></g>
 <text class="utz" x="12" y="169">${lab(0,0)}</text><text class="uno" x="12" y="186">genommen</text><text class="utz" x="${a.toFixed(1)}" y="169" text-anchor="middle">${lab(z[4])}</text><text class="utz" x="${b.toFixed(1)}" y="169" text-anchor="middle">${lab(z[5],1)}</text><text class="uno" x="${((a+b)/2).toFixed(1)}" y="186" text-anchor="middle">meistens vorbei</text>
 <g id="umm"><text id="uml" y="-47" text-anchor="middle"></text><g class="umi"><path class="um1" d="M-1.500,-14L-5,-1.500M1.500,-14L5,-1.500"/><path class="um2" d="M0,-15V-23"/><path class="um3" d="M-4,-24L-11,-32M4,-24L10.500,-16"/><circle class="um4" cy="-35" r="6.500"/><path class="um5" d="M-6.700,-35.500A6.700,6.700 0 0 1 6.700,-35.500Z"/>${kp==='f'?'<path class="um5" d="M-7.700,-41.500a3,3 0 1 0 6,0a3,3 0 1 0 -6,0M1.700,-41.500a3,3 0 1 0 6,0a3,3 0 1 0 -6,0"/>':kp==='m'?'<path class="um5" d="M-6.600,-34.500C-6.600,-26.500 6.600,-26.500 6.600,-34.500L3.500,-32.500H-3.500Z"/>':''}</g></g></svg>`};
// Runden immer nach hinten, nie nach vorn
const uSt=z=>z[5]>240?30:z[5]>100?15:5,uR=(ms,s)=>Math.ceil(ms/6e4/s-.01)*s*6e4,mi=m=>m<=0?0:m<=10?Math.ceil(m):Math.ceil(m/5)*5;
const uDa=m=>m>=120?'zwei Stunden':m>=90?'eineinhalb Stunden':m>=60?'einer Stunde':m>=45?'einer Dreiviertelstunde':m>=30?'einer halben Stunde':'';
const zeitChips=z=>(z[5]<=30?[0,2,5,10,15,20,30,60]:z[5]<=250?[0,15,30,45,60,90,120,180,240]:z[5]<=900?[0,30,60,120,180,240,300,360,480,720,1440]:[0,60,120,240,360,480,720,1080,1440,2160]).map(m=>`<button class="chip" data-ut="${m}">${!m?'gerade eben':m<60?`vor ${m} Min.`:m===90?'vor 1½ Std.':m<1440?`vor ${m/60} Std.`:m===1440?'vor 1 Tag':'vor 1½ Tagen'}</button>`).join('');
const uS=t=>(wt(t)?wt(t)+' ':'')+uz(t,1),gewaehlt=()=>{const a=[['d',KU[uh.d]]];if(UZ[uh.d]&&UZ[uh.d].length>1&&uh.v>=0)a.push(['v',W[uh.d].v[uh.v][0]]);if(uh.t)a.push(['t',uS(uh.t)]);
 return`<div class="ugw"><span>Zum Ändern antippen</span>${a.map(([k,n])=>`<button class="chip" data-ua="${k}" aria-label="${n}, ändern">${n}</button>`).join('')}</div>`};
const weiter=()=>!ul||uh.d&&uh.d!==ul.d||uP(UZ[ul.d][ul.v],(Date.now()-ul.t)/6e4)>6?'':`<button class="bt uhb uwe" data-ul="1">${UI}Uhr läuft noch: ${KU[ul.d]} seit ${uS(ul.t)}</button>`;
const uFrage=(h,p,x)=>{Fig.set('frag','ruhig',CAM.oben);info.innerHTML=`<h2 tabindex="-1">${h}</h2>${uh.d?gewaehlt():''}${p}${x}${weiter()}`};
const dChips=k=>`<div class="chips">${k.split(' ').map(i=>`<button class="chip" data-ud="${i}">${KU[i]}</button>`).join('')}</div>`;
const uhr=()=>{clearInterval(uhrZ);blick=null;uf='';Object.assign(uh,U0,st.w);Fig.weg();Fig.nah(true);const {d}=uh,z=UZ[d];
 if(!d)return uFrage('Wann ist es vorbei?','<p class="warum" style="margin:6px 0 16px">Was hast du genommen?</p>',dChips(GR[0][1])+`<div class="neb" style="margin-top:14px"><details><summary>Was anderes</summary>${dChips(GR.slice(1).map(g=>g[1]).join(' '))}</details></div>`);
 if(!z)return uhrNein();
 if(z.length<2)uh.v=0;
 if(uh.v<0)return uFrage('Wie genommen?','',`<div class="chips gro">${W[d].v.map((v,i)=>`<button class="chip" data-uv="${i}">${v[0]}</button>`).join('')}</div>`);
 if(!uh.t)return uFrage('Wann zuletzt?','<p style="margin-bottom:14px">Nachgelegt? Dann zählt das letzte Mal. Unsicher? Nimm die spätere Zeit.</p>',`<div class="chips">${zeitChips(z[uh.v])}</div><form class="uge" id="uge"><label for="ugz">Oder genau um</label><input type="time" id="ugz" value="${uz(Date.now(),1).padStart(5,'0')}" required><button class="bt">Los</button></form>`);
 ul={...uh};uhrBerg()};
const SOSK=t=>`<div class="hol sos"><h4>Nicht auf die Uhr warten</h4><p>${t}</p><a class="bt" href="tel:144">144 anrufen</a><button class="bt zw" data-nf="start">Schritt für Schritt</button></div>`;
const uhrNein=()=>{const d=uh.d,dep=G.dep.includes(d);Fig.set(WI[d][1],WI[d][0],CAM.oben);
 info.innerHTML=`<h2 tabindex="-1">Da hilft keine Uhr</h2>${gewaehlt()}<p class="warum">${ruf(UN[d])}</p>
 <div class="tun"><h4>${dep?'Wichtiger als die Zeit: wach und Atem':'Darauf kommt es an'}</h4><ol>${(dep?['Nicht allein schlafen und niemanden allein ausschlafen lassen','Immer wieder ansprechen und auf den Atem schauen','Nichts mehr drauf, auch kein Alkohol und nichts zum Beruhigen']:['Nicht allein bleiben, jemand Nüchterner schaut dazu','Nichts nachlegen, raus aus der Hitze','Stirn und Nacken fühlen. Glühen sie: 144 und kühlen']).map(x=>`<li><span>${x}</span></li>`).join('')}</ol></div>
 ${SOSK(dep?'Kaum weckbar, röchelt, atmet ganz langsam oder hat blaue Lippen: sofort 144.':'Glühend heiß, völlig verwirrt, Brustschmerz, Atemnot, ein Krampf oder kaum weckbar: sofort 144.')}
 <div class="chips" style="margin-top:20px"><button class="chip" data-d="${d}">${KU[d]} genauer</button></div>`};
const uhrBerg=()=>{const d=uh.d,z=uZ(),r=W[d].v[uh.v][0];
 info.innerHTML=`<h2 tabindex="-1" class="ugh" id="ugh"></h2><p class="uga" id="uga"></p><div class="berg" id="ubg">${bergBild(z)}<input type="range" id="ugr" min="0" max="${Math.ceil(uT(z))}" step="${z[5]<=30?1:z[5]<=100?5:z[5]<=250?10:z[5]<=900?15:60}" aria-label="Vorausschauen, was noch kommt"></div>
 <p class="ugi" id="ugi">Zieh die kleine Figur weiter, dann siehst du, was noch kommt.</p><button class="bt" id="ugj" hidden>Zurück zu jetzt</button>
 <p class="warum" id="ugb"></p><div class="chips" id="ugc" style="margin-top:14px"></div>
 ${gewaehlt()}${SOSK('Glühend heiß, völlig verwirrt, Brustschmerz, Atemnot, ein Krampf oder kaum weckbar: sofort 144.')}
 <p style="margin-top:12px">Sag am Telefon dazu: <b>${KU[d]}, ${RO[r]||r}, zuletzt ${geg(uh.t)}</b>.</p>
 <p class="q">Die Uhr rechnet mit einmal nehmen. Nachlegen und Mischen verlängert alles, und sie stimmt nur, wenn wirklich drin ist, was du glaubst. Auch wenn es vorbei ist: nicht selber fahren. Gespeichert wird nichts: Machst du die Seite zu, ist auch die Uhr weg.</p>
 <p class="q">Zum Nachlesen: ${[SRC[d],UQ[d],TS].flat().filter(Boolean).map((u,i,l)=>u===TS?`<a href="${TS}" target="_blank" rel="noreferrer">TripSit</a>`:link(u,i,l)).join(', ')}</p>`;
 const [t0,t1,t2]=Q('#ubg .utz'),br=e=>e.getComputedTextLength(),x1=Math.max(+t1.getAttribute('x'),12+br(t0)+9+br(t1)/2),x2=Math.max(+t2.getAttribute('x'),x1+br(t1)/2+9+br(t2)/2);t1.setAttribute('x',x1.toFixed(1));t2.setAttribute('x',x2.toFixed(1));
 uTick();uhrZ=setInterval(uTick,5000)};
const uTick=()=>{const z=uZ(),j=uJ(),t=blick===null?j:blick,T=uT(z),f=uP(z,t),kurz=z[5]<=100,s=uSt(z),x=Math.min(306,uX(z,t)),y=uY(uH(z)(t)),A=i=>uR(uh.t+z[i]*6e4,s),m=i=>mi(z[i]-j),$t=(i,h)=>{const e=$(i);if(e.innerHTML!==h)e.innerHTML=h};
 if(!$('umm'))return clearInterval(uhrZ);
 $('umm').setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);$('ucr').setAttribute('width',x.toFixed(1));const wo=uh.t+t*6e4,ru=wt(wo)?36e5:3e5,wann=blick===null||kurz?wo:Math.round(wo/ru)*ru,l=$('uml');l.textContent=blick===null?'jetzt':kurz?Math.round(t)+' Min.':uz(wann,1);l.setAttribute('x',(Math.min(334,Math.max(24,x))-x).toFixed(1));
 const g=$('ugr');if(blick===null)g.value=Math.min(T,j);g.setAttribute('aria-valuetext',`${blick===null?'Jetzt':uhrz(wann)}: ${UT[f][1]}`);
 $t('ugh',blick===null?UT[f][0]:kurz?`Nach ${Math.round(t)} Minute${Math.round(t)===1?'':'n'} ${UT[f][1]}`:`${wt(wann)?`Am ${wt(wann)} um ${uz(wann)}`:geg(wann,1)} ${UT[f][1]}`);
 $('ugi').hidden=blick!==null||j>=z[5];$('ugj').hidden=blick===null;for(const i of['ugb','ugc'])$(i).hidden=blick!==null;
 const n=uP(z,j);
 $t('uga',KU[uh.d]+': '+(n<5?(kurz?`meistens vorbei in ${m(4)} bis ${m(5)} Minuten.`:`meistens vorbei ${zwi(A(4),A(5))}.`):n===5?(kurz?`in höchstens ${m(5)} Minuten meistens vorbei.`:`spätestens ${geg(A(5))} meistens vorbei.`):n===6?'Der Rausch ist meistens vorbei, dein Körper braucht noch.':'Der Rausch und das Danach sind meistens durch.'));
 const nn='Nicht nachlegen, sonst geht der Berg von vorn los.',d=uh.d;
 $t('ugb',ruf([`Noch nichts gespürt? Nicht nachlegen.${uDa(z[1])?` Es kann bis zu ${uDa(z[1])} dauern, bis was kommt.`:''}${d==='mdma'?' Kommt gar nichts, könnte es PMMA sein.':''}`,
  `Am stärksten ist es meistens ${kurz?'in ein paar Minuten':zwi(A(2),A(3))}. Such dir einen guten Platz und wen, der bei dir bleibt.`,
  `${kurz?`In ungefähr ${m(3)} Minuten`:`Ab ungefähr ${uhrz(A(3))}`} wird es meistens leichter. Bis dahin: ${z[5]<=30||d==='keta'?'sitzen bleiben, atmen, nichts nachlegen.':'Pause, Luft, kleine Schlucke, nichts nachlegen.'}`,
  `Ab jetzt wird es nach und nach leichter. ${nn}`,`Leichter wird es oft schon vorher. ${nn}`,
  z[5]<=30||d==='keta'?'Bleib noch sitzen, bis sich der Boden wieder fest anfühlt.':'Kleine Schlucke trinken, was Leichtes essen, ausruhen.',
  `${W[d].d} Spürst du es noch stark, war es mehr, was anderes oder gemischt. Dann bleib nicht allein. Fragen: 01 406 43 43.`,
  'Geht es dir noch immer nicht gut, kommt das vielleicht von was anderem. Fragen kannst du rund um die Uhr: 01 406 43 43.'][n]+(d==='pilz'&&n>4?' Speiben, Durchfall oder Bauchkrämpfe erst viele Stunden nach dem Essen? Sofort 01 406 43 43.':d==='dmt'?' Ayahuasca getrunken? Das dauert 2 bis 6 Stunden, manchmal 8.':'')));
 $t('ugc',n<6?`<button class="chip gru" data-ruhe="1">Mir ist grad alles zu viel</button><button class="chip" data-d="${d}">${KU[d]} genauer</button>`:[['Das Tief danach','danach','Das Tief'],['Kann nicht schlafen','danach','Kannst nicht schlafen'],...(/koka|crack|mc|pvp|meth/.test(d)?[['Drang nach mehr','danach','Nur noch eins']]:[])].map(chipO).join(''));
 if(uf!==d+f){uf=d+f;const w=WI[d],fx=w[1].split(' ');Fig.set(...[['ves','still',CAM.ganz],[fx.slice(0,2).join(' '),'ruhig',CAM.ganz],[w[1],w[0],CAM.ganz],[fx.slice(0,2).join(' '),'ruhig',CAM.oben],[w[1],w[0],CAM.ganz],[fx.includes('pupg')?'pupg lidhalf':'lidhalf','ruhig',CAM.oben],[NACH[d]||'akku regen sad sadm lidhalf','muede',CAM.oben],['','ruhig',CAM.oben]][f])}};
// Vorausschauen: am Berg ziehen, mit dem Finger, der Maus oder den Pfeiltasten
const uSchau=t=>{const z=uZ(),T=uT(z),j=Math.min(uJ(),T);blick=t<j+T*.02?null:Math.min(T,t);uTick()};
let uZieh=null;
info.addEventListener('pointerdown',e=>{const b=e.target.closest('#ubg');if(!b||e.button)return;uZieh={id:e.pointerId,x:e.clientX,an:e.pointerType==='mouse',alt:blick};b.setPointerCapture(e.pointerId);if(uZieh.an)uPunkt(e)});
const uPunkt=e=>{const r=$('ubg').querySelector('svg').getBoundingClientRect(),z=uZ();uSchau(((e.clientX-r.left)/r.width*360-12)/336*uT(z))};
info.addEventListener('pointermove',e=>{if(!uZieh||uZieh.id!==e.pointerId||!$('ubg'))return;if(Math.abs(e.clientX-uZieh.x)>6)uZieh.an=true;if(uZieh.an)uPunkt(e)});
info.addEventListener('pointerup',e=>{if(uZieh&&$('ubg')&&!uZieh.an)uPunkt(e);uZieh=null});info.addEventListener('pointercancel',()=>{if(uZieh&&$('ubg')){blick=uZieh.alt;uTick()}uZieh=null});
info.addEventListener('input',e=>{if(e.target.id==='ugr')uSchau(+e.target.value)});
// Von außen beginnt die Uhr jedes Mal bei der Auswahl. Jede Antwort ist ein eigener Schritt, so führt Zurück zur Frage davor und nicht gleich ganz hinaus
const zuU=d=>zu({p:'',e:null,d:'',r:0,u:1,von:!$('koerper').hidden&&(st.r||st.d&&!st.p)?st:undefined,w:{...U0,d:d||''}}),uGeh=w=>zu({...st,w:{...uh,...w}});
// Zurück zur Auswahl. Nur wer von der Seite dieser Droge kam, geht oben links wieder dorthin
const uWahl=()=>nach(w=>w&&w.u&&!(w.w&&w.w.d),()=>uGeh(U0),1),uAus=()=>!!(st.u&&st.w&&st.w.d)&&!(st.von&&st.von.d===st.w.d);
info.addEventListener('click',e=>{const t=e.target.closest('[data-ud],[data-uv],[data-ut],[data-ua],[data-ul],#ugj');if(!t)return;const s=t.dataset;
 if(s.ud)uGeh({...U0,d:s.ud});else if(s.uv)uGeh({v:+s.uv});else if(s.ut)uGeh({t:Date.now()-s.ut*6e4});else if(s.ul)uGeh(ul);else if(s.ua==='d')uWahl();else if(s.ua)uGeh(s.ua==='v'?{v:-1}:{t:0});else{blick=null;uTick();$('ugh').focus({preventScroll:true})}});
info.addEventListener('submit',e=>{e.preventDefault();const [h,m]=$('ugz').value.split(':').map(Number);if(isNaN(m))return;const t=new Date();t.setHours(h,m,0,0);if(t-Date.now()>6e4)t.setDate(t.getDate()-1);uGeh({t:Math.min(+t,Date.now())})});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&st.u&&uh.t&&$('umm')){blick=null;uTick()}});
