// Régressions 1.2.1 : enchaînement entre sections, page cachée, pluriel. Usage : node tests/v121.mjs [URL]
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const base = (process.argv[2] || 'http://127.0.0.1:8877/').replace(/\/?$/, '/');
const OUT = process.env.QA_OUT || '/workspace/qa/peau-ph-ado/2026-12-31-v121-local/';
fs.mkdirSync(OUT, { recursive: true });
const tag = base.startsWith('https://') ? 'live' : 'local';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('OK   ' + m); } else { fail++; console.log('ÉCHEC ' + m); } };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const errs = [];
async function open(route) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, locale: 'fr-CA', reducedMotion: 'reduce' });
  await ctx.addInitScript(() => {
    window.__audio = [];
    const A = window.Audio;
    window.Audio = function (...args) { const a = new A(...args); window.__audio.push(a); return a; };
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(6000);
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(base + route, { waitUntil: 'networkidle' });
  await nav(p, route);
  return { ctx, p };
}
async function nav(p, route) {
  const views = { '#/avoine': 'oat', '#/guide': 'guide', '#/routine': 'routine', '#/etiquette': 'label' };
  await p.evaluate((r) => { location.hash = r; }, route);
  await p.waitForSelector('main [data-view="' + views[route] + '"]');
  if (route !== '#/etiquette') await p.waitForSelector('[data-voice]');
}
const playing = (p, id, timeout = 4000) => p.waitForFunction((id) => {
  const a = window.__audio[0];
  return a && (a.getAttribute('src') || '').endsWith(id + '.mp3') && !a.paused && a.currentTime > .05;
}, id, { timeout }).then(() => true, () => false);
const end = (p) => p.evaluate(() => { const a = window.__audio[0]; a.currentTime = Math.max(0, a.duration - .2); });
async function auto(p) { await p.locator('[data-voice-auto]').setChecked(true); }

async function chain(name, route, ids, tab) {
  const { ctx, p } = await open('#/avoine');
  try {
    await auto(p);
    await p.click('[data-voice="recette-01"]');
    ok(await playing(p, 'recette-01'), name + ' : recette lue en premier');
    await nav(p, route);
    if (tab) await p.click(tab);
    if (route === '#/guide') {
      for (let i = 0; i < 6 && await p.getAttribute('[data-voice]', 'data-voice') !== 'guide-01'; i++) await p.click('#g-prev');
    }
    await auto(p);
    await p.click('[data-voice="' + ids[0] + '"]');
    let started = await playing(p, ids[0]);
    ok(started, name + ' : lecture de ' + ids[0]);
    let all = started;
    for (let i = 1; i < ids.length && all; i++) {
      await end(p);
      all = await playing(p, ids[i]);
      ok(all, name + ' : enchaînement vers ' + ids[i]);
    }
    if (all) {
      await end(p);
      const finished = await p.waitForFunction(() => window.__audio[0].ended && !document.querySelector('[data-voice][aria-pressed="true"]'), null, { timeout: 4000 }).then(() => true, () => false);
      ok(finished, name + ' : fin de ' + ids[ids.length - 1] + ' atteinte');
    }
    ok(await p.evaluate(() => window.__audio.length === 1), name + ' : un seul lecteur audio');
  } catch (e) { ok(false, name + ' : ' + e.message.split('\n')[0]); }
  await ctx.close();
}

await chain('recette puis guide', '#/guide', ['guide-01', 'guide-02', 'guide-03', 'guide-04', 'guide-05', 'guide-06']);
await chain('recette puis matin', '#/routine', ['routine-matin-01', 'routine-matin-02', 'routine-matin-03'], '#tab-matin');
await chain('recette puis soir', '#/routine', ['routine-soir-01', 'routine-soir-02'], '#tab-soir');

{
  const { ctx, p } = await open('#/avoine');
  try {
    await auto(p);
    await p.click('[data-voice="recette-01"]');
    ok(await playing(p, 'recette-01'), 'page cachée : lecture démarrée');
    await p.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await p.waitForTimeout(300);
    const hidden = await p.evaluate(() => ({
      paused: window.__audio.every((a) => a.paused),
      pressed: document.querySelectorAll('[data-voice][aria-pressed="true"]').length
    }));
    ok(hidden.paused && hidden.pressed === 0, 'page cachée : lecture arrêtée et bouton remis à zéro ' + JSON.stringify(hidden));
    await p.evaluate(() => {
      delete document.hidden; delete document.visibilityState;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await p.waitForTimeout(500);
    ok(await p.evaluate(() => window.__audio.every((a) => a.paused)), 'retour sur la page : la lecture ne reprend pas seule');
    await p.click('[data-voice="recette-01"]');
    ok(await playing(p, 'recette-01'), 'retour sur la page : nouvelle lecture possible');
    await end(p);
    ok(await playing(p, 'recette-02'), 'retour sur la page : enchaînement toujours actif');
  } catch (e) { ok(false, 'page cachée : ' + e.message.split('\n')[0]); }
  await ctx.close();
}

{
  const { ctx, p } = await open('#/etiquette');
  try {
    for (const [text, expected] of [
      ['Aqua', '1 ingrédient lu.'],
      ['Aqua, Glycerin', '2 ingrédients lus.'],
      ['Aqua, Glycerin, Parfum', '3 ingrédients lus.']
    ]) {
      await p.fill('#label-input', text);
      await p.click('#label-check');
      const got = await p.locator('#label-summary strong').textContent();
      ok(got === expected, 'étiquette : ' + got);
      if (text === 'Aqua') {
        await p.locator('#label-summary').scrollIntoViewIfNeeded();
        await p.screenshot({ path: OUT + tag + '-etiquette-singulier.png' });
      }
    }
  } catch (e) { ok(false, 'étiquette : ' + e.message.split('\n')[0]); }
  await ctx.close();
}
ok(errs.length === 0, 'console sans erreur ' + JSON.stringify(errs));
await b.close();
console.log(pass + ' réussis, ' + fail + ' échecs');
process.exit(fail ? 1 : 0);
