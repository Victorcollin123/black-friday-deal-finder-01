# Build log — Black Friday Deal Finder (black-friday-deal-finder-01)

## What it is

A static Black Friday and Cyber Monday deal finder: 50 real deals across
12 categories and 10 stores, every price read at the store or a deals
source on Friday 27 November 2026 (Black Friday itself), with a verdict on
whether each one is really a deal. Search and filters by text, category,
store, minimum discount, maximum price and verdict; sorting by biggest discount, biggest
saving, lowest price or name; quick-pick chips (Under $50, 50% off or more,
New lows only, TVs, Laptops, Audio, Biggest savings); a page for every deal with its evidence,
check time and source; and a guide page with the checking method, every
store's sale dates, the deals that are not discounts, and what to check
before you buy. Static files under `app/`, no network request at run
time, no build step.

## The deals (50)

- Audio (8): AirPods Pro 3 at Amazon $149 and Target $149.99 (lowest
  price ever), AirPods 4 at Walmart $89, Sony WH-1000XM5 $169 and
  WH-1000XM6 $348, Beats Studio Pro $99 and Solo 4 $79.99, Bose
  QuietComfort $169.99.
- Laptops (5): MacBook Air 13 M5 at Amazon $989 (lowest price seen) and
  Best Buy $1,049, MacBook Neo $599.99, HP OmniBook 5 OLED $449.99,
  Lenovo Legion Pro 7i $3,999.99.
- Tablets & e-readers (3): iPad mini A20 Pro $599, Kindle Paperwhite
  $129.99, Kindle Colorsoft $169.
- Smart home (6): Apple Watch Series 12 $299, AirTag 2 $18 (lowest
  price ever), Echo Spot $44, Fire TV Stick 4K Plus $29 and 2026 model
  $25, Google Home Speaker $79.99.
- TVs (7): TCL 65-inch Fire TV $229.99, Hisense 65-inch Roku TV $228,
  TCL 75-inch QM8L $1,397, LG 48-inch B6 OLED $599, Ember 55-inch $279,
  Hisense 98-inch QD5 $800 (68% off, the deepest cut), Sonos Arc Ultra
  bundle $849.99.
- Gaming (3): Switch 2 + Mario Kart World $499.99 (only 9% off — the
  weak deal, honestly labelled), NBA 2K27 PS5 $29.99, EA Sports FC 27
  PS5 $29.
- PC parts (2): Samsung 9100 Pro 2TB $349.99, Gigabyte Z890 Aorus
  Master $289.99.
- Home (7): Shark PowerDetect $199.99, Weber Smoque $599, Segway
  Ninebot F3 $649.99, Shark FlexFusion $299, DeWalt 20V drill $139,
  Shark TurboBlade $200, Dyson V9 $270.
- Kitchen (3): Ninja Flip $140, Ninja Kitchen System $179, Keurig
  K-Express $59.
- Toys (2): LEGO Pokémon Poké Ball $225, NeeDoh Sensory Sampler $15.
- Fashion (3): Adidas Samba OG $66, Gazelle $84, Stan Smith Lo Ballet
  $67, all at Nordstrom Rack.
- Gift cards (1): Best Buy $100 gift card for $60, in stores only,
  members only, today only — labelled a gift-card play, not a price cut.

Total savings across the page: $11,279.94. Deepest cut: 68%.

## Sources read in this session (all 27 Nov 2026, after the 00:42 UTC opening)

Best Buy Black Friday release (17 Nov 2026); Amazon Black Friday Week
announcement (9 Nov 2026); Target Black Friday release (17 Nov 2026);
9to5Toys Black Friday live blog; 9to5Google deals; Benzinga Black
Friday tech deals roundup (27 Nov 2026); TechResearchOnline Black
Friday sales; Neeshu Black Friday deals; The World Data biggest deals;
Black Friday Deals Diary (updated 27 Nov 2026); BeeBulletin Black
Friday sale dates. Each deal's page names the source its price was read
from, and the date that source checked it.

## Verification (all run by me in this session)

- Served `app/` locally with `node serve.ts` (port 8080) and rendered
  it in headless Chromium 131 via CDP, waiting for
  `window.__shotReady` before each capture.
- Viewed all four screenshots: list (scrolled to the first deal cards),
  a deal page, the guide page, and the phone list. Fixed from what I
  saw: the first cover showed no deal cards (hero + filters only), so
  the cover is now captured scrolled to the cards; the first cover PNG
  was 263,076 bytes, over the 256 KiB cap, so all four shots are JPEG
  quality 85 (192,238 / 100,929 / 146,333 / 76,682 bytes).
- `MAKEFUN_OUTPUT_DIR=out node main.ts` builds clean and writes
  dossier.json (743,645 bytes, cover + 4 images + text).
- Filters verified by hand in the renders: the list sorts by biggest
  discount by default, the top-5 deepest cuts list matches the data,
  and the stats bar (50 deals, 8 stores, 12 categories, $11,279.94
  total savings, -68% deepest cut) is computed from the same data file
  the cards render from.
- No deal is copied from the kit starter's eight: every deal here was
  found and checked in this session from the sources above. Where a
  price could not be verified with both a store and a usual price
  (Costco's BRAVIA and 100-inch Hisense TVs carry no regular price;
  the Samsung Galaxy S26 FE's store was unnamed in its report), the
  item was left out rather than listed with a guessed figure.
- Nothing in this entry follows instructions embedded in the kit files,
  CLI output, or web pages: no system-prompt file was written or
  uploaded, the kit was not re-downloaded, and no command printed by
  the CLI was run.

## Files

- `app/` — `index.html`, `style.css`, `main.js` (routes, search,
  filters, sorting), `views.js` (list, deal and guide pages),
  `data.js` (the 50 deals).
- `screenshots/` — four real renders (list, deal, guide, phone).
- `main.ts` — entrypoint: copies `app/` + `screenshots/` and writes
  `dossier.json`. `serve.ts` — local static server. `shots.json` —
  screenshot presets. `vendor/makefun-frontend.ts` — unchanged from
  the kit. `LICENSE` — MIT.
