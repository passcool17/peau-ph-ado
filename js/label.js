// Vérificateur d’étiquette : repères d’information sur une liste d’ingrédients (INCI).
// Outil d’information seulement, aucun avis médical.
export const LABEL_SOURCES = [
  { id: 'fda-label', title: 'Cosmetics Labeling Guide', org: 'Food and Drug Administration (États-Unis)', year: 's. d.', url: 'https://www.fda.gov/cosmetics/cosmetics-labeling-regulations/cosmetics-labeling-guide', note: 'Ordre des ingrédients, ingrédients à 1 % ou moins' },
  { id: 'fda-allergens', title: 'Allergens in Cosmetics', org: 'Food and Drug Administration (États-Unis)', year: 's. d.', url: 'https://www.fda.gov/cosmetics/cosmetic-ingredients/allergens-cosmetics', note: 'Liste des allergènes de parfum, dont limonène, linalol, citronellol, géraniol, menthol et camphre' },
  { id: 'fda-frag', title: 'Fragrances in Cosmetics', org: 'Food and Drug Administration (États-Unis)', year: 's. d.', url: 'https://www.fda.gov/cosmetics/cosmetic-ingredients/fragrances-cosmetics', note: '' },
  { id: 'fda-aha', title: 'Alpha Hydroxy Acids', org: 'Food and Drug Administration (États-Unis)', year: 's. d.', url: 'https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids', note: '' },
  { id: 'dn-salicylic', title: 'Salicylic acid', org: 'DermNet', year: 's. d.', url: 'https://dermnetnz.org/topics/salicylic-acid', note: '' },
  { id: 'dn-dry', title: 'Dry skin', org: 'DermNet', year: 's. d.', url: 'https://dermnetnz.org/topics/dry-skin', note: '' },
];

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// kind : 'attention' (à surveiller), 'modere' (selon la place et ta peau), 'bon' (souvent apprécié).
export const LABEL_RULES = [
  { id: 'parfum', kind: 'attention', name: 'Parfum', test: (n) => /(^| )(parfum|fragrance|aroma|perfume)( |$)/.test(n) && !/fragrance free|sans parfum/.test(n),
    why: 'Le parfum est une cause fréquente d’irritation ou d’allergie, surtout sur une peau sensible.', src: ['fragrance', 'fda-frag', 'aad-pick'] },
  { id: 'allergene', kind: 'attention', name: 'Allergène de parfum', test: (n) => /(^| )(limonene|linalool|citronellol|geraniol|citral|eugenol|coumarin|farnesol|isoeugenol|cinnamal|benzyl salicylate|hexyl cinnamal|benzyl benzoate)( |$)/.test(n),
    why: 'Ce composant de parfum fait partie des allergènes de parfum connus. Il peut être listé même quand « Parfum » n’apparaît pas.', src: ['fda-allergens', 'fragrance'] },
  { id: 'alcool', kind: 'attention', name: 'Alcool dénaturé', test: (n) => /(^| )(alcohol denat|denatured alcohol|sd alcohol|alcool denat)/.test(n),
    why: 'L’alcool peut dessécher la peau. S’il est parmi les premiers ingrédients, il y en a plus que s’il est à la fin.', src: ['aad-pick', 'dn-dry'] },
  { id: 'sls', kind: 'attention', name: 'Sulfate fort (SLS)', test: (n) => /sodium lauryl sulfate|sodium lauryl sulphate|(^| )sls( |$)/.test(n),
    why: 'Le laurylsulfate de sodium (SLS) est un agent lavant fort qui peut irriter ou dessécher une peau fragile.', src: ['sles'] },
  { id: 'sles', kind: 'modere', name: 'Sulfate plus doux (SLES)', test: (n) => /sodium laureth sulfate|sodium laureth sulphate|(^| )sles( |$)/.test(n),
    why: 'Le laureth sulfate de sodium (SLES) irrite beaucoup moins que le SLS, mais il peut quand même dessécher un visage fragile.', src: ['sles'] },
  { id: 'he', kind: 'attention', name: 'Huile essentielle', test: (n) => /essential oil|huile essentielle|(lavandula|melaleuca|mentha piperita|citrus [a-z]+( [a-z]+)? peel|citrus limon|citrus aurantium|eucalyptus [a-z]+|rosmarinus|pelargonium|cananga|citrus reticulata|citrus paradisi|citrus bergamia|pogostemon|salvia sclarea|juniperus)[a-z ]* oil/.test(n),
    why: 'Les huiles essentielles sont très concentrées et peuvent rendre la peau rouge ou l’irriter.', src: ['teatree', 'fda-allergens'] },
  { id: 'acide', kind: 'attention', name: 'Acide exfoliant', test: (n) => /glycolic acid|lactic acid|salicylic acid|mandelic acid|citric acid.*aha/.test(n) && !/^citric acid$/.test(n),
    why: 'Les acides exfoliants (AHA, BHA) font peler la surface de la peau. Ils peuvent irriter, et les AHA peuvent rendre la peau plus sensible au soleil. À 13 ans, pas besoin d’en mettre chaque jour : demandes-en à un adulte ou à un pharmacien.', src: ['fda-aha', 'dn-salicylic', 'aad-pick'] },
  { id: 'menthol', kind: 'attention', name: 'Menthol ou camphre', test: (n) => /(^| )(menthol|camphor|mentha arvensis)/.test(n),
    why: 'Le menthol et le camphre donnent une sensation de frais, mais ils font partie des allergènes de parfum et peuvent picoter une peau sensible.', src: ['fda-allergens'] },
  { id: 'glycerin', kind: 'bon', name: 'Glycérine', test: (n) => /(^| )(glycerin|glycerol|glycerine)( |$)/.test(n),
    why: 'La glycérine aide la peau à garder son eau.', src: [] },
  { id: 'ceramide', kind: 'bon', name: 'Céramides', test: (n) => /ceramide/.test(n),
    why: 'Les céramides sont des lipides qui aident la barrière de la peau.', src: ['aad-pick'] },
  { id: 'niacinamide', kind: 'bon', name: 'Niacinamide', test: (n) => /niacinamide/.test(n),
    why: 'La niacinamide (vitamine B3) aide la barrière de la peau. Dans un produit rincé, elle agit peu.', src: [] },
  { id: 'panthenol', kind: 'bon', name: 'Panthénol', test: (n) => /panthenol/.test(n),
    why: 'Le panthénol (provitamine B5) est souvent utilisé dans les soins pour peaux sensibles.', src: [] },
  { id: 'ha', kind: 'bon', name: 'Acide hyaluronique', test: (n) => /hyaluron/.test(n),
    why: 'L’acide hyaluronique est connu pour aider à hydrater la peau.', src: ['aad-pick'] },
  { id: 'douceur', kind: 'bon', name: 'Ingrédient doux', test: (n) => /allantoin|bisabolol|colloidal oatmeal|avena sativa/.test(n),
    why: 'L’allantoïne, le bisabolol et l’avoine colloïdale sont souvent utilisés pour adoucir la peau.', src: ['fda-oat'] },
];

// Découpe une liste INCI collée : virgules, points-virgules, puces ou retours à la ligne.
export function parseInci(text) {
  return String(text || '')
    .replace(/^\s*(ingredients?|ingrédients?)\s*:/i, '')
    .split(/[,;•\n\r]+|\s\.\s/)
    .map((s) => s.replace(/^\s*(\d+[.)]|[-*])\s*/, '').replace(/\.$/, '').trim())
    .filter((s) => s.length > 0 && s.length < 120)
    .slice(0, 120);
}

export function analyzeLabel(text) {
  const items = parseInci(text);
  return items.map((raw, i) => {
    const n = norm(raw);
    const hits = LABEL_RULES.filter((r) => r.test(n)).map((r) => {
      if (r.id !== 'alcool') return r;
      const high = i < 5;
      return { ...r, kind: high ? 'attention' : 'modere', why: r.why + (high ? ' Ici, il est en position ' + (i + 1) + ' : il y en a probablement pas mal.' : ' Ici, il est en position ' + (i + 1) + ', donc probablement en petite quantité.') };
    });
    return { raw, pos: i + 1, hits };
  });
}
