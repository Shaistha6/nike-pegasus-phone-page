import { chromium } from "playwright-core";
import { writeFileSync } from "node:fs";
const URL = "http://localhost:3417/";
const browser = await chromium.launch({ channel: "chrome" });
const results = [];
for (let run = 1; run <= 3; run++) {
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 562.5, downloadThroughput: (1474.56 * 1024) / 8, uploadThroughput: (675 * 1024) / 8 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    const w = window; w.__t = { samples: [], shifts: [], lcp: null, fontsReady: null };
    const sample = () => {
      const g = document.querySelector('[data-testid="size-grid"]');
      if (g) { const top = Math.round(g.getBoundingClientRect().top * 100) / 100; const s = w.__t.samples; if (!s.length || s[s.length - 1].top !== top) s.push({ t: Math.round(performance.now()), top }); }
      if (document.readyState !== "complete" || performance.now() < 8000) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
    new PerformanceObserver(l => { for (const e of l.getEntries()) w.__t.shifts.push({ t: Math.round(e.startTime), value: e.value, nodes: (e.sources || []).map(s => s.node?.dataset?.testid || s.node?.nodeName || "?") }); }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver(l => { const e = l.getEntries().at(-1); w.__t.lcp = { t: Math.round(e.startTime), el: e.element?.dataset?.testid || e.element?.nodeName }; }).observe({ type: "largest-contentful-paint", buffered: true });
    document.fonts.ready.then(() => { w.__t.fontsReady = Math.round(performance.now()); });
  });
  if (run === 1) await browser.startTracing(page, { path: "trace-run1.json", screenshots: true });
  await page.goto(URL, { waitUntil: "load", timeout: 120000 });
  await page.waitForLoadState("networkidle", { timeout: 120000 });
  await page.waitForTimeout(2000);
  if (run === 1) await browser.stopTracing();
  const r = await page.evaluate(() => {
    const t = window.__t;
    const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime;
    const res = performance.getEntriesByType("resource");
    const nav = performance.getEntriesByType("navigation")[0];
    const end = n => { const e = res.find(x => x.name.includes(n)); return e ? Math.round(e.responseEnd) : null; };
    const btn = sel => [...document.querySelectorAll(sel)].map(b => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); });
    const ids = ["size-grid", "size-button", "size-button-sold-out", "main-photo", "price"].map(id => [id, document.querySelectorAll(`[data-testid="${id}"]`).length]);
    const tops = t.samples.map(s => s.top);
    return {
      fcp: Math.round(fcp), lcp: t.lcp, htmlEnd: Math.round(nav.responseEnd), loadEnd: Math.round(nav.loadEventEnd),
      photoEnd: end("photo-placeholder"), fontEnd: end(".woff2"), fontsReady: t.fontsReady,
      priceInHtmlAtFirstSample: !!document.querySelector('[data-testid="price"]'),
      gridTopFirst: tops[0], gridTopLast: tops.at(-1), gridMovePx: Math.round((Math.max(...tops) - Math.min(...tops)) * 100) / 100, gridSamples: t.samples,
      cls: t.shifts.reduce((a, s) => a + s.value, 0), shifts: t.shifts,
      buttons: btn('[data-testid="size-button"]').length, soldOut: btn('[data-testid="size-button-sold-out"]').length,
      minButtonSide: Math.min(...btn('[data-testid="size-button"]'), ...btn('[data-testid="size-button-sold-out"]')),
      testIds: Object.fromEntries(ids), overflowX: document.documentElement.scrollWidth - innerWidth,
    };
  });
  if (run === 1) await page.screenshot({ path: "first-screen-375x812.png" });
  results.push({ run, ...r }); console.log(JSON.stringify({ run, ...r, gridSamples: r.gridSamples.length }));
  await ctx.close();
}
writeFileSync("trace-results.json", JSON.stringify(results, null, 2));
await browser.close();
