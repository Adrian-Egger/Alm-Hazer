# Vollgas Supermoto

Ein 3D-Motorradspiel im Browser (three.js). Man fährt Supermoto durch Täler, Steinbrüche und über einen Flugplatz, macht Wheelies, sammelt Münzen und baut in der Werkstatt neue Teile ein.

Diese Version ist **„Fahrerposition Fix 4“**: Der Fahrer sitzt jetzt richtig auf der Sitzbank (entlang der Längsachse verschoben und etwas abgesenkt). Details in `LIES MICH.txt`.

## Spielen

1. Repo herunterladen (grüner Knopf **Code → Download ZIP**) und ganz entpacken.
2. `Spiel starten.html` doppelklicken, am besten in Chrome oder Edge.

Keine Installation nötig. Alle Dateien müssen im selben Ordner bleiben.

## Motorräder

- Puch Turbo 50 (2-Takt)
- Beta RR 125 (2-Takt)
- Yamaha YZ450F (4-Takt)
- KTM 500 EXC (4-Takt)

## Was liegt wo?

| Ordner / Datei | Inhalt |
| --- | --- |
| `Spiel starten.html`, `game.js`, `daten.js` | Das fertige Spiel (Modelle, Klänge und Texturen stecken in `daten.js`) |
| `quellcode/src/` | JavaScript-Quellcode: Welt, Fahrphysik, Steuerung, Ton, Werkstatt |
| `quellcode/blender/` | Python-Skripte, die die 3D-Modelle in Blender erzeugen |
| `quellcode/sound/` | Motorsound-Simulation (C und Python) |
| `quellcode/assets/`, `quellcode/models/` | 3D-Modelle der Motorräder (GLB bzw. gepackt) |
| `blender-modelle/` | Blender-Dateien der Motorräder |

## Selbst bauen

Im Ordner `quellcode`:

```sh
npm install
sh build.sh
```

Mehr dazu in `quellcode/README.md`.

## Hinweis

Die Markennamen (KTM, Yamaha, Beta, Puch, FMF) gehören ihren jeweiligen Eigentümern. Das ist ein privates Hobbyprojekt ohne Verbindung zu diesen Firmen.
