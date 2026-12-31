// Recette maison : lait ou pâte d’avoine pour le visage.
export const OAT_SOURCE = { id: 'oat-derm', title: 'Oatmeal', org: 'DermNet', year: '2023', url: 'https://dermnetnz.org/topics/oatmeal', note: '' };

export const OAT_AMOUNT = '2 cuillères à soupe';

export const OAT = {
  ingredients: [
    OAT_AMOUNT + ' de flocons d’avoine nature, sans sucre ni arôme, ou d’avoine finement moulue',
    'De l’eau tiède ou froide : environ 4 cuillères à soupe pour une pâte, ou un demi-verre pour un lait',
    'Facultatif : 1 petite cuillère de miel (pas de miel si tu y es allergique)',
  ],
  equipment: [
    '2 bols propres et une cuillère',
    'Une passoire fine ou un linge propre',
    'Du coton, si tu préfères ne pas utiliser tes doigts',
    'Un mélangeur, seulement si tu veux réduire l’avoine en poudre (demande l’aide d’un adulte)',
  ],
  before: [
    { h: 'Avant la première fois', type: 'callout', text: 'Ne fais pas cette recette si tu es allergique à l’avoine. Fais d’abord un test avec une toute petite quantité à l’intérieur de ton avant-bras, pendant 24 à 48 heures. Si tu ajoutes du miel, teste d’abord les ingrédients un par un.', src: ['oat-derm', 'aad-test'] },
  ],
  steps: [
    { title: 'Lave-toi les mains', text: 'Prépare des bols et des ustensiles propres.' },
    { title: 'Fais tremper ou mélange', text: 'Mets l’avoine et l’eau dans un bol. Laisse tremper environ 5 minutes en remuant, ou mélange au mélangeur. Ajoute un peu d’eau si le mélange est trop épais. Tu peux ajouter le miel maintenant.', src: ['oat-derm'] },
    { title: 'Filtre', text: 'Verse le mélange dans une passoire fine ou un linge propre au-dessus du deuxième bol. Garde le lait ou la partie lisse pour ne pas frotter ta peau avec de gros morceaux. Jette les restes solides à la poubelle plutôt que dans l’évier.' },
    { title: 'Applique en douceur', text: 'Avec les doigts propres ou un coton, dépose une fine couche sur ton visage, sans frotter. Évite le contour des yeux.' },
    { title: 'Laisse agir ou nettoie', text: 'Garde le masque 5 à 10 minutes, sans le laisser complètement sécher, ou passe directement au rinçage si tu l’utilises comme nettoyage. Si ta peau brûle, picote ou démange, rince tout de suite et arrête.', timer: true },
    { title: 'Rince', text: 'Rince bien ton visage à l’eau tiède, avec les doigts.', src: ['aad-wash'] },
    { title: 'Tamponne', text: 'Sèche ton visage en tamponnant avec une serviette propre et douce.', src: ['aad-wash', 'oat-derm'] },
  ],
  conservation: { h: 'Conservation', type: 'p', text: 'Fais-en une petite quantité fraîche chaque fois. Ne garde pas les restes : jette-les après utilisation.' },
};
