/**
 * Identité de l'entreprise.
 * ⚠️ Toute valeur marquée TODO_VALIDATION doit être confirmée par Chaudrel
 *    avant mise en production (voir docs/VERIFICATION.md).
 */

import { SERVICES } from '@/data/services';

export const SITE_URL = 'https://chaudrelrenovation.be';

export const BRAND = {
  name: 'Chaudrel',
  legalName: 'Chaudrel Rénovation',
  tagline: 'Transformer un espace. Créer un lieu.',
  founded: 2009,
  // Graphie telle que Chaudrel l'écrit - conservée pour les `mailto:` et le
  // JSON-LD. Voir EMAIL_DISPLAY plus bas pour l'affichage.
  email: 'Info@chaudrelrenovation.be',
  vat: 'BE0812283245',
  address: {
    street: 'Rue Henri Stacquet 49\u201151',
    postalCode: '1030',
    city: 'Schaerbeek',
    region: 'Bruxelles-Capitale',
    country: 'BE',
    geo: { lat: 50.868, lng: 4.3806 },
  },
  /* Un seul contact : Matteo (demande client, décembre 2026, D-042). Les
     appels, WhatsApp et la feuille Contact mènent tous à lui. */
  phones: [{ name: 'Matteo', number: '+32 493 97 25 17', tel: '+32493972517' }],
  // TODO_VALIDATION : confirmer que WhatsApp Business est bien sur ce numéro.
  whatsapp: '32493972517',
  /**
   * ⚠️ TODO_VALIDATION - horaires provisoires, posés pour que la fenêtre de
   * contact soit complète. À remplacer par les horaires réels avant mise en
   * ligne (voir docs/VERIFICATION.md). Ne pas publier en l'état.
   */
  hours: [
    { days: 'Lundi - Vendredi', time: '8h - 18h' },
    { days: 'Samedi', time: 'Sur rendez-vous' },
    { days: 'Dimanche', time: 'Fermé' },
  ],
  /**
   * Engagements confirmés par Chaudrel - les seuls affichables.
   * Écartés faute de confirmation : « 150+ projets », « 98 % de satisfaction »,
   * « 5 étoiles Google », « garantie 10 ans toiture ». Ils figurent sur la V1
   * mais nulle part sur chaudrelrenovation.be.
   */
  promises: {
    responseTime: 'Réponse sous 48 h',
    quote: 'Devis gratuit et sans engagement',
  },
  zone: 'Toute la Belgique',
  // Formulation d'usage : le siège ancre, la portée nationale étend. Le site
  // historique listait Bruxelles et le Brabant wallon ; l'entreprise couvre
  // aujourd'hui tout le pays, ce qui reste plus crédible énoncé depuis son
  // point d'attache que proclamé à plat.
  zoneLong: 'De Schaerbeek à toute la Belgique',
  zoneSentence:
    'Notre siège est à Schaerbeek. Nos chantiers, eux, ne s’arrêtent pas au ring : Bruxelles, le Brabant wallon, et les dix provinces.',
  zoneShort: 'Belgique',
  // Villes citées dans le SEO local. Le siège est à Bruxelles, l'intervention
  // couvre le pays - confirmé par Chaudrel comme zone commerciale.
  areaServed: [
    'Bruxelles',
    'Anvers',
    'Gand',
    'Bruges',
    'Louvain',
    'Hasselt',
    'Liège',
    'Namur',
    'Charleroi',
    'Mons',
    'Wavre',
    'Arlon',
  ],
  /**
   * Profils vérifiés (novembre 2026) :
   *  - Instagram et Facebook : liens publiés par Chaudrel sur son Linktree
   *    (linktr.ee/chaudrel). L'ancienne adresse `facebook.com/chaudrel_renovation`
   *    ne mène à aucune page (Facebook refuse le tiret bas dans un nom de page).
   *  - TikTok : le compte `@chaudrel_renovation` existe (« Chaudrel Rénovation »).
   *  - YouTube : `@chaudrelrenovations` renvoie une erreur 404. Retiré tant que
   *    Chaudrel n'a pas communiqué l'adresse de sa chaîne.
   */
  socials: {
    instagram: 'https://www.instagram.com/chaudrel_renovation/',
    facebook: 'https://www.facebook.com/profile.php?id=61574019493337',
    tiktok: 'https://www.tiktok.com/@chaudrel_renovation',
  },
  // Le seul interlocuteur affiché (D-042) ; rôle confirmé par le client.
  founders: [
    { name: 'Matteo', role: 'Dessin, matériaux et relation client', tel: '+32493972517', number: '+32 493 97 25 17' },
  ],
};

export const whatsappUrl = (
  message = 'Bonjour Chaudrel, je souhaite un devis pour mon projet de rénovation.'
) => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;

/**
 * Navigation de référence (phase 1, 2026-12-15, remplace D-032) :
 * Accueil · Nos métiers · Réalisations · Notre entreprise · Contact.
 * « Contact » n'est pas une page : la barre l'ajoute en bouton, il ouvre la
 * feuille Contact. Méthode, Matériaux et FAQ restent dans le menu du
 * téléphone, le pied de page et les liens des sections.
 */
export const NAV = [
  { label: 'Accueil', to: '/', end: true },
  { label: 'Nos métiers', to: '/services' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'Notre entreprise', to: '/a-propos' },
];

export const MENU = [
  ...NAV,
  // D-052 : la méthode vit sur l'accueil ; /methode reste servie pour les anciens liens.
  { label: 'Méthode', to: '/#methode', end: true },
  { label: 'Matériaux', to: '/materiaux' },
  { label: 'FAQ', to: '/faq' },
];

/**
 * LE message (D-055), répété mot pour mot partout : hero, bande bronze de
 * l'accueil, appel final de chaque page. Une seule idée, une
 * seule formulation : c'est la répétition qui la fait retenir.
 */
export const MESSAGE = {
  title: 'Toute votre rénovation.',
  accent: 'Un seul interlocuteur.',
  text: 'Intérieur, façade, toiture, extérieur\u00a0: Chaudrel rénove maisons et appartements dans toute la Belgique.',
};

/* Années d'activité révolues : fondation le 15 juin 2009. */
const yearsSince = (now = new Date()) =>
  now.getFullYear() - BRAND.founded - (now < new Date(now.getFullYear(), 5, 15) ? 1 : 0);

/**
 * Nos valeurs ajoutées (D-056) : un chiffre vérifiable, son nom, une phrase
 * courte. Pas de nombre de chantiers, de note ni de délai de travaux tant que
 * Chaudrel ne les valide pas (docs/VERIFICATION.md).
 */
export const VALUES = [
  { value: '1', title: 'Seul interlocuteur', text: 'Matteo, du premier appel à la remise des clés.' },
  { value: String(SERVICES.length), title: 'Métiers', text: 'Nous coordonnons tous les intervenants.' },
  { value: '48 h', title: 'Pour vous répondre', text: 'Visite et devis gratuits, sans engagement.' },
  { value: `${yearsSince()} ans`, title: 'D’activité', text: 'Nés des finitions, à Schaerbeek.' },
];

/** L'appel principal, le même partout : le devis gratuit, en bronze. */
export const CTA = {
  label: 'Demander un devis gratuit',
  short: 'Devis gratuit',
  to: '/devis',
  note: 'Sans engagement · réponse sous 48 h',
};

/**
 * L'adresse telle qu'on l'affiche : en minuscules.
 *
 * Chaudrel l'écrit « Info@… ». À l'écran, la majuscule se lit comme une faute
 * de frappe, et elle n'apparaissait que sur certaines pages - la même adresse
 * s'écrivait de deux façons selon l'endroit. La casse d'une adresse n'a aucun
 * effet chez les fournisseurs courants : seul l'affichage change, le `mailto:`
 * et le JSON-LD gardent la graphie d'origine.
 */
export const EMAIL_DISPLAY = BRAND.email.toLowerCase();

/** Les quatre pages légales, toutes reliées depuis le pied de page (D-053). */
export const LEGAL_PAGES = [
  { to: '/mentions-legales', label: 'Mentions légales' },
  { to: '/confidentialite', label: 'Confidentialité' },
  { to: '/cookies', label: 'Cookies' },
  { to: '/cgu', label: 'CGU' },
];
