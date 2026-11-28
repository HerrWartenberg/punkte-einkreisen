const [K,w4,w5,n]=process.argv.slice(2).map(Number);globalThis.BK=K;globalThis.W4=w4;globalThis.W5=w5;
const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const E=(new Function(html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();
let w=0,l=0,d=0,pts=[0,0];for(let g=0;g<n;g++){const s=E.create(14,10,2);let p=g%2;while(E.anyLegal(s)){const m=E.choose(E.clone(s),p,p?5:4);E.place(s,m,p);p=1-p;}pts[0]+=s.score[0];pts[1]+=s.score[1];if(s.score[0]>s.score[1])w++;else if(s.score[0]<s.score[1])l++;else d++;}
console.log(`K=${K} W4=${w4} W5=${w5}: ${w}-${l}-${d} Punkte ${pts.join(':')}`);
