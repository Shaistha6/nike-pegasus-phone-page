# Slow 4G trace findings: Pegasus 43 phone page

Recorded 12 December 2026 against the settings in Diego Salazar's "Web Platform Slow 4G Mobile Check Profile".

## Live page results (17 December 2026)

Checked on the live Vercel page, https://size-run-pegasus-43.vercel.app, after switching the stock to the 8 December 2026 snapshot (10 in stock, 7 low stock, 9 sold out).

**Lighthouse 13.9, mobile, profile settings** (simulated Slow 4G, 4× CPU, 375 × 812 at 3×):

| Run | Performance | Accessibility | Best practices | SEO | First paint | Largest content | Blocking time | Layout shift | Page weight |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 99 | 100 | 100 | 63 | 1.1 s | 1.1 s | 90 ms | 0 | 201 KB |
| 2 | 100 | 100 | 100 | 63 | 1.0 s | 1.0 s | 60 ms | 0 | 201 KB |
| 3 | 100 | 100 | 100 | 63 | 0.9 s | 0.9 s | 40 ms | 0 | 201 KB |

SEO is 63 only because of the page's deliberate "noindex" setting.

**Chrome DevTools MCP grid check** (Slow 4G, 4× CPU, 375 × 812 at 3×): the grid's top edge was at 425.25 px in all 350 frames from first paint to load, with 0 layout shift.

**Sold-out sizes:** all 9 are disabled, greyed (#E5E5E5), slashed, can't be focused, and register no taps. They keep their place in the grid at full size.

**Watched elements on the live page:** `size-grid` 1, `size-button` 17, `size-button-sold-out` 9, `main-photo` 1, `price` 1. Every button is 80 × 56 px.

| `speed-budget.json` key | Budget | Live result | Pass? |
|---|---|---|---|
| `performance_score_min` | 90 | 99–100 | Yes |
| `size_grid_shift_px_max` | 0 | 0 px | Yes |
| `size_button_min_px` | 44 | 56 px | Yes |

Reports: [traces/live/](traces/live/).

## Result (local build, 12 December 2026)

**The size grid did not move.** In every run, its top edge was at 425.25 CSS px at first paint and still at 425.25 px when the page had fully loaded. It also stayed there when the photo and font were made to arrive 4 seconds late.

This has now been confirmed with **Chrome DevTools MCP**: 3 more Slow 4G runs, same result, 0 px movement and 0 layout shift. See [Chrome DevTools MCP runs](#chrome-devtools-mcp-runs-12-december-2026) below.

| `speed-budget.json` key | Budget | Measured | Pass? |
|---|---|---|---|
| `performance_score_min` | 90 | 100 in all 3 Lighthouse runs (local build) | Yes |
| `size_grid_shift_px_max` | 0 | 0 px in all 7 runs (4 script, 3 MCP) | Yes |
| `size_button_min_px` | 44 | 56 px (smallest side of any button, sold-out included; same in MCP runs) | Yes |

All five watched elements were found on the page (same counts in the MCP runs):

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

1. **The first runs did not use Chrome DevTools MCP**, because it wasn't available in that session. They were recorded with a script driving Chrome 158 through the same DevTools protocol, with the exact values above rather than a preset. The script is in [traces/slow4g-trace.mjs](traces/slow4g-trace.mjs). The MCP runs below were added afterwards.
2. **This is the local production build, not the live Vercel page.** The profile reads the live page, so these numbers need repeating after deployment. The Lighthouse score of 100 is likely to drop somewhat on a real server.

The grid's top edge was sampled on every animation frame from first paint until 8 seconds after load. Layout shifts were recorded with the browser's own layout-shift reports.

## Trace runs (Slow 4G, 4× CPU)

| Run | HTML received | First paint | Largest content | Photo arrives | Font arrives | Grid top: first paint → loaded | Grid movement | Layout shift |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.60 s | 2.06 s | 2.06 s (name heading) | 1.24 s | 2.13 s | 425.25 → 425.25 px | 0 px | 0 |
| 2 | 0.60 s | 1.40 s | 1.40 s (name heading) | 1.18 s | 2.08 s | 425.25 → 425.25 px | 0 px | 0 |
| 3 | 0.60 s | 1.46 s | 1.46 s (name heading) | 1.19 s | 2.11 s | 425.25 → 425.25 px | 0 px | 0 |
| Stress: photo and font delayed 4 s | 0.63 s | 1.50 s | 1.50 s (name heading) | 5.24 s | 5.50 s | 425.25 → 425.25 px | 0 px | 0 |

## Chrome DevTools MCP runs (12 December 2026)

Recorded with Chrome DevTools MCP against the same local production build.

**Settings:** viewport 375 × 812 at 3×, mobile and touch on; network "Slow 4G"; 4× CPU slowdown; cache ignored on every load.

**One difference from the profile:** the MCP only offers named network presets, not exact values. Its "Slow 4G" preset is Chrome's own, which is defined with the same 562.5 ms delay, 1474.56 Kbps down and 675 Kbps up as the profile. The MCP doesn't print those values back, though, so this couldn't be confirmed during the session.

**How the grid was watched:** a small script added on page load read the grid's top edge on every frame for up to 15 seconds and logged layout shifts, largest-content time and when each file arrived. Runs 2 and 3 also recorded a full MCP performance trace.

| Run | HTML received | First paint | Largest content | Photo arrives | Font arrives | Grid top: first paint → loaded | Grid movement | Layout shift (page / trace) |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.63 s | 2.09 s | 2.09 s (name heading) | 1.36 s | 2.28 s | 425.25 → 425.25 px | 0 px (812 samples) | 0 / no trace |
| 2 | 0.62 s | 1.82 s | 1.82 s (name heading) | 1.65 s | 1.05 s | 425.25 → 425.25 px | 0 px (634 samples) | 0 / 0.00 |
| 3 | 0.62 s | 1.16 s | 1.16 s (name heading) | 1.47 s | 0.90 s | 425.25 → 425.25 px | 0 px (787 samples) | 0 / 0.00 |

The price arrived with the first HTML in all three runs.

**What the MCP runs add:**

- **In run 3, the photo arrived 0.31 s after first paint and the grid still didn't move.** The photo frame was already holding its space on screen when the image came in.
- **The font sometimes arrives before first paint and sometimes after** (runs 2–3 before, run 1 after). The grid was at 425.25 px either way.
- **Largest-content time from the MCP trace** was 1.81 s (run 2) and 1.15 s (run 3), close to the page's own reading.

**MCP performance insights (not layout shift):**

| Insight | What it says | Estimated saving |
|---|---|---|
| Render-blocking requests | The stylesheet holds up the first paint | 73 ms (run 2) to 292 ms (run 3) on first paint and largest content |
| Legacy JavaScript | About 14.6 KB of old-browser code is shipped | No time saving reported |
| Forced reflow | Brief, during start-up scripts | Not given |

None of these move the grid. They're options for a faster first paint, not fixes needed for the budget.

**MCP Lighthouse audit (mobile):** the MCP's Lighthouse tool doesn't give a performance score, so the score of 100 above still comes from the earlier Lighthouse runs.

| Category | Score |
|---|---|
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 63 (the page is set to "noindex" on purpose, as a student concept) |

One accessibility check failed without lowering the score: **the size buttons' spoken names don't contain their visible text.** A button shows "M 4.5 W 6" but is named "Men's 4.5, women's 6". Someone using voice control who says "tap M 4.5" may not reach it. This has since been fixed; see open issue 4.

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
2. ~~**Re-run on the live page**~~ **Done** on 17 December 2026. See [Live page results](#live-page-results-17-december-2026).
3. **The page still says "Launch date: 10 December 2026"**, which has now passed.
4. ~~**Size button names don't match their visible text**~~ **Fixed.** Each button's name now starts with its visible text, for example "M 4.5 W 6: men's 4.5, women's 6, low stock". A re-run of the MCP Lighthouse audit passes the check (accessibility still 100, 49 of 50 audits passed; only the intended "noindex" fails). A Slow 4G re-check showed the grid still at 425.25 px with 0 layout shift, and every button still 56 px.

## Raw files

- [traces/mcp-slow4g-results.json](traces/mcp-slow4g-results.json): the 3 Chrome DevTools MCP runs and the MCP Lighthouse scores
- [traces/mcp-slow4g-run2.json.gz](traces/mcp-slow4g-run2.json.gz), [run 3](traces/mcp-slow4g-run3.json.gz): full MCP performance traces; open them in the DevTools Performance panel
- [traces/mcp-lighthouse/report.html](traces/mcp-lighthouse/report.html): MCP Lighthouse report (accessibility, best practices, SEO)
- [traces/slow4g-trace-results.json](traces/slow4g-trace-results.json): the 3 trace runs, including every grid position sample
- [traces/late-assets-results.json](traces/late-assets-results.json): the stress run
- [traces/slow4g-trace-run1.json.gz](traces/slow4g-trace-run1.json.gz): full Chrome trace of run 1; open it in the DevTools Performance panel
- [traces/lighthouse-run1.json](traces/lighthouse-run1.json), [run 2](traces/lighthouse-run2.json), [run 3](traces/lighthouse-run3.json): Lighthouse reports
- [traces/first-screen-375x812.png](traces/first-screen-375x812.png): first screen at 375 × 812
- [traces/slow4g-trace.mjs](traces/slow4g-trace.mjs) and [traces/lighthouse-config.cjs](traces/lighthouse-config.cjs): the scripts used
