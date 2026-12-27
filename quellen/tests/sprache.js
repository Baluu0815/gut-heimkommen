// Welche Fassung wird geprüft? Ohne Angabe die deutsche, mit SEITE=en.html die englische.
// t('…') gibt einen deutschen Text so zurück, wie er in der geprüften Fassung steht, aus demselben Wörterbuch wie der Bau
const fs=require('fs'),P=require('path');const SEITE=process.env.SEITE||'neu.html',EN=SEITE==='en.html',W={};
if(EN){let d;for(const z of fs.readFileSync(P.join(__dirname,'..','src','en.txt'),'utf8').split('\n')){if(z.startsWith('→ '))W[d]=W[d]||z.slice(2);else if(z&&!z.startsWith('#'))d=z}}
module.exports={SEITE,EN,F:'app/'+SEITE,t:x=>{if(!EN)return x;if(!(x in W))throw Error('Steht nicht in en.txt: '+x);return W[x]}};
