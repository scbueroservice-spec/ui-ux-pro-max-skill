#!/usr/bin/env python3
"""Pipeline-Briefing aus einem CSV-Export des Google Sheets.

Beispiel:
  python3 pipeline.py pipeline.csv --heute 27.11.2026
  python3 pipeline.py pipeline.csv --heute 2026-11-27 --eingeschlafen 10

Gibt JSON aus: heute_zuerst, ueberfaellig, heute_faellig, eingeschlafen,
offen_ohne_termin, wert_offen, wert_gewichtet, stufen und hinweise.
Liest Komma- und Semikolon-CSV, Daten als TT.MM.JJJJ oder JJJJ-MM-TT,
Beträge wie 4900, 4.900 oder 4.900,00 €.
"""
import argparse
import csv
import io
import json
import re
import sys
from datetime import date, datetime

STUFEN = ["Neu", "Kontaktiert", "Gespräch", "Angebot", "Verhandlung", "Gewonnen", "Verloren"]
GEWICHT = {"Neu": 0.05, "Kontaktiert": 0.1, "Gespräch": 0.25, "Angebot": 0.5, "Verhandlung": 0.75}
AKTIV = set(GEWICHT)

p = argparse.ArgumentParser()
p.add_argument("datei", help="CSV-Datei, '-' für Standardeingabe")
p.add_argument("--heute", help="Datum, Standard: heute")
p.add_argument("--eingeschlafen", type=int, default=10, help="Tage ohne Kontakt, ab denen ein aktiver Kontakt als eingeschlafen gilt")
p.add_argument("--max", type=int, default=3, help="Anzahl für heute_zuerst")
a = p.parse_args()


def datum(s):
    s = (s or "").strip()
    if not s:
        return None
    for f in ("%d.%m.%Y", "%Y-%m-%d", "%d.%m.%y", "%d/%m/%Y"):
        try:
            return datetime.strptime(s, f).date()
        except ValueError:
            pass
    return "ungueltig"


def betrag(s):
    s = re.sub(r"[^\d,.\-]", "", (s or ""))
    if not s:
        return 0.0
    if "," in s:
        s = s.replace(".", "").replace(",", ".")
    elif re.fullmatch(r"-?\d{1,3}(\.\d{3})+", s):
        s = s.replace(".", "")
    try:
        return float(s)
    except ValueError:
        return 0.0


def stufe(s):
    s = (s or "").strip()
    for st in STUFEN:
        if s.lower() == st.lower() or (st == "Gespräch" and s.lower() == "gespraech"):
            return st
    return s


roh = sys.stdin.read() if a.datei == "-" else open(a.datei, encoding="utf-8-sig").read()
trenner = ";" if roh.split("\n", 1)[0].count(";") > roh.split("\n", 1)[0].count(",") else ","
zeilen = list(csv.DictReader(io.StringIO(roh), delimiter=trenner))
zeilen = [{(k or "").strip(): (v or "").strip() for k, v in z.items()} for z in zeilen]

heute = datum(a.heute) if a.heute else date.today()
if heute in (None, "ungueltig"):
    sys.exit("--heute nicht lesbar, bitte TT.MM.JJJJ")

hinweise = []
fehlend = [s for s in ["Firma", "Stufe", "Wert", "Letzter Kontakt", "Nächster Schritt", "Fällig am"] if zeilen and s not in zeilen[0]]
if fehlend:
    hinweise.append("Spalten fehlen: " + ", ".join(fehlend))

kontakte = []
for nr, z in enumerate(zeilen, start=2):
    if not z.get("Firma"):
        continue
    st = stufe(z.get("Stufe"))
    if st not in STUFEN:
        hinweise.append(f"Zeile {nr} ({z['Firma']}): Stufe '{z.get('Stufe')}' unbekannt")
    letzter, faellig = datum(z.get("Letzter Kontakt")), datum(z.get("Fällig am"))
    for name, d in (("Letzter Kontakt", letzter), ("Fällig am", faellig)):
        if d == "ungueltig":
            hinweise.append(f"Zeile {nr} ({z['Firma']}): {name} nicht lesbar")
    letzter = None if letzter == "ungueltig" else letzter
    faellig = None if faellig == "ungueltig" else faellig
    kontakte.append({
        "zeile": nr,
        "firma": z["Firma"],
        "ansprechpartner": z.get("Ansprechpartner", ""),
        "kontakt": z.get("Kontakt", ""),
        "stufe": st,
        "wert": betrag(z.get("Wert")),
        "letzter_kontakt": letzter.strftime("%d.%m.%Y") if letzter else "",
        "tage_seit_kontakt": (heute - letzter).days if letzter else None,
        "naechster_schritt": z.get("Nächster Schritt", ""),
        "faellig_am": faellig.strftime("%d.%m.%Y") if faellig else "",
        "tage_ueberfaellig": (heute - faellig).days if faellig and faellig < heute else 0,
        "notizen": z.get("Notizen", ""),
        "_faellig": faellig,
    })

aktiv = [k for k in kontakte if k["stufe"] in AKTIV]
ueberfaellig = [k for k in aktiv if k["_faellig"] and k["_faellig"] < heute]
heute_faellig = [k for k in aktiv if k["_faellig"] == heute]
eingeschlafen = [k for k in aktiv if k["tage_seit_kontakt"] is not None and k["tage_seit_kontakt"] > a.eingeschlafen
                 and k not in ueberfaellig and k not in heute_faellig]
ohne_termin = [k for k in aktiv if not k["_faellig"]]

rang = {s: i for i, s in enumerate(STUFEN)}
sortiere = lambda k: (-rang.get(k["stufe"], 0), -k["wert"])
heute_zuerst = sorted(ueberfaellig, key=sortiere) + sorted(heute_faellig, key=sortiere)


def aus(liste):
    return [{k: v for k, v in x.items() if not k.startswith("_")} for x in liste]


print(json.dumps({
    "heute": heute.strftime("%d.%m.%Y"),
    "heute_zuerst": aus(heute_zuerst[: a.max]),
    "ueberfaellig": aus(sorted(ueberfaellig, key=lambda k: -k["tage_ueberfaellig"])),
    "heute_faellig": aus(heute_faellig),
    "eingeschlafen": aus(sorted(eingeschlafen, key=lambda k: -k["tage_seit_kontakt"])),
    "offen_ohne_termin": aus(ohne_termin),
    "wert_offen": round(sum(k["wert"] for k in aktiv), 2),
    "wert_gewichtet": round(sum(k["wert"] * GEWICHT[k["stufe"]] for k in aktiv), 2),
    "angebote_offen": sum(1 for k in aktiv if k["stufe"] == "Angebot"),
    "stufen": {s: sum(1 for k in kontakte if k["stufe"] == s) for s in STUFEN},
    "gewichtung": GEWICHT,
    "hinweise": hinweise,
}, ensure_ascii=False, indent=2))
