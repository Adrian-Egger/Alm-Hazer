# Alm Hazer · Vollgas Supermoto

Fahre mit Supermotos und Mopeds durch drei Alpentäler. Version 0.3.2 bietet **16 Bikes und Varianten**, neun Startorte, sieben Kameras, vier Sitzbanktricks und 116 Quests. Das Spiel läuft offline.

## Windows x64

| Download | Inhalt |
| --- | --- |
| [Alm Hazer 0.3.2 · Spiel](https://github.com/Adrian-Egger/Alm-Hazer/raw/refs/heads/main/windows/Alm-Hazer-0.3.2-Windows.zip) | Gesamten Ordner entpacken und `AlmHazer.exe` starten. Für die 3D-Welt brauchst du WebView2, WebGL 2 und die beiliegende `WebView2Loader.dll` neben der EXE. |
| [Rust mit wgpu · Phase 1](https://github.com/Adrian-Egger/Alm-Hazer/raw/refs/heads/main/windows/Alm-Hazer-Phase-1-Windows.zip) | `AlmHazer-Phase1.exe` ist der separate Fahrprüfstand. Die Physik läuft direkt in Rust. Die feste Bike-Vorschau und die Messwerte funktionieren mit Vulkan oder DirectX 12. Der Prüfstand hat noch keine 3D-Welt und greift nicht auf deinen Spielstand zu. |

**F11** oder **Alt + Enter** wechselt ins Vollbild. Zum Schließen drückst du **Alt + F4**. Die Downloads sind unsignierte Testversionen. Hier stehen die [Prüfsummen](windows/SHA256SUMS.txt), die [Steuerung](rust/SPIELEN.txt) und der [Stand der Rust-Portierung](rust/README.md).

![Neue Garage mit der Beta RR 125 2T 555](docs/garage.png)

## Im Browser spielen

Entpacke das Repository und öffne `Spiel starten.html` in Chrome oder Edge. Für den Start reichen die HTML-Datei sowie `game.js` und `daten.js` im selben Ordner. Jeder Browser verwaltet seinen eigenen Fortschritt. Die spielbare Windows-Ausgabe nutzt `%LOCALAPPDATA%\AlmHazer\profile.json` und die Sicherung `profile.bak`.

## Garage und Quests

Über **Bikes** öffnest du den Fuhrpark. **Fahrer** zeigt die Sitzposition. **Catwalk** und die Ziffern **1–4** zeigen alle vier Tricks. Ziehe mit der Maus oder halte **A** oder **D**, um das Bike zu drehen. Vorschauen bringen keine Punkte oder Credits.

Wähle unter **Startort** oder mit **M** eine von neun Positionen und drücke **Losfahren**. Beim nächsten Start ist derselbe Ort ausgewählt. Unter **Einstellungen** findest du Schaltung, Kamera und Grafik. **P** bringt dich zur Garage zurück.

**Q** öffnet 116 Quests in acht Kategorien. Alle zählen beim Fahren automatisch. Wähle eine offene Aufgabe zum Anpinnen. Wähle sie erneut, um die Markierung zu lösen. Für Erkundungsziele zeigt eine grüne Raute auf der Karte die Richtung an. Jede Belohnung erhältst du einmal.

| In der Garage | Tastatur | Xbox-Controller |
| --- | --- | --- |
| Fokus bewegen | Tab, Umschalt + Tab, Pfeiltasten | Steuerkreuz, linker Stick |
| Bestätigen, zurück | Enter, Esc | A, B |
| Quests, Startorte | Q, M | Y, View |
| Bike wechseln | Pfeile in der Vorschau | LB, RB |
| Ansicht drehen | A, D | Rechter Stick |
| Trickvorschau | 1–4 | X |
| Losfahren | „Losfahren“ + Enter | Menütaste |

## Fahrkamera und Weltkarte

Mit **C** oder einem kurzen seitlichen Tipp auf den rechten Stick wechselst du zwischen Verfolger, Weit, Helm, Lenker, Stunt rechts, Stunt links und Rückblick. Die Startkamera wählst du in den Einstellungen.

Drücke **M** oder wähle **Karte**, um das gesamte Spielgebiet zu sehen. Der rote Pfeil zeigt deinen Standort und die Fahrtrichtung. Norden ist oben. Gelbe Punkte markieren die noch offenen Kuhglocken. Solange die Karte offen ist, pausieren Fahrt und Ton. Mit **M** oder **Weiterfahren** geht es an derselben Stelle weiter. **T** schaltet den Ton ein oder aus.

## Maus und Shiftlock

Auf dem PC bindet das Spiel die Maus beim Losfahren an die Spielansicht. Mit **L** schaltest du den Shiftlock aus und wieder ein. Wenn der Browser die Maus beim Start freigibt, kannst du auch auf **Shiftlock (L)** klicken. Mit **P** kommst du direkt zur Garage.

Während der Fahrt öffnet ein Rechtsklick kein Menü. **Tab** und **Shift + Tab** wechseln den Fokus nicht. **Alt + Tab** funktioniert wie gewohnt. Beim Fensterwechsel pausieren Fahrt und Ton. Klicke nach deiner Rückkehr auf **Weiterfahren**.

## Wheelies und Tricks

Zum Üben eignet sich die Startbahn am Flugplatz. Zieh mit **W + linke Umschalttaste** oder **W + Pfeil runter** hoch. Halte Shift oder den Pfeil gedrückt. Das Dreieck über dem Balken markiert den Kipppunkt. Der bewegliche Strich zeigt den Winkel deines Bikes.

Nimm schon kurz vor der Markierung Gas weg, denn das Bike hat noch Schwung. Sinkt die Front, tippe **W** an. Hinter dem Kipppunkt steigt die Front auch ohne Gas weiter. Fange sie mit einem kurzen Tipp auf die **Leertaste** ab. Halte die Hinterbremse länger oder lass Shift los, um das Vorderrad abzusetzen.

Beim normalen Wheelie bleibt der Fahrer sitzen, auch wenn du bis zum Schleifen hochziehst. Für einen Trick drückst du einmal die Ziffer. Dieselbe Taste beendet den Trick. Eine andere Ziffer wechselt direkt die Pose. Auch der Ziffernblock funktioniert.

| Taste | Bewegung |
| --- | --- |
| 1 | Catwalk links. Der rechte Fuß steht hinten auf der Sitzbank, das linke Bein schwingt frei |
| 2 | Catwalk rechts. Der linke Fuß steht hinten auf der Sitzbank, das rechte Bein schwingt frei |
| 3 | Side Kick mit dem linken Fuß auf der Sitzbank und dem rechten Bein seitlich ausgestreckt |
| 4 | Seat Stand mit beiden Füßen versetzt auf der Sitzbank |

Nach dem Absetzen sitzt der Fahrer wieder. Die gewählte Pose kommt beim nächsten Wheelie zurück. Du kannst sie auch auf zwei Rädern mit derselben Taste abwählen. Ein Sturz, ein Neustart oder der Besuch der Garage löscht die Auswahl.

Pro Wheelie über fünf Meter zählt jeder Trick einmal zur Combo, wenn du ihn mindestens 0,35 Sekunden zeigst. Auch im Trick balancierst du selbst. Mit **V** ziehst du zum Schleifen weiter hoch. Lass **V** los und fange das Bike mit der Hinterbremse ab, bevor du nach hinten kippst. Mit **H** siehst du die Steuerung.

Die **Beta RR 125 2T** mit der Startnummer **555** hat ein rot leuchtendes Hexagon Angel Eye. Ziehe in der Garage mit gedrückter Maustaste nach links oder rechts, um das Bike von vorn zu sehen.

## Motorwerkstatt

- **Garage → Motor** oder **E** öffnet einen kostenlosen Trainingsmotor. Wähle einen gesunden Motor, einen Kolben- oder Ventilschaden oder einen zusätzlichen Kurbelwellenschaden. Alle 16 Einträge verwenden passende Zerlegepläne aus sieben Motorfamilien.
- Im gelben Werkstattkreis öffnet **E** oder **Y** die Reparatur deines Bikes. Baue es selbst auseinander oder wähle **Motor auf die Werkbank**. Mit **B** lässt du einen liegengebliebenen Motor für bis zu 150 CR abschleppen.
- Klicke den Ring an oder halte **Leertaste** bzw. **A** für die Schraubenrunde. **U** wechselt zwischen Einbau und Ausbau. Mit **F** zentrierst du das Teil und mit **R** den ganzen Motor. **X** zeigt die Explosionsansicht, **C** den bewegten Schnitt, **I** das Einzelteil und **H** die Steuerung.
- Die Werkstatt rechnet vorgemerkte Ersatzteile erst nach der Montage ab. Ein Abbruch lässt deinen bisherigen Motorschaden und deine Credits unverändert. Die Abmessungen, Befestigungen und Drehmomente sind für das Spiel vereinfacht.

![Beta RR 125 auf der Motorwerkbank](docs/motorwerkbank.png)

## Leichter scrapen

Zieh erst mit **W und linker Umschalttaste** hoch. Halte im Wheelie **V** und lass die Umschalttaste los. Am Controller hältst du das Steuerkreuz nach unten. Beim Aufsetzen zeigt der Balken, wie stark das Heck belastet ist. Nimm Gas weg und fange es mit **Leertaste** oder **A** ab. Ein harter Aufprall oder anhaltender Druck kann das Heck beschädigen.

## Motorräder

| Motorrad | Varianten und Auspuffanlagen |
| --- | --- |
| Beta RR 125 2T 555 Works | Carbonbirne, rot-schwarzes Dekor und rotes Hexagon Angel Eye |
| Beta RR 50 Track | Original, Radical Upper Chrome, VOCA Lower Titan |
| Beta RR 125 4T | Weiß mit Serie oder Titan und FMF |
| Puch Turbo | Serie oder Titan Sport |
| Yamaha YZ450F 429 Works | Serie, in der Werkstatt Titan und FMF für 1.150 CR |
| KTM 500 EXC Violet | Serie, in der Werkstatt DBR Titan und FMF für 1.350 CR |
| Sechs ursprüngliche Bikes | Gelse, Gams, Hornisse, Krampus, Lawine und Föhn |

Die alten 555-, 429- und EXC-Ausführungen sind jetzt in jeweils einem Eintrag zusammengefasst. Deine früheren Käufe werden beim Laden übernommen. Bei der KTM und Yamaha kannst du die Anlage wechseln, ohne das Bike zu wechseln. Die 16 Einträge ergeben mit den beiden Wechselanlagen 18 Motor-Setups.

## Credits und Werkstatt

Ein neuer Spielstand bekommt 500 Credits. Für je 250 gefahrene Meter gibt es 10 Credits. Auch Tricks, Combos und Ziele bringen Credits. In der Garage kannst du eine Sportanlage vor dem Kauf ansehen. Erst nach deiner Bestätigung werden Credits abgezogen. Falls dir Credits fehlen, siehst du den fehlenden Betrag. Bereits gekaufte Anlagen kannst du kostenlos wieder montieren.

Unter **Werkstatt → Teile** kannst du Pops & Bangs und Hardcut einzeln oder zusammen testen und kaufen. Mit „Motor anhören“ lässt sich der Unterschied vorab prüfen. Am Drehzahllimit setzt der Hardcut den Antrieb kurz aus. Pops & Bangs löst beim Gaswegnehmen aus hoher Drehzahl kurze Knallfolgen aus.

Die Garage zeigt Leistung, Drehmoment und errechnete Höchstgeschwindigkeit. [Fahrwerte und Quellen](quellcode/FAHRWERTE.md) erklären, welche Messungen und Schätzungen im Spiel stecken.

## Dateien und Entwicklung

- [Spiel im Browser](quellcode/README.md) mit Quellcode, Offline-Build und Tests
- [Windows-Builds](rust/README.md) mit Spielstand, Rust-Simulation und Tests
- [Fahrprüfstand](rust/native/README.md) mit wgpu, Fenstersteuerung und Vergleichsfahrten
- [3D-Modelle](art/README.md) mit [Blender-Dateien](blender-modelle/) und [GLBs](quellcode/assets/)

![Fahrprüfstand mit laufender Simulation](docs/phase-1.png)

## Hinweis

Die Markennamen (KTM, Yamaha, Beta, Puch, FMF) gehören ihren jeweiligen Eigentümern. Das ist ein privates Hobbyprojekt ohne Verbindung zu diesen Firmen.
