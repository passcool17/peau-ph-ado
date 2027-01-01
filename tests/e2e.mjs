// Test navigateur de « Ma peau et son pH ». Usage : node tests/e2e.mjs [URL]
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const base = (process.argv[2] || 'http://127.0.0.1:8877/').replace(/\/?$/, '/');
const OUT = process.env.QA_OUT || '/workspace/qa/peau-ph-ado/2026-12-31-v120-local/';
fs.mkdirSync(OUT, { recursive: true });
const tag = base.startsWith('https://') ? 'live' : 'local';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('OK   ' + m); } else { fail++; console.log('ÉCHEC ' + m); } };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });

async function open(opts = {}) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-CA', timezoneId: 'America/Toronto', ...opts });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push(e.message));
  const bad = [];
  p.on('response', (r) => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  const ext = [];
  p.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== new URL(base).origin) ext.push(r.url()); });
  await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  return { ctx, p, errs, bad, ext };
}
const overflow = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const routes = ['#/', '#/apprendre', '#/apprendre/ph', '#/apprendre/nettoyage', '#/apprendre/rougeurs', '#/apprendre/routine', '#/naturel', '#/nettoyant', '#/avoine', '#/routine', '#/guide', '#/labo', '#/quiz', '#/ingredients', '#/sources', '#/apropos', '#/journal', '#/etiquette', '#/rappel'];

// --- portrait 412x915 : toutes les vues ---
const { ctx, p, errs, bad, ext } = await open();
let clsMax = 0;
for (const r of routes) {
  await p.goto(base + r, { waitUntil: 'networkidle' });
  await p.waitForTimeout(400);
  const h1 = await p.$$eval('h1', (h) => h.length);
  ok(h1 === 1, r + ' : un seul h1 (' + h1 + ')');
  ok((await overflow(p)) <= 0, r + ' : pas de débordement horizontal');
  const cls = await p.evaluate(() => window.__cls); clsMax = Math.max(clsMax, cls);
  const small = await p.evaluate(() => [...document.querySelectorAll('button, a, input[type=checkbox], summary, label.check')].filter((e) => e.offsetParent && !e.classList.contains('skip')).map((e) => { const t = e.matches('input') ? e.closest('label') : e; const b = t.getBoundingClientRect(); return [e.textContent.trim().slice(0, 30) || e.getAttribute('aria-label'), Math.round(b.width), Math.round(b.height)]; }).filter(([, w, h]) => w < 44 || h < 44));
  ok(small.length === 0, r + ' : cibles ≥ 44 px ' + JSON.stringify(small));
}
ok(clsMax <= 0.1, 'CLS max ' + clsMax.toFixed(4));

// sections dépliables
await p.goto(base + '#/apprendre', { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
ok((await p.$$eval('details.sec', (d) => d.length)) === 4, 'Apprendre : 4 sections dépliables');
await p.click('details.sec[data-sec="nettoyage"] > summary');
ok(await p.$eval('details.sec[data-sec="nettoyage"]', (d) => d.open), 'section Nettoyage s’ouvre');
await p.screenshot({ path: OUT + tag + '-apprendre-nettoyage.png' });
await p.click('button[data-word="syndet"]');
ok(await p.$eval('#sheet', (d) => d.open && d.textContent.includes('sans savon')), 'mot « syndet » ouvre la feuille du bas');
await p.keyboard.press('Escape');
ok(!(await p.$eval('#sheet', (d) => d.open)), 'Échap ferme la feuille');

// routine : cocher, recharger, soir
await p.goto(base + '#/routine', { waitUntil: 'networkidle' });
await p.click('#tab-matin');
const boxes = await p.$$('input[data-step]');
for (const bx of boxes) await bx.check();
await p.click('#tab-soir');
for (const bx of await p.$$('input[data-step]')) await bx.check();
let st = await p.$eval('#routine-status', (e) => e.textContent);
ok(/complète/.test(st), 'routine complète : ' + st);
await p.reload({ waitUntil: 'networkidle' });
const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('peau.v1')));
ok(Object.values(Object.values(stored.days)[0]).filter(Boolean).length === 5, 'routine gardée après rechargement');
ok(/Série : 1 jour/.test(await p.$eval('#streak-line', (e) => e.textContent)), 'série de 1 jour');
await p.screenshot({ path: OUT + tag + '-routine-complete.png' });
// jour suivant : remise à zéro
await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('peau.v1')); const k = Object.keys(s.days)[0]; const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() - 1); const y = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); s.days = { [y]: s.days[k] }; localStorage.setItem('peau.v1', JSON.stringify(s)); });
await p.reload({ waitUntil: 'networkidle' });
ok((await p.$$eval('input[data-step]:checked', (c) => c.length)) === 0, 'nouveau jour : cases remises à zéro');
ok(/Série : 1 jour/.test(await p.$eval('#streak-line', (e) => e.textContent)), 'série conservée depuis hier');

// guide + minuteur
await p.goto(base + '#/guide', { waitUntil: 'networkidle' });
for (let i = 0; i < 2; i++) await p.click('#g-next');
ok(await p.$('#timer'), 'étape massage : minuteur présent');
await p.click('#t-toggle');
await p.waitForTimeout(3000);
const n1 = Number(await p.$eval('#timer-num', (e) => e.textContent));
ok(n1 >= 2 && n1 <= 4, 'minuteur avance (' + n1 + ' s)');
await p.screenshot({ path: OUT + tag + '-guide-minuteur.png' });
await p.click('#t-toggle');
await p.click('#t-reset');
ok((await p.$eval('#timer-num', (e) => e.textContent)) === '0', 'minuteur remis à zéro');
for (let i = 0; i < 3; i++) await p.click('#g-next');
ok(await p.$('#g-finish'), 'dernière étape : bouton Terminé');

// labo
await p.goto(base + '#/labo', { waitUntil: 'networkidle' });
await p.click('[data-lab="soap"]');
let pill = await p.$eval('.pill', (e) => e.textContent);
ok(/fragilisée/.test(pill) && /9,5/.test(await p.$eval('.ph-read', (e) => e.textContent)), 'savon classique : ' + pill);
await p.screenshot({ path: OUT + tag + '-labo-savon.png' });
await p.click('[data-lab="water"]');
ok(/surveiller/.test(await p.$eval('.pill', (e) => e.textContent)), 'eau : à surveiller');
await p.$eval('#lab-range', (r) => { r.value = '5.2'; r.dispatchEvent(new Event('input', { bubbles: true })); });
ok(/protégée/.test(await p.$eval('.pill', (e) => e.textContent)), 'curseur à 5,2 : barrière protégée');

// ingrédients
await p.goto(base + '#/ingredients', { waitUntil: 'networkidle' });
await p.click('[data-ingchip="ceramides"]');
ok(/lipides/.test(await p.$eval('#ing-detail', (e) => e.textContent)), 'ingrédient céramides expliqué');

// --- v1.1.0 : Au naturel ---
await p.goto(base + '#/', { waitUntil: 'networkidle' });
for (const width of [412, 360]) {
  await p.setViewportSize({ width, height: 915 });
  const tabs = await p.$$eval('#tabs .tab', (els) => els.map((e) => {
    const b = e.getBoundingClientRect(); const sp = e.querySelector('span'); const rg = document.createRange(); rg.selectNodeContents(sp);
    const t = rg.getBoundingClientRect();
    return { label: sp.textContent, w: b.width, h: b.height, fits: t.left >= b.left - .5 && t.right <= b.right + .5 && sp.scrollWidth <= sp.clientWidth + 1 };
  }));
  ok(tabs.length === 5 && tabs.every((t) => t.w >= 44 && t.h >= 44 && t.fits), width + ' px : 5 onglets, cibles ≥ 44 px, libellés entiers ' + JSON.stringify(tabs.map((t) => [t.label, Math.round(t.w), t.fits])));
}
await p.setViewportSize({ width: 412, height: 915 });
await p.click('#tabs a[href="#/naturel"]');
await p.waitForSelector('[data-view="natural"]'); await p.waitForTimeout(600);
ok((await p.$eval('#tabs [aria-current="page"]', (e) => e.textContent.trim())) === 'Au naturel', 'onglet Au naturel actif');
ok((await p.$eval('main', (e) => e.textContent)).includes('Pas un avis médical.'), 'Au naturel : avertissement médical');
await p.screenshot({ path: OUT + tag + '-naturel-accueil.png' });

const { SORT, NATURAL_ROUTINE } = await import('../js/data.js');
const before = await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('peau.v1')).days));
await p.click('[data-jump="nat-check"]');
await p.click('label.check:has([data-nat="n-morning"])');
await p.click('label.check:has([data-nat="n-evening"])');
ok((await p.$eval('#nat-status', (e) => e.textContent)) === '2 sur ' + NATURAL_ROUTINE.length + ' aujourd’hui', 'checklist naturelle : compteur');
await p.reload({ waitUntil: 'networkidle' });
ok(await p.isChecked('[data-nat="n-morning"]') && await p.isChecked('[data-nat="n-evening"]'), 'checklist naturelle gardée après rechargement');
ok(before === await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('peau.v1')).days)), 'checklist naturelle séparée de la routine habituelle');
await p.click('label.check:has([data-nat="n-evening"])');
ok(!(await p.isChecked('[data-nat="n-evening"]')), 'checklist naturelle : décocher');

async function swipeCard(dir) {
  await p.locator('#sort-card').scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  const b = await p.locator('#sort-card').boundingBox();
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let k = 1; k <= 6; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dir * k * 20, y }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach();
  await p.waitForTimeout(250);
}
await p.locator('#sort').scrollIntoViewIfNeeded();
await p.waitForTimeout(700);
await p.locator('#sort').screenshot({ path: OUT + tag + '-naturel-jeu.png' });
for (let i = 0; i < SORT.length; i++) {
  const c = SORT[i];
  const choice = i === 2 ? !c.good : c.good;
  if (i < 2) await swipeCard(choice ? 1 : -1);
  else await p.click('[data-sort="' + (choice ? 'good' : 'avoid') + '"]');
  const ex = await p.$('.sort-explain');
  const txt = ex ? await ex.textContent() : '';
  if (i < 3) ok(txt.includes(c.why) && txt.includes(i === 2 ? 'Pas tout à fait' : 'Bonne réponse'), 'tri carte ' + (i + 1) + (i < 2 ? ' (glissement tactile)' : ' (toucher)') + ' : ' + c.name);
  if (i === 0) {
    const aligned = await p.$eval('#sort-next', (e) => { const b = e.getBoundingClientRect(), s = e.querySelector('svg').getBoundingClientRect(); return b.height <= 56 && Math.abs((b.top + b.bottom) / 2 - (s.top + s.bottom) / 2) < 3; });
    ok(aligned, 'tri naturel : bouton Suivant sur une ligne');
  }
  if (i === 1) { await p.waitForTimeout(350); await p.locator('#sort').screenshot({ path: OUT + tag + '-naturel-jeu-reponse.png' }); }
  await p.click('#sort-next');
}
const sortScore = await p.$eval('#sort', (e) => e.textContent);
ok(sortScore.includes((SORT.length - 1) + '/' + SORT.length), 'tri naturel terminé : ' + (SORT.length - 1) + '/' + SORT.length);
await p.click('#sort-reset');
ok((await p.$eval('.sort-name', (e) => e.textContent)) === SORT[0].name, 'tri naturel : rejouer');

await p.$$eval('[data-view="natural"] details', (d) => d.forEach((x) => (x.open = true)));
await p.waitForTimeout(500);
ok((await overflow(p)) <= 0, 'Au naturel tout ouvert : pas de débordement');
await p.locator('#sec-nat-eviter').screenshot({ path: OUT + tag + '-naturel-eviter.png' });
await p.click('#sec-nat-eviter a[href="#/labo"]');
await p.waitForSelector('[data-view="lab"]');
for (const [id, val] of [['lemon', '2,0'], ['bicarb', '8,3']]) {
  await p.click('[data-lab="' + id + '"]');
  ok((await p.$eval('.ph-read', (e) => e.textContent)) === val && /fragilisée/.test(await p.$eval('.pill', (e) => e.textContent)), 'labo ' + id + ' : pH ' + val + ', barrière fragilisée');
}

// anciens scores du quiz sur 10
await p.goto(base + '#/quiz', { waitUntil: 'networkidle' });
await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('peau.v1')); s.quizBest = 8; s.quizLast = 7; delete s.quizTotal; localStorage.setItem('peau.v1', JSON.stringify(s)); });
await p.reload({ waitUntil: 'networkidle' });
ok((await p.$eval('main', (e) => e.textContent)).includes('Ton ancien record : 8/10'), 'ancien score du quiz conservé sur 10');
await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('peau.v1')); s.quizBest = null; s.quizLast = null; delete s.quizLegacy; localStorage.setItem('peau.v1', JSON.stringify(s)); });
await p.reload({ waitUntil: 'networkidle' });

// --- v1.1.0 : Mon nettoyant ---
await p.goto(base + '#/', { waitUntil: 'networkidle' });
await p.click('.tile[href="#/nettoyant"]');
await p.waitForSelector('[data-view="product"]'); await p.waitForTimeout(700);
ok((await p.$eval('#tabs [aria-current="page"]', (e) => e.textContent.trim())) === 'Apprendre', 'Mon nettoyant accessible depuis l’accueil');
ok((await p.$eval('.verdict', (e) => e.textContent)).includes('bon nettoyant, mais pas le meilleur choix'), 'Mon nettoyant : verdict');
await p.screenshot({ path: OUT + tag + '-nettoyant-accueil.png' });
const { INCI } = await import('../js/data.js');
ok((await p.$$('[data-inci]')).length === 23, 'Mon nettoyant : 23 ingrédients affichés');
let inciOk = true;
for (let i = 0; i < INCI.length; i++) {
  await p.click('[data-inci="' + i + '"]');
  const txt = await p.$eval('#sheet', (d) => d.open ? d.textContent : '');
  const g = INCI[i];
  if (!txt.includes(g.inci) || !txt.includes(g.role) || !txt.includes(g.text) || !txt.includes(g.flag === 'ok' ? 'OK' : 'Attention')) inciOk = false;
  if (i === 22) { await p.waitForTimeout(450); await p.screenshot({ path: OUT + tag + '-nettoyant-ingredient.png' }); }
  await p.keyboard.press('Escape');
}
ok(inciOk, 'Mon nettoyant : chaque ingrédient ouvre son explication');
await p.click('[data-inci-filter="attention"]');
ok((await p.$$('[data-inci]')).length === 2, 'Mon nettoyant : filtre Attention');
await p.click('[data-inci-filter="all"]');
ok((await p.$$('[data-inci]')).length === 23, 'Mon nettoyant : retour à tous les ingrédients');
const cmp = await p.$$eval('.cmp tbody tr', (rs) => rs.map((r) => r.textContent));
ok(cmp.length === 5 && cmp.some((r) => r.includes('Sulfate SLES')) && (await p.$$('#compare a[href^="http"]')).length === 0, 'Mon nettoyant : tableau comparatif sans lien d’achat');
await p.locator('#compare').evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
await p.waitForTimeout(300);
await p.screenshot({ path: OUT + tag + '-nettoyant-comparaison.png' });

async function decide(answers) {
  for (const a of answers) await p.click('[data-dec="' + a + '"]');
  return p.$eval('#dec-result', (e) => ({ id: e.dataset.result, text: e.textContent }));
}
let dec = await decide(['yes', 'no', 'no', 'no']);
ok(dec.id === 'keep' && dec.text.includes('une fois par jour'), 'décision : garder si confortable');
await p.click('[data-dec-reset]');
await p.click('[data-dec="yes"]');
await p.click('[data-dec-back]');
ok((await p.$eval('#decision', (e) => e.textContent)).includes('Question 1 sur 4'), 'décision : retour à la question précédente');
dec = await decide(['yes', 'yes', 'no', 'yes']);
ok(dec.id === 'sensibio' && dec.text.includes('Prix indicatif') && dec.text.includes('Sébium'), 'décision : rougeurs et boutons, Sensibio et prix indicatif');
await p.locator('#decision').screenshot({ path: OUT + tag + '-nettoyant-decision.png' });
await p.click('[data-dec-reset]');
dec = await decide(['yes', 'no', 'yes', 'no']);
ok(dec.id === 'cerave' && dec.text.includes('CeraVe Nettoyant hydratant'), 'décision : peau sèche, CeraVe');
await p.click('[data-dec-reset]');
dec = await decide(['no', 'no', 'yes', 'no']);
ok(dec.id === 'sensibio' && dec.text.includes('CeraVe'), 'décision : inconfort et peau sèche');
await p.click('[data-dec-reset]');

for (const from of ['#/apprendre', '#/routine']) {
  await p.goto(base + from, { waitUntil: 'networkidle' });
  await p.waitForTimeout(400);
  ok(!!(await p.$('main a[href="#/nettoyant"]')), 'lien vers Mon nettoyant depuis ' + from);
}
await p.goto(base + '#/quiz', { waitUntil: 'networkidle' });
await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('peau.v1')); s.quizBest = 11; s.quizLast = 10; s.quizTotal = 13; localStorage.setItem('peau.v1', JSON.stringify(s)); });
await p.reload({ waitUntil: 'networkidle' });
ok((await p.$eval('main', (e) => e.textContent)).includes('Ton ancien record : 11/13'), 'score du quiz de 13 questions conservé sur 13');
await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('peau.v1')); s.quizBest = null; s.quizLast = null; delete s.quizLegacy; delete s.quizTotal; localStorage.setItem('peau.v1', JSON.stringify(s)); });
await p.reload({ waitUntil: 'networkidle' });

// --- v1.1.0 : recette lait d’avoine ---
await p.goto(base + '#/naturel', { waitUntil: 'networkidle' });
await p.waitForTimeout(400);
await p.locator('.oat-card').scrollIntoViewIfNeeded();
await p.screenshot({ path: OUT + tag + '-naturel-recette-carte.png' });
await p.click('.oat-card');
await p.waitForSelector('[data-view="oat"]'); await p.waitForTimeout(600);
ok((await p.$eval('#tabs [aria-current="page"]', (e) => e.textContent.trim())) === 'Au naturel', 'recette avoine ouverte depuis Au naturel');
await p.screenshot({ path: OUT + tag + '-avoine-recette.png' });
const oatBoxes = await p.$$('label.check:has([data-oat])');
for (let i = 0; i < oatBoxes.length; i++) await oatBoxes[i].click();
ok((await p.$eval('#oat-progress', (e) => e.textContent)).includes('toutes les étapes'), 'recette avoine : toutes les étapes cochées');
await p.reload({ waitUntil: 'networkidle' });
ok((await p.$$('[data-oat]:checked')).length === oatBoxes.length, 'recette avoine : étapes gardées après rechargement');
await p.click('[data-oat-min="10"]');
ok((await p.$eval('#oat-time', (e) => e.textContent)) === '10:00', 'recette avoine : minuteur 10 minutes');
await p.click('[data-oat-min="5"]');
await p.click('#oat-toggle');
await p.waitForTimeout(1300);
const oatLeft = await p.$eval('#oat-time', (e) => e.textContent);
ok(oatLeft !== '05:00' && /^04:5\d$/.test(oatLeft), 'recette avoine : compte à rebours ' + oatLeft);
await p.click('#oat-toggle');
ok((await p.$eval('#oat-toggle', (e) => e.textContent)).includes('Reprendre'), 'recette avoine : pause du minuteur');
await p.locator('.oat-timer').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
await p.screenshot({ path: OUT + tag + '-avoine-minuteur.png' });
await p.click('#oat-timer-reset');
ok((await p.$eval('#oat-time', (e) => e.textContent)) === '05:00', 'recette avoine : minuteur remis à zéro');
await p.click('#oat-reset');
ok((await p.$$('[data-oat]:checked')).length === 0, 'recette avoine : recette remise à zéro');
await p.click('main a.back');
await p.waitForSelector('[data-view="natural"]');

// illustrations
await p.goto(base + '#/', { waitUntil: 'networkidle' });
await p.waitForSelector('.hero-art');
await p.waitForTimeout(600);
ok(await p.$eval('.hero-art', (e) => e.innerHTML.includes('#ebca82')), 'accueil : nouvelle illustration blonde');
await p.screenshot({ path: OUT + tag + '-accueil-avatar.png' });
await p.goto(base + '#/labo', { waitUntil: 'networkidle' });
const faces = [];
for (const id of ['skin', 'water', 'soap']) {
  await p.click('[data-lab="' + id + '"]');
  faces.push(await p.$eval('.face', (e) => ({ label: e.getAttribute('aria-label'), html: e.innerHTML, crack: Number(e.querySelector('.crack').getAttribute('opacity')) })));
  await p.waitForTimeout(150);
  await p.locator('.face').screenshot({ path: OUT + tag + '-labo-avatar-' + id + '.png' });
}
ok(faces.every((f) => f.html.includes('#ebca82')) && faces[0].crack === 0 && faces[1].crack > 0 && faces[2].crack === 1 && /calme/.test(faces[0].label) && /fragilisée/.test(faces[2].label), 'labo : illustration et expressions conservées');

// quiz complet
await p.goto(base + '#/quiz', { waitUntil: 'networkidle' });
await p.click('#q-start');
const { QUIZ } = await import('../js/data.js');
for (let i = 0; i < QUIZ.length; i++) {
  const pick = i === 3 ? (QUIZ[i].c + 1) % 3 : QUIZ[i].c;
  await p.click('[data-ans="' + pick + '"]');
  if (i === 0) { ok(await p.$('.explain'), 'explication après la réponse'); await p.screenshot({ path: OUT + tag + '-quiz-question.png' }); }
  await p.click('#q-next');
}
const score = await p.$eval('.score-big', (e) => e.textContent);
ok(score === '16/17', 'score du quiz ' + score);
await p.screenshot({ path: OUT + tag + '-quiz-resultat.png' });
await p.reload({ waitUntil: 'networkidle' });
ok(/record : 16\/17/.test(await p.$eval('main', (e) => e.textContent)), 'record gardé après rechargement');

// service worker + hors ligne
await p.goto(base, { waitUntil: 'networkidle' });
const swState = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return { scope: r.scope, keys: await caches.keys() }; });
ok(swState.keys.includes('peau-ph-ado-1.2.2'), 'service worker installé, cache ' + swState.keys.join(','));
await ctx.setOffline(true);
for (const r of ['#/', '#/naturel', '#/nettoyant', '#/avoine', '#/apprendre/rougeurs', '#/routine', '#/labo', '#/quiz', '#/sources', '#/journal', '#/etiquette', '#/rappel']) {
  await p.goto(base + r, { waitUntil: 'load' }).catch(() => {});
  await p.reload({ waitUntil: 'load' }).catch(() => {}); await p.waitForTimeout(300);
  ok((await p.$$eval('h1', (h) => h.length)) === 1, 'hors ligne ' + r);
}
await p.screenshot({ path: OUT + tag + '-hors-ligne.png' });
await ctx.setOffline(false);
ok(errs.length === 0, 'console sans erreur ' + JSON.stringify(errs));
ok(bad.length === 0, 'aucune réponse ≥ 400 ' + JSON.stringify(bad));
ok(ext.length === 0, 'aucune requête externe ' + JSON.stringify(ext));
// --- v1.2.0 ---
{
  await p.goto(base + '#/', { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  const art = await p.$eval('.hero-art', (e) => { const b = e.getBoundingClientRect(); return { w: b.width, shown: getComputedStyle(e).display !== 'none' }; });
  ok(art.shown && art.w >= 180, 'accueil : illustration agrandie (' + Math.round(art.w) + ' px)');
  await p.screenshot({ path: OUT + tag + '-accueil.png' });
  await p.setViewportSize({ width: 360, height: 800 });
  const art360 = await p.$eval('.hero-art', (e) => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width >= 150);
  ok(art360 && (await overflow(p)) <= 0, 'accueil 360 px : illustration visible, pas de débordement');
  await p.setViewportSize({ width: 412, height: 915 });
  await p.goto(base + '#/naturel', { waitUntil: 'networkidle' });
  await p.waitForSelector('main [data-view=natural]');
  const natTxt = await p.$eval('main', (e) => e.textContent);
  ok(natTxt.includes('2 cuillères à soupe d’avoine colloïdale') && !natTxt.includes('une cuillère d’avoine'), 'routine naturelle : 2 cuillères à soupe d’avoine');

  // série et fleur
  await p.goto(base + '#/routine', { waitUntil: 'networkidle' });
  await p.evaluate(() => localStorage.removeItem('peau.v1'));
  await p.reload({ waitUntil: 'networkidle' });
  ok(await p.$('.streak-card .flower'), 'série : fleur affichée');
  const stage0 = await p.$eval('.streak-card', (e) => e.textContent);
  await p.click('#tab-matin');
  for (const bx of await p.$$('input[data-step]')) await bx.check();
  await p.click('#tab-soir');
  for (const bx of await p.$$('input[data-step]')) await bx.check();
  const stage1 = await p.$eval('.streak-card', (e) => e.textContent);
  ok(/1 jour de suite/.test(stage1) && /pousse/.test(stage1) && stage0 !== stage1, 'série : la fleur pousse après la routine complète (' + stage1.replace(/\s+/g, ' ').slice(0, 90) + ')');
  await p.locator('.streak-card').screenshot({ path: OUT + tag + '-serie-fleur.png' });
  // jour manqué : message doux
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('peau.v1')); const k = Object.keys(s.days)[0]; const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() - 3); const y = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); s.days = { [y]: s.days[k] }; localStorage.setItem('peau.v1', JSON.stringify(s)); });
  await p.reload({ waitUntil: 'networkidle' });
  const missed = await p.$eval('#streak-msg', (e) => e.textContent);
  ok(/pas grave/.test(missed) && /record : 1 jour/.test(await p.$eval('.streak-card', (e) => e.textContent)), 'série : jour manqué, message doux et record gardé');

  // journal
  await p.goto(base + '#/journal', { waitUntil: 'networkidle' }); await p.waitForTimeout(400);
  await p.click('[data-jk="r"][data-jv="2"]');
  await p.click('[data-jk="b"][data-jv="1"]');
  await p.click('[data-jk="s"][data-jv="0"]');
  await p.click('[data-jtag="avoine"]');
  ok((await p.getAttribute('[data-jk="r"][data-jv="2"]', 'aria-pressed')) === 'true', 'journal : niveau choisi');
  await p.reload({ waitUntil: 'networkidle' });
  ok((await p.getAttribute('[data-jk="b"][data-jv="1"]', 'aria-pressed')) === 'true' && (await p.getAttribute('[data-jtag="avoine"]', 'aria-pressed')) === 'true', 'journal : gardé après rechargement');
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('peau.v1'));
    const t = new Date(); const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    for (let i = 1; i <= 6; i++) { const d = new Date(t); d.setDate(d.getDate() - i); const av = i % 2 === 0; s.journal[iso(d)] = av ? { r: 0, b: 0, s: 1, tags: ['avoine'] } : { r: 3, b: 2, s: 2, tags: [] }; }
    localStorage.setItem('peau.v1', JSON.stringify(s));
  });
  await p.reload({ waitUntil: 'networkidle' });
  const help = await p.$eval('#j-help', (e) => e.textContent);
  ok(/Lait d’avoine : ta peau semble plus calme/.test(help) && /pas une preuve/.test(help), 'journal : ce qui semble aider (' + help.replace(/\s+/g, ' ').slice(0, 120) + ')');
  ok((await p.$$eval('#j-chart circle', (c) => c.length)) >= 12, 'journal : graphique tracé');
  await p.click('[data-jrange="30"]');
  ok((await p.getAttribute('[data-jrange="30"]', 'aria-pressed')) === 'true', 'journal : période 30 jours');
  await p.click('[data-jrange="14"]');
  await p.screenshot({ path: OUT + tag + '-journal.png', fullPage: true });
  const dl = p.waitForEvent('download');
  await p.click('#j-export');
  const d = await dl;
  ok(d.suggestedFilename() === 'journal-de-peau.json', 'journal : export ' + d.suggestedFilename());
  await p.click('#j-erase');
  await p.click('#j-erase-no');
  ok(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('peau.v1')).journal).length > 0), 'journal : annuler garde les notes');
  await p.click('#j-erase');
  await p.click('#j-erase-yes');
  ok(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('peau.v1')).journal || {}).length === 0), 'journal : effacé après confirmation');
  ok(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('peau.v1')).days).length > 0), 'journal : effacer le journal garde la routine');

  // étiquette
  await p.goto(base + '#/etiquette', { waitUntil: 'networkidle' }); await p.waitForTimeout(400);
  ok(/Outil d’information/.test(await p.$eval('main', (e) => e.textContent)), 'étiquette : outil d’information');
  await p.click('#label-example');
  const lab = await p.$eval('#label-results', (e) => e.textContent);
  ok(/23 ingrédients lus/.test(lab) && /Parfum/.test(lab) && /Sulfate plus doux \(SLES\)/.test(lab) && /Glycérine/.test(lab), 'étiquette : exemple Atoderm analysé');
  ok((await p.$$eval('#label-results a.src-chip', (a) => a.length)) >= 3, 'étiquette : repères reliés aux sources');
  await p.locator('#label-results').screenshot({ path: OUT + tag + '-etiquette-exemple.png' });
  await p.fill('#label-input', 'Aqua, Sodium Lauryl Sulfate, Alcohol Denat., Linalool, Glycolic Acid');
  await p.click('#label-check');
  const lab2 = await p.$eval('#label-results', (e) => e.textContent);
  ok(/Sulfate fort \(SLS\)/.test(lab2) && /Alcool dénaturé/.test(lab2) && /Allergène de parfum/.test(lab2) && /Acide exfoliant/.test(lab2), 'étiquette : liste saisie analysée');
  await p.click('#label-clear');
  ok(/Colle ou écris/.test(await p.$eval('#label-results', (e) => e.textContent)), 'étiquette : effacer');
  await p.fill('#label-input', '<img src=x onerror=alert(1)>, Parfum');
  await p.click('#label-check');
  ok((await p.$$('#label-results img')).length === 0, 'étiquette : texte collé affiché sans HTML');

  // rappel
  await p.goto(base + '#/rappel', { waitUntil: 'networkidle' }); await p.waitForTimeout(400);
  const rem = await p.$eval('main', (e) => e.textContent);
  ok(/pas de serveur de notifications/.test(rem) && /ouverte ou a été utilisée récemment/.test(rem) && /alarme/.test(rem), 'rappel : limites expliquées et solutions de rechange');
  await p.fill('#rem-time', '21:15');
  await p.dispatchEvent('#rem-time', 'change');
  const icsP = p.waitForEvent('download');
  await p.click('#rem-ics');
  const ics = await icsP;
  const icsBody = fs.readFileSync(await ics.path(), 'utf8');
  ok(ics.suggestedFilename() === 'rappel-routine-du-soir.ics' && /RRULE:FREQ=DAILY/.test(icsBody) && /T211500/.test(icsBody), 'rappel : fichier .ics quotidien à l’heure choisie');
  await p.reload({ waitUntil: 'networkidle' });
  ok((await p.inputValue('#rem-time')) === '21:15', 'rappel : heure gardée');
  await p.screenshot({ path: OUT + tag + '-rappel.png', fullPage: true });

  // voix : les vrais clips sont visibles ; manifeste vide simulé = boutons cachés
  {
    await p.goto(base + '#/routine', { waitUntil: 'networkidle' }); await p.waitForSelector('main [data-view="routine"]');
    const morningVoices = await p.click('#tab-matin').then(() => p.$$('[data-voice]:visible')).then((x) => x.length);
    const eveningVoices = await p.click('#tab-soir').then(() => p.$$('[data-voice]:visible')).then((x) => x.length);
    ok(morningVoices === 3 && eveningVoices === 2, 'voix : 3 boutons le matin et 2 le soir');
  }
  {
    const empty = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' });
    const ep = await empty.newPage();
    await ep.route('**/audio/manifest.json', (route) => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ clips: [] }) }));
    for (const r of ['#/guide', '#/avoine', '#/routine']) {
      await ep.goto(base + r, { waitUntil: 'networkidle' }); await ep.waitForTimeout(500);
      ok((await ep.$$('[data-voice]')).length === 0, 'voix cachée sans fichiers audio : ' + r);
    }
    await empty.close();
  }
  const vc = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-CA' });
  const vp = await vc.newPage();
  const vbad = [];
  vp.on('response', (r) => { if (r.status() >= 400) vbad.push(r.status() + ' ' + r.url()); });
  vp.on('pageerror', (e) => vbad.push(e.message));
  await vp.route('**/audio/manifest.json', (route) => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ clips: ['guide-01.mp3', 'guide-02.mp3'] }) }));
  await vp.route('**/audio/guide-0*.mp3', (route) => route.fulfill({ contentType: 'audio/mpeg', body: Buffer.alloc(0) }));
  await vp.goto(base + '#/guide', { waitUntil: 'networkidle' }); await vp.waitForTimeout(600);
  ok((await vp.$$('[data-voice]')).length === 1 && (await vp.$$('[data-voice-auto]')).length === 1, 'voix : bouton visible quand le manifeste liste le clip');
  await vp.click('#g-next'); await vp.waitForTimeout(300);
  ok((await vp.getAttribute('[data-voice]', 'data-voice')) === 'guide-02', 'voix : clip de l’étape 2');
  await vp.click('#g-next'); await vp.waitForTimeout(300);
  ok((await vp.$$('[data-voice]')).length === 0, 'voix : pas de bouton pour une étape sans clip');
  await vp.screenshot({ path: OUT + tag + '-voix-simulee.png' });
  ok(vbad.length === 0, 'voix simulée : aucune erreur ' + vbad.join(', '));
  await vc.close();
}

await ctx.close();

// --- paysage et bureau ---
for (const [w, h, name] of [[915, 412, 'paysage'], [1366, 850, 'bureau']]) {
  const o = await open({ viewport: { width: w, height: h }, isMobile: w < 1000, hasTouch: w < 1000 });
  for (const r of ['#/', '#/naturel', '#/labo', '#/routine']) {
    await o.p.goto(base + r, { waitUntil: 'networkidle' });
    ok((await overflow(o.p)) <= 0, name + ' ' + r + ' : pas de débordement');
  }
  await o.p.goto(base + '#/', { waitUntil: 'networkidle' });
  await o.p.screenshot({ path: OUT + tag + '-' + name + '-accueil.png' });
  ok(o.errs.length === 0, name + ' : console sans erreur');
  await o.ctx.close();
}

// --- texte à 200 % ---
const big = await open();
await big.p.goto(base, { waitUntil: 'networkidle' });
await big.p.addStyleTag({ content: 'html{font-size:200%}' });
for (const r of routes) { await big.p.goto(base + r, { waitUntil: 'networkidle' }); await big.p.addStyleTag({ content: 'html{font-size:200%}' }); ok((await overflow(big.p)) <= 0, 'texte 200 % ' + r + ' : pas de débordement'); }
await big.p.goto(base + '#/', { waitUntil: 'networkidle' }); await big.p.addStyleTag({ content: 'html{font-size:200%}' });
await big.p.screenshot({ path: OUT + tag + '-texte-200.png' });
await big.ctx.close();

// --- axe ---
const ax = await open();
const axeSrc = fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8');
let viol = 0;
for (const r of routes) {
  await ax.p.goto(base + r, { waitUntil: 'networkidle' }); await ax.p.waitForTimeout(700);
  if (r.startsWith('#/apprendre') || r === '#/naturel') await ax.p.$$eval('details', (d) => d.forEach((x) => (x.open = true)));
  await ax.p.evaluate(axeSrc);
  const res = await ax.p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })).violations.map((v) => v.id + ':' + v.nodes.length));
  if (res.length) { viol += res.length; console.log('  axe ' + r + ' ' + res.join(', ')); }
}
ok(viol === 0, 'axe : ' + viol + ' violation(s)');
await ax.ctx.close();


await b.close();
console.log(pass + ' réussis, ' + fail + ' échecs');
process.exit(fail ? 1 : 0);
