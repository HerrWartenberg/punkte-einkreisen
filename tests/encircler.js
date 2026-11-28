// Spezialgegner: baut gezielt große Einkreisungen um die größte erreichbare Boss-Gruppe
const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const E=(new Function(html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();
const n=+process.argv[2]||4,W=+process.argv[3]||14,H=+process.argv[4]||10,lvl=+process.argv[5]||4;
function encircler(s,p){
  // sofort fangen, wenn möglich
  let best=-1,bg=0;for(const c of E.cands(s,2)){const g=E.gainIf(s,c,p);if(g>bg){bg=g;best=c;}}if(best>=0)return best;
  let target=null;for(const cells of E.groupsOf(s,p,null)){const g=E.analyzeGroup(s,p,cells);if(g.d<=4&&g.cut.length&&(!target||g.size/g.d>target.size/target.d))target=g;}
  if(target){const c=target.cut.find(c=>E.legal(s,c));if(c!==undefined)return c;}
  return E.choose(E.clone(s),p,2);
}
let w=0,l=0,d=0,pts=[0,0],biggest=0;
for(let g=0;g<n;g++){const s=E.create(W,H,2);let p=g%2;while(E.anyLegal(s)){let m;if(p===0)m=E.choose(E.clone(s),0,lvl);else m=encircler(s,1);const before=s.score[1];E.place(s,m,p);biggest=Math.max(biggest,s.score[1]-before);p=1-p;}
  pts[0]+=s.score[0];pts[1]+=s.score[1];if(s.score[0]>s.score[1])w++;else if(s.score[0]<s.score[1])l++;else d++;}
console.log(`Stufe ${lvl} gegen Einkreiser (${W}×${H}): ${w}-${l}-${d} · Punkte ${pts.join(':')} · größter Einzelfang des Einkreisers: ${biggest}`);
