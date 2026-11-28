# Black Friday deal finder — v2 build log

**Built:** Sat 28 Nov 2026, ~21:53–23:00 WAT, in this session, after the user said yes to continuing past the 20:00 cron's execution-risk flag.
**Competition:** black-friday-deal-finder-01 ($250), closes Sun 29 Nov 01:42 WAT.

## What changed vs v1
- 81 deals (v1: 50), 13 stores (v1: 8), 13 categories (v1: 12). Total savings $13,030.39 (v1: $11,279.94). Deepest cut 78% (Macy's sheet set, $7.99 was $36).
- Every deal re-checked tonight (28 Nov 2026, 21:00 UTC) in WIRED, BeeBulletin, The Shortcut, TradingView / Benzinga, Hunt4Freebies, Buyvia and 9to5Google — all updated 27–28 Nov.
- Dropped honestly: Best Buy's $100 gift card for $60 (in-store, members, 27 Nov only — ended); Costco TVs with no regular price shown; deals whose store was not named in the source.
- New: "Buy these first" top-picks strip (five strongest verified deals); cross-store comparison on six products (AirPods Pro 3 at three stores, MacBook Air M5, Apple Watch Series 12, Apple Watch SE 3, AirPods Max 2, Google Home Speaker at two each); "Ends tonight" flags and quick-pick chip for Best Buy deals ending 28 Nov; a shopping guide page (how we check, verdict meanings, when to buy, traps: gift cards, inflated was-prices, carrier deals, ended deals).
- Site rebuilt fresh: app/index.html, app/style.css, app/main.js (routing, toolbar, chips), app/render.js (cards, detail, guide), app/filters.js (filter/sort/stats), app/data.js (81 deals), main.ts, serve.ts. vendor/makefun-frontend.ts copied unchanged from the kit.

## Checks
- (to fill: dossier build, screenshots, kit check)
