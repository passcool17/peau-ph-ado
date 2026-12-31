// Vérification en ligne des sources. Usage : node tests/sources.mjs
import { SOURCES } from '../js/data.js';
let fail = 0;
const norm = (u) => new URL(u).href.replace(/\/$/, '');
for (const s of SOURCES) {
  try {
    const r = await fetch(s.url, { headers: { 'user-agent': 'Mozilla/5.0 (Linux; Android 12) Chrome/120' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
    await r.arrayBuffer();
    const moved = norm(r.url) !== norm(s.url);
    // Jean Coutu : refus connu des vérifications automatiques (403).
    if (s.id === 'coutu' && r.status === 403) { console.log('AVERTISSEMENT ' + s.id + ' 403 (connu)'); continue; }
    if (r.status !== 200 || moved) { fail++; console.log('ÉCHEC ' + s.id + ' ' + r.status + ' ' + s.url + ' -> ' + r.url); }
    else console.log('OK   ' + s.id);
  } catch (e) { fail++; console.log('ÉCHEC ' + s.id + ' ' + e.message); }
}
console.log(fail + ' échec(s)');
process.exit(fail ? 1 : 0);
