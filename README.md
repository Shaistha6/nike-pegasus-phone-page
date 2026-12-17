# Size Run: Pegasus 43 phone page

**Live:** https://size-run-pegasus-43.vercel.app

A phone-first launch page for a running shoe, built so the size buttons never jump while the page loads. Shoppers on slow phones tap the size they meant, not the one that slid under their thumb.

*Student concept for Zero University (Design Engineer track). Not an official Nike page.*

![Phone screens of the live page with the size grid tagged: in stock, low stock, sold out, and the grid's locked top edge](docs/size-grid-tagged.png)

## The problem

On a phone, late-loading photos and fonts push the size buttons down the page. Shoppers tap the wrong size, give up, or return the shoes.

## What I built

- **A layout for a 375 px phone.** Name, price and photo come first, then the size grid, all readable without pinching.
- **A size grid that holds still.** Space for the photo, price, font and stock states is reserved before anything loads, so nothing above the grid can push it down.
- **26 thumb-sized buttons.** Each is 80 × 56 px, above the 44 × 44 px accessibility minimum. Sold-out sizes stay in place, greyed out and slashed, and can't be tapped. Low-stock sizes have an orange dot.
- **Clear names for screen readers and voice control.** Each button's name starts with what it shows, e.g. "M 9 W 10.5: men's 9, women's 10.5, sold out".

## Results on the live page

Measured with Lighthouse 13.9 and Chrome DevTools MCP on a 375 × 812 phone screen at 3× density, with Slow 4G and a 4× slower CPU.

| Check | Target | Live result |
|---|---|---|
| Lighthouse performance | 90 or more | **99, 100, 100** in 3 runs |
| Size grid movement | 0 px | **0 px**: top edge at 425 px from first paint to fully loaded |
| Layout shift | 0 | **0** |
| Smallest size button | 44 px | **56 px** (80 × 56) |
| Lighthouse accessibility | | **100** |
| Lighthouse best practices | | **100** |

SEO scores 63 only because the page tells search engines not to list it, on purpose, as a student concept.

Full reports: [run 1](traces/live/lighthouse-live-run1.report.html), [run 2](traces/live/lighthouse-live-run2.report.html), [run 3](traces/live/lighthouse-live-run3.report.html). Trace details: [trace-findings.md](trace-findings.md).

## How I checked it

1. Set a speed budget ([speed-budget.json](speed-budget.json)): score 90, grid movement 0 px, buttons 44 px.
2. Recorded slow-phone traces, reading the grid's top edge on every frame while the page loaded.
3. Made the photo and font arrive 4 seconds late on purpose. The grid still didn't move.
4. Deployed to Vercel and repeated the checks on the live page.

## Built with

Next.js (App Router), React 19, TypeScript, Tailwind CSS, Vercel, Chrome DevTools MCP, Lighthouse, Claude Code.

## Run it locally

```bash
npm install
npm run build
npm start
```

Open http://localhost:3000 and set the browser to a 375 × 812 phone.

## Not built yet

Size selection, Add to Bag, real product photos and copy. Stock comes from a fixed snapshot dated 8 December 2026 (10 in stock, 7 low stock, 9 sold out). The price is assumed to be in US dollars.
