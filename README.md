# Weniger. — Dieter Rams Collection

Eine unabhängige Interpretation von István Pálfy. Keine offizielle Zusammenarbeit mit Dieter Rams oder Braun. Die Uhr entwickelt die Zeit- und Chronographenlogik aus ipalfy/watch weiter. Die übrigen elf Instrumente sind eigenständige Entwürfe.

## Start

Das Verzeichnis dist enthält die vollständige statische App. Für lokale Entwicklung mit Python 3 im Projektordner `python3 -m http.server 8080 --directory dist` starten. Danach http://localhost:8080 öffnen. Mit Node 24 übersetzt `node build.mjs` den TypeScript-Kern. `node test.mjs` prüft Zeitrechnung und JavaScript-Syntax. Bei Änderungen die Cache-Version in dist/sw.js erhöhen. Für eine Veröffentlichung den Inhalt von dist über HTTPS ausliefern.

## Bedienung

Über die Übersicht ein Instrument öffnen. Das i oben rechts erklärt die jeweiligen Bedienelemente. Unten stehen die wichtigsten Funktionen auch für Touch bereit.

1. Armbanduhr — Seitendrücker für Farbwechsel, Skala und Chronograph. Krone antippen für Sonnenring, vertikal ziehen für Minuten, dabei nach rechts ziehen für ganze Tage. Lange drücken für Einstellungen. Ohne Ortswahl zeigt die Uhr Gerätezeit und berechnet die Sonne für München. Für konsistente Ortszeiten einen Ort wählen. Astronomie ist eine Näherung. Bei Zeitumstellungen kann eine nicht existierende lokale Stunde verschoben werden.
2. Rechner — vier Grundrechenarten, Prozent, Vorzeichen und Tastatur. Fließkommarechnung mit begrenzter Stellenzahl.
3. Transistorradio — BR-Streams. Auf iOS bei Bedarf die Hardwarelautstärke verwenden.
4. Plattenspieler — eigene Audiodatei oder mitgelieferte Klangstudie. Tonarm ziehen zum Suchen.
5. Weltempfänger — internationale Streams mit symbolischer Frequenzskala. Erreichbarkeit je nach Region.
6. Küchenwecker — Drehknopf oder Schieber. Der Countdown ist mit der Armbanduhr verbunden. Bei gesperrtem Bildschirm oder geschlossener App ist kein pünktlicher Alarm garantiert.
7. Wetterstation — aktuelle Modellwerte für Temperatur, Luftfeuchte und auf Meereshöhe reduzierten Luftdruck. Quelle [Open-Meteo](https://open-meteo.com/), CC BY 4.0. Vor kommerzieller Verwendung Nutzungsbedingungen prüfen.
8. Kalender — über das Blatt wischen oder Datum wählen.
9. Verstärker — Regler vertikal bewegen. Bass, Mitten, Höhen, Balance und Pegel wirken auf den internen Audioplayer.
10. Tonbandgerät — Mikrofonaufnahme lokal im Arbeitsspeicher. Vor Navigation oder Neuladen stoppen und herunterladen.
11. Belichtungsmesser — EV manuell wählen. Der Kameramodus schätzt relative Helligkeit aus Videobildern mit unbekannter automatischer Belichtung. Keine kalibrierte Lichtmessung.
12. Metronom — Tempo und Taktart wählen oder Tempo eintippen.

## Daten und Betrieb

Installation auf dem iPad in Safari über Teilen und Zum Home-Bildschirm. Caching hängt vom Host, Browser und der Anmeldung ab. Standort, zuletzt ausgewählte Städte, Messwerte, Zeiten und Einstellungen werden lokal gespeichert. Zum Entfernen Website-Daten löschen. Online-Suche und Wetter nutzen Open-Meteo. Live-Audio verbindet zum jeweiligen Anbieter. Gerätedaten aus Mikrofon und Kamera verarbeitet die App lokal.

Lokale Bibliotheken: SunCalc 1.9.0 (dist/LICENSE), photostructure/tz-lookup (dist/TZ-LICENSE). Die Zeitzonenauswahl ist besonders an Grenzen ungefähr. Weltkarte vereinfacht aus Natural Earth 1:110m Land, Public Domain. Klangstudie eigens synthetisiert.
