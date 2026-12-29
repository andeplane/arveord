# Arveord

[Åpne Arveord](https://andeplane.github.io/arveord/) · [Bla i alle 48 sidene](https://andeplane.github.io/arveord/utgave.html) · [Last ned PDF](https://andeplane.github.io/arveord/familieboka.pdf)

Personlig slektsbok, slektstre og familiearkiv. Prosjektdata lagres lokalt i fanen. Ingen betalinger, e-postutsending eller fysiske ordrer utføres.

## Lokal utvikling

GitHub Pages viser innholdet fra roten av `gh-pages`. Lag endringer i `docs/` på `main`. Vanlig HTML, CSS og JavaScript uten byggetrinn. Start en lokal server fra repoet og åpne <http://127.0.0.1:8080/>.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Se [kampanjemotivene](annonser/). DM Sans og Source Serif 4 ligger under docs/assets med OFL-lisenser. Oppbevar virkelige kundeopplysninger, ordre, kildefiler, tilgangsnøkler og interne kalkyler utenfor dette offentlige repoet.

## Utgaver og publisering

Prøveboka og [familiearkivet](https://andeplane.github.io/arveord/familie.html) bruker den samme boka på 48 sider. Eldre lenker til `bok.html` åpner riktig avsnitt i `utgave.html`. Trykkverktøyet oppdaterer både `familieboka.pdf` og det gamle filnavnet `provebok.pdf` fra samme utgave.

Bruk Python 3, Playwright og Chromium. Kjør `python3 verktoy/trykk.py` når bok, omslag eller annonser endres. Kjør `python3 verktoy/test.py` for å teste lokalt. Lag en commit på main og kjør `python3 verktoy/publiser.py`. Det publiserer main og oppdaterer gh-pages med nøyaktig innhold fra docs. GitHub Pages bygger automatisk fra gh-pages. Bruk `python3 verktoy/test.py https://andeplane.github.io/arveord/` for å teste nettversjonen.

## Finn et slektstre

Åpne repoet i Codex og skriv `$slektstre Finn anene mine. Spør meg om det du trenger først.` Du kan også be om bare morssiden eller et annet antall ledd. [Skillen](.agents/skills/slektstre/SKILL.md) følger som standard begge sider fem generasjoner opp. Den skiller mellom det familien forteller, dokumenterte foreldreledd og spor som må undersøkes.

[Dataformatet](.agents/skills/slektstre/references/tre-og-kilder.md) brukes til å lage en lokal, interaktiv anetavle med kildehenvisninger. Kjør testene med `python3 .agents/skills/slektstre/scripts/test_lag_tre.py`. Hold persondata og resultatfiler utenfor repoet.

## Aviser

[Avskriftene](docs/aviser.js) brukes både i leseren og i [satsfilen](verktoy/avis.html). Kjør `python3 verktoy/trykk.py` for å bygge utklipp, omslag, annonser og PDF-en i riktig rekkefølge. Til avishodet fra 1926 brukes UnifrakturMaguntia med [OFL-lisens](verktoy/fraktur-OFL.txt).
