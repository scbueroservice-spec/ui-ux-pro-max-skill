# Modul Kaltakquise

Ziel: Erstnachrichten, die gelesen und beantwortet werden, weil jede einzelne zeigt, dass der Mensch sich mit dem Empfänger beschäftigt hat.

## Eingabe

Eine Liste von Leads (Name, Firma, Website oder LinkedIn-Profil, als Text, CSV oder Tabelle) und das Angebot des Menschen. Kanal: E-Mail oder LinkedIn.

Hat der Mensch noch keine Liste, findet der Skill `lead-finder` im selben Plugin passende Leads in sozialen Medien, jeweils mit dem Zitat, in dem sie ihr Problem selbst beschreiben. Dessen Nachrichten beginnen mit diesem Zitat; für Firmenlisten ohne Zitat bleibt dieses Modul zuständig.

## Ablauf je Lead

1. **Aufhänger finden** (Websuche, falls verfügbar): ein aktueller, konkreter Anlass, z. B. neuer Standort, Stellenanzeige, Beitrag der Person, Auffälligkeit auf der Website. Nicht erfinden; ohne echten Aufhänger als „allgemein“ markieren.
2. **Nachricht schreiben:**
   - Satz 1: der Aufhänger, konkret („Ich habe gesehen, dass ihr in Köln einen zweiten Standort eröffnet.“)
   - Satz 2: Verbindung zu einem wahrscheinlichen Problem
   - Satz 3: was der Mensch dafür tut, mit einem Ergebnis (nur echte Zahlen)
   - Satz 4: kleine Frage statt großer Bitte („Lohnt sich ein 15-Minuten-Austausch nächste Woche?“)
   LinkedIn: max. 300 Zeichen für Kontaktanfragen. E-Mail: 60–120 Wörter plus Betreff (max. 6 Wörter, kein Clickbait).
3. **Ausgabe** als Tabelle bzw. CSV: Name, Firma, Aufhänger, Quelle, Betreff, Nachricht. Ab 10 Leads als Datei.

## Regeln

- Keine Massen-Floskeln, keine falsche Vertrautheit, keine erfundenen Gemeinsamkeiten.
- Recht beachten, einmal kurz erwähnen, wenn der Mensch E-Mails an Firmen ohne vorherigen Kontakt schicken will: In Deutschland ist unverlangte Werbung per E-Mail ohne Einwilligung nach § 7 UWG in der Regel unzulässig, auch an Firmen. LinkedIn-Nachrichten im Netzwerk, Kontaktformulare mit konkretem Anliegen oder ein Anruf bei mutmaßlichem Interesse (nur Firmen) sind übliche Alternativen. Keine Rechtsberatung, im Zweifel Anwalt fragen.
- Nachfass-Nachrichten über das Modul Nachfassen.
