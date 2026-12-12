# Nike Pegasus 43 phone page

Student concept for Zero University (Design Engineer track). Not an official Nike page.

A phone-first shoe page whose size grid stays still while the photo, price and font load on a slow phone.

## Hand-in files

- [speed-budget.json](speed-budget.json): speed budget read by the launch check (score 90, grid shift 0, buttons 44)
- [trace-findings.md](trace-findings.md): Slow 4G trace and Lighthouse results
- [trace-prompt-notes.md](trace-prompt-notes.md): the trace prompt and why each part is there
- [traces/](traces/): raw trace, Lighthouse reports and the scripts used
- [phone-shoe-page-plan.html](phone-shoe-page-plan.html): page plan
- [Pegasus 43 size and stock list.json](<Pegasus 43 size and stock list.json>): size and stock data

## Run it

```bash
npm install
npm run build
npm start
```

Open http://localhost:3000 and set the browser to a 375 × 812 phone.

## What works now

- Name, colourway, price and main photo (placeholder) at the top
- All 26 sizes with paired men's and women's labels
- Sold-out sizes greyed out in place; low-stock sizes marked with a dot
- Space reserved for the photo, price, font and stock states, so the grid doesn't move (measured: 0 px)
- The five `data-testid`s the launch check reads

## Not built yet

Size selection, status messages, Add to Bag, real photos and copy, and the live Vercel deployment. The price is assumed to be in USD.
