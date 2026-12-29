#!/usr/bin/env python3
"""Valider slektsdata og lag en frittstående anetavle."""
import argparse
import json
from html import escape
from pathlib import Path
from urllib.parse import urlsplit


def krev(vilkar, melding):
    if not vilkar:
        raise ValueError(melding)


def tekst(obj, felt):
    verdi = obj.get(felt)
    krev(isinstance(verdi, str) and verdi.strip(), f"Mangler tekst i {felt}")
    return verdi


def liste(obj, felt):
    verdi = obj.get(felt, [])
    krev(isinstance(verdi, list), f"{felt} må være en liste")
    return verdi


def indeks(data, felt):
    resultat = {}
    for rad in liste(data, felt):
        krev(isinstance(rad, dict), f"Ugyldig oppføring i {felt}")
        nr = tekst(rad, "id")
        krev(nr not in resultat, f"Duplikat i {felt} med ID {nr}")
        resultat[nr] = rad
    return resultat


def valider(data):
    krev(isinstance(data, dict), "Forventet et JSON-objekt")
    personer = indeks(data, "personer")
    kilder = indeks(data, "kilder")
    krev(tekst(data, "start") in personer, "Ukjent startperson")
    n = data.get("generasjoner", 5)
    krev(type(n) is int and 0 <= n <= 100, "Generasjoner må være et heltall fra 0 til 100")
    krev(data.get("gren", "begge") in ("begge", "mor", "far"), "Ukjent gren")
    for nr, kilde in kilder.items():
        krev(tekst(kilde, "type") in ("familie", "arkiv", "avis", "litteratur"),
             f"Ukjent kildetype for {nr}")
        tekst(kilde, "referanse")
        tekst(kilde, "funn")
        if "lest" in kilde:
            tekst(kilde, "lest")
        if "lenke" in kilde:
            url = tekst(kilde, "lenke")
            deler = urlsplit(url)
            krev(deler.scheme in ("https", "http") and deler.hostname and
                 not any(c.isspace() or ord(c) < 32 or c == chr(92) for c in url),
                 f"Ugyldig lenke i {nr}. Bruk http eller https.")

    def typer(rad):
        refs = liste(rad, "kilder")
        for ref in refs:
            krev(isinstance(ref, str) and ref in kilder, f"Ukjent kilde {ref}")
        krev(len(refs) == len(set(refs)), "Samme kilde er oppført flere ganger")
        return {kilder[ref]["type"] for ref in refs}

    for nr, person in personer.items():
        tekst(person, "navn")
        for felt in ("liv", "sted", "notat"):
            if felt in person:
                tekst(person, felt)
        typer(person)
        foreldre = set()
        for rolle in ("mor", "far"):
            ledd = person.get(rolle)
            if ledd is None:
                continue
            krev(isinstance(ledd, dict), f"Ugyldig {rolle} for {nr}")
            annen = tekst(ledd, "id")
            krev(annen in personer, f"Ukjent forelder {annen} for {nr}")
            krev(annen not in foreldre, f"Samme mor og far for {nr}")
            foreldre.add(annen)
            status = tekst(ledd, "status")
            grunnlag = typer(ledd)
            if status == "dokumentert":
                krev(grunnlag - {"familie"}, f"Dokumentert {rolle} for {nr} mangler uavhengig kilde")
            elif status == "familie":
                krev("familie" in grunnlag, f"Mangler familiekilde for {rolle} til {nr}")
            else:
                raise ValueError(f"Ukjent status for {rolle} til {nr}. Før usikre ledd i spor.")
    for spor in liste(data, "spor"):
        krev(isinstance(spor, dict) and tekst(spor, "person") in personer, "Ukjent person i spor")
        tekst(spor, "sporsmal")
        tekst(spor, "neste")

    ferdig, sti = set(), set()

    def besok(nr):
        if nr in ferdig:
            return
        krev(nr not in sti, f"Syklus i slektstreet ved {nr}")
        sti.add(nr)
        for rolle in ("mor", "far"):
            if personer[nr].get(rolle):
                besok(personer[nr][rolle]["id"])
        sti.remove(nr)
        ferdig.add(nr)

    for nr in personer:
        besok(nr)
    return personer, kilder


STIL = """
*{box-sizing:border-box}body{margin:0;background:#f7f3eb;color:#322332;font:1rem/1.55 system-ui,sans-serif}
main{max-width:54rem;margin:auto;padding:2rem 1rem 5rem;overflow-wrap:anywhere}
h1,h2,.kort strong{font:normal 2rem/1.15 Georgia,serif}h1{font-size:clamp(2.3rem,7vw,4rem);margin:.6rem 0}
h2{margin:2rem 0 1rem}p{margin:.35rem 0}small,.merke{font-size:.86rem;color:#6d4c35}
.merke{letter-spacing:.13em;text-transform:uppercase;font-weight:700}
a,button{color:#145e53;text-underline-offset:.2em}
button{border:1px solid;border-radius:2rem;background:transparent;font:inherit;padding:.55rem 1rem;margin:0 .2rem .65rem 0}
button,summary{cursor:pointer}summary.kort{display:list-item;list-style-position:inside} .kort strong{font-size:1.35rem}.kort>span,.kort>strong{display:block}.kort>small{display:inline}
.kort{display:block;background:#fffdf9;border:1px solid #d9cebf;border-radius:.55rem;margin:.7rem 0;padding:.75rem 1rem;break-inside:avoid}
.fakta{color:#485b53;font-size:.95rem}
section{padding-left:clamp(.55rem,2vw,1.3rem);border-left:2px solid #c6b299;margin-left:.35rem}
table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:.45rem .15rem;border-bottom:1px solid #d9cebf}
li{margin:.9rem 0;break-inside:avoid}ol{padding-left:1.6rem}li:target{background:#ffecb8}
@media(max-width:520px){main{padding:1rem .65rem}.kort{padding:.7rem}section{margin-left:.1rem;padding-left:.45rem}table{font-size:.9rem}}
@media print{body{background:white}main{padding:0}button{display:none}section{padding-left:.8rem}summary.kort{list-style:none}a{color:inherit}li a:after{content:' (' attr(href) ')'}}
"""
SKRIPT = """
const grener=[...document.querySelectorAll('details')];
function vis(apen){grener.forEach(g=>g.open=apen)}
let lagret=[];
addEventListener('beforeprint',()=>{lagret=grener.map(g=>g.open);vis(true)});
addEventListener('afterprint',()=>grener.forEach((g,i)=>g.open=lagret[i]));
"""


def bygg(data):
    personer, kilder = valider(data)
    start = data["start"]
    dybde = data.get("generasjoner", 5)
    gren = data.get("gren", "begge")
    sider = {"begge": "Begge sider", "mor": "Morssiden", "far": "Farssiden"}
    kjent = [0] * (dybde + 1)
    unike, brukte = set(), {}

    def sitater(rad):
        lenker = []
        for ref in rad.get("kilder", []):
            nr = brukte.setdefault(ref, len(brukte) + 1)
            lenker.append(f'<a href="#k{nr}" aria-label="Kilde {nr}">[{nr}]</a>')
        return " ".join(lenker)

    def kort(nr, nivaa, rolle="Startperson", ledd=None, forrige=None):
        person = personer[nr]
        kjent[nivaa] += 1
        krev(sum(kjent) <= 25000, "Mer enn 25 000 plasser. Del opp i mindre grener.")
        unike.add(nr)
        merke = rolle
        if ledd:
            status = "Dokumentert" if ledd["status"] == "dokumentert" else "Opplyst av familien"
            merke += f" · {status} {sitater(ledd)}"
        navn = escape(person["navn"])
        fakta = " · ".join(escape(person[f]) for f in ("liv", "sted") if f in person)
        notat = escape(person.get("notat", ""))
        html = (f'<small>{merke}</small><strong>{navn}</strong>'
                f'<span class="fakta">{fakta}</span><span>{notat} {sitater(person)}</span>')
        if nivaa == dybde:
            return f'<article class="kort">{html}</article>'
        linjer = (gren,) if not nivaa and gren != "begge" else ("mor", "far")
        barn = []
        for side in linjer:
            forelder = person.get(side)
            if forelder:
                slektsord = side.title()
                if nivaa == 1:
                    slektsord = (forrige + side).title()
                elif 2 <= nivaa <= 4:
                    slektsord = ("tipp" * (nivaa - 2) + "olde" + side).title()
                elif nivaa >= 5:
                    slektsord = f"{nivaa - 2} × tippolde{side}"
                rolle = f"{slektsord} · {side} til {navn}" if nivaa else slektsord
                barn.append(kort(forelder["id"], nivaa + 1, rolle, forelder, side))
            else:
                barn.append(f'<p><small>{side.title()} til {navn} er ikke registrert.</small></p>')
        return ('<details open><summary class="kort">' + html +
                '</summary><section>' + ''.join(barn) + '</section></details>')

    tre = kort(start, 0)
    navn = escape(personer[start]["navn"])
    ledd = ["Startperson", "Foreldre", "Besteforeldre", "Oldeforeldre", "Tippoldeforeldre", "Tipptippoldeforeldre"]
    oversikt = []
    for i, antall in enumerate(kjent):
        tittel = ledd[i] if i < len(ledd) else f"Generasjon {i}"
        maks = 2 ** max(0, i - int(gren != "begge"))
        oversikt.append(f'<tr><td>{i} · {tittel}</td><td>{antall} av {maks}</td></tr>')
    spor = []
    for s in data.get("spor", []):
        if s["person"] in unike:
            hvem = escape(personer[s["person"]]["navn"])
            spor.append(f'<li><strong>{hvem}</strong> · {escape(s["sporsmal"])}<p>{escape(s["neste"])}</p></li>')
    referanser = []
    for ref, nr in brukte.items():
        k = kilder[ref]
        navn_kilde = escape(k["referanse"])
        if k.get("lenke"):
            navn_kilde = f'<a href="{escape(k["lenke"])}" rel="noreferrer">{navn_kilde}</a>'
        lest = ' · Lest ' + escape(k["lest"]) if k.get("lest") else ''
        referanser.append(f'<li id="k{nr}">{navn_kilde}<p>{escape(k["funn"])}</p><small>{k["type"].title()}{lest}</small></li>')
    return f'''<!doctype html>
<html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Slektstreet til {navn}</title><style>{STIL}</style></head><body><main>
<div class="merke">Arveord · {sider[gren]}</div><h1>{navn}</h1>
<p>Unike personer med startpersonen · {len(unike)}<br>Kjente aneplasser · {sum(kjent)-1}</p>
<h2>Generasjoner</h2><table><thead><tr><th>Ledd</th><th>Kjente plasser</th></tr></thead>
<tbody>{''.join(oversikt)}</tbody></table>
<h2 id="tre">Slektstre</h2>
<button onclick="vis(true)">Vis alle</button><button onclick="vis(false)">Fold sammen</button>
<button onclick="print()">Skriv ut</button>
<p>Trykk på et navn for å vise eller skjule foreldrene. Tallene viser til kildene.</p>
{tre}
{'<h2>Åpne spørsmål</h2><ol>' + ''.join(spor) + '</ol>' if spor else ''}
<h2>Kilder</h2><ol>{''.join(referanser)}</ol><a href="#tre">Tilbake til treet ↑</a>
</main><script>{SKRIPT}</script></body></html>
'''


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("data", type=Path)
    cli.add_argument("utfil", type=Path)
    args = cli.parse_args()
    try:
        krev(args.data.resolve() != args.utfil.resolve(), "Velg en annen utfil enn datafilen")
        html = bygg(json.loads(args.data.read_text(encoding="utf-8")))
        args.utfil.write_text(html, encoding="utf-8")
    except (ValueError, OSError, RecursionError) as feil:
        cli.error(str(feil))


if __name__ == "__main__":
    main()
