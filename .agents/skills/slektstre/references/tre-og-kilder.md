# Tre og kilder

Opprett en privat mappe utenfor repoet for hvert slektstre. Lagre `tre.json` som UTF-8. Kjør fra mappen som inneholder `SKILL.md`.

```sh
python3 scripts/lag_tre.py /sti/til/tre.json /sti/til/slektstre.html
```

Python 3 klarer dette uten ekstra pakker. Åpne HTML-filen i en nettleser, brett ut grenene og følg kildenumrene. Treet fungerer uten nett. Eksterne kildelenker trenger nettilgang. Ved utskrift brettes alle grenene ut.

## Eksempel på formatet

Bytt ut eksempeldataene med det familien har fortalt og det du har kontrollert. Bruk egne, stabile ID-er for personer og kilder.

```json
{
  "start": "p1",
  "generasjoner": 5,
  "gren": "begge",
  "personer": [
    {
      "id": "p1", "navn": "Meg",
      "mor": {"id": "p2", "status": "familie", "kilder": ["k1"]}
    },
    {
      "id": "p2", "navn": "Kari Bakken", "liv": "født 1910",
      "sted": "Vika", "notat": "Ført som Kari ved dåpen.", "kilder": ["k2"],
      "far": {"id": "p3", "status": "dokumentert", "kilder": ["k2"]}
    },
    {"id": "p3", "navn": "Jon Bakken"}
  ],
  "kilder": [
    {
      "id": "k1", "type": "familie", "referanse": "Samtale med startpersonen",
      "funn": "Oppgir Kari Bakken som mor."
    },
    {
      "id": "k2", "type": "arkiv", "referanse": "Vika kirkebok, fødte 1910, side 4, nr. 8",
      "funn": "Kari ble født i Vika i 1910. Jon Bakken står som far."
    }
  ],
  "spor": [
    {"person": "p3", "sporsmal": "Hvor ble Jon født?", "neste": "Slå opp vielsen og kontroller fødestedet mot dåpen."}
  ]
}
```

## Fyll ut og kontroller

- `start` er personens ID som tekst. `generasjoner` er antall foreldreledd fra startpersonen, normalt 5. `gren` er `begge`, `mor` eller `far`. Valget gjelder første ledd. Hver kjent ane får sin plass langs hver vei til startpersonen. Én og samme person skal bare ha én ID.
- Alle i `personer` skal ha `id` og `navn`. Legg til `liv`, `sted` og `notat` som tekst der det finnes opplysninger. Bruk `kilder` på personen for biografiske fakta. Oppgi eventuelle adoptiv- eller fosterforhold i notatet hos barnet.
- Oppgi hver kjent `mor` og `far` med forelderens ID, status og egne kilde-ID-er for **selve forbindelsen**. `familie` krever en familiekilde. `dokumentert` krever minst én kontrollert kilde av en annen type. Utelat ukjente ledd. Før mulige kandidater i `spor` med `person`, `sporsmal` og `neste`.
- Hver kilde trenger `id`, `type` (`familie`, `arkiv`, `avis` eller `litteratur`), `referanse` som lar leseren finne stedet i materialet, og `funn` som gjengir det relevante innholdet. Legg til `lenke` med en kontrollert HTTP- eller HTTPS-adresse og `lest` med dato i formatet ÅÅÅÅ-MM-DD når det passer.
- Skriptet sjekker blant annet ID-er, sirkler og kildehenvisninger. Les selv originalene og verifiser slektskapet. Bare personer i valgt tre, deres spor og siterte kilder blir vist. Sjekk innholdet i de siterte kildene før du deler en avgrenset utgave. JSON-filen kan inneholde flere opplysninger enn den synlige tavlen.
- Skriptet støtter 0–100 ledd og opptil 25 000 viste personplasser per fil. Del større trær i grener. Ved feil, rett datafilen og kjør på nytt.
