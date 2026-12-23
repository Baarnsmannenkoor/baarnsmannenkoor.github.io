# Website aanpassen via Open WebUI

Stand: 23 december 2026. Hoort bij UC24-AIstack, epic E18 (koorsite via Open WebUI).

## Kort

| Wat | Kan het nu? |
|---|---|
| Vragen stellen over de site ("welke concerten staan erop?") | **Ja** (E18.2, getest 23 dec) |
| Bestanden van de site laten lezen of opzoeken | **Ja** |
| De site laten aanpassen (tekst, concert, foto) | **Nee, nog niet** (E18.3, staat op het bord) |

## 1. Inloggen

- Adres: `http://openwebui.test.uc24.lan:8080` (thuisnetwerk of IXWorx-VPN).
  Op de telefoon tijdelijk: `http://100.95.236.57:8124` (Tailscale aan). HTTPS-adres volgt (E20.1).
- Gebruiker: `claude-demo@uc24.lan`. Het wachtwoord staat in WhatsApp (niet in dit document).
- Kies model **fast**. Het model `auto` werkt ook, maar is nu traag (1 tot 2 minuten).

## 2. Lezen (werkt nu)

Stel gewoon een vraag. Voorbeelden:

- "Welke concerten staan op de koorsite?"
- "Welke bestanden staan er in src/data?"
- "Lees src/data/stemmen.json"

Werkt het, dan staat boven het antwoord **View Result from read_file** met een groen vinkje.
Zonder dat vinkje heeft het model niets gelezen en kan het antwoord verzonnen zijn.

Waar de inhoud staat:

| Onderwerp | Bestand |
|---|---|
| Concerten | `src/data/concerten.json` |
| Stemmen / leden | `src/data/stemmen.json` |
| Foto's | `src/data/fotos.json` |
| Video's | `src/data/videos.json` |
| Bladmuziek | `src/data/bladmuziek-*.json` |
| Pagina's | `src/pages/` |

## 3. Aanpassen (nog niet klaar, E18.3)

Zo gaat het werken zodra E18.3 af is:

1. Je vraagt in Open WebUI: "Zet het voorjaarsconcert van 12 april 2027 in de Paaskerk op de site."
2. Het model maakt een **aparte branch** en een **pull request (PR)** op GitHub. Het schrijft nooit direct op `main`.
3. Je krijgt de link naar de PR en kijkt de wijziging na.
4. Pas als jij de PR goedkeurt (merge), komt de wijziging live op baarnsmannenkoor.nl.

Tot die tijd: wijzigingen gaan zoals voorheen via Claude Code of rechtstreeks in GitHub.

## 4. Techniek (voor beheer)

- Tool-code: `UC24-AIstack/tools/koorsite.py` (Open WebUI-tool `koorsite`).
- GitHub-token staat alleen in de tool-instellingen (Valves), niet in git. Rechten nu: alleen lezen van deze repo.
- Open WebUI mag alleen naar de GitHub-API (firewall CT121); de rest van internet is dicht.
- Bewijs en voortgang: Gitea `chris/UC24-AIstack`, issue #97 (E18.2) en het E18.3-issue.
