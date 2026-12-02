// Browser check for the site: desktop, tablet and phone; pointer, hover and scroll states.
// Needs playwright-core (npm i playwright-core) and a local server: python3 -m http.server 4173
// Usage: node scripts/qa_site.mjs <screenshot-dir>
import { chromium } from 'playwright-core';
const out = process.argv[2], base = 'http://localhost:4173';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const problems = [];
for (const [name, w, h] of [['desktop', 1280, 800], ['tablet', 820, 1100], ['mobile', 390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: name === 'mobile' });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push(`${name} console: ${m.text()}`); });
  page.on('pageerror', e => problems.push(`${name} pageerror: ${e.message}`));
  page.on('requestfailed', r => problems.push(`${name} failed request: ${r.url()}`));
  for (const route of ['/', '/research/', '/writing/', '/about/', '/work/']) {
    await page.goto(base + route, { waitUntil: 'networkidle' });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 1) problems.push(`${name} ${route}: horizontal overflow ${over}px`);
  }
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const box = await page.locator('#arm').boundingBox();
  // pointer in the open, then behind the occluder
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.35, { steps: 8 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/${name}_1_open.png`, clip: { x: 0, y: 0, width: w, height: Math.min(h, 620) } });
  await page.mouse.move(box.x + box.width * 0.68, box.y + box.height * 0.45, { steps: 12 });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${out}/${name}_2_hidden.png`, clip: { x: 0, y: 0, width: w, height: Math.min(h, 620) } });
  // topic chip
  if (name === 'mobile') await page.locator('.threads button[data-t="wm"]').tap(); else await page.locator('.threads button[data-t="wm"]').hover();
  await page.waitForTimeout(500);
  const hits = await page.locator('.home .xp-row.hit').count();
  if (hits !== 3) problems.push(`${name}: expected 3 world-model rows highlighted, got ${hits}`);
  // scroll through: every row must end up visible, one dot active
  await page.mouse.move(5, 5);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += Math.round(h * 0.6)) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(160); }
  await page.waitForTimeout(700);
  const stuck = await page.locator('.home .xp-row.pre').count();
  if (stuck) problems.push(`${name}: ${stuck} rows never faded in`);
  await page.evaluate(() => window.scrollTo(0, 900)); await page.waitForTimeout(500);
  const active = await page.locator('.home .xp-row.is-active').count();
  if (active !== 1) problems.push(`${name}: expected 1 active timeline row, got ${active}`);
  await page.screenshot({ path: `${out}/${name}_3_scrolled.png` });
  await ctx.close();
}
await browser.close();
console.log(problems.length ? problems.join('\n') : 'no problems found');
