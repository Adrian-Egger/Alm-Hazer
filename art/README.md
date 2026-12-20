# Modelle der Garage 0.3.1

Die drei fahrbaren Detailmodelle liegen unter [quellcode/assets](../quellcode/assets/). Ihre [Blender-Dateien](../blender-modelle/) enthalten die Bildtexturen. In `archive-0.2` liegen die abgelösten Modelle. Sie werden weder in die Offline-Daten gepackt noch vom Spiel geladen.

| Studio und Spiel | Radstand | Dreiecke im GLB | Dreiecke im Studio |
| --- | ---: | ---: | ---: |
| [Beta RR 125 2T 555 Works](../blender-modelle/Beta-RR-125-555-Works.blend) | 1.477 mm | 114.095 | 1.997.674 |
| [KTM 500 EXC Violet](../blender-modelle/KTM-500-EXC-Violet.blend) | 1.488 mm | 121.711 | 2.070.992 |
| [Yamaha YZ450F 429 Works](../blender-modelle/YZ450F-429-Works.blend) | 1.481 mm | 124.722 | 2.063.180 |

Die Studiozahlen zählen die sichtbaren Basisnetze ohne Studiokulisse, ausgeblendete Teile und zusätzliche Unterteilung beim Rendern. Die Maße stammen aus den Modellen. Die KTM basiert auf der bereitgestellten EXC-F. Yamaha und Beta nutzen gemeinsame mechanische Teile dieser Vorlage. Rahmen, Verkleidung, Antrieb, Auspuff und Dekore wurden nach Fotos angepasst. Innenmaße und verdeckte Bauteile sind angenähert.

## In Blender

Öffne eine der BLEND-Dateien in Blender. Für das Materialbild nutze die gerenderte Ansicht oder F12. Die Kamera `360 | Studio orbit` in `08_Studio_Cameras` zeigt einen Umlauf in 192 Bildern bei 24 Bildern pro Sekunde. Eine Einheit ist ein Meter, +X zeigt nach vorn, Z nach oben. Die Räder drehen sich um die Y-Achsen der Radaufhängungen. Bei der KTM ist die optionale Umlenkung ausgeblendet.

## Im Spiel

Die GLBs verwenden Y nach oben und −Z in Fahrtrichtung. Der Ursprung liegt mittig zwischen den Radaufstandspunkten. `wheelF` und `wheelR` rotieren lokal um X, bei Vorwärtsfahrt mit negativem Vorzeichen. Der Abrollradius beträgt vorn 300 mm und hinten 312 mm. Lenkung, Gabel und Schwinge sind getrennt. Kette, Ritzel, Dämpfer, Bremsleitung und LCD werden zur Laufzeit angesteuert.

Die Studio- und GLB-Fassungen der KTM und Yamaha zeigen die Titananlage. In der Garage nutzt die Serie dieselbe Rohr- und Dämpfergeometrie mit Stahl- und Aluoberflächen. Mit der Sportanlage kommen die Titanfarben, der blaue Dämpfer, FMF-Schriftzug und die zugehörige Motorabstimmung hinzu. Die Beta trägt die rot-schwarze 555, eine Carbonabdeckung und den schwarzen Dämpfer.

## Werkzeuge

Nur zum Neuerzeugen der Detailmodelle wird die ursprüngliche EXC-F-Vorlage benötigt. Die spielbaren GLBs und die fertigen Blender-Dateien sind bereits vorhanden. Die Quelle der Vorlage liegt außerhalb des Repositorys. Die Skripte wurden mit Blender 5.3.1 unter Windows verwendet. Sie laufen in einer neuen, leeren Hintergrundszene. Beispiel aus dem Repository mit Blender im Suchpfad und `$env:EXC_REFERENCE` als absolutem Pfad zur ursprünglichen BLEND-Datei

```powershell
$work = Join-Path $env:TEMP ("Alm-Studio-" + [guid]::NewGuid().ToString("N"))
foreach ($bike in 'ktm','yz','beta') {
    blender --background --factory-startup --python-exit-code 1 --python art/bikes/build.py -- $bike --reference "$env:EXC_REFERENCE" --out "$work" --save
    if ($LASTEXITCODE) { throw "Studio $bike" }
    blender --background --factory-startup --python-exit-code 1 --python art/bikes/build.py -- $bike --reference "$env:EXC_REFERENCE" --out "$work" --game
    if ($LASTEXITCODE) { throw "GLB $bike" }
}
blender --background --factory-startup --python-exit-code 1 --python art/bikes/portable.py -- "$work" "$work/Portable"
```

`portable.py` schreibt neue Dateien, öffnet sie erneut, prüft die eingebetteten Bilddaten per SHA-256 und kontrolliert die Objekttransformationen. Übernimm nach dem Prüfen die GLBs in `quellcode/assets/` und die portablen BLEND-Dateien in `blender-modelle/`. Starte anschließend die Tests und den [Offline-Build](../quellcode/README.md).
