import { execFileSync } from 'node:child_process';
// Contrôle statique de « Ma peau et son pH ». Usage : node tests/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { analyzeLabel, LABEL_RULES, parseInci } from '../js/label.js';
import { OAT, INCI, COMPARE, COMPARE_PRODUCTS, DECISION_Q, PRODUCT_BLOCKS, VERSION, NATURAL, SORT, NATURAL_ROUTINE, SOURCES, SECTIONS, QUIZ, ROUTINE, GUIDE, LAB, INGREDIENTS, WORDS } from '../js/data.js';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; } else { fail++; console.log('ÉCHEC ' + m); } };

const data = rd('js/data.js');
const app = rd('js/app.js');
const html = rd('index.html');
const all = data + app + html;

// 1. contenu demandé présent
const required = [
  'généralement entre 4,5 et 5,5', 'manteau acide, ou film hydrolipidique',
  'protège contre les bactéries', 'maintient la barrière cutanée', 'limite les irritations',
  'savons classiques (pH 9-10)', 'favorise les rougeurs', 'plus de sébum', 'plus sensible et plus réactive',
  'eau tiède uniquement', 'jamais chaude', 'pH physiologique (proche de 5-5,5)', 'sans savon (syndet)',
  'petite quantité', '20 à 30 s', 'Tamponne', 'Le soir, c’est essentiel', 'Maximum 2 fois par jour',
  'Les savons basiques', 'Les gommages agressifs', 'L’eau chaude', 'très parfumés', 'Le sur-nettoyage',
  'même si ta peau est grasse', 'non comédogène', 'niacinamide (2-5 %)', 'céramides', 'glycérine', 'acide hyaluronique', 'panthénol',
  'protection solaire chaque jour', 'minérale si ta peau est sensible', 'Ne touche pas et ne presse pas tes boutons',
  'Introduis un produit à la fois', 'taies d’oreiller régulièrement',
  'Crème ou gel hydratant léger', 'Crème solaire le matin',
  'CeraVe', 'Toleriane, Effaclar doux, Cicaplast', 'Avène', 'Bioderma', 'Cetaphil',
  '« pH physiologique », « sans savon », « peaux sensibles »',
  'Pas un avis médical.', 'dermatologue (ou un médecin ou un pharmacien)',
];
for (const r of required) ok(all.includes(r), 'contenu manquant : ' + r);
ok(SECTIONS.length === 4, '4 sections Apprendre');
ok((app.match(/disclaimerBox\(\)/g) || []).length >= 3, 'avertissement sur l’accueil, Apprendre et À propos');

// 2. quiz
ok(QUIZ.length >= 10, 'au moins 10 questions');
QUIZ.forEach((q, i) => {
  ok(Array.isArray(q.a) && q.a.length >= 2, 'question ' + i + ' : réponses');
  ok(Number.isInteger(q.c) && q.c >= 0 && q.c < q.a.length, 'question ' + i + ' : bonne réponse valide');
  ok(typeof q.why === 'string' && q.why.length > 10, 'question ' + i + ' : explication');
  ok(new Set(q.a).size === q.a.length, 'question ' + i + ' : réponses distinctes');
});

// 3. sources
ok(SOURCES.length >= 8, 'sources listées');
const ids = new Set(SOURCES.map((s) => s.id));
for (const s of SOURCES) {
  ok(/^https:\/\//.test(s.url), 'lien https : ' + s.id);
  ok(s.title && s.org && s.year, 'titre, organisme, année : ' + s.id);
  ok(!/cochrane/i.test(s.title + s.org + s.url), 'pas de Cochrane : ' + s.id);
}
for (const s of SECTIONS) {
  ok(s.blocks.some((b) => b.src && b.src.length), 'section ' + s.id + ' reliée à une source');
  for (const b of s.blocks) for (const id of b.src || []) ok(ids.has(id), 'source inconnue ' + id);
  for (const w of s.words || []) ok(WORDS[w], 'mot inconnu ' + w);
}
for (const q of QUIZ) for (const id of q.src || []) ok(ids.has(id), 'source quiz inconnue ' + id);
for (const g of INGREDIENTS) for (const id of g.src || []) ok(ids.has(id), 'source ingrédient inconnue ' + id);

// 4. routine, guide, labo
ok(ROUTINE.matin.length === 3 && ROUTINE.soir.length === 2, 'routine matin 3 / soir 2');
ok(ROUTINE.matin.filter((x) => x.optional).length === 1, 'nettoyant du matin optionnel');
ok(GUIDE.length === 6 && GUIDE.filter((g) => g.timer).length === 1, 'guide 6 étapes, 1 minuteur');
ok(LAB.length === 6, 'labo : 6 produits');
ok(app.includes("localStorage.setItem(KEY"), 'sauvegarde locale');
ok(app.includes('navigator.vibrate?.('), 'retour haptique');


// v1.1.0 : onglet Au naturel
{
  const nat = JSON.stringify(NATURAL);
  const req = ['eau tiède', 'avoine', 'Miel brut', 'Tamponne', 'aloès', 'boucher les pores', '11 h et 15 h', 'crème solaire minérale',
    'eau fraîche', 'thé vert', 'camomille', 'herbe à poux', 'concombre',
    'Dors assez', 'Bois de l’eau', 'taie d’oreiller', 'téléphone', 'cheveux', 'boutons', 'stress', 'fruits et des légumes',
    'Naturel ne veut pas dire doux', 'Jus de citron (pH ≈ 2)', 'Bicarbonate de soude', 'Vinaigre de cidre non dilué', 'dentifrice',
    'huiles essentielles', 'gommages au sucre ou au sel', 'vapeur', 'cannelle', '24 à 48 heures', 'avant-bras'];
  for (const r of req) ok(nat.toLowerCase().includes(r.toLowerCase()), 'Au naturel : contenu manquant : ' + r);
  const sv = fs.readFileSync(path.join(root, 'js/natural.js'), 'utf8');
  ok(!/CeraVe|Toleriane|Cetaphil|Bioderma|Avène/.test(sv), 'Au naturel : aucun produit de pharmacie');
  ok(NATURAL.length === 5, 'Au naturel : 5 sections');
  for (const x of [...NATURAL.flatMap((s) => s.blocks), ...SORT]) for (const id of x.src || []) ok(ids.has(id), 'source Au naturel inconnue ' + id);
  ok(SORT.length >= 8 && SORT.some((c) => c.good) && SORT.some((c) => !c.good), 'tri naturel : cartes des deux types');
  ok(new Set(SORT.map((c) => c.id)).size === SORT.length && SORT.every((c) => typeof c.good === 'boolean' && c.why.length > 10), 'tri naturel : cartes valides');
  ok(NATURAL_ROUTINE.length >= 3, 'checklist naturelle');
  ok(LAB.find((x) => x.id === 'lemon')?.ph === 2 && LAB.find((x) => x.id === 'bicarb')?.ph === 8.3, 'labo : citron et bicarbonate');
  ok(QUIZ.length === 17, 'quiz : 10 questions + 3 au naturel + 4 sur le nettoyant');
  ok(app.includes("['#/naturel', 'leaf', 'Au naturel', ['natural', 'oat']]"), 'onglet Au naturel dans la navigation');
  const vn = app.slice(app.indexOf('function viewNatural()'), app.indexOf('function natStatus'));
  ok(vn.includes('disclaimerBox()'), 'avertissement sur Au naturel');
  ok(/\.tabs\s*\{[^}]*repeat\(5,/.test(rd('css/style.css')), 'navigation sur 5 colonnes');
  ok(VERSION === '1.2.1' && rd('sw.js').includes("const VERSION = '" + VERSION + "';") && rd('README.md').includes('Version **' + VERSION + '**'), 'version 1.2.1 identique partout');
}


// v1.1.0 : analyse du nettoyant
{
  const expected = 'Aqua/Water/Eau, Sodium Laureth Sulfate, Coco-Betaine, Sodium Lauroyl Sarcosinate, Glycerin, Methylpropanediol, Sodium Chloride, Coco-Glucoside, Glyceryl Oleate, Disodium EDTA, Citric Acid, Capryloyl Glycine, Copper Sulfate, Xylitylglucoside, Anhydroxylitol, Xylitol, Niacinamide, Fructooligosaccharides, Mannitol, Tocopherol, Hydrogenated Palm Glycerides Citrate, Rhamnose, Fragrance (Parfum)'.split(', ');
  ok(JSON.stringify(INCI.map((g) => g.inci)) === JSON.stringify(expected), 'Mon nettoyant : 23 ingrédients dans l’ordre');
  ok(INCI.every((g) => g.role && g.text.length > 15 && ['ok', 'attention'].includes(g.flag)), 'Mon nettoyant : explication, rôle et repère pour chaque ingrédient');
  ok(INCI.filter((g) => g.flag === 'attention').map((g) => g.inci).join('|') === 'Sodium Laureth Sulfate|Fragrance (Parfum)', 'Mon nettoyant : SLES et parfum à surveiller');
  for (const x of [...INCI, ...PRODUCT_BLOCKS]) for (const id of x.src || []) ok(ids.has(id), 'source Mon nettoyant inconnue ' + id);
  ok(COMPARE_PRODUCTS.length === 3 && COMPARE.length === 5 && COMPARE.every((r) => r.length === 4), 'comparaison : 3 produits, 5 critères');
  ok(DECISION_Q.map((q) => q.id).join('|') === 'comfort|irrit|dry|acne', 'guide de décision : 4 questions');
  const pv = app.slice(app.indexOf('function viewProduct()'), app.indexOf('function productClick'));
  ok(pv.includes('bon nettoyant, mais pas le meilleur choix pour un visage qui rougit facilement'), 'verdict du nettoyant');
  ok(pv.includes('disclaimerBox()'), 'avertissement sur Mon nettoyant');
  const prod = rd('js/product.js') + pv;
  ok(!/pH\s*(≈|=|de|est de)?\s*\d/i.test(prod), 'aucun pH exact inventé pour Atoderm');
  ok(prod.includes('Prix indicatif'), 'prix indiqué comme indicatif');
  ok(!/<a [^>]*href="https?:/.test(pv), 'aucun lien d’achat dans Mon nettoyant');
  ok(!/Pascal|Coulombe/i.test(rd('js/product.js') + rd('js/natural.js') + app + html + data), 'aucun prénom ni détail personnel dans l’appli');
}

// v1.1.0 : recette lait d’avoine
{
  const oat = JSON.stringify(OAT).toLowerCase();
  for (const w of ['flocons d’avoine nature', 'finement moulue', 'eau tiède ou froide', 'miel', 'passoire', 'filtre', 'tes doigts', 'coton', '5 à 10 minutes', 'tamponne', 'petite quantité fraîche', 'allergique à l’avoine', 'avant-bras', 'arrête'])
    ok(oat.includes(w.toLowerCase()), 'recette avoine : contenu manquant : ' + w);
  ok(OAT.steps.length >= 5 && OAT.steps.filter((s) => s.timer).length === 1, 'recette avoine : étapes et minuteur');
  for (const b of [...OAT.before, ...OAT.steps]) for (const id of b.src || []) ok(ids.has(id), 'source recette inconnue ' + id);
  ok(app.includes('oatCard()') && app.includes("view = 'oat'"), 'recette avoine accessible depuis Au naturel');
}


// v1.2.0
{
  const nat = rd('js/natural.js');
  ok(JSON.stringify(NATURAL).includes('2 cuillères à soupe d’avoine colloïdale') && !/mélange une cuillère d’avoine/.test(JSON.stringify(NATURAL)), 'avoine : même quantité (2 cuillères à soupe) que la recette');
  ok(JSON.stringify(OAT.ingredients).includes('2 cuillères à soupe de flocons'), 'recette : 2 cuillères à soupe');
  const css = rd('css/style.css');
  ok(/\.hero-art \{[^}]*min\(208px/.test(css) && !css.includes('.hero-art { display: none; }'), 'accueil : illustration agrandie et visible');
  ok(app.includes('streakCardHtml()') && app.includes('flowerSvg(') && app.includes('ce n’est pas grave'), 'série : fleur et message sans reproche');
  ok(app.includes("view = 'journal'") && app.includes("view = 'label'") && app.includes("view = 'reminder'"), 'routes journal, étiquette, rappel');
  ok(app.includes('Ce qui semble aider'), 'journal : formulation « semble »');
  ok(app.includes('journal-de-peau.json') && app.includes('j-erase-yes'), 'journal : export et effacement');
  ok(app.includes('Outil d’information') && app.includes('Essayer avec un exemple'), 'étiquette : outil d’information et exemple');
  ok(app.includes('pas de serveur de notifications') && app.includes('rappel-routine-du-soir.ics') && app.includes('mets une alarme'), 'rappel : limites dites et solutions de rechange');
  ok(app.includes('showNotification'), 'rappel : notification via le service worker');
  ok(app.includes('stopVoice()'), 'voix : arrêt au changement de vue');
  const man = JSON.parse(rd('audio/manifest.json'));
  ok(Array.isArray(man.clips), 'manifeste audio');
  const script = rd('audio/SCRIPT-voix.md');
  const files = [...script.matchAll(/\x60((?:recette|guide|routine-matin|routine-soir)-\d\d)\.mp3\x60/g)].map((m) => m[1]);
  ok(files.length === 18 && new Set(files).size === 18, 'script voix : 18 clips (' + files.length + ')');
  ok(!new RegExp('cam' + 'ille', 'i').test(script), 'script voix sans prénom');
  ok(JSON.stringify(man.clips) === JSON.stringify(files.map((f) => f + '.mp3')) && man.clips.every((f) => fs.existsSync(path.join(root, 'audio', f)) && fs.statSync(path.join(root, 'audio', f)).size > 1000), 'manifeste audio : les 18 clips du script existent');
  for (const r of LABEL_RULES) for (const id of r.src) ok(ids.has(id), 'source étiquette inconnue ' + id);
  const ex = analyzeLabel(INCI.map((g) => g.inci).join(', '));
  const hit = (name) => ex.find((x) => x.raw === name)?.hits.map((h) => h.id) || [];
  ok(hit('Fragrance (Parfum)').includes('parfum'), 'exemple Atoderm : parfum signalé');
  ok(hit('Sodium Laureth Sulfate').includes('sles'), 'exemple Atoderm : SLES signalé');
  ok(hit('Glycerin').includes('glycerin'), 'exemple Atoderm : glycérine appréciée');
  ok(hit('Citric Acid').length === 0, 'exemple Atoderm : acide citrique non signalé comme exfoliant');
  const t1 = analyzeLabel('Aqua, Alcohol Denat., Sodium Lauryl Sulfate, Limonene, Linalool, Lavandula Angustifolia Oil, Glycolic Acid, Menthol, Ceramide NP, Panthenol, Sodium Hyaluronate');
  const idsOf = (i) => t1[i].hits.map((h) => h.id + ':' + h.kind).join(',');
  ok(idsOf(1) === 'alcool:attention', 'alcool dénaturé en tête : à surveiller (' + idsOf(1) + ')');
  ok(idsOf(2) === 'sls:attention' && idsOf(3) === 'allergene:attention' && idsOf(4) === 'allergene:attention', 'SLS, limonène, linalol');
  ok(idsOf(5) === 'he:attention' && idsOf(6) === 'acide:attention' && idsOf(7) === 'menthol:attention', 'huile essentielle, acide glycolique, menthol');
  ok(idsOf(8) === 'ceramide:bon' && idsOf(9) === 'panthenol:bon' && idsOf(10) === 'ha:bon', 'céramides, panthénol, hyaluronate');
  const late = analyzeLabel('Aqua, Glycerin, Cetearyl Alcohol, Niacinamide, Panthenol, Parfum, Alcohol Denat.');
  ok(late[6].hits[0]?.kind === 'modere', 'alcool dénaturé en fin de liste : à regarder');
  ok(parseInci('Ingrédients : Aqua; Glycerin\nParfum.').length === 3, 'découpe de la liste');
  ok(rd('sw.js').includes("const CACHE = 'peau-ph-ado-' + VERSION;"), 'cache 1.2.1');
}


// corrections du rapport QA de la 1.1.0
{
  const { OAT_AMOUNT } = await import('../js/oat.js');
  const natTxt = JSON.stringify(NATURAL);
  const recipe = OAT.ingredients[0];
  const m2 = natTxt.match(/mélange (.+?) d’avoine colloïdale/);
  const m1 = recipe.match(/^(.+?) de flocons/);
  ok(OAT_AMOUNT === '2 cuillères à soupe' && m1 && m2 && m1[1] === OAT_AMOUNT && m2[1] === OAT_AMOUNT, 'avoine : quantité commune à la recette et à la routine naturelle');

  const extra = 'et après le sport ou si tu as beaucoup transpiré';
  const freq = SECTIONS.flatMap((s) => s.blocks).find((b) => b.h === 'À quelle fréquence ?');
  ok(freq && freq.text.includes('Maximum 2 fois par jour') && freq.text.includes(extra) && freq.src.includes('aad-wash'), 'fréquence : lavage après le sport ou la transpiration, source AAD');
  const fq = QUIZ.find((q) => /se laver le visage, au maximum/.test(q.q));
  ok(fq && fq.why.includes(extra) && fq.src.includes('aad-wash'), 'quiz : lavage après le sport ou la transpiration, source AAD');

  const sun = SOURCES.find((s) => s.id === 'aad-sun');
  ok(sun && sun.url === 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen' && !rd('js/data.js').includes('sunscreen-faqs'), 'source soleil : adresse AAD stable');
  ok(rd('README.md').includes('| 7 | ' + sun.title + ' |'), 'source soleil : titre identique dans le README');

  const png = fs.readFileSync(path.join(root, 'og-card.png'));
  ok(png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, 'og-card : 1200×630');
  const pixels = execFileSync('python3', ['-c', "from PIL import Image; im=Image.open('og-card.png').convert('RGB'); cols={(224,103,95),(240,181,90),(140,194,122),(95,179,176),(109,111,184)}; pts=[(x,y) for y in range(440,630) for x in range(700,1200) if im.getpixel((x,y)) in cols]; print(min(p[0] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts))"], { cwd: root, encoding: 'utf8' }).trim().split(' ').map(Number);
  ok(pixels[0] >= 780 && pixels[1] <= 1120 && pixels[2] <= 570, 'og-card : pixels de la barre éloignés du bord droit (' + pixels.join(',') + ')');
  ok(app.includes('aria-label="Tableau comparatif des trois nettoyants"'), 'comparaison : noms de repères distincts');
}

// illustration et confidentialité
{
  const tracked = [];
  const walk = (d) => { for (const f of fs.readdirSync(path.join(root, d))) { if (['.git', 'node_modules', 'sources-notes'].includes(f)) continue; const rel = path.join(d, f); if (fs.statSync(path.join(root, rel)).isFile()) tracked.push(rel); else walk(rel); } };
  walk('');
  const leaks = tracked.filter((f) => /\.(js|mjs|html|md|json|svg|webmanifest|css|py)$/.test(f) && new RegExp('cam' + 'ille', 'i').test(fs.readFileSync(path.join(root, f), 'utf8')));
  ok(leaks.length === 0, 'aucun prénom du personnage dans le dépôt : ' + leaks.join(', '));
  ok(app.includes("avatarArt('good')") && app.includes('avatarArt(kind)'), 'même illustration sur accueil et labo');
}

// 5. service worker : précache = fichiers publiés
const sw = rd('sw.js');
const shell = [...sw.match(/const SHELL = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const skip = new Set(['sw.js', 'README.md', 'audio/SCRIPT-voix.md', '.git', 'fonts/OFL.txt', 'icons/maskable.svg', 'strings/en.json', '.gitignore']);
const files = [];
(function walk(d) { for (const f of fs.readdirSync(path.join(root, d))) { const rel = path.join(d, f); if (fs.statSync(path.join(root, rel)).isDirectory()) { if (!['tests', 'tools', 'sources-notes', 'node_modules', '.git'].includes(f)) walk(rel); } else if (!skip.has(rel)) files.push(rel); } })('');
const listed = new Set(shell.map((u) => (u === './' ? 'index.html' : u)));
for (const f of files) ok(listed.has(f), 'fichier absent du précache : ' + f);
for (const u of listed) ok(fs.existsSync(path.join(root, u)), 'précache vers un fichier absent : ' + u);

// 6. PWA, partage, confidentialité
const man = JSON.parse(rd('manifest.webmanifest'));
ok(man.display === 'standalone' && man.icons.some((i) => i.sizes === '192x192') && man.icons.some((i) => i.sizes === '512x512') && man.icons.some((i) => i.purpose === 'maskable'), 'manifeste complet');
for (const m of ['og:title', 'og:image', 'twitter:card" content="summary_large_image', 'og-card.png']) ok(html.includes(m), 'balise ' + m);
ok(/<html lang="fr">/.test(html), 'lang=fr');
ok(!/https?:\/\/(?!passcool17\.github\.io)/.test(html.replace(/<noscript>[\s\S]*?<\/noscript>/, '')), 'aucune ressource externe dans index.html');
ok(!/fetch\(|XMLHttpRequest|sendBeacon/.test(app), 'aucun envoi réseau dans app.js');
const ext = [...all.matchAll(/(?:src|href)="(https?:[^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith('https://passcool17.github.io/'));
ok(ext.length === 0, 'ressources externes : ' + ext.join(', '));

console.log(pass + ' réussis, ' + fail + ' échecs');
process.exit(fail ? 1 : 0);
