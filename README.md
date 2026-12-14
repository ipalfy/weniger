# Weniger. — Dieter Rams Collection

**[Sammlung öffnen](https://ipalfy.github.io/weniger/)** · [Direkt zur Armbanduhr](https://ipalfy.github.io/weniger/#1)

Zwölf digitale Instrumente, inspiriert von den Gestaltungsideen von Dieter Rams. Die Sammlung ist auf GitHub Pages ohne Anmeldung zugänglich.

Eine unabhängige Interpretation von István Pálfy. Keine offizielle Zusammenarbeit mit Dieter Rams oder Braun. Die Uhr entwickelt die Zeit- und Chronographenlogik aus [ipalfy/watch](https://github.com/ipalfy/watch) weiter. Die übrigen elf Instrumente sind eigenständige Entwürfe.

## Instrumente direkt öffnen

Ein Klick auf den Namen öffnet das Instrument. Das **i** oben rechts erklärt die Bedienung. Das Raster oben links führt zurück zur [Übersicht](https://ipalfy.github.io/weniger/). Unten stehen die wichtigsten Funktionen auch für Touch bereit.

1. [Armbanduhr](https://ipalfy.github.io/weniger/#1) — Seitendrücker für Farbwechsel, Skala und Chronograph. Krone antippen für Sonnenring, vertikal ziehen für Minuten, dabei nach rechts ziehen für ganze Tage. Lange drücken für Einstellungen. Ohne Ortswahl zeigt die Uhr Gerätezeit und berechnet die Sonne für München. Für konsistente Ortszeiten einen Ort wählen. Astronomie ist eine Näherung. Bei Zeitumstellungen kann eine nicht existierende lokale Stunde verschoben werden.
2. [Taschenrechner](https://ipalfy.github.io/weniger/#2) — vier Grundrechenarten, Prozent, Vorzeichen und Tastatur. Fließkommarechnung mit begrenzter Stellenzahl.
3. [Transistorradio](https://ipalfy.github.io/weniger/#3) — BR-Streams. Auf iOS bei Bedarf die Hardwarelautstärke verwenden.
4. [Plattenspieler](https://ipalfy.github.io/weniger/#4) — eigene Audiodatei oder mitgelieferte Klangstudie. Tonarm ziehen zum Suchen.
5. [Weltempfänger](https://ipalfy.github.io/weniger/#5) — internationale Streams mit symbolischer Frequenzskala. Erreichbarkeit je nach Region.
6. [Küchenwecker](https://ipalfy.github.io/weniger/#6) — Drehknopf oder Schieber. Der Countdown ist mit der Armbanduhr verbunden. Bei gesperrtem Bildschirm oder geschlossener App ist kein pünktlicher Alarm garantiert.
7. [Wetterstation](https://ipalfy.github.io/weniger/#7) — aktuelle Modellwerte für Temperatur, Luftfeuchte und auf Meereshöhe reduzierten Luftdruck. Quelle [Open-Meteo](https://open-meteo.com/), CC BY 4.0. Vor kommerzieller Verwendung Nutzungsbedingungen prüfen.
8. [Tischkalender](https://ipalfy.github.io/weniger/#8) — über das Blatt wischen oder Datum wählen.
9. [Verstärker](https://ipalfy.github.io/weniger/#9) — Regler vertikal bewegen. Bass, Mitten, Höhen, Balance und Pegel wirken auf den internen Audioplayer.
10. [Tonbandgerät](https://ipalfy.github.io/weniger/#10) — Mikrofonaufnahme lokal im Arbeitsspeicher. Vor Navigation oder Neuladen stoppen und herunterladen.
11. [Belichtungsmesser](https://ipalfy.github.io/weniger/#11) — EV manuell wählen. Der Kameramodus schätzt relative Helligkeit aus Videobildern mit unbekannter automatischer Belichtung. Keine kalibrierte Lichtmessung.
12. [Metronom](https://ipalfy.github.io/weniger/#12) — Tempo und Taktart wählen oder Tempo eintippen.

## Daten und Betrieb

Installation auf dem iPad in Safari über Teilen und Zum Home-Bildschirm. Caching hängt vom Host, Browser und der Anmeldung ab. Standort, zuletzt ausgewählte Städte, Messwerte, Zeiten und Einstellungen werden lokal gespeichert. Zum Entfernen Website-Daten löschen. Online-Suche und Wetter nutzen Open-Meteo. Live-Audio verbindet zum jeweiligen Anbieter. Gerätedaten aus Mikrofon und Kamera verarbeitet die App lokal.

Lokale Bibliotheken: SunCalc 1.9.0 (dist/LICENSE), photostructure/tz-lookup (dist/TZ-LICENSE). Die Zeitzonenauswahl ist besonders an Grenzen ungefähr. Weltkarte vereinfacht aus Natural Earth 1:110m Land, Public Domain. Klangstudie eigens synthetisiert.

## Lokal starten und testen

Die vollständige Web-App liegt auf `main` im Ordner [dist](./dist). Starte im Projektordner mit Python 3 einen lokalen Webserver.

```sh
python3 -m http.server 8080 --directory dist
```

Öffne anschließend [localhost:8080](http://localhost:8080/). Mit Node.js 24 übersetzt `node build.mjs` den TypeScript-Kern. `node test.mjs` prüft die Zeitrechnung und die JavaScript-Syntax.

## Veröffentlichung auf GitHub Pages

GitHub Pages veröffentlicht das Stammverzeichnis des Branches [`gh-pages`](https://github.com/ipalfy/weniger/tree/gh-pages). Für eine neue Version die Cache-Version in [dist/sw.js](./dist/sw.js) erhöhen, die App testen und den Inhalt von `dist/` in das Stammverzeichnis von `gh-pages` übernehmen. Änderungen auf `main` allein aktualisieren die [öffentliche App](https://ipalfy.github.io/weniger/) nicht.
