// Sucht in allen Objekten nach doppelten Feldern (JS überschreibt sie still)
const {F}=require('./sprache');
const fs=require('fs');let acorn;for(const p of ['acorn','/opt/node-tools/node_modules/acorn'])try{acorn=require(p);break}catch{}
const html=fs.readFileSync(F,'utf8');const S=[...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
if(!acorn){console.log('kein acorn');process.exit(2)}
let n=0,o=0;S.forEach((s,i)=>{const t=acorn.parse(s,{ecmaVersion:'latest',locations:true,sourceType:'module'});(function geh(k){if(!k||typeof k!=='object')return;if(Array.isArray(k))return k.forEach(geh);if(k.type==='ObjectExpression'){o++;const g={};for(const p of k.properties){if(p.type!=='Property'||p.computed)continue;const x=p.key.name??p.key.value;if(g[x]){n++;console.log('DOPPELT','Skript',i,'Zeile',p.loc.start.line,'Feld',x)}g[x]=1}}for(const q in k)if(q!=='loc'&&q!=='type')geh(k[q])})(t)});console.log('Objekte geprüft',o,'doppelte Felder',n);
