# Punkte einkreisen

Das Spiel vom Karopapier im Browser: Setzt abwechselnd Punkte auf die Kreuzungen. Wer gegnerische Punkte mit einer geschlossenen Kette einkreist, fängt sie.

**Spielen:** https://herrwartenberg.github.io/punkte-einkreisen/

## Modi
- **Computer:** Du gegen den Computer in vier Stufen: Schwach, Mittel, Schwer und Boss-Level. Der Computer spielt Rot, du wählst Schwarz, Lila oder Blau. Der Boss berechnet für jede Punktgruppe, wie viele Punkte zum Einkreisen fehlen, setzt Gabeln (zwei Drohungen auf einmal), verteidigt gegen große Einkreisungen rechnet bis zu fünf Züge voraus und blockiert lange Linien, die auf den Rand zulaufen.
- **Spielfeld:** Klein (14 × 10), Mittel (22 × 16), Groß (30 × 22) oder Riesig (40 × 28).
- **Mehrspieler:** 2 bis 4 Spieler an einem Gerät, jeder wählt seine Farbe (Schwarz, Lila, Blau, Rot, Grün, Orange).
- **Live:** Eröffne ein Spiel und schicke den Link an bis zu drei Mitspieler. Jeder spielt an seinem eigenen Gerät. Die Verbindung läuft direkt zwischen den Browsern (WebRTC über [PeerJS](https://peerjs.com/)). Zum Vermitteln wird der öffentliche PeerJS-Server genutzt.

## 3D-Ansicht
Während des Spiels lässt sich zwischen 2D und 3D umschalten. In 3D liegt das Karoblatt auf dem Tisch, die Steine haben Form und Farbe, Einkreisungen bekommen einen Zaun. Ziehen dreht die Ansicht, Tippen setzt einen Stein. Die 3D-Ansicht lädt [Three.js](https://threejs.org/) 0.160 bei Bedarf von unpkg.

## Regeln
1. Ihr setzt abwechselnd einen Punkt auf eine Kreuzung.
2. Eigene Punkte verbinden sich waagerecht, senkrecht und schräg mit ihren Nachbarn.
3. Schließt deine Kette gegnerische Punkte ein, sind sie gefangen. Jeder gefangene Punkt zählt 1.
4. Eine leere Umkreisung bleibt leer. Wer später hineinsetzt, ist sofort gefangen.
5. Gefangen bleibt gefangen. Gefangene Punkte zählen nicht mehr für Ketten.
6. In eingekreiste Flächen darf niemand mehr setzen. Der Spielfeldrand zählt nicht als Mauer.
7. Kreist ein Zug mehrere ein, fängt zuerst, wer gerade gezogen hat.
8. Das Spiel endet, wenn das Feld voll ist oder ihr es beendet.

Es gibt kein Rückgängig.

## Technik
Eine einzige HTML-Datei ohne Build-Schritt. Der Computer rechnet in einem Web Worker. Tests mit Node:

```
node tests/engine.test.js
```

## Partie kopieren und nachspielen
- „Partie kopieren“ (Seitenleiste und Ergebnisblatt) legt einen Text in die Zwischenablage: Modus, Feld, Spieler, Stand, alle Züge als Spalte-Zeile und einen Link `#partie-…`.
- Der Link öffnet die Partie zum Nachspielen: mit ‹ › oder dem Regler Zug für Zug, „Ab hier weiterspielen“ setzt die Partie ab der gewählten Stelle fort (gegen den Computer mit derselben Stufe).
- Format: `1.<c|m>.<B>.<H>.<Beginner>.<farbe[stufe]>_….<Züge>`, jeder Zug 2 Zeichen Basis 36 (Index y·B+x), `zz` = ausgesetzt. Namen stehen nicht im Link.

## 3D-Thema Inselwelt
- In der 3D-Ansicht wählbar: „Klassisch“ oder „Inselwelt“ (gespeichert in `cfg.theme3d`).
- Meer mit Wellen, helle Lagune als Spielfeld, Bojen an den Ecken, Felsen und Palmeninseln draußen.
- Punkte sind Leuchttürme (Sockel in der Form der Farbe), steigen beim Setzen aus dem Wasser.
- Stege verbinden benachbarte lebende eigene Leuchttürme (gerade und schräg), so sieht man die Ketten.
- Beim Einkreisen hebt sich eine Sandinsel mit Rand in der Fängerfarbe und Palmen; gefangene Leuchttürme erlöschen und neigen sich.
