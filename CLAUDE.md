# Baarns MannenKoor — Website

## Project Overview
Website for **Baarns MannenKoor** (Baarn Men's Choir), founded 1907. Astro static site on GitHub Pages replacing baarnsmannenkoor.nl.

**Repo:** [Baarnsmannenkoor/baarnsmannenkoor.github.io](https://github.com/Baarnsmannenkoor/baarnsmannenkoor.github.io) (GitHub org, public)
**Private archive:** `Baarnsmannenkoor/koor-archief` (member files, KeePass vault)
**Live:** https://baarnsmannenkoor.nl (custom domain — set in GitHub Pages Settings)
**GitHub Pages fallback:** https://baarnsmannenkoor.github.io (redirects to custom domain)
**Tracked in:** [kamitor/K-Libary](https://github.com/kamitor/K-Libary) — `BaarnsMannenKoor/INDEX.md`

---

## Tech Stack
- **Framework:** Astro (static, output: `dist/`)
- **Hosting:** GitHub Pages via `.github/workflows/deploy.yml` — every push to `main` deploys
- **Deployment rule:** Old site stays live until new deploy fully passes checks. `concurrency.cancel-in-progress: false` enforces this. Never disable this setting.
- **Always commit & push** after every change — no working files left uncommitted
- **Styling:** Plain CSS, scoped per `.astro` component, CSS custom properties for all tokens
- **Forms:** formsubmit.co → `info@baarnsmannenkoor.nl`
- **Domain:** baarnsmannenkoor.nl (live; `public/CNAME` set, DNS via Cloudflare)

---

## Key Commands
```bash
npm install       # install dependencies
npm run dev       # dev server → http://localhost:4321
npm run build     # production build → dist/
npm run preview   # preview production build locally
```

---

## Site Structure
| Page | File | Description |
|---|---|---|
| Home | `src/pages/index.astro` | Hero with choir photo, intro, rehearsal info, news |
| History | `src/pages/history.astro` | 115+ years timeline |
| Conductor | `src/pages/conductor.astro` | Mark Walter biography + philosophy |
| Media | `src/pages/media.astro` | Concert posters, recordings, press |
| Membership | `src/pages/membership.astro` | Join the choir |
| Friends | `src/pages/friends.astro` | Vrienden sponsorship program |
| Contact | `src/pages/contact.astro` | Form (formsubmit.co) + full board contacts |

---

## Choir Facts
- **Founded:** 1907 (115+ years)
- **Conductor:** Mark Walter (since 2017)
- **Rehearsals:** Every Monday, 19:45–22:00
- **Location:** Gebouw De Pool, Dahliastraat 18, Baarn
- **Philosophy:** Serious musicianship + camaraderie. No sheet music reading required.

## Board Contacts
| Role | Name | Email |
|---|---|---|
| Voorzitter | Jan Kuijer | voorzitter@baarnsmannenkoor.nl |
| Vice-voorzitter | Rudolf van Ommen | voorzitter@baarnsmannenkoor.nl (shared; no separate vicevoorzitter@ address) |
| Secretaris | Hans Stalenhoef | secretaris@baarnsmannenkoor.nl |
| Penningmeester | Herman Brink | penningmeester@baarnsmannenkoor.nl |
| Bestuurslid | Arie Zonneveld | — |

**General:** info@baarnsmannenkoor.nl · 06-23665984
**KVK:** 40506315 · **IBAN:** NL20 RABO 0315 9930 06
**Post:** p/a Gerard Doulaan 13, 3741 RE Baarn

---

## Design System
All colors, spacing, typography via CSS custom properties in `src/layouts/Layout.astro`.
- **Colors:** `--color-primary` (#1a2a4a navy), `--color-accent` (#c9923a gold)
- **Fonts:** Georgia (headings), system-ui (body)
- **Hero:** all pages use `8782@2x.jpg` as background via `backgroundImage` prop on `Hero.astro`
- See `.claude/skills/design-system/SKILL.md` for full token reference

## BASE_URL Pattern
Site serves from the domain root (`base: '/'` in `astro.config.mjs`). Keep using the BASE_URL helper so links survive any future subpath:
```astro
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
// then: href={`${base}/page`} and src={`${base}/images/file.jpg`}
```

---

## Agents & Skills

### Agents (`.claude/agents/`)
| Agent | When to use |
|---|---|
| `coordinator` | Default entry point |
| `content-agent` | Page text, news, PDFs |
| `design-agent` | Components, CSS, layout |
| `deploy-agent` | Build, GitHub Actions, deployment |

### Skills (`.claude/skills/`)
| Skill | Covers |
|---|---|
| `astro-design` | Component patterns, scoped CSS, image handling |
| `responsive-css` | Grid/flex, clamp(), breakpoints, spacing |
| `web-accessibility` | ARIA, semantic HTML, focus, contrast |
| `design-system` | Color/type/spacing tokens, component variants |
| `frontend-design` | Avoid generic AI aesthetics, bold design decisions |
| `webapp-testing` | Playwright UI testing against local dev server |
| `playwright-skill` | General browser automation |

---

## Deployment
Push to `main` → GitHub Actions builds and deploys automatically.

**Custom domain:** done. `public/CNAME` = `baarnsmannenkoor.nl`, Pages custom domain set, DNS live behind Cloudflare.

---

## Backlog

### High priority
- [ ] **Ticket sales** — embed external ticketing (Eventbrite / TicketTailor / iTickets) or Stripe Checkout for concert tickets. TicketTailor works well for small orgs, no per-ticket fee.
- [ ] **Video/media carousel** — carousel on Media page for YouTube concert recordings; use YouTube embed (no cookies variant: `youtube-nocookie.com`) with lazy load

### Medium priority
- [ ] **Mark Walter — more info** — expand conductor page with his own concerts/performances, recordings, other ensembles he works with
- [ ] **Newsletter signup** — Mailchimp or Buttondown embed, probably on homepage and membership page
- [ ] **Downloadable PDFs** — sheet music, flyers (WERVINGSFLYERPROJECTKOOR2026.pdf already in `public/images/`)
- [ ] **Real protection for member files** — the `/leden/` password only hides the page in the browser; files and the download-all zip are reachable by direct URL, and they sit in this public repo. Preferred fix: Cloudflare Worker + R2 with a server-side password check (same page, one password). Quick alternative: password-protected Nextcloud share of a dedicated choir folder. Either way, remove the files from the repo and its git history.

### Low priority / polish
- [ ] **SEO meta tags** — Open Graph image, Twitter card, structured data (LocalBusiness schema for choir)
- [ ] **Cookie banner** — only needed if analytics added
- [ ] **Analytics** — Fathom or Plausible (privacy-friendly, no cookie banner needed)
- [ ] **Search** — Pagefind static search (Astro integration available)
- [ ] **Sitemap** — `@astrojs/sitemap` removed (crashes with `base` path in v3.7.3); re-add when fixed upstream

### Research / future
- [ ] **Bladmuziek–audio sync** — highlight notes in PDF as audio plays. Requires: PDF.js (canvas rendering), manual or algorithmic timing markers per maat, Web Audio API for position tracking. Simple variant: progress bar with handmatig gezette markeringen per maat. Full score-following is research-level complexity. Approach: start with PDF.js + handmatige timestamps, later automatiseren.

### Done
- [x] **Events page** — `src/pages/events.astro`
- [x] **404 page** — `src/pages/404.astro`
- [x] **Video carousel** — YouTube embeds on Media page
- [x] **Audio player** — native `<audio>` on Media page
- [x] **Lightbox gallery** — Media page
- [x] **PDF downloads** — WERVINGSFLYERPROJECTKOOR2026.pdf linked

---

## K-Libary Sync
`kamitor/K-Libary` has a scheduled GitHub Action (Mondays, 8am) that polls this repo and updates `BaarnsMannenKoor/INDEX.md`. No action needed here.
