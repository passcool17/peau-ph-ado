// Lecteur de voix réel. Usage : node tests/voice.mjs [URL]
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const base = (process.argv[2] || 'http://127.0.0.1:8891/').replace(/\/?$/, '/');
const OUT = process.env.QA_OUT || '/workspace/qa/peau-ph-ado/2026-12-31-v120-local/';
fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('OK   ' + m); } else { fail++; console.log('ÉCHEC ' + m); } };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'fr-CA', reducedMotion: 'reduce' });
const p = await ctx.newPage();
p.setDefaultTimeout(8000);
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
await p.addInitScript(() => {
  window.__audio = [];
  const A = window.Audio;
  window.Audio = function (...args) { const a = new A(...args); window.__audio.push(a); return a; };
});
const state = () => p.evaluate(() => {
  const a = window.__audio[0];
  return a ? { file: (a.getAttribute('src') || '').split('/').pop(), paused: a.paused, ended: a.ended, time: a.currentTime, duration: a.duration || 0 } : { file: '', paused: true, ended: false, time: 0, duration: 0 };
});
const playing = (id) => p.waitForFunction((id) => {
  const a = window.__audio[0];
  return a && (a.getAttribute('src') || '').endsWith(id + '.mp3') && !a.paused && a.currentTime > .1;
}, id);
async function go(r) {
  await p.goto(base + r, { waitUntil: 'networkidle' });
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForSelector('[data-voice]');
}
const click = (id) => p.click('[data-voice="' + id + '"]');
const auto = () => p.locator('[data-voice-auto]').setChecked(true);
const nearEnd = () => p.evaluate(() => { const a = window.__audio[0]; a.currentTime = Math.max(0, a.duration - .25); });
try {
  await go('#/routine');
  await p.click('#tab-matin');
  const man = await p.evaluate(async () => (await fetch('audio/manifest.json')).json());
  ok(man.clips.length === 18, 'manifeste : 18 clips');
  const decoded = await p.evaluate(async (files) => {
    const ac = new OfflineAudioContext(1, 16000, 16000);
    const out = [];
    for (const f of files) {
      const r = await fetch('audio/' + f);
      const buf = await ac.decodeAudioData(await r.arrayBuffer());
      const d = buf.getChannelData(0);
      let peak = 0; for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
      out.push({ f, status: r.status, duration: buf.duration, peak });
    }
    return out;
  }, man.clips);
  for (const d of decoded) ok(d.status === 200 && d.duration > 1 && d.peak > .05, d.f + ' : audio décodé, non silencieux');

  await click('routine-matin-01'); await playing('routine-matin-01');
  ok(await p.getAttribute('[data-voice="routine-matin-01"]', 'aria-pressed') === 'true', 'routine : lecture du clip');
  await p.locator('[data-voice="routine-matin-01"]').scrollIntoViewIfNeeded();
  await p.screenshot({ path: OUT + 'local-voix-routine.png' });
  await nearEnd();
  await p.waitForFunction(() => window.__audio[0].ended);
  await p.waitForTimeout(400);
  let s = await state();
  ok(s.file === 'routine-matin-01.mp3' && s.paused, 'sans enchaînement : arrêt à la fin du clip');

  await auto();
  await click('routine-matin-01'); await playing('routine-matin-01');
  await nearEnd(); await playing('routine-matin-02');
  ok(true, 'routine : enchaînement automatique vers le clip suivant');
  await click('routine-matin-02');
  s = await state(); ok(s.paused, 'deuxième toucher : arrêt');
  await click('routine-matin-03'); await playing('routine-matin-03');
  await p.click('#tab-soir'); await p.waitForTimeout(300);
  s = await state(); ok(s.paused && s.file === '', 'routine : passer au soir arrête la lecture');

  await p.click('#tab-soir');
  await click('routine-soir-01'); await playing('routine-soir-01');
  await p.click('#tabs a[href="#/"]');
  await p.waitForSelector('main [data-view="home"]');
  await p.waitForTimeout(500);
  s = await state(); ok(s.paused && s.file === '', 'quitter la routine : lecture arrêtée');

  await go('#/avoine');
  ok((await p.$$('[data-voice]')).length === 7, 'recette : 7 boutons');
  await auto();
  await click('recette-01'); await playing('recette-01');
  await p.locator('#oat-steps-title').scrollIntoViewIfNeeded();
  await p.screenshot({ path: OUT + 'local-voix-recette.png' });
  await nearEnd(); await playing('recette-02');
  ok(true, 'recette : enchaînement automatique');
  await p.evaluate(() => { history.back(); });
  await p.waitForFunction(() => location.hash !== '#/avoine');
  await p.waitForTimeout(500);
  s = await state(); ok(s.paused && s.file === '', 'retour arrière : lecture arrêtée');

  // guide repart de la première étape sur une nouvelle page
  await go('#/guide');
  for (let i = 0; i < 6 && await p.getAttribute('[data-voice]', 'data-voice') !== 'guide-01'; i++) await p.click('#g-prev');
  await auto();
  await click('guide-01'); await playing('guide-01');
  await nearEnd(); await playing('guide-02');
  ok(await p.getAttribute('[data-voice="guide-02"]', 'aria-pressed') === 'true', 'guide : enchaînement audio et affichage de l’étape suivante');
  await p.click('#g-next');
  await p.waitForTimeout(300);
  s = await state(); ok(s.paused && s.file === '', 'guide : changer d’étape arrête la lecture');
  await p.click('[data-voice]'); 
  await playing('guide-03');
  await p.click('#tabs a[href="#/routine"]');
  await p.waitForSelector('main [data-view="routine"]');
  await p.waitForTimeout(400);
  s = await state(); ok(s.paused && s.file === '', 'quitter le guide : lecture arrêtée');

  await p.addStyleTag({ content: 'html{font-size:200%}' });
  await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth) <= 0, 'routine avec voix, texte 200 % : pas de débordement');
  await p.goto(base + '#/routine', { waitUntil: 'networkidle' });

  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload({ waitUntil: 'networkidle' });
  ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'page contrôlée par le service worker');
  await ctx.setOffline(true);
  await p.reload({ waitUntil: 'load' });
  await p.waitForSelector('[data-voice]');
  const cached = await p.evaluate(async () => {
    const out = [];
    for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) if (r.url.endsWith('.mp3')) out.push(r.url);
    return new Set(out).size;
  });
  ok(cached === 18, 'hors ligne : 18 clips en cache (' + cached + ')');
  const range = await p.evaluate(async () => {
    const r = await fetch('audio/guide-06.mp3', { headers: { Range: 'bytes=0-99' } });
    return { status: r.status, n: (await r.arrayBuffer()).byteLength, range: r.headers.get('content-range') };
  });
  ok(range.status === 206 && range.n === 100 && /^bytes 0-99\//.test(range.range || ''), 'hors ligne : clip jamais écouté, requête partielle ' + JSON.stringify(range));
  await auto();
  await p.click('#tab-soir');
  await click('routine-soir-01'); await playing('routine-soir-01');
  ok(true, 'hors ligne : lecture');
  await nearEnd(); await playing('routine-soir-02');
  ok(true, 'hors ligne : enchaînement automatique');
  await p.click('#tabs a[href="#/"]');
  await p.waitForSelector('main [data-view="home"]');
  await p.waitForTimeout(400);
  s = await state(); ok(s.paused && s.file === '', 'hors ligne : arrêt en quittant la vue');
  await ctx.setOffline(false);
} catch (e) { ok(false, e.message.split('\n')[0]); }
ok(errs.length === 0, 'console sans erreur ' + JSON.stringify(errs));
await b.close();
console.log(pass + ' réussis, ' + fail + ' échecs');
process.exit(fail ? 1 : 0);
