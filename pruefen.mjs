// Prüft alle Artikel, bevor die Website neu gebaut wird.
// Dieselben Pflichtregeln wie in der Website (src/lib/blog/artikel.ts).
import { existsSync, readdirSync, readFileSync } from "node:fs";

const KATEGORIEN = ["arbeit", "schlaf", "gedanken", "hilfe", "arbeitgeber"];
const MOTIVE = ["wellen", "mond", "knaeuel", "weg", "sprechen", "akku", "pause", "stapel", "haus", "tuer"];

const fehler = [];
let anzahl = 0;

for (const datei of readdirSync("artikel")) {
  if (datei.startsWith("_") || datei.startsWith(".")) continue;
  const melden = (text) => fehler.push({ datei, text });

  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(datei)) {
    melden("Dateiname nur aus Kleinbuchstaben, Zahlen und Bindestrichen, mit .md am Ende");
    continue;
  }
  anzahl++;

  const roh = readFileSync(`artikel/${datei}`, "utf8").replace(/\r\n/g, "\n");
  const treffer = roh.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!treffer) {
    melden("Der Kopf zwischen den beiden --- fehlt oder ist unvollständig");
    continue;
  }

  const feld = {};
  for (const zeile of treffer[1].split("\n")) {
    const trenner = zeile.indexOf(":");
    if (trenner > 0) {
      feld[zeile.slice(0, trenner).trim()] = zeile.slice(trenner + 1).trim().replace(/^"(.*)"$/, "$1");
    }
  }

  for (const pflicht of ["titel", "beschreibung", "kategorie", "datum"]) {
    if (!feld[pflicht]) melden(`„${pflicht}“ fehlt`);
  }
  if (feld.kategorie && !KATEGORIEN.includes(feld.kategorie)) {
    melden(`Kategorie „${feld.kategorie}“ gibt es nicht (möglich: ${KATEGORIEN.join(", ")})`);
  }
  if (feld.datum) {
    const tag = new Date(`${feld.datum}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(feld.datum) || Number.isNaN(tag.getTime()) || !tag.toISOString().startsWith(feld.datum)) {
      melden(`Datum „${feld.datum}“ muss ein echter Tag als JJJJ-MM-TT sein`);
    }
  }
  if (feld.motiv && !MOTIVE.includes(feld.motiv)) {
    melden(`Motiv „${feld.motiv}“ gibt es nicht (möglich: ${MOTIVE.join(", ")})`);
  }
  if (feld.bild) {
    if (!feld.bild.startsWith("/bilder/blog/")) melden("„bild“ muss mit /bilder/blog/ beginnen");
    else if (!existsSync(feld.bild.replace("/bilder/blog/", "bilder/"))) {
      melden(`Das Bild „${feld.bild}“ liegt nicht im Ordner bilder (Groß- und Kleinschreibung zählt)`);
    }
  }
  if (!treffer[2].trim()) melden("Der Artikel hat keinen Text");
}

if (!anzahl) fehler.push({ datei: "", text: "Kein einziger Artikel im Ordner artikel" });

for (const { datei, text } of fehler) {
  console.log(`::error file=artikel/${datei}::${datei}: ${text}`);
}
if (fehler.length) process.exit(1);
console.log(`${anzahl} Artikel geprüft, alles in Ordnung.`);
