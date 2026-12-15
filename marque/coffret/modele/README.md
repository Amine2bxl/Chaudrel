# Certificat — modèle généré

Exemple de sortie du coffret de fin de chantier, généré par `studio/coffret.cjs` à partir de
`studio/modele/chantier.json` (Famille Dupont, Uccle — données d'exemple, aucune donnée client réelle).

- `certificat.pdf` — A4 paysage (297 × 210 mm), prêt à imprimer et encadrer.
- `certificat-apercu.png` — aperçu du rendu.
- `chantier.json` — la fiche d'exemple utilisée (photos : `public/photos/ba-allee-avant.webp`
  et `ba-allee-apres.webp`).

Le QR du certificat ouvre la page de remerciement privée correspondante :
`https://chaudrelrenovation.be/c/#ea10a89adfa3.<clé>` (clé uniquement dans le QR et dans
`lien.txt` du dossier de génération, non versionné). Le contenu est chiffré (AES-256-GCM) dans
`public/c/ea10a89adfa3.bin` : illisible sans le QR.

Pour un vrai chantier : créer `marque/coffret/chantiers/<nom>/` (ignoré par Git), y mettre
`chantier.json` et les photos avant / après, puis `node studio/coffret.cjs marque
marque/coffret/chantiers/<nom>` (voir `studio/ETAPES.md` §6).
