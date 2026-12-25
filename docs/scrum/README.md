# Zo werken we: scrum voor de koorsite

Dit is het vaste proces voor elke sprint. Claude start het met `/scrum-sprint` (zie `.claude/skills/scrum-sprint/SKILL.md`).

**Deze repo is openbaar.** Zet hier geen namen van leden, wachtwoorden, geldzaken of details van beveiligingstaken neer. Die staan op het bord in de besloten repo `koor-archief`.

## Rollen

| Rol | Wie | Doet |
|---|---|---|
| Product owner | Chris | Bepaalt de volgorde van de backlog, keurt stories goed of af in de demo, geeft akkoord voor livegang |
| Scrum master en ontwikkelteam | Claude | Bereidt voor, bouwt, test, houdt het logboek bij, geeft de demo |
| Belanghebbenden | Bestuur, leden, bezoekers | Leveren wensen en feiten aan, via Chris |

## Bestanden

| Onderdeel | Plek |
|---|---|
| Product backlog | [`BACKLOG.md`](BACKLOG.md) |
| Sprint: doel, planning, taken | `sprint-NN/planning.md` |
| Daily scrum | `sprint-NN/daily.md` |
| Sprint review en demo | `sprint-NN/review.md`, `sprint-NN/demo.mjs`, `sprint-NN/demo/` |
| Retrospective | `sprint-NN/retro.md` |
| Lege sjablonen | [`templates/`](templates/) |

## De sprint, stap voor stap

Een sprint is een afgebakend doel, geen vaste kalenderperiode. Een sprint eindigt met een demo.

1. **Refinement.** Nieuwe wensen en gevonden fouten komen op de backlog, met waarde, acceptatiecriteria en punten (1, 2, 3, 5, 8). Een story van 8 wordt gesplitst.
2. **Sprint planning.** Eén sprintdoel. Stories kiezen die klaar zijn voor de sprint (zie hieronder), opdelen in taken, vastleggen in `planning.md` en committen voordat het bouwen begint.
3. **Daily scrum.** Per werkdag of werksessie: gedaan, hierna, blokkades. Kort.
4. **Bouwen.** Op branch `sprint/N`, gemaakt vanaf `origin/main`. Eerst de test, dan de wijziging. Eén commit per story.
5. **Testen.** Alles uit de Definition of Done, op de volledige site.
6. **Sprint review.** Demo per story, met schermafbeeldingen en een begeleide browserdemo. Chris keurt elke story goed of af.
7. **Livegang.** Pas na akkoord: `sprint/N` naar `main`. Daarna de live site controleren.
8. **Retrospective.** Wat ging goed, wat niet, en hoogstens drie verbeteringen. Die gaan mee in de volgende planning.

## Klaar voor de sprint (Definition of Ready)

- De waarde voor bezoeker, lid of bestuur is duidelijk.
- De acceptatiecriteria zijn te testen.
- Alle benodigde teksten, bestanden en besluiten zijn er. Zo niet: status `WACHT`, met wie erop aan zet is.
- Hoogstens 5 punten.

## Klaar (Definition of Done)

- [ ] Voldoet aan alle acceptatiecriteria.
- [ ] Een automatische test dekt het gedrag.
- [ ] `npm run build` en `npm test` slagen: alle pagina's op telefoon, tablet en desktop.
- [ ] Met eigen ogen bekeken op de schermafbeeldingen.
- [ ] Getoond in de demo.
- [ ] Documentatie en backlog bijgewerkt.
- [ ] Goedgekeurd door Chris, live gezet en op de live site gecontroleerd.

Status op het bord: `TODO` → `BEZIG` → `REVIEW` (gebouwd en getest, wacht op Chris) → `KLAAR` (goedgekeurd en live). `WACHT` betekent: iemand anders is aan zet.

## Commando's

```bash
npm run build                        # eerst bouwen; de tests draaien op dist/
npm test                             # links, bladmuziek en alle browsertests
npm run demo -- sprint-01            # schermafbeeldingen en video maken
npm run demo -- sprint-01 --live     # begeleide demo in een zichtbare browser
BASE_URL=https://baarnsmannenkoor.nl npm run test:e2e   # na livegang
```
