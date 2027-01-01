# Ma peau et son pH

**Lien : https://passcool17.github.io/peau-ph-ado/**

Application web mobile (PWA) éducative en français, pour les ados de 13 ans : le pH de la peau, le nettoyage doux du visage et la prévention des rougeurs. Pensée pour le Samsung Galaxy S20 FE (412×915), installable, fonctionne hors ligne après la première visite. **Pas un avis médical** : l’avertissement est sur l’accueil, dans Apprendre, dans Au naturel, dans Mon nettoyant et dans À propos.

## État

Version **1.2.2** (31 déc. 2026). HTML, CSS et JavaScript simples, sans étape de build, sans dépendance externe ni CDN. Aucun compte, aucun suivi, aucune requête vers un autre site (sauf si on touche un lien de la page Sources). Routine, série, scores, journal de peau et heure du rappel restent dans le navigateur (`localStorage`, clé `peau.v1`).

## Fonctions

- **Accueil** : présentation, avertissement, routine du jour, record du quiz, accès aux activités.
- **Apprendre** : 4 sections dépliables (`<details>`) : Le pH de la peau · Nettoyage du visage · Prévention des rougeurs · Routine de base idéale à 13 ans (avec les exemples de produits : CeraVe, La Roche-Posay, Avène, Bioderma, Cetaphil, présentés comme exemples). Mots à connaître en feuille du bas. Chaque bloc renvoie à ses sources.
- **Au naturel** (5e onglet) : soins simples avec des choses de la maison, sans produit de pharmacie. 5 sections : routine naturelle, calmer les rougeurs, bonnes habitudes, « Naturel ne veut pas dire doux », test sur l’avant-bras. Jeu de tri « Naturel : oui ou non ? » (12 cartes, toucher ou glisser) et checklist naturelle du jour, séparée de la routine habituelle.
- **Lait d’avoine pour le visage** (dans Au naturel) : recette maison en 7 étapes à cocher, ingrédients, matériel, test préalable, conservation et minuteur facultatif de 5 ou 10 minutes.
- **Ma routine** : checklist matin (nettoyant optionnel, hydratant léger, crème solaire) et soir (nettoyant, hydratant léger), gardée sur l’appareil, remise à zéro chaque jour, série de jours et 7 derniers jours. Le nettoyant du matin, optionnel, ne compte pas dans les 4 étapes.
- **Nettoyage pas à pas** : 6 étapes, avec un minuteur de massage (objectif 20 à 30 s) et une légère vibration.
- **Labo du pH** : échelle de 0 à 14 avec curseur ; on dépose peau saine (4,5-5,5), nettoyant syndet (≈ 5-5,5), eau (≈ 7), jus de citron (≈ 2), bicarbonate de soude (≈ 8,3) ou savon classique (≈ 9-10), et le visage illustré change (calme, à surveiller, rougeurs et barrière fragilisée).
- **Lire un ingrédient** : niacinamide (2-5 %), céramides, glycérine, acide hyaluronique, panthénol.
- **Mon nettoyant** (depuis Accueil, Apprendre et Routine) : analyse de Bioderma Atoderm Gel douche, 23 ingrédients à toucher (rôle, explication, OK ou attention), comparaison avec Sensibio Gel moussant et CeraVe Nettoyant hydratant, guide « Je le garde ou je change ? ». Prix indicatif, aucun lien d’achat.
- **Quiz** : 17 questions (dont 3 sur les soins naturels et 4 sur le nettoyant), explication après chaque réponse, record gardé.
- **Sources** : tableau des sources (titre, organisme, année, lien) et pages qui les utilisent.
- **À propos** : avertissement, confidentialité, installation, effacement des données (avec confirmation).
- PWA : manifeste, icônes 180, 192, 512 et maskable, service worker manuel versionné (cache `peau-ph-ado-1.1.0-r3`).
- Balises Open Graph et Twitter Card (`summary_large_image`) avec `og-card.png` 1200×630.

## Sources

| # | Titre | Organisme | Année |
|---|---|---|---|
| 1 | Natural skin surface pH is on average below 5, which is beneficial for its resident flora (Lambers et coll.) | International Journal of Cosmetic Science | 2006 |
| 2 | Skin Cleansing without or with Compromise: Soaps and Syndets (Mijaljica, Spada, Harrison) | Molecules (MDPI) | 2022 |
| 3 | Face washing 101 | American Academy of Dermatology | s. d. |
| 4 | Acne: Tips for managing | American Academy of Dermatology | s. d. |
| 5 | Moisturizer: Why you may need it if you have acne | American Academy of Dermatology | s. d. |
| 6 | How to pick the right moisturizer for your skin | American Academy of Dermatology | s. d. |
| 7 | Shade, clothing, and sunscreen | American Academy of Dermatology | s. d. |
| 8 | Acne | Association canadienne de dermatologie | 2026 |
| 9 | Acné : fiche d’information pour les patients (PDF) | Association canadienne de dermatologie | 2026 |
| 10 | Mythes et acné : conseils pour les patients | Dermato-INFO, Société française de dermatologie | 2024 |
| 11 | Tout savoir sur l’acné | Dermato-INFO, Société française de dermatologie | s. d. |
| 12 | Sunscreens (Les écrans solaires) | Santé Canada | 2026 |
| 13 | Colloidal Oatmeal (Avena Sativa) Improves Skin Barrier Through Multi-Therapy Activity (Ilnytska et coll.) | Journal of Drugs in Dermatology | 2016 |
| 14 | 21 CFR 347.10 : Skin protectant active ingredients | Food and Drug Administration (États-Unis), eCFR | s. d. |
| 15 | Honey in dermatology and skin care: a review (Burlando, Cornara) | Journal of Cosmetic Dermatology | 2013 |
| 16 | Aloe Vera: Usefulness and Safety | NCCIH, National Institutes of Health (États-Unis) | 2025 |
| 17 | Chamomile: Usefulness and Safety | NCCIH, National Institutes of Health (États-Unis) | 2024 |
| 18 | How to test skin care products | American Academy of Dermatology | 2021 |
| 19 | 10 skin care habits that can worsen acne | American Academy of Dermatology | s. d. |
| 20 | Are your hair care products causing breakouts? | American Academy of Dermatology | s. d. |
| 21 | Can the right diet get rid of acne? | American Academy of Dermatology | s. d. |
| 22 | Phytophotodermatitis | DermNet | 2023 |
| 23 | Sodium Bicarbonate (CID 516892) | PubChem, National Library of Medicine (États-Unis) | s. d. |
| 24 | Chemical burn from topical apple cider vinegar (Bunick et coll.) | Journal of the American Academy of Dermatology | 2012 |
| 25 | Apple cider vinegar soaks [0.5%] as a treatment for atopic dermatitis do not improve skin barrier integrity (Luu et coll.) | Pediatric Dermatology | 2019 |
| 26 | Tea Tree Oil: Usefulness and Safety | NCCIH, National Institutes of Health (États-Unis) | 2025 |
| 27 | Garlic | DermNet | 2023 |
| 28 | Atoderm Gel douche | Bioderma France | s. d. |
| 29 | Atoderm gel lavant douceur corps-visage-mains 200 ml | Pharmacie Randanne | 2026 |
| 30 | Atoderm Gel douche | Bioderma | Loshen & Crem | s. d. |
| 31 | Atoderm Gel douche 500 ml | IrisFarma | s. d. |
| 32 | Sensibio Gel moussant | Bioderma Canada | s. d. |
| 33 | Bioderma : Sensibio Gel Moussant | BeautySense Canada | s. d. |
| 34 | Sensibio Gel moussant | Jean Coutu | 2026 |
| 35 | Bioderma Sébium Gel moussant | BeautySense Canada | s. d. |
| 36 | Nettoyant hydratant | CeraVe Canada | s. d. |
| 37 | Fragrance allergy | DermNet | 2023 |
| 38 | Profile of irritant patch testing with detergents: sodium lauryl sulfate, sodium laureth sulfate and alkyl polyglucoside (Löffler, Happle) | Contact Dermatitis | 2003 |
| 39 | Oatmeal | DermNet | 2023 |

Les liens des sources PubMed mènent aux résumés servis par NCBI E-utilities, parce que PubMed et l’éditeur répondent 403 aux vérifications automatiques. Phrases gardées sans source propre : « Introduis un produit à la fois », les rôles de la niacinamide, de la glycérine et du panthénol, et la liste d’exemples de produits. Au naturel : recettes maison (doses et durée des masques), thé vert, concombre, pH du citron, dentifrice, sommeil, boire de l’eau, respiration, nettoyage du téléphone et allergies alimentaires. Mon nettoyant : prix Jean Coutu non revérifié (403), rôle général des ingrédients secondaires, utilisation une fois par jour en hiver. Recette d’avoine : quantités, filtration, durée du masque et préparation fraîche à chaque fois.

## Version 1.2.0

- **Corrections** : l’illustration de l’accueil est plus grande (environ 208 px de large au lieu de 118) et placée au-dessus du titre, sur toutes les largeurs de téléphone. La routine naturelle dit maintenant « 2 cuillères à soupe » d’avoine, comme la recette.
- **Journal de peau** (`#/journal`, depuis Ma routine ou l’accueil) : rougeurs, boutons et sécheresse, un toucher par ligne (Aucune, Un peu, Moyen, Beaucoup), plus des pastilles facultatives « Ce que j’ai fait ou essayé ». Graphique des 14 ou 30 derniers jours, tableau, et « Ce qui semble aider » : comparaison prudente des jours avec et sans un geste (au moins 2 jours de chaque côté, au moins 4 jours notés), formulée avec « semble », jamais comme une preuve. Export en fichier JSON et effacement avec confirmation. Tout reste dans `localStorage`.
- **Série de jours** : dans Ma routine, une fleur pousse avec la série (graine, pousse, tige, bouton, fleur, fleur épanouie) quand la routine du matin et du soir est complète. Le nettoyant du matin reste optionnel. Le record est gardé, et un jour manqué donne un message doux, sans reproche.
- **Vérificateur d’étiquette** (`#/etiquette`, depuis Lire un ingrédient ou l’accueil) : outil d’information. On colle une liste INCI ; il signale le parfum, des allergènes de parfum (limonène, linalol, citronellol, géraniol…), l’alcool dénaturé (selon sa place), le SLS, le SLES, les huiles essentielles, les acides exfoliants et le menthol ou le camphre, et montre les ingrédients souvent appréciés (glycérine, céramides, niacinamide, panthénol, acide hyaluronique…). Bouton « Essayer avec un exemple » : la liste d’Atoderm Gel douche déjà dans l’appli.
- **Rappel doux** (`#/rappel`, depuis Ma routine ou l’accueil) : notification à l’heure choisie, par l’API Notification et le service worker, sans serveur ni tiers. L’écran dit clairement qu’Android ne la garantit que si l’appli est ouverte ou récemment active. Solutions de rechange : fichier `.ics` quotidien et conseil de mettre une alarme.
- **Voix québécoise** : boutons « Écouter » par étape (recette d’avoine, guide de nettoyage, routine matin et soir) et option « Enchaîner les étapes ». Les boutons restent cachés tant que `audio/manifest.json` ne liste pas les fichiers. Script : `audio/SCRIPT-voix.md` (18 clips). Les 18 clips sont inclus et mis en cache à l’installation pour une écoute hors ligne. La lecture s’arrête quand on change de vue.
- Sources ajoutées : 6 (FDA : étiquetage, allergènes, parfums, AHA ; DermNet : acide salicylique, peau sèche), toutes vérifiées HTTP 200 le 31 déc. 2026.

Phrases de la 1.2.0 gardées sans source propre : les seuils de comparaison du journal, les paliers de la fleur, la limite des notifications sur Android (comportement du navigateur, non vérifié sur un vrai téléphone), le conseil de demander à un adulte avant des acides exfoliants à 13 ans, et les rôles généraux de l’allantoïne et du bisabolol.

- **Corrections après le test de la 1.1.0** : lien « Aller au contenu » qui garde la page ouverte ; mise à jour dès le premier rechargement ; remise à zéro des listes à minuit sans recharger ; onglets dont le texte grandit (icônes seules avec noms accessibles si le texte est très grand) ; repère du Labo au-dessus du curseur ; lavage après le sport ou une forte transpiration ; lien AAD sur le soleil remplacé ; image de partage avec des marges ; noms distincts pour la comparaison des nettoyants.

## Version 1.2.1

- La voix enchaîne toutes les étapes, même après avoir écouté une autre section.
- La voix s’arrête quand la page est cachée ou qu’on change d’onglet du navigateur.
- Le vérificateur d’étiquette écrit « 1 ingrédient lu » ou « 2 ingrédients lus ».

## Tests

- `node tests/check.mjs` : contenu demandé, quiz, sources, précache du service worker, manifeste, balises de partage, aucune ressource externe.
- `node tests/qa-fixes.mjs` : corrections du rapport QA, avec son propre serveur local, dont la mise à jour depuis la 1.1.0 (git) et le passage de minuit.
- `node tests/voice.mjs [URL]` : les 18 clips réels, lecture, enchaînement, arrêt en quittant la vue, hors ligne.
- `node tests/v121.mjs [URL]` : enchaînement complet entre sections, arrêt quand la page est cachée, singulier et pluriel du vérificateur.
- `node tests/sources.mjs` : vérifie en ligne que chaque source répond 200 sans redirection vers une autre page.
- `node tests/e2e.mjs [URL]` : toutes les vues à 412×915, routine et quiz gardés, minuteur, labo, hors ligne, paysage, bureau, texte à 200 %, axe.

## Version 1.2.2

- Lien croisé vers la nouvelle appli sœur [Peau & Eczéma · soins doux](https://passcool17.github.io/peau-eczema/) : une carte sur l’accueil et une dans Au naturel.

## Prochaines étapes

- Faire vérifier la 1.2.2 (lien vers Peau & Eczéma) par le Testeur QA.
- Écouter et faire valider les 18 clips de voix intégrés.
- Essai sur un vrai S20 FE (installation, vibration, notifications, lecture audio).
