# SCRUM-bord: Baarns MannenKoor website (E5)

Aangemaakt 6 dec 2026 door swarm games-koor-bedrijf (golf2). Lokaal, NIET committen (repo is PUBLIC: `Baarnsmannenkoor/baarnsmannenkoor.github.io`, Pages, baarnsmannenkoor.nl).
Regels: INVEST, elke taak een test en een demo, KLAAR alleen met uitgevoerde test en bewijs. Geen wachtwoorden of kluisgegevens in dit bord; `*.kdbx` niet geopend.
Bron van het open punt: `docs/HANDOVER.md` ("High: real protection for member files").

## E1: Ledenbestanden beschermen (E5 uit prior art)

| ID | Taak | Wie | Test | Demo | Status | Bewijs |
|---|---|---|---|---|---|---|
| E1.1 | Inventariseren wat er in de PUBLIEKE repo staat aan bestanden die niet publiek horen te zijn (alleen namen tellen, geen inhoud lezen) | Claude (alleen lezen) | `gh repo view Baarnsmannenkoor/baarnsmannenkoor.github.io --json visibility` = PUBLIC en `git ls-files public` telt de bestanden per map | getallen in dit bord | KLAAR | 6 dec 2026. Visibility **PUBLIC**. `git ls-files public` = 370 bestanden, waarvan 129 pdf/m4a/mp3/docx/xlsx: `public/bladmuziek` 117, `public/images` 243 (waaronder pdf en m4a), `public/bestuur-documenten` **5**, `public/downloads` 2. Namen in `bestuur-documenten`: "Begroting Najaarsconcert 2026 (intern).pdf", twee subsidieaanvragen (.docx), "Optreden Parkgebouw 4 juli 2026.docx", "Speeldoos brochure - 4 oktober.pdf". Alles staat in git en dus ook in de geschiedenis; wie de repo-URL kent kan het zonder inlog downloaden. Inhoud niet gelezen. |
| E1.2 | Besluit: welke van die bestanden zijn echt bedoeld voor publiek (brochure, repetitieschema) en welke niet (begroting "intern", subsidieaanvragen)? | Chris / bestuur | Lijst per bestand "publiek / alleen leden / alleen bestuur" | lijst tonen | TODO | Niet besloten. Let op: verwijderen uit de werkmap mag NIET zonder backup (regel: nooit lokaal wissen uit Nextcloud bij git-opschoning). |
| E1.3 | Interne bestanden naar de privé repo `koor-archief` verplaatsen en uit de publieke repo halen (ook uit de geschiedenis, `filter-repo` na backup) | Chris beslist, daarna swarm met backup eerst | `git ls-files public/bestuur-documenten` is leeg EN de oude URL geeft 404 (gecontroleerd door Chris of swarm met akkoord) | oude URL 404 tonen | TODO | Pas na E1.2. Een eerder gelekt bestand blijft in caches/forks mogelijk bereikbaar; beoordelen of de subsidieaanvragen persoonsgegevens bevatten. |
| E1.4 | Ledenbereik (bladmuziek/oefenaudio) achter inlog: Cloudflare Access op `/leden/` (gratis tot 50 gebruikers, e-mailcode) of de bestaande R2 Worker | Chris (Cloudflare-account nodig) | Een nep-pad `/leden-test/` vraagt om een e-mailcode; zonder code geen bestand | Chris logt in met code | TODO | Niet getest, kan niet lokaal: vraagt een Cloudflare-account en het domein in Cloudflare. Eerst E1.2/E1.3, want bescherming achteraf helpt niet voor wat al in de publieke geschiedenis staat. |
| E1.5 | Wachtwoordrotatie uit het HANDOVER-bord afronden | Chris | zie HANDOVER | - | TODO | Staat al op het bord (E5); niet aangeraakt. |

## Besluit voor Chris (1 regel)
E1.2: welke 5 `bestuur-documenten` (en eventueel de bladmuziek van derden) mogen publiek blijven? Daarna kan E1.3 met backup.
