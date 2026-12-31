// Onglet « Au naturel » : soins simples avec ce qu’on trouve à la maison.
import { OAT_AMOUNT } from './oat.js';
const pm = (id) => 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=' + id + '&rettype=abstract&retmode=text';

export const NATURAL_SOURCES = [
  { id: 'oatmeal', title: 'Colloidal Oatmeal (Avena Sativa) Improves Skin Barrier Through Multi-Therapy Activity (Ilnytska et coll.)', org: 'Journal of Drugs in Dermatology', year: '2016', url: pm(27272074), note: 'Résumé PubMed (PMID 27272074)' },
  { id: 'fda-oat', title: '21 CFR 347.10 : Skin protectant active ingredients', org: 'Food and Drug Administration (États-Unis), eCFR', year: 's. d.', url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-D/part-347/subpart-B/section-347.10', note: '' },
  { id: 'honey', title: 'Honey in dermatology and skin care: a review (Burlando, Cornara)', org: 'Journal of Cosmetic Dermatology', year: '2013', url: pm(24305429), note: 'Résumé PubMed (PMID 24305429)' },
  { id: 'aloe', title: 'Aloe Vera: Usefulness and Safety', org: 'NCCIH, National Institutes of Health (États-Unis)', year: '2025', url: 'https://www.nccih.nih.gov/health/aloe-vera', note: '' },
  { id: 'chamomile', title: 'Chamomile: Usefulness and Safety', org: 'NCCIH, National Institutes of Health (États-Unis)', year: '2024', url: 'https://www.nccih.nih.gov/health/chamomile', note: '' },
  { id: 'aad-test', title: 'How to test skin care products', org: 'American Academy of Dermatology', year: '2021', url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products', note: '' },
  { id: 'aad-habits', title: '10 skin care habits that can worsen acne', org: 'American Academy of Dermatology', year: 's. d.', url: 'https://www.aad.org/public/diseases/acne/skin-care/habits-stop', note: '' },
  { id: 'aad-hair', title: 'Are your hair care products causing breakouts?', org: 'American Academy of Dermatology', year: 's. d.', url: 'https://www.aad.org/public/diseases/acne/causes/hair-products', note: '' },
  { id: 'aad-diet', title: 'Can the right diet get rid of acne?', org: 'American Academy of Dermatology', year: 's. d.', url: 'https://www.aad.org/public/diseases/acne/causes/diet', note: '' },
  { id: 'photo', title: 'Phytophotodermatitis', org: 'DermNet', year: '2023', url: 'https://dermnetnz.org/topics/phytophotodermatitis', note: '' },
  { id: 'bicarb', title: 'Sodium Bicarbonate (CID 516892)', org: 'PubChem, National Library of Medicine (États-Unis)', year: 's. d.', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/516892', note: '' },
  { id: 'acv', title: 'Chemical burn from topical apple cider vinegar (Bunick et coll.)', org: 'Journal of the American Academy of Dermatology', year: '2012', url: pm(22980269), note: 'Résumé PubMed (PMID 22980269)' },
  { id: 'acv2', title: 'Apple cider vinegar soaks [0.5%] as a treatment for atopic dermatitis do not improve skin barrier integrity (Luu et coll.)', org: 'Pediatric Dermatology', year: '2019', url: pm(31328306), note: 'Résumé PubMed (PMID 31328306)' },
  { id: 'teatree', title: 'Tea Tree Oil: Usefulness and Safety', org: 'NCCIH, National Institutes of Health (États-Unis)', year: '2025', url: 'https://www.nccih.nih.gov/health/tea-tree-oil', note: '' },
  { id: 'garlic', title: 'Garlic', org: 'DermNet', year: '2023', url: 'https://dermnetnz.org/topics/garlic', note: '' },
];
export const NATURAL = [
  {
    id: 'nat-routine', icon: 'sun', title: 'Ma routine naturelle', tint: 'mint',
    lead: 'Simple, douce, avec peu de choses.',
    blocks: [
      { h: 'Le matin : de l’eau tiède', type: 'p', text: 'Rince ton visage avec de l’eau tiède seulement. C’est souvent suffisant quand tu te réveilles.', src: ['aad-wash'] },
      { h: 'Le soir : choisis une seule méthode', type: 'list', items: [
        'Eau tiède seule : rince doucement ton visage.',
        '« Lait d’avoine » : mélange ' + OAT_AMOUNT + ' d’avoine colloïdale (ou de flocons d’avoine nature moulus très finement) avec de l’eau tiède pour faire une pâte souple. Pose-la sans frotter, puis rince.',
        'Miel brut, de temps en temps : étale une fine couche, laisse-la quelques minutes et rince à l’eau tiède. C’est un masque occasionnel, pas un traitement contre l’acné.',
      ], src: ['oatmeal', 'fda-oat', 'honey'] },
      { h: 'Sèche en tamponnant', type: 'p', text: 'Tamponne ton visage avec une serviette propre et douce. Ne frotte pas.', src: ['aad-wash'] },
      { h: 'Une hydratation légère', type: 'list', items: [
        'Un peu de gel d’aloès pur : le gel transparent de l’intérieur de la feuille, ou un gel 100 % aloès sans alcool ni parfum.',
        'Seulement si ta peau est sèche : quelques gouttes d’une huile végétale légère.',
      ], src: ['aloe'] },
      { h: 'Attention aux huiles', type: 'callout', text: 'Les huiles peuvent boucher les pores, surtout si ta peau est grasse. L’aloès peut aussi provoquer des démangeaisons ou une éruption chez certaines personnes : fais d’abord un petit test.', src: ['aad-habits', 'aad-hair', 'aloe'] },
      { h: 'Le soleil, sans produit', type: 'list', items: [
        'Cherche l’ombre.',
        'Porte un chapeau ou une casquette.',
        'Évite le soleil direct entre 11 h et 15 h, quand c’est possible.',
      ], src: ['aad-sun', 'hc-sun'] },
      { h: 'Si tu restes longtemps dehors', type: 'p', text: 'Pour une longue exposition au soleil, la crème solaire minérale reste la meilleure protection à appliquer sur la peau découverte.', src: ['aad-sun', 'hc-sun'] },
    ],
  },
  {
    id: 'nat-rougeurs', icon: 'droplets', title: 'Calmer les rougeurs', tint: 'sky',
    lead: 'De la fraîcheur et des gestes doux.',
    blocks: [
      { h: 'Une compresse fraîche', type: 'p', text: 'Trempe un linge propre dans de l’eau fraîche, essore-le et pose-le quelques minutes sur la zone rouge, sans frotter.', src: ['aad-test'] },
      { h: 'Thé vert ou camomille', type: 'p', text: 'Prépare du thé vert ou de la camomille, laisse-le refroidir complètement, puis imbibe un linge propre et pose-le sur ta peau.' },
      { h: 'Allergie à la camomille', type: 'callout', text: 'Si tu es allergique à l’herbe à poux, aux chrysanthèmes, aux soucis ou aux marguerites, évite la camomille : elle peut provoquer une allergie. Garde ces compresses loin des yeux.', src: ['chamomile'] },
      { h: 'L’avoine', type: 'p', text: 'Prends un bain tiède avec de l’avoine colloïdale, ou pose la pâte d’avoine en masque sur ton visage, puis rince. L’avoine colloïdale est reconnue comme protecteur de la peau.', src: ['oatmeal', 'fda-oat'] },
      { h: 'Le concombre', type: 'p', text: 'Pose une rondelle de concombre bien lavé et frais sur ta joue pour une sensation de fraîcheur. C’est agréable, mais ça ne traite pas l’acné.' },
    ],
  },
  {
    id: 'nat-habitudes', icon: 'moon', title: 'Les bonnes habitudes', tint: 'sand',
    lead: 'De petits gestes chaque jour.',
    blocks: [
      { h: 'Prendre soin de toi', type: 'list', items: [
        'Dors assez : ton corps a besoin de repos.',
        'Bois de l’eau au cours de la journée.',
        'Quand tu es stressée, prends une pause et respire lentement : le stress peut aggraver l’acné.',
      ], src: ['cda'] },
      { h: 'Ce qui touche ton visage', type: 'list', items: [
        'Lave ta taie d’oreiller au moins une fois par semaine.',
        'Essuie régulièrement l’écran de ton téléphone et évite de le coller à ta joue.',
        'Attache tes cheveux pour qu’ils ne touchent pas ton visage.',
      ], src: ['cda', 'aad-hair', 'aad-acne'] },
      { h: 'Ne touche pas tes boutons', type: 'p', text: 'Laisse tes boutons tranquilles : les presser peut augmenter les rougeurs et laisser des marques.', src: ['aad-habits', 'cda'] },
      { h: 'Dans ton assiette', type: 'p', text: 'Mange varié, avec des fruits et des légumes. Les études sur l’alimentation et l’acné ne donnent pas toutes les mêmes résultats : certains aliments peuvent jouer un rôle, mais changer ce que tu manges ne fait pas disparaître l’acné à coup sûr.', src: ['aad-diet'] },
    ],
  },
  {
    id: 'nat-eviter', icon: 'alert', title: 'Naturel ne veut pas dire doux', tint: 'rose',
    lead: 'Certains aliments et produits de maison irritent la peau.',
    blocks: [
      { h: 'Regarde la place sur l’échelle du pH', type: 'p', text: 'Ta peau est légèrement acide (pH 4,5 à 5,5). Le citron est beaucoup trop acide (pH ≈ 2). Le bicarbonate est basique (pH ≈ 8,3). Les deux sont très loin de ta peau.', src: ['lambers', 'bicarb'] },
      { h: 'Les acides trop forts', type: 'avoid', items: [
        'Jus de citron (pH ≈ 2) : il irrite la peau et, avec le soleil, le jus d’agrumes peut causer des rougeurs et des cloques.',
        'Vinaigre de cidre non dilué : trop acide, il peut irriter et même brûler la peau.',
      ], src: ['photo', 'acv', 'acv2'] },
      { h: 'Le bicarbonate de soude', type: 'avoid', items: [
        'Bicarbonate de soude (pH ≈ 8,3) : il est basique, loin du pH de ta peau. Garde-le pour la cuisine.',
      ], src: ['bicarb', 'lambers'] },
      { h: 'Les autres choses à ne pas mettre sur ton visage', type: 'avoid', items: [
        'Le dentifrice sur les boutons : il est fait pour les dents et peut irriter la peau.',
        'Les huiles essentielles pures, comme l’huile d’arbre à thé (tea tree) non diluée : elles peuvent rendre la peau rouge ou l’irriter.',
        'Les gommages au sucre ou au sel : les grains frottent et irritent la peau.',
        'L’eau chaude et la vapeur trop chaude : elles peuvent irriter ta peau.',
        'La cannelle, l’ail et les masques épicés : ils peuvent brûler ou irriter la peau.',
      ], src: ['teatree', 'aad-habits', 'garlic'] },
      { h: 'Si quelque chose te brûle', type: 'p', text: 'Rince tout de suite à l’eau tiède et parles-en à un adulte.' },
    ],
  },
  {
    id: 'nat-test', icon: 'shield', title: 'Avant d’essayer quelque chose de nouveau', tint: 'peach',
    lead: 'Un petit test sur ton bras, toujours.',
    blocks: [
      { h: 'Le test des 24 à 48 heures', type: 'steps', items: [
        'Mets une petite quantité à l’intérieur de ton avant-bras. Si c’est un masque, retire-le de la même façon que sur ton visage.',
        'Surveille cet endroit pendant 24 à 48 heures.',
        'Essaie un seul ingrédient à la fois.',
        'Si c’est rouge, si ça démange ou si ça gonfle, rince et n’utilise pas cet ingrédient.',
      ], src: ['aad-test'] },
      { h: 'Une réaction peut arriver plus tard', type: 'p', text: 'Les dermatologues conseillent de répéter ce test pendant 7 à 10 jours avant d’utiliser un nouveau produit, car certaines réactions sont plus lentes.', src: ['aad-test'] },
      { h: 'Si tu as des allergies', type: 'callout', text: 'Si tu sais que tu es allergique à un aliment, comme le miel ou l’avoine, ne le mets pas sur ta peau non plus.' },
    ],
  },
];

export const SORT = [
  { id: 'eau', name: 'Eau tiède', icon: 'droplet', tint: 'sky', ph: 'pH ≈ 7', good: true, why: 'L’eau tiède est la façon la plus simple de rincer ton visage. Elle ne doit jamais être chaude.', src: ['aad-wash'] },
  { id: 'citron', name: 'Jus de citron', icon: 'sun', tint: 'sand', ph: 'pH ≈ 2', good: false, why: 'Beaucoup trop acide pour ta peau (pH 4,5 à 5,5). Le citron irrite la peau. Au soleil, les jus d’agrumes peuvent aussi causer des cloques.', src: ['photo', 'lambers'] },
  { id: 'avoine', name: 'Pâte d’avoine', icon: 'leaf', tint: 'mint', good: true, why: 'L’avoine colloïdale aide à protéger la barrière de la peau. Pose-la sans frotter, après un petit test sur ton bras.', src: ['oatmeal'] },
  { id: 'bicarbonate', name: 'Bicarbonate de soude', icon: 'flask', tint: 'lilac', ph: 'pH ≈ 8,3', good: false, why: 'Le bicarbonate est basique, alors que ta peau est légèrement acide (pH 4,5 à 5,5).', src: ['bicarb', 'lambers'] },
  { id: 'aloe', name: 'Gel d’aloès pur', icon: 'leaf', tint: 'mint', good: true, why: 'Le gel d’aloès pur est généralement bien toléré. Teste-le quand même sur ton bras : il peut irriter certaines personnes.', src: ['aloe'] },
  { id: 'vinaigre', name: 'Vinaigre de cidre pur', icon: 'droplets', tint: 'sand', ph: 'Très acide', good: false, why: 'Non dilué, le vinaigre de cidre est trop acide pour le visage et peut brûler la peau.', src: ['acv'] },
  { id: 'miel', name: 'Miel brut, de temps en temps', icon: 'sparkles', tint: 'sand', good: true, why: 'Le miel est utilisé dans les soins pour adoucir la peau. En masque occasionnel, rince-le bien. À éviter si tu y es allergique.', src: ['honey'] },
  { id: 'dentifrice', name: 'Dentifrice sur un bouton', icon: 'x', tint: 'rose', good: false, why: 'Le dentifrice est fait pour les dents, pas pour la peau. Il peut irriter ton visage.' },
  { id: 'gommade', name: 'Gommage au sucre ou au sel', icon: 'layers', tint: 'peach', good: false, why: 'Naturel ou non, un gommage frotte la peau. Frotter peut l’irriter et aggraver l’acné.', src: ['aad-habits'] },
  { id: 'teatree', name: 'Huile d’arbre à thé pure', icon: 'droplet', tint: 'rose', good: false, why: 'Même si elle vient d’une plante, une huile essentielle est très concentrée. L’huile d’arbre à thé peut causer des rougeurs et des irritations.', src: ['teatree'] },
  { id: 'compresse', name: 'Compresse d’eau fraîche', icon: 'towel', tint: 'sky', good: true, why: 'Un linge propre et de l’eau fraîche apportent un peu de confort à une peau irritée.', src: ['aad-test'] },
  { id: 'ail', name: 'Masque à l’ail ou à la cannelle', icon: 'flame', tint: 'peach', good: false, why: 'L’ail cru peut brûler la peau, et la cannelle peut l’irriter. Ces aliments restent dans l’assiette.', src: ['garlic'] },
];

export const NATURAL_ROUTINE = [
  { id: 'n-morning', label: 'Matin : eau tiède', hint: 'Puis tamponne avec une serviette propre' },
  { id: 'n-sun', label: 'Me protéger du soleil', hint: 'Ombre, chapeau ou casquette' },
  { id: 'n-habit', label: 'Un petit geste pour ma peau', hint: 'Boire de l’eau, attacher mes cheveux, essuyer mon téléphone…' },
  { id: 'n-evening', label: 'Soir : nettoyage doux', hint: 'Eau tiède ou pâte d’avoine' },
  { id: 'n-moist', label: 'Hydrater légèrement', hint: 'Seulement si ma peau en a besoin' },
];

export const NATURAL_QUIZ = [
  { q: 'Le jus de citron est naturel. Peut-on en mettre sur le visage ?', a: ['Oui, tout ce qui est naturel est doux', 'Non, il est beaucoup trop acide et peut irriter', 'Oui, mais seulement au soleil'], c: 1, why: 'Le citron a un pH d’environ 2, bien plus acide que la peau. Au soleil, les jus d’agrumes peuvent aussi causer des brûlures.', src: ['photo'] },
  { q: 'Avant d’essayer un nouvel ingrédient sur ton visage, que fais-tu ?', a: ['J’en mets partout tout de suite', 'Je mélange plusieurs ingrédients', 'Je fais un test à l’intérieur de mon avant-bras'], c: 2, why: 'Teste un seul ingrédient à la fois à l’intérieur de ton avant-bras et arrête si ta peau devient rouge ou démange.', src: ['aad-test'] },
  { q: 'Ta peau est grasse. Faut-il mettre de l’huile végétale sur ton visage ?', a: ['Non, les huiles peuvent boucher les pores', 'Oui, une couche épaisse chaque soir', 'Oui, à la place de l’eau'], c: 0, why: 'Les huiles peuvent boucher les pores. Garde-les pour une peau sèche, en petite quantité.', src: ['aad-habits'] },
];
