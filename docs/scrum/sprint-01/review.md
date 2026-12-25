# Sprint 1: review en demo

**Sprintdoel gehaald?** Gebouwd en getest: ja. Definitief na akkoord van Chris en livegang. · **Opgeleverd:** 15 van 15 punten in `REVIEW`

| Story | Resultaat | Bewijs | Oordeel Chris |
|---|---|---|---|
| K-01 Automatische tests (5) | `npm test`, werkstroom op GitHub, poort voor livegang, demo-script | `tests/e2e/`, `.github/workflows/tests.yml` | open |
| K-02 Leesbaar (5) | WCAG AA-fouten van 10 pagina's naar 0, kaartknop zichtbaar, bladmuzieklijst werkt met schermlezer | demo 1 t/m 4 | open |
| K-03 Vindbaar (3) | Sitemap, robots, vaste webadressen, besloten pagina's uit zoekresultaten, tikfout weg | demo 5 | open |
| K-04 Actueel (2) | Kerstconcert bij de terugblik, kaartbanner volgt vanzelf de concertlijst, overal "je" | demo 6 en 7 | open |

## Testresultaat

- 117 controles geslaagd, 0 mislukt. 36 bewust overgeslagen: gelijk op elk scherm, of alleen voor de telefoon.
- 543 interne verwijzingen en 120 bladmuziek- en audiobestanden in orde.
- De eerste run op GitHub vond een fout die lokaal niet opviel: bij een breder lettertype schoof de downloadknop over het pijltje. Opgelost, en de test controleert dit nu ook lokaal.

## Demo

`npm run build`, daarna `npm run demo -- sprint-01 --live`. Schermafbeeldingen en filmpjes staan in [`demo/`](demo/).

## Niet getest

- Echte aankomst van mail uit het contactformulier. De verzending is onderschept.
- De echte wachtwoorden van de leden- en bestuurspagina. Er is een testwachtwoord gebruikt.
- Hoe een pdf eruitziet in de pagina, en andere browsers dan Chromium.

## Gevraagde besluiten

1. Per story: goedgekeurd of niet.
2. Mag het live?
3. Doel voor sprint 2. Voorstel: leden en bezoekers vinden sneller wat ze zoeken (K-05, K-06, K-07, K-08, samen 9 punten).
