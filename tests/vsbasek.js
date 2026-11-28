const a=process.argv.slice(2);globalThis.IW=+a[0];globalThis.TB=+a[1];globalThis.NB=+a[2];globalThis.TW=+(a[4]??6);const n=+a[3];
const fs=require('fs');const load=f=>{const h=fs.readFileSync(f,'utf8');return(new Function(h.slice(h.indexOf('function ENGINE(){'),h.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();};
const NEW=load(__dirname+'/../index.html');delete globalThis.IW;delete globalThis.TB;delete globalThis.NB;delete globalThis.TW;const OLD=load(__dirname+'/baseline/boss-v2.html');
let w=0,l=0,d=0,pts=[0,0];for(let g=0;g<n;g++){const s=NEW.create(14,10,2);let p=g%2;while(NEW.anyLegal(s)){const m=(p===0?NEW:OLD).choose(NEW.clone(s),p,4);NEW.place(s,m,p);p=1-p;}pts[0]+=s.score[0];pts[1]+=s.score[1];if(s.score[0]>s.score[1])w++;else if(s.score[0]<s.score[1])l++;else d++;}
console.log(`TW=${a[4]??6} IW=${a[0]} TB=${a[1]} NB=${a[2]}: ${w}-${l}-${d} Punkte ${pts.join(':')}`);
