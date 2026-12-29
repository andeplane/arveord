# Arveord

[Åpne Arveord](https://andeplane.github.io/arveord/) · [Bla i prøveboka](https://andeplane.github.io/arveord/bok.html) · [Last ned PDF](https://andeplane.github.io/arveord/provebok.pdf)

Personlig slektsbok, slektstre og familiearkiv. Prosjektdata lagres lokalt i fanen. Ingen betalinger, e-postutsending eller fysiske ordrer utføres.

## Lokal utvikling

GitHub Pages viser innholdet fra roten av `gh-pages`. Lag endringer i `docs/` på `main`. Vanlig HTML, CSS og JavaScript uten byggetrinn. Start en lokal server fra repoet og åpne <http://127.0.0.1:8080/>.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Kampanjemotivene i [annonser](annonser/) er utkast. DM Sans og Source Serif 4 ligger under docs/assets med OFL-lisenser. Oppbevar virkelige kundeopplysninger, ordre, kildefiler, tilgangsnøkler og interne kalkyler utenfor dette offentlige repoet.

## Utgaver og publisering

[Les alle 48 sider](https://andeplane.github.io/arveord/utgave.html) · [Familieboka i PDF](https://andeplane.github.io/arveord/familieboka.pdf) · [Familiearkiv](https://andeplane.github.io/arveord/familie.html)

Bruk Python 3, Playwright og Chromium. Kjør `python3 verktoy/trykk.py` når bok, omslag eller annonser endres. Kjør `python3 verktoy/test.py` for å teste lokalt. Lag en commit på main og kjør `python3 verktoy/publiser.py`. Det publiserer main og oppdaterer gh-pages med nøyaktig innhold fra docs. GitHub Pages bygger automatisk fra gh-pages. Bruk `python3 verktoy/test.py https://andeplane.github.io/arveord/` for å teste nettversjonen.
