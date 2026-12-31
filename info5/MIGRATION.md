# Info5 in der InformatikWerkstatt

## Übernommener Stand

Quelle: `ekg-informatik/info5`, autorisierte Arbeitskopie. Die 17 Stationen mit insgesamt 397 Aufgaben, Lehrkraftansicht, Lernpfad, Rückmeldungen, Bewertung, Quiz, Hilfen und lokalen COM-Kämpfen sind unter `/ifwerkstatt/info5/` integriert. Die Startseite der Werkstatt verlinkt auf die neue Reihe.

Die Schüleransicht verwendet Klassen- und Tier-Anmeldung. Die Lehrkraftansicht verwendet Supabase Auth. Die Verbindung nutzt ausschließlich den öffentlichen Publishable Key; ein `service_role`-Schlüssel wird nicht in den Client übernommen.

## Eigener Online-Datenbereich

`supabase/info5-online.sql` legt ausschließlich neue `info5_*`-Tabellen, RPCs und RLS-Regeln an. Alle Info5-Tabellen haben RLS aktiviert. Anonyme Schüler dürfen Tabellen nicht direkt lesen; Anmeldung und Fortschritt laufen über eng begrenzte RPCs. Lehrkräfte lesen und bearbeiten ausschließlich eigene Klassen.

`supabase/info5-quiz.sql` enthält getrennte `info5_quiz_*`-Tabellen und Quiz-RPCs. Quiz-Spitznamen sind unabhängig von der Klassenliste.

Vorhandene Tabellen aus InformatikWerkstatt und TechnikWerkstatt werden durch diese Migration nicht geändert.

## Import 5A

- 25 Schüler-UUIDs und Tier-Zuordnungen wurden übernommen; Gruppe 1 hat 13, Gruppe 2 hat 12 Kinder.
- Die bisherigen Leicht-Modus-Einstellungen waren bei allen 25 ausgeschaltet.
- Der Stundenplan ist Montag 13:40–14:40 (Gruppe 1) und Dienstag 10:20–11:20 (Gruppe 2). Die Wochenreihe beginnt am 11.01.2027.
- Schulferien 2026/27 wurden übertragen. Eine Lehrkraft kann die Klasse zusätzlich für 90 Minuten öffnen.
- Der Notenexport enthielt keine Zeilen. Es wurden deshalb keine alten Noten angelegt.
- Die 25 Vornamen werden nach der ersten Anmeldung der zuständigen Lehrkraft im Browser passwortbasiert verschlüsselt in `info5_teacher_vault` gespeichert; der Importdatensatz wird danach gelöscht. Namen oder UUID-Namens-Zuordnungen stehen nicht in GitHub.
- Der Schülerplan zeigt den Namen der zugeordneten Lehrkraft; er enthält keine Schülernamen.

## Begrenzung der Kampf-Funktionen

Die öffentliche Quelle enthält die Mehrspieler- und Kampf-RPCs nicht vollständig. Die Spiele bleiben erhalten und laufen lokal gegen den COM. Live-Duelle zwischen Geräten, gemeinsame Bosskämpfe und cloud-synchronisierte Kampf-Abzeichen sind bis zur Ergänzung dieser fehlenden Serverfunktionen nicht aktiv. Kämpfe zählen nicht zur Note.

Die separat als Drittprojekt-Kopie markierte Besuchstags-Maus-Mission wurde nicht in die Reihe übernommen.

## Betrieb

Die Code- und SQL-Migrationen enthalten keine Schülernamen. Das eigentliche Roster und der einmalige, lehrkraftgeschützte Namensimport liegen nur in der verbundenen Datenbank. Die Lehreransicht benötigt nach der Veröffentlichung eine Anmeldung mit dem bereits bestehenden Info5-Lehrkraftkonto, damit der Namensimport in dessen verschlüsselten Tresor übergeht.
