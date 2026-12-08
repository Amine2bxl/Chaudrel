/**
 * Reels de chantier - format vertical 9:16, comme sur Instagram.
 *
 * Chaque reel renvoie à une réalisation (`slug`, voir projects.js).
 * `video` : fichier MP4 (H.264, 720×1280, muet, < 4 Mo) déposé dans
 * `public/videos/`. Tant qu'il vaut null, la carte montre l'affiche (`poster`),
 * une vraie photo du chantier. Il suffit de renseigner `video` quand Chaudrel
 * envoie ses vidéos : rien d'autre à toucher.
 *
 * `position` : cadrage de l'affiche (object-position), les photos sources
 * étant souvent en paysage.
 */
export const REELS = [
  { slug: 'facades-enduites', label: 'Façade enduite', poster: '/photos/facade-garages.webp', position: '62% 50%', video: null },
  { slug: 'extensions-baies-vitrees', label: 'Extension vitrée', poster: '/photos/ba-terrasse-apres.webp', position: '68% 50%', video: null },
  { slug: 'chassis-et-volets', label: 'Châssis', poster: '/photos/pf-2.webp', position: '50% 50%', video: null },
  { slug: 'toitures-et-volumes', label: 'Toiture', poster: '/photos/pf-4.webp', position: '40% 50%', video: null },
  { slug: 'portes-d-entree', label: "Porte d'entrée", poster: '/photos/pf-3.webp', position: '50% 50%', video: null },
  { slug: 'abords-et-garages', label: 'Abords', poster: '/photos/maison-brique.webp', position: '50% 60%', video: null },
];

/** Les quatre premiers sur l'accueil ; tous sur /realisations. */
export const HOME_REELS = REELS.slice(0, 4);
