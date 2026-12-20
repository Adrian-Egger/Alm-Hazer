# Fahrwerte und Teststrecke

Die Garage zeigt die Spitzenwerte der im Spiel hinterlegten Kurven. Die Drehmomentkurve, die Gangübersetzung und die Masse bestimmen die Antriebskraft. Die Fahrphysik begrenzt sie zusätzlich durch die verfügbare Haftung. Die angezeigte Vmax gilt für die Ebene mit 80 kg Fahrer, ohne Wind und ohne zusätzliche Werkstattteile. Gefälle, Schaltung und Tuning verändern die erreichte Geschwindigkeit.

## Abstimmung der Nachbauten

| Modell und Ausführung | PS | Nm | km/h im Spiel |
| --- | ---: | ---: | ---: |
| Puch Turbo Serie | 2,1 | 3,5 | 45 |
| Puch Turbo Titan Sport | 3,0 | 3,9 | 56 |
| Beta RR 50 Track | 1,5 | 2,0 | 45 |
| Beta RR 50 Radical | 6,8 | 5,3 | 78 |
| Beta RR 50 VOCA | 7,7 | 5,5 | 82 |
| Beta RR 125 4T | 15,0 | 12,0 | 107 |
| Beta RR 125 4T Titan und FMF | 15,6 | 12,4 | 108 |
| Beta RR 125 2T 555 Works | 31,8 | 20,6 | 139 |
| Yamaha YZ450F 429 Works | 56,1 | 45,8 | 162 |
| Yamaha YZ450F 429 Works Titan und FMF | 58,0 | 47,4 | 162 |
| KTM 500 EXC Violet Serie | 57,4 | 54,3 | 171 |
| KTM 500 EXC Violet DBR Titan und FMF | 60,6 | 57,3 | 173 |

Bei der KTM und der Yamaha bestimmt die montierte Anlage die Motorabstimmung. Die Yamaha erreicht mit beiden Anlagen das gleiche Übersetzungslimit, mit der Sportanlage beschleunigt sie im oberen Drehzahlbereich stärker.

## Datenbasis

- [Dirt Rider, Beta 125 RR X-Pro 2025](https://www.dirtrider.com/tests/beta-125-rr-x-pro-dyno-test-2025/), [Yamaha YZ450F 2024](https://www.dirtrider.com/tests/yamaha-yz450f-dyno-test-2024/) und [KTM 500 EXC-F 2023](https://www.dirtrider.com/tests/ktm-500-exc-f-dyno-test-2023/) liefern Hinterradmessungen als Basis. Für diese Kurven wird kein zweiter Antriebsverlust angesetzt. Die KTM im Spiel hat eine geschätzte Leistungssteigerung. Grundlage ist die US-Testversion.
- [Motorrad & Reisen zur Beta RR 125 4T](https://www.motorradundreisen.de/motorraddatenbank/beta/rr-motard-4t-125-lc-11937.html) und [zur Beta RR 50](https://www.motorradundreisen.de/motorraddatenbank/beta/rr-50-motard-14178.html) liefern Vergleichswerte für die Serienmodelle. Bei der 50er ist der gedrosselte Zustand der Ausgangspunkt.
- Für die Puch dient die [Maxi 2 mit zwei Gängen](https://motorbooks.at/moped-und-mofa/puch/maxi) als Näherung. Die sechs ursprünglichen Spielmodelle bleiben fiktiv.

Bei den kleinen Serienmotoren fließt ein geschätzter Antriebsverlust ein. Deshalb sind die PS- und Nm-Angaben verschiedener Quellen nur eingeschränkt direkt vergleichbar. Die Kurven zwischen den Messpunkten, Fahrzeugmassen, Gangenden, Luftwiderstände und alle Tuningeffekte sind Spielannahmen. Radical und VOCA stehen für komplette offene Setups. Die Unterschiede zur gedrosselten 50er lassen sich nicht allein dem Endtopf zuschreiben.

## Nachmessen

Nach `npm ci` im Ordner `quellcode` startet `node speed-test.mjs` die Tests. Die Simulation fährt alle 16 Einträge und die beiden Wechselanlagen an KTM und Yamaha mit Vollgas auf einer ebenen, endlosen Asphaltstrecke. Der Test überprüft außerdem die Abbuchung von Credits, die Wechselanlagen, die Knallfolgen und den Zündaussetzer.
