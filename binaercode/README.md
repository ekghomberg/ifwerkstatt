# InformatikWerkstatt 3.0 – Mission Weltraum (Binärcode)

## Unterricht
45–60 Minuten; 4 aufeinanderfolgende Pflichtstationen mit jeweils 3 digitalen Aufgaben; praktische Kontrolle nach Station 2 (Finger) und 4 (Karten/Partnerarbeit). Automatische Rückmeldung mit unbegrenzten Übungsversuchen. Nach Freigabe beider Kontrollpunkte: separater Wissenscheck mit 10 Aufgaben à 2 Punkten im gemeinsamen Bereich 0–31, ohne Hilfen und ohne Korrektur-Rückmeldung. Keine automatische Note bei unvollständiger Abgabe. Lehrkraft kann die vorgeschlagene Note freigeben/anpassen. Freiwillige Profi-Aufgaben nach Abgabe (8 Bit bis 255; 10 Bit bis 1023; Computer-Alphabet A–Z; Pixel-Spiel). Keine Auswirkungen der Profi-Aufgaben auf die Note. Bonusfortschritt wird nicht zentral gespeichert.

## Technische Integration
Gemeinsamer Login und Kursdatenbestand bleiben erhalten. Separate Tabellen in iw_binary_private; keine Änderungen an den Bestandszeilen des Winkeralphabets oder Morsecodes. Level 3 standardmäßig gesperrt; Freigabe je Kurs ausschließlich durch dessen Lehrkraft. Direkte RPC-Aufrufe werden geprüft. Gemeinsame Lehrerübersicht: 4 Stationsstatus, zwei manuelle Kontrollpunkte, Wissenscheck, Notenfreigabe, CSV. Aktualisierung über 5-s-Polling. Einstieg als lokal im Browser animierte, abspielbare Geschichte mit sechs Szenen, Untertiteln, Pause und manuellem Weiter; keine eigenständige Videodatei oder Tonspur.

## Notenschlüssel
20 Punkte: Note 1 ab 18, 2 ab 16, 3 ab 13, 4 ab 10, 5 ab 5, sonst 6. Alle Kinder bearbeiten vergleichbare Aufgaben auf Grundlage des gemeinsamen Pflichtbereichs. Der Wissenscheck ist einmalig; Wiederherstellung durch die Lehrkraft nach technischen Problemen muss vor Produktivfreigabe organisatorisch geklärt werden. Vorname und Kurscode allein sind kein starker Identitätsnachweis für verbindlich benotete Prüfungen.

## Abnahme
- PASS: Migration 003 im bestehenden Supabase-Projekt.
- PASS: vor/nach unveränderte Prüfsummen: 18 Winkeralphabet-Datensätze, 0 Morsecode-Datensätze, 1 Kurs. Keine echten Binärcode-Datensätze angelegt.
- PASS: Transaktionstest mit temporären Identitäten und Rollback: Standardsperre, fremder Kurs, 12 Übungsaufgaben mit Fehlerwiederholung, 2 praktische Sperren und Freigaben, 10 Wissenscheck-Aufgaben mit 18/20 Punkten, keine Korrektheitsrückmeldung, doppelte Abgabe blockiert, Notengrenzen, private Notenfreigabe.
- PASS: anon kann keine Level-3-RPCs ausführen; authentifizierte Rolle hat keinen direkten SELECT auf Ergebnistabelle. Sicherheitsprüfung meldete keine neuen Level-3-Warnungen; vorhandene Warnungen für alte Funktionen und Passwortschutz bleiben bestehen.
- PASS: JS-Syntax und Referenzen statischer DOM-IDs.
- OFFEN: Browser-/iPad-Abnahme, tatsächliche Auth-Sitzung, GitHub Pages Veröffentlichung, reale Unterrichtszeit inklusive Wartezeit an Kontrollpunkten.
- OFFEN: eigenständiges animiertes Einstiegsvideo (Browseranimation als vorhandener Ersatz).
