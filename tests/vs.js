const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const E=(new Function(html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();
const [a,b,n,W,H]=process.argv.slice(2).map(Number);let w=0,l=0,d=0,pts=[0,0],tm=0,mv=0,mx=0;
for(let g=0;g<n;g++){const s=E.create(W,H,2);let p=g%2;while(E.anyLegal(s)){const lv=p?b:a;const t0=Date.now();const m=E.choose(E.clone(s),p,lv);if(p===0){const dt=Date.now()-t0;tm+=dt;mv++;if(dt>mx)mx=dt;}E.place(s,m,p);p=1-p;}
 pts[0]+=s.score[0];pts[1]+=s.score[1];if(s.score[0]>s.score[1])w++;else if(s.score[0]<s.score[1])l++;else d++;}
console.log(`Stufe ${a} gegen ${b} (${W}×${H}): ${w} Siege, ${l} Niederlagen, ${d} remis · Punkte ${pts.join(':')} · Ø ${(tm/mv).toFixed(0)} ms, max ${mx} ms`);
