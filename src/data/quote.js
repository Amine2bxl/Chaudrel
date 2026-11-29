/**
 * Champs du formulaire de devis - partagés par la page /devis et par
 * l'API (/api/lead), qui n'accepte que ces valeurs (liste blanche).
 * Sans alias d'import : ce fichier est aussi lu par les fonctions serveur.
 */

export const PROJECT_TYPES = [
  { value: 'Rénovation complète', service: 'renovation-complete' },
  { value: 'Finitions intérieures', service: 'finitions-interieures' },
  { value: 'Aménagement extérieur', service: 'amenagement-exterieur' },
  { value: 'Toiture', service: 'toiture' },
  { value: 'Façade', service: 'facade' },
  { value: 'Piscine', service: 'piscine' },
  { value: 'Autre projet', service: null },
];

export const PROPERTY_TYPES = ['Maison', 'Appartement', 'Autre bâtiment'];

export const TIMELINES = ['Dès que possible', 'Dans les 3 mois', 'Dans 3 à 6 mois', 'Plus tard', 'Pas encore de date'];

export const BUDGETS = ['Moins de 15 000 €', '15 000 à 50 000 €', '50 000 à 150 000 €', 'Plus de 150 000 €', 'Je préfère en parler'];

export const CONTACT_PREFS = [
  { value: 'email', label: 'Par e-mail' },
  { value: 'phone', label: 'Par téléphone' },
  { value: 'whatsapp', label: 'Sur WhatsApp' },
];

export const LIMITS = { description: 4000, descriptionMin: 20, name: 80, commune: 80, phone: 30 };

export const POSTAL_RE = /^\d{4}$/;
export const PHONE_RE = /^\+?[0-9][0-9 ./()-]{6,24}$/;

/**
 * Validation commune au navigateur et au serveur. Renvoie un objet
 * { champ: message } ; vide si tout est bon. `step` limite aux champs d'une
 * étape (1 projet, 2 lieu, 3 coordonnées) ; sans `step`, tout est vérifié.
 */
export function validateQuote(d, step) {
  const e = {};
  const all = !step;
  if (all || step === 1) {
    if (!PROJECT_TYPES.some((t) => t.value === d.projectType)) e.projectType = 'Choisissez le type de travaux.';
    if (!PROPERTY_TYPES.includes(d.propertyType)) e.propertyType = 'Indiquez le type de bien.';
    const len = String(d.description || '').trim().length;
    if (len < LIMITS.descriptionMin)
      e.description = 'Décrivez le projet en une ou deux phrases : pièces ou parties concernées, état actuel, ce que vous souhaitez.';
    else if (len > LIMITS.description) e.description = `Description trop longue (${LIMITS.description} caractères au maximum).`;
  }
  if (all || step === 2) {
    if (!POSTAL_RE.test(String(d.postalCode || '').trim())) e.postalCode = 'Code postal belge à 4 chiffres. Exemple : 1030.';
    if (d.timeline && !TIMELINES.includes(d.timeline)) e.timeline = 'Échéance non reconnue.';
    if (d.budget && !BUDGETS.includes(d.budget)) e.budget = 'Budget non reconnu.';
  }
  if (all || step === 3) {
    if (String(d.firstName || '').trim().length < 1) e.firstName = 'Indiquez votre prénom.';
    if (String(d.lastName || '').trim().length < 1) e.lastName = 'Indiquez votre nom.';
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(d.email || '').trim())) e.email = 'Adresse e-mail incomplète. Exemple : prenom@exemple.be';
    if (!CONTACT_PREFS.some((c) => c.value === d.contactPref)) e.contactPref = 'Choisissez comment vous préférez être recontacté.';
    const phone = String(d.phone || '').trim();
    if (phone && !PHONE_RE.test(phone)) e.phone = 'Numéro incomplet. Exemple : 0477 12 34 56.';
    else if (!phone && (d.contactPref === 'phone' || d.contactPref === 'whatsapp'))
      e.phone = 'Indiquez un numéro pour être recontacté par téléphone ou WhatsApp.';
    if (!d.consent) e.consent = 'Votre accord est nécessaire pour que nous puissions vous répondre.';
  }
  return e;
}
