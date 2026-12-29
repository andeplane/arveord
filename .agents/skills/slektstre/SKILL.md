---
name: slektstre
description: Finn forfedrene til en person i Norge og lag et kildebelagt slektstre. Bruk når noen vil undersøke slekt, finne foreldre eller besteforeldre, følge en familiegren bakover, bygge et anetre eller undersøke grunnlaget for en Arveord-bok. Intervju brukeren kort og følg normalt begge foreldres linjer fem generasjoner opp.
---

# Finn slektstreet

Arbeid på norsk bokmål hvis brukeren ikke ber om et annet språk. Gjør selve oppslagene, vis treet og forklar hva kildene forteller.

## Begynn med det familien vet

Les først samtalen og materialet som følger oppdraget. Trekk ut navn, rettelser, steder, slektsledd og usikkerhet. Bruk siste rettelse. Unngå å spørre om igjen. Har du en entydig startperson med en kjent vei til åpne kilder, start letingen med en gang.

Be ellers om det som mangler i én kort melding. Tilpass spørsmålene. Det er greit å svare i stikkord og hoppe over ukjente felt.

> Hvem vil du starte med? Fortell gjerne omtrent når og hvor personen ble født eller vokste opp.
> Hva husker du om foreldrene og besteforeldrene? Navn før og etter giftermål, gårder, steder og omtrentlige år er særlig nyttige.
> Har du et bilde med tekst på baksiden, en dødsannonse, et slektstre eller en historie vi kan begynne med?
>
> Jeg følger begge sider fem generasjoner bakover med mindre du vil prioritere én gren eller en annen dybde.

Hvis en nålevende person ønsker å være anonym, bruk «Meg» og begynn søkene med en kjent avdød slektning. Be aldri om fødselsnummer. Ikke krev at brukeren fyller ut en hel anetavle. Ved flere mulige personer, spør konkret etter det ene kjennetegnet som best skiller dem. Arbeid videre med de øvrige grenene mens du venter.

## Avgrens og undersøk

1. Startpersonen er nivå 0. Standard er fem **foreldreledd**. Foreldre er 1, besteforeldre 2, oldeforeldre 3, tippoldeforeldre 4 og tipptippoldeforeldre 5. Det gir opptil 62 aneplasser i tillegg til startpersonen. Tell unike personer separat. Følg begge foreldrene for hver person. Velger brukeren morssiden eller farssiden, avgrens første ledd og følg begge linjer derfra.
2. Lag en kø med ett spørsmål per ukjent forelder. Jobb fra kjent til ukjent, én generasjon om gangen. Bruk separate arbeidsøkter for uavhengige grener om det hjelper. Behold én felles oversikt med stabile person- og kilde-ID-er.
3. Les [Norske kilder](references/norske-kilder.md) før arkivsøk. Finn først en kilde der forelder og barn står sammen. Søk deretter etter forelderen som barn. Bind de to identitetene sammen med andre kjennetegn og sjekk om navnesøsken kan passe. Ta med yrke, flytting, gårdsnavn og små hendelser når kilden gir grunnlag for det.
4. Dokumenter **hvert foreldreledd** uavhengig av fakta om personene. Bruk `dokumentert` når en kontrollert kilde navngir relasjonen og identiteten holder. Bruk `familie` for en uttrykkelig opplysning fra familien inntil uavhengig bekreftelse. Vis den forskjellen også ved senere ledd. Før hypoteser, konkurrerende kandidater og uavklarte motstridende funn i sporlisten. Ikke bygg videre på en gjetning.
5. Hold biologiske foreldre, steforeldre, adoptivforeldre og fosterforeldre fra hverandre. Spør hvilken gren brukeren ønsker når det har betydning. Oppgi typen relasjon tydelig. En ny ektefelle, en fadder eller en annen voksen i husstanden er ikke i seg selv bevis for foreldreskap.
6. Før søkelogg per gren med kilder, søkevarianter, årsspenn, hva du faktisk har lest og neste konkrete oppslag. Stopp en gren ved ønsket dybde eller ved en uløst identitet etter relevante alternative søk. Fortsett med resten. Hvis arkivtilgang mangler, angi presist hva som gjenstår og bruk tilgjengelig materiale.

## Lever et tre som kan kontrolleres

- Lag datafilen som beskrevet i [Tre og kilder](references/tre-og-kilder.md). Kjør `python3 scripts/lag_tre.py /sti/til/tre.json /sti/til/slektstre.html` fra mappen til denne skillen. Kontroller treet, kildehenvisningene og plasseringen av begge foreldre. Verktøyet lager en lokal, mobilvennlig fil som kan åpnes uten nett. Det utfører ingen arkivsøk.
- Lever treet og datafilen privat sammen med en kort fortelling om de best dokumenterte funnene. Vis dekningen per generasjon, kildehenvisninger ved hvert ledd, hvilke opplysninger som kommer fra familien og konkrete neste spørsmål. Hvis filverktøy mangler, vis det samme som en innrykket anetavle med nummererte kilder i svaret.
- Lagre forskningsdata utenfor det offentlige repoet. Del en egen skjermet utgave hvis mottakeren ber om offentlig deling. Ikke legg ut personopplysninger eller private dokumenter som del av et vanlig søkeoppdrag.
