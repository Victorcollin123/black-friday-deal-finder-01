# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Victorcollin123/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Victorcollin123/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Black Friday Deal Finder 2026: 50 checked deals — TVs, laptops, AirPods, Apple Watch, gaming, home, kitchen, toys, fashion and gift cards — every price read at the store or a deals source on Black Friday itself, with a real-deal verdict on every price.

## What's inside

- **50 real deals** across 12 categories and 10 stores: the deepest cuts (Hisense 98-inch TV, 68% off; Beats Studio Pro, 67% off; AirPods Pro 3 at $149, its lowest price ever), the biggest dollar savings (TCL 75-inch Mini-LED, $1,602 off), and the honest weak ones (the Switch 2 bundle, only 9% off).
- **A verdict on every deal** — NEW LOW, DEEP CUT, STRONG PRICE, GOOD DEAL, FAIR DEAL, WEAK DEAL or GIFT-CARD PLAY — each with the evidence behind it, including where a discount is measured against a list price the store raised earlier in the year.
- **Search and filters that work** — by text, category, store, minimum discount and verdict, sorted by biggest discount, biggest saving, lowest price or name.
- **A page for every deal** — sale price, usual price, saving, why it is a deal, when it was checked and the exact source the price was read from, plus more deals at the same store.
- **A guide page** — how every deal was checked, every store's sale dates, the deals that are not discounts (Apple's gift-card event, Target's guest lottery), and what to check before you buy.
- **No network request at run time** — the site is static files under `app/`; every deal link goes out to its store.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome, or on a phone. Search, filter, sort, open any deal for its evidence.

## Files

- `app/` — the site as static files: `index.html`, `style.css`, `main.js` (routes, search, filters, sorting), `views.js` (list, deal and guide pages), `data.js` (the 50 deals, each with store, prices, store link, check time, source and verdict).
- `screenshots/` — four real renders of the site: the full list, a deal page, the guide page, and the list at a phone's size.
- `main.ts` — the entrypoint: copies `app/` and `screenshots/` to the output directory and writes `dossier.json`.
- `serve.ts` — a tiny static server for local testing.
- `shots.json` — which views the screenshots were taken of.
- `vendor/makefun-frontend.ts` — the make.fun library, unchanged.

## How the deals were checked

Every deal was found and checked by this site's builder on Friday 27 November 2026, Black Friday itself, by reading a deals source that names the store: Best Buy's Black Friday release (17 Nov 2026), Amazon's Black Friday Week announcement (9 Nov 2026), Target's Black Friday release (17 Nov 2026), the 9to5Toys Black Friday live blog, 9to5Google deals, the Benzinga Black Friday tech deals roundup (27 Nov 2026), TechResearchOnline Black Friday sales, Neeshu Black Friday deals, The World Data biggest deals, the Black Friday Deals Diary (updated 27 Nov 2026) and BeeBulletin Black Friday sale dates. Each deal page names its source. Prices move all day on Black Friday — check the price at checkout before you buy.

## Licence

MIT — see `LICENSE`.
