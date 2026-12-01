# InformatikWerkstatt 2.0 – Integration

## Verbindliche Entscheidungen
- Ein gemeinsamer Login mit Vorname/Kurscode über den Hub. Wiederaufnahme mittels bestehender Supabase-Anonymous-Auth-Identität, keine neue Schüler-ID bei Wechsel der Level.
- Lehrer schaltet jedes Level unabhängig frei. Level 1 standardmäßig an (Bestandsschutz), Level 2 standardmäßig aus. Alte Direktlinks bleiben, werden aber auf die zentrale Anmeldung geleitet. Zugriff auf Level 2 wird bei jedem RPC serverseitig kontrolliert, Level 1 Schreibschutz durch Trigger.
- Bestehende `public.iw_students` / `iw_private.courses` bleiben erhalten. Keine Umbenennung, kein Datenimport, kein Löschen. Bei gelöschter Browser-Sitzung wird die alte anonyme Identität nicht automatisch anhand des Namens übernommen: Lehrkraft muss Wiederzuordnung klären, niemals nach Vornamen automatisch zusammenführen.

## Release
1. SQL-Migration `sql/002_shared_levels.sql` nach Prüfung im bestehenden Projekt anwenden. Neue separate private Tabellen, sichere RPCs und Level-1-Trigger; neue Kursfreigaben entstehen erst durch Lehreraktion.
2. Bestehende Datensatzanzahl und Prüfsumme über Level-1-Ergebnisse vor/nach Migration vergleichen.
3. Browser-/Cloud-Abnahme gemäß TESTS.md auf Testkurs und getrennten Browserprofilen, nicht mit echten Schülern.
4. Erst danach Entwicklungszweig freigeben, main aktualisieren und Pages prüfen.
5. Level 2 erst nach Freigabe im Kurs nutzbar. Video wird im Beamer-Modus von der Lehrkraft lokal gewählt, keine Videodatei enthalten.

## Bewertung
24 Aufgaben in 8 Missionen; Gewichte 10,15,15,10,10,10,15,15 = 100. Fachpunkte ausschließlich bei korrektem Erstversuch; XP 10 bei sofortiger korrekter Antwort ohne Hilfe, sonst 5 bei korrekter Antwort. Nach zwei Fehlversuchen kann die Aufgabe ohne Fachpunkte übersprungen werden; kein dauerhaftes Blockieren. Hilfe gibt Strategien oder ein visuelles Signal, keinen Klartext. Notenvorschlag 90/80/65/50/25, erst nach 24 Aufgaben; Freigabe/Änderung durch Lehrkraft. Technische Abbrüche sind keine Note 6. Rangliste zeigt nur pseudonyme Agentencodes, XP und eigene Markierung, keine Namen oder Noten. Bonus-Training separat und unbenotet. Persönlicher Rekord: fehlerfreie Serie.
- Live-Übersicht durch 5-Sekunden-Abfragen, keine ungeschützten Tabellen-Realtime-Subscriptions.
- Der gemeinsame Kurscode und Vorname sind kein eindeutiger Identitätsnachweis. Benotung nur unter Aufsicht und mit Lehrkraftprüfung; bei zwei gleichnamigen Schülern oder Gerätewechsel eine kontrollierte Wiederzuordnung vorsehen.
