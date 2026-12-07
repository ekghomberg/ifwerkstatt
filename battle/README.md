# Battle Arena 7.0 – Lehrkräfte-Vorschau
Stand: erster integrierter Prototyp, ausdrücklich kein freigegebener Live-Schülerbetrieb.

## Testen
Im vorhandenen Lehrkräftebereich den Reiter **Battle Arena** öffnen. Testfigur auswählen, Spiel oder Boss starten. Der COM ist nur in diesem Reiter verfügbar. Keine Noten, Schülerdaten, Kurscodes oder Ergebnisse werden geändert. Es wird nur der lokale COM-Schwierigkeitsgrad im Browser gespeichert.

## Implementiert
- Gemeinsamer Spielrahmen mit Intro, 3-2-1, Restzeit, Porträts, Ergebnis, Abbruch und reduziertem Bewegungsmodus.
- 40 benannte Testfiguren mit eigenständig generierten SVG-Porträts (noch keine 40 individuell illustrierten Figuren).
- Sieben spielbare lokale Duell-Prototypen und Boss-Prototyp mit vier Varianten. Die Mechaniken sind vereinfacht; die Vorlage ist die Abnahmegrundlage.
- Additiver SQL-Entwurf `sql-foundation.sql` ohne öffentliche RPCs oder Freigaben, standardmäßig aus. Nicht in Produktion installiert.
- Morse-Erfolgsmeldung läuft nach 2 Sekunden automatisch weiter; manuelles Weiter möglich.

## Noch offen vor Live-Freigabe
- Serverautoritative Paarung, Unterrichtssitzungen, Fortschritts-/Anwesenheits-Puls, Tageslimits, Rückstandsbonus, Fairness, Nicht jetzt, Spielplatz, Kurs-Stopp, Boss für alle.
- Gemeinsamer Seed und Uhr, validierte Spielaktionen, Realtime-Synchronisierung und Ergebnisabschluss, persistierte Figuren/Siege/Abzeichen/Kosmetik, anonyme Bestenliste.
- Schüler-Overlay in Level 1–4 und Startseite, sichere Wiederaufnahme, pausierte Lernzeit, keine Unterbrechung der Prüfung.
- Vollständige Spielmechaniken/Animationen gemäß Vorlage (u. a. individuelle Bossangriffe, 40 Quizfragen, Touch-/Tastatur-Abnahme). Keine Stufe 2/3.
- Grüne 2-Sekunden-Rückmeldungen Level 1, 3, 4.
- SQL/RLS/Rollen-, echte Zwei-Geräte- und Browser-Layouttests. Erst nach bestandener Abnahme aktivieren.

Der SQL-Entwurf dient als Ausgangspunkt und ist nicht die vollständige geforderte Migration. Vor dem Ausführen prüfen.
