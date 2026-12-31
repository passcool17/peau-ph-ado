// Analyse d’un nettoyant : Bioderma Atoderm Gel douche.
export const PRODUCT_SOURCES = [
  { id: 'bio-atoderm', title: 'Atoderm Gel douche', org: 'Bioderma France', year: 's. d.', url: 'https://www.bioderma.fr/p/atoderm-gel-douche', note: 'Consulté en déc. 2026' },
  { id: 'randanne', title: 'Atoderm gel lavant douceur corps-visage-mains 200 ml', org: 'Pharmacie Randanne', year: '2026', url: 'https://www.pharmacie-randanne.com/produit/atoderm-gel-lavant-douceur-corps-visage-mains-200ml', note: '' },
  { id: 'loshen', title: 'Atoderm Gel douche | Bioderma', org: 'Loshen & Crem', year: 's. d.', url: 'https://www.loshen.ca/fr/products/bioderma-atoderm-shower-gel', note: 'Consulté en déc. 2026' },
  { id: 'irisfarma', title: 'Atoderm Gel douche 500 ml', org: 'IrisFarma', year: 's. d.', url: 'https://www.irisfarma.com/fr/hygiene/hygiene-corporelle/gel-pour-le-bain-et-la-douche/atoderm-gel-douche-500-ml-922321803.html', note: 'Consulté en déc. 2026' },
  { id: 'bio-sensibio', title: 'Sensibio Gel moussant', org: 'Bioderma Canada', year: 's. d.', url: 'https://www.bioderma.ca/tous-nos-produits/sensibio/gel-moussant', note: 'Consulté en déc. 2026' },
  { id: 'bs-sensibio', title: 'Bioderma : Sensibio Gel Moussant', org: 'BeautySense Canada', year: 's. d.', url: 'https://beautysense.ca/fr/bioderma-sensibio-gel-moussant.html', note: 'Consulté en déc. 2026' },
  { id: 'coutu', title: 'Sensibio Gel moussant', org: 'Jean Coutu', year: '2026', url: 'https://www.jeancoutu.com/magasiner/categories/beaute/soins-du-visage/demaquillant-et-nettoyant/nettoyant/sensibio-gel-moussant/p/3701129812037', note: 'Prix indicatif de déc. 2026' },
  { id: 'bs-sebium', title: 'Bioderma Sébium Gel moussant', org: 'BeautySense Canada', year: 's. d.', url: 'https://beautysense.ca/fr/bioderma-sebium-gel-moussant.html', note: 'Consulté en déc. 2026' },
  { id: 'cerave', title: 'Nettoyant hydratant', org: 'CeraVe Canada', year: 's. d.', url: 'https://www.cerave.ca/fr-ca/soins-de-la-peau/nettoyants/nettoyant-hydratant', note: 'Consulté en déc. 2026' },
  { id: 'fragrance', title: 'Fragrance allergy', org: 'DermNet', year: '2023', url: 'https://dermnetnz.org/topics/fragrance-allergy', note: '' },
  { id: 'sles', title: 'Profile of irritant patch testing with detergents: sodium lauryl sulfate, sodium laureth sulfate and alkyl polyglucoside (Löffler, Happle)', org: 'Contact Dermatitis', year: '2003', url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=12641575&rettype=abstract&retmode=text', note: 'Résumé PubMed (PMID 12641575)' },
];

const I = (inci, role, text, flag = 'ok', src = []) => ({ inci, role, text, flag, src });
export const INCI = [
  I('Aqua/Water/Eau', 'Base', 'L’eau est l’ingrédient principal du gel : elle dissout et mélange les autres ingrédients.'),
  I('Sodium Laureth Sulfate', 'Agent lavant principal', 'Abrégé SLES, ce sulfate enlève le gras et les saletés et fait mousser. Il irrite beaucoup moins que le SLS (laurylsulfate de sodium) et il est associé ici à trois autres agents lavants, mais il peut quand même dessécher un visage fragile.', 'attention', ['sles']),
  I('Coco-Betaine', 'Agent lavant doux', 'Un agent lavant de la famille des bétaïnes. Il aide à faire mousser et adoucit le nettoyage.'),
  I('Sodium Lauroyl Sarcosinate', 'Agent lavant doux', 'Un autre agent lavant, sans savon. Il aide à enlever le gras.'),
  I('Glycerin', 'Hydratant', 'La glycérine attire et retient l’eau. Elle aide à limiter les tiraillements après le lavage.', 'ok', ['randanne']),
  I('Methylpropanediol', 'Solvant et humectant', 'Il aide à dissoudre certains ingrédients et à garder un peu d’humidité.'),
  I('Sodium Chloride', 'Texture', 'C’est du sel. En petite quantité, il sert à épaissir le gel.'),
  I('Coco-Glucoside', 'Agent lavant doux', 'Un agent lavant fabriqué à partir de sucre et de gras de coco. Il est connu pour être doux.'),
  I('Glyceryl Oleate', 'Adoucissant', 'Un corps gras qui adoucit la peau et aide à éviter qu’elle tire après le lavage.'),
  I('Disodium EDTA', 'Stabilisant', 'Il capte des traces de minéraux pour que la formule reste stable.'),
  I('Citric Acid', 'Ajusteur de pH', 'Ici, l’acide citrique sert à ajuster le pH du gel. Il n’est pas utilisé comme acide exfoliant.'),
  I('Capryloyl Glycine', 'Purifiant', 'Un ingrédient dérivé d’un acide aminé et d’un acide gras, utilisé pour aider à garder la peau propre.'),
  I('Copper Sulfate', 'Assainissant', 'Le sulfate de cuivre est présent en petite quantité. Il aide à assainir la peau et donne au gel sa teinte bleutée.', 'ok'),
  I('Xylitylglucoside', 'Hydratant', 'Un dérivé de sucre. Selon Bioderma, il stimule la production d’acide hyaluronique pour hydrater la peau.', 'ok', ['bio-atoderm']),
  I('Anhydroxylitol', 'Hydratant', 'Un autre dérivé de sucre, associé au xylitylglucoside et au xylitol pour aider la peau à retenir l’eau.'),
  I('Xylitol', 'Hydratant', 'Un sucre-alcool qui aide à retenir l’eau à la surface de la peau.'),
  I('Niacinamide', 'Soin de la barrière', 'La vitamine B3 aide la barrière cutanée. Ici, elle est loin dans la liste et le gel est rincé : ne compte pas sur elle contre les rougeurs. Elle est plus utile dans une crème qu’on laisse sur la peau. Aucun pourcentage n’est indiqué.', 'ok', ['bio-atoderm']),
  I('Fructooligosaccharides', 'Sucres pour la peau', 'Des sucres utilisés dans les soins pour aider à prendre soin de l’équilibre de la peau.'),
  I('Mannitol', 'Humectant', 'Un sucre-alcool qui aide à retenir l’eau.'),
  I('Tocopherol', 'Antioxydant', 'Une forme de vitamine E. Elle protège les corps gras de la formule contre l’oxydation.'),
  I('Hydrogenated Palm Glycerides Citrate', 'Antioxydant', 'Un ingrédient gras qui aide à protéger la formule contre l’oxydation.'),
  I('Rhamnose', 'Soin de la peau', 'Un sucre utilisé dans les soins pour aider à protéger la peau.'),
  I('Fragrance (Parfum)', 'Odeur', 'C’est le principal défaut de ce gel pour une peau qui rougit. Il est en dernière position sur cette étiquette, mais plus haut sur une autre fiche du même produit. Il y en a peu et on le rince, mais le parfum est une cause fréquente d’irritation ou d’allergie.', 'attention', ['fragrance', 'loshen', 'randanne']),
];

export const PRICE = 'Prix indicatif : environ 23 $ pour 200 ml chez Jean Coutu (déc. 2026). Les prix peuvent changer.';

export const PRODUCT_BLOCKS = [
  { h: 'Ses points forts', type: 'list', items: [
    'Sans savon : il est formulé pour le visage et le corps.',
    'Sans alcool desséchant.',
    'Sans acide exfoliant : l’acide citrique sert seulement à ajuster le pH.',
    'La glycérine et l’oléate de glycéryle aident à limiter les tiraillements.',
    'Le sulfate de cuivre, en petite quantité, aide à assainir la peau et donne au gel sa teinte bleutée.',
  ], src: ['bio-atoderm', 'loshen', 'randanne'] },
  { h: 'Ses limites si ta peau rougit', type: 'avoid', items: [
    'Le parfum est son principal défaut. Il est dernier sur cette étiquette, mais plus haut sur une autre fiche du même produit. Il y en a peu et il est rincé, mais c’est une cause fréquente d’irritation ou d’allergie sur les peaux sensibles.',
    'Le SLES est l’agent lavant principal. Il est bien plus doux que le SLS et adouci par trois autres agents lavants, mais il peut dessécher un visage fragile.',
    'La niacinamide est loin dans la liste et elle est rincée : ne compte pas sur elle pour calmer les rougeurs. Elle sert davantage dans une crème non rincée. Aucun pourcentage n’est donné.',
    'Ce gel ne traite pas l’acné.',
  ], src: ['fragrance', 'sles', 'loshen', 'randanne'] },
  { h: 'Que faire ?', type: 'list', items: [
    'Si tu l’utilises déjà et que ta peau est confortable, tu peux le garder. Sur le visage, une fois par jour, le soir, suffit souvent, surtout en hiver. Le matin, l’eau tiède peut suffire.',
    'Bioderma indique une à deux utilisations par jour, matin ou soir, pour le corps et le visage.',
  ], src: ['bio-atoderm', 'randanne'] },
];

export const COMPARE_PRODUCTS = ['Atoderm Gel douche', 'Sensibio Gel moussant', 'CeraVe Nettoyant hydratant'];
export const COMPARE = [
  ['Visage ?', 'Oui, et le corps', 'Oui, même pour les ados', 'Oui'],
  ['Parfum', 'Oui', 'Sans parfum', 'Sans parfum'],
  ['Sulfate SLES', 'Oui', 'Non', 'Non'],
  ['Peau qui rougit', 'Pas le premier choix', 'Un bon choix', 'Doux, sans parfum'],
  ['Peau sèche', 'Normales à sèches', 'Non asséchant', 'Non moussant, 3 céramides'],
];
export const COMPARE_SRC = ['bio-atoderm', 'loshen', 'bio-sensibio', 'bs-sensibio', 'cerave'];

export const DECISION_Q = [
  { id: 'comfort', q: 'Ta peau est-elle confortable après le lavage ?', yes: 'Oui, confortable', no: 'Non, pas vraiment' },
  { id: 'irrit', q: 'As-tu des rougeurs, des picotements ou des tiraillements après le lavage ?', yes: 'Oui', no: 'Non' },
  { id: 'dry', q: 'Ta peau est-elle sèche ?', yes: 'Oui', no: 'Non' },
  { id: 'acne', q: 'As-tu de vrais boutons d’acné ?', yes: 'Oui', no: 'Non' },
];

export const PRODUCT_QUIZ = [
  { q: 'Que penser de Bioderma Atoderm Gel douche pour un visage qui rougit facilement ?', a: ['C’est un bon nettoyant, mais pas le meilleur choix pour ce visage', 'C’est le meilleur nettoyant contre les rougeurs', 'C’est un savon classique à jeter'], c: 0, why: 'C’est un gel sans savon pour le visage et le corps, mais il contient du parfum et du SLES.', src: ['bio-atoderm', 'fragrance'] },
  { q: 'Quel rôle joue l’acide citrique dans Atoderm Gel douche ?', a: ['Il exfolie le visage', 'Il ajuste le pH', 'Il donne l’odeur'], c: 1, why: 'Dans ce gel, l’acide citrique sert à ajuster le pH, pas à exfolier.' },
  { q: 'Ton visage pique ou tiraille après Atoderm Gel douche. Quel nettoyant essayer ?', a: ['Bioderma Sébium Gel moussant', 'Un savon classique', 'Bioderma Sensibio Gel moussant'], c: 2, why: 'Sensibio Gel moussant est fait pour le visage, sans parfum et sans sulfate, et convient aux ados.', src: ['bio-sensibio'] },
  { q: 'La niacinamide d’Atoderm Gel douche calme-t-elle les rougeurs ?', a: ['Oui, c’est l’ingrédient principal', 'Ne compte pas trop dessus : il y en a peu et le gel est rincé', 'Oui, elle remplace une crème'], c: 1, why: 'La niacinamide est loin dans la liste et elle est rincée. Elle est plus utile dans une crème laissée sur la peau.', src: ['loshen'] },
];
