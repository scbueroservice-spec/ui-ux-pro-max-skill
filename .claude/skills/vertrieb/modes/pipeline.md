# Modul Pipeline-Briefing

Ziel: Der Mensch weiß jeden Morgen in zwei Minuten, wen er heute anschreiben muss, und die Nachrichten sind schon fertig. Die Pipeline liegt in einem Google Sheet, das er selbst sieht und bearbeitet.

## Das Sheet

Ein Tabellenblatt „Pipeline“, eine Zeile pro Interessent, genau diese Spalten (Kopfzeile in Zeile 1):

| Spalte | Inhalt | Beispiel |
|---|---|---|
| Firma | Name des Kunden | Holzbau Meier |
| Ansprechpartner | Name und Rolle | Jana Meier, Inhaberin |
| Kontakt | E-Mail, Telefon oder Profil-Link | jana@holzbau-meier.de |
| Quelle | Woher der Kontakt kommt | Empfehlung, Instagram, Kaltakquise |
| Stufe | Eine von: Neu, Kontaktiert, Gespräch, Angebot, Verhandlung, Gewonnen, Verloren | Angebot |
| Wert | Auftragswert in Euro, ohne Zeichen | 4900 |
| Letzter Kontakt | Datum TT.MM.JJJJ | 21.11.2026 |
| Nächster Schritt | Was als Nächstes passiert, ein Satz | Nachfassen zum Angebot |
| Fällig am | Datum TT.MM.JJJJ | 28.11.2026 |
| Notizen | Alles, was beim Nachfassen hilft | Will vor Weihnachten entscheiden, Budget knapp |

Die Vorlage liegt als `vorlagen/pipeline-vorlage.csv` bei.

## Einrichten (einmal)

1. Gibt es schon ein Sheet? Dann lies es und prüfe die Spalten. Fehlen welche, schlag vor, sie hinten anzuhängen, und benenne nichts ohne Rückfrage um.
2. Gibt es keins: Ist ein Google-Drive-Werkzeug verbunden, lege das Sheet „Vertriebs-Pipeline“ aus der Vorlage an und gib den Link aus. Sonst: Vorlage als CSV ausgeben mit dem Hinweis „In Google Sheets: Datei → Importieren → Hochladen“.
3. **Leads aus dem Lead-Finder:** Liegt eine `leads.csv` vom Skill `lead-finder` vor, erzeugt `python3 ../lead-finder/scripts/leads.py pipeline leads.csv --min-score 60 --out pipeline-neu.csv` (Skript im Lead-Finder) fertige Zeilen in genau diesen Spalten. Unten anhängen, Dubletten über den Kontakt auslassen.
4. Bestehende Kontakte übernehmen: Der Mensch kann eine Liste, E-Mails oder Notizen schicken. Daraus werden Zeilen. Unklare Stufen und Werte nicht raten, sondern leer lassen und am Ende in einer Liste nachfragen.
5. Biete an, das Briefing als **geplante Aufgabe** anzulegen (werktags morgens, Vorschlag 7:30), wenn die Umgebung geplante Aufgaben kann. Der Auftrag der Aufgabe: „Pipeline-Briefing aus dem Sheet Vertriebs-Pipeline erstellen“ plus der Link zum Sheet. Kann sie es nicht, sag, dass „Pipeline-Briefing“ morgens als Nachricht reicht.

## Briefing erstellen

1. Sheet lesen (über das Drive-Werkzeug oder eine hochgeladene CSV/Excel-Datei). Ist nichts davon da, bitte um einen CSV-Export (Datei → Herunterladen → CSV).
2. **Rechnen mit Code:** `python3 scripts/pipeline.py pipeline.csv --heute TT.MM.JJJJ` liefert überfällige und heute fällige Schritte, eingeschlafene Kontakte und den Pipeline-Wert. Nie im Kopf rechnen oder Daten vergleichen.
3. Ausgabe in dieser Reihenfolge, kurz:

```
Pipeline-Briefing, [Wochentag, Datum]

Heute zuerst (höchstens 3)
1. [Firma], [Stufe], [Wert] €: [warum heute]. Nachricht unten.
2. …

Überfällig: [Firma, seit X Tagen], …
Eingeschlafen (länger als 10 Tage kein Kontakt): …
Pipeline: [X] € offen, davon [Y] € gewichtet. [Z] Angebote warten auf Antwort.

Fertige Nachrichten
[Firma]: [Nachricht zum Kopieren]
```

4. **Reihenfolge für „Heute zuerst“:** überfällige Schritte vor heute fälligen; innerhalb davon spätere Stufe vor früherer (Verhandlung, Angebot, Gespräch …) und höherer Wert vor niedrigerem.
5. **Fertige Nachrichten:** Für jeden Punkt in „Heute zuerst“ eine Nachricht nach den Regeln aus `modes/nachfassen.md`, mit dem Anlass aus „Nächster Schritt“ und „Notizen“. Nichts erfinden, was nicht im Sheet steht.
6. Ist die Pipeline leer oder nichts fällig, sag es in einem Satz und schlag eine Aktion vor (z. B. drei Kontakte aus `modes/kaltakquise.md`).

## Sheet aktualisieren

Der Mensch sagt zum Beispiel „Meier hat zugesagt“ oder „Angebot an Schulz ist raus“. Dann:
- Stufe, Letzter Kontakt (heute), Nächster Schritt und Fällig am anpassen. Nach einem verschickten Angebot ist der nächste Schritt „Nachfassen“ in 3 Tagen.
- Gewonnen oder Verloren: Fällig am leeren. Bei Verloren den Grund in die Notizen, wenn der Mensch ihn nennt.
- Kann das Werkzeug ins Sheet schreiben, schreib nur die geänderten Zellen und sag, was geändert wurde. Kann es das nicht, gib die geänderten Zeilen fertig zum Einfügen aus.
- Nie Zeilen löschen. Verlorene Kunden bleiben stehen, sie sind später Material für die Auswertung.

## Wochenrückblick (auf Wunsch, z. B. freitags)

Was ist diese Woche weitergerückt, was gewonnen, was verloren und warum, welche drei Kontakte nächste Woche Vorrang haben. Höchstens zehn Zeilen.
