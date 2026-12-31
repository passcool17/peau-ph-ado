import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'fs';
import { avatarArt } from '../js/avatar.js';
const root = new URL('../', import.meta.url).pathname;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
async function shot(svg, out, size) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  svg = svg.replace(/width="[^"]+" height="[^"]+"/, 'width="' + size + '" height="' + size + '"');
  await p.setContent('<style>html,body{margin:0;background:transparent}svg{display:block}</style>' + svg);
  await p.screenshot({ path: out, omitBackground: true });
  await p.close();
}
for (const n of [180, 192, 512]) await shot(fs.readFileSync(root + 'icons/icon.svg', 'utf8'), root + 'icons/icon-' + n + '.png', n);
await shot(fs.readFileSync(root + 'icons/maskable.svg', 'utf8'), root + 'icons/maskable-512.png', 512);
await shot('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="800" height="800"><defs><clipPath id="c"><circle cx="100" cy="100" r="100"/></clipPath></defs><g clip-path="url(#c)"><circle cx="100" cy="100" r="100" fill="#fff8f3"/><g transform="translate(10 12) scale(.9)">' + avatarArt('good') + '</g></g></svg>', root + 'tools/avatar-og.png', 800);
await b.close();
