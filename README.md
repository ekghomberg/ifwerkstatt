# InformatikWerkstatt 3.1 · Mein Lerndashboard

## Veröffentlichung und Bestand
Live-Adresse: https://ekghomberg.github.io/ifwerkstatt/
Eigenständiges Repository ekghomberg/ifwerkstatt. Weiterverwendung der vorhandenen Supabase-Identitäten, Kurscodes und Ergebnisse. Migrationen 004 und 005 sind für das vorhandene Projekt angewendet; nicht erneut ausführen. Kein neuer Kurs, keine Neuanmeldung auf demselben Browserprofil und keine Änderungen an TechnikWerkstatt-Tabellen.

## Neuerungen
- Direkte Schüleranmeldung, kleine Lehrkräfte-Schaltfläche im Kopf, eigenständige SVG-Illustrationen, responsive Missionskarten.
- Angemeldete Schüler sehen ein persönliches Dashboard ohne erneute Anmeldung. Fortschritt, grüner Abschluss, Sperre und freigegebene Noten. Fortsetzen zuletzt geöffnetes verfügbares, unvollständiges Level (lokal je Schüler-ID), ansonsten nächstes begonnenes Level.
- Abzeichen aus tatsächlichen Abschlüssen (Signalmeister, Geheimagent, Weltraum-Profi, Code-Champion), keine Schulnotenwirkung.
- Separate serverseitige Trainingsarena: Winkersignale erkennen, Morsewörter entschlüsseln, Binärzahlen lesen/schreiben. Pro Level persönliche richtige Antworten und Serienrekord; kein neues Ranking. Abgeschlossene Karten führen in Training, bewertete Ergebnisse werden nicht verändert. Alte Level-1-Abschlüsse werden auch beim Zugriff über ältere Clients geschützt.
- Hilferuf im Dashboard und innerhalb der Level, nur eine offene Anfrage pro Schüler; Schüler kann zurückziehen, berechtigte Kurslehrkraft kann erledigen. Live-Abfrage alle 5 Sekunden (in Modulen Hilfestatus alle 7 Sekunden).
- Individuelle Freigabe offen/gesperrt/Kursstandard überschreibt Kursfreigabe. Bestehende Kursfreigaben bleiben unverändert. Serverseitige Prüfung auch in alten Modul-RPCs.
- Level-1-Noten können nach Abschluss manuell freigegeben werden. Keine automatische Ableitung aus alten Lernpunkten. Level 2/3 behalten bestehende Freigabelogik.
- CSV enthält jetzt auch die freigegebene Level-1-Note.

## Abnahme
- SQL-Integration mit ausschließlich temporären Testidentitäten und Rollback erfolgreich: bestehende Abschlüsse unveränderbar; Training in allen drei Leveln; keine Änderung der Bewertungsdaten; Doppelsendungen blockiert; persönliche Rekorde; Hilferuf/Erledigung; kursfremde Lehrkraft blockiert; individuelle Sperren/Freigaben inkl. Direktaufrufe und Rückkehr zum Kursstandard; private Notenfreigabe.
- 18 Winkeralphabet-Datensätze (12 abgeschlossen), 1 Kurs, 54 Auth-Nutzer; keine vorhandenen Level-2/3-Ergebniszeilen. Prüfsummen von Schülerdaten, Kurs und Level-2/3-Bestand vor/nach unverändert. Keine produktiven Testdaten.
- JavaScript-Syntax aller geänderten Module, statische DOM-IDs, simulierte DOM-Tests mit RPC-Mocks für Gast, Schüler und Lehrkraft erfolgreich.
- Supabase-Warnungen: keine neuen Warnungen zu iw_dashboard; vorhandene Warnungen zu Alt-Funktionen und Passwortschutz bleiben bestehen.
- Offen: tatsächlicher iPad-/Safari-Test und Login-End-to-End mit realer Browser-Session. Die bestehende anonyme Auth-Identität ist geräte-/browsergebunden; Browserdaten nicht löschen oder abmelden, wenn bisherige Ergebnisse wieder aufgerufen werden sollen. Bei abgebrochener Sitzung keine automatische Zuordnung nach Namen.

## Rückfall
Vorherigen GitHub-Commit 37b0cf04d00b7dc13dbc536fcb6a30bb1c87cc5a als Code-Referenz behalten. Nicht die Datenbank löschen oder zurücksetzen. Individuelle Freigaben können im Lehrkräftebereich auf Kursstandard gestellt werden. Neue Tabellen sind getrennt und enthalten keine Änderung der bisherigen Bewertungen.
