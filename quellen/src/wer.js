// ---- Frau, Mann, Divers. Bei Frau und Mann zeigt das Zeichen, was bei ihnen oft anders ist. Divers ist die Figur ohne Anzeichen, dort steht alles
const BEI={f:'Bei Frauen oft anders',m:'Bei Männern oft anders'},anders=()=>', '+BEI[kp][0].toLowerCase()+BEI[kp].slice(1);
const GV='https://www.gesundheit.gv.at/krankheiten/',CI='https://checkit.wien/substanz/alkohol/';
// Hinweise bei den Beschwerden: [welche, wer (f Frau, m Mann, b Binder), Text, Quellen, eigener Anfang]
const GN=[
['Brustschmerz','f','Es brennt oder schneidet eher, statt zu drücken, oft auch in Ruhe. Dazu extreme Müdigkeit, Kurzatmigkeit, Schwindel, Schmerz im Oberbauch oder zwischen den Schulterblättern. Ernst nehmen und früh 144 rufen, auch wenn es nicht arg wehtut.',[GV+'herz-kreislauf/herzinfarkt/herzinfarkt-symptome.html']],
['Brustschmerz','m','Meist ist es ein Engegefühl, vor allem bei Anstrengung. Tanzen zählt dazu.',[GV+'herz-kreislauf/herzinfarkt/herzinfarkt-symptome.html']],
['Blutdruck zu hoch','m','MDMA treibt ihn stärker hoch.',[PB+'11314678/']],
['Zu viel Wasser','f','Auf einem Rave hatten 8 von 30 Frauen auf MDMA schon leicht verdünntes Blut, bei den Männern 1 von 33. An der Zahl der Pillen lag es nicht.',[PB+'23476039/']],
['Angst, Panik','f','MDMA fährt oft stärker ein, auch mit der Angst, den Körper nicht mehr im Griff zu haben. Cannabis macht bei gleicher Menge eher nervös und unruhig.',[PB+'11314678/',PB+'32985064/']],
['Weggetreten, K-Hole','m','In einer Studie waren Männer bei gleicher Menge stärker neben sich und hatten mehr Erinnerungslücken.',[PM+'PMC6592148/']],
['Das Tief','f','Das Loch ein paar Tage nach MDMA ist oft tiefer. Je mehr es war, desto tiefer.',[PB+'11967627/']],
['Das Tief','m','Es kann sich auch als Gereiztheit zeigen. Die war umso stärker, je mehr MDMA es am Wochenende war.',[PB+'11967627/']],
['Kopf will, Körper nicht','m','Auf MDMA klappt die Erektion bei ungefähr 4 von 10 schlechter, obwohl die Lust steigt. Das macht der Stoff, nicht du.',[PB+'11311178/']],
['Brennt, dauernd müssen','f','In einer großen Umfrage hatten Frauen durch Ketamin ärgere Beschwerden. Auch normale Blasenentzündungen sind häufiger, darum in der Praxis immer Ketamin dazusagen.',[PM+'PMC4183767/',GV+'nieren-harnblase/harnwegsinfektion.html']],
['K.-o.-Mittel?','m','Darüber zu reden fällt oft noch schwerer. Hol dir genauso Hilfe.',['https://www.derstandard.at/story/3000000285336/k-o-mittel-die-unsichtbare-waffe-im-glas'],'Das passiert auch Männern.'],
['Filmriss','f','Bei gleichem Gewicht und gleicher Menge ungefähr ein Fünftel mehr Promille. Im selben Tempo mittrinken geht sich nicht aus.',[CI]],
['Bein dick und heiß','f','Östrogen (Pille oder Hormontherapie), Rauchen, Schwangerschaft und die Wochen nach einer Geburt erhöhen das Risiko.',[GV+'herz-kreislauf/venen/venenthrombose.html']],
['Speiben, kotzen|Durchfall, Krämpfe','f','Dann wirkt sie vielleicht nicht mehr sicher. Zusätzlich verhüten und im Beipackzettel nachschauen.',['https://www.wien.gv.at/spezial/verhuetung/verhutung-mit-hormonen/pille/'],'Du nimmst die Pille?'],
['Überhitzt|Schnell und eng','b','Gleich ausziehen, er staut die Hitze und macht das Atmen schwerer. Zum Tanzen besser ganz weglassen.',['https://patient.info/features/healthy-living/how-to-bind-your-chest-safely'],'Du trägst einen Binder?']];
// Auf der Startseite: [Text, Stelle, Beschwerde]. Und was die Figur dort zuerst vorführt
const GH={f:[['Ein Infarkt zeigt sich anders','herz','Brustschmerz'],['Zu viel Wasser','hitze','Zu viel Wasser'],['Angst und Panik','kopf','Angst, Panik'],['Das Tief danach','danach','Das Tief'],['Pille nach dem Speiben','uebel','Speiben, kotzen'],['Regel bleibt aus','sex','Regel bleibt aus'],['Pinkeln brennt','blase','Brennt, dauernd müssen'],['Mehr Promille','film','Filmriss'],['Bein dick und heiß','beine','Bein dick und heiß']],
m:[['Erektion klappt nicht','sex','Kopf will, Körper nicht'],['Erektion geht nicht weg','sex','Erektion geht nicht weg'],['Brustschmerz','herz','Brustschmerz'],['Blutdruck','herz','Blutdruck zu hoch'],['Gereizt in den Tagen danach','danach','Das Tief'],['K-Hole','kopf','Weggetreten, K-Hole'],['K.-o.-Mittel im Glas','film','K.-o.-Mittel?']]};
const GD={a:[],f:[['hpain hbolt druck sweat','griff','herz'],['wasser','tanz','hitze'],['hfast wide sweat lfast lung','panik','kopf']],m:[['hpain hbolt druck sweat','griff','herz'],['geist lidhalf eyejit','steif','kopf'],['ves hfast wang','party','herz']]};
// Bei den Drogen: [wer, Text, Quellen, eigener Anfang]
const ZY=['f','In der ersten Zyklushälfte wirkt es oft stärker als in der zweiten. Was einmal gepasst hat, kann beim nächsten Mal zu viel sein.',[PB+'16413143/']],KI=['f','Nicht plötzlich und nicht allein aufhören. Der Entzug trifft auch das Kind und kann eine Frühgeburt auslösen. Gleich in die Praxis oder ins Spital.',['https://aekstmk.or.at/491&articleId=4423'],'Schwanger?'];
const GS={mdma:[['f','Es wirkt bei gleicher Menge oft stärker. Auch zu viel Wasser und das Tief danach treffen Frauen eher.',[PB+'11314678/',PB+'23476039/',PB+'11967627/']],['m','Der Blutdruck steigt stärker, und die Erektion klappt oft schlechter.',[PB+'11314678/',PB+'11311178/']]],
alk:[['f','Bei gleichem Gewicht und gleicher Menge sind es ungefähr ein Fünftel mehr Promille. Im selben Tempo mittrinken geht sich nicht aus.',[CI]]],
can:[['f','Bei gleicher Menge macht es eher nervös und unruhig, und das Herz rast mehr.',[PB+'32985064/']]],
keta:[['f','In einer großen Umfrage hatten Frauen ärgere Blasenbeschwerden.',[PM+'PMC4183767/']],['m','In einer Studie waren Männer stärker neben sich und hatten mehr Erinnerungslücken.',[PM+'PMC6592148/']]],
speed:[ZY],koka:[ZY],opi:[KI],tram:[KI],benzo:[KI]};
const passt=w=>kp==='a'||w===kp||(w==='b'&&kp==='m'),notiz=e=>GN.filter(g=>g[0].split('|').includes(e.n)&&passt(g[1])).map(g=>g.slice(1));
// Gehört das Zeichen der gewählten Figur dazu? Bei Divers steht keines, dort gilt alles
const eigen=e=>kp!=='a'&&(e.g===kp||GN.some(g=>g[1]===kp&&g[0].split('|').includes(e.n))),zei=e=>eigen(e)?zg(kp)+`<span class="vh">${anders()}</span>`:'';
const nbox=(l,q)=>l.length?`<div class="gn">${l.map(([w,t,,a])=>`<div>${zg(w==='b'?kp:w)}<p><b>${a||BEI[w]+':'}</b> ${ruf(t)}</p></div>`).join('')}${q?`<p class="q">Zum Nachlesen: ${[...new Set(l.flatMap(x=>x[2]))].map(link).join(', ')}</p>`:''}</div>`:'';
const heimW=()=>kp==='a'?'':`<h2>${BEI[kp]}</h2><p style="margin:6px 0 14px">Das ${zg(kp)}<span class="vh">Zeichen</span> an der Figur zeigt dir, wo. Die Studien dahinter sind oft klein, bei dir kann es anders sein.</p><div class="chips" style="margin-bottom:34px">${GH[kp].map(chipO).join('')}<button class="chip alls" data-fig="a">${zg('a')}Passt nicht ganz? Alles zeigen</button></div>`;
const werZ=()=>{Q('#wer [data-fig]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fig===kp));$('werl').innerHTML=kp==='a'?'alles drin':zg(kp)+' oft anders';
 Q('.ganz [data-z]').forEach(b=>{b.querySelectorAll('.zg,.vh').forEach(x=>x.remove());if(bei(b.dataset.z).some(o=>eigen(o.e)))b.insertAdjacentHTML('beforeend',zg(kp)+`<span class="vh">${anders()}</span>`)});messen()};
const wer=k=>{if(k===kp)return;kp=k;Fig.dreh(k);werZ();if($('koerper').hidden)return;
 if(st.p)stelle();else if(st.d){const o=offen();$('neb').innerHTML=neben(st.d);klapp(o);$('gs').innerHTML=nbox((GS[st.d]||[]).filter(x=>passt(x[0])),1)}else if(!st.r&&!st.u)heim()};
Q('#wer [data-fig]').forEach(b=>b.insertAdjacentHTML('afterbegin',zg(b.dataset.fig)));
