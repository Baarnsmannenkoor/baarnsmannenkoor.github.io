# Sprint 1: planning

**Datum:** 25 december 2026 · **Branch:** `sprint/1`

**Sprintdoel:** iedereen kan de site lezen, gebruiken en vinden, en automatische tests bewaken dat.

De keuze komt uit een meting van de site zoals die nu live staat: 99 controles op telefoon, tablet en desktop. Alle 10 pagina's zakten voor de toegankelijkheidsnorm WCAG 2.1 AA.

## Gekozen stories (15 punten)

### K-01: elke wijziging wordt automatisch getest (5)
**Acceptatiecriteria**
1. `npm test` controleert alle pagina's op drie schermformaten, plus menu, agenda, contactformulier, beide inlogpagina's, fotogalerij en video's.
2. De tests versturen geen mail en gebruiken geen echte wachtwoorden.
3. Een mislukte test houdt een livegang tegen.

**Taken**
- [x] Browsertests en linkcontrole
- [x] Werkstroom op GitHub, ook voor `sprint/`-branches
- [x] Demo-script

### K-02: alle tekst en knoppen zijn leesbaar (5)
**Acceptatiecriteria**
1. Geen WCAG 2.1 A/AA-fouten volgens axe, op geen enkele pagina, ook na inloggen.
2. De knop "Bekijk in Google Maps" op Contact is zichtbaar (nu donkerblauw op donkerblauw).
3. De huisstijl (blauw en goud) blijft herkenbaar.

**Taken**
- [x] Kleuren voor tekst aanpassen in `Layout.astro`
- [x] Voettekst, jaartallen bij video's, kaartblok
- [x] Knoppen en links waarvan de voorleestekst niet klopt met de zichtbare tekst

### K-03: het koor is goed te vinden (3)
**Acceptatiecriteria**
1. Er is een `sitemap.xml` met alle openbare pagina's en een `robots.txt` die ernaar verwijst.
2. Elke openbare pagina heeft een vast webadres (canonical) voor Google en voor gedeelde links.
3. Leden- en bestuurspagina staan niet in zoekresultaten.
4. "mannenkooor" in de omschrijving voor Google is verbeterd.

**Taken**
- [x] Sitemap, robots, canonical, noindex
- [x] Tikfout

### K-04: geen verouderde teksten na Kerst (2)
**Acceptatiecriteria**
1. De verlopen kaartverkoop voor het kerstconcert staat niet meer in de homepage.
2. "Eerdere concerten" noemt het kerstconcert van 20 december 2026.
3. De ledenpagina noemt het kerstconcert niet meer "komend".
4. De aanspreekvorm is overal "je".

**Taken**
- [x] Teksten en banner

## Risico's en afspraken

- Er gaat niets live voordat Chris de demo heeft goedgekeurd.
- De geschiedenis op GitHub is herschreven. Daarom werken we vanaf `origin/main` en niet vanaf de oude lokale `main`.

## Niet in deze sprint

Alles met status "wacht" op de backlog, vooral de bronvermelding bij citaten (K-11) en de ledenbestanden (K-12).
