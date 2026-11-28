// Neuer Boss (index.html) gegen gesicherten Boss (tests/baseline/boss-v2.html): node tests/vsbase.js N W H
const fs=require('fs');const load=f=>{const h=fs.readFileSync(f,'utf8');return(new Function(h.slice(h.indexOf('function ENGINE(){'),h.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();};
const NEW=load(__dirname+'/../index.html'),OLD=load(__dirname+'/baseline/boss-v2.html');
const [n,W,H]=process.argv.slice(2).map(Number);let w=0,l=0,d=0,pts=[0,0];
for(let g=0;g<n;g++){const s=NEW.create(W,H,2);let p=g%2;while(NEW.anyLegal(s)){const m=(p===0?NEW:OLD).choose(NEW.clone(s),p,4);NEW.place(s,m,p);p=1-p;}
 pts[0]+=s.score[0];pts[1]+=s.score[1];if(s.score[0]>s.score[1])w++;else if(s.score[0]<s.score[1])l++;else d++;}
console.log(`neu gegen bisher (${W}×${H}): ${w}-${l}-${d} · Punkte ${pts.join(':')}`);
