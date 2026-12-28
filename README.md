# evi Blog: Texte und Bilder

Hier liegen die Artikel für [evi-health.eu/blog](https://www.evi-health.eu/blog).
Du kannst alles direkt auf github.com machen, ohne Programm auf dem Rechner.

> **Dieses Repository ist öffentlich.** Auch Entwürfe und Notizen kann hier
> jeder lesen. Nichts Vertrauliches hineinschreiben.

## Neuer Artikel

1. [`artikel/_vorlage.md`](artikel/_vorlage.md) öffnen und den Inhalt kopieren
   (Symbol mit den zwei Blättern).
2. Ordner `artikel` öffnen, dann **Add file → Create new file**.
3. Als Dateinamen die Adresse eintippen, z. B. `besser-schlafen.md` wird zu
   `evi-health.eu/blog/besser-schlafen`. Nur Kleinbuchstaben, Zahlen und
   Bindestriche, keine Umlaute.
4. Vorlage einfügen, Kopf ausfüllen, Text schreiben, `entwurf: ja` löschen.
5. **Commit changes** → „Commit directly to the main branch“.

## Artikel ändern oder entfernen

Datei öffnen, auf den **Stift** klicken, ändern, **Commit changes**. Entfernen
geht über die drei Punkte oben rechts, **Delete file**. Wer die Adresse eines
Artikels ändert, macht alte Links ungültig.

## Was danach passiert

Unter dem Reiter **Actions** läuft die Prüfung.

- **Grüner Haken:** Die Website baut sich neu. Nach wenigen Minuten ist die
  Änderung online.
- **Rotes Kreuz:** Nichts wird veröffentlicht, die Website bleibt wie sie war.
  Auf den Lauf klicken: Dort steht, welche Datei welchen Fehler hat.

## Der Kopf

| Feld           | Pflicht | Bedeutung |
| -------------- | ------- | --------- |
| `titel`        | ja      | Überschrift |
| `beschreibung` | ja      | ein bis zwei Sätze, Anreißer und Suchmaschinentext |
| `kategorie`    | ja      | `arbeit`, `schlaf`, `gedanken`, `hilfe` oder `arbeitgeber` |
| `datum`        | ja      | `JJJJ-MM-TT`, neueste stehen vorne |
| `autor`        | nein    | ohne Angabe: evi Redaktion |
| `aufmacher`    | nein    | `ja` = groß oben in der Übersicht |
| `entwurf`      | nein    | `ja` = erscheint nicht auf der Website |
| `motiv`        | nein    | gezeichnetes Titelbild: `wellen`, `mond`, `knaeuel`, `weg`, `sprechen`, `akku`, `pause`, `stapel`, `haus`, `tuer` |
| `bild`         | nein    | eigenes Foto statt Motiv, z. B. `/bilder/blog/mein-foto.jpg` |

Die Lesezeit rechnet die Seite selbst aus.

## Der Text

- `## Überschrift` erscheint im Inhaltsverzeichnis, `### Zwischenüberschrift` nicht.
- `## Das Wichtigste in Kürze` mit einer Liste darunter wird zum farbigen Kasten.
- Listen mit `- ` oder `1. `, Zitate mit `> `, fett mit `**so**`, Links mit
  `[Wort](https://…)` oder `[Wort](/akute-hilfe)`.
- Bilder, Tabellen und HTML im Text gehen nicht.

## Fotos

Ordner `bilder` öffnen, **Add file → Upload files**. Nur Fotos verwenden, für
die evi die Rechte hat.

- **Titelbild eines Artikels:** Querformat, mindestens 1600 px breit. Im Kopf
  eintragen: `bild: /bilder/blog/dateiname.jpg`
- **Große Bilder bei den Kategorien:** Dateien `thema-arbeit.jpg`,
  `thema-schlaf.jpg`, `thema-gedanken.jpg`, `thema-hilfe.jpg`,
  `thema-arbeitgeber.jpg`, Hochformat, mindestens 900 px breit. Ohne Foto zeigt
  die Seite eine App-Ansicht.

## So klingt evi

- Warm, ruhig, klar. Kurze Sätze, Alltagssprache, keine Superlative.
- Einzelne Menschen duzen, Organisationen siezen.
- Gendern mit Doppelpunkt: Psychotherapeut:innen.
- „evi“ immer klein. evi ist eine Anlaufstelle, kein „KI-Begleiter“ oder „Chatbot“.
- Keine Diagnosen und keine Heilversprechen. Bei Krisenthemen den Weg zur
  akuten Hilfe nennen.
- Zahlen, Gesetze und Gesundheitsangaben mit Quelle.
- Keine echten Personen oder Fälle beschreiben, die erkennbar sind.

## Was hier nicht geht

Design, Aufbau der Seiten und neue Kategorien gehören zum Code der Website.
