# Idées originales pour le site

Classées par effet sur le visiteur, puis par effort. Toutes compatibles avec D-008 (défilement
natif, CSS/WAAPI, rien qui bloque) et D-020 (images IA = ambiance). Aucune n'est codée.

| # | Idée | Ce que voit le visiteur | Images | Effort |
|---|---|---|---|---|
| 1 | Voir en plan | Un bouton « Voir en plan » sur une photo d'ambiance : la photo se fond dans son plan gris (PLN), comme un architecte qui retourne la feuille. | séries 1 et 3 (PLN + photo du même sujet) | faible |
| 2 | Coupe interactive | La coupe de maison (X1 ou D3-01) avec des points or : chaque point ouvre le métier correspondant (toiture, façade, cuisine…). Remplace un menu par l'objet lui-même. | X1, D3-01 | moyen |
| 3 | Mes matières | Sur la page Devis, le visiteur coche les matières qui lui plaisent (pierre bleue, chêne, brique…) ; la sélection part avec la demande. Utile au devis, pas un gadget. | macros MAT existantes | moyen |
| 4 | Le fil d'or | Un filet or unique qui descend le long de la page et relie les sections, tracé au défilement (CSS `animation-timeline`), immobile si mouvement réduit. Signature visuelle. | aucune | faible |
| 5 | Le site suit l'heure | Après 17 h à Bruxelles, l'accueil montre la version « heure bleue » de la même scène (DRN-01 jour / soir, ou ORG-07). | 2 versions d'une même image | faible |
| 6 | Maison d'argile | L'image D3-04 (maison en argile, parties rénovées en or) : survoler un métier allume la partie correspondante. | D3-04 + masques | moyen |
| 7 | Votre maison bruxelloise | Le visiteur choisit son type de bâtiment (maison de maître, bel-étage, maison ouvrière, villa) et voit les travaux qui s'y posent le plus souvent. Fort pour le référencement. Contenu à faire valider par Chaudrel. | une image par type | moyen |
| 8 | Matériauthèque | Une page par matière (pierre bleue, chaux, zinc, travertin…) avec macro, usage et entretien. Référencement local fort. Textes à faire valider. | macros MAT | moyen |
| 9 | Carnet de chantier | Pour chaque vrai chantier : photos datées semaine après semaine. Vraies photos seulement (jamais d'IA). Crée la confiance. | photos réelles du client | faible côté code, régulier côté client |
| 10 | Frise de la méthode | Les 4 étapes en frise horizontale à glisser (défilement natif, `scroll-snap`), de l'esquisse aux clés. | PLN-07, SCN-01, CHT-01, SCN-09 | faible |

Ordre conseillé : 4, 1, 10 (rapides, donnent la signature), puis 3 (sert le devis), puis 2 ou 6.
À trancher avec le client : 7 et 8 demandent des textes validés (D-002, zéro invention).
