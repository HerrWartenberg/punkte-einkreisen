# Punkte einkreisen – Bauplan

Stand: 2026-11-28 · erstellt aus vier Fach-Einschätzungen (Regeln, Bedienung, Gestaltung, Technik), den Apple-Design-Richtlinien und Philipps Vorgaben.
Noch nichts gebaut.

## 1. Ziel
Browser-Spiel als **eine HTML-Datei** (offline, ohne Abhängigkeiten) nach dem Papierspiel „Punkte einkreisen“. Läuft auf Mac, iPad, Handy und am Beamer.

**Zwei Modi:**
- **Mehrspieler:** 2–4 Menschen an einem Gerät.
- **Computer:** 1 Mensch gegen 1 Computer, in den Stufen **Schwach · Mittel · Schwer · Boss-Level**.

## 2. Spielregeln
- Gespielt wird auf den Kreuzungen von Karopapier, abwechselnd ein Punkt pro Zug.
- Eigene Punkte verbinden sich **waagerecht, senkrecht und schräg** mit ihren Nachbarn.
- Eine geschlossene Kette um **lebende Gegnerpunkte** fängt diese. Die Fläche wird umrandet und eingefärbt, die gefangenen Punkte verblassen.
- **Leere Umkreisung bleibt einfach leer umkreist.** Sie wird nicht eingefärbt, es gibt keine Punkte und auch sonst passiert nichts. *(Vorgabe Philipp)*
  - *Annahme:* Setzt ein Gegner später in eine solche leere Umkreisung, ist sein Punkt gefangen, außer er kreist damit selbst etwas ein.
- **Keine Rückeroberung:** Gefangen bleibt gefangen. *(Vorgabe Philipp)*
- **Gefangene Punkte sind tot.** Sie zählen nicht mehr als Teil einer Kette, mit ihnen kann man also nichts mehr einkreisen. *(Vorgabe Philipp)*
- **Gefangene Fläche ist gesperrt**, dort darf niemand mehr setzen.
- **Reihenfolge:** Wer gerade zieht, fängt zuerst. Danach werden die anderen in Zugreihenfolge geprüft, jeweils ein Durchgang.
- **Spielfeldrand** zählt nicht als Mauer.
- **Wertung:** 1 Punkt pro gefangenem Gegnerpunkt, bei Gleichstand gibt es ein Unentschieden.
- **Spielende** *(Annahme)*: wenn das Feld voll ist oder jemand auf „Spiel beenden“ drückt.
- **Kreuzende Diagonalen** *(Annahme)*: Beide Verbindungen zählen, die Linien dürfen sich kreuzen.

## 3. Farben
- Vier Spielerfarben: **Schwarz, Lila, Blau, Rot**. *(Vorgabe Philipp)*
- **Computer-Modus:** Der Computer ist immer **Rot**. Du wählst im Menü Schwarz, Lila oder Blau.
- **Mehrspieler-Modus:** Am Anfang wählt jeder Spieler seine Farbe aus den vier. Jede Farbe gibt es nur einmal.
- Zusätzlich hat jede Farbe eine feste **Form**, damit man die Punkte auch bei Farbsehschwäche und am Beamer sicher unterscheidet:

  | Farbe | Wert | Form |
  |---|---|---|
  | Schwarz | `#1C1C1E` | Kreis |
  | Lila | `#8E44AD` | Raute |
  | Blau | `#0A64B4` | Quadrat |
  | Rot | `#D32F2F` | Dreieck |

- Das **Papier bleibt immer hell**, auch im Dunkelmodus, weil schwarze Punkte auf dunklem Papier nicht lesbar wären. Nur die Seitenleiste wechselt hell/dunkel.

## 4. Bildschirmaufbau
**Querformat (Mac, iPad, Beamer):** links eine Seitenleiste mit 280 px, rechts das Blatt.

**Seitenleiste**, von oben nach unten:
1. **Modus:** Segment-Schalter „Mehrspieler | Computer“.
2. **Im Computer-Modus:**
   - **Gegner:** Schwach · Mittel · Schwer, abgesetzt darunter **Boss-Level** (besonders hervorgehoben)
   - **Deine Farbe:** Schwarz / Lila / Blau
3. **Im Mehrspieler-Modus:**
   - **Spielerzahl:** 2 / 3 / 4
   - **je Spieler:** Name und Farbwahl
4. **Feldgröße:** klein / mittel / groß.
5. **„Neues Spiel“**
6. **Während des Spiels:**
   - **Am Zug:** großes Farb- und Form-Symbol mit Name, beim Computer „denkt …“
   - **Punktestand:** eine Zeile pro Spieler, die Zeile am Zug ist farbig hinterlegt
   - **„Spiel beenden“**
7. Ganz unten: **Regeln** (aufklappbar).

**Hochformat (Handy):** oben ein schmaler Streifen „am Zug“ mit dem Punktestand, die Einstellungen als Blatt von unten.

**Ende:** Ergebnisblatt über dem Feld mit Rangliste und den Knöpfen „Nochmal“ und „Blatt ansehen“.

## 5. Gestaltung (Apple-Stil)
- **Papier:**
  - `#FBFAF5` mit hellblauen Karolinien `#C9DAEA`
  - jede 5. Linie etwas kräftiger
- **Punkte:** 0,42 × Kästchengröße.
- **Gebiete:**
  - Füllung 14 % in der Farbe des Fängers
  - Umriss 2 px, abgerundet
  - gefangene Punkte bei 35 % mit Ring in der Fängerfarbe
- **Letzter Zug** mit Halo-Ring.
- **Seitenleiste:**
  - Material mit `backdrop-filter: blur(24px)` und Systemschrift
  - Schriftgrößen: Titel 22, Text 15, Punktzahl 28 mit `tabular-nums`
  - 4er-Raster für Abstände, Zeilen 44 px (Touch)
- **Animationen (Springs):**
  - Punkt „ploppt“ beim Setzen (ca. 250 ms)
  - beim Einkreisen zeichnet sich die Linie nach (420 ms), danach füllt sich die Fläche (300 ms)
  - der Punktestand zählt hoch („+3“), die Markierung „am Zug“ gleitet weiter
- **Reduced Motion:** nur kurze Überblendungen.

## 6. Bedienung
- **Setzen durch Antippen bzw. Klicken der Kreuzung.** Der Punkt rastet auf die nächste freie Kreuzung ein. *(Vorgabe Philipp)*
- **Kein Rückgängig:** Was gesetzt ist, bleibt gesetzt. *(Vorgabe Philipp)*
- **Gegen Fehltipps:**
  - Trefferzone mindestens 44 pt, das Feld passt sich dem Bildschirm an
  - ein Tipp genau zwischen zwei Kreuzungen setzt nichts
  - Mac: Vorschau-Punkt beim Überfahren mit der Maus
- **Computerzug:** 0,5–1 s sichtbare Pause.
- **Tastatur:** Pfeiltasten und Enter.
- **Screenreader:** Ansagen wie „Blau fängt 3 Punkte“.
- **Ton** optional.
- **Angefangene Partie** übersteht das Neuladen der Seite.

## 7. Technik
- **Aufbau:** eine Datei mit getrennten Bausteinen: Regeln, Geometrie, Computer, Spielablauf, Speichern, Zeichnen, Eingabe, Oberfläche.
- **Fangprüfung:**
  - Flutfüllung mit 4er-Nachbarschaft gegen 8-verbundene Mauern
  - nur lebende eigene Punkte sind Mauer
  - zum Testen zusätzlich die volle Prüfung als Referenz
- **Umriss:** Marching Squares, Füllung mit Even-odd.
- **Computergegner:**

  | Stufe | Verhalten |
  |---|---|
  | **Schwach** | fängt, wenn es geht, sonst eher zufällig und oft unaufmerksam |
  | **Mittel** | fängt, blockt Drohungen, meidet Gefahr, baut Ketten |
  | **Schwer** | wie Mittel plus Vorausrechnen deiner besten Antwort, sucht Doppeldrohungen |
  | **Boss-Level** | tiefere Suche (mehrere Züge) mit Zeitbudget ca. 1 s, im Hintergrund (Web Worker), damit nichts ruckelt; plant gezielt Kessel |

- **Tests:**
  - etwa 10 Mini-Stellungen als feste Testfälle, darunter: Raute, Diagonale mit Lücke, Rand, leere Umkreisung, toter Punkt darf keine Kette schließen, Gegenfang, verschachtelt, Insel, 4 Spieler
  - Computer-gegen-Computer-Partien, in denen nie ein Regelbruch auftreten darf
  - Prüfung, dass Boss die Stufe Schwer meistens schlägt
  - Kontrolle im Browser per Screenshot

## 8. Bewusst weggelassen
- Rückgängig
- Online-Mehrspieler, Konten, Bestenlisten
- Zeitlimit pro Zug
- Zoom im Feld
- Tutorial-Einblendungen (stattdessen eine kurze Regelseite)

## 9. Bauschritte
1. Regeln und Fangprüfung mit Testfällen
2. Zeichnen: Papier, Punkte, Gebiete
3. Setzen per Tipp/Klick, Tastatur
4. Seitenleiste mit Modi, Farbwahl, Ergebnis
5. Computer: Schwach, Mittel, Schwer, Boss
6. Animationen, Handy-Layout, Reduced Motion
7. Gesamttest im Browser, danach Denkarium-Eintrag

## 10. Annahmen (bitte bestätigen oder ändern)
- Spielende: Feld voll oder Knopf „Spiel beenden“
- Kreuzende Diagonalen zählen beide
- Ein Punkt, der in eine leere Umkreisung gesetzt wird, ist sofort gefangen
- Ablage: nur lokal als HTML-Datei in `~/claude-projekte/punkte-einkreisen/`
