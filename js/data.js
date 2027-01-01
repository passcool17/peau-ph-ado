// Contenu de l'appli. Les textes visibles sont ici (français).
import { NATURAL_SOURCES, NATURAL_QUIZ } from './natural.js';
import { PRODUCT_SOURCES, PRODUCT_QUIZ } from './product.js';
export { OAT } from './oat.js';
export { INCI, COMPARE, COMPARE_PRODUCTS, DECISION_Q, PRODUCT_BLOCKS } from './product.js';
export { NATURAL, SORT, NATURAL_ROUTINE } from './natural.js';
import { OAT_SOURCE } from './oat.js';
import { LABEL_SOURCES } from './label.js';
export const VERSION = '1.2.2';

export const SOURCES = [
  { id: 'lambers', title: 'Natural skin surface pH is on average below 5, which is beneficial for its resident flora (Lambers et coll.)', org: 'International Journal of Cosmetic Science', year: '2006', url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=18489300&rettype=abstract&retmode=text', note: 'Résumé PubMed (PMID 18489300)' },
  { id: 'syndets', title: 'Skin Cleansing without or with Compromise: Soaps and Syndets (Mijaljica, Spada, Harrison)', org: 'Molecules (MDPI)', year: '2022', url: 'https://www.mdpi.com/1420-3049/27/6/2010', note: '' },
  { id: 'aad-wash', title: 'Face washing 101', org: 'American Academy of Dermatology', year: 's. d.', url: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101', note: '' },
  { id: 'aad-acne', title: 'Acne: Tips for managing', org: 'American Academy of Dermatology', year: 's. d.', url: 'https://www.aad.org/public/diseases/acne/skin-care/tips', note: '' },
  { id: 'aad-moist', title: 'Moisturizer: Why you may need it if you have acne', org: 'American Academy of Dermatology', year: 's. d.', url: 'https://www.aad.org/public/diseases/acne/skin-care/moisturizer', note: '' },
  { id: 'aad-pick', title: 'How to pick the right moisturizer for your skin', org: 'American Academy of Dermatology', year: 's. d.', url: 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/pick-moisturizer', note: '' },
  { id: 'aad-sun', title: 'Shade, clothing, and sunscreen', org: 'American Academy of Dermatology', year: 's. d.', url: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen', note: '' },
  { id: 'cda', title: 'Acne', org: 'Association canadienne de dermatologie', year: '2026', url: 'https://dermatology.ca/public-patients/diseases-conditions/skin-conditions/acne/', note: '' },
  { id: 'cda-fr', title: 'Acné : fiche d’information pour les patients (PDF)', org: 'Association canadienne de dermatologie', year: '2026', url: 'https://dermatology.ca/wp-content/uploads/2026/04/Acne-FR-CDA-Patient-Materials.pdf', note: '' },
  { id: 'di-mythes', title: 'Mythes et acné : conseils pour les patients', org: 'Dermato-INFO, Société française de dermatologie', year: '2024', url: 'https://dermato-info.fr/actualites/mythes-et-acne-conseils-pour-les-patients', note: '' },
  { id: 'di-acne', title: 'Tout savoir sur l’acné', org: 'Dermato-INFO, Société française de dermatologie', year: 's. d.', url: 'https://dermato-info.fr/tout-savoir-sur-lacne', note: '' },
  { id: 'hc-sun', title: 'Sunscreens (Les écrans solaires)', org: 'Santé Canada', year: '2026', url: 'https://www.canada.ca/en/health-canada/services/sun-safety/sunscreens.html', note: '' },
];

SOURCES.push(...NATURAL_SOURCES, ...PRODUCT_SOURCES, ...[OAT_SOURCE], ...LABEL_SOURCES);

// Sections « Apprendre ». Chaque bloc : type p (paragraphe), list, avoid, steps, callout.
export const SECTIONS = [
  {
    id: 'ph', icon: 'droplet', title: 'Le pH de la peau', tint: 'mint',
    lead: 'Ta peau porte un bouclier invisible, légèrement acide.',
    blocks: [
      { h: 'Un bouclier acide', type: 'p', text: 'La peau saine a un pH acide, généralement entre 4,5 et 5,5. On l’appelle le manteau acide, ou film hydrolipidique.', src: ['lambers'] },
      { h: 'À quoi il sert', type: 'list', items: ['Il protège contre les bactéries.', 'Il maintient la barrière cutanée.', 'Il limite les irritations.'], src: ['lambers'] },
      { h: 'Le problème des savons classiques', type: 'p', text: 'Les savons classiques (pH 9-10) perturbent cet équilibre, assèchent et irritent, ce qui favorise les rougeurs.', src: ['syndets'] },
      { h: 'À 13 ans', type: 'callout', text: 'À 13 ans, c’est la puberté : la peau produit plus de sébum, et elle devient plus sensible et plus réactive.', src: ['cda'] },
    ],
    words: ['ph', 'manteau', 'barriere', 'sebum'],
  },
  {
    id: 'nettoyage', icon: 'wash', title: 'Nettoyage du visage', tint: 'sky',
    lead: 'Doux, tiède, rapide. Rien de plus.',
    blocks: [
      { h: 'Les bons gestes', type: 'steps', items: [
        'Utilise de l’eau tiède uniquement (jamais chaude).',
        'Choisis un nettoyant doux au pH physiologique (proche de 5-5,5), sans savon (syndet).',
        'Prends une petite quantité et masse doucement avec les doigts pendant 20 à 30 s.',
        'Rince, puis tamponne (ne frotte pas).',
      ], src: ['aad-wash', 'di-acne'] },
      { h: 'À quelle fréquence ?', type: 'p', text: 'Le soir, c’est essentiel. Le matin, c’est optionnel. Maximum 2 fois par jour en temps normal, et après le sport ou si tu as beaucoup transpiré.', src: ['di-mythes', 'cda', 'aad-wash'] },
      { h: 'Et les gels douche ?', type: 'p', text: 'Tous les gels douche ne se ressemblent pas. Certains gels sans savon, comme Bioderma Atoderm Gel douche, sont faits pour le visage et le corps. Si ta peau rougit facilement, regarde aussi s’ils contiennent du parfum.', src: ['bio-atoderm', 'fragrance'] },
      { h: 'À éviter', type: 'avoid', items: ['Les savons basiques', 'Les gommages agressifs', 'L’eau chaude', 'Les produits très parfumés ou avec de l’alcool en tête de liste', 'Le sur-nettoyage'], src: ['aad-acne', 'di-mythes'] },
    ],
    words: ['syndet', 'physiologique'],
    cta: { href: '#/guide', label: 'Suivre le guide pas à pas' },
  },
  {
    id: 'rougeurs', icon: 'shield', title: 'Prévention des rougeurs', tint: 'rose',
    lead: 'Quelques habitudes simples pour garder une peau calme.',
    blocks: [
      { h: 'Hydrater, même si ta peau est grasse', type: 'p', text: 'Hydrate même si ta peau est grasse : choisis un gel ou un fluide léger non comédogène.', src: ['aad-moist', 'di-mythes'] },
      { h: 'Des ingrédients apaisants', type: 'chips', items: ['niacinamide', 'ceramides', 'glycerine', 'hyaluronique', 'panthenol'], text: 'Ingrédients apaisants : niacinamide (2-5 %), céramides, glycérine, acide hyaluronique, panthénol. Touche un ingrédient pour voir ce qu’il fait.', src: ['aad-pick'] },
      { h: 'Le soleil', type: 'p', text: 'Mets une protection solaire chaque jour (minérale si ta peau est sensible).', src: ['aad-sun', 'hc-sun'] },
      { h: 'Les boutons', type: 'p', text: 'Ne touche pas et ne presse pas tes boutons.', src: ['aad-acne', 'di-acne'] },
      { h: 'Un produit à la fois', type: 'p', text: 'Introduis un produit à la fois.' },
      { h: 'Ta literie', type: 'p', text: 'Lave tes taies d’oreiller régulièrement.', src: ['cda'] },
    ],
    words: ['comedogene', 'niacinamide'],
  },
  {
    id: 'routine', icon: 'sun', title: 'Routine de base idéale à 13 ans', tint: 'sand',
    lead: 'Trois étapes, pas plus.',
    blocks: [
      { h: 'Les 3 étapes', type: 'steps', items: ['Nettoyant doux au pH physiologique', 'Crème ou gel hydratant léger', 'Crème solaire le matin'], src: ['di-mythes', 'aad-moist'] },
      { h: 'Des exemples de produits', type: 'products', text: 'Produits souvent bien tolérés au Québec et au Canada :', items: ['CeraVe', 'La Roche-Posay (Toleriane, Effaclar doux, Cicaplast)', 'Avène', 'Bioderma', 'Cetaphil'], after: 'Sur l’étiquette, cherche « pH physiologique », « sans savon », « peaux sensibles ».' },
    ],
    cta: { href: '#/routine', label: 'Ouvrir ma checklist' },
  },
];

export const WORDS = {
  ph: ['pH', 'Une échelle de 0 à 14 qui dit si quelque chose est acide (sous 7), neutre (7) ou basique (au-dessus de 7).'],
  manteau: ['Manteau acide', 'La fine couche légèrement acide à la surface de la peau, faite d’eau, de sébum et de sueur. On l’appelle aussi film hydrolipidique.'],
  barriere: ['Barrière cutanée', 'La couche externe de la peau, qui garde l’eau à l’intérieur et tient les irritants à l’extérieur.'],
  sebum: ['Sébum', 'La matière grasse fabriquée par la peau. À la puberté, la peau en produit plus.'],
  syndet: ['Syndet', 'Un nettoyant « sans savon », fabriqué avec des agents lavants de synthèse, souvent plus doux que le savon classique.'],
  physiologique: ['pH physiologique', 'Un pH proche de celui de la peau, autour de 5 à 5,5.'],
  comedogene: ['Non comédogène', 'Qui ne bouche pas les pores.'],
  niacinamide: ['Niacinamide', 'Une forme de vitamine B3 utilisée dans les soins apaisants.'],
};

export const INGREDIENTS = [
  { id: 'niacinamide', name: 'Niacinamide (2-5 %)', aka: 'vitamine B3', text: 'Un ingrédient apaisant. Dans les soins, on le trouve souvent entre 2 et 5 %.', icon: 'sparkles' },
  { id: 'ceramides', name: 'Céramides', aka: 'lipides de la peau', text: 'Des lipides qui aident à garder la barrière cutanée en bon état et à retenir l’eau.', icon: 'layers', src: ['aad-pick'] },
  { id: 'glycerine', name: 'Glycérine', aka: 'humectant', text: 'Un ingrédient hydratant qui aide la peau à garder son eau.', icon: 'droplet' },
  { id: 'hyaluronique', name: 'Acide hyaluronique', aka: 'hydratation', text: 'Un ingrédient connu pour ses qualités hydratantes.', icon: 'droplets', src: ['aad-pick'] },
  { id: 'panthenol', name: 'Panthénol', aka: 'provitamine B5', text: 'Un ingrédient apaisant, souvent présent dans les soins pour peaux sensibles.', icon: 'leaf' },
];

export const GUIDE = [
  { id: 'water', icon: 'thermometer', title: 'Mouille ton visage', text: 'Utilise de l’eau tiède uniquement, jamais chaude.' },
  { id: 'amount', icon: 'droplet', title: 'Prends une petite quantité', text: 'Un nettoyant doux au pH physiologique (proche de 5-5,5), sans savon. Une noisette suffit.' },
  { id: 'massage', icon: 'hand', title: 'Masse doucement', text: 'Avec les doigts, en petits cercles, pendant 20 à 30 secondes.', timer: true },
  { id: 'rinse', icon: 'wash', title: 'Rince', text: 'À l’eau tiède, jusqu’à ce qu’il ne reste plus de nettoyant.' },
  { id: 'dry', icon: 'towel', title: 'Tamponne', text: 'Avec une serviette douce, tamponne sans frotter.' },
  { id: 'moist', icon: 'sparkles', title: 'Hydrate', text: 'Applique ta crème ou ton gel hydratant léger. Le matin, ajoute la crème solaire.' },
];

export const ROUTINE = {
  matin: [
    { id: 'm-clean', label: 'Nettoyant doux au pH physiologique', hint: 'Optionnel le matin', optional: true },
    { id: 'm-moist', label: 'Crème ou gel hydratant léger' },
    { id: 'm-sun', label: 'Crème solaire' },
  ],
  soir: [
    { id: 's-clean', label: 'Nettoyant doux au pH physiologique', hint: 'Essentiel le soir' },
    { id: 's-moist', label: 'Crème ou gel hydratant léger' },
  ],
};

export const LAB = [
  { id: 'skin', name: 'Peau saine', ph: 5.0, range: '4,5-5,5', kind: 'good', text: 'La peau saine a un pH acide, généralement entre 4,5 et 5,5.' },
  { id: 'syndet', name: 'Nettoyant syndet', ph: 5.25, range: '≈ 5-5,5', kind: 'good', text: 'Doux, au pH physiologique (proche de 5-5,5), sans savon.' },
  { id: 'lemon', name: 'Jus de citron', ph: 2.0, range: '≈ 2', kind: 'bad', text: 'Le jus de citron (pH ≈ 2) est beaucoup trop acide pour le visage : il irrite et, avec le soleil, peut causer des rougeurs et des cloques.' },
  { id: 'water', name: 'Eau', ph: 7.0, range: '≈ 7', kind: 'mid', text: 'L’eau est neutre (pH ≈ 7). Pour le visage, choisis-la tiède, jamais chaude.' },
  { id: 'bicarb', name: 'Bicarbonate de soude', ph: 8.3, range: '≈ 8,3', kind: 'bad', text: 'Le bicarbonate de soude (pH ≈ 8,3) est basique, loin du pH légèrement acide de la peau. Ne l’utilise pas sur ton visage.' },
  { id: 'soap', name: 'Savon classique', ph: 9.5, range: '≈ 9-10', kind: 'bad', text: 'Les savons classiques (pH 9-10) perturbent l’équilibre, assèchent et irritent, ce qui favorise les rougeurs.' },
];

export const QUIZ = [
  { q: 'Quel est le pH habituel d’une peau saine ?', a: ['Entre 4,5 et 5,5', 'Autour de 7', 'Entre 9 et 10'], c: 0, why: 'La peau saine a un pH acide, généralement entre 4,5 et 5,5.', src: ['lambers'] },
  { q: 'Comment appelle-t-on la couche légèrement acide à la surface de la peau ?', a: ['Le manteau acide', 'Le derme profond', 'La couche solaire'], c: 0, why: 'On l’appelle le manteau acide, ou film hydrolipidique.' },
  { q: 'À quoi sert ce pH acide ?', a: ['À protéger contre les bactéries et à maintenir la barrière cutanée', 'À faire bronzer la peau', 'À faire pousser les cheveux'], c: 0, why: 'Ce pH protège contre les bactéries, maintient la barrière cutanée et limite les irritations.', src: ['lambers'] },
  { q: 'Quel est le pH des savons classiques ?', a: ['Entre 4 et 5', 'Autour de 7', 'Entre 9 et 10'], c: 2, why: 'Les savons classiques ont un pH de 9-10 : ils perturbent l’équilibre, assèchent et irritent.' },
  { q: 'Quelle eau choisir pour se laver le visage ?', a: ['De l’eau très chaude', 'De l’eau tiède', 'De l’eau glacée'], c: 1, why: 'Eau tiède uniquement, jamais chaude.', src: ['aad-wash'] },
  { q: 'Quel nettoyant choisir ?', a: ['Un savon basique', 'Un nettoyant doux sans savon, au pH proche de 5-5,5', 'Un gommage agressif'], c: 1, why: 'Un nettoyant doux au pH physiologique (proche de 5-5,5), sans savon (syndet).', src: ['di-mythes'] },
  { q: 'Après le rinçage, comment sécher ton visage ?', a: ['En frottant fort', 'En tamponnant', 'Avec un séchoir'], c: 1, why: 'Tamponne, ne frotte pas.', src: ['aad-wash'] },
  { q: 'En temps normal, combien de fois par jour se laver le visage, au maximum ?', a: ['1 fois', '2 fois', '5 fois'], c: 1, why: 'Le soir, c’est essentiel ; le matin, c’est optionnel. Maximum 2 fois par jour en temps normal, et après le sport ou si tu as beaucoup transpiré.', src: ['cda', 'aad-wash'] },
  { q: 'Ta peau est grasse. Faut-il quand même l’hydrater ?', a: ['Non, jamais', 'Oui, avec un gel ou un fluide léger non comédogène', 'Oui, avec une crème très grasse'], c: 1, why: 'Hydrate même si ta peau est grasse : un gel ou un fluide léger non comédogène.', src: ['aad-moist'] },
  { q: 'À quel moment de la routine met-on la crème solaire ?', a: ['Le matin', 'Le soir, avant de dormir', 'Seulement à la plage'], c: 0, why: 'La routine de base : nettoyant doux, hydratant léger, puis crème solaire le matin.' },
];

QUIZ.push(...NATURAL_QUIZ, ...PRODUCT_QUIZ);
