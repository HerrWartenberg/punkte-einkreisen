// Regeltests: node tests/engine.test.js
const fs=require('fs');const path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const src=html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'));
const E=(new Function(src+';return ENGINE;'))()();
let fail=0,ok=0;const t=(name,c)=>{if(c){ok++;}else{fail++;console.log('FEHLER:',name);}};
// ASCII: A..D = Spieler 0..3, Züge der Reihe nach (Zeilen oben nach unten); place in Reihenfolge der Liste
function board(W,H){return E.create(W,H,2);}
const I=(s,x,y)=>y*s.W+x;
function put(s,list,p){let regs=[];for(const [x,y] of list)regs.push(...E.place(s,I(s,x,y),p));return regs;}
// 1 Raute um einen B-Punkt
{const s=board(7,7);put(s,[[3,3]],1);const r=put(s,[[3,2],[4,3],[3,4],[2,3]],0);t('Raute fängt',s.score[0]===1&&s.dead[I(s,3,3)]===1&&r.length===1);}
// 2 Diagonalkette mit Lücke fängt nicht
{const s=board(7,7);put(s,[[3,3]],1);put(s,[[3,2],[4,3],[3,4]],0);t('Lücke fängt nicht',s.score[0]===0);}
// 3 Am Rand: Kette mit Rand zählt nicht
{const s=board(7,7);put(s,[[0,3]],1);put(s,[[0,2],[1,3],[0,4]],0);t('Rand ist keine Mauer',s.score[0]===0);}
// 4 Leere Umkreisung, dann setzt Gegner hinein -> gefangen
{const s=board(7,7);put(s,[[3,2],[4,3],[3,4],[2,3]],0);t('leer: nichts',s.score[0]===0&&s.terr[I(s,3,3)]===-1);put(s,[[3,3]],1);t('reinsetzen = gefangen',s.score[0]===1&&s.dead[I(s,3,3)]===1);t('Feld gesperrt',!E.legal(s,I(s,3,3)));}
// 5 Ziehender zuerst: B setzt in A-Kessel, schließt aber selbst A-Punkte ein
{const s=board(9,9);
 // A-Kessel um (4,4): Mauer (4,3),(5,4),(4,5),(3,4). B-Kessel um A-Punkt (5,4) fast fertig: B auf (5,3),(6,4),(5,5), fehlt (4,4)
 put(s,[[4,3],[5,4],[4,5],[3,4]],0);put(s,[[5,3],[6,4],[5,5]],1);
 put(s,[[4,4]],1);t('Ziehender fängt zuerst',s.score[1]===1&&s.dead[I(s,5,4)]===1&&s.dead[I(s,4,4)]===0&&s.score[0]===0);}
// 6 Toter Punkt darf keine Kette schließen
{const s=board(9,9);put(s,[[4,4]],1);put(s,[[4,3],[5,4],[4,5],[3,4]],0);t('Fang ok',s.score[0]===1);
 // B versucht mit totem (4,4)? (4,4) ist tot; B baut Kette um A-Punkt (5,4) mit Hilfe von (4,4): (5,3),(6,4),(5,5)
 put(s,[[5,3],[6,4],[5,5]],1);t('toter Punkt zählt nicht als Mauer',s.score[1]===0&&s.dead[I(s,5,4)]===0);}
// 7 Größere Fläche mit mehreren Punkten und leeren Feldern
{const s=board(10,10);put(s,[[4,4],[5,4]],1);const ring=[[4,3],[5,3],[6,4],[5,5],[4,5],[3,4]];put(s,ring,0);t('zwei auf einmal',s.score[0]===2);}
// 8 Ein Zug schließt zwei Regionen
{const s=board(11,7);put(s,[[2,3],[6,3]],1);put(s,[[2,2],[1,3],[2,4],[6,2],[7,3],[6,4],[5,3]],0);t('vorher eine',s.score[0]===1);
 const s2=board(11,7);put(s2,[[2,3],[4,3]],1);put(s2,[[2,2],[1,3],[2,4],[4,2],[5,3],[4,4]],0);const r=put(s2,[[3,3]],0);t('zwei Regionen in einem Zug',s2.score[0]===2&&r.length===2);}
// 9 Vier Spieler: A fängt B und C
{const s=E.create(9,9,4);E.place(s,I(s,4,4),1);E.place(s,I(s,5,4),2);for(const [x,y] of [[4,3],[5,3],[6,4],[5,5],[4,5],[3,4]])E.place(s,I(s,x,y),0);t('A fängt B und C',s.score[0]===2&&s.dead[I(s,4,4)]&&s.dead[I(s,5,4)]);}
// 10 Kreuzende Diagonalen: beide zählen als dicht
{const s=board(9,9);put(s,[[3,3],[4,4]],0);put(s,[[4,3],[3,4]],1);t('Diagonalen kreuzen ok',s.score[0]===0&&s.score[1]===0);}
// 11 Keine Rückeroberung: gefangener Punkt bleibt tot, auch wenn Fänger-Mauer später gefangen wird
{const s=board(12,12);put(s,[[5,5]],1);put(s,[[5,4],[6,5],[5,6],[4,5]],0);t('erster Fang',s.score[0]===1);
 put(s,[[5,3],[6,4],[7,5],[6,6],[5,7],[4,6],[3,5],[4,4]],1);t('Mauer gefangen',s.score[1]===4);t('alter Punkt bleibt tot',s.dead[I(s,5,5)]===1);}
// 12 Insel: eigene lebende Punkte im Gebiet sind Löcher, Geometrie läuft
{const s=board(12,12);put(s,[[4,4],[6,4]],1);put(s,[[5,5]],0);const ring=[[4,3],[5,3],[6,3],[7,4],[6,5],[5,6],[4,5],[3,4]];const r=put(s,ring,0);t('Insel-Fang',s.score[0]===2);}
console.log(`Regeltests: ${ok} ok, ${fail} Fehler`);
// KI gegen KI: Invarianten
function invariants(s){let dead=[0,0,0,0];for(let i=0;i<s.N;i++){if(s.dead[i])dead[s.pt[i]]++;if(s.dead[i]&&s.terr[i]===-1)return'tot ohne Gebiet';if(s.dead[i]&&(s.by[i]<0||s.by[i]===s.pt[i]))return'falscher Fänger';if(!s.dead[i]&&s.pt[i]>=0&&s.terr[i]>=0&&s.terr[i]!==s.pt[i])return'lebend in fremdem Gebiet';}
 let total=s.score.reduce((a,b)=>a+b,0),d=dead.reduce((a,b)=>a+b,0);if(total!==d)return'Punktestand != tote Punkte';return null;}
let games=0,bad=0;const t0=Date.now();const res={};
const pairs=[[1,2],[2,3],[3,2],[2,1],[3,1],[1,3]];
for(let gi=0;gi<18;gi++){const [a,b]=pairs[gi%pairs.length];const s=E.create(14,10,2);let p=gi%2,moves=0;
 while(E.anyLegal(s)&&moves<400){const lv=p===0?a:b;const m=E.choose(E.clone(s),p,lv);if(!E.legal(s,m)){bad++;console.log('illegaler Zug',lv);break;}E.place(s,m,p);const inv=invariants(s);if(inv){bad++;console.log('Invariante:',inv);break;}p=1-p;moves++;}
 games++;const key=`${a}v${b}`;res[key]=res[key]||[0,0,0];if(s.score[0]>s.score[1])res[key][0]++;else if(s.score[0]<s.score[1])res[key][1]++;else res[key][2]++;}
console.log(`KI-Partien: ${games}, Verstöße: ${bad}, Zeit ${Date.now()-t0} ms`);console.log('Ergebnis (Sieg links/rechts/remis):',JSON.stringify(res));
process.exit(fail||bad?1:0);
