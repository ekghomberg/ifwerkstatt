# Informatik 5

Stunden-Seite für Informatik in Jahrgang 5 (Erich-Kästner-Gesamtschule Homberg, T. Gündoğdu).

## Anmeldung der Kinder (ohne Tippen, ohne Namen)

1. Kind tippt **Klasse** → **sein Tier** → fertig. Beim ersten Mal: „Ich bin neu hier“ und ein freies Tier aussuchen.
2. Anmelden geht nur **während der eigenen Stunde**: Stundenplan und Ferien stehen oben in `src/app.js` (`STUNDENPLAN`, `FERIEN`, `PUFFER` = Minuten vor Beginn). Deutsche Zeit, Sommer-/Winterzeit automatisch. Die Lehrkraft kann unter `#lehrer` jederzeit von Hand öffnen oder schließen.
3. Ist ein Tier an einem anderen PC angemeldet, ist es grau („besetzt“). Lösen: Lehrer-Ansicht → „abmelden“, oder nach 75 Minuten automatisch.
4. Am Ende der Station zeigt das Kind die **Ergebniskarte**.

Vornamen gibt es nur in der Lehrer-Ansicht und nur im Browser der Lehrkraft („Namensliste sichern“). In der Datenbank stehen nur Klasse, Tier und Punkte.

## Speicher

- **Vorschau** (Standard): alles nur im Browser dieses Geräts.
- **Lehrer-Vorschau** (`#v`, Knopf „Stationen ansehen“ in der Lehrer-Ansicht): alle Stationen und Teile frei durchklicken, ohne zu lösen, nichts wird gespeichert.
- **Online**: nach dem Okay der Schule `supabase/schema.sql` in einem Supabase-Projekt (Region Frankfurt) ausführen, Anleitung steht oben in der Datei. Dann in `src/daten.js` bei `ONLINE` URL und anon-Schlüssel eintragen, `python3 build.py`, committen. Den service_role-Schlüssel nie eintragen.

Link für die Kinder: `ekg-informatik.github.io/info5/` – eine bestimmte Station direkt: `ekg-informatik.github.io/info5/#s/pixel`

Lehrer-Ansicht: `ekg-informatik.github.io/info5/lehrer/` (auch als App auf dem Homebildschirm; `…/#lehrer` und `…/lehrer.html` leiten dorthin um (über `404.html`; keine `lehrer.html` neben dem Ordner `lehrer/` anlegen!))

Maus-Mission (Schnupper-Spiel für Grundschul-Besuchstage, ohne Login): `ekg-informatik.github.io/info5/maus-mission/`. Unveränderte Kopie der index.html aus talib47/Maus-Mission, wird von build.py nicht angefasst.

## Bauen

Quelltext in `src/`. Nach jeder Änderung `python3 build.py` ausführen und `index.html` **und** `version.txt` committen. Die Seite lädt neue Versionen von selbst.

## Lernpfad (17 Stationen à 60 Minuten)

Die Kinder gehen die Stationen der Reihe nach. Wie neue Stationen öffnen, stellt die Lehrkraft **pro Klasse** in der Lehrer-Ansicht ein („Stationen öffnen“, gespeichert in der Tabelle `pfad_regeln`): **wochenweise ab Startwoche** (jede Schulwoche ab Montag eine neue, Ferien wie bei den Lernzeit-Karten), **alle frei** oder **eine pro Tag**. Klassen ohne Eintrag: wochenweise ab 09.11.2026 (`STANDARD_REGEL` in `src/app.js`). Fertige und angefangene Stationen bleiben immer offen. Wer gefehlt hat, kann ältere Stationen nachholen. Wer heute fertig ist, darf auf den **🎮 Spielplatz** (Bonus-Spiele ohne Note, Stand nur auf dem Gerät). Für jede Station gibt es ein Abzeichen 🥇🥈🥉 (= Note + / o / −), die gesammelten Punkte ergeben Sterne und einen Rang.

| Nr. | Station | Kapitel | Kernlehrplan NRW (Inhaltsfeld) |
|---|---|---|---|
| 1 | 🖱️ Maus- & Tasten-Profi | Fit am Computer | Informatiksysteme |
| 2 | 🖥️ Was steckt im Computer? (EVA, Hardware/Software) | Fit am Computer | Informatiksysteme |
| 3 | 📁 Ordnung im Computer (Dateien, Ordner, Pfade) | Fit am Computer | Informatiksysteme |
| 4 | ⌨️ Tipp-Training (Zehn-Finger) | Fit am Computer | Informatiksysteme |
| 5 | 🔐 Passwort-Werkstatt | Sicher im Netz | Informatik, Mensch und Gesellschaft |
| 6 | 🎣 Echt oder Fake? (Phishing, Falschmeldungen) | Sicher im Netz | Informatik, Mensch und Gesellschaft |
| 7 | 💬 Nett im Netz (Cybermobbing, Recht am Bild) | Sicher im Netz | Informatik, Mensch und Gesellschaft |
| 8 | 🎨 Pixel-Werkstatt (Bilder codieren, komprimieren, Prüfbit) | Daten & Codes | Information und Daten |
| 9 | 0️⃣ Geheimsprache Binär (Bits, Bytes, Buchstaben-Code) | Daten & Codes | Information und Daten |
| 10 | 🕵️ Geheimschrift (Caesar, Gartenzaun) | Daten & Codes | Information und Daten |
| 11 | 🧭 Algorithmen im Alltag (Sequenz, Wiederholung, Verzweigung) | Algorithmen | Algorithmen |
| 12 | 🤖 Robo-Labyrinth (Programmieren, Debugging) | Algorithmen | Algorithmen |
| 13 | 🔁 Schleifen-Profi | Algorithmen | Algorithmen |
| 14 | 🔍 Suchen & Sortieren (binäre Suche, Waage, Bubblesort) | Algorithmen | Algorithmen |
| 15 | 🥤 Automaten überall (Zustände, Übergänge) | Automaten & KI | Automaten und KI |
| 16 | 🧠 Wie lernt eine KI? (Entscheidungsbaum, Trainingsdaten) | Automaten & KI | Automaten und KI |
| 17 | 👣 Meine Daten-Spuren (Datenschutz) + Abschluss-Mission | Ich & meine Daten | Informatik, Mensch und Gesellschaft |

Spielplatz: Pixel-Atelier, Robo-Bonus, Rätsel-Ecke, Tipp-Rennen, KI-Zeichnen, Zahlen-Detektiv.

Die Lehrer-Ansicht zeigt unter „📚 Lernpfad & Lehrplan“ alle Stationen mit KLP-Bezug.

## Neue Station anlegen

Eine Datei `src/stationen/NN-name.js` mit `station({...})` (Hilfs-Konstanten in `{ … }` einschließen, alle Dateien teilen sich einen Namensraum):

- `id` (für den Link `#s/id`), `nr` (Reihenfolge), `ico`, `titel`, `kurz`, `kapitel` (`fit`, `netz`, `daten`, `algo`, `ki`, `ich`), `klp` (Lehrplanbezug), `kreativ` (true = Lehrkraft bewertet Kreativität), `spiel` (true = Spielplatz, ohne Note)
- `schritte`: Liste von Teilen. Am einfachsten mit den fertigen Bausteinen:
  - `src/stationen/00-bausteine.js`: `sortieren`, `reihenfolge`, `paare`, `fehlerSuche`, `entscheidung`, `ordnerPfad`, `eingabe`, `tippen`, `tastenMissionen`, `mausParcours`, `malRoboter` (auch mit Schleifen `3x(R M)`), `info`
  - `src/stationen/00-spezial.js`: `auswaehlen`, `robo` (Labyrinth, Schleifen, `max`, `vorgabe` mit Bug), `binaerTresor`, `caesarRad`, `automat`, `ampelBauen`, `baumFolgen`, `baumBauen`, `kiTrainer`, `kiZeichnen`, `passwortTester`, `pinKnacker`, `zahlRaten`, `waage`, `tauschSortieren`
- Jeder Teil hat `titel`, `punkte`, optional `merke` (gelber Merkkasten). Eigene Teile: `{titel, punkte, zeige(el, ctx)}`; `ctx.pruefer` (wird von „Weiter“ aufgerufen), `ctx.loesung` (Knopf „🔑 Lösung zeigen“ in der Vorschau), `ctx.geschafft(punkte)`, `ctx.fehler()` (−1 Punkt, höchstens die Hälfte), `ctx.daten` + `ctx.speichern()`.
- optional `ergebnis(daten)` (HTML für die Ergebniskarte) und `nachErgebnis(daten)`.

Klassenliste jedes Schuljahr oben in `src/app.js` (`KLASSEN`), dazu `STUNDENPLAN` und `FERIEN` anpassen.

## Bewertung

Wie im Notenbuch: **+** ab 90 % der Punkte, **o** ab 70 %, sonst **−** (Grenzen `PLUS_AB`, `O_AB` in `src/app.js`), dazu Schulnote mit Tendenz. Jeder falsche Versuch kostet 1 Punkt (höchstens die Hälfte des Teils). Bewertet wird, was bearbeitet wurde, mindestens aber 60 % der Station (`SOLL_ANTEIL`); was bis dahin fehlt, zählt 0. Die Lehrer-Ansicht zeigt unter „Für das Notenbuch · heute“ alle Zeichen des Tages zum Übertragen.

## Weitere Lehrkräfte
Jede Lehrkraft hat ein eigenes Konto und sieht nur ihre eigenen Klassen (Regeln in der Datenbank). Die Leitung (`lehrkraefte.chef`) legt Konten in der Lehrer-Ansicht unter **Konto** an und gibt E-Mail und Startpasswort selbst weiter; es geht keine Mail raus. Beim ersten Anmelden legt die Lehrkraft ein eigenes Passwort fest, danach führt die App durch Klasse, Kinder und Kärtchen (`src/einstieg.js`). Technik: Edge Function `supabase/functions/lehrkraft-konto`, Tabellen und Regeln `supabase/2026-12-29-kollegen.sql`.
Der Name der Lehrkraft auf den Kinderseiten kommt aus dem Profil: in Texten immer `lk("wer"|"wen"|"wem")` benutzen, nie einen Namen fest hineinschreiben. Lernzeit-Karten sind pro Klasse abschaltbar (`klassen.stationen._lernzeit=false`).
