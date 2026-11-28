const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const E=(new Function(html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();
const [W,H]=process.argv.slice(2).map(Number);const s=E.create(W,H,2);let p=0,t=[];
for(let k=0;k<200&&E.anyLegal(s);k++){const t0=Date.now();const m=E.choose(E.clone(s),p,p?3:4);if(!p)t.push(Date.now()-t0);E.place(s,m,p);p=1-p;}
console.log(`${W}×${H}: Boss Ø ${(t.reduce((a,b)=>a+b,0)/t.length).toFixed(0)} ms, max ${Math.max(...t)} ms, Stand ${s.score.join(':')}`);
