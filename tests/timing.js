const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const E=(new Function(html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();
for(const [W,H] of [[22,16],[30,22]]){const s=E.create(W,H,2);let p=0;const t={1:[],2:[],3:[],4:[]};
 for(let mv=0;mv<160&&E.anyLegal(s);mv++){const lv=p?3:4;const t0=Date.now();const m=E.choose(E.clone(s),p,lv);t[lv].push(Date.now()-t0);E.place(s,m,p);p=1-p;}
 const st=a=>a.length?`Ø ${(a.reduce((x,y)=>x+y,0)/a.length).toFixed(0)} ms, max ${Math.max(...a)} ms`:'-';
 console.log(`${W}×${H}: Schwer ${st(t[3])} | Boss ${st(t[4])} | Stand ${s.score.join(':')}`);}
