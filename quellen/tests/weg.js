// Zurück-Knopf und Zurück-Taste rund um Uhr, Ruhe und Erste Hilfe. Und: Wer rausgeht und wieder reingeht, fängt vorn an
// Läuft einmal als eigene Seite und einmal in einem abgeschotteten Rahmen, so wie der Link auf claude.ai
const {chromium}=require('playwright'),fs=require('fs');const F='file://'+process.cwd()+'/app/neu.html',R=F.replace('neu.html','rahmen.html');let f=0,n=0;
fs.writeFileSync('app/rahmen.html','<!doctype html><meta name="viewport" content="width=device-width"><title>Rahmen</title><style>body{margin:0}iframe{border:0;width:100vw;height:100vh;display:block}</style><iframe sandbox="allow-scripts allow-forms allow-popups" src="neu.html"></iframe>');
const START=/^Was ist grad los\? \| -$/,WAHL=/^Wann ist es vorbei\? \| Ganzer Körper$/,ERST=/^Reagiert die Person\?/,FRUEH=/noch stärker|kommt grad/;
const TEILE={
 // Der gemeldete Fehler: Droge wählen, raus, wieder rein. Und die laufende Uhr geht dabei nicht verloren
 rein:async({tap,taste,soll,gleich,p})=>{const zeit=()=>p.locator('#ubg .utz').first().textContent();
  await tap('#uhrk');await soll('erstes Mal',WAHL);await tap('[data-ud=mdma]');await soll('Zeit',/^Wann zuletzt\? \| Andere Droge$/);await tap('[data-ut="60"]');await soll('Berg',/(noch stärker|kommt grad).* \| Andere Droge$/);const z=await zeit();
  await tap('#zur');await soll('Andere Droge führt zur Auswahl',WAHL);await tap('#zur');await soll('raus',START);
  await tap('#uhrk');await soll('wieder rein',WAHL);await tap('[data-ud=keta]');await soll('andere Droge geht gleich',/^(Wie genommen|Wann zuletzt)\? \| Andere Droge$/);await taste();await soll('Taste: Auswahl',WAHL);await taste();await soll('Taste: raus',START);
  await tap('nav a[href="#notfall"]');await tap('nav a[href="#koerper"]');await tap('#uhrk');await soll('rein nach Umweg',WAHL);
  await tap('[data-ul]');await soll('Uhr läuft noch',FRUEH);gleich('Zeit der laufenden Uhr',z,await zeit());await taste();await soll('Taste nach „läuft noch"',WAHL);await tap('nav a[href="#koerper"]');
  // Mit der Zurück-Taste Frage für Frage, ohne Kreis
  await tap('#uhrk');await tap('[data-ud=mmc4]');await soll('Weg',/^Wie genommen\?/);await tap('[data-uv="0"]');await tap('[data-ut="60"]');await soll('Berg',/mittendrin|stärker|leichter/);
  await taste();await soll('Taste: Zeit',/^Wann zuletzt\?/);await taste();await soll('Taste: Weg',/^Wie genommen\?/);await taste();await soll('Taste: Auswahl',WAHL);await taste();await soll('Taste: Start',START);
  // Ein schneller Doppeltipp auf Zurück geht nur eine Seite zurück
  await tap('#uhrk');await tap('[data-ud=mdma]');await tap('[data-ut="60"]');await p.evaluate(()=>{const z=document.getElementById('zur');for(const detail of[1,2])z.dispatchEvent(new MouseEvent('click',{bubbles:true,detail}))});await tap();await soll('Doppeltipp',WAHL)},
 // Aus der Uhr weiter und wieder zurück, und von der Seite einer Droge in die Uhr
 umweg:async({tap,soll,p})=>{
  await tap('#uhrk');await tap('[data-ud=mdma]');await tap('[data-ut="720"]');await soll('Danach',/^Jetzt kommt das Danach \| Andere Droge$/);
  await tap('#ugc .chip');await soll('Karte Tief',/\| Zurück zur Uhr$/);await tap('#zur');await soll('zurück zur Uhr',/^Jetzt kommt das Danach/);
  await tap('[data-ua=t]');await soll('Zeit ändern',/^Wann zuletzt\?/);await tap('[data-ut="60"]');await tap('#ugc [data-d]');await soll('Droge aus der Uhr',/^MDMA.* \| Zurück zur Uhr$/);await tap('#zur');await soll('wieder Uhr',FRUEH);
  await tap('#info [data-ruhe]');await soll('Ruhe aus Uhr',/^Das geht meistens vorbei \| Zurück zur Uhr$/);await tap('#zur');await soll('wieder Uhr',FRUEH);
  await tap('#info [data-ruhe]');await tap('#info [data-uhr]');await soll('Uhr aus Ruhe',/^Wann ist es vorbei\? \| Zurück$/);await tap('#zur');await soll('Ruhe',/^Das geht meistens vorbei/);await tap('#info .chips [data-o]');await soll('Beschwerde aus Ruhe',/\| Zurück$/);await tap('#zur');await soll('Ruhe wieder',/^Das geht/);
  await tap('nav a[href="#koerper"]');await tap('#reihe [data-d=koka]');await tap('.uhb');await soll('Uhr aus Droge',/^Wann zuletzt\? \| Zurück zu Kokain$/);await p.locator('#ugz').fill('00:00');await tap('#uge .bt');await soll('Zeit getippt',/\| Zurück zu Kokain$/);
  await tap('[data-ua=d]');await soll('Droge ändern',/^Wann ist es vorbei\? \| Zurück zu Kokain$/);await tap('[data-ud=lsd]');await soll('andere Droge',/^Wann zuletzt\? \| Andere Droge$/);await tap('#zur');await soll('wieder Auswahl',/^Wann ist es vorbei\?/);await tap('#zur');await soll('Kokain',/^Kokain \| Ganzer Körper$/);
  await tap('.neb [data-o]');await soll('Beschwerde',/\| Zurück zu Kokain$/);await tap('#zur');await soll('Kokain',/^Kokain \| Ganzer Körper$/);await tap('#zur');await soll('Start',START)},
 // Aus der Drogenliste: oben links geht es wieder in die Liste, an dieselbe Stelle
 liste:async({tap,taste,soll,gleich,p})=>{const hoch=()=>p.evaluate(()=>Math.round(scrollY)),LISTE=/^Alle Drogen|^Drogen|\| -$/;
  await tap('nav a[href="#substanzen"]');await soll('Liste',LISTE);await p.locator('#subs [data-d=lach]').scrollIntoViewIfNeeded();await tap();const y=await hoch();await tap('#subs [data-d=lach]');await soll('Lachgas',/^Lachgas \| Alle Drogen$/);
  await tap('.neb [data-o]');await soll('Beschwerde',/\| Zurück zu Lachgas$/);await tap('#zur');await soll('Lachgas',/^Lachgas \| Alle Drogen$/);await tap('#zur');await soll('wieder Liste',LISTE);gleich('dieselbe Stelle der Liste',true,Math.abs(await hoch()-y)<3&&y>100);
  await tap('#subs [data-d=lsd]');await soll('andere Droge',/^LSD \| Alle Drogen$/);await tap('.uhb');await soll('Uhr',/^Wann zuletzt\? \| Zurück zu LSD$/);await tap('#zur');await soll('LSD',/^LSD \| Alle Drogen$/);await taste();await soll('Taste: Liste',LISTE);await taste();await soll('Taste: Start',START)},
 // Erste Hilfe: Zurück geht zur Frage davor, von außen beginnt es immer bei der ersten
 hilfe:async({tap,taste,soll,gleich,p})=>{const imBild=async was=>gleich(was,true,await p.evaluate(()=>Math.abs(document.getElementById('ndu').getBoundingClientRect().top)<90));
  await tap('nav a[href="#notfall"]');await soll('Erste Hilfe',ERST);await tap('[data-ns=atmung]');await soll('atmet?',/^Atmet sie normal\?/);await imBild('atmet? im Bild');await tap('[data-ns=druecken]');await soll('drücken',/^Jetzt drücken/);await imBild('drücken im Bild');
  await taste();await soll('Taste: atmet?',/^Atmet sie normal\?/);await imBild('nach der Taste im Bild');await taste();await soll('Taste: reagiert?',ERST);
  await tap('[data-ns=atmung]');await tap('[data-ns=druecken]');await tap('[data-ns=start]');await soll('Von vorn',ERST);await imBild('von vorn im Bild');await taste();await soll('Taste: raus',START);
  await tap('nav a[href="#notfall"]');await tap('[data-ns=krampf]');await tap('nav a[href="#koerper"]');await tap('nav a[href="#notfall"]');await soll('wieder rein',ERST);await tap('nav a[href="#koerper"]');
  await p.locator('#frage').fill('krampfanfall');await tap();await tap('#hits .chip:has-text("Schritt für Schritt")');await soll('aus der Suche',ERST);await taste();await soll('zurück',START);
  // Von einer Beschwerde direkt zum richtigen Schritt und mit einer Taste wieder zurück
  await p.evaluate(()=>{const b=document.createElement('button');b.dataset.nf='krampf';b.id='probe';b.textContent='x';document.querySelector('#info').prepend(b)});await tap('#probe');await soll('direkt zum Schritt',/Krampf|krampft|Schütz|Zeit/i);await tap('[data-ns=start]');await soll('von vorn',ERST);await taste();await soll('Taste: wieder beim Schritt',/Krampf|krampft|Schütz|Zeit/i);await taste();await soll('Taste: Start',START)}};
const lauf=async(b,rahmen,teil)=>{const c=await b.newContext({viewport:{width:390,height:760},hasTouch:true,isMobile:true}),s=await c.newPage(),wer=(rahmen?'im Rahmen, ':'als Seite, ')+teil;s.setDefaultTimeout(4000);s.on('pageerror',e=>{f++;console.log('FEHLER',wer,e.message)});
 await s.goto(rahmen?R:F);await s.waitForTimeout(300);const p=rahmen?s.frames()[1]:s,W=t=>s.waitForTimeout(t||140);
 const wo=()=>p.evaluate(()=>{const n=document.querySelector('main>section:not([hidden])').id,z=document.getElementById('zur');return(n==='notfall'?document.querySelector('#nk h3'):document.querySelector(n==='koerper'?'#info h2':'main>section:not([hidden]) h2')).textContent+' | '+(n!=='koerper'||z.hidden?'-':z.innerText.trim())});
 const gleich=(was,a,b)=>{n++;if(a!==b){f++;console.log('FALSCH',wer+':',was,'erwartet',a,'bekommen',b)}},soll=async(was,re)=>{const x=await wo();n++;if(!re.test(x)){f++;console.log('FALSCH',wer+':',was,'→',x)}};
 // tap = Finger, taste = Zurück-Taste vom Handy. Zweimal schnell auf Zurück gilt als Doppeltipp, darum dort kurz warten wie jemand, der erst liest
 const tap=async q=>{if(q==='#zur')await W(320);if(q)await p.locator(q).filter({visible:true}).first().tap();await W()},taste=async()=>{await s.evaluate(()=>history.back());await W()};
 try{await TEILE[teil]({tap,taste,soll,gleich,p})}catch(e){f++;console.log('ABBRUCH',wer+':',e.message.split('\n').slice(0,4).join(' '))}await c.close()};
(async()=>{const b=await chromium.launch();await Promise.all(Object.keys(TEILE).flatMap(t=>[lauf(b,0,t),lauf(b,1,t)]));await b.close();console.log(n,'Stellen geprüft');console.log(f?f+' Fehler':'alles gut')})()
