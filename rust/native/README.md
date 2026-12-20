# Alm Hazer · Rust und wgpu · Phase 1

[Prüfstand für Windows x64 herunterladen](https://github.com/Adrian-Egger/Alm-Hazer/raw/refs/heads/main/windows/Alm-Hazer-Phase-1-Windows.zip) · [Steuerung](SPIELEN.txt) · [Spielbare Ausgabe mit 3D-Welt](../../README.md)

![Laufender Prüfstand mit der Beta RR 125 2T](../../docs/phase-1.png)

Entpacke das ZIP und starte `AlmHazer-Phase1.exe`. Die Anwendung enthält die Simulation, Vorschaubilder und Schrift. Sie benötigt lediglich Windows und einen passenden Grafiktreiber. WebView2, JavaScript, WebAssembly und ein Server entfallen zur Laufzeit. Der Prüfstand liest und schreibt keine Spielerprofile.

**W** startet die Messung. **Bild auf/ab** wechselt durch alle 16 Bikes und Varianten. **E** wechselt die Auspuffanlage an der KTM und Yamaha. **P** pausiert, **R** setzt die Messung zurück. Zum Wheelie hältst du **W** und die **linke Umschalttaste**. Nach einem Fensterwechsel bleibt die Simulation bis zum Fortsetzen pausiert. Das Bike links ist eine feste Vorschau aus dem jeweiligen GLB. Drehzahl, Geschwindigkeit, Gang, Wheelie und Schräglage entstehen während der Fahrt.

## Aufbau

- `window.rs` betreibt das Tao-Fenster. **F11** und **Alt + Enter** schalten Vollbild um. **Alt + F4** beendet. **L** schaltet die Mauserfassung um. **Esc**, Pause, Minimieren und Fokusverlust geben den Mauszeiger frei. Nach dem Wechsel in ein anderes Fenster fallen gehaltene Tasten ab.
- `graphics.rs`, `draw.rs`, `flat.wgsl` und `panel.rs` zeichnen mit wgpu 31 über Vulkan oder DirectX 12. Bild, Schrift und Messkurven teilen sich die Zeichenausgabe. Im Stand wartet die App auf Fensterereignisse.
- `controls.rs` und `run.rs` rufen die bestehende [Rust-Simulation](../sim/) mit 120 Schritten pro Sekunde direkt auf. Das native Ziel bindet die WebAssembly-Schnittstelle nicht ein. Im interaktiven Prüfstand ist die Straße eben.
- `catalog.rs` liest aus den eingebetteten Motorkurven und Geometriedaten in `assets/catalog.json`. Die sieben früheren Modellkennungen unter `tests/` sind nur beim Testen verfügbar.
- 3D-Welt, Fahrer und Kameras sind für Phase 2 geplant. Controller und Ton, dann die vollständige Oberfläche und zuletzt die Übernahme des Spielstands folgen in eigenen Phasen. Bisher bleiben diese Funktionen in der spielbaren Ausgabe verfügbar.

## Build und Tests

Die [Windows-Werkzeuge](../README.md) werden auch für diesen Build verwendet. Node.js prüft dabei den Katalog und erzeugt die Lizenzhinweise. Ein WebAssembly-Ziel ist für diese EXE nicht erforderlich. Starte im Stammverzeichnis des Repositorys mit PowerShell.

```powershell
.\rust\build-native.ps1
```

Der Build erzeugt `rust/dist/Alm-Hazer-Phase-1-Windows.zip`. Er verwirft WebView- und Browserabhängigkeiten im Laufzeitbaum des Windows-Ziels und prüft die fertige EXE. Zum erneuten Testen aus `rust/` ausführen

```powershell
cargo test --release -p alm-hazer-native --locked -- --nocapture
.\native\tools\test-window.ps1 -Backend vulkan
.\native\tools\test-window.ps1 -Backend dx12
```

Die Fenstertests benötigen eine aktive grafische Sitzung und den jeweiligen Grafiktreiber. Das Testfenster bis zum automatischen Schließen im Vordergrund lassen. Die Tests prüfen unter anderem Fenstergröße, Mausfreigabe, Minimieren, stehende Simulationszeit, Gas nach dem Zurückkehren und das Schließen.

Für einen Test ohne sichtbares Fenster akzeptiert die EXE `--verify <Ausgabeordner>`. Dort entstehen `report.json`, Ansichten aller 18 Motor-Setups sowie die Messung in Full HD und 4K. Mit der Umgebungsvariable `ALM_GPU` lässt sich `vulkan` oder `dx12` erzwingen. Ohne Vorgabe wählt wgpu den Adapter. `--trace-window <Ausgabeordner>` protokolliert Fenster- und Fahrzustände im interaktiven Betrieb.

## Physikvergleich

`tests/reference.json` enthält feste Messpunkte des Windows-Simulationskerns 0.2.0 aus Commit `58657d5`. Der Rust-Test erzeugt diese Referenz nicht selbst. Er fährt jede Eingabe bei 120 Hz nach und vergleicht unter anderem Position, Geschwindigkeit, Winkel der Front, Schräglage, Drehzahl, Gang, Radwinkel und Stürze. Die neun Fahrten decken Gerade, Kurven, Wheelie, Schalten, Schotter, Hang, Wiese, Kontakt und Schleifen ab.

Die 20 alten Setups plus die fünf neuen Konfigurationen von Beta, KTM und Yamaha ergeben **225 Fahrten, 167.525 Schritte und 6.300 Messpunkte**. Für die neu modellierten Bikes wurde im alten Kern die passende frühere Motorabstimmung mit dem aktuellen Radstand und den neuen Heckkontakten kombiniert. Die Standardeinstellungen der KTM verwenden die frühere Föhn-Abstimmung. Das ist ein Vergleich der Simulation bei identischen Daten. Er belegt keine Leistungsmessung an echten Motorrädern.

Die Referenz nur bewusst aktualisieren. Dafür benötigt `node native/tools/reference.mjs <Originaldatei.wasm>` das unveränderte 0.2.0-Modul und die Git-Historie. Das Werkzeug prüft dessen SHA-256 vor der Ausführung.

## Daten aktualisieren

Nach Änderungen im Fuhrpark zuerst den [Offline-Build](../../quellcode/README.md) aktualisieren. Dann in `rust/` mit `node native/tools/catalog.mjs` den Katalog exportieren. Der reguläre Build vergleicht ihn mit `--check`. `node native/tools/covers.mjs` erstellt `build/covers.html`. Öffne die Datei in Chromium und speichere die drei dort erzeugten Dateien `bikes.png`, `type.png` und `layout.json` im Ordner `native/assets/`.
