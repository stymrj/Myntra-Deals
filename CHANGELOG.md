# Changelog

## v2.5.0 — 2026-12-25
- New: Auto search. Hunter runs up to 48 everyday searches by itself (eight lists, from men's wear to beauty and popular brands, plus your own words) and collects the biggest discounts. It stops when Myntra refuses, and says why.
- New: scan options: one-tap presets (Budget steals, Biggest discounts, Wider search), discount, price and sort. They are in the scan dialog and on the first screen, for Top discounts, Auto search and Deep scan.
- A typed search now ignores the price filter as well as the minimum discount, unless you choose one for it in the scan dialog.
- The scan dialog keeps its place when you tap an option.
- Fixed: Self-test showed no message. The search box is wider, so its hint is no longer cut off.

## v2.4.0 — 2026-12-25
- The sidebar is gone, so deals use the full width. Filters sit in one row above the deals. Export, self-test and scan details open in a pop-up from the new Tools button.
- A filter list you have open no longer closes while a scan is running.

## v2.3.0 — 2026-12-24
- Fixed: typing a product in the search box now searches Myntra for it. Press Enter or the new Search button. Before, the box only filtered products a scan had already loaded, so it found nothing on a fresh panel.
- Search results show every discount. The minimum-discount filter comes back when you change it or run a normal scan. If Myntra's search returns nothing, Hunter checks every category for the words instead.
- The scan dialog's product box runs the same search, and an empty result says why (blocked, no location, no match).

## Unreleased
- Fixed: the daily deals feed no longer publishes an empty list when Myntra refuses the scan. The run now fails, says why, and keeps the last list. `FEED_RUNNER` lets the feed run from a home connection, because Myntra blocks GitHub's servers (README → Daily deals feed).
- Panel has its own Myntra look: white header, pink accents, tall photo-first cards, uppercase buttons. Light and dark themes both updated; features unchanged.

## v2.0.0 — 2026-11-08
- Fixed (2026-11-09): install button now reads “Myntra Deals” instead of the generic “PriceDrop Hunter”, so the dragged bookmark is named after this store instead of colliding with every other tool.
- Fixed (2026-11-09): highest-discount items no longer vanish — a missing or stale MRP falls back to the payload's own discount % (MRP back-computed from it), object/range prices parse instead of ₹0, and mobile-web Redux `discountedPrice` is read. Previously these items computed 0% off and the Min-discount filter hid them. The Telegram bot no longer ends a scan early on a short page (only on the last item's discount).
- Fixed (2026-11-09): scheduled Telegram bot workflow added (`.github/workflows/telegram-bot.yml`, every 30 minutes 08:31–00:01 IST, dry run via workflow_dispatch, dedupe/price-history state cached at `data/state.json`); `.env` and `data/` are now git-ignored so a local token or run state can't be committed. Docs corrected: install steps now name the **Myntra Deals** button, the full bookmarklet is about 62 KB (was "45 KB"), the install-page mock products are fashion items (was groceries), the bot scans `bot/config.json`'s 7 groups / 25 sub-categories (not the browser tool's 45), and `MYNTRA_PINCODE` was removed from `.env.example` (the bot never read it).

- Fetch + parse rewritten: gateway search API kept as primary source; listing-page fallback added (desktop `__myx`, mobile-web `__REDUX_STATE__` layoutEngine pages, `pageStateData`).
- Parser accepts `productName`/`product` titles, numeric or string prices/MRP, and `searchImage`/`images[0]`; discount always recomputed from price vs MRP.
- User's discount selection preserved: the parser no longer drops below-minimum-discount items; filtering happens at render time.
- 10 new sub-categories added (Personal Care, Bath & Body, Gadgets, Watches, Sunglasses, Handbags & Bags, Bedding, Home Decor, Lamps & Lighting, Kitchen & Dining); 45 sub-categories in total.
- Blank-results fix: string-priced, `product`-field and page-data items no longer dropped; empty scans now explain why.
- New Telegram bot in `bot/` (Node, no dependencies) using the same gateway API and listing-page fallback.
- Regression test `test-results-tab.js` added (10 gateway + 3 mobile-web items must parse and render as cards).
- UI shell (filters, saved items, price history, themes, CSV export) unchanged.
- Depth raised: 3 pages per category by default (was 1); parallel scan with progress; de-dupe across pages/categories by product id.
- Empty-state diagnostics: scans now report why 0 results (signed out, rate-limited, failed categories, empty categories).
- Built-in self-test button (sidebar) runs the parser checks in-browser; the same checks run offline via `node test-results-tab.js`.
- JSON export added alongside CSV; optional pincode for the listing-page fallback (sidebar input).
