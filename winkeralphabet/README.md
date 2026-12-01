# Aktualisierung V1.1 – 29.11.2026

- Startseite für typische 14-Zoll-Geräte (1366 × 768 px) verdichtet; getestet ohne Scrollen.
- Freundlicheres Design mit kleinen Bewegungen, Farbchips und Missionssymbolen.
- Scrollpositionsfehler beseitigt: Antworten und Hilfen springen nicht mehr ungefragt nach oben.
- Bei erfolgreichem Abschluss einer **ganzen Mission** startet ein sichtbarer 5-Sekunden-Countdown; anschließend wechselt der Kurs automatisch weiter. Bei der letzten Mission wird die Ergebnisanzeige geöffnet.
- Mit „Jetzt weiter“ kann der Wechsel sofort ausgelöst, mit „Hier bleiben“ abgebrochen werden. Ein Wechsel über die Missionsnavigation scrollt gezielt zur Aufgabenkarte.
- Die Quiz-Missionen 1, 2 und 5 gelten erst nach fachlich korrekten Antworten als abgeschlossen. Die reale Partnerübung in Mission 5 muss zusätzlich bestätigt werden.
- Bestehende Datenbank, Kurscodes und Ergebnisformate sind unverändert.
- Offline-Browsertest: 6 von 6 Missionen, 100/100 Punkte und automatischer Missionswechsel erfolgreich.

---

# EKGHo InformatikWerkstatt – Mission Winkeralphabet (Version 1.0)

**Status dieser ZIP:** funktionsfähige Schülerversion im lokalen Testmodus; die Cloud-Integration und das Lehrkräfte-Dashboard sind fertig implementiert, müssen aber durch Installation des SQL-Schemas und Aktivierung der Cloud-Konfiguration freigeschaltet werden. In der ZIP sind **keine echten Schülerdaten** enthalten. Die vorhandene TechnikWerkstatt wurde nicht verändert.

## Inhalt

- `index.html` – gemeinsame Startseite für Schüler/Lehrkraft
- `styles.css` – übersichtliche kindgerechte Oberfläche
- `app.js` – sechs Missionen, SVG-Winkertafel A–Z, Differenzierung, Lerndaten, Auswertung
- `assets/ekgho-logo.png` – EKGHo-Logo aus der Vorlage
- `config.js` – lokale Testkonfiguration (Testcode: `WINK5`)
- `config.cloud.example.js` – veröffentlichbare Cloud-Konfiguration (nur öffentlicher Supabase-Key)
- `sql/001_informatikwerkstatt.sql` – isolierte Kurstabellen und geschützte Funktionen
- `Vertretungsanleitung.pdf` – Ausdruck für die Vertretungslehrkraft
- `tests/test_signals.js` – Test der Flaggenkombinationen und Punktevergabe

## Sofort testen – ohne Cloud

1. ZIP entpacken und den gesamten Ordner öffnen.
2. Empfehlung: auf dem Computer im Projektordner `python -m http.server 8000` starten und im Browser `http://localhost:8000` öffnen. Auch GitHub Pages kann die Dateien im Testmodus ausliefern.
3. Anmelden als **Testkind**, Kurscode **WINK5**.
4. Jede Mission bearbeiten und bei Bedarf auf die Winkertafel klicken.
5. Lehrkräfte-Tab bietet im **Testmodus** die im selben Browser gespeicherten Testdaten. Testdaten werden nicht zwischen Geräten geteilt.

## Veröffentlichung über vorhandenes GitHub Pages

**Empfohlener Veröffentlichungsordner (ohne EF-Code zu überschreiben):**

`ekghomberg/blackbox-eva-EF-2627/informatik/winkeralphabet/`

Alle Dateien aus diesem ZIP einschließlich der Unterordner in diesen GitHub-Pfad hochladen. Im Repository müssen GitHub Pages und die `main`-Branch als Veröffentlichungsquelle bereits aktiviert sein. Die künftige URL ist dann üblicherweise:

`https://ekghomberg.github.io/blackbox-eva-EF-2627/informatik/winkeralphabet/`

**Diese URL ist erst nach dem tatsächlichen Hochladen und Veröffentlichen erreichbar.** Wird GitHub Pages aus einem anderen Zweig/Unterordner veröffentlicht, die Pfadstruktur entsprechend anpassen. Im eigenen Schulportal kann anschließend auf die Unterseite verlinkt werden.

## Sichere Cloud-Anbindung (noch auszuführen)

1. In Supabase das Projekt **TechnikWerkstatt** (`dvlvqtegkiqcrrryvptf`) öffnen.
2. Vor dem Ausrollen die Datensicherungs- und Datenschutzvorgaben prüfen. Das Modul darf keine echten Schülerdaten verarbeiten, bevor es schulisch freigegeben ist.
3. Im **SQL Editor** den Inhalt von `sql/001_informatikwerkstatt.sql` einfügen und als Migration ausführen. Die Migration erzeugt `iw_private.*` und `public.iw_students`, verändert jedoch keine `tw_*`-Tabellen.
4. Prüfen, ob **Anonymous Sign-Ins** in Supabase Auth aktiviert sind. Die vorhandene TechnikWerkstatt nutzt ebenfalls anonyme Schüleranmeldungen.
5. In GitHub `config.cloud.example.js` nach `config.js` kopieren. Der Beispiel-Publishable-Key ist ein öffentlicher Frontend-Schlüssel; **Service Role oder Secret Key dürfen niemals in eine öffentliche Website**.
6. Die Seite mit dem bestehenden Lehrkräfte-E-Mail-/Passwortkonto der TechnikWerkstatt öffnen. Die Rolle wird serverseitig über `tw_private.is_teacher()` überprüft. Ohne eingerichteten Lehrkräfte-Zugang ist das Dashboard nicht nutzbar.
7. Im Lehrkräftebereich **Kurs anlegen**, danach den automatisch vergebenen fünfstelligen Kurscode notieren. Nur diesen Code an die Klasse weitergeben.
8. Vor dem Einsatz aus zwei verschiedenen Browsern mit **fiktiven Namen** testen: Schülerbeitritt, Sichern, Neuladen, Dashboard, Bewertung, CSV-Export.
9. Unter **Database → Advisors** die Sicherheits- und Performancehinweise prüfen. Den Datenschutz der schulischen Personendaten dokumentieren.

**Wichtig:** Das SQL-Schema erlaubt ausschließlich abgesicherte RPC-Zugriffe mit RLS und gesonderten Lehrerrechten. Der gemeinsame Kurscode ist kein hinreichender Identitätsnachweis für verbindlich benotete Prüfungen. Die automatische Bewertung ist eine formative Lernstandsrückmeldung.

## Fachlicher Ablauf

| Mission | Schwerpunkt | ca. Zeit | Punkte |
|---|---|---:|---:|
| 1 | Einstieg: Welche Nachricht sendet der Matrose? | 5 min | 0 |
| 2 | Codieren: Definition, Beispiele, Mini-Quiz | 7 min | 15 |
| 3 | Winkertrainer: vier Buchstaben einstellen | 8 min | 20 |
| 4 | HALLO, CODE, SCHULE mit Flaggenstellungen codieren | 12 min | 30 |
| 5 | Im Klassenraum mit echtem Partner und Flaggen senden | 10 min | 0 |
| 6 | Drei differenzierte Wörter aus Winkersignalen entschlüsseln | 10 min | 35 |
| **Gesamt** | **Rund 52 Minuten** | | **100** |

Die digitalen Fachaufgaben werden direkt kontrolliert. Hilfen und Wiederholungsversuche sind möglich; nicht gelöste Flaggenstellungen können nach zwei Versuchen übersprungen werden, dafür gibt es keine Punkte. Die Schüler erhalten verschiedene Wortsets und Buchstaben je nach Zufallsvariante.

## Tracking und Bewertung

Gespeichert werden die bearbeiteten Missionen, Antworten, Lösungsversuche, Hilfenutzung, ungefähre aktive Bearbeitungszeit, die Anzahl der Tab-Unterbrechungen sowie die Selbstauskunft zur Praxisaufgabe. Bildschirmfotos, fremde Browsertabs und andere Anwendungen werden **nicht** überwacht. Tab-Unterbrechungen sind keine Betrugsnachweise.

Das Lehrkräfte-Dashboard stellt Lernpunkte (0–100), praktische Zusatzbewertung (optional 0–20 Punkte), eine geschützte Lehrkraftnotiz und CSV-Export bereit. Die praktische Partnerarbeit wird nicht automatisch als beobachtet oder verifiziert ausgegeben; die Website protokolliert nur die Selbstauskunft des Kindes.

## Qualitätsprüfung

- Mit `node tests/test_signals.js` werden 26 eindeutige Flaggenkombinationen und Punktevergabe getestet.
- Browser-Smoke-Test-Skript liegt unter `tests/browser_smoke.py` (Playwright erforderlich). Der Browserstart war in der Erstellungsumgebung aus Sicherheitsgründen blockiert, daher **sind Cloud-Echtzeitspeicherung und End-to-End-Test noch nicht auf einem realen Schülergerät bestätigt**.
- Kein externes Tracking oder Werbedienste; für die Cloud-SDK-Bibliothek wird ein versionsgebundener ESM-Import verwendet. Internetverbindung erforderlich.

## Vorlagen und Lizenz

Die fachlichen Flaggenstellungen wurden anhand des vom Auftraggeber bereitgestellten Aduis-Arbeitsblatts zum Winkeralphabet kontrolliert. Die Website enthält **eigene SVG-Zeichnungen** statt der PDF-Bilddateien; sie gibt das Originalarbeitsblatt nicht als Webressource weiter. Das EKGHo-Logo stammt aus der vom Auftraggeber hochgeladenen Datei.

## Weiterentwicklung

Die Struktur kann für weitere Informatikmodule (Morsecode, Binärcode, Caesar-Scheibe) erweitert werden; dazu sollte jede Reihe ein getrenntes Modul und eigene Bewertungskriterien erhalten. Neue Materialuploads können in die Aufgabenbank integriert werden.