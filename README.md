# Vollgas Supermoto

Ein 3D-Motorradspiel im Browser (three.js). Man fährt Supermoto durch Täler, Steinbrüche und über einen Flugplatz, macht Wheelies, sammelt Credits und baut in der Werkstatt neue Teile ein.

Die Garage enthält **20 fahrbare Varianten**. Wähle zuerst das Motorrad und dann die Ausführung. Mit „Fahrer anzeigen“ kannst du die Sitzposition prüfen. Beim Losfahren sitzt der Fahrer automatisch auf dem Bike.

## Spielen

1. Repo herunterladen (grüner Knopf **Code → Download ZIP**) und ganz entpacken.
2. `Spiel starten.html` doppelklicken, am besten in Chrome oder Edge.

Keine Installation nötig. Alle Dateien müssen im selben Ordner bleiben.

## Motorräder

- Beta RR 125 2T mit Startnummer 555 und Carbonbirne
- Beta RR 50 Track mit Original, Radical Upper Chrome oder VOCA Lower Titan
- Beta RR 125 4T mit Serie oder Titan und FMF
- Puch Turbo mit Serie oder Titan Sport
- Yamaha YZ450F 429 mit Serie oder Titan und FMF
- KTM 500 EXC in Ruby, Midnight, Factory und Classic
- Sechs weitere Bikes unter „Originale“

## Credits und Werkstatt

Ein neuer Spielstand bekommt 500 Credits. Für je 250 gefahrene Meter gibt es 10 Credits. Auch Tricks, Combos und Ziele bringen Credits. In der Garage kannst du eine Sportanlage vor dem Kauf ansehen. Einmal gekaufte Anlagen bleiben im lokalen Spielstand freigeschaltet.

Unter **Werkstatt → Teile** kannst du Pops & Bangs und Hardcut einzeln oder zusammen testen und kaufen. Mit „Motor anhören“ lässt sich der Unterschied vorab prüfen. Am Drehzahllimit setzt der Hardcut den Antrieb kurz aus. Pops & Bangs löst beim Gaswegnehmen aus hoher Drehzahl kurze Knallfolgen aus.

Die Garage zeigt Leistung, Drehmoment und errechnete Höchstgeschwindigkeit. [Fahrwerte und Quellen](quellcode/FAHRWERTE.md) erklären, welche Messungen und Schätzungen im Spiel stecken.

## Was liegt wo?

| Ordner / Datei | Inhalt |
| --- | --- |
| `Spiel starten.html`, `game.js`, `daten.js` | Das fertige Spiel (Modelle, Klänge und Texturen stecken in `daten.js`) |
| `quellcode/src/` | JavaScript-Quellcode: Welt, Fahrphysik, Steuerung, Ton, Werkstatt |
| `quellcode/blender/` | Python-Skripte, die die 3D-Modelle in Blender erzeugen |
| `quellcode/sound/` | Motorsound-Simulation (C und Python) |
| `quellcode/assets/` | GLB-Modelle für den Offline-Build und frühere Exporte |
| `quellcode/src/fleet.js` | Zuordnung der neuen Varianten, Fahrwerte und Farben |
| `blender-modelle/` | Blender-Dateien der Motorräder |

## Selbst bauen

Für die Offline-Version im Ordner `quellcode` ausführen

```sh
npm ci
node offline.mjs
```

Mehr dazu in `quellcode/README.md`.

## Hinweis

Die Markennamen (KTM, Yamaha, Beta, Puch, FMF) gehören ihren jeweiligen Eigentümern. Das ist ein privates Hobbyprojekt ohne Verbindung zu diesen Firmen.
