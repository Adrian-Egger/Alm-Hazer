# Alm Hazer · Offline-Spiel 0.3.1

Öffne im Stammverzeichnis `Spiel starten.html` in einem aktuellen Browser mit WebGL 2. `game.js` und `daten.js` gehören daneben. Das Spiel verwendet keinen Webserver.

## Bauen und prüfen

Im Ordner `quellcode` ausführen

```sh
npm ci
npm test
node offline.mjs
```

Der Build erzeugt die Startdatei und das JavaScript-Bundle. `offline.mjs` ersetzt in der mitgelieferten `../daten.js` die zehn Einträge aus `src/fleet.js` durch GLBs aus `assets/` und entfernt die sieben abgelösten Modell-IDs. Die sechs ursprünglichen Bikes, die Umgebung, die Fahrer, Klänge und Texturen bleiben in der Datei erhalten. Bewahre deshalb `daten.js` als Build-Eingabe auf. `--ui` überspringt das Modell-Update. `--single` erzeugt zusätzlich eine eigenständig spielbare `Alm-Hazer-Wheelies.html` im Hauptverzeichnis.

`npm test` prüft die Migration alter Spielstände, Radachsen und Ketten der GLBs, Kameras, Wheelie-Balance, Tricks, Catwalk-Federn, Motoren, Käufe, Quests und Straßenübergänge. Die [Windows-Ausgaben](../rust/README.md) haben zusätzliche Integrationstests.

## Garage und Spielstand

- `garage.html`, `menu.css`, `src/menu.js` und `src/garage-scene.js` stellen die Garage und ihre Vorschau dar. `src/garage-input.js` führt Maus, Tastatur und Controller über dieselben Aktionen. Barlow Condensed und die Lizenz sind im Offline-Build enthalten.
- `src/fleet.js` definiert die zehn eigenen Modelle und die sechs ursprünglichen IDs. `src/roster.js` führt die alten Beta-, Yamaha- und KTM-Schlüssel beim Laden zusammen. Der lokale Schlüssel `gatsch-v1` bleibt erhalten. Die Windows-Ausgabe speichert separat.
- `src/credits.js`, `src/tuning.js`, `src/exhaust-kit.js` und `src/engine.js` verbinden Auspuff, Farben, Tuning, Preise und [Fahrwerte](FAHRWERTE.md). Die beiden Wechselanlagen nutzen die Befestigungspunkte am selben Bike.
- `src/quests.js` verwaltet 93 weitere Aufgaben und zeigt zusammen mit den 23 ursprünglichen Zielen 116 Quests. Fortschritt und angepinnte Aufgabe werden gespeichert.

## Fahren

- `src/main.js` verbindet Eingabe, HUD, Spielzustände und Wertung. `src/bike.js` enthält die Browser-Fahrphysik und die Gelenkbewegung des Fahrers. Die Physik und der Balken verwenden denselben Kipppunkt `TIPPING_ANGLE`. Die Windows-Ausgabe bindet den Rust-Kern über `../rust/bridge.js` ein.
- `src/wheelie.js` trennt die ausgewählte Pose vom tatsächlich aktiven Trick. Die Ziffern wechseln zwischen beiden Catwalks, Side Kick und Seat Stand. Die Sprungtricks sind davon unabhängig.
- `src/camera.js` berechnet die sieben Perspektiven. `src/ride-focus.js` verwaltet Mausfang, Karte und Fokuswechsel. `src/world-map.js` zeigt die Karte des Geländes aus `src/world.js` mit Straßen, Tunneln und Rampen.
- `src/audio.js` mischt den Ton. `sound/engine.c` und `sound/build_sounds.py` sind die Werkzeuge für die Motorgeräusche. `src/leute.js` steuert die Fußgänger.

## Modelle

`src/works.js` bewegt unter anderem Kette und Federbein der drei Detailmodelle. Siehe [Modellbau und Export](../art/README.md). Für GLBs gilt 1 Einheit = 1 Meter, Y nach oben, −Z in Fahrtrichtung. `wheelF` hängt an `steer` und `fork`, `wheelR` an `swing`. Beide Räder rollen lokal um X. Die Abrollradien stammen aus den GLB-Extras der Radknoten.

Die ursprünglichen Blender-Skripte für Räder, Fahrer, Personen und Texturen liegen unter `blender/`. Einzelne Generatoren benötigen bpy, Pillow, NumPy, SciPy, scikit-image und OpenCV. Der Fahrer nutzt [MakeHuman](https://github.com/makehumancommunity/makehuman) mit `MAKEHUMAN` als Pfad zu `makehuman/data/`. Für den normalen Build reichen die vorhandenen Assets.
