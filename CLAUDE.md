# Punkte einkreisen

Browser-Spiel nach dem Karopapier-Spiel „Punkte einkreisen“ (eine HTML-Datei, GitHub Pages).
Doku und Stand: Denkarium `01-projekte/punkte-einkreisen.md`. Bauplan: `PLAN.md`.

- Regeln und Computer stecken in `function ENGINE()` (ohne DOM, läuft auch im Web Worker).
- Tests: `node tests/engine.test.js` (Regeln + KI-Partien), `node tests/boss.test.js` (Einkreis-Abstand, Gabel, Verteidigung), `node tests/vs.js A B N W H` (Stufenvergleich, Stufe 5 = alter Boss), `node tests/encircler.js N W H Stufe` (gegen Einkreiser-Bot), `node tests/timing2.js W H`.
- Boss (Stufe 4): Max-Flow-Einkreisabstand je Gruppe (bis 4), Gabel-Erkennung, Negamax 3 → 5 Halbzüge mit Zeitbudget ~2,4 s.
- Live-Modus: PeerJS 1.5.4 von unpkg, Gastgeber entscheidet über alle Züge.
- 3D-Ansicht: `createView3D()` mit Three.js 0.160 (Import-Map, Laden erst beim Umschalten), synchronisiert sich in `draw()` über `v3.sync()`.
