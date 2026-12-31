import { avatarArt } from './avatar.js';
import { VERSION, SOURCES, SECTIONS, WORDS, INGREDIENTS, GUIDE, ROUTINE, LAB, QUIZ, NATURAL, SORT, NATURAL_ROUTINE } from './data.js';
import { OAT } from './oat.js';
import { INCI, COMPARE, COMPARE_PRODUCTS, COMPARE_SRC, DECISION_Q, PRODUCT_BLOCKS, PRICE, PRODUCT_SOURCES } from './product.js';

// ---------- icônes (style Lucide, SVG local) ----------
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  list: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="m7 10 1.5 1.5L11 9"/><path d="M14 10.5h4"/><path d="m7 16 1.5 1.5L11 15"/><path d="M14 16.5h4"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5.5 12 3c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/>',
  droplets: '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
  wash: '<path d="M12 3v3"/><path d="M5 10h14"/><path d="M7 10v3a5 5 0 0 0 10 0v-3"/><path d="M9 18v3"/><path d="M15 18v3"/><path d="M4 6h3"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  flask: '<path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.58 16.5h12.85"/>',
  sparkles: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/>',
  thermometer: '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  towel: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><path d="M9 21v-4h6v4"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  timer: '<path d="M10 2h4"/><path d="M12 14v-4"/><circle cx="12" cy="14" r="8"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
};
const icon = (n, cls = '') => '<svg class="i ' + cls + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[n] || '') + '</svg>';

// ---------- utilitaires ----------
const $ = (s, r = document) => r.querySelector(s);
const main = $('#main');
const live = $('#live');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const buzz = (ms = 10) => { try { navigator.vibrate?.(ms); } catch {} };
const announce = (t) => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 30); };
const srcNum = (id) => SOURCES.findIndex((s) => s.id === id) + 1;
const srcById = (id) => SOURCES.find((s) => s.id === id);
const pl = (n, w) => n + ' ' + w + (n > 1 ? 's' : '');

function srcLine(ids) {
  if (!ids || !ids.length) return '';
  return '<p class="src-line"><span>Sources :</span>' + ids.map((id) => '<a class="src-chip" href="#/sources/' + id + '" aria-label="Source ' + srcNum(id) + ' : ' + esc(srcById(id).title) + '">[' + srcNum(id) + ']</a>').join('') + '</p>';
}

// ---------- stockage local ----------
const KEY = 'peau.v1';
const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const shiftDay = (iso, n) => { const [y, m, d] = iso.split('-').map(Number); return today(new Date(y, m - 1, d + n)); };
function load() {
  try {
    const s = { days: {}, quizBest: null, quizLast: null, guideDone: 0, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
    if (s.quizTotal !== QUIZ.length && (s.quizBest !== null || s.quizLast !== null)) { s.quizLegacy = { best: s.quizBest, total: s.quizTotal || 10 }; s.quizBest = null; s.quizLast = null; s.quizTotal = QUIZ.length; }
    return s;
  }
  catch { return { days: {}, quizBest: null, quizLast: null, guideDone: 0 }; }
}
let store = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} }
function dayState() { const t = today(); if (!store.days[t]) store.days[t] = {}; return store.days[t]; }
const allIds = [...ROUTINE.matin, ...ROUTINE.soir].filter((x) => !x.optional).map((x) => x.id);
function doneCount(t = today()) { const d = store.days[t] || {}; return allIds.filter((id) => d[id]).length; }
function dayDone(t) { return doneCount(t) === allIds.length; }
function streak() {
  let t = today();
  if (!dayDone(t)) t = shiftDay(t, -1);
  let n = 0;
  while (dayDone(t) && n < 3650) { n++; t = shiftDay(t, -1); }
  return n;
}
function streakText() { const st = streak(); return st === 0 ? 'Aucune série en cours' : 'Série : ' + pl(st, 'jour') + ' de suite'; }

// ---------- feuille du bas ----------
const sheet = $('#sheet');
let sheetOpener = null;
function openSheet(title, html, opener) {
  sheetOpener = opener || document.activeElement;
  $('#sheet-title').textContent = title;
  $('#sheet-body').innerHTML = html;
  if (!sheet.open) sheet.showModal();
}
function closeSheet() { if (sheet.open) sheet.close(); }
$('#sheet-close').innerHTML = icon('x');
$('#sheet-close').addEventListener('click', closeSheet);
sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
sheet.addEventListener('close', () => { sheetOpener?.focus?.(); });
let dragY = null;
sheet.addEventListener('pointerdown', (e) => { if (e.target.closest('.sheet-grip, .sheet-head') && !e.target.closest('button')) { dragY = e.clientY; sheet.setPointerCapture?.(e.pointerId); } });
sheet.addEventListener('pointermove', (e) => { if (dragY !== null) { const dy = Math.max(0, e.clientY - dragY); sheet.style.transform = 'translateY(' + dy + 'px)'; } });
sheet.addEventListener('pointerup', (e) => { if (dragY === null) return; const dy = e.clientY - dragY; dragY = null; sheet.style.transform = ''; if (dy > 80) closeSheet(); });
sheet.addEventListener('pointercancel', () => { dragY = null; sheet.style.transform = ''; });
$('#about-btn').innerHTML = icon('info');

// ---------- vues ----------
function disclaimerBox() {
  return '<div class="notice" role="note">' + icon('alert') + '<p><strong>Pas un avis médical.</strong> Si tu as des rougeurs qui durent, des démangeaisons, de l’eczéma ou une acné importante, consulte un dermatologue (ou un médecin ou un pharmacien).</p></div>';
}

function heroArt() {
  return '<svg class="hero-art" viewBox="0 0 120 134" aria-hidden="true" focusable="false">' +
  '<circle cx="60" cy="58" r="48" fill="#fff8f3"/>' +
  '<g class="float"><svg x="8" y="2" width="104" height="104" viewBox="0 0 200 200">' + avatarArt('good') + '</svg></g>' +
  '<rect x="6" y="112" width="108" height="16" rx="8" fill="#fff"/>' +
  '<rect x="10" y="116" width="30" height="8" rx="4" fill="#e0675f"/>' +
  '<rect x="40" y="116" width="16" height="8" fill="#f0b35a"/>' +
  '<rect x="56" y="116" width="10" height="8" fill="#8cc27a"/>' +
  '<rect x="66" y="116" width="14" height="8" fill="#5fb3b0"/>' +
  '<path d="M80 116h26a4 4 0 0 1 4 4 4 4 0 0 1-4 4H80z" fill="#6d6fb8"/>' +
  '<circle cx="60" cy="120" r="7" fill="#fff" stroke="#2f6f68" stroke-width="3"/></svg>';
}

function viewHome() {
  const n = doneCount();
  const st = streak();
  const cards = [
    ['#/apprendre/ph', 'droplet', 'mint', 'Le pH de la peau', 'Le manteau acide, expliqué simplement'],
    ['#/guide', 'wash', 'sky', 'Nettoyer ton visage', 'Pas à pas, avec un minuteur'],
    ['#/nettoyant', 'flask', 'sky', 'Mon nettoyant', 'Analyse de l’étiquette et conseils'],
    ['#/labo', 'flask', 'lilac', 'Labo du pH', 'Dépose un produit et observe ta peau'],
    ['#/apprendre/rougeurs', 'shield', 'rose', 'Prévenir les rougeurs', 'Des habitudes douces qui aident'],
    ['#/ingredients', 'sparkles', 'peach', 'Lire un ingrédient', 'Niacinamide, céramides et compagnie'],
    ['#/sources', 'book', 'sand', 'Sources', 'D’où viennent les informations'],
  ];
  const best = store.quizBest;
  return '<div class="view" data-view="home">' +
    '<section class="hero" aria-labelledby="h-home"><div class="hero-grid"><div>' +
      '<span class="eyebrow">' + icon('sparkles') + ' Pour les ados</span>' +
      '<h1 id="h-home">Ta peau a son propre bouclier</h1>' +
      '<p>Une peau saine est légèrement acide. Découvre pourquoi ça compte, comment nettoyer ton visage en douceur et comment prévenir les rougeurs.</p>' +
    '</div>' + heroArt() + '</div>' +
    '<a class="btn" href="#/apprendre">Commencer ' + icon('right') + '</a></section>' +
    disclaimerBox() +
    '<div class="stats">' +
      '<a class="stat" href="#/routine"><span class="k">Routine d’aujourd’hui</span>' +
        '<span class="v">' + pl(n, 'étape') + ' sur ' + allIds.length + '</span>' +
        '<span class="meter" aria-hidden="true"><span style="transform:scaleX(' + (n / allIds.length) + ')"></span></span>' +
        '<span class="small muted">' + (st === 0 ? 'Commence ta série aujourd’hui' : 'Série : ' + pl(st, 'jour')) + '</span></a>' +
      '<a class="stat" href="#/quiz"><span class="k">Quiz</span>' +
        '<span class="v">' + (best === null ? 'Pas encore essayé' : 'Record : ' + best + '/' + QUIZ.length) + '</span>' +
        '<span class="small muted">' + QUIZ.length + ' questions, avec explications</span></a>' +
    '</div>' +
    '<h2>Explorer</h2>' +
    '<div class="tiles">' + cards.map(([href, ic, tint, t, d]) => '<a class="tile" href="' + href + '"><span class="ico tint-' + tint + '">' + icon(ic) + '</span><strong>' + t + '</strong><span class="d">' + d + '</span></a>').join('') + '</div>' +
    '<p class="small muted row">' + icon('lock') + ' Aucun compte, aucun suivi. Ta routine et tes scores restent sur ce téléphone.</p>' +
  '</div>';
}

function blockHtml(b) {
  let body = '';
  if (b.type === 'p' || b.type === 'callout') body = '<p' + (b.type === 'callout' ? ' class="callout"' : '') + '>' + esc(b.text) + '</p>';
  if (b.type === 'list' || b.type === 'avoid') body = '<ul class="list' + (b.type === 'avoid' ? ' avoid' : '') + '">' + b.items.map((i) => '<li>' + icon(b.type === 'avoid' ? 'x' : 'check') + '<span>' + esc(i) + '</span></li>').join('') + '</ul>';
  if (b.type === 'steps') body = '<ol class="steps">' + b.items.map((i) => '<li><span>' + esc(i) + '</span></li>').join('') + '</ol>';
  if (b.type === 'chips') body = '<p>' + esc(b.text) + '</p><div class="chips">' + b.items.map((id) => { const g = INGREDIENTS.find((x) => x.id === id); return '<button type="button" class="chip" data-ing="' + id + '">' + esc(g.name) + '</button>'; }).join('') + '</div>';
  if (b.type === 'products') body = '<p>' + esc(b.text) + '</p><ul class="products">' + b.items.map((i) => '<li>' + esc(i) + '</li>').join('') + '</ul><p>' + esc(b.after) + '</p><p class="small muted">Ce sont des exemples, pas des recommandations de marques.</p>';
  return '<div class="block"><h2 class="bh">' + esc(b.h) + '</h2>' + body + srcLine(b.src) + '</div>';
}

function viewLearn(openId) {
  return '<div class="view" data-view="learn">' +
    '<div class="page-head"><h1>Apprendre</h1><p>Touche une section pour l’ouvrir. Tu peux en ouvrir plusieurs à la fois.</p></div>' +
    '<div class="accordion">' +
      SECTIONS.map((s) => '<details class="sec" id="sec-' + s.id + '" data-sec="' + s.id + '"' + (s.id === openId ? ' open' : '') + '>' +
        '<summary><span class="ico tint-' + s.tint + '">' + icon(s.icon) + '</span><span class="t"><strong>' + esc(s.title) + '</strong><span>' + esc(s.lead) + '</span></span>' + icon('chev', 'chev') + '</summary>' +
        '<div class="sec-body">' + s.blocks.map(blockHtml).join('') +
          (s.words ? '<div class="block"><h2 class="bh">Mots à connaître</h2><div class="words">' + s.words.map((w) => '<button type="button" class="word" data-word="' + w + '">' + esc(WORDS[w][0]) + '</button>').join('') + '</div></div>' : '') +
          (s.cta ? '<a class="btn secondary" href="' + s.cta.href + '">' + esc(s.cta.label) + ' ' + icon('right') + '</a>' : '') +
        '</div></details>').join('') +
    '</div>' +
    '<a class="card row between prod-link" href="#/nettoyant"><span><strong>Analyser un nettoyant</strong><br><span class="small muted">Bioderma Atoderm Gel douche : ingrédients, comparaison et conseils</span></span>' + icon('right') + '</a>' +
    '<a class="card row between" href="#/routine" style="text-decoration:none;color:inherit"><span><strong>Passer à la pratique</strong><br><span class="small muted">Coche ta routine du matin et du soir</span></span>' + icon('right') + '</a>' +
    disclaimerBox() +
  '</div>';
}

let routineTab = new Date().getHours() >= 17 ? 'soir' : 'matin';
function checksHtml(which) {
  const d = dayState();
  return '<ul class="checks">' + ROUTINE[which].map((it) => '<li><label class="check"><input type="checkbox" data-step="' + it.id + '"' + (d[it.id] ? ' checked' : '') + '><span class="box">' + icon('check') + '</span><span class="lbl"><strong>' + esc(it.label) + '</strong>' + (it.hint ? '<small>' + esc(it.hint) + '</small>' : '') + '</span></label></li>').join('') + '</ul>';
}
function ringHtml(n, total) {
  const r = 40, c = 2 * Math.PI * r;
  return '<svg class="ring" viewBox="0 0 92 92" role="img" aria-label="' + pl(n, 'étape') + ' sur ' + total + ' faite' + (n > 1 ? 's' : '') + '"><circle class="bg" cx="46" cy="46" r="' + r + '"/><circle class="fg" cx="46" cy="46" r="' + r + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - n / total)) + '"/><text x="46" y="52" text-anchor="middle">' + n + '/' + total + '</text></svg>';
}
function weekHtml() {
  const days = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  const out = [];
  for (let i = 6; i >= 0; i--) out.push(shiftDay(today(), -i));
  return out.map((t) => {
    const c = doneCount(t); const [y, m, dd] = t.split('-').map(Number); const wd = days[new Date(y, m - 1, dd).getDay()]; const full = c === allIds.length;
    return '<span style="display:grid;justify-items:center;gap:4px;font-size:.8rem"><span aria-hidden="true" style="display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:' + (full ? 'var(--accent)' : c ? 'var(--accent-soft)' : 'var(--bg-2)') + ';color:' + (full ? '#fff' : 'var(--ink-2)') + '">' + (full ? '✓' : c || '') + '</span><span>' + wd + '</span><span class="sr-only">' + t + ' : ' + c + ' sur ' + allIds.length + '</span></span>';
  }).join('');
}
function viewRoutine() {
  const n = doneCount();
  return '<div class="view" data-view="routine">' +
    '<div class="page-head"><h1>Ma routine</h1><p>Coche chaque étape. La liste repart à zéro chaque jour.</p></div>' +
    '<section class="card ring-wrap" aria-label="Progression du jour"><div id="ring-slot">' + ringHtml(n, allIds.length) + '</div>' +
      '<div class="stack" style="gap:4px"><strong id="routine-status">' + (n === allIds.length ? 'Bravo, routine complète !' : pl(n, 'étape') + ' sur ' + allIds.length + ' aujourd’hui') + '</strong>' +
      '<span class="small muted row" id="streak-line">' + icon('flame') + ' ' + streakText() + '</span></div></section>' +
    '<div class="seg" role="tablist" aria-label="Matin ou soir">' +
      '<button type="button" role="tab" id="tab-matin" aria-controls="panel-routine" aria-selected="' + (routineTab === 'matin') + '">' + icon('sun') + ' Matin</button>' +
      '<button type="button" role="tab" id="tab-soir" aria-controls="panel-routine" aria-selected="' + (routineTab === 'soir') + '">' + icon('moon') + ' Soir</button></div>' +
    '<div id="panel-routine" role="tabpanel" aria-labelledby="tab-' + routineTab + '">' + checksHtml(routineTab) + '</div>' +
    '<p class="small muted">' + (routineTab === 'matin' ? 'Le matin : le nettoyant est optionnel. La crème solaire, elle, se met chaque matin.' : 'Le soir : le nettoyage est essentiel.') + '</p>' +
    '<a class="card row between prod-link" href="#/nettoyant"><span><strong>Analyser un nettoyant</strong><br><span class="small muted">Bioderma Atoderm Gel douche : ingrédients, comparaison et conseils</span></span>' + icon('right') + '</a>' +
    '<a class="btn secondary" href="#/naturel">' + icon('leaf') + ' Voir la routine au naturel</a>' +
    '<section class="card stack"><h2>Mes 7 derniers jours</h2><div class="row" style="justify-content:space-between" id="week">' + weekHtml() + '</div></section>' +
    '<a class="btn secondary" href="#/guide">' + icon('timer') + ' Guide du nettoyage pas à pas</a>' +
  '</div>';
}

// ---------- guide pas à pas ----------
let guideStep = 0;
let timer = { running: false, elapsed: 0, start: 0, raf: 0, buzzed: false };
function stopTimerLoop() { cancelAnimationFrame(timer.raf); timer.raf = 0; }
function timerElapsed() { return timer.running ? timer.elapsed + (performance.now() - timer.start) / 1000 : timer.elapsed; }
function timerMsg(e) {
  if (e >= 30) return 'Temps écoulé : 30 secondes, c’est bon !';
  if (e >= 20) return 'Entre 20 et 30 secondes : tu peux t’arrêter quand tu veux.';
  if (e > 0) return 'Continue doucement… encore un peu.';
  return 'Objectif : 20 à 30 secondes.';
}
function timerHtml() {
  const e = Math.min(timerElapsed(), 30);
  const r = 74, c = 2 * Math.PI * r;
  const label = timer.running ? 'Pause' : e >= 30 ? 'Recommencer' : e > 0 ? 'Reprendre' : 'Démarrer';
  return '<div class="timer" id="timer"><svg viewBox="0 0 168 168" aria-hidden="true">' +
    '<circle class="bg" cx="84" cy="84" r="' + r + '"/>' +
    '<circle class="fg" id="timer-fg" cx="84" cy="84" r="' + r + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - e / 30)) + '"/></svg>' +
    '<div><div class="num" id="timer-num">' + Math.floor(e) + '</div><div class="unit">secondes</div></div></div>' +
    '<p class="timer-msg' + (e >= 20 ? ' ok' : '') + '" id="timer-msg" role="status">' + timerMsg(e) + '</p>' +
    '<div class="row" style="justify-content:center">' +
    '<button type="button" class="btn" id="t-toggle">' + icon(timer.running ? 'pause' : 'play') + ' ' + label + '</button>' +
    '<button type="button" class="btn secondary" id="t-reset" aria-label="Remettre le minuteur à zéro">' + icon('rotate') + '</button></div>';
}
function guideHtml() {
  const s = GUIDE[guideStep];
  const last = guideStep === GUIDE.length - 1;
  return '<div class="view" data-view="guide">' +
    '<a class="back" href="#/apprendre/nettoyage">' + icon('left') + ' Apprendre</a>' +
    '<div class="page-head"><h1>Nettoyage pas à pas</h1><p>Étape ' + (guideStep + 1) + ' sur ' + GUIDE.length + '</p></div>' +
    '<div class="guide-progress" aria-hidden="true">' + GUIDE.map((_, i) => '<span class="' + (i <= guideStep ? 'on' : '') + '"></span>').join('') + '</div>' +
    '<section class="card guide-card"><span class="big-ico">' + icon(s.icon) + '</span><h2>' + esc(s.title) + '</h2><p>' + esc(s.text) + '</p>' + (s.timer ? timerHtml() : '') + '</section>' +
    '<div class="row between">' +
      '<button type="button" class="btn secondary" id="g-prev"' + (guideStep === 0 ? ' disabled' : '') + '>' + icon('left') + ' Précédent</button>' +
      (last ? '<button type="button" class="btn" id="g-finish">' + icon('check') + ' Terminé</button>' : '<button type="button" class="btn" id="g-next">Suivant ' + icon('right') + '</button>') +
    '</div>' + srcLine(['aad-wash', 'di-acne']) + '</div>';
}
function tickTimer() {
  const num = $('#timer-num');
  if (!num) { if (timer.running) { timer.elapsed = timerElapsed(); timer.running = false; } return; }
  const e = timerElapsed();
  const shown = Math.min(e, 30);
  num.textContent = Math.floor(shown);
  const r = 74, c = 2 * Math.PI * r;
  $('#timer-fg').setAttribute('stroke-dashoffset', String(c * (1 - shown / 30)));
  const msg = $('#timer-msg');
  msg.textContent = timerMsg(e);
  msg.classList.toggle('ok', e >= 20);
  if (e >= 20 && !timer.buzzed) { timer.buzzed = true; buzz(10); }
  if (e >= 30 && timer.running) {
    timer.running = false; timer.elapsed = 30; buzz([10, 60, 10]);
    const t = $('#t-toggle'); if (t) t.innerHTML = icon('play') + ' Recommencer';
    announce('30 secondes, c’est bon.');
    return;
  }
  if (timer.running) timer.raf = requestAnimationFrame(tickTimer);
}

// ---------- au naturel ----------
let sort = { i: 0, score: 0, picked: null };
function natDay() {
  if (!store.natural) store.natural = {};
  const t = today();
  if (!store.natural[t]) store.natural[t] = {};
  return store.natural[t];
}
function natCount() { const d = natDay(); return NATURAL_ROUTINE.filter((x) => d[x.id]).length; }
function naturalArt() {
  return '<svg class="nat-art" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
    '<circle cx="62" cy="62" r="52" fill="var(--bg)"/>' +
    '<path d="M59 104c-2-27 2-49 10-72" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M61 78C36 79 23 62 23 43c22 0 37 12 38 35z" fill="#8fbf9f"/>' +
    '<path d="M63 66c3-25 20-36 39-34-1 23-15 37-39 34z" fill="var(--accent)"/>' +
    '<path d="M69 33C60 22 64 12 75 6c8 12 6 22-6 27z" fill="#b5d5b4"/>' +
    '<path d="M33 80h61l-6 23c-1 4-4 6-8 6H47c-4 0-7-2-8-6z" fill="var(--peach)" stroke="#a4604b" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M30 80h67" stroke="#a4604b" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M98 78c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z" fill="#8cc4c0"/>' +
    '<circle cx="25" cy="22" r="9" fill="#efc878"/></svg>';
}
function sortHtml() {
  const head = '<h2 id="sort-title" tabindex="-1">Naturel : oui ou non ?</h2>';
  if (sort.i >= SORT.length) {
    return '<section class="card stack center" id="sort" aria-labelledby="sort-title">' + head +
      '<p class="score-big">' + sort.score + '/' + SORT.length + '</p>' +
      '<p>' + (sort.score === SORT.length ? 'Sans faute ! Tu sais distinguer ce qui est doux pour ta peau.' : 'Retiens surtout ceci : naturel ne veut pas toujours dire doux.') + '</p>' +
      '<button type="button" class="btn" id="sort-reset">' + icon('rotate') + ' Rejouer</button></section>';
  }
  const c = SORT[sort.i];
  const done = sort.picked !== null;
  const right = done && sort.picked === c.good;
  return '<section class="card stack" id="sort" aria-labelledby="sort-title">' +
    '<div class="row between">' + head + '<span class="small muted">' + (sort.i + 1) + ' / ' + SORT.length + '</span></div>' +
    '<div class="meter" aria-hidden="true"><span style="transform:scaleX(' + ((sort.i + (done ? 1 : 0)) / SORT.length) + ')"></span></div>' +
    '<p class="small muted">Pour ton visage : c’est un bon choix, ou à éviter ? Touche un bouton ou glisse la carte.</p>' +
    '<div class="sort-card' + (done ? ' done' : '') + '" id="sort-card"><span class="sort-ico tint-' + c.tint + '">' + icon(c.icon) + '</span>' +
      '<strong class="sort-name">' + esc(c.name) + '</strong>' + (c.ph ? '<span class="ph-tag">' + esc(c.ph) + '</span>' : '') + '</div>' +
    (!done ?
      '<div class="sort-actions"><button type="button" class="btn sort-avoid" data-sort="avoid">' + icon('x') + '<span>À éviter</span></button>' +
      '<button type="button" class="btn" data-sort="good">' + icon('check') + '<span>Bon pour la peau</span></button></div>' +
      '<div class="row between small muted" aria-hidden="true"><span>← glisse à gauche</span><span>glisse à droite →</span></div>' :
      '<div class="explain sort-explain ' + (right ? 'right' : 'wrong') + '"><strong>' + icon(right ? 'check' : 'info') + ' ' + (right ? 'Bonne réponse !' : 'Pas tout à fait.') + '</strong>' +
      '<p><strong>' + (c.good ? 'Bon pour la peau' : 'À éviter') + '.</strong> ' + esc(c.why) + '</p>' + srcLine(c.src) + '</div>' +
      '<button type="button" class="btn block" id="sort-next">' + (sort.i === SORT.length - 1 ? 'Voir mon résultat' : 'Carte suivante') + ' ' + icon('right') + '</button>') +
  '</section>';
}
function viewNatural() {
  const d = natDay();
  const n = natCount();
  const sec = (s) => '<details class="sec" id="sec-' + s.id + '" data-sec="' + s.id + '"' + (s.id === 'nat-routine' ? ' open' : '') + '>' +
    '<summary><span class="ico tint-' + s.tint + '">' + icon(s.icon) + '</span><span class="t"><strong>' + esc(s.title) + '</strong><span>' + esc(s.lead) + '</span></span>' + icon('chev', 'chev') + '</summary>' +
    '<div class="sec-body">' + s.blocks.map(blockHtml).join('') +
    (s.id === 'nat-eviter' ? '<a class="btn secondary nat-lab" href="#/labo">' + icon('flask') + ' Voir dans le Labo du pH</a>' : '') +
    '</div></details>';
  return '<div class="view" data-view="natural">' +
    '<section class="nat-hero"><div class="nat-hero-top"><div class="stack" style="gap:8px"><h1>Au naturel</h1><p>Des soins simples avec des choses de la maison. Commence par le plus simple : l’eau tiède suffit souvent.</p></div>' + naturalArt() + '</div>' +
      '<div class="nat-jumps"><button type="button" class="btn secondary" data-jump="sort">' + icon('play') + ' Jouer</button>' +
      '<button type="button" class="btn secondary" data-jump="nat-check">' + icon('list') + ' Ma liste</button></div></section>' +
    '<div class="accordion">' + NATURAL.slice(0, 1).map(sec).join('') + '</div>' +
    oatCard() +
    '<div class="accordion">' + NATURAL.slice(1).map(sec).join('') + '</div>' +
    '<div id="sort-slot">' + sortHtml() + '</div>' +
    '<section class="card stack" id="nat-check" aria-labelledby="nat-check-title"><div class="row between"><h2 id="nat-check-title" tabindex="-1">Ma routine naturelle du jour</h2></div>' +
      '<p class="small muted" id="nat-status">' + natStatus(n) + '</p>' +
      '<div class="meter" aria-hidden="true"><span id="nat-meter" style="transform:scaleX(' + (n / NATURAL_ROUTINE.length) + ')"></span></div>' +
      '<ul class="checks">' + NATURAL_ROUTINE.map((it) => '<li><label class="check"><input type="checkbox" data-nat="' + it.id + '"' + (d[it.id] ? ' checked' : '') + '><span class="box">' + icon('check') + '</span><span class="lbl"><strong>' + esc(it.label) + '</strong><small>' + esc(it.hint) + '</small></span></label></li>').join('') + '</ul>' +
      '<p class="small muted">Cette liste repart à zéro chaque jour. Elle ne change pas ta routine habituelle ni ta série.</p></section>' +
    disclaimerBox() +
  '</div>';
}
function natStatus(n) { return n === NATURAL_ROUTINE.length ? 'Bravo, ta routine naturelle est complète !' : n + ' sur ' + NATURAL_ROUTINE.length + ' aujourd’hui'; }
function refreshSort(focus) {
  const slot = $('#sort-slot');
  if (!slot) return;
  slot.innerHTML = sortHtml();
  if (focus) $(focus)?.focus({ preventScroll: true });
}
function sortAnswer(good) {
  const c = SORT[sort.i];
  if (!c || sort.picked !== null) return;
  sort.picked = good;
  if (good === c.good) sort.score++;
  buzz(good === c.good ? 10 : [10, 40, 10]);
  refreshSort('#sort-next');
  announce((good === c.good ? 'Bonne réponse. ' : 'Pas tout à fait. ') + c.why);
}
function naturalClick(t) {
  if (t.dataset.jump) {
    const el = document.getElementById(t.dataset.jump === 'sort' ? 'sort-slot' : 'nat-check');
    if (el) { el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); $(t.dataset.jump === 'sort' ? '#sort-title' : '#nat-check-title')?.focus({ preventScroll: true }); }
    return true;
  }
  if (t.dataset.sort) { sortAnswer(t.dataset.sort === 'good'); return true; }
  if (t.id === 'sort-next') {
    sort.i++; sort.picked = null; buzz();
    if (sort.i >= SORT.length) { store = load(); store.naturalSortBest = Math.max(store.naturalSortBest ?? 0, sort.score); save(); }
    refreshSort('#sort-title'); return true;
  }
  if (t.id === 'sort-reset') { sort = { i: 0, score: 0, picked: null }; buzz(); refreshSort('#sort-title'); return true; }
  return false;
}
let swipe = null;
main.addEventListener('pointerdown', (e) => {
  const card = e.target.closest('#sort-card');
  if (!card || sort.picked !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
  swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, card };
});
main.addEventListener('pointermove', (e) => {
  if (!swipe || e.pointerId !== swipe.id) return;
  const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
  if (!swipe.active) {
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { swipe = null; return; }
    if (Math.abs(dx) < 10) return;
    swipe.active = true;
    try { swipe.card.setPointerCapture(e.pointerId); } catch {}
  }
  swipe.card.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 25) + 'deg)';
});
function endSwipe(e, cancel) {
  if (!swipe || e.pointerId !== swipe.id) return;
  const s = swipe; swipe = null;
  const dx = e.clientX - s.x;
  s.card.style.transform = '';
  if (!cancel && s.active && Math.abs(dx) >= 70 && Math.abs(dx) > Math.abs(e.clientY - s.y)) sortAnswer(dx > 0);
}
main.addEventListener('pointerup', (e) => endSwipe(e, false));
main.addEventListener('pointercancel', (e) => endSwipe(e, true));
main.addEventListener('change', (e) => {
  const c = e.target.closest('input[data-nat]');
  if (!c) return;
  natDay()[c.dataset.nat] = c.checked;
  save(); buzz();
  const n = natCount();
  $('#nat-status').textContent = natStatus(n);
  $('#nat-meter').style.transform = 'scaleX(' + (n / NATURAL_ROUTINE.length) + ')';
  announce(natStatus(n));
});

// ---------- mon nettoyant ----------
let inciFilter = 'all';
let decision = { answers: [] };
function productArt() {
  return '<svg class="prod-art" viewBox="0 0 96 120" aria-hidden="true" focusable="false">' +
    '<circle cx="48" cy="62" r="44" fill="var(--card)"/>' +
    '<rect x="31" y="12" width="34" height="17" rx="5" fill="var(--accent)"/>' +
    '<path d="M34 29h28c5 0 9 5 10 11l5 55c1 8-5 14-13 14H32c-8 0-14-6-13-14l5-55c1-6 5-11 10-11z" fill="#b9dce5" stroke="#2b5670" stroke-width="2"/>' +
    '<rect x="27" y="49" width="42" height="38" rx="8" fill="var(--card)"/>' +
    '<path d="M48 55c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z" fill="var(--accent)"/>' +
    '<circle cx="79" cy="30" r="7" fill="var(--sky)" stroke="#2b5670" stroke-width="1.5"/>' +
    '<circle cx="16" cy="45" r="5" fill="var(--sky)" stroke="#2b5670" stroke-width="1.5"/></svg>';
}
const flagHtml = (f) => '<span class="inci-flag ' + f + '">' + icon(f === 'ok' ? 'check' : 'alert') + (f === 'ok' ? 'OK' : 'Attention') + '</span>';
function inciHtml() {
  return '<ol class="inci-list">' + INCI.map((g, i) => (inciFilter === 'attention' && g.flag !== 'attention') ? '' :
    '<li><button type="button" class="inci-item ' + g.flag + '" data-inci="' + i + '"><span class="inci-name">' + esc(g.inci) + '</span>' + flagHtml(g.flag) + '</button></li>').join('') + '</ol>';
}
function decisionResult(a) {
  const notes = [];
  let id, title, text, src = [];
  if (a.irrit || !a.comfort) {
    id = 'sensibio';
    title = 'Essaie de changer pour ton visage';
    text = 'Si ta peau réagit après le lavage, Bioderma Sensibio Gel moussant est un meilleur choix : il est fait pour le visage, convient aux ados, est sans parfum, sans sulfate, non comédogène et au pH physiologique.';
    notes.push(PRICE);
    src = ['bio-sensibio', 'bs-sensibio', 'coutu'];
    if (a.dry) {
      notes.push('Ta peau est aussi sèche : CeraVe Nettoyant hydratant est une autre option. Il ne mousse pas, est sans parfum et contient des céramides.');
      src.push('cerave');
    }
  } else if (a.dry) {
    id = 'cerave';
    title = 'Pense à un nettoyant pour peau sèche';
    text = 'Tu peux garder Atoderm Gel douche tant que ta peau est confortable, une fois par jour le soir. Si ta peau est sèche, CeraVe Nettoyant hydratant convient bien : il ne mousse pas, est sans parfum et contient des céramides.';
    src = ['cerave', 'bio-atoderm'];
  } else {
    id = 'keep';
    title = 'Tu peux le garder';
    text = 'Ta peau est confortable : pas besoin de changer. Utilise Atoderm Gel douche sur ton visage une fois par jour, le soir, ce qui suffit souvent en hiver.';
    src = ['bio-atoderm'];
  }
  if (a.acne) {
    notes.push('Pour tes boutons : tant que ta peau est irritée, garde un nettoyant doux. Atoderm Gel douche ne traite pas l’acné. Bioderma Sébium Gel moussant contient aussi du parfum et du SLES : ce n’est pas le premier choix si ta peau rougit.');
    src.push('bs-sebium');
  }
  return { id, title, text, notes, src };
}
function decisionHtml() {
  const n = decision.answers.length;
  const head = '<h2 id="dec-title" tabindex="-1">Je le garde ou je change ?</h2>';
  if (n < DECISION_Q.length) {
    const q = DECISION_Q[n];
    return '<section class="card stack" id="decision">' + head +
      '<p class="small muted">Question ' + (n + 1) + ' sur ' + DECISION_Q.length + '</p>' +
      '<div class="meter" aria-hidden="true"><span style="transform:scaleX(' + (n / DECISION_Q.length) + ')"></span></div>' +
      '<p class="dec-q" id="dec-q">' + esc(q.q) + '</p>' +
      '<div class="nat-jumps" role="group" aria-labelledby="dec-q">' +
        '<button type="button" class="btn secondary" data-dec="yes">' + esc(q.yes) + '</button>' +
        '<button type="button" class="btn secondary" data-dec="no">' + esc(q.no) + '</button></div>' +
      (n > 0 ? '<button type="button" class="btn ghost" data-dec-back>' + icon('left') + ' Question précédente</button>' : '') +
      '</section>';
  }
  const a = Object.fromEntries(DECISION_Q.map((q, i) => [q.id, decision.answers[i]]));
  const r = decisionResult(a);
  return '<section class="card stack" id="decision">' + head +
    '<div class="dec-result stack" id="dec-result" data-result="' + r.id + '"><h3>' + esc(r.title) + '</h3><p>' + esc(r.text) + '</p>' +
    r.notes.map((x) => '<p>' + esc(x) + '</p>').join('') + srcLine(r.src) + '</div>' +
    '<p class="small muted">Ce sont des exemples, pas une obligation d’acheter quoi que ce soit.</p>' +
    '<button type="button" class="btn secondary" data-dec-reset>' + icon('rotate') + ' Recommencer</button></section>';
}
function viewProduct() {
  return '<div class="view" data-view="product">' +
    '<a class="back" href="#/">' + icon('left') + ' Accueil</a>' +
    '<div class="page-head"><h1>Mon nettoyant</h1><p>Découvre comment lire l’étiquette d’un nettoyant et choisir celui qui convient à ta peau.</p></div>' +
    '<section class="prod-hero stack" aria-labelledby="prod-title"><div class="prod-top"><div class="stack" style="gap:6px"><span class="small">Bioderma</span><h2 id="prod-title">Atoderm Gel douche</h2>' +
      '<p>Gel sans savon pour le visage et le corps, pour les peaux normales à sèches, toute la famille.</p></div>' + productArt() + '</div>' +
      '<p class="verdict"><strong>Verdict :</strong> bon nettoyant, mais pas le meilleur choix pour un visage qui rougit facilement.</p>' +
      '<p class="small">pH : certaines pharmacies indiquent « pH physiologique ». Bioderma ne donne pas de valeur exacte sur sa fiche.</p>' +
      srcLine(['bio-atoderm', 'loshen', 'irisfarma']) +
      '<div class="nat-jumps"><button type="button" class="btn secondary" data-prod-jump="compare">' + icon('list') + ' Comparer</button>' +
      '<button type="button" class="btn secondary" data-prod-jump="decision-slot">' + icon('quiz') + ' Choisir</button></div></section>' +
    '<section class="card stack" id="inci" aria-labelledby="inci-title"><h2 id="inci-title">Les 23 ingrédients</h2>' +
      '<p class="small muted">Touche un ingrédient pour comprendre à quoi il sert. La liste suit l’ordre d’une étiquette ; les formules peuvent changer, alors vérifie ton flacon. « OK » veut dire qu’il ne pose généralement pas de problème ici.</p>' +
      '<div class="nat-jumps" role="group" aria-label="Filtrer les ingrédients"><button type="button" class="btn secondary" data-inci-filter="all" aria-pressed="' + (inciFilter === 'all') + '">Tous (23)</button>' +
      '<button type="button" class="btn secondary" data-inci-filter="attention" aria-pressed="' + (inciFilter === 'attention') + '">Attention (2)</button></div>' +
      '<div id="inci-slot">' + inciHtml() + '</div>' + srcLine(['randanne', 'loshen', 'bio-atoderm']) + '</section>' +
    '<section class="card stack">' + PRODUCT_BLOCKS.map(blockHtml).join('') + '</section>' +
    '<section class="card stack" id="compare" aria-labelledby="compare-title"><h2 id="compare-title" tabindex="-1">Comparer trois nettoyants</h2>' +
      '<p class="small muted">Les trois nettoyants sont proposés comme exemples.</p>' +
      '<div class="cmp-wrap" tabindex="0" role="region" aria-labelledby="compare-title"><table class="cmp"><thead><tr><th scope="col">Critère</th>' +
      COMPARE_PRODUCTS.map((p, i) => '<th scope="col"><span>' + (i === 2 ? 'CeraVe' : 'Bioderma') + '</span>' + esc(p.replace('CeraVe ', '')) + '</th>').join('') +
      '</tr></thead><tbody>' + COMPARE.map((r) => '<tr><th scope="row">' + esc(r[0]) + '</th>' + r.slice(1).map((c) => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' +
      '<p class="small"><strong>Sensibio Gel moussant.</strong> ' + esc(PRICE) + '</p>' +
      srcLine([...COMPARE_SRC, 'coutu']) + '</section>' +
    '<div id="decision-slot">' + decisionHtml() + '</div>' +
    '<section class="card stack"><h2>Si tu as des boutons</h2><p>Tant que ta peau est irritée, garde un nettoyant doux. Bioderma Sébium Gel moussant contient lui aussi du parfum et du SLES : ce n’est pas le premier choix pour une peau qui rougit.</p>' + srcLine(['bs-sebium']) + '</section>' +
    '<p class="small muted">Les produits cités sont des exemples, pas une publicité.</p>' +
    disclaimerBox() + '</div>';
}
function productClick(t) {
  if (t.dataset.inci !== undefined) {
    const g = INCI[Number(t.dataset.inci)];
    buzz();
    openSheet(g.inci, '<p>' + flagHtml(g.flag) + '</p><p><strong>Rôle :</strong> ' + esc(g.role) + '</p><p>' + esc(g.text) + '</p>' + srcLine(g.src), t);
    return true;
  }
  if (t.dataset.inciFilter) {
    inciFilter = t.dataset.inciFilter; buzz();
    document.querySelectorAll('[data-inci-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.inciFilter === inciFilter)));
    $('#inci-slot').innerHTML = inciHtml();
    announce(inciFilter === 'all' ? 'Tous les ingrédients' : 'Deux ingrédients à surveiller');
    return true;
  }
  if (t.dataset.prodJump) {
    const el = document.getElementById(t.dataset.prodJump);
    if (el) {
      el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      (t.dataset.prodJump === 'compare' ? $('#compare-title') : $('#dec-title'))?.focus({ preventScroll: true });
    }
    return true;
  }
  if (t.dataset.dec || t.dataset.decBack !== undefined || t.dataset.decReset !== undefined) {
    if (t.dataset.dec) decision.answers.push(t.dataset.dec === 'yes');
    else if (t.dataset.decBack !== undefined) decision.answers.pop();
    else decision = { answers: [] };
    buzz();
    $('#decision-slot').innerHTML = decisionHtml();
    $('#dec-title').focus({ preventScroll: true });
    const d = $('#decision');
    if (d && d.getBoundingClientRect().top < 72) d.scrollIntoView({ block: 'start', behavior: 'instant' });
    const q = DECISION_Q[decision.answers.length];
    announce(q ? q.q : $('#dec-result h3').textContent);
    return true;
  }
  return false;
}

// ---------- recette lait d’avoine ----------
const oatTimer = { minutes: 5, remaining: 300000, end: 0, running: false, done: false };
function oatDone() {
  if (!store.oat || store.oat.day !== today()) store.oat = { day: today(), done: [] };
  return store.oat.done;
}
function oatTime() {
  const ms = oatTimer.running ? Math.max(0, oatTimer.end - Date.now()) : oatTimer.remaining;
  const s = Math.ceil(ms / 1000);
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}
function oatTimerHtml() {
  return '<div class="oat-timer stack"><strong class="small">Minuteur facultatif</strong>' +
    '<div class="nat-jumps" role="group" aria-label="Durée du masque">' + [5, 10].map((m) => '<button type="button" class="btn secondary" data-oat-min="' + m + '" aria-pressed="' + (oatTimer.minutes === m) + '">' + m + ' minutes</button>').join('') + '</div>' +
    '<div class="oat-time" id="oat-time" role="timer" aria-label="Temps restant">' + oatTime() + '</div>' +
    '<p class="small muted" id="oat-timer-msg">' + oatTimerMsg() + '</p>' +
    '<div class="nat-jumps"><button type="button" class="btn" id="oat-toggle" ' + (oatTimer.done ? 'disabled' : '') + '>' + icon(oatTimer.running ? 'pause' : 'play') + (oatTimer.running ? ' Pause' : oatTimer.remaining < oatTimer.minutes * 60000 && !oatTimer.done ? ' Reprendre' : ' Démarrer') + '</button>' +
    '<button type="button" class="btn secondary" id="oat-timer-reset">' + icon('rotate') + ' Remettre à zéro</button></div></div>';
}
function oatTimerMsg() {
  return oatTimer.done ? 'C’est l’heure de rincer ton visage à l’eau tiède.' : oatTimer.running ? 'Le masque agit. Rince tout de suite si ça picote.' : 'Tu peux rincer plus tôt si tu utilises l’avoine comme nettoyage.';
}
function oatProgress() {
  const n = oatDone().length;
  return n === OAT.steps.length ? 'Bravo, toutes les étapes sont faites !' : n + ' étape' + (n > 1 ? 's' : '') + ' sur ' + OAT.steps.length;
}
function oatArt() {
  return '<svg viewBox="0 0 88 88" width="88" height="88" aria-hidden="true" focusable="false" class="oat-art">' +
    '<circle cx="44" cy="44" r="42" fill="var(--card)"/>' +
    '<path d="M47 43C48 29 54 19 64 12M43 43C35 31 29 26 21 24M45 43c-1-13 0-23 5-33" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>' +
    '<ellipse cx="59" cy="18" rx="7" ry="3.5" transform="rotate(-40 59 18)" fill="#dfb96e"/>' +
    '<ellipse cx="53" cy="29" rx="7" ry="3.5" transform="rotate(-15 53 29)" fill="#e8cb8f"/>' +
    '<ellipse cx="29" cy="27" rx="7" ry="3.5" transform="rotate(35 29 27)" fill="#e8cb8f"/>' +
    '<ellipse cx="36" cy="35" rx="7" ry="3.5" transform="rotate(55 36 35)" fill="#dfb96e"/>' +
    '<ellipse cx="49" cy="16" rx="3.5" ry="7" transform="rotate(15 49 16)" fill="#dfb96e"/>' +
    '<path d="M17 46h54c0 19-11 29-27 29S17 65 17 46z" fill="var(--peach)" stroke="#a4604b" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M15 46h58" stroke="#a4604b" stroke-width="4" stroke-linecap="round"/></svg>';
}
function oatCard() {
  return '<a class="oat-card" href="#/avoine"><span class="oat-card-art">' + oatArt() + '</span><span class="t"><span class="small">Recette maison</span><strong>Lait d’avoine pour le visage</strong><span class="small">Suis les étapes, avec un minuteur si tu veux</span></span>' + icon('right') + '</a>';
}
function viewOat() {
  const done = oatDone();
  return '<div class="view" data-view="oat">' +
    '<a class="back" href="#/naturel">' + icon('left') + ' Au naturel</a>' +
    '<section class="oat-hero"><div class="stack" style="gap:8px"><h1>Lait d’avoine pour le visage</h1><p>Une petite recette maison, en lait ou en pâte douce.</p></div>' + oatArt() + '</section>' +
    '<section class="card stack">' + OAT.before.map(blockHtml).join('') + '</section>' +
    '<section class="card stack"><h2>Ingrédients</h2><ul class="list">' + OAT.ingredients.map((x) => '<li>' + icon('leaf') + '<span>' + esc(x) + '</span></li>').join('') + '</ul>' +
      '<p class="small muted">Les quantités sont des repères. L’avoine est utilisée depuis longtemps pour adoucir la peau, aussi en masque pour le visage.</p>' + srcLine(['oat-derm', 'oatmeal', 'fda-oat', 'honey']) +
      '<h2>Matériel</h2><ul class="list">' + OAT.equipment.map((x) => '<li>' + icon('check') + '<span>' + esc(x) + '</span></li>').join('') + '</ul></section>' +
    '<section class="stack" aria-labelledby="oat-steps-title"><div class="row between"><h2 id="oat-steps-title">Étape par étape</h2></div>' +
      '<p class="small muted" id="oat-progress">' + oatProgress() + '</p>' +
      '<div class="meter" aria-hidden="true"><span id="oat-meter" style="transform:scaleX(' + (done.length / OAT.steps.length) + ')"></span></div>' +
      '<ol class="oat-steps">' + OAT.steps.map((s, i) => '<li class="oat-step"><label class="check"><input type="checkbox" data-oat="' + i + '"' + (done.includes(i) ? ' checked' : '') + '><span class="box">' + icon('check') + '</span><span class="lbl"><strong>' + (i + 1) + '. ' + esc(s.title) + '</strong><span class="oat-text">' + esc(s.text) + '</span></span></label>' +
        (s.timer ? '<div id="oat-timer-slot">' + oatTimerHtml() + '</div>' : '') + srcLine(s.src) + '</li>').join('') + '</ol>' +
      '<button type="button" class="btn secondary" id="oat-reset">' + icon('rotate') + ' Recommencer la recette</button></section>' +
    '<section class="card stack">' + blockHtml(OAT.conservation) +
      '<p class="callout">Si ta peau devient rouge, brûle ou démange, rince à l’eau tiède et arrête d’utiliser cette recette.</p></section>' +
    disclaimerBox() + '</div>';
}
function refreshOatTimer(focus) {
  const slot = $('#oat-timer-slot');
  if (!slot) return;
  slot.innerHTML = oatTimerHtml();
  if (focus) $(focus)?.focus({ preventScroll: true });
}
function oatSetTimer(m = oatTimer.minutes) {
  oatTimer.minutes = m; oatTimer.remaining = m * 60000; oatTimer.end = 0; oatTimer.running = false; oatTimer.done = false;
}
setInterval(() => {
  if (!oatTimer.running) return;
  if (Date.now() >= oatTimer.end) {
    oatTimer.running = false; oatTimer.remaining = 0; oatTimer.done = true;
    buzz([10, 50, 10]);
    announce('Le minuteur est terminé. Rince ton visage à l’eau tiède.');
    const hadFocus = document.activeElement?.id === 'oat-toggle';
    refreshOatTimer(hadFocus ? '#oat-timer-reset' : null);
    return;
  }
  const el = $('#oat-time');
  if (el) el.textContent = oatTime();
}, 250);
function oatClick(t) {
  if (t.dataset.oatMin) { oatSetTimer(Number(t.dataset.oatMin)); buzz(); refreshOatTimer('[data-oat-min="' + t.dataset.oatMin + '"]'); return true; }
  if (t.id === 'oat-toggle') {
    if (oatTimer.running) { oatTimer.remaining = Math.max(0, oatTimer.end - Date.now()); oatTimer.running = false; }
    else if (!oatTimer.done) { oatTimer.end = Date.now() + oatTimer.remaining; oatTimer.running = true; }
    buzz(); refreshOatTimer('#oat-toggle'); return true;
  }
  if (t.id === 'oat-timer-reset') { oatSetTimer(); buzz(); refreshOatTimer('#oat-timer-reset'); return true; }
  if (t.id === 'oat-reset') { store.oat = { day: today(), done: [] }; save(); oatSetTimer(); buzz(); main.innerHTML = viewOat(); announce('Recette remise à zéro.'); $('#oat-reset')?.focus({ preventScroll: true }); return true; }
  return false;
}
main.addEventListener('change', (e) => {
  const c = e.target.closest('input[data-oat]');
  if (!c) return;
  const i = Number(c.dataset.oat);
  const d = oatDone().filter((x) => x !== i);
  if (c.checked) d.push(i);
  store.oat.done = d;
  save(); buzz();
  $('#oat-progress').textContent = oatProgress();
  $('#oat-meter').style.transform = 'scaleX(' + (d.length / OAT.steps.length) + ')';
  announce(oatProgress());
});

// ---------- labo du pH ----------
let labPh = 5.0;
let labPick = 'skin';
const fmtPh = (v) => v.toFixed(1).replace('.', ',');
function labKind(ph) {
  if (ph >= 4.5 && ph <= 5.5) return 'good';
  if (ph < 3.5) return 'bad';
  if (ph <= 7.5) return 'mid';
  return 'bad';
}
function faceSvg(kind) {
  const crack = kind === 'bad' ? 1 : kind === 'mid' ? 0.35 : 0;
  return '<svg class="face" viewBox="0 0 150 170" role="img" aria-label="' + (kind === 'good' ? 'Visage calme, barrière en bon état' : kind === 'bad' ? 'Visage rouge, barrière fragilisée' : 'Visage un peu moins à l’aise') + '">' +
    '<circle cx="75" cy="68" r="62" fill="#fff8f3"/>' +
    '<svg x="10" y="0" width="130" height="130" viewBox="0 0 200 200">' + avatarArt(kind) + '</svg>' +
    '<g transform="translate(15 136)"><rect x="0" y="0" width="120" height="26" rx="6" fill="#f3c3ad" stroke="#d9a38c"/><path d="M0 13h120" stroke="#d9a38c"/>' +
    '<path d="M20 0v13M40 13v13M60 0v13M80 13v13M100 0v13" stroke="#d9a38c"/>' +
    '<g class="crack" opacity="' + crack + '" stroke="#b8485a" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M30 2l4 8-5 6 4 8"/><path d="M70 1l-3 9 5 6-3 9"/><path d="M104 3l3 7-4 6"/></g></g></svg>';
}
function labText() {
  const k = labKind(labPh);
  const picked = LAB.find((x) => x.id === labPick);
  if (picked && Math.abs(picked.ph - labPh) < 0.01) return { k, label: picked.name, text: picked.text };
  if (k === 'good') return { k, label: 'Zone de la peau saine', text: 'Entre 4,5 et 5,5 : c’est la zone du manteau acide, qui protège la barrière cutanée.' };
  if (labPh < 4.5) return { k, label: 'Plus acide que la peau', text: 'Sous 4,5, c’est plus acide que la peau saine.' };
  if (labPh <= 7.5) return { k, label: 'Au-dessus de la zone de la peau', text: 'Au-dessus de 5,5, on s’éloigne du pH naturel de la peau.' };
  return { k, label: 'Basique', text: 'Plus le pH monte vers celui des savons classiques (9-10), plus l’équilibre de la peau est perturbé.' };
}
function labStateHtml() {
  const { k, label, text } = labText();
  const word = k === 'good' ? 'Barrière protégée' : k === 'bad' ? 'Barrière fragilisée' : 'À surveiller';
  return '<div id="lab-state"><div class="lab-stage"><div>' + faceSvg(k) + '</div>' +
    '<div class="lab-state"><span class="small muted">pH</span><span class="ph-read">' + fmtPh(labPh) + '</span>' +
    '<span class="pill ' + k + '">' + (k === 'good' ? icon('shield') : icon('alert')) + word + '</span></div></div>' +
    '<div class="stack" style="gap:4px;margin-top:12px"><strong>' + esc(label) + '</strong><p class="muted">' + esc(text) + '</p></div></div>';
}
function viewLab() {
  const pct = (v) => (v / 14) * 100;
  return '<div class="view" data-view="lab">' +
    '<a class="back" href="#/">' + icon('left') + ' Accueil</a>' +
    '<div class="page-head"><h1>Labo du pH</h1><p>Dépose un produit sur l’échelle, ou fais glisser le curseur, et regarde ta peau.</p></div>' +
    '<section class="card stack" id="lab-card">' + labStateHtml() +
      '<div class="scale"><div class="scale-bar" aria-hidden="true"></div>' +
        '<div class="scale-skin" aria-hidden="true" style="left:' + pct(4.5) + '%;width:' + pct(1) + '%"><span>peau 4,5-5,5</span></div>' +
        '<div class="scale-ticks" aria-hidden="true">' + [0, 2, 4, 6, 8, 10, 12, 14].map((v) => '<span style="left:' + pct(v) + '%">' + v + '</span>').join('') + '</div>' +
        '<label class="sr-only" for="lab-range">pH, de 0 à 14</label>' +
        '<input type="range" id="lab-range" min="0" max="14" step="0.1" value="' + labPh + '" aria-valuetext="pH ' + fmtPh(labPh) + '"></div>' +
      '<div class="drops" role="group" aria-label="Déposer un produit">' +
        LAB.map((x) => '<button type="button" class="drop" data-lab="' + x.id + '" aria-pressed="' + (labPick === x.id && Math.abs(x.ph - labPh) < 0.01) + '"><span class="dot" style="background:' + (x.kind === 'good' ? '#8cc27a' : x.kind === 'mid' ? '#5fb3b0' : '#6d6fb8') + '"></span><span><strong>' + esc(x.name) + '</strong><small>pH ' + x.range + '</small></span></button>').join('') + '</div>' +
      '<p class="small muted">Le crochet au-dessus de l’échelle montre la zone de la peau saine (4,5-5,5). Illustration simplifiée.</p>' +
      srcLine(['lambers', 'syndets', 'bicarb', 'photo']) +
    '</section></div>';
}
function refreshLab() {
  const st = $('#lab-state');
  if (!st) return;
  st.outerHTML = labStateHtml();
  document.querySelectorAll('[data-lab]').forEach((b) => { const x = LAB.find((y) => y.id === b.dataset.lab); b.setAttribute('aria-pressed', String(b.dataset.lab === labPick && Math.abs(x.ph - labPh) < 0.01)); });
  const r = $('#lab-range');
  if (r && Number(r.value) !== labPh) r.value = String(labPh);
  r?.setAttribute('aria-valuetext', 'pH ' + fmtPh(labPh));
}

// ---------- ingrédients ----------
let ingPick = null;
function ingDetail(id) {
  const g = INGREDIENTS.find((x) => x.id === id);
  if (!g) return '<p class="muted">Touche un ingrédient pour voir ce qu’il fait.</p>';
  return '<div class="ing-detail"><h2>' + esc(g.name) + '</h2><p class="small muted">' + esc(g.aka) + '</p><p>' + esc(g.text) + '</p>' + srcLine(g.src) + '</div>';
}
function viewIngredients() {
  return '<div class="view" data-view="ingredients">' +
    '<a class="back" href="#/apprendre/rougeurs">' + icon('left') + ' Apprendre</a>' +
    '<div class="page-head"><h1>Lire un ingrédient</h1><p>Touche un ingrédient pour voir ce qu’il fait.</p></div>' +
    '<div class="chips" role="group" aria-label="Ingrédients">' + INGREDIENTS.map((g) => '<button type="button" class="chip" data-ingchip="' + g.id + '" aria-pressed="' + (ingPick === g.id) + '">' + icon(g.icon) + esc(g.name) + '</button>').join('') + '</div>' +
    '<section class="card" id="ing-detail" aria-live="polite">' + ingDetail(ingPick) + '</section>' +
    '<p class="small muted">Astuce : sur une étiquette, les ingrédients sont écrits du plus présent au moins présent. « Alcool » en tête de liste, c’est à éviter.</p>' +
  '</div>';
}

// ---------- quiz ----------
let quiz = null;
function viewQuiz() {
  if (!quiz) return quizStartHtml();
  if (quiz.i >= QUIZ.length) return quizEndHtml();
  const q = QUIZ[quiz.i];
  const answered = quiz.picked !== null;
  return '<div class="view" data-view="quiz">' +
    '<div class="q-top"><span>Question ' + (quiz.i + 1) + ' sur ' + QUIZ.length + '</span><span>Score : ' + quiz.score + '</span></div>' +
    '<div class="meter" aria-hidden="true"><span style="transform:scaleX(' + (quiz.i / QUIZ.length) + ')"></span></div>' +
    '<h1 style="font-size:1.35rem" id="q-title" tabindex="-1">' + esc(q.q) + '</h1>' +
    '<div class="answers" role="group" aria-labelledby="q-title">' +
      q.a.map((a, j) => { let cls = ''; let mark = ''; let sr = ''; if (answered) { if (j === q.c) { cls = ' correct'; mark = icon('check'); sr = '<span class="sr-only"> (bonne réponse)</span>'; } else if (j === quiz.picked) { cls = ' wrong'; mark = icon('x'); sr = '<span class="sr-only"> (ta réponse, incorrecte)</span>'; } } return '<button type="button" class="answer' + cls + '" data-ans="' + j + '"' + (answered ? ' disabled' : '') + '><span>' + esc(a) + sr + '</span><span class="mark">' + mark + '</span></button>'; }).join('') +
    '</div>' +
    (answered ? '<div class="explain" role="status"><strong>' + (quiz.picked === q.c ? 'Bonne réponse !' : 'Pas tout à fait.') + '</strong><p>' + esc(q.why) + '</p>' + srcLine(q.src) + '</div>' +
    '<button type="button" class="btn block" id="q-next">' + (quiz.i === QUIZ.length - 1 ? 'Voir mon score' : 'Question suivante') + ' ' + icon('right') + '</button>' : '') +
  '</div>';
}
function quizStartHtml() {
  const best = store.quizBest;
  return '<div class="view" data-view="quiz">' +
    '<div class="page-head"><h1>Quiz</h1><p>' + QUIZ.length + ' questions sur le pH, le nettoyage, les rougeurs et les soins naturels. Après chaque réponse, une courte explication.</p></div>' +
    '<section class="card stack center"><span class="ico tint-lilac" style="display:grid;place-items:center;width:64px;height:64px;border-radius:22px">' + icon('quiz') + '</span>' +
      '<p style="font-weight:750;font-size:1.15rem">' + (best === null ? 'Pas encore de score' : 'Ton record : ' + best + '/' + QUIZ.length) + '</p>' +
      (best === null && store.quizLegacy && store.quizLegacy.best !== null ? '<p class="muted small">Ton ancien record : ' + store.quizLegacy.best + '/' + store.quizLegacy.total + '. Le quiz a maintenant ' + QUIZ.length + ' questions.</p>' : '') +
      (store.quizLast !== null ? '<p class="muted small">Dernier essai : ' + store.quizLast + '/' + QUIZ.length + '</p>' : '') +
      '<button type="button" class="btn" id="q-start">' + icon('play') + ' ' + (best === null ? 'Commencer' : 'Recommencer') + '</button></section></div>';
}
function quizEndHtml() {
  const s = quiz.score;
  const msg = s === QUIZ.length ? 'Sans faute, bravo !' : s >= QUIZ.length * 0.7 ? 'Très bien !' : 'Continue, relis les sections et réessaie.';
  return '<div class="view center" data-view="quiz"><h1 tabindex="-1">Résultat</h1><p class="score-big">' + s + '/' + QUIZ.length + '</p><p>' + msg + '</p>' +
    '<p class="muted">' + (store.quizBest === null ? '' : 'Ton record : ' + store.quizBest + '/' + QUIZ.length) + '</p>' +
    '<div class="row" style="justify-content:center"><button type="button" class="btn" id="q-start">' + icon('rotate') + ' Refaire le quiz</button><a class="btn secondary" href="#/apprendre">Revoir les sections</a></div></div>';
}

// ---------- sources ----------
function usedBy(id) {
  const out = [];
  for (const s of SECTIONS) if (s.blocks.some((b) => b.src?.includes(id))) out.push(['#/apprendre/' + s.id, s.title]);
  if (NATURAL.some((s) => s.blocks.some((b) => b.src?.includes(id))) || SORT.some((c) => c.src?.includes(id))) out.push(['#/naturel', 'Au naturel']);
  if (PRODUCT_SOURCES.some((s) => s.id === id) && (PRODUCT_BLOCKS.some((b) => b.src?.includes(id)) || INCI.some((g) => g.src.includes(id)) || [...COMPARE_SRC, 'bio-atoderm', 'loshen', 'irisfarma', 'coutu', 'bs-sebium'].includes(id))) out.push(['#/nettoyant', 'Mon nettoyant']);
  if ([...OAT.before, ...OAT.steps].some((b) => b.src?.includes(id)) || ['oatmeal', 'fda-oat', 'honey'].includes(id)) out.push(['#/avoine', 'Lait d’avoine pour le visage']);
  if (INGREDIENTS.some((g) => g.src?.includes(id))) out.push(['#/ingredients', 'Lire un ingrédient']);
  if (QUIZ.some((q) => q.src?.includes(id))) out.push(['#/quiz', 'Quiz']);
  if (['lambers', 'syndets', 'bicarb', 'photo'].includes(id)) out.push(['#/labo', 'Labo du pH']);
  if (['aad-wash', 'di-acne'].includes(id)) out.push(['#/guide', 'Nettoyage pas à pas']);
  return out;
}
function viewSources() {
  return '<div class="view" data-view="sources">' +
    '<a class="back" href="#/">' + icon('left') + ' Accueil</a>' +
    '<div class="page-head"><h1>Sources</h1><p>Les informations de cette appli viennent de ces sources. Chaque section renvoie à celles qui l’appuient.</p></div>' +
    '<ol class="src-list">' + SOURCES.map((s) => '<li class="src-item" id="src-' + s.id + '"><strong class="n">' + esc(s.title) + '</strong>' +
      '<span class="meta">' + esc(s.org) + ' · ' + esc(s.year) + (s.note ? ' · ' + esc(s.note) : '') + '</span>' +
      '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer">Ouvrir la source ' + icon('external') + '<span class="sr-only"> (nouvel onglet)</span></a>' +
      '<div class="used">' + usedBy(s.id).map(([h, t]) => '<a href="' + h + '">' + esc(t) + '</a>').join('') + '</div></li>').join('') + '</ol>' +
    '<p class="small muted">« s. d. » : la page ne donne pas de date. Les liens ouvrent des sites externes.</p></div>';
}

function viewAbout() {
  return '<div class="view" data-view="about">' +
    '<a class="back" href="#/">' + icon('left') + ' Accueil</a>' +
    '<div class="page-head"><h1>À propos</h1></div>' + disclaimerBox() +
    '<section class="card stack"><h2>Confidentialité</h2><p>Aucun compte, aucune publicité, aucun suivi. Ta routine, ta série et tes scores de quiz sont gardés seulement sur cet appareil. Rien n’est envoyé sur Internet.</p><p>Les liens de la page Sources ouvrent des sites externes, seulement si tu les touches.</p></section>' +
    '<section class="card stack"><h2>Installer l’appli</h2><p>Sur Android (Chrome) : touche le menu ⋮, puis « Ajouter à l’écran d’accueil » ou « Installer l’application ». Sur iPhone (Safari) : touche Partager, puis « Sur l’écran d’accueil ».</p><p>Après la première visite, l’appli fonctionne hors ligne.</p></section>' +
    '<section class="card stack"><h2>Mes données</h2><button type="button" class="btn secondary" id="reset-data">' + icon('trash') + ' Effacer ma routine et mes scores</button>' +
      '<div id="reset-confirm" hidden class="stack"><p>Effacer ta routine, ta série et tes scores ? C’est définitif.</p><div class="row"><button type="button" class="btn" id="reset-yes">Oui, effacer</button><button type="button" class="btn secondary" id="reset-no">Annuler</button></div></div></section>' +
    '<p class="small muted">Ma peau et son pH · version ' + VERSION + ' · PassCool</p></div>';
}

// ---------- routeur ----------
const TABS = [
  ['#/', 'home', 'Accueil', ['home', 'about']],
  ['#/apprendre', 'book', 'Apprendre', ['learn', 'guide', 'ingredients', 'sources', 'product']],
  ['#/naturel', 'leaf', 'Au naturel', ['natural', 'oat']],
  ['#/routine', 'list', 'Routine', ['routine']],
  ['#/quiz', 'quiz', 'Quiz', ['quiz']],
];
function parseHash() { const h = location.hash.replace(/^#\/?/, ''); const [a, b] = h.split('/'); return { a: a || '', b: b || '' }; }
let lastView = '';
function render() {
  stopTimerLoop();
  if (timer.running) { timer.elapsed = timerElapsed(); timer.running = false; }
  store = load();
  const { a, b } = parseHash();
  let html = '';
  let view = 'home';
  let title = 'Ma peau et son pH';
  if (a === 'apprendre') { html = viewLearn(SECTIONS.some((s) => s.id === b) ? b : null); view = 'learn'; title = 'Apprendre'; }
  else if (a === 'nettoyant') { html = viewProduct(); view = 'product'; title = 'Mon nettoyant'; }
  else if (a === 'avoine') { html = viewOat(); view = 'oat'; title = 'Lait d’avoine pour le visage'; }
  else if (a === 'naturel') { html = viewNatural(); view = 'natural'; title = 'Au naturel'; }
  else if (a === 'routine') { html = viewRoutine(); view = 'routine'; title = 'Ma routine'; }
  else if (a === 'quiz') { html = viewQuiz(); view = 'quiz'; title = 'Quiz'; }
  else if (a === 'guide') { html = guideHtml(); view = 'guide'; title = 'Nettoyage pas à pas'; }
  else if (a === 'labo') { html = viewLab(); view = 'labo'; title = 'Labo du pH'; }
  else if (a === 'ingredients') { html = viewIngredients(); view = 'ingredients'; title = 'Lire un ingrédient'; }
  else if (a === 'sources') { html = viewSources(); view = 'sources'; title = 'Sources'; }
  else if (a === 'apropos') { html = viewAbout(); view = 'about'; title = 'À propos'; }
  else { html = viewHome(); }
  const swap = () => { main.innerHTML = html; };
  if (lastView && lastView !== view + b && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const vt = document.startViewTransition(swap); vt.ready.catch(() => {}); vt.finished.catch(() => {}); }
  else swap();
  lastView = view + b;
  document.title = view === 'home' ? 'Ma peau et son pH · routine douce pour ados' : title + ' · Ma peau et son pH';
  $('#tabs').innerHTML = TABS.map(([href, ic, label, group]) => '<a class="tab" href="' + href + '"' + (group.includes(view) ? ' aria-current="page"' : '') + '>' + icon(ic) + '<span>' + label + '</span></a>').join('');
  if (view === 'learn' && b) requestAnimationFrame(() => $('#sec-' + b)?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  else if (view === 'sources' && b) requestAnimationFrame(() => $('#src-' + b)?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  else window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

// ---------- interactions ----------
main.addEventListener('click', (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  if (naturalClick(t) || productClick(t) || oatClick(t)) return;
  if (t.dataset.word) { const [w, d] = WORDS[t.dataset.word]; buzz(); openSheet(w, '<p>' + esc(d) + '</p>', t); return; }
  if (t.dataset.ing) { const g = INGREDIENTS.find((x) => x.id === t.dataset.ing); buzz(); openSheet(g.name, '<p class="small muted">' + esc(g.aka) + '</p><p>' + esc(g.text) + '</p>' + srcLine(g.src), t); return; }
  if (t.dataset.ingchip) {
    ingPick = t.dataset.ingchip; buzz();
    document.querySelectorAll('[data-ingchip]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.ingchip === ingPick)));
    $('#ing-detail').innerHTML = ingDetail(ingPick); return;
  }
  if (t.id === 'tab-matin' || t.id === 'tab-soir') { routineTab = t.id === 'tab-matin' ? 'matin' : 'soir'; buzz(); main.innerHTML = viewRoutine(); $('#tab-' + routineTab).focus(); return; }
  if (t.dataset.lab) { const x = LAB.find((y) => y.id === t.dataset.lab); labPick = x.id; labPh = x.ph; buzz(); refreshLab(); announce(x.name + ', pH ' + x.range); return; }
  if (t.id === 'g-next') { guideStep = Math.min(GUIDE.length - 1, guideStep + 1); buzz(); main.innerHTML = guideHtml(); ($('#g-next') || $('#g-finish'))?.focus(); return; }
  if (t.id === 'g-prev') { guideStep = Math.max(0, guideStep - 1); buzz(); main.innerHTML = guideHtml(); $('#g-prev').focus(); return; }
  if (t.id === 'g-finish') { store.guideDone = (store.guideDone || 0) + 1; save(); buzz([10, 50, 10]); guideStep = 0; timer = { running: false, elapsed: 0, start: 0, raf: 0, buzzed: false }; location.hash = '#/routine'; return; }
  if (t.id === 't-toggle') {
    if (timer.running) { timer.elapsed = timerElapsed(); timer.running = false; stopTimerLoop(); }
    else { if (timer.elapsed >= 30) { timer.elapsed = 0; timer.buzzed = false; } timer.start = performance.now(); timer.running = true; }
    buzz(); main.innerHTML = guideHtml(); $('#t-toggle').focus();
    if (timer.running) timer.raf = requestAnimationFrame(tickTimer);
    return;
  }
  if (t.id === 't-reset') { stopTimerLoop(); timer = { running: false, elapsed: 0, start: 0, raf: 0, buzzed: false }; buzz(); main.innerHTML = guideHtml(); $('#t-toggle').focus(); return; }
  if (t.id === 'q-start') { quiz = { i: 0, score: 0, picked: null }; buzz(); main.innerHTML = viewQuiz(); $('#q-title')?.focus(); return; }
  if (t.dataset.ans !== undefined && quiz && quiz.picked === null) {
    const q = QUIZ[quiz.i];
    quiz.picked = Number(t.dataset.ans);
    if (quiz.picked === q.c) quiz.score++;
    buzz(quiz.picked === q.c ? 10 : [10, 40, 10]);
    main.innerHTML = viewQuiz();
    $('#q-next')?.focus();
    return;
  }
  if (t.id === 'q-next') {
    quiz.i++; quiz.picked = null;
    if (quiz.i >= QUIZ.length) { store.quizTotal = QUIZ.length; store.quizLast = quiz.score; store.quizBest = Math.max(store.quizBest ?? 0, quiz.score); save(); buzz([10, 50, 10]); }
    main.innerHTML = viewQuiz();
    ($('#q-title') || $('h1', main))?.focus();
    return;
  }
  if (t.id === 'reset-data') { $('#reset-confirm').hidden = false; $('#reset-yes').focus(); return; }
  if (t.id === 'reset-no') { $('#reset-confirm').hidden = true; $('#reset-data').focus(); return; }
  if (t.id === 'reset-yes') { store = { days: {}, quizBest: null, quizLast: null, guideDone: 0 }; save(); buzz(); main.innerHTML = viewAbout(); announce('Données effacées.'); return; }
});
main.addEventListener('change', (e) => {
  const c = e.target.closest('input[data-step]');
  if (!c) return;
  const d = dayState();
  d[c.dataset.step] = c.checked;
  save(); buzz();
  const n = doneCount();
  $('#ring-slot').innerHTML = ringHtml(n, allIds.length);
  $('#routine-status').textContent = n === allIds.length ? 'Bravo, routine complète !' : pl(n, 'étape') + ' sur ' + allIds.length + ' aujourd’hui';
  $('#streak-line').innerHTML = icon('flame') + ' ' + streakText();
  $('#week').innerHTML = weekHtml();
});
main.addEventListener('input', (e) => {
  if (e.target.id !== 'lab-range') return;
  labPh = Math.round(Number(e.target.value) * 10) / 10;
  refreshLab();
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });

render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
