import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
const base = process.argv[2] || 'http://127.0.0.1:8877/';
const out = '/workspace/qa/peau-ph-ado/2026-12-31-dev/';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-CA' });
const p = await ctx.newPage();
const errs = []; p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); }); p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
const routes = (process.argv[3] || '#/,#/apprendre/ph,#/routine,#/guide,#/labo,#/quiz,#/ingredients,#/sources,#/apropos').split(',');
for (const r of routes) {
  await p.goto(base + r, { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  const name = (r.replace(/[#\/]/g, '_') || '_home');
  await p.screenshot({ path: out + 'local' + name + '.png' });
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log(r, 'overflow', ov);
}
console.log(errs.join('\n') || 'console clean');
await b.close();
