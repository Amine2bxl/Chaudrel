/**
 * Identité de l'entreprise - source unique.
 *
 * ⚠️ Toute information listée dans docs/CONTENT_INVENTORY.md §1 doit être
 *    confirmée par Chaudrel avant la mise en production. Les informations en
 *    attente sont pilotées par PENDING (plus bas) : rien de non confirmé ne
 *    s'affiche tant que son drapeau reste à `false`.
 */

export const SITE_URL = 'https://chaudrelrenovation.be';

/** Numéro de Matteo, en attente de confirmation (ne s'affiche pas tant que PENDING.phone est faux). */
const MATTEO_PHONE = { name: 'Matteo', number: '+32 493 97 25 17', tel: '+32493972517' };

export const BRAND = {
  name: 'Chaudrel',
  legalName: 'Chaudrel Rénovation',
  legalForm: 'SRL',
  // Constitution le 15 juin 2009 (BCE, repris de la V1) - à confirmer.
  founded: 2009,
  // Graphie telle que Chaudrel l'écrit, gardée pour `mailto:` et le JSON-LD ;
  // EMAIL_DISPLAY (en minuscules) sert à l'affichage.
  email: 'Info@chaudrelrenovation.be',
  vat: 'BE0812283245',
  vatDisplay: 'BE 0812.283.245',
  address: {
    street: 'Rue Henri Stacquet 49‑51',
    postalCode: '1030',
    city: 'Schaerbeek',
    region: 'Bruxelles-Capitale',
    country: 'BE',
    geo: { lat: 50.868, lng: 4.3806 },
  },
  /**
   * Contact public : Matteo seul (décisions D1, D2 du 2026-11-29). Son numéro
   * (repris du site historique) ne s'affiche qu'une fois confirmé : tant que
   * PENDING.phone est faux, la liste publique est vide et les appels à
   * l'action mènent au devis ou à la page contact. Aucun WhatsApp public
   * tant que Matteo n'a pas confirmé un numéro.
   */
  get phones() {
    return PENDING.phone ? [MATTEO_PHONE] : [];
  },
  whatsapp: null,
  /**
   * Les responsables. Rôles volontairement absents (brief, D-027) : rien
   * n'est publié tant que Chaudrel ne l'a pas confirmé. `role` et `portrait`
   * se remplissent ici, l'affichage suit.
   */
  team: [
    // Matteo seul est présenté publiquement (règle du 2026-11-29). Les autres
    // responsables n'apparaissent pas tant que leurs rôles ne sont pas confirmés.
    { name: 'Matteo', role: null, portrait: null },
  ],
  /** Horaires provisoires : non publiés tant que PENDING.hours est faux. */
  hours: [
    { days: 'Lundi - vendredi', time: '8 h - 18 h' },
    { days: 'Samedi', time: 'Sur rendez-vous' },
    { days: 'Dimanche', time: 'Fermé' },
  ],
  promises: {
    quote: 'Devis gratuit et sans engagement',
    // Publié seulement si PENDING.responseTime passe à true.
    responseTime: 'Réponse sous 48 h ouvrées',
  },
  zone: 'Toute la Belgique',
  zoneLong: 'De Schaerbeek à toute la Belgique',
  zoneSentence:
    'Notre siège est à Schaerbeek. Nous intervenons à Bruxelles et dans les dix provinces, en Wallonie comme en Flandre.',
  socials: {
    instagram: 'https://www.instagram.com/chaudrel_renovation/',
    facebook: 'https://www.facebook.com/profile.php?id=61574019493337',
    tiktok: 'https://www.tiktok.com/@chaudrel_renovation',
  },
  // Villes citées dans les données structurées (zone commerciale confirmée).
  areaServed: ['Bruxelles', 'Anvers', 'Gand', 'Bruges', 'Louvain', 'Hasselt', 'Liège', 'Namur', 'Charleroi', 'Mons', 'Wavre', 'Arlon'],
};

/**
 * Informations en attente de confirmation (D-028). `false` = non publiée.
 * Passer un drapeau à `true` seulement après validation écrite de Chaudrel.
 */
export const PENDING = {
  /** Numéro de téléphone public de Matteo (D2). */
  phone: false,
  /** Horaires d'ouverture (BRAND.hours). */
  hours: false,
  /** Délai de réponse affiché (BRAND.promises.responseTime). */
  responseTime: false,
  /**
   * Emplacements des photos manquantes : dessin identifié « Photo à venir ».
   * À passer à `false` avant la mise en ligne si les photos ne sont pas là :
   * les emplacements disparaissent alors proprement.
   */
  showPlaceholders: true,
};

export const EMAIL_DISPLAY = BRAND.email.toLowerCase();

/** Lien WhatsApp, ou `null` tant qu'aucun numéro WhatsApp public n'est confirmé (D2). */
export const whatsappUrl = (message = 'Bonjour Chaudrel, je souhaite parler d’un projet de rénovation.') =>
  BRAND.whatsapp ? `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}` : null;

/** Navigation principale (brief) : cinq entrées et le devis. */
export const NAV = [
  { label: 'Accueil', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'Notre méthode', to: '/methode' },
  { label: 'À propos', to: '/a-propos' },
];

/** Entrées secondaires : menu mobile et pied de page. */
export const NAV_MORE = [
  { label: 'Conseils', to: '/conseils' },
  { label: 'Questions fréquentes', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export const LEGAL_NAV = [
  { label: 'Mentions légales', to: '/mentions-legales' },
  { label: 'Confidentialité', to: '/confidentialite' },
];
