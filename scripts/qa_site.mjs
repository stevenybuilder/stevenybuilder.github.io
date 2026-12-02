// Browser check for the site: desktop, laptop and phone; map hover, topic, click-to-jump and scroll states.
// Needs playwright-core (npm i playwright-core) and a local server: python3 -m http.server 4173
// Usage: node scripts/qa_site.mjs <screenshot-dir> [base-url]
import { chromium } from 'playwright-core';
const out = process.argv[2], base = process.argv[3] || 'http://localhost:4173';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const problems = [];
for (const [name, w, h] of [['desktop', 1440, 900], ['laptop', 1024, 768], ['mobile', 390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: name === 'mobile' });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push(`${name} console: ${m.text()}`); });
  page.on('pageerror', e => problems.push(`${name} pageerror: ${e.message}`));
  for (const route of ['/', '/research/', '/writing/', '/about/', '/work/']) {
    await page.goto(base + route, { waitUntil: 'networkidle' });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 1) problems.push(`${name} ${route}: horizontal overflow ${over}px`);
  }
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/${name}_1_top.png` });
  if (name !== 'mobile') {
    // hover a filled square: its column lights up, the readout names it, the seahorse swims over
    const cell = page.locator('.map .cell.l2[data-c="3"]').first();
    await cell.hover(); await page.waitForTimeout(900);
    const lit = await page.locator('.home .xp-row.hit').getAttribute('id');
    if (lit !== 'r-world-mechanics') problems.push(`${name}: hovering a column highlighted row "${lit}"`);
    const fish = await page.locator('.map .swimmer').boundingBox(), cb = await cell.boundingBox();
    if (Math.abs((fish.x + fish.width / 2) - (cb.x + cb.width / 2)) > 3) problems.push(`${name}: robot not under the hovered column`);
    await page.screenshot({ path: `${out}/${name}_2_column.png`, clip: { x: 0, y: 0, width: w, height: 640 } });
    await page.locator('.tlabel[data-t="wm"]').hover(); await page.waitForTimeout(500);
    const hits = await page.locator('.home .xp-row.hit').count();
    if (hits !== 3) problems.push(`${name}: expected 3 world-model rows highlighted, got ${hits}`);
    await page.screenshot({ path: `${out}/${name}_3_topic.png`, clip: { x: 0, y: 0, width: w, height: 640 } });
    // click a column label: the page scrolls to that row
    await page.locator('.clabel[data-c="7"]').click(); await page.waitForTimeout(1300);
    const inView = await page.evaluate(() => { const b = document.getElementById('r-corl-2026').getBoundingClientRect(); return b.top > 0 && b.bottom < innerHeight; });
    if (!inView) problems.push(`${name}: clicking CoRL did not scroll its row into view`);
    await page.screenshot({ path: `${out}/${name}_4_jump.png` });
  } else {
    await page.locator('.threads button[data-t="ml"]').tap(); await page.waitForTimeout(400);
    const hits = await page.locator('.home .xp-row.hit').count();
    if (hits < 8) problems.push(`mobile: machine learning chip highlighted only ${hits} rows`);
    await page.locator('.threads button[data-t="ml"]').tap();
  }
  await page.mouse.move(5, 5);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += Math.round(h * 0.6)) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(160); }
  await page.waitForTimeout(700);
  const stuck = await page.locator('.home .xp-row.pre').count();
  if (stuck) problems.push(`${name}: ${stuck} rows never faded in`);
  await page.evaluate(() => window.scrollTo(0, 1250)); await page.waitForTimeout(900);
  const active = await page.locator('.home .xp-row.is-active').count();
  if (active !== 1) problems.push(`${name}: expected 1 active timeline row, got ${active}`);
  if (name === 'desktop') {
    const shown = await page.locator('.mini.show').count();
    if (!shown) problems.push('desktop: docked mini map did not appear');
    const on = await page.locator('.mini .cell.on').count();
    if (!on) problems.push('desktop: mini map has no lit column');
  }
  await page.screenshot({ path: `${out}/${name}_5_scrolled.png` });
  await ctx.close();
}
await browser.close();
console.log(problems.length ? problems.join('\n') : 'no problems found');
