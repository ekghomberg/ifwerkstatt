# Abnahmecheckliste V2.0
- [ ] Bestehende Level-1-Datensätze, Punkte, Revisionen, praktische Bewertungen vor/nach Migration identisch.
- [ ] Bestehendes Schülergerät öffnet Hub ohne neuen Join, gleiche Auth-ID, gleiche Level-1-Punkte.
- [ ] Neuer Testschüler meldet sich einmal an, Levelwechsel erzeugt keine neue Schüler-ID.
- [ ] Level 2 bei neuem/bestehendem Kurs standardmäßig gesperrt; Direktlink und RPC blockiert.
- [ ] Lehrer A kann Level des eigenen Kurses freigeben und schließen, Lehrer B nicht.
- [ ] Level 1 bleibt unabhängig von Level 2 offen; gesperrtes Level 1 kann serverseitig keine Punkte speichern.
- [ ] 24 Aufgaben in allen acht Missionen, Summe 100; korrekte Morse-Zuordnung A–Z/0–9.
- [ ] Fehler zählen, Erstversuchspunkte unveränderbar; doppelte / verspätete Übermittlung kann keine doppelten Punkte erzeugen.
- [ ] Hinweis senkt Spiel-XP; nach zwei Fehlern unterstützter Weiterweg.
- [ ] Audio und visuelles Ersatzsignal funktionieren auf iPad/Safari und Chrome; keine schnellen Lichtblitze.
- [ ] Reload und Levelwechsel setzen bei derselben Aufgabe fort; bei Netzfehler kein lokales Erfinden einer Bewertung.
- [ ] Tresor nach 24 Aufgaben, Elite-Training ohne Fachpunkte und ohne Ranking-Farming.
- [ ] Keine Note bei unvollständiger Bearbeitung; Grenzwerte 90/80/65/50/25 korrekt.
- [ ] Notenfreigabe nur durch Kurslehrkraft; Schüler sehen ausschließlich eigene freigegebene Note.
- [ ] Rangliste nur kursintern und ohne Namen, Noten, Schüler-IDs.
- [ ] Live-Auswertung nach maximal einem Poll-Intervall im Normalbetrieb; CSV prüft Sonderzeichen/Formel-Injektion.
- [ ] Gerätewechsel/Abmeldung löscht keine Cloud-Daten; keine automatische Übernahme nach gleichem Vornamen.
- [ ] Beamer-Dateiauswahl ausschließlich für Lehrkraft.
- [ ] Bestehende TechnikWerkstatt-Module unverändert.

## Prüfergebnisse – Datenbank

- PASS: Migration im bestehenden Projekt; 18 Schülerdatensätze und 1 Kurs; Prüfsumme über alle Bestandszeilen vor/nach Migration identisch.
- PASS: Keine produktiven Morse-Ergebnisse oder Level-Freigaben angelegt. Standard Level 1 offen, Level 2 zu.
- PASS: Punktegewichte ergeben genau 100, Morsecode SOS 7 korrekt, Grenzwerte aller Noten korrekt.
- PASS: SQL-Integration mit ausschließlich temporären Testidentitäten und Rollback: gemeinsamer Join, Sperre des Direkt-RPC, Lehrkraftfreigabe, 24 Aufgaben inkl. 2 Fehlern/Überspringen/Hilfe, 97 Fachpunkte/225 XP, Doppelabgabe blockiert, Notenprivatsphäre/Freigabe, Sperre des Level-1-Speicherns, kursfremde Lehrkraft und Bestenliste blockiert.
- PASS: anonyme Rolle ohne RPC-Ausführungsrecht, authentifizierte Rolle ohne direkten Lesezugriff auf neue Ergebnistabelle, alter privater Schema-Zugriff unverändert.
- PASS: JS-Syntax und Referenzen der neuen statischen DOM-IDs geprüft.
- OFFEN: Browser-/Gerätetests mit realen Supabase-Auth-Sitzungen und GitHub Pages Veröffentlichung. Das Video ist nicht enthalten; lokale Dateiauswahl vorhanden.
