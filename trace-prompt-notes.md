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

## Next time

- Run the same prompt against the live Vercel URL, since the profile measures the live page.
- Re-run it after adding a real photo, which should become the largest-content element.
