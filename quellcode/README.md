# Vollgas Supermoto mit 20 Bikes

Mit `node offline.mjs --single` entsteht zusätzlich die eigenständig spielbare Datei `Alm-Hazer-Wheelies.html` im übergeordneten Ordner.

Die manuelle Wheelie-Balance und die Gelenkbewegungen des Fahrers stehen in `src/bike.js`. Die Physik und die Anzeige verwenden denselben Kipppunkt `TIPPING_ANGLE`. In `src/wheelie.js` speichert `selected` die gewählte Sitzbankpose. `key` ist nur während eines Wheelies aktiv. Eine erneute Betätigung derselben Taste löscht die Auswahl. Die Sprungtricks bleiben unabhängig. `src/main.js` verarbeitet die Tasten und wertet die Combo aus. `src/ride-focus.js` verwaltet Pointer Lock, die Kartenpause und die Pause beim Fensterwechsel. `src/world-map.js` zeichnet die Gesamtansicht aus der Gelände- und Straßenkarte der Minikarte. Die feste Fahrkamera in `src/main.js` folgt der Ausrichtung des Motorrads. Die drehbare Ansicht bleibt auf Garage und Werkstatt beschränkt. `npm test` prüft Wheelies mit und ohne Korrekturen, Tricks, Fahrwerte und Tuning.

Die Garage wird aus `garage.html`, `menu.css` und `src/menu.js` gebaut. `offline.mjs` bettet Barlow Condensed und die mitgelieferte SIL-Lizenz ein. `src/quests.js` verwaltet die 93 neuen Quests und zeigt zusätzlich die 23 bisherigen Ziele. Der Speicherschlüssel `gatsch-v1` bleibt erhalten. `npm test` prüft auch die Catwalk-Federn, dauerhaften Questfortschritt und Straßenübergänge.

Das rote Hexagon Angel Eye wird beim Laden der 555 von `src/angel-eye.js` an der Lenkgruppe ergänzt. Die GLB- und Blender-Dateien enthalten weiterhin das ursprüngliche Modell.

Die spielbare Offline-Version liegt eine Ebene höher. Zum Neubauen im Ordner quellcode zuerst `npm ci` und dann `node offline.mjs` ausführen. Die Datei daten.js enthält Modelle, Klänge und Texturen. Sie muss im übergeordneten Ordner erhalten bleiben.

Die Zuordnung der eigenen Bikes steht in src/fleet.js. Um die eingebetteten Modelle zu ersetzen, alle 14 GLBs mit den zugehörigen Dateinamen nach quellcode/assets legen und den Build wiederholen. Ohne assets nutzt der Build die bereits eingebetteten Modelle. Der Startbildschirm kommt aus garage.html.

Die Modelle verwenden Meter, Y nach oben und −Z in Fahrtrichtung. wheelF hängt an steer und fork, wheelR an swing. Beide Räder rollen lokal um X. Die beiden Radien stehen in den GLB-Extras der Radknoten. Das Spiel skaliert die Raddrehzahlen auf diese Radien. Der Schwerpunkt und die Kontaktpunkte werden in src/bike.js berechnet.

## Hinweise der ursprünglichen Version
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
