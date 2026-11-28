const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const E=(new Function(html.slice(html.indexOf('function ENGINE(){'),html.indexOf('/*ENGINE-END*/'))+';return ENGINE;'))()();
let ok=0,fail=0;const t=(n,c)=>{if(c)ok++;else{fail++;console.log('FEHLER:',n);}};
const I=(s,x,y)=>y*s.W+x;const put=(s,l,p)=>{for(const[x,y]of l)E.place(s,I(s,x,y),p);};
// B-Punkt bei (5,5), A hat 3 von 4 Rautenpunkten -> d=1, Lücke (4,5)
{const s=E.create(11,11,2);put(s,[[5,5]],1);put(s,[[5,4],[6,5],[5,6]],0);const g=E.analyzeGroup(s,0,[I(s,5,5)]);t('d=1',g.d===1);t('Lücke',g.cut.includes(I(s,4,5)));t('keine Gabel',!g.fork);}
// leerer Platz: d groß
{const s=E.create(11,11,2);put(s,[[5,5]],1);const g=E.analyzeGroup(s,0,[I(s,5,5)]);t('frei d=4',g.d===4);}
// zwei Punkte offen
{const s=E.create(11,11,2);put(s,[[5,5]],1);put(s,[[5,4],[6,5]],0);const g=E.analyzeGroup(s,0,[I(s,5,5)]);t('d=2',g.d===2);}
// Gabel: A-Ring um (5,5) mit zwei verschiedenen Schließfeldern? Ring: (4,4)(5,4)(6,4)(6,5)(6,6)(5,6)(4,6) offen bei (4,5); 2 Wege: (4,5) ... -> nur eine Lücke = keine Gabel
{const s=E.create(11,11,2);put(s,[[5,5]],1);put(s,[[5,4],[6,5],[5,6],[3,5]],0);const g=E.analyzeGroup(s,0,[I(s,5,5)]);t('d=1 große Lücke',g.d===1);}
// Rand: Gruppe am Rand mit A-Punkten
{const s=E.create(11,11,2);put(s,[[0,5]],1);put(s,[[0,4],[1,5]],0);const g=E.analyzeGroup(s,0,[I(s,0,5)]);t('Randpunkt nie fangbar',g.d===99);}
console.log(`Boss-Tests: ${ok} ok, ${fail} Fehler`);
// Verteidigung: Spieler A (Mensch) baut einen großen Bogen um 3 Boss-Punkte; es fehlen noch 2 Felder. Boss (1) ist am Zug und muss eins davon besetzen.
{const s=E.create(16,12,2);
 put(s,[[7,5],[8,5],[7,6]],1);
 const ring=[[6,3],[7,3],[8,3],[9,3],[10,4],[10,5],[10,6],[9,7],[8,8],[7,8],[6,8],[5,7],[5,6],[5,5]];put(s,ring,0); // Lücke bei (5,4)/(6,4)-Ecke und (10,7)?
 const g=E.analyzeGroup(s,0,[I(s,7,5),I(s,8,5),I(s,7,6)]);
 const m=E.choose(E.clone(s),1,4);
 const A=E.clone(s);E.place(A,m,1);const g2=E.analyzeGroup(A,0,[I(A,7,5),I(A,8,5),I(A,7,6)].concat(A.pt[m]===1?[m]:[]));
 t(`Boss verteidigt großen Bogen (vorher d=${g.d}, nachher d=${g2.d})`,g2.d>g.d||g2.d>=3);}
// Gabel: Boss kann mit einem Zug zwei gegnerische Punkte gleichzeitig bedrohen
{const s=E.create(14,10,2);
 put(s,[[4,4],[8,4]],0);           // zwei A-Punkte
 put(s,[[4,3],[3,4],[4,5],[8,3],[9,4],[8,5]],1); // Boss hat je 3 von 4 Rautenpunkten, gemeinsames Schließfeld fehlt nicht -> zwei Drohungen
 // A ist am Zug und blockt eine, Boss fängt die andere: prüfe, dass Boss nach Block sofort fängt
 E.place(s,I(s,5,4),0);const m=E.choose(E.clone(s),1,4);const A=E.clone(s);E.place(A,m,1);t('Boss nutzt zweite Drohung',A.score[1]>=1);}
// Boss setzt eine echte Gabel: ein Zug, der zwei Fänge gleichzeitig droht
{const s=E.create(14,10,2);
 put(s,[[5,4],[7,4]],0);
 put(s,[[5,3],[4,4],[5,5],[7,3],[8,4],[7,5]],1); // gemeinsames Schließfeld (6,4) würde beide fangen -> Boss nimmt es sofort
 const m=E.choose(E.clone(s),1,4);const A=E.clone(s);E.place(A,m,1);t('Boss schließt doppelt',A.score[1]===2);}
console.log(`Boss-Tests gesamt: ${ok} ok, ${fail} Fehler`);
// Linie zum Rand: Gegner (0) baut eine Gerade nach rechts Richtung Rand, Boss (1) soll die Spitze blockieren
{const s=E.create(22,16,2);
 put(s,[[10,4],[11,9],[9,11]],1);
 put(s,[[8,7],[9,7],[10,7],[11,7],[12,7],[13,7]],0);
 const m=E.choose(E.clone(s),1,4);const x=m%s.W,y=(m/s.W)|0;
 t(`Boss blockiert Linienspitze (gewählt ${x},${y})`,(x===14||x===15)&&y>=6&&y<=8);}
console.log(`Boss-Tests gesamt: ${ok} ok, ${fail} Fehler`);
