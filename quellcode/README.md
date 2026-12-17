# Vollgas Supermoto

- `index.html`, `game.js`, `models/`, `textures/`, `sounds/`: das fertige Spiel. Lokal starten: `npx serve .` und die Adresse im Browser öffnen (Doppelklick auf die Datei geht nicht).
- `src/`: Code. `world.js` Welt, Straßen und Rampen, `bike.js` Fahrphysik und Fahrer, `main.js` Tricks, Anzeige und Steuerung, `audio.js` Tonmischung. `world.js` hat alle Straßen (`ROADS`), Rampen und Gebiete (Osttal, Steinbruch, Flugplatz); Straßen mit `tun` bekommen automatisch Tunnel, wo der Berg hoch genug is.
- `src/tuning.js`: Werkstatt mit Teilen, Preisen, Leistung, Klang und Farben. Münzen pro Wheelie stehen in `coinsFor`.
- `src/leute.js`: die Rentner (Sprüche unter `SAY`, Grant in `update`). Modelle: `blender/leute.py`, schreibt `models/leute.json`.
- `sound/`: `engine.c` simuliert den Motor, `build_sounds.py` rechnet alle Klänge nach `sounds/` (braucht gcc und numpy).
- `blend/`: Bikes, Fahrer und Umgebung als Blender-Dateien.
- `textures/`: Boden, Häuser und Pflanzen, erzeugt mit `blender/nature.py`.
- `blender/`: Python-Scripts, die diese Modelle erzeugen (`pip install bpy pillow numpy scipy scikit-image opencv-python`, dann `python blender/surfaces.py`, `blender/bikes.py`, `blender/rider.py --sim`). Für den Fahrer braucht es die MakeHuman-Daten: `git clone https://github.com/makehumancommunity/makehuman` und `MAKEHUMAN=.../makehuman/makehuman/data/` setzen. Das MakeHuman-Grundmodell ist CC0, also frei verwendbar.

Bauen: `npm install`, dann `sh build.sh`.

Fahrwerte der Bikes stehen in `src/bike.js` unter `SPECS`, Straßen und Rampen oben in `src/world.js`.
Ein Bike aus Blender neu exportieren: als `.glb` nach `assets/`, dann `sh build.sh`; die Empties (`bike`, `chassis`, `swing`, `steer`, `fork`, `wheelF`, `wheelR`) müssen gleich heißen.

Gelse 50 (Moped): blender/moped.py baut das Modell, Klänge mit `python3 sound/build_sounds.py --nur gelse50 gelse70 gelse100`.


## Aktive Motorräder und 3D-Modelle
Die Spielauswahl nutzt `gelse` (Puch Turbo 50 2T), `hornisse` (Beta RR 125, Spielabstimmung 2T), `lawine` (Yamaha YZ450F 450 4T) und `foehn` (KTM 500 EXC 4T). Die vier GLB-Dateien liegen in `assets/`; die für den Laufzeitlader gepackten Modelle liegen in `models/` und sind in `../daten.js` eingebettet. Die Modellhierarchie stellt `bike`, `chassis`, `swing`, `steer`, `fork`, `wheelF` und `wheelR` bereit.
