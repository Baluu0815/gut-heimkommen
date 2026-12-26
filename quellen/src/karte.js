// ---- Österreichkarte: wo testen, und was im Abwasser steckt
// Grenzen: freie Geodaten (click_that_hood), stark vereinfacht
const KN={v:'Vorarlberg',t:'Tirol',s:'Salzburg',k:'Kärnten',st:'Steiermark',oo:'Oberösterreich',no:'Niederösterreich',w:'Wien',b:'Burgenland'},
KP={w:0,st:1,t:2,v:3,k:4,oo:5,no:5,s:5,b:5},
KS={wien:[897,158],graz:[774,380],ibk:[244,341],kla:[626,467],dor:[28,313],blu:[38,364],
kuf:[346,280],wrn:[879,235],gun:[889,190],ried:[519,158]},
KT=[['wien'],['graz'],['ibk'],['dor','blu'],['kla'],[]],
AQ=['https://www.i-med.ac.at/de/pr/presse/2026/17/','https://www.euda.europa.eu/publications/html/pods/waste-water-analysis_en'],
// Abwasser: Kürzel, Titel, Text, Punkte, Bundesländer
AW=[['Pro Tag','Was auf eine Person kommt','Rechnet man alles auf alle um, trinkt eine Person in Österreich pro Tag im Schnitt ein Glas Wein, raucht drei bis vier Zigaretten, dazu 0,07 Joints und rund zwei Milligramm Aufputschmittel. Macht im ganzen Land mehrere hundert Kilo verbotene Drogen am Tag.',[],[]],
['Cannabis','Überall die Nummer eins','In allen 18 gemessenen Regionen ist Cannabis die meistkonsumierte verbotene Substanz, in der Stadt mehr als am Land. Den höchsten Verbrauch pro Kopf hat Wien.',['wien'],['w']],
['Kokain','Im Westen mehr als im Osten','Kokain ist das umsatzstärkste Aufputschmittel und steigt seit Jahren weiter an. Pro Kopf führt nicht Wien, sondern seit Jahren Kufstein in Tirol.',['kuf'],['v','t','s']],
['Speed','Genau andersrum','Beim Amphetamin dreht sich das Gefälle um: die größten Mengen pro Kopf fanden sich in Guntramsdorf in Niederösterreich und in Ried im Innkreis in Oberösterreich.',['gun','ried'],['no','oo']],
['Crystal','Zwei Städte vorne','Beim Methamphetamin führen Wien und Wiener Neustadt. In Österreich ist Crystal insgesamt deutlich seltener als Kokain oder Speed.',['wien','wrn'],['w','no']],
['Ecstasy','Eine Stadtdroge','MDMA taucht vor allem in Wien, Graz und Innsbruck auf, und am Wochenende viel stärker als unter der Woche. Genau wie Alkohol und Kokain.',['wien','graz','ibk'],['w','st','t']],
['Ketamin','Neu im Programm','Seit 2025 wird auch Ketamin gemessen. Weil es in der Medizin und beim Tierarzt verwendet wird, lassen sich die Zahlen noch schwer deuten. Dass es gemessen wird, sagt schon viel darüber, wie viel unterwegs ist.',[],[]]];
let kmod=0,awi=0,ort=0;
const kpkt=l=>l.map(n=>`<circle class="kpt" cx="${KS[n][0]}" cy="${KS[n][1]}" r="17"/>`).join(''),
karte=()=>{const t=kmod===0,a=AW[awi],an=t?[...Object.keys(KP)].filter(x=>KP[x]===ort):a[4];
Q('#atk [data-l]').forEach(p=>p.setAttribute('class',an.includes(p.dataset.l)?'kan':''));
$('atp').innerHTML=kpkt(t?KT[ort]:a[3]);
$('kmod').innerHTML=['Wo testen?','Im Abwasser'].map((n,i)=>`<button class="chip" data-km="${i}" aria-pressed="${i===kmod}">${n}</button>`).join('');
$('orte').innerHTML=(t?PL.map(o=>o.n):AW.map(o=>o[0])).map((n,i)=>`<button class="chip" data-ort="${i}" aria-pressed="${i===(t?ort:awi)}">${n}</button>`).join('');
if(t){const o=PL[ort];$('ort').innerHTML=`<h3>${o.t}</h3>${o.f&&HEUTE<o.bis?`<p class="pau">${o.f}${o.nc&&HEUTE<o.nbis?' '+o.nc:''}</p>`:''}${o.p.map(x=>`<p>${x}</p>`).join('')}<a class="bt" href="${o.u}" target="_blank" rel="noreferrer">${ort===PL.length-1?'Alle Stellen in Österreich':'Zeiten und Ablauf'}</a>`}
else $('ort').innerHTML=`<h3>${a[1]}</h3><p>${a[2]}</p><p class="n">Gemessen 2025 im Abwasser von 18 Kläranlagen, fast 40 Prozent aller Menschen in Österreich. Niemand wird dabei erfasst, gemessen wird nur die Summe.</p><p class="q">${AQ.map(u=>`<a href="${u}" target="_blank" rel="noreferrer">${host(u)}</a>`).join(' · ')}</p>`};
$('kmod').addEventListener('click',e=>{const b=e.target.closest('[data-km]');if(b&&+b.dataset.km!==kmod){kmod=+b.dataset.km;karte();$('kmod').querySelector('[aria-pressed=true]').focus({preventScroll:true})}});
$('orte').addEventListener('click',e=>{const b=e.target.closest('[data-ort]');if(b){if(kmod)awi=+b.dataset.ort;else ort=+b.dataset.ort;karte();$('orte').querySelector('[aria-pressed=true]').focus({preventScroll:true})}});
$('atk').addEventListener('click',e=>{const p=e.target.closest('[data-l]');if(!p)return;if(kmod){kmod=0}ort=KP[p.dataset.l];karte()});
const zuK=(m,i)=>{kmod=m;if(m)awi=i;else ort=i;karte();geh('tipps');setTimeout(()=>$('testen').scrollIntoView({block:'start'}),60)};
karte();
