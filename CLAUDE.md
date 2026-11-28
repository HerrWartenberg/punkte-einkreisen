# Punkte einkreisen

Browser-Spiel nach dem Karopapier-Spiel „Punkte einkreisen“ (eine HTML-Datei, GitHub Pages).
Doku und Stand: Denkarium `01-projekte/punkte-einkreisen.md`. Bauplan: `PLAN.md`.

- Regeln und Computer stecken in `function ENGINE()` (ohne DOM, läuft auch im Web Worker).
- Tests: `node tests/engine.test.js` (Regeln + KI-Partien), `node tests/duel.js A B N W H` (Stufenvergleich), `node tests/timing.js`.
- Live-Modus: PeerJS 1.5.4 von unpkg, Gastgeber entscheidet über alle Züge.
