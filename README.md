# Ma peau et son pH

**Lien : https://passcool17.github.io/peau-ph-ado/**

Application web mobile (PWA) éducative en français, pour une fille de 13 ans : le pH de la peau, le nettoyage doux du visage et la prévention des rougeurs. Pensée pour le Samsung Galaxy S20 FE (412×915), installable, fonctionne hors ligne après la première visite. **Pas un avis médical** : l’avertissement est sur l’accueil, dans Apprendre et dans À propos.

## État

Version **1.0.0** (31 déc. 2026). HTML, CSS et JavaScript simples, sans étape de build, sans dépendance externe ni CDN. Aucun compte, aucun suivi, aucune requête vers un autre site (sauf si on touche un lien de la page Sources). Routine, série et scores restent dans le navigateur (`localStorage`, clé `peau.v1`).

## Fonctions

- **Accueil** : présentation, avertissement, routine du jour, record du quiz, accès aux activités.
- **Apprendre** : 4 sections dépliables (`<details>`) : Le pH de la peau · Nettoyage du visage · Prévention des rougeurs · Routine de base idéale à 13 ans (avec les exemples de produits : CeraVe, La Roche-Posay, Avène, Bioderma, Cetaphil, présentés comme exemples). Mots à connaître en feuille du bas. Chaque bloc renvoie à ses sources.
- **Ma routine** : checklist matin (nettoyant optionnel, hydratant léger, crème solaire) et soir (nettoyant, hydratant léger), gardée sur l’appareil, remise à zéro chaque jour, série de jours et 7 derniers jours. Le nettoyant du matin, optionnel, ne compte pas dans les 4 étapes.
- **Nettoyage pas à pas** : 6 étapes, avec un minuteur de massage (objectif 20 à 30 s) et une légère vibration.
- **Labo du pH** : échelle de 0 à 14 avec curseur ; on dépose peau saine (4,5-5,5), nettoyant syndet (≈ 5-5,5), eau (≈ 7) ou savon classique (≈ 9-10), et le visage illustré change (calme, à surveiller, rougeurs et barrière fragilisée).
- **Lire un ingrédient** : niacinamide (2-5 %), céramides, glycérine, acide hyaluronique, panthénol.
- **Quiz** : 10 questions, explication après chaque réponse, record gardé.
- **Sources** : tableau des sources (titre, organisme, année, lien) et pages qui les utilisent.
- **À propos** : avertissement, confidentialité, installation, effacement des données (avec confirmation).
- PWA : manifeste, icônes 180, 192, 512 et maskable, service worker manuel versionné (cache `peau-ph-ado-1.0.0`).
- Balises Open Graph et Twitter Card (`summary_large_image`) avec `og-card.png` 1200×630.

## Sources

| # | Titre | Organisme | Année |
|---|---|---|---|
| 1 | Natural skin surface pH is on average below 5, which is beneficial for its resident flora (Lambers et coll.) | International Journal of Cosmetic Science | 2006 |
| 2 | Skin Cleansing without or with Compromise: Soaps and Syndets | Molecules (MDPI) | 2022 |
| 3 | Face washing 101 | American Academy of Dermatology | s. d. |
| 4 | Acne: Tips for managing | American Academy of Dermatology | s. d. |
| 5 | Moisturizer: Why you may need it if you have acne | American Academy of Dermatology | s. d. |
| 6 | How to pick the right moisturizer for your skin | American Academy of Dermatology | s. d. |
| 7 | Sunscreen FAQs | American Academy of Dermatology | s. d. |
| 8 | Acne | Association canadienne de dermatologie | 2026 |
| 9 | Acné : fiche d’information pour les patients (PDF) | Association canadienne de dermatologie | 2026 |
| 10 | Mythes et acné : conseils pour les patients | Dermato-INFO, Société française de dermatologie | 2024 |
| 11 | Tout savoir sur l’acné | Dermato-INFO, Société française de dermatologie | s. d. |
| 12 | Sunscreens | Santé Canada | 2026 |

Le lien de la source 1 mène au résumé PubMed servi par NCBI E-utilities, parce que PubMed et l’éditeur répondent 403 aux vérifications automatiques. Phrases gardées sans source propre : « Introduis un produit à la fois », les rôles de la niacinamide, de la glycérine et du panthénol, et la liste d’exemples de produits.

## Tests

- `node tests/check.mjs` : contenu demandé, quiz, sources, précache du service worker, manifeste, balises de partage, aucune ressource externe.
- `node tests/e2e.mjs [URL]` : toutes les vues à 412×915, routine et quiz gardés, minuteur, labo, hors ligne, paysage, bureau, texte à 200 %, axe.

## Prochaines étapes

- Test du Testeur QA.
- Essai sur un vrai S20 FE (installation, vibration).
