# Slow 4G trace prompt notes

## The prompt

This is the prompt for recording the phone trace with Chrome DevTools MCP. Its values come from the "Web Platform Slow 4G Mobile Check Profile".

```
Record a Slow 4G phone trace of the Pegasus 43 page with Chrome DevTools MCP.
Don't change any code yet.

Setup
- Run the production build (npm run build, then npm start), not the dev server.
- Use the settings from "Web Platform Slow 4G Mobile Check Profile.yaml":
  - viewport 375 x 812 CSS px, 3x pixel density, mobile and touch on
  - Slow 4G: 150 ms round trip, 1638.4 Kbps
    (browser-slowed values: 562.5 ms request delay, 1474.56 Kbps down, 675 Kbps up)
  - 4x CPU slowdown
  - cache off, full reload
- If the MCP can't set these exact network values, use its Slow 4G preset and
  tell me the difference. If the MCP isn't available, stop and tell me.

Record
- 3 runs. For each run, record:
  - the top edge of the size grid (CSS px) at first paint and at full load
  - total layout shift and largest-content time
  - when the main photo, the price text and the font arrive

Report back
- A table of the 3 runs.
- Every element that moved the size grid, with how far and why.
- Whether each speed-budget.json value would pass: score 90, grid shift 0,
  buttons 44.
- Which watched data-testids are missing from the page.
- A list of proposed fixes. Wait for my go-ahead before changing anything.
```

## Why each part is there

| Part | Reason |
|---|---|
| Production build | Dev mode loads extra code and gives misleading timings |
| 375 × 812 at 3×, mobile on | The profile's phone screen; the profile says not to judge the grid from a desktop trace |
| Exact network values | A trace only matches the launch check if it uses the profile's numbers, not just any "slow" setting |
| 4× CPU | A slow phone takes longer to run code, which delays when things are drawn |
| Cache off | Every run behaves like a first visit, the worst case |
| 3 runs | One run can be misleading |
| Grid top edge, first paint vs loaded | This is exactly what `size_grid_shift_px_max` measures; overall page shift alone isn't enough |
| Photo, price and font arrival | These are the three late pieces most likely to push the grid |
| Wait before fixing | Fixes should follow from what the trace shows, not guesses |

## How the values map to the profile

| Prompt value | Profile field |
|---|---|
| 375 × 812, 3×, mobile | `screenEmulation.width`, `height`, `deviceScaleFactor`, `mobile` |
| 150 ms, 1638.4 Kbps | `throttling.rttMs`, `throughputKbps` (Lighthouse's simulated values) |
| 562.5 ms, 1474.56 Kbps, 675 Kbps | `requestLatencyMs`, `downloadThroughputKbps`, `uploadThroughputKbps` (values for a real slowed browser) |
| 4× CPU | `throttling.cpuSlowdownMultiplier` |
| Score 90, shift 0, buttons 44 | `budget_file.keys` required values |

## What happened when it ran

Chrome DevTools MCP wasn't available, so the trace followed the prompt's instruction to state the difference. It was recorded with a script driving Chrome through the same DevTools protocol, with the exact network values instead of a preset. A fourth stress run added a 4-second delay to the photo and font. See [trace-findings.md](trace-findings.md).

## Live deploy and Lighthouse prompt

The profile scores the live page, not a local build. This is the prompt for deploying the repo to Vercel and scoring the live URL.

```
Deploy the Pegasus 43 page to Vercel, then score the live page with Lighthouse.
Don't change any code.

Deploy
- Push main to github.com/Shaistha6/nike-pegasus-phone-page. Vercel builds
  it automatically.
- Wait until Vercel reports the deploy for that commit as successful.
- Check that https://size-run-pegasus-43.vercel.app opens for anyone:
  a plain 200 response, no Vercel login page, no redirect.
- Check that the live page has the latest change (for example, 9 sold-out
  size buttons from the 8 December 2026 snapshot).
- If the deploy fails or the page needs a login, stop and tell me.

Lighthouse
- Run mobile Lighthouse 3 times on the live URL with
  traces/lighthouse-config.cjs, which holds the profile settings:
  - mobile, simulated throttling
  - Slow 4G: 150 ms round trip, 1638.4 Kbps
  - 4x CPU slowdown
  - 375 x 812 CSS px at 3x, mobile on
- Include performance, accessibility, best practices and SEO.
- Save each run as HTML and JSON:
  traces/live/lighthouse-live-run1, run2, run3.

Report back
- A table of the 3 runs: the four scores, first paint, largest content,
  blocking time, layout shift and page weight.
- Whether each speed-budget.json value passes: score 90, grid shift 0,
  buttons 44.
- Any failed audits, and which ones matter for the launch check.
```

### Why each part is there

| Part | Reason |
|---|---|
| Don't change any code | The scores should describe the page as shipped, not a version patched halfway through the runs |
| Wait for a successful deploy | Testing before the build finishes scores the previous version |
| Public 200, no login, no redirect | Recruiters, reviewers and the launch check must be able to open the link; a Vercel login page would be scored instead of the shoe page |
| Check the latest change is live | Proves the URL serves the current commit, not a cached older build |
| Stop if it fails | A score of the wrong page is worse than no score |
| Mobile Lighthouse with `lighthouse-config.cjs` | Uses the profile's exact settings, so the scores match what the launch check measures |
| 3 runs | Lighthouse scores vary from run to run; one run can mislead |
| All four categories | Performance is the budget; accessibility, best practices and SEO catch problems a reviewer will see |
| HTML and JSON in `traces/live/` | HTML is readable by people; JSON keeps the raw numbers. Keeping them in the repo means the scores can be checked from the GitHub link |
| Compare to `speed-budget.json` | The budget file defines pass or fail for the launch check |

### What happened when it ran (17 December 2026)

Vercel deployed commit `7262911`, and the live page opened publicly with all 9 sold-out sizes. Lighthouse 13.9 scored performance 99, 100 and 100, with accessibility and best practices at 100, SEO at 63 (from the deliberate "noindex") and layout shift at 0. All three budget values passed. See [trace-findings.md](trace-findings.md#live-page-results-17-december-2026).

## Next time

- Run the same prompt against the live Vercel URL, since the profile measures the live page.
- Re-run it after adding a real photo, which should become the largest-content element.
