# Alm Hazer für Windows

Die Windows-Ausgabe 0.3.2 ist ein spielbarer Zwischenstand der Rust-Portierung. Das fertige Paket enthält `AlmHazer.exe`, `WebView2Loader.dll`, `SPIELEN.txt` und `NOTICES.txt`. Die EXE enthält die Strecke, 16 Bikes und Varianten, den Fahrer, die Schriften und den Simulationscode. Zum Spielen den gesamten Ordner entpacken. Er benötigt eine installierte WebView2 Runtime und eine Grafikkarte mit WebGL 2. Die Eingaben stehen in [SPIELEN.txt](SPIELEN.txt). Die HTML-Version im Hauptverzeichnis funktioniert unabhängig davon.

## Nativer Prüfstand · Phase 1

Die separate [wgpu-Ausgabe](native/README.md) bindet dieselbe Simulation direkt als Rust-Bibliothek ein. Sie hat ein eigenes Fenster mit Vollbild, Mauserfassung, Pause bei Fokusverlust und einem Fahrprüfstand für alle 16 Einträge sowie zwei Auspuff-Setups. Sie läuft ohne WebView2, JavaScript und WebAssembly. Für diese Ausgabe aus dem Stammverzeichnis `./rust/build-native.ps1` ausführen. Die folgenden Abschnitte beziehen sich auf das spielbare `AlmHazer.exe`.

## Was im Spiel bereits in Rust läuft

- `desktop` öffnet mit Tao und Wry das Windows-Fenster, verwaltet Vollbild und liefert die eingebetteten Dateien über ein internes Protokoll aus. Das Spiel braucht keinen lokalen Server. Das Windows-Symbol und die Versionsdaten erzeugt `build.rs`.
- `desktop/src/save.rs` prüft das Profil, schreibt eine temporäre Datei und ersetzt danach den Spielstand unter `%LOCALAPPDATA%\AlmHazer\profile.json`. Bei einem beschädigten Profil wird die letzte gültige Sicherung aus `profile.bak` gelesen. Die Browserfassung hat ihren eigenen Speicher. Es gibt keinen automatischen Import.
- `sim` ist eine separat testbare Rust-Bibliothek. Sie berechnet Drehmomentkurven, Übersetzungen, Traktion, Federung, Wheelies, Sprünge, die sechs Catwalk-Federn, Kollisionen und die Bewegung nach einem Sturz. Sie steuert außerdem den Autoverkehr, die Wertung der Tricks und Combos, Runden- und Sprintzeiten sowie die Ereignisse der 93 zusätzlichen Quests. Für die spielbare Ausgabe wird dieselbe Bibliothek in WebAssembly kompiliert.
- `bridge.js` tauscht den Zustand von Fahrzeugen und Fahrer über typisierte Speicherbereiche mit dem Rust-Modul aus. Die Szene stellt Geländehöhen und nahe Hindernisse bereit. Komplexere Ereignisse nutzen JSON. `bundle.mjs` bindet die Windows-Implementierungen beim Kompilieren über esbuild ein. Die Quelldateien der Webfassung bleiben unverändert.

## Was noch offen ist

Die Ausgabe ist ein Hybrid. Three.js rendert die Welt in WebView2. Der prozedurale Kartenaufbau, die Eingabe, Kamera, Figurenanimation, Fußgänger, Audio, Menüs und weitere Spielregeln wie Teile der Werkstatt, Sammelziele und das Verteilen von Belohnungen nutzen weiterhin JavaScript. Änderungen an den Schnittstellen in `quellcode/src` erfordern auch einen Test der Windows-Adapter. Für eine vollständig native Ausgabe stehen insbesondere ein Rust-Renderer und der Austausch dieser Komponenten aus.

Das Paket ist ein lokaler, unsignierter Testbuild. Es enthält keine Steamworks-Anbindung, keine Cloud-Synchronisierung und keine Veröffentlichung. Vor einem öffentlichen Release stehen unter anderem unabhängige Tests auf weiteren PCs und die Klärung der verwendeten Marken, Modelle und Sounds aus.

## Spielbare Ausgabe bauen

Getestet unter Windows x64 mit Rust 1.100.1 für `x86_64-pc-windows-gnu`, MinGW-w64 GCC 16.2, LLVM-MinGW LLD 23, Node.js und PowerShell. Auf dem PATH werden `rustup`, `cargo`, `gcc`, `ar`, `windres`, `ld.lld.exe`, `node` und `npm.cmd` benötigt. Die Projektdateien befinden sich im gemeinsamen Repository. Aus dem Hauptverzeichnis in PowerShell ausführen

```powershell
rustup toolchain install stable-x86_64-pc-windows-gnu --profile minimal
$env:RUSTUP_TOOLCHAIN = 'stable-x86_64-pc-windows-gnu'
.\rust\build.ps1
```

Der erste Build benötigt eine Internetverbindung für Cargo, npm und das Rust-Ziel `wasm32-unknown-unknown`. Das Skript testet die Simulation nativ und über WebAssembly, bindet die Grafik ein, kompiliert die Windows-EXE mit LLD und prüft die DLL anhand ihrer SHA-256-Prüfsumme. Der Linker ist relevant für die große eingebettete Datendatei. Ein einfaches `cargo build` deckt diese Schritte nicht ab.

Bei einer isolierten Installation akzeptieren beide Skripte `-ToolsDirectory` für den Werkzeugordner. Der fertige Spielordner und das transportable ZIP liegen danach unter `rust/dist`. Die Dateien unter `rust/build`, `rust/dist` und `rust/target` werden generiert.

## Tests

- `cargo test -p hazer-sim --locked` prüft Motor, Fahrer, Verkehr, Kollisionen, Punkte und Rennzeiten. `cargo test -p alm-hazer --release --locked` prüft die Wiederherstellung aus dem Backup.
- `node bundle.mjs --test` nach dem Wasm-Build testet Wheelies, Catwalks, die 18 Motor-Setups, Achsen und Ketten der GLBs, sieben Kameras, Quests sowie 29 Straßen und 59.880 Bodenproben.
- Der Windows-Build startet die fertige EXE zweimal ohne sichtbares Fenster. `--verify` lädt die Garage, rendert mit WebGL 2, fährt auf dem Flugplatz, prüft den Catwalk, den Sturz und den Wiedereinstieg. `--verify-save` leert den Test-Webspeicher, liest das gespeicherte Profil und lädt alle 16 Bike-Modelle. Die dort eingebundene Prüfung in `check-garage.js` sendet Tastatur- und simulierte Controller-Eingaben an die Garage. Sie prüft u. a. Navigation, Kaufabbruch, Kauf, Farben, Anpinnen, alle vier Posen und den Wechsel in die Fahrt. Die Testläufe nutzen ausschließlich den Unterordner `Diagnostics`. Das letzte Ergebnis steht in `%LOCALAPPDATA%\AlmHazer\Diagnostics\verify.txt`.
- Die Hinweise in `notices` stammen aus dem Microsoft-WebView2-Paket 1.0.3800.47 und dem Repository webview2-rs (edc2caf). `notices.mjs` ergänzt die Lizenzdateien der installierten Abhängigkeiten, Three.js und Barlow Condensed.
