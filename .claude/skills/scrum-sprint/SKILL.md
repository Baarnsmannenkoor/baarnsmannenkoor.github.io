---
name: scrum-sprint
description: Run the choir website's scrum process - refinement, sprint planning, daily scrum, build and full test, sprint review with a real demo, release, retrospective. Use when the user asks to continue the project, start or plan a sprint, show the backlog, do a daily, give a demo, or close a sprint.
---

# Scrum sprint

The process, roles, Definition of Ready and Definition of Done are in `docs/scrum/README.md`. Read that and `docs/scrum/BACKLOG.md` first, then the newest `docs/scrum/sprint-NN/`. Continue from wherever that sprint stands. Artefacts are written in simple Dutch, "je" not "u", no em dashes.

## Safety, every time

- The repo is public. No member names, passwords, finances or security details in artefacts, commits or screenshots. Security work goes on the board in the private repo `koor-archief`.
- Start from `origin/main`: `git fetch && git worktree add -b sprint/N <dir> origin/main`. Origin's history was rewritten in Nov/Dec 2026 to purge secrets. If a local `main` has diverged, never merge or push it: that puts the secrets back.
- A push to `main` is a live deploy. Only after the product owner approves in the review.
- Never invent facts, quotes or dates about the choir. Missing content means status `WACHT`.

## Steps

1. **Refinement.** Turn wishes, failed tests and defects into stories with testable criteria.
2. **Planning.** Copy `docs/scrum/templates/` to `sprint-NN/`. Pick one goal and Ready stories, highest priority first, about the points finished last sprint. Take in the last retro's improvements. Commit the plan before building. If the user has not chosen, propose and proceed; they decide in the review.
3. **Daily.** One entry in `daily.md` per working session or day, with real dates.
4. **Build.** Failing test first, one commit per story. Push `sprint/N`; the Tests workflow runs there without deploying.
5. **Test.** `npm run build && npm test`. All pages, three screen sizes, zero failures. Never weaken a test to get it green. Say what was not tested.
6. **Review.** Write `sprint-NN/demo.mjs`, run `npm run demo -- sprint-NN`, and look at every screenshot yourself. Fill in `review.md`. Then walk the user through it story by story: what changed, the screenshot, how it was tested. Offer `--live` for the guided browser demo. Ask for approval per story. Status stays `REVIEW` until they answer.
7. **Release.** After approval: fetch, bring `sprint/N` up to date with `origin/main`, test again, push to `main`, watch the deploy, then test the live site with `BASE_URL`. Set stories to `KLAAR`.
8. **Retro.** Fill in `retro.md` honestly, at most three improvements, each with a place in the next planning.

## Known traps

- `npm` 11 on Chris's machine fails with "Class extends value undefined". `PATH=/usr/bin:$PATH npm ...` uses the working npm 9. Playwright needs Node 20 or newer: run it with `/usr/local/bin/node node_modules/.bin/playwright test`.
- Portal tests swap in a test password hash. Never look up or use the real portal passwords.
