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
- Data: 81 deals, 13 stores, 13 categories, $13,030.39 total savings, deepest 78%, 10 NEW LOWs, 26 cuts ≥50%, 0 duplicate ids, 0 bad rows (Node check of app/data.js). 6 multi-store groups.
- Serve: `node serve.ts --port 8080` index 200. Screenshots via headless Chrome 131 (chromium-1148) + submit-dir shots.mjs: all 4 captured, all ready=true, all under 256 KiB (148,772 / 91,943 / 110,172 / 59,631 B). All 4 viewed: top-picks strip, deal detail with cross-store table, guide page, phone layout — no render defects.
- Dossier: `MAKEFUN_OUTPUT_DIR=out node main.ts` → dossier.json 615,888 bytes; second run byte-identical (`diff -r out out2`). out/ gitignored, never committed.
- Commit + push: HEAD `bcbbccbdc3ba34c622d3c21c28fdc14c9cb56703` (27f108e..bcbbccb), 17 files, +611/−1240.
- Bundle: transcripts-v2.tar.gz staged in the submit dir, 493,379 bytes, sha256 1e9aeae5643cbaab39c65d79435e1ee20078671a9f08652d8de12a7f0554dac8. First bundle attempt refused (trimmed parent opened with the v1 prompt); fixed with trim_parent_v2.py (floor = the user's typed v2 prompt, seq 137399) — parent session is in the bundle as a context-session.
- Kit check (kit level 59; re-download suggestion NOT followed, per standing rule): **13 passed, 1 failed, 6 skipped, 5 checked at submission**. Only failure: thinking_priced (0 usage rows — subagent rows are written only when the run completes; the parent finish re-runs the usage SELECT and re-bundles, as in v1). Passes include thinking_reproduces 98.9% (546/552), thinking_revised (main.js from 2 messages), thinking_in_window, transcripts_run_record, snapshot, license_osi, entrypoint.
- Full kit-check output: ~/workspace/goals/make-fun-new-bounty-watch/hidden_files/black-friday-deal-finder-01-v2-2026-11-28-kit-check.txt
