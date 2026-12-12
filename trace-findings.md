# Slow 4G trace findings: Pegasus 43 phone page

Recorded 12 December 2026 against the settings in Diego Salazar's "Web Platform Slow 4G Mobile Check Profile".

## Result

**The size grid did not move.** In every run, its top edge was at 425.25 CSS px at first paint and still at 425.25 px when the page had fully loaded. It also stayed there when the photo and font were made to arrive 4 seconds late.

| `speed-budget.json` key | Budget | Measured | Pass? |
|---|---|---|---|
| `performance_score_min` | 90 | 100 in all 3 Lighthouse runs (local build) | Yes |
| `size_grid_shift_px_max` | 0 | 0 px in all 4 runs | Yes |
| `size_button_min_px` | 44 | 56 px (smallest side of any button, sold-out included) | Yes |

All five watched elements were found on the page:

| `data-testid` | Count |
|---|---|
| `size-grid` | 1 |
| `size-button` | 22 (17 in stock, 5 low stock) |
| `size-button-sold-out` | 4 |
| `main-photo` | 1 |
| `price` | 1 |

## How it was measured

| Setting | Value used | Profile value |
|---|---|---|
| Viewport | 375 × 812 CSS px, 3× density, mobile and touch on | Same |
| Network (browser-slowed) | 562.5 ms request delay, 1474.56 Kbps down, 675 Kbps up | Same |
| CPU | 4× slowdown | Same |
| Cache | Off, full load each run | Not specified |
| Lighthouse | 13.8.0, mobile, simulated Slow 4G (150 ms, 1638.4 Kbps), 4× CPU | Same as `lighthouse_settings` |

**Differences from the profile, stated plainly:**

1. **Chrome DevTools MCP was not available in the session.** The trace was recorded with a script driving Chrome 158 through the same DevTools protocol, with the exact values above rather than a preset. The script is in [traces/slow4g-trace.mjs](traces/slow4g-trace.mjs).
2. **This is the local production build, not the live Vercel page.** The profile reads the live page, so these numbers need repeating after deployment. The Lighthouse score of 100 is likely to drop somewhat on a real server.

The grid's top edge was sampled on every animation frame from first paint until 8 seconds after load. Layout shifts were recorded with the browser's own layout-shift reports.

## Trace runs (Slow 4G, 4× CPU)

| Run | HTML received | First paint | Largest content | Photo arrives | Font arrives | Grid top: first paint → loaded | Grid movement | Layout shift |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.60 s | 2.06 s | 2.06 s (name heading) | 1.24 s | 2.13 s | 425.25 → 425.25 px | 0 px | 0 |
| 2 | 0.60 s | 1.40 s | 1.40 s (name heading) | 1.18 s | 2.08 s | 425.25 → 425.25 px | 0 px | 0 |
| 3 | 0.60 s | 1.46 s | 1.46 s (name heading) | 1.19 s | 2.11 s | 425.25 → 425.25 px | 0 px | 0 |
| Stress: photo and font delayed 4 s | 0.63 s | 1.50 s | 1.50 s (name heading) | 5.24 s | 5.50 s | 425.25 → 425.25 px | 0 px | 0 |

## Lighthouse runs (profile settings)

| Run | Score | First paint | Largest content | Blocking time | Layout shift | Page weight |
|---|---|---|---|---|---|---|
| 1 | 100 | 0.8 s | 0.8 s | 30 ms | 0 | 198 KB |
| 2 | 100 | 0.8 s | 0.8 s | 50 ms | 0 | 198 KB |
| 3 | 100 | 0.8 s | 0.8 s | 10 ms | 0 | 198 KB |

Lighthouse's simulated timings are faster than the trace's real slowed timings. That's expected: the two methods model a slow phone differently.

## Each late element

| Element | When it arrives | Could it push the grid? | Why it didn't |
|---|---|---|---|
| Main photo | 1.2 s (5.2 s in stress run) | Yes, if its box grew on arrival | Fixed 4:3 frame, 281 px tall at 375 wide, drawn before the image loads |
| Price | In the first HTML | Yes, if fetched late or wrapping to two lines | Built into the page from the data file; one line in a fixed 96 px block |
| Font | 2.1 s, after first paint (5.5 s in stress run) | Yes, if the swap changed text height | Hosted with the page, with a size-matched backup font and fixed line heights; the swap happened with no movement |
| Stock states | In the first HTML | Yes, if states arrived late or changed button size | All 26 buttons are always drawn at 56 px with the same border |

## What changed for this hand-in

- Added the five `data-testid`s the check reads. No layout change.
- Added `speed-budget.json` with the profile's required values: 90, 0 and 44.
- **No layout fixes were needed:** nothing moved the grid, because space for the photo, price, font and stock states was already reserved when the page was built.

## Open issues

1. **The main photo is not yet the largest-content element.** Chrome skips the placeholder as too plain to count, so the name heading is reported instead. With a real photo, `main-photo` should become the largest element, as the profile expects. It will then need a source at least 1125 px wide for a 3× screen, and the trace should be re-run.
2. **Re-run on the live page** once it's deployed to Vercel, as the profile requires.
3. **The page still says "Launch date: 10 December 2026"**, which has now passed.

## Raw files

- [traces/slow4g-trace-results.json](traces/slow4g-trace-results.json): the 3 trace runs, including every grid position sample
- [traces/late-assets-results.json](traces/late-assets-results.json): the stress run
- [traces/slow4g-trace-run1.json.gz](traces/slow4g-trace-run1.json.gz): full Chrome trace of run 1; open it in the DevTools Performance panel
- [traces/lighthouse-run1.json](traces/lighthouse-run1.json), [run 2](traces/lighthouse-run2.json), [run 3](traces/lighthouse-run3.json): Lighthouse reports
- [traces/first-screen-375x812.png](traces/first-screen-375x812.png): first screen at 375 × 812
- [traces/slow4g-trace.mjs](traces/slow4g-trace.mjs) and [traces/lighthouse-config.cjs](traces/lighthouse-config.cjs): the scripts used
