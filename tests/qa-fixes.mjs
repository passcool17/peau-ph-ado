// Contrôles des corrections du rapport QA de la 1.1.0. Usage : node tests/qa-fixes.mjs
// Serveur local intégré ; peut servir l’ancienne version 1.1.0 tirée de git pour tester la mise à jour.
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = process.env.QA_OUT || '/workspace/qa/peau-ph-ado/2026-12-31-v120-local/';
fs.mkdirSync(OUT, { recursive: true });
let served = root, pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('OK   ' + m); } else { fail++; console.log('ÉCHEC ' + m); } };
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg' };
const server = http.createServer((req, res) => {
  let u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (u.endsWith('/')) u += 'index.html';
  const f = path.join(served, u);
  if (!f.startsWith(served) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port + '/';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const errs = [];
async function open() {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-CA', timezoneId: 'America/Toronto' });
  const p = await ctx.newPage();
  p.setDefaultTimeout(5000);
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  return { ctx, p };
}
const routes = ['#/', '#/apprendre', '#/apprendre/ph', '#/naturel', '#/nettoyant', '#/avoine', '#/routine', '#/guide', '#/labo', '#/quiz', '#/ingredients', '#/sources', '#/apropos', '#/journal', '#/etiquette', '#/rappel'];
async function section(name, fn) {
  try { await fn(); } catch (e) { ok(false, name + ' : ' + e.message.split('\n')[0]); }
}

await section('lien d’évitement', async () => {
  const { ctx, p } = await open();
  for (const r of routes) {
    await p.goto(base + r, { waitUntil: 'networkidle' });
    await p.reload({ waitUntil: 'networkidle' });
    await p.waitForTimeout(150);
    const before = await p.$eval('main', (m) => m.querySelector('[data-view]')?.dataset.view);
    await p.keyboard.press('Tab');
    const onSkip = await p.evaluate(() => document.activeElement?.classList.contains('skip'));
    await p.keyboard.press('Enter');
    await p.waitForTimeout(250);
    const st = await p.evaluate(() => ({ hash: location.hash, view: main.querySelector('[data-view]')?.dataset.view, focus: document.activeElement?.id }));
    ok(onSkip && st.hash === r && st.view === before && st.focus === 'main', 'lien d’évitement ' + r + ' ' + JSON.stringify(st));
  }
  await ctx.close();
});

await section('mise à jour', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'peau-111-'));
  try {
    execFileSync('bash', ['-c', 'git archive 5a47927 | tar -x -C "$1"', '_', tmp], { cwd: root });
    served = tmp;
    const { ctx, p } = await open();
    let loads = 0;
    await p.goto(base + '#/apropos', { waitUntil: 'networkidle' });
    await p.evaluate(async () => { await navigator.serviceWorker.ready; });
    await p.waitForFunction(() => !!navigator.serviceWorker.controller);
    await p.reload({ waitUntil: 'networkidle' });
    const version = () => p.evaluate(() => (document.querySelector('main')?.textContent.match(/version (\d+\.\d+\.\d+)/) || [])[1]);
    ok((await version()) === '1.1.0', 'mise à jour : départ en 1.1.0');
    await p.evaluate(() => localStorage.setItem('peau.v1', JSON.stringify({ days: {}, quizBest: 7, quizLast: 7, quizTotal: 17, guideDone: 3 })));
    served = root;
    p.on('load', () => { loads++; });
    await p.reload({ waitUntil: 'load' });
    await p.waitForFunction(() => document.querySelector('main')?.textContent.includes('version 1.2.2'), null, { timeout: 10000 }).catch(() => {});
    await p.waitForTimeout(1200);
    const v = await version();
    const keys = await p.evaluate(() => caches.keys());
    ok(v === '1.2.2' && keys.includes('peau-ph-ado-1.2.2'), 'mise à jour : nouvelle interface après un seul rechargement manuel (version ' + v + ', chargements automatiques compris : ' + loads + ') ' + keys.join(','));
    ok(loads <= 2, 'mise à jour : pas de boucle de rechargement (' + loads + ')');
    ok(await p.evaluate(() => JSON.parse(localStorage.getItem('peau.v1')).guideDone === 3), 'mise à jour : données conservées');
    const n = loads;
    await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(800);
    ok(loads === n + 1, 'mise à jour : rechargement normal ensuite, sans rechargement supplémentaire');
    await ctx.close();

    const fresh = await open();
    let fl = 0; fresh.p.on('load', () => fl++);
    await fresh.p.goto(base, { waitUntil: 'networkidle' });
    await fresh.p.evaluate(async () => { await navigator.serviceWorker.ready; });
    await fresh.p.waitForTimeout(1000);
    ok(fl === 1, 'première installation : aucun rechargement automatique (' + fl + ')');
    await fresh.ctx.close();
  } finally { served = root; fs.rmSync(tmp, { recursive: true, force: true }); }
});

await section('minuit', async () => {
  const lists = [
    { name: 'routine', route: '#/routine', a: 'input[data-step="m-moist"]', b: 'input[data-step="m-sun"]', tab: '#tab-matin',
      saved: (s) => { const d = s.days['2027-01-01'] || {}; return [!!d['m-moist'], !!d['m-sun']]; } },
    { name: 'liste naturelle', route: '#/naturel', a: 'input[data-nat="n-morning"]', b: 'input[data-nat="n-evening"]',
      saved: (s) => { const d = s.natural?.['2027-01-01'] || {}; return [!!d['n-morning'], !!d['n-evening']]; } },
    { name: 'recette', route: '#/avoine', a: 'input[data-oat="0"]', b: 'input[data-oat="1"]',
      saved: (s) => [!!(s.oat?.day === '2027-01-01' && s.oat.done.includes(0)), !!(s.oat?.day === '2027-01-01' && s.oat.done.includes(1))] },
  ];
  for (const mode of ['interaction', 'interaction-première', 'visibilitychange', 'focus']) {
    for (const L of lists) {
      const { ctx, p } = await open();
      await p.clock.setSystemTime ? null : null;
      await p.clock.install({ time: new Date('2026-12-31T23:59:30-05:00') });
      await p.goto(base + L.route, { waitUntil: 'networkidle' });
      if (L.tab) await p.click(L.tab);
      await p.locator('label.check:has(' + L.a + ')').click();
      ok(await p.isChecked(L.a), L.name + ' (' + mode + ') : coche avant minuit');
      let loads = 0; p.on('load', () => loads++);
      await p.clock.setSystemTime(new Date('2027-01-01T00:00:20-05:00'));
      if (mode === 'interaction') await p.locator('label.check:has(' + L.b + ')').click();
      else if (mode === 'interaction-première') await p.locator('label.check:has(' + L.a + ')').click();
      else await p.evaluate((m) => { if (m === 'focus') window.dispatchEvent(new Event('focus')); else document.dispatchEvent(new Event('visibilitychange')); }, mode);
      await p.waitForTimeout(350);
      const vis = [await p.isChecked(L.a), await p.isChecked(L.b)];
      const s = await p.evaluate(() => JSON.parse(localStorage.getItem('peau.v1')));
      const saved = L.saved(s);
      const expected = mode === 'interaction' ? [false, true] : mode === 'interaction-première' ? [true, false] : [false, false];
      ok(JSON.stringify(vis) === JSON.stringify(expected) && JSON.stringify(saved) === JSON.stringify(expected) && loads === 0,
        L.name + ' (' + mode + ') : passage de minuit sans rechargement, affichage ' + JSON.stringify(vis) + ', enregistré ' + JSON.stringify(saved));
      await ctx.close();
    }
  }
});

await section('texte agrandi', async () => {
  const { ctx, p } = await open();
  await p.goto(base + '#/', { waitUntil: 'networkidle' });
  const f1 = await p.$eval('.tab', (e) => parseFloat(getComputedStyle(e).fontSize));
  const normal = await p.$$eval('.tab', (els) => els.map((e) => { const s = e.querySelector('span'); return s.scrollWidth <= s.clientWidth + 1 && s.getBoundingClientRect().width > 10; }));
  ok(normal.every(Boolean), 'onglets à 100 % : les 5 libellés sont visibles et entiers');
  for (const width of [412, 360]) {
    await p.setViewportSize({ width, height: 915 });
    await p.addStyleTag({ content: 'html{font-size:200%}' });
    await p.waitForTimeout(700);
    const m = await p.evaluate(() => {
      const h = document.querySelector('.hero-grid'), a = document.querySelector('.hero-art').getBoundingClientRect(), t = h.querySelector('h1').parentElement.getBoundingClientRect(), g = h.getBoundingClientRect();
      const tabs = [...document.querySelectorAll('.tab')].map((e) => {
        const r = e.getBoundingClientRect(), s = e.querySelector('span'), sr = s.getBoundingClientRect();
        const visible = sr.width > 2 && sr.height > 2;
        return { name: e.getAttribute('aria-label') || e.textContent.trim(), w: r.width, h: r.height, fits: !visible || (sr.left >= r.left - 1 && sr.right <= r.right + 1 && s.scrollWidth <= s.clientWidth + 1), font: parseFloat(getComputedStyle(e).fontSize) };
      });
      return { above: a.bottom <= t.top + 1, ratio: t.width / g.width, avatar: a.width, tabs };
    });
    ok(m.above && m.ratio >= .95, width + ' px, texte 200 % : avatar au-dessus du texte, texte sur toute la largeur (' + Math.round(m.ratio * 100) + ' %)');
    ok(m.tabs.length === 5 && m.tabs.every((t) => t.font >= f1 * 1.8 && t.w >= 44 && t.h >= 44 && t.fits && t.name.length > 2), width + ' px, texte 200 % : onglets agrandis et utilisables ' + JSON.stringify(m.tabs.map((t) => [t.name, Math.round(t.font), t.fits])));
  }
  await p.setViewportSize({ width: 412, height: 915 });
  await p.waitForTimeout(400);
  await p.screenshot({ path: OUT + 'local-qa-texte-200.png' });
  await p.goto(base + '#/', { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: 'html{font-size:100%}' });
  await p.waitForTimeout(300);
  const back = await p.$$eval('.tab span', (els) => els.every((e) => e.getBoundingClientRect().width > 10));
  ok(back, 'retour à 100 % : libellés des onglets de nouveau visibles');
  await ctx.close();
});

await section('labo', async () => {
  const { ctx, p } = await open();
  await p.goto(base + '#/labo', { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  for (const scale of ['100%', '200%']) {
    await p.addStyleTag({ content: 'html{font-size:' + scale + '}' });
    const m = await p.evaluate(() => {
      const r = document.querySelector('#lab-range'), cs = getComputedStyle(r, '::-webkit-slider-thumb');
      const rr = r.getBoundingClientRect(), mk = document.querySelector('.scale-skin'), mr = mk.getBoundingClientRect(), lab = mk.querySelector('span').getBoundingClientRect();
      const th = parseFloat(cs.height);
      return { thumbTop: rr.top + (rr.height - th) / 2, markerBottom: mr.bottom, labelTop: lab.top, cardTop: document.querySelector('#lab-card').getBoundingClientRect().top, z: getComputedStyle(mk).zIndex };
    });
    ok(m.markerBottom <= m.thumbTop && m.labelTop >= m.cardTop, 'labo ' + scale + ' : repère 4,5-5,5 entièrement au-dessus du curseur ' + JSON.stringify(m));
  }
  await p.addStyleTag({ content: 'html{font-size:100%}' });
  await p.locator('.scale').screenshot({ path: OUT + 'local-qa-labo.png' });
  await ctx.close();
});

await section('axe bonnes pratiques', async () => {
  const { ctx, p } = await open();
  await p.goto(base + '#/nettoyant', { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  await p.evaluate(fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8'));
  const res = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((v) => v.id + ':' + v.nodes.length));
  ok(res.length === 0, 'Mon nettoyant : axe avec bonnes pratiques ' + JSON.stringify(res));
  await ctx.close();
});

ok(errs.length === 0, 'console sans erreur ' + JSON.stringify(errs));
await b.close();
server.close();
console.log(pass + ' réussis, ' + fail + ' échecs');
process.exit(fail ? 1 : 0);
