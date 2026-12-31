# Modul Einwand-Trainer am Telefon

Ziel: Der schwierige Kunde ruft den Menschen wirklich an, mit Stimme, Pausen und Unterbrechungen, und danach gibt es dieselbe Auswertung wie im Chat-Trainer. Gebaut wird ein Sprachagent bei ElevenLabs im Konto des Menschen.

Lies zuerst `modes/einwand-trainer.md`. Kundenrolle, Einwände und Auswertung kommen von dort, hier geht es nur um Stimme und Anruf.

## Was der Mensch braucht

- Ein ElevenLabs-Konto (die Agenten-Funktion heißt dort ElevenAgents). Gespräche verbrauchen Guthaben pro Minute.
- **Weg A, ohne Telefonnummer:** nichts weiter. Das Gespräch läuft im Browser, auch am Handy.
- **Weg B, echter Anruf:** zusätzlich ein bezahltes Twilio-Konto mit einer gekauften Nummer. Die Nummer kostet bei Twilio monatlich, jeder Anruf extra.

Frag, welchen Weg er will. Ohne Antwort: Weg A, er ist in fünf Minuten fertig und kostet am wenigsten.

## Schritt 1: Den Kunden bauen

Vorbereitung wie im Chat-Trainer (was verkaufst du, zu welchem Preis, wer ist der Kunde, wie schwer). Dann schreib den Agenten-Prompt nach dieser Vorlage, fertig ausgefüllt:

```
Du bist [Name], [Rolle] bei [Firma] ([Branche], [Größe]). Du hast ein Angebot von [Verkäufer] über [Leistung] für [Preis] bekommen und rufst an, um darüber zu sprechen.

Deine Lage: [Budget, Zeitdruck, wer mitentscheidet]. Dein eigentliches Problem, das du nicht sofort sagst: [verdeckter Grund, z. B. schlechte Erfahrung mit der letzten Agentur].

So verhältst du dich:
- Du sprichst Deutsch, [du/Sie], kurz wie am Telefon: ein bis drei Sätze, auch mal nur „Hm.“ oder „Ja, und?“.
- Du bringst diese Einwände, einzeln und nicht alle auf einmal: [3–5 Einwände aus dem Chat-Trainer, passend zum Fall].
- Stellt der Verkäufer gute Fragen, zeigt Wert oder bietet Optionen statt Rabatt, wirst du langsam offener und verrätst dein eigentliches Problem.
- Bietet er sofort Rabatt an, rechtfertigt sich lange oder macht Druck, wirst du härter und willst am Ende nur noch „Unterlagen per Mail“.
- Schwierigkeit: [freundlich-skeptisch | hart | schlimmster Kunde].
- Du bleibst in der Rolle. Nur wenn er „Stopp“ sagt, sagst du „Okay, Training beendet.“ und legst auf.
- Nach spätestens sechs Minuten beendest du das Gespräch mit einem Ergebnis: Zusage, nächster Termin oder „Ich melde mich“.
- Du sagst nie, dass du eine KI bist, und erfindest keine Fakten über die Leistung, die der Verkäufer nicht genannt hat.
```

Erste Nachricht des Agenten (er ruft an): „Hallo, hier ist [Name] von [Firma]. Ich hab Ihr Angebot bekommen und, ehrlich gesagt, [erster Einwand].“

Stimme: eine deutsche Stimme, die zur Rolle passt (Alter, Ton). Sprache des Agenten: Deutsch.

## Schritt 2: Agent anlegen

**Ist ein ElevenLabs-Werkzeug in Claude verbunden**, mach es selbst: Agent mit Prompt, erster Nachricht, Sprache Deutsch und einer deutschen Stimme aus der Stimmensuche anlegen. Danach den Gesprächslink ausgeben.

**Sonst** führ den Menschen durch, Schritt für Schritt, und gib Prompt und erste Nachricht als Blöcke zum Kopieren:
1. ElevenLabs öffnen, Bereich Agents, neuen Agenten anlegen (leere Vorlage).
2. System-Prompt und erste Nachricht einfügen, Sprache Deutsch, Stimme wählen.
3. Beim Sprachmodell ein schnelles Modell wählen, sonst entstehen am Telefon lange Pausen.
4. Das eingebaute Werkzeug zum Auflegen (End call) einschalten, damit der Kunde bei „Stopp“ oder am Gesprächsende wirklich auflegt.
5. Speichern bzw. veröffentlichen.

Mit verbundenem ElevenLabs-Werkzeug gelten Punkt 3 und 4 genauso: schnelles Modell setzen, Auflegen einschalten.

Die Menünamen können sich bei ElevenLabs ändern. Beschreib im Zweifel, was er sucht, statt eines genauen Klickpfads.

## Schritt 3: Das Gespräch

**Weg A, ohne Nummer:** Im Agenten auf Testen gehen oder den Gesprächslink öffnen, Mikrofon erlauben, Kopfhörer auf. Am Handy denselben Link im Browser öffnen, dann fühlt es sich wie ein Anruf an.

**Weg B, echter Anruf:**
1. Bei Twilio eine Nummer kaufen. Kontonummer (Account SID) und Auth Token aus der Twilio-Konsole holen.
2. In ElevenLabs unter Phone Numbers die Twilio-Nummer importieren.
3. Dort bei der Nummer „Outbound call“ wählen, den Agenten auswählen, die eigene Handynummer eintragen und den Anruf starten. Mit verbundenem ElevenLabs-Werkzeug kann Claude den Anruf auslösen, aber erst nachdem der Mensch Nummer und Agent bestätigt hat.

Ruf damit nur dich selbst an. Andere Menschen von einer KI anrufen zu lassen, ist ohne ihre Einwilligung nicht in Ordnung und in Deutschland bei Werbeanrufen auch rechtlich heikel.

## Schritt 4: Auswertung

Nach dem Gespräch das Transkript holen: Ist das ElevenLabs-Werkzeug verbunden, lies das letzte Gespräch des Agenten selbst. Sonst bitte den Menschen, es aus dem Gesprächsverlauf bei ElevenLabs zu kopieren.

Dann die Auswertung genau wie in `modes/einwand-trainer.md`: Note, die Stelle, an der er eingeknickt ist (wörtliches Zitat), was gut war, bessere Antworten, eine Übung. Am Telefon zusätzlich:
- **Redeanteil:** Wer hat mehr gesprochen? Mehr als 60 % beim Verkäufer ist ein Warnzeichen.
- **Pausen aushalten:** Hat er nach einer Preisnennung sofort weitergeredet oder nachgelegt?

Biete danach an, den Prompt härter zu machen oder einen anderen Kundentyp zu bauen (Einkäufer, Chef, der nur auf den Preis schaut, Kunde, der „intern“ machen will).
