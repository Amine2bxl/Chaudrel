# Coffret de fin de chantier — Chaudrel

Certificat de réalisation (à encadrer) + page de remerciement privée ouverte par son QR
(avant / après, avis Google, parrainage). Mode d'emploi complet : `studio/ETAPES.md` §6.

- Fiches et photos des clients : `chantiers/<nom>/` — **ignoré par Git**, à sauvegarder à part.
- Générer : `node studio/coffret.cjs marque marque/coffret/chantiers/<nom>`
- Publier : commiter `public/c/<id>.bin` (chiffré, illisible sans le QR).
- Bouton « avis Google » : renseigner `avisGoogle` dans `marque/marque.json` (lien de la fiche).

## Modèle généré

`modele/` contient un certificat d'exemple en PDF (`certificat.pdf`), son aperçu et la fiche
utilisée, avec le QR vers la page de remerciement chiffrée `public/c/ea10a89adfa3.bin` :
voir `modele/README.md`.
