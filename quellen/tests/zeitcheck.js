// Vergleicht die Uhr mit dem, was bei jeder Droge schon in der App steht
const fs=require('fs');const R=n=>fs.readFileSync('src/'+n,'utf8');
const u=R('uhr.js');const g=(n)=>{const m=u.match(new RegExp('^const '+n+'=([\\s\\S]*?);\\n','m'));return eval('('+m[1]+')')};
let W,W2,DA,KU,WI,GR;
new Function('exp',R('_alt.js')+R('daten.js')+R('daten2.js')+'Object.assign(W,W2);exp({W,DA,KU,WI,GR,NACH:typeof NACH!=="undefined"?NACH:null,SRC,SRC2,MD})')(o=>{Object.assign(global,o)});
const UZ=g('UZ');
for(const d of Object.keys(global.W)){const z=UZ[d];console.log('\n'+d,'|',global.DA[d]||'-','| danach:',global.W[d].d);global.W[d].v.forEach((v,i)=>console.log('   ',v.join(' · '),'  =>',z?(z[i]||'FEHLT').toString():'keine Uhr'))}
