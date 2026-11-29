# Comparatif `main` / branche (LOT 2) — 2026-11-29

Référence : `main` (2cfea4a). Branche : `claude/clever-shannon-vvwwuo` (PR #7 + PR #8 + LOT 2).
Captures : 1440 px et 375 px, mêmes pages, mêmes réglages.

## Verdict
La branche a dénaturé `main` sur trois axes : **la couleur** (LOT 2), **la densité** (PR #8 : texte et blocs en trop),
**la 3D** (PR #7 : une maquette dans chaque carte). `main` gagne sur le caractère, l'échelle et la sobriété.
Plan : repartir de la couche visuelle de `main`, puis n'y remettre que ce qui sert vraiment.

## Mesures (1440 px)
| Page | Mots `main` → branche | Maquettes 3D | Hauteur de page |
|---|---|---|---|
| Accueil | 322 → 473 | 0 → 1 | 7 372 → 7 196 |
| Services | 58 → 178 | 0 → 3 | 1 405 → 3 010 |
| Toiture | 96 → 226 | 0 → 1 | 2 862 → 4 082 |
| Réalisations | 62 → 237 | 0 → **6** | 3 591 → 5 469 |
| Méthode | 93 → 397 | 0 | 1 307 → 3 170 |
| À propos | 144 → 242 | 0 | 1 817 → 3 808 |
| Devis | 111 → 179 | 0 | 2 025 → 1 927 |

## Ce qui a été dénaturé
1. **Palette** (LOT 2) : brun chaud et bronze de `main` remplacés par charbon / ardoise. Le site perd sa chaleur. → *restaurer*.
2. **Échelle typographique** : `main` écrit gros (titres Prata larges, texte 17 px, navigation lisible) ; la branche réduit tout (bandeaux, libellés, chapeaux en petit). → *restaurer*.
3. **Bandeaux de page** : `main` = grand titre Prata seul, photo en fond sur les pages métier ; la branche = fil d'Ariane + petit titre + chapeau, champ d'ardoise plat. → *restaurer celui de `main`*, réduire seulement le vide sous le titre.
4. **Verre** : `main` = un panneau de verre par section, rangées-cartes dedans, reflet qui suit le pointeur. LOT 2 a changé teintes, reflets et rangées sans cadre. → *restaurer `main`*.
5. **Bloc sous le Hero** : `main` = plaque de verre avec le monogramme et 4 faits ; LOT 2 = grand panneau texte + 6 métiers. → *restaurer la plaque*, puis l'améliorer (voir plus bas).
6. **Réalisations** : `main` = grille éditoriale asymétrique, grandes photos ; branche = cartes photo | maquette 3D, la photo perd la moitié de sa place. → *restaurer `main`*.
7. **Pages métier** : `main` = un panneau (postes en pastilles) + « Autres métiers » + chantiers + FAQ ; branche ajoute photo | 3D, 3 panneaux de postes, « Comment nous l'abordons » (4 cartes numérotées). → *restaurer `main`*.
8. **Méthode, À propos** : `main` = quatre engagements sur un panneau, une page courte ; branche = 4 grandes étapes + FAQ, page 2,4× plus longue. → *restaurer `main`*.
9. **Hero** : la branche porte l'intro automatique de la PR #7 ; `main` = porte au défilement. → *restaurer `main`* (déjà validé, D1).

## Ce que la branche apporte et qui reste (invisible ou utile)
- Devis : vérification de l'e-mail par code, récapitulatif modifiable, sécurité durcie, tests.
- SEO : métadonnées par page, données structurées, plan du site, redirections `/fr/*`.
- Règles de contenu : Matteo seul contact public, plus de WhatsApp ni de numéro d'Alberto, plus de « 48 h » (D1, D2).
- Pages `/contact`, `/confidentialite`, `/conseils` : à garder, **dans la mise en page de `main`** et avec moins de texte.

## Ce qui mérite d'être amélioré dans `main` (ciblé)
**Finition**
- Bloc sous le Hero : garder la plaque de verre et le monogramme ; remplacer les faits non validés (« Réponse sous 48 h », « Alberto ou Matteo ») et rendre chaque fait utile (ex. « Six métiers » mène aux services). Sur mobile, la plaque devient une liste serrée : passer à deux colonnes.
- Bandeaux internes : garder titre et matière ; réduire seulement le vide entre le titre et le premier panneau.
- Pied de page : liste des métiers dépassée (« Façades, toitures, châssis… ») et deux numéros, dont celui d'Alberto.

**Copywriting** (`main` a la bonne voix : court, affirmatif, une idée par titre)
- Bons titres à garder : « Six métiers, un seul interlocuteur. », « Cinq questions, deux minutes. », « Des chantiers réels, pas des images d'archives. ».
- À corriger : promesses non validées (« Quatre étapes, zéro surprise », « Réponse sous 48 h », « Si un imprévu sort du cadre, on vous le dit avant »), « Deux fondateurs », types de bien (« Commerce ») et métiers (« Châssis et portes ») qui ne correspondent plus aux six métiers.
- Règle : un titre, une phrase d'appui au plus. Pas de paragraphe là où une liste de pastilles suffit (comme `main`).

**UX**
- Devis : la structure de `main` (une étape à la fois, choix en grandes rangées, barre de progression fine) est plus légère que celle de la branche ; la garder et y loger le code e-mail et le récapitulatif.
- Une seule action principale par écran ; « Nous contacter » à la place de « Nous appeler » tant que le numéro de Matteo n'est pas confirmé.

## Maison 3D : moins, mais navigable
Aujourd'hui : une maquette CSS sur 13 pages (jusqu'à 6 par page). Proposition :
- **Un seul endroit** : la page Services (et un accès depuis l'accueil).
- **Quelques vues seulement** (5 à 6 : ensemble, toiture, façade, intérieur en coupe, extérieurs, piscine), issues du modèle professionnel (D4), en images de rendu.
- **Changeables et navigables** : on passe d'une vue à l'autre (flèches, clavier, glisser sur mobile), chaque vue ouvre son métier. Pas de 3D dans les cartes de réalisations ni sur les fiches.

## Plan de correction proposé (à valider)
1. Restaurer depuis `main` : `tokens.css`, `index.css`, `components/ui/*`, `layout/*`, `Hero`, `FactsBand`, `PageHero`, et la mise en page des pages Accueil, Services, métier, Réalisations, chantier, Méthode, À propos, FAQ, Devis.
2. Réappliquer seulement : règles de contenu (D1, D2), devis vérifié, SEO et redirections, pages Contact / Confidentialité / Conseils mises au gabarit de `main`.
3. Améliorations ciblées listées ci-dessus, page par page, capture `main` / après à chaque fois.
4. Retirer la maquette 3D CSS de partout sauf Services, en attendant la visionneuse de quelques vues (LOT 4).
5. Supprimer la planche `/planche` et les styles du LOT 2 une fois l'étape 1 validée.

À trancher par toi : garder « Notre méthode » dans la navigation (branche) ou revenir à « FAQ » (`main`) ; garder les pages Conseils (5 articles) ou les retirer pour l'instant.
