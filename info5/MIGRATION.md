# Integration in die InformatikWerkstatt (Info5-Grundkurs)

## Stand der übernommenen Reihe
Quelle: `ekg-informatik/info5`, Stand Commit `fd7ff60b439a3ba01ef43ab0d0717ef155521ef3`, mit Übernahmeberechtigung. Urheber und ursprüngliche Dokumentation bleiben in README/DESIGN erhalten.

Die Reihe läuft als eigenständiges Modul unter `/ifwerkstatt/info5/` (Kinder/Vorschau) und `/ifwerkstatt/info5/lehrer/` (Lehrkraft). Die bestehende Werkstatt, ihre Anmeldung, ihre fünf Missionslevel und Bewertung bleiben unverändert.

Der erste Integrationsstand ist bewusst **Vorschau, ohne Verbindung zu einer Produktivdatenbank**. Es werden keine echten Namen, Wiederherstellungsdaten, Anmeldetoken, Passwörter oder Ergebnisse im öffentlichen Repository gespeichert. Der Klassen-Quiz-Code ist vorhanden; seine Datenbankverbindung ist ebenfalls deaktiviert. Die separate, in der Quelle als Kopie eines Drittprojekts bezeichnete Besuchstags-Maus-Mission ist nicht Teil dieses Ports. Die Hintergrundmusik des separaten Quiz wurde nicht übernommen, die kurzen UI-Soundeffekte und Quizlogik bleiben erhalten.

## Datenmigration
Die ursprüngliche Anwendung trennt Schülerinnen/Schüler-Pseudonyme (Klasse, Tier, UUID, Halbgruppe, Fortschritt) von den Vornamen. Die Namenssicherung nutzt die UUID als Schlüssel; die Namensliste gehört ausschließlich ins Lehrkraftkonto und wird dort verschlüsselt gespeichert. Keine Namensliste in den Git-Verlauf einfügen.

Die offizielle Sicherung wurde in der autorisierten Lehreransicht geprüft: 25 Namenszuordnungen, eine Klassenliste. Die Notensicherung besitzt die Spalten Klasse, Name, Tier, Station, Stand, Note, Note 1–6, Punkte, von, Fehlversuche, Minuten, Fertig am und keine Ergebniszeilen. Ein leerer Export bedeutet nicht automatisch, dass keine unveröffentlichten Zwischenstände existieren; dies beim finalen Export nochmals prüfen. Authentifizierungstoken und Zugangsdaten werden grundsätzlich nicht übertragen.

1. Das Zielsystem und seine Berechtigungen prüfen; die geteilte Bestandsdatenbank nicht durch globale Einstellungen des Quellprojekts verändern.
2. Eigenen, isolierten Datenbankbereich für Info5 aufsetzen. Upstream-SQL unter `supabase/` dient als Referenz, nicht als direkt ausführbare Migration für die gemeinsame Produktivdatenbank. Schema, RPCs und Lehrkräfteberechtigungen auf Kollisionen und Zugriffsschutz prüfen.
3. Schüler-UUIDs, Tier, Halbgruppe, Klassen-/Stundenplanregeln und ggf. Stände abgleichen. UUID-Zuordnung beim Import erhalten oder eine explizite, geprüfte Abbildung führen. Keine automatische Zuordnung allein anhand des Vornamens.
4. Namen unter dem berechtigten Lehrkraftkonto verschlüsselt importieren; zuerst Testlauf mit künstlichen Daten. Exportdateien bleiben außerhalb des Repositories.
5. Tests der Zugriffsrollen (fremde Klasse, Schüler, Lehrer), Bewertungsregeln, Stundenplan, Freigaben, Schüleranmeldung, Speicherung und vorhandener IW-Funktionen. Erst danach Produktivfreigabe und Import.

## Bauen und prüfen
```sh
cd info5
python3 build.py
node tests/port-static.cjs
# Mit installierter Playwright-Chromium-Laufzeit:
sh tests/alle.sh
```
Der Build kompiliert dieselben klassischen Skripte und CSS in versionierte, kleinere Bundles; alle 17 aktiven Stationen bleiben enthalten. Der statische Test prüft Stationenregistrierung, den verschachtelten Pfad, Offline-Modus und exemplarische Bewertungslogik. Die Laufzeit- und Spieltests müssen zusätzlich im echten Browser durchgeführt werden.

Vor der Produktivfreigabe: `src/daten.js` auf die eigene, autorisierte Backend-Konfiguration umstellen, dann erneut bauen; niemals die Quellprojekt-URL oder service_role-Schlüssel übernehmen.

## Verifizierter Backend-Blocker (Stand des Ports)
Der autorisierte Schülerdaten-Abgleich (lokal, außerhalb von Git) hat 25 übereinstimmende UUIDs und 25 eindeutige Tiere festgestellt. Halbgruppe 1: 13; Halbgruppe 2: 12. Alle 25 individuellen Leicht-Modus-Einstellungen waren aus. Es wurden keine vorhandenen Notenwerte aus dem leeren Notenexport abgeleitet.

`python3 tests/backend-inventory.py` ist derzeit absichtlich rot (Exit 2): Die öffentliche Quelle enthält zwar Client und einige Migrationen, aber **nicht den vollständigen produktiven Datenbankaufbau**. Die Frontend-Tabellen `abschluesse`, `kaempfe`, `kampf_regel` fehlen in den CREATE-TABLE-Skripten. SQL-Migrationen referenzieren zusätzlich `sicherungen`, `kampf_kind`, `kampf_forderung`. Für die RPCs `kampf_antwort`, `kampf_boss_alle`, `kampf_ende`, `kampf_platz`, `kampf_puls`, `kampf_stopp` gibt es keine Definition im Quellbestand. In `src/kampf.js` wird explizit die nicht enthaltene Migration `2026-12-05-kaempfe.sql` genannt. Das Abschlussprotokoll und die Sicherungslogik sind in NOTFALL.md beschrieben, aber ihre DDL fehlt.

Um die Online-Funktionen mit vollständiger Datenintegrität zu aktivieren, sind der vollständige **Schema-only-Export** (ohne Nutzerdaten, Zugangsdaten, Schlüssel, Sitzungen oder Secrets) oder eine geprüfte Neuimplementierung der fehlenden Tabellen/RPCs erforderlich. Keine Anwendung der unvollständigen Quellmigrationen auf die gemeinsam genutzte Produktivdatenbank. Erst nach Herstellung und Test eines isolierten Zielschemas wird der echte Datenimport freigegeben.
