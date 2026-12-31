---
name: vertrieb
description: "Übernimmt die Akquise für Selbstständige und kleine Unternehmen. Acht Module: Gesprächsvorbereitung (Kunden recherchieren, Fragen fürs Erstgespräch), Angebot mit drei Paketen aus Gesprächsnotizen, Preis-Kalkulator (Mindest-Stundensatz), Nachfassen ohne zu nerven, Kaltakquise, Einwand-Trainer (Claude spielt den schwierigen Kunden, danach Feedback), Einwand-Trainer am Telefon (Sprachagent bei ElevenLabs, im Browser oder als echter Anruf) und Pipeline-Briefing (Interessenten im Google Sheet, jeden Morgen: wen heute anschreiben, mit fertigen Nachrichten). Benutze diesen Skill immer bei Akquise, Vertrieb, Verkaufsgespräch, Erstgespräch, Discovery Call, Angebot schreiben, Preis oder Stundensatz kalkulieren, nachfassen, Follow-up, Kunde meldet sich nicht, Kaltakquise, Einwände, „zu teuer“, Verhandlung üben, Sprachagent, ElevenLabs, Pipeline, CRM, Leadliste, „wen soll ich heute anschreiben“ oder Morgen-Briefing, auch bei „help me sell“, „write a proposal“."
---

# Vertriebs-Skill

Vom ersten Kontakt bis zum fertigen Angebot. Für Selbstständige und kleine Unternehmen, die verkaufen müssen, aber keine Verkäufer sind.

## Module

| Modul | Wann | Anleitung |
|---|---|---|
| **Gesprächsvorbereitung** | Termin mit Interessent steht an, „recherchier mal …“ | `modes/gespraechsvorbereitung.md` |
| **Angebot** | Notizen oder Sprachmemo nach dem Gespräch, „schreib das Angebot“ | `modes/angebot.md` |
| **Preis-Kalkulator** | „Was muss ich verlangen?“, Stundensatz, Projektpreis | `modes/preis.md` |
| **Nachfassen** | Kunde meldet sich nicht, Angebot liegt seit Tagen | `modes/nachfassen.md` |
| **Einwand-Trainer** | „zu teuer“, Verhandlung üben, Rollenspiel | `modes/einwand-trainer.md` |
| **Kaltakquise** | Erstnachricht an Leads, LinkedIn, E-Mail | `modes/kaltakquise.md` |
| **Einwand-Trainer am Telefon** | „ruf mich an“, mit Stimme üben, Sprachagent | `modes/einwand-telefon.md` |
| **Pipeline-Briefing** | „wen heute anschreiben?“, Pipeline, Leads im Google Sheet, Status ändern | `modes/pipeline.md` |

Ist unklar, welches Modul passt, nimm das naheliegendste und frag nicht nach.

**Leads finden** übernimmt der Skill `lead-finder` im selben Plugin: Er sucht in sozialen Medien nach Menschen, die gerade über das Problem reden, das der Mensch löst, und schreibt ihnen. Will der Mensch neue Kontakte statt eine vorhandene Liste zu bearbeiten („finde mir Kunden“, „ich habe keine Leads“), verweise auf `/lead-finder` oder nutze ihn, wenn er installiert ist. Seine Leads landen über `leads.py pipeline` im Pipeline-Sheet.

## Vor dem ersten Modul: Wer verkauft hier?

Gute Vertriebsarbeit braucht drei Dinge über den Menschen. Frag sie nur, wenn sie fehlen und das Modul sie braucht, in einer Nachricht:
1. Was bietest du an, und für wen?
2. Was ist dein Preisrahmen (Stundensatz oder typische Projektgröße)?
3. Wie klingst du (du oder Sie, locker oder förmlich)? Ein Beispieltext von dir reicht.

Steht das schon im Gespräch, in einer Projektdatei oder in deinem Gedächtnis, nutze es und frag nicht.

## Regeln für alle Module

- **Konkret statt Floskeln.** Keine Sätze wie „Ich hoffe, diese Nachricht erreicht Sie gut“. Jeder Satz muss für den Kunden einen Grund haben.
- **Nutzen in Kundensprache.** Nicht „SEO-Optimierung“, sondern „mehr Anfragen über Google“.
- **Nichts erfinden.** Keine Referenzen, Zahlen oder Kundenstimmen, die der Mensch nicht genannt hat. Fehlt ein Beweis, lass eine Lücke `[Referenz einsetzen]` und sag es.
- **Rechnen mit Code** (Preise, Pakete, Rabatte, Pipeline-Werte und Fristen).
- **Ehrlich.** Keine Druckmittel wie falsche Verknappung („nur noch heute“), wenn sie nicht stimmen.

## Abgeben

Ergebnis zuerst (Text, Angebot, Zahl), dann höchstens zwei Sätze Erklärung, dann ein Vorschlag für den nächsten Schritt als Satz zum Zurückschicken. Längere Ergebnisse (Angebote, Recherchen) als Dokument, kurze Nachrichten direkt im Chat zum Kopieren.
