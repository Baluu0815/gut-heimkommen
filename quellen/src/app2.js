// ---- Mir ist grad alles zu viel: Die Figur atmet vor, vier Schritte, klare Grenze
const ruheKarte=()=>{Fig.weg();Fig.nah(true);Fig.set('lung ruhe','still',CAM.oben);
 info.innerHTML=`<h2 tabindex="-1">Das geht meistens vorbei</h2><p class="warum" style="margin-top:8px">Atme mit der Figur mit: kurz ein, lang aus. Sonst musst du grad gar nichts.</p>
 <div class="tun"><h4>Und dann der Reihe nach</h4><ol><li><span>Raus aus der Menge, an die Luft. Jacke mitnehmen</span></li><li><span>Hinsetzen, Enges aufmachen, Nacken kühlen</span></li><li><span>Kleine Schlucke trinken, außer du hast schon richtig viel Wasser intus</span></li><li><span>Zittrig, flau oder lang nichts gegessen? Was Süßes: Traubenzucker, Saft oder ein Schlecker</span></li><li><span>Jemandem sagen: „Mir ist grad zu viel, bleib bei mir“</span></li></ol></div>
 <button class="bt uhb" data-uhr="1">${UI}Wann ist es vorbei?</button>
 <div class="nicht">${NEIN}<div><h4>Besser nicht</h4><p>Noch was nehmen, um runterzukommen. Oder allein verschwinden.</p></div></div>
 <div class="neb" style="margin-top:18px"><details id="sue"><summary>Hilft Cola oder Traubenzucker?</summary><p>Oft ja. Nüchtern macht Zucker nicht, aber er kann dem Kreislauf helfen. Und wer lang nichts gegessen, viel getanzt oder viel Alkohol getrunken hat, ist vielleicht unterzuckert. Das fühlt sich ganz ähnlich an: zittrig, unruhig, Herzklopfen.</p><p>Am besten Traubenzucker, Saft oder Limo, nicht Zero. In Cola ist Koffein: Rast dein Herz oder hast du Panik, lass sie weg, Energydrinks sowieso. Mit Diabetes zuerst messen.</p><p class="q">Zum Nachlesen: ${['https://checkit.wien/substanz/lsd/','https://www.gesundheit.gv.at/krankheiten/erste-hilfe/notfaelle/unterzuckerung-hypoglykaemie.html'].map(link).join(', ')}</p></details></div>
 <div class="hol sos"><h4>Dann reicht Abkühlen nicht</h4><p>Glühend heiß, völlig verwirrt, Brustschmerz, Atemnot, ein Krampf oder jemand ist kaum mehr wach: 144.</p><a class="bt" href="tel:144">144 anrufen</a><button class="bt zw" data-nf="start">Schritt für Schritt</button></div>
 <h3 id="da">Du bist für wen anderen da?</h3><p>Setz dich dazu und red ruhig, nur eine Person auf einmal. „Du hast was genommen. Das hört wieder auf. Ich bleib da.“ Nicht festhalten, nicht auslachen, nicht allein lassen. Zu trinken und zu essen gibst du nur was, wenn die Person ganz wach ist und selber schluckt.</p>
 <h3>Was spürst du genau?</h3><div class="chips">${[['Herz rast','herz','Rast'],['Panik','kopf','Angst, Panik'],['Mir ist heiß','hitze','Überhitzt'],['Mir ist schlecht','uebel','Schlecht'],['Schwindlig','kreis','Schwindlig'],['Schlechter Trip','kopf','Schlechter Trip']].map(chipO).join('')}</div>
 <p class="q">Willst du mit wem reden: Telefonseelsorge <a href="tel:142">142</a>, rund um die Uhr und gratis.</p>`};
// ---- Supplements
let zi='';
const supp=(auf='')=>{$('ziel').innerHTML=ZI.map(([k,n])=>`<button class="chip" data-zi="${k}" aria-pressed="${k===zi}">${n}</button>`).join('');const z=ZI.find(x=>x[0]===zi);
 $('sup').innerHTML=(z[2]?`<div class="ehr"><p>${z[2]}</p><button class="chip" data-o="${alle.findIndex(o=>o.p===z[3]&&o.e.n===z[4])}">An der Figur ansehen</button></div>`:'')+SG.map((g,i)=>{const s=SU.filter(x=>x[0]===i&&(!zi||x[6].split(' ').includes(zi)));return s.length?`<div class="g${i}"><h3>${g}</h3>${s.map(([,n,v,d,x,q])=>`<details class="su"${n===auf?' open':''}><summary><span><b>${n}</b>„${v}“</span></summary><p><b>Was man weiß:</b> ${d}</p><p><b>Pass auf:</b> ${x}</p>${q?`<p class="q">Zum Nachlesen: ${link(q)}</p>`:''}</details>`).join('')}</div>`:''}).join('')};
$('ziel').addEventListener('click',e=>{const b=e.target.closest('[data-zi]');if(b){zi=b.dataset.zi;supp();$('ziel').querySelector('[aria-pressed=true]').focus({preventScroll:true})}});supp();
$('mm').addEventListener('click',()=>zuM('mdma','htp'));
// ---- Drug Checking
$('alle').innerHTML='<h3>Ist drin, was draufsteht?</h3>'+balken(LA.alle[0][0])+'<p>Von 100 Proben waren 63 genau das, was sie sein sollten. Elfmal hat das Labor gewarnt.</p>';
Q('[data-bis]').forEach(e=>{if(HEUTE>=e.dataset.bis)e.remove()});
// ---- Erste Hilfe mit der Figur
const liste=h=>`<ol>${h.map(x=>`<li><span>${x.replace('144 anrufen','<a href="tel:144">144 anrufen</a>')}</span></li>`).join('')}</ol>`;
const notf=()=>{const s=NF[nf];Fig.weg();Fig.nah(true);Fig.set(s.f[0],s.f[1],CAM[s.f[2]]);
 $('nk').innerHTML=`<h3 tabindex="-1">${s.t}</h3>${s.h?`<div class="tun" style="margin-top:6px">${liste(s.h)}</div>`:''}${s.x?`<p class="xx">${s.x}</p>`:''}<div class="nopt">${s.o.map(([t,z,r])=>`<button class="bt${r?' rot':''}" data-ns="${z}">${t}</button>`).join('')}${nf!=='start'?'<button class="bt zw" data-ns="start">Von vorn</button>':''}</div>`};
// Auch hier ist jede Antwort ein eigener Schritt: Zurück geht zur Frage davor, und von außen beginnt es immer bei der ersten
$('nk').addEventListener('click',e=>{const b=e.target.closest('[data-ns]');if(!b||rueck)return;nin=true;const n=b.dataset.ns;n==='start'?nach((w,h)=>h==='notfall',()=>geh('notfall')):zu({nf:n})});
$('steps').innerHTML=Object.values(NF).filter(s=>s.k).map(s=>`<details><summary>${s.k}</summary><div class="tun">${liste(s.h)}</div><p>${s.x}</p></details>`).join('');
// ---- Suche: läuft nur auf diesem Gerät. Verzeiht Tippfehler
const N=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9 ]/g,' ').replace(/ +/g,' ').trim();
const nahe=(a,b)=>{const m=a.length,n=b.length,x=m>7?2:1;if(Math.abs(m-n)>x)return false;let v=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const w=[i];for(let j=1;j<=n;j++)w[j]=Math.min(v[j]+1,w[j-1]+1,v[j-1]+(a[i-1]===b[j-1]?0:1));v=w}return v[n]<=(a[0]===b[0]?x:1)};
// Zu einem Hinweis, den nicht jede Figur zeigt
const zuN=(p,n,k)=>{if(kp!=='a'&&kp!==k)wer('a');zuS(p,T[p].find(e=>e.n===n))};
const idx=[...S.map(s=>({n:KU[s[0]],a:'d',i:s[0],k:N(`${s[1]} ${KU[s[0]]} ${s[3]}`),f:()=>zuD(s[0])})),
 ...Object.keys(P).map(p=>({n:P[p][1],a:'p',k:N(P[p].slice(0,2).join(' ')),f:()=>zuS(p)})),
 ...alle.map(o=>({n:titel(o.e),a:o.e.z==='sos'?'s':'b',o,k:N(`${titel(o.e)} ${o.e.n} ${o.e.k}`),f:()=>zuS(o.p,o.e)})),
 ...SU.map(s=>({n:s[1]+' (Supplement)',a:'u',k:N(s[1]+' '+s[2].replace('MDMA','')),f:()=>{zi='';supp(s[1]);geh('supplements');setTimeout(()=>{const d=$('sup').querySelector('[open]');if(d)d.scrollIntoView({block:'center',behavior:'instant'})},80)}})),
 ...[['ssri','antidepressiva ssri sertralin citalopram escitalopram fluoxetin venlafaxin','mdma'],['mao','mao hemmer moclobemid','mdma'],['lit','lithium','lsd'],['pot','potenzmittel viagra cialis sildenafil tadalafil','pop'],['kof','koffein energydrink energy red bull monster kaffee guarana booster','speed'],['adhs','adhs ritalin elvanse medikinet concerta methylphenidat lisdexamfetamin amphetaminsaft adhd konzentrationsmittel','mdma']].map(([mi,k,o])=>({n:kurz(mi)+' mischen',a:'u',mi,k,f:()=>zuM(mi,o)})),
 {n:'Mir ist grad alles zu viel',a:'p',k:'zuviel zu viel ueberfordert beruhigen beruhigung durchatmen atmen runterkommen hilfe angst drauf druff verpeilt verstrahlt uebertrieben',f:()=>zuR()},
 {n:'Wann ist es vorbei?',a:'p',k:'uhr uhrzeit zeit timer stunden wie lange noch wann vorbei nuechtern abklingen runterkommen',f:()=>zuU()},
 {n:'Testen lassen',a:'p',k:'testen drug checking labor pille logo inhalt streckmittel gestreckt checkit wien graz innsbruck vorarlberg klagenfurt',f:()=>geh('testen')},{n:'Wer hilft? Alle Nummern',a:'p',k:'beratung telefon nummer reden hilfe anzeige polizei fuehrerschein recht aufhoeren einsam',f:()=>geh('beratung')},{n:'Vorher, währenddessen, danach',a:'p',k:'tipps vorbereitung vorher nachher pause essen trinken heimweg teilen geteilt roehrl nadel spritze hepatitis',f:()=>geh('tipps')},
 {n:'Angst vor Ärger mit der Rettung?',a:'p',k:'rettung polizei schweigepflicht aerger strafe verraten eltern',f:()=>geh('aerger')},
 {n:'Hilft Cola oder Traubenzucker?',a:'p',k:'zucker traubenzucker cola saft limo schlecker lutscher suess suesses suessigkeit unterzuckert unterzuckerung blutzucker energie diabetes diabetiker zuckerkrank insulin hypo',f:()=>{zuR();setTimeout(()=>{const d=$('sue');if(d){d.open=true;d.scrollIntoView({block:'center',behavior:'instant'})}},80)}},
 {n:'Für wen anderen da sein',a:'p',k:'freund freundin kumpel kollege kollegin jemand begleiten aufpassen tripsitter weint komisch',f:()=>{zuR();setTimeout(()=>{const d=$('da');if(d)d.scrollIntoView({block:'start',behavior:'instant'})},80)}},
 {n:'Karte: wo kann ich testen lassen?',a:'p',k:'karte oesterreich bundesland testen labor drug checking wo stelle wien graz innsbruck klagenfurt vorarlberg landkarte',f:()=>zuK(0,ort)},
{n:'Wo wird am meisten konsumiert?',a:'p',k:'abwasser statistik studie bundesland am meisten konsum wusstest du zahlen kokain cannabis speed crystal ecstasy ranking',f:()=>zuK(1,1)},
{n:'Figur: Frau, Mann oder Divers',a:'p',k:'figur frau frauen mann maenner divers weiblich maennlich geschlecht maedl maedchen bursch trans nonbinaer non binaer inter queer einstellen',f:()=>{geh('koerper');setTimeout(()=>$('wer').querySelector('[aria-pressed=true]').focus({preventScroll:true}),80)}},
 {n:'Mit Binder tanzen',a:'p',k:'binder abbinden trans',f:()=>zuN('hitze','Überhitzt','m')},
 {n:'Antibabypille nach Speiben oder Durchfall',a:'p',k:'antibabypille pille verhuetung verhueten hormone erbrochen gespieben',f:()=>zuN('uebel','Speiben, kotzen','f')}].map(e=>({...e,w:e.k.split(' '),t:N(e.n).split(' ')}));
const stop=new Set('ich bin hab habe hat mir mich mein meine meinen der die das den dem ein eine einen und oder ist sind nicht kann kein keine so sehr was von mit auf in im am an zu tut weh schmerzen genommen grad gerade voll immer noch wieder es man wenn beim bei nach mehr nimmer er sie ihm ihr ihn wir uns du dich dir'.split(' '));
// Was Leute eintippen, umgeschrieben auf das, was im Wortschatz steht: Dialekt, Zusammengeschriebenes, Redewendungen
const SAGT=[[/\b(ned|net|nid)\b/g,'nicht'],[/\bi\b/g,'ich'],[/\bmog\b/g,'mag'],[/\bkaun\b/g,'kann'],[/\bwu[ei]\b/g,'will'],[/\bka\b/g,'kein'],[/\bguat\b/g,'gut'],[/(\w) od (?=\w)/g,'$1 und '],[/\bnimm(a|er)\b/g,'nicht mehr'],[/\b5htp\b/,'5 htp'],[/\bkrieg\w* (keinen|ihn nicht) (mehr )?hoch\b|\bhochkrieg\w*/,'potenz haenger'],[/\bnuechtern werden\b/,'abklingen'],[/\b(freund\w*|kolleg\w*|jemand\w*|wem|ihm|ihr) (\w+ )*geht ?(es|s)? (\w+ )*(nicht (\w+ )*gut|schlecht|elend|mies|dreckig|beschissen)\b|\bgeht ?(es|s)? (ihm|ihr) (\w+ )*(nicht (\w+ )*gut|schlecht|elend|mies|dreckig|beschissen)\b|\b(jemand\w*|wem|anderen) helfen\b/,'freund'],[/^(mir |uns )?geht ?(es|s)? (mir |uns )?(\w+ )*(nicht (\w+ )*gut|schlecht|elend|mies|dreckig|beschissen)\b/,'zuviel'],[/^((mir|ma|mia|ich|es|das|is|ist|wird|wirds|hab|grad|gerade|einfach|alles|glaub) )*z(u ?| )?(viel|vue)$|\bzu ?viel (erwischt|genommen|gezogen|gehabt|eingeworfen)\b/,'zuviel'],[/^((mir|ma|uns|ist|is|wird|wirds|war|so|grad|gerade|voll|richtig|ur|total|ganz|sehr|bissl|noch|immer|echt) )*(schlecht|\w*uebel)$/,'uebelkeit'],[/\bblut (\w+ )?(gekotzt|gespieben|erbrochen|kotzen|speiben|erbrechen)\b|\b(kotz|speib|erbrich)\w* (\w+ )?blut\b|\bblut im (erbroch|gespieb|speib)\w*/,'bluterbrechen kotzen'],[/\bblut (\w+ )?(gehustet|gespuckt|husten|spucken)\b|\b(hust|spuck)\w* (\w+ )?blut\b/,'bluthusten husten'],[/\bblut im (stuhl|klo|kot)\b|\bschwarzer stuhl\b|\bblutiger durchfall\b/,'durchfall bauchschmerzen'],[/\baug\w* (\w+ )?(zuck|zitter|wackel)\w*|\bzuck\w* (\w+ )?aug\w*/,'augenzittern'],[/\bmuske\w* ?zuck\w*/,'muskelzittern'],[/\bdurch ?dreh\w*|\bdreh\w* (\w+ )*durch\b|\bausflipp\w*|\bflipp\w* (\w+ )*aus\b/,'panik halluzination'],[/\bhalluzinier\w*|\b(sieht|seh|sehe|sehen) (\w+ )*(dinge|sachen)\b|\b(dinge|sachen) sehen\b/,'halluzination'],[/^(122|133|14[0127]|1450)$|\bhotline\b/,'telefon nummer']];
const reN=/bewusstlos|ohnmaecht|ohnmacht|atmet|schnauft|atemnot|atemstill|erstick|verschluck|roechel|gurgelt|schnarcht|kein\w* luft|(kaum|schwer) luft|atmen schwer|schwer (zu )?atmen|nicht (mehr )?(richtig )?atmen|\bkrampft|krampfanf|epileptisch|\banfall\b|schaum (\w+ )*(mund|maul)|schaeumt|zuck\w* (\w+ )*(ganze\w* koerper|ueberall)|ganze\w* koerper (\w+ )*zuck|brustschmerz|(schmerz|druck|stech|eng)\w* (in|auf) (der|meiner|seiner|ihrer) brust|brust (tut|sticht|schmerzt|drueckt)|herz(infarkt|stillstand|attacke|schmerz|stech)|herz (\w+ )?(steht|stehen|schlaegt nicht|tut (\w+ )?weh|sticht|schmerzt|drueckt)|link\w* arm|kein\w* puls|puls (ist )?weg|bluterbrech|bluthust|schlaganfall|(mund\w*|gesicht) (\w+ )?(haengt|schief)|halbseitig|(eine|halbe|linke|rechte) (seite|gesichtshaelfte|koerperhaelfte) (\w+ )*(taub|gelaehmt)|hitzschlag|(blau|grau)\w* (lippe\w*|gesicht|haut)\b|(blau|grau) im gesicht|(lippen?|gesicht|haut) (\w+ )?(blau|grau)\b|blau angelaufen|laeuft (\w+ )?blau|ansprechbar|reagier\w* (\w+ )*(nicht|nichts|nix|kaum)|(ruehrt|bewegt) sich (\w+ )?nicht|\b(um|weg|zusammen|z ?samm|zamm?|zaum)g?e?(kipp|fall|flog|broch|bruch|klapp|sack|sunk)|kollaps|kollabiert|liegt (\w+ )?(reglos|am boden)|ueberdos|^od$|vergiftet|vergiftung|wacht (\w+ )*nicht|nicht (mehr )?(\w+ )?(wach|munter|weckbar|aufwach|aufweck|aufzuweck)|kaum (wach|weckbar|zu wecken)|steht (\w+ )*nicht (mehr )?auf|stirbt|\bstirb\b|\bich sterbe?\b|sterbe? ich|muss ich sterben|\b(er|sie|freund\w*) (ist|is|wirkt|schaut) (\w+ )*tot\b|\b(ist|is) (er|sie) (\w+ )?tot\b|notfall|^1(44|12)$|erste hilfe|seitenlage|wiederbeleb|reanim|beatmen|herzmassage|herzdruck|rettung|notruf|notarzt/,reS=/suizid|selbstmord|umbringen|sterben will|will (\w+ )?sterben|nicht (mehr )?leben|leben (hat|macht) (\w+ )?keinen sinn|kein\w* sinn mehr|lebensmued|lieber tot|nicht mehr da sein|mich toeten|mir was antun|selbst verletz|selbstverletz|ritzen/,reT=/^(ich )?(will|mag|kann|pack) (es |das )?(einfach )?nicht mehr$/,reG=/vergewalt|missbrauch|begrapsch|uebergriff|belaestig|sexuelle gewalt|gegen (meinen|ihren|seinen) willen/,reP=/logo|tesla|red ?bull|punisher|pille|tablette/,reW=/(wirkt|kickt|knallt) (noch )?(nicht|nix)|(spuer|merk)e? (noch )?(nichts|nix)|kommt (noch )?(nichts|nix)/;
// Fragen, auf die keine Körperstelle antwortet: Fahren und Nachweis, Menge, Dauer. Dann Kombis mit eigenem Namen
const reF=/\bauto\b|autofahren|\bfahren\b|fuehrerschein|drogentest|speicheltest|harntest|urintest|nachweis|planquadrat|kontrolle/,reM=/\bwie ?viel\b|\bdos(is|en|ier)|\bmenge\b|\bmilligramm|\bmg\b|\bgramm\b/,reL=/\bwie lang|\bwann (hoert|ist|geht|laesst|endet|wird)|\b(hoert|geht) (es|das) (wieder |mal |bald )*(auf|vorbei|weg)\b|\bvorbei\b|\bdauert\b/;
const stop2=new Set('wie lang lange wann viel wieviel wirkt wirken wirkung dauert dauer vorbei hoert endet geht laesst bald mal darf auto autofahren fahren kontrolle test drogentest speicheltest harntest urintest nachweis nachweisen nachweisbar dosis dosen dosieren dosierung menge mg gramm milligramm'.split(' '));
const KOMBI=[['candyflip|candy flip','lsd','mdma'],['hippieflip|hippie flip','pilz','mdma'],['kittyflip|kitty flip','keta','mdma'],['nexusflip|nexus flip','cb','mdma'],['calvin klein|ck|ck1','koka','keta'],['speedball','koka','opi']];
const dauer=i=>{const x=(DA[i]||'').replace('Std.','Stunden').replace('Min.','Minuten');return x?`${KU[i]} ${/^(pilz|benzo|ghb|cmc|syn)$/.test(i)?'wirken':'wirkt'} ${/^bis /.test(x)?x.replace('bis','bis zu'):/^ab /.test(x)?x.slice(3)+' und länger':/^M/.test(x)?'nur '+x:'ungefähr '+x}. `:'Wie lange das anhält, lässt sich schwer sagen. '};
let hits=[];
const seek=()=>{const q=SAGT.reduce((t,[a,b])=>t.replace(a,b),N($('frage').value)),H=$('hits'),m=$('msg');H.innerHTML='';m.textContent='';hits=[];if(q.length<2)return;
 const add=(n,f,c='')=>{const b=document.createElement('button');b.className='chip '+c;b.textContent=n;b.addEventListener('click',f);H.append(b);hits.push(f)};
 if(reS.test(q)||reT.test(q)){m.textContent='Du musst da nicht allein durch. Telefonseelsorge 142, unter 18 auch Rat auf Draht 147, beide rund um die Uhr und gratis. Bei akuter Gefahr 144.';H.innerHTML='<a class="chip s" href="tel:142">142 anrufen</a>';add('Alle Nummern',()=>geh('beratung'));if(reT.test(q))add('Mir ist grad alles zu viel',zuR);return}
 if(reG.test(q)){m.textContent='Du bist nicht schuld. Ist es grad erst passiert: ins Spital, auch ohne Erinnerung. Frauenhelpline und Männerinfo sind rund um die Uhr da, der Opfer-Notruf für alle werktags 8 bis 20 Uhr. Bei akuter Gefahr Polizei 133.';H.innerHTML='<a class="chip s" href="tel:0800222555">Frauenhelpline 0800 222 555</a><a class="chip s" href="tel:0800400777">Männerinfo 0800 400 777</a><a class="chip s" href="tel:0800112112">Opfer-Notruf 0800 112 112</a>';add('Verdacht auf K.-o.-Mittel',()=>zuS('film',T.film.find(e=>e.s==='ko')));add('Alle Nummern',()=>geh('beratung'));return}
 if(reN.test(q)){H.innerHTML='<a class="chip s" href="tel:144">144 anrufen</a>';add('Erste Hilfe, Schritt für Schritt',()=>geh('notfall'),'s');m.textContent='Das kann ein Notfall sein. Im Zweifel jetzt 144 anrufen.'}
 const ko=KOMBI.find(k=>k[0].split('|').some(n=>` ${q} `.includes(` ${n} `)));
 if(ko){add(`${KU[ko[1]]} mit ${KU[ko[2]]}: Was passiert?`,()=>zuM(ko[1],ko[2]),'d');ko.slice(1).forEach(i=>add(KU[i],()=>zuD(i),'d'));return}
 if(/fliegenpilz|amanita|muscimol/.test(q)){m.textContent='Fliegenpilz ist kein Zauberpilz, sondern giftig. Vergiftungsinformation 01 406 43 43, rund um die Uhr. Bei Krampf oder Bewusstlosigkeit 144.';H.insertAdjacentHTML('beforeend','<a class="chip s" href="tel:+4314064343">01 406 43 43 anrufen</a>');return}
 const art=reF.test(q)?'f':reM.test(q)&&!/wasser|trink/.test(q)?'m':reL.test(q)?'l':'',sag=t=>{if(!m.textContent)m.textContent=t},WS=q.split(' '),ga=(idx.find(e=>e.i&&WS.some(x=>x.length>1&&e.w.includes(x)))||{}).i;
 if(art==='f'){sag((/nachweis|test/.test(q)?'Wie lange was nachweisbar ist, kann dir niemand genau sagen. ':'')+'Nicht selber fahren, auch nicht mit Rad oder E-Scooter. Auch am nächsten Tag kannst du noch beeinträchtigt sein.');add('Rechtsberatung, anonym und gratis',()=>geh('beratung'))}
 if(art==='m'){sag('Mengen stehen hier absichtlich keine. Ohne Test weiß niemand, wie stark dein Zeug ist.');add('Testen lassen',()=>geh('testen'))}
 // Wasser ist die eine Menge, die hier steht: erst die Antwort, dann die Warnung
 const wm=reM.test(q)&&/wasser|\btrinken\b/.test(q)&&!/bier|wein|alk|schnaps|wodka/.test(q);
 if(wm)sag('Beim Tanzen reicht rund ein halber Liter Wasser pro Stunde, in kleinen Schlucken. Viel mehr kann gefährlich werden, vor allem auf MDMA.');
 if(art==='l'){sag(ga?dauer(ga)+(G.dep.includes(ga)||!DA[ga]?'Wird wer immer schläfriger oder ist kaum weckbar: 144.':'Nachlegen und Mischen verlängern das.'):'Das meiste geht von selbst wieder vorbei. Ungefähre Zeiten stehen bei jeder Droge. Wird wer immer schläfriger oder ist kaum weckbar: 144.');add(ga?`Wann ist es bei mir vorbei?`:'Wann ist es vorbei?',()=>zuU(ga));add('Mir ist grad alles zu viel',zuR);if(!ga)add('Alle Drogen mit Dauer',()=>geh('substanzen'))}
 const ws=WS.filter(x=>x.length>1&&!stop.has(x)&&!(art&&stop2.has(x)));if(!ws.length&&q.length>1&&!art)ws.push(...q.split(' ').filter(x=>x.length>2));
 const pkt=(k,x)=>k===x?4:x.length>1&&k.startsWith(x)?3:x.length>3&&k.includes(x)?2:x.length>4&&k.length>4&&(x.includes(k)||nahe(x,k)||(k.length>x.length&&nahe(x,k.slice(0,x.length))))?1.500:0;
 // „mdma alkohol“ führt zum Mischen, „mdma kiefer“ direkt zur Beschwerde bei dieser Droge
 const ganz=ws.join(' '),ds=ws.length>1&&!idx.some(e=>e.i&&e.k.includes(ganz))?[...new Set(ws.map(x=>idx.find(e=>(e.i||e.mi)&&e.w.includes(x))).filter(Boolean))]:[];
 if(ds.length>1)add(`${ds[0].i?KU[ds[0].i]:kurz(ds[0].mi)} mit ${ds[1].i?KU[ds[1].i]:kurz(ds[1].mi)}: Was passiert?`,()=>zuM(ds[0].i||ds[0].mi,ds[1].i||ds[1].mi),'d');
 const dr=ds.find(e=>e.i),rest=dr?ws.filter(x=>!dr.w.includes(x)):[],da=e=>dr&&e.o&&hat(e.o.e,dr.i),wo=rest.length?rest:ws;
 idx.filter(e=>!rest.length||!e.i).map(e=>({e,s:wo.reduce((c,x)=>c+Math.max(0,...e.w.map(k=>pkt(k,x)))+(e.t.some(k=>pkt(k,x)>=3)?1:0),0)+(wo.length>1&&e.k.includes(wo.join(' '))?4:0)})).filter(r=>r.s>=Math.max(1.500,wo.length)).map(r=>da(r.e)?{e:r.e,s:r.s+3}:wm&&r.e.o&&r.e.o.e.n==='Ausgetrocknet'?{e:r.e,s:r.s+9}:r).sort((x,y)=>y.s-x.s).filter((r,i,A)=>A.findIndex(x=>x.e.n===r.e.n)===i).slice(0,reN.test(q)?2:6).forEach(r=>add(r.e.n,rest.length&&da(r.e)?()=>zuS(r.e.o.p,r.e.o.e,dr.i):r.e.f,r.e.a));
 if(rest.length)add(dr.n,dr.f,'d');
 if(reW.test(q)&&!m.textContent){m.textContent='Leg nicht nach. Manches wirkt erst viel später, und in Pillen kann PMMA stecken.';add('PMMA ansehen',()=>zuD('pmma'),'d')}
 if(reP.test(q)&&!/antibaby|danach|verhuet|vergess/.test(q)&&!m.textContent)m.textContent='Logo und Farbe sagen nichts über den Inhalt. Nur ein Test zeigt, was drin ist.';
 if(!hits.length&&!m.textContent)m.textContent='Dazu steht hier noch nichts. Das heißt nicht, dass es harmlos ist. Frag anonym bei checkit!: 01 4000 53655. Im Zweifel 144.'};
$('frage').addEventListener('input',seek);
$('frage').addEventListener('keydown',e=>{if(e.key==='Enter'&&hits[0]){e.preventDefault();$('frage').blur();hits[0]()}});
// ---- Kommt ein Update, während die Seite offen ist, lädt sie neu. Dann geht es in der Ersten Hilfe oder beim Atmen dort weiter, wo man war
// Weitergereicht wird nur der Ort, nie eine Droge, eine Beschwerde oder eine Uhrzeit
{const hot=self.claude&&self.claude.hot;let an=false;for(const x of['pointerdown','keydown'])addEventListener(x,()=>{an=true},{capture:true,once:true});
const wo=()=>{const o=(WEG[hier.slice(8)]||{}).nf?'notfall':VW[hier]&&VW[hier]!=='koerper'?hier:st.r?'ruhe':st.u?'uhr':'';return{o,s:VW[o]==='notfall'?nf:'',y:Math.round(scrollY)}};
const fort=d=>{if(an||!d||!d.o)return;const y=+d.y||0;if(d.o==='ruhe'||d.o==='uhr')return zu({p:'',e:null,d:'',r:+(d.o==='ruhe'),u:+(d.o==='uhr')},d.o==='ruhe'?y:0);
 if(!Object.hasOwn(VW,d.o))return;if(d.o==='notfall'&&d.s!=='start'&&Object.hasOwn(NF,d.s))return zu({nf:d.s},y);HOCH[d.o]=y;vor=!y;if(location.hash==='#'+d.o)view();else location.hash=d.o};
const dann=d=>document.readyState==='complete'?fort(d):addEventListener('load',()=>setTimeout(fort,0,d));if(hot)try{hot.snapshot(wo);hot.ready?hot.ready(dann):dann(hot.data)}catch{}}
// ---- Uhr auf der Bühne: wie spät es gerade ist, damit die Zeiten vom Berg einen Anker haben
const jz=document.getElementById('jetzt');
function uhrAn(){if(!jz)return;const d=new Date();
jz.textContent=['So','Mo','Di','Mi','Do','Fr','Sa'][d.getDay()]+' '+d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')}
uhrAn();setInterval(uhrAn,10000);addEventListener('visibilitychange',()=>{if(!document.hidden)uhrAn()});

// ---- Weiterschicken: immer derselbe Text und die Startadresse. Nie, wo man gerade ist oder was man angetippt hat
const TX=`Schau mal: Gut heimkommen.
Eine Seite über Drogen beim Feiern: was sie machen und was hilft.

🧍 Körper: Figur antippen und sehen, was grad los ist
💊 Drogen: ${GR.flatMap(g=>g[1].split(' ')).length} Substanzen von MDMA bis Alkohol
🍸 Mischen: was beim Mischkonsum gefährlich wird
🍋 Supplements: was wirklich was bringt und was nicht
💡 Tipps: für vorher, währenddessen und danach
🚑 Notfall: Erste Hilfe Schritt für Schritt

Anonym und sicher: kein Login, keine Werbung.
Was du antippst, bleibt bei dir.
https://baluu0815.github.io/gut-heimkommen/

Ist noch ein Entwurf. Wenn was fehlt oder nicht stimmt:
gutheimkommen@proton.me`,tm=$('teilm'),tt=$('teilt');
// Kopieren: der neue Weg, dann der alte, sonst bleibt der Text zum Selberkopieren stehen
const kop=async()=>{try{await navigator.clipboard.writeText(TX);return true}catch{}
tt.value=TX;tt.hidden=false;tt.focus({preventScroll:true});tt.setSelectionRange(0,TX.length);let g=false;try{g=document.execCommand('copy')}catch{}if(g){tt.hidden=true;$('teil').focus({preventScroll:true})}return g};
$('teil').onclick=async ev=>{if(ev.detail>1)return;const d={title:'Gut heimkommen',text:TX};
try{if(navigator.share&&(!navigator.canShare||navigator.canShare(d))){await navigator.share(d);return}}catch(e){if(e.name==='AbortError')return}
tm.textContent=await kop()?'Kopiert. Jetzt nur noch in WhatsApp oder sonst wo einfügen.':'Automatisch kopieren geht hier nicht. Halt den Text gedrückt und kopier ihn selbst.'};
addEventListener('hashchange',()=>{tm.textContent='';tt.hidden=true});

// ---- Andere Sprache: im selben Bereich geht es weiter. Welche Droge oder Beschwerde offen war, geht nicht mit
// Ist das Handy auf die andere Sprache gestellt, steht der Hinweis ausgeschrieben da. Umgeschaltet wird nie von selbst
$('sprh').hidden=/^de/i.test(navigator.language)===(document.documentElement.lang==='de');
Q('[data-spr]').forEach(a=>a.addEventListener('click',()=>{const h=(WEG[hier.slice(8)]||{}).nf?'notfall':Object.hasOwn(VW,hier)?hier:'koerper';a.hash=h==='koerper'?'':h}));

// ---- Los
view();messen();
