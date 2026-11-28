const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const [k1,k2,n]=process.argv.slice(2).map(Number);globalThis.BK1=k1;globalThis.BK2=k2;
const E=(new Function(html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();
let w=0,l=0,d=0,sc=[0,0];for(let g=0;g<n;g++){const s=E.create(14,10,2);let p=g%2;while(E.anyLegal(s)){const m=E.choose(E.clone(s),p,p?3:4);E.place(s,m,p);p=1-p;}sc[0]+=s.score[0];sc[1]+=s.score[1];if(s.score[0]>s.score[1])w++;else if(s.score[0]<s.score[1])l++;else d++;}
console.log(`BK1=${k1} BK2=${k2}: Boss ${w} Siege, ${l} Niederlagen, ${d} remis, Punkte ${sc.join(':')}`);
