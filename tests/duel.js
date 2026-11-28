const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const E=(new Function(html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();
const [a,b,n,W,H]=process.argv.slice(2).map(Number);let out=[];let tm=[0,0],cnt=[0,0];
for(let g=0;g<n;g++){const s=E.create(W||22,H||16,2);let p=g%2;while(E.anyLegal(s)){const lv=p?b:a;const t0=Date.now();const m=E.choose(E.clone(s),p,lv);tm[p]+=Date.now()-t0;cnt[p]++;E.place(s,m,p);p=1-p;}out.push(s.score.join(':'));}
console.log(`${a} vs ${b}:`,out.join(' '),' ms/Zug',(tm[0]/cnt[0]).toFixed(0),(tm[1]/cnt[1]).toFixed(0));
