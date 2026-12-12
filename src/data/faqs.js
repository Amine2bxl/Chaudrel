/**
 * FAQ générale, en trois thèmes (Devis et budget · Chantier · Métiers et zone).
 *
 * Les réponses ne s'appuient que sur des informations vérifiées : les métiers
 * de services.js, la zone confirmée, les engagements confirmés (devis gratuit
 * et sans engagement, détaillé poste par poste, fourniture et pose séparées,
 * réponse sous 48 h, un seul interlocuteur) et D-036 (Matteo dessine les plans
 * et les croquis).
 *
 * Écartés faute de confirmation : « entreprise familiale », « le patron passe
 * sur les chantiers », toute durée de chantier (« 3 à 6 semaines pour une
 * cuisine » sur la V1) et tout prix.
 *
 * `id` : pour reprendre une question ailleurs (méthode) sans la recopier.
 */

import { BRAND } from '@/data/site';
import { DOMAINS, SERVICES, servicesByDomain } from '@/data/services';

const NUMBERS = ['Zéro', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'];
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const trades = DOMAINS.map(
  (d) => `${d.title} (${servicesByDomain(d.id).map((s) => lower(s.title)).join(', ')})`
).join(' ; ');
const contact = BRAND.founders[0].name;

export const FAQ_THEMES = [
  {
    id: 'devis',
    title: 'Devis et budget',
    items: [
      {
        id: 'devis-gratuit',
        q: 'Le devis est-il gratuit ?',
        a: `Oui, gratuit et sans engagement, visite comprise. ${BRAND.promises.responseTime}, puis un devis détaillé.`,
      },
      {
        id: 'devis-detail',
        q: 'Comment le devis est-il présenté ?',
        a: 'Poste par poste, avec la fourniture et la pose séparées. Vous savez ce que vous payez, et pour quoi.',
      },
      {
        id: 'materiaux',
        q: 'Fournissez-vous les matériaux ?',
        a: 'Oui, ou nous posons les vôtres. Le devis distingue toujours la fourniture de la pose.',
      },
      {
        id: 'budget',
        q: 'Faut-il donner un budget pour demander un devis ?',
        a: 'Non, c’est facultatif. Une fourchette nous aide seulement à proposer des solutions à sa mesure.',
      },
    ],
  },
  {
    id: 'chantier',
    title: 'Chantier',
    items: [
      {
        id: 'deroulement',
        q: 'Comment se déroule un projet ?',
        a: 'En quatre étapes : contact et visite, plans et devis, chantier, remise des clés. Les dates et l’ordre des travaux sont fixés avant de commencer.',
      },
      {
        id: 'interlocuteur',
        q: 'Qui suit mon chantier ?',
        a: `${contact}, votre seul interlocuteur, du premier rendez-vous à la remise des clés.`,
      },
      {
        id: 'duree',
        q: 'Combien de temps durent les travaux ?',
        a: 'Cela dépend de l’ampleur et de l’état du bâtiment. Le planning accompagne le devis, et le calendrier est fixé avant de commencer.',
      },
      {
        id: 'habiter',
        q: 'Puis-je habiter chez moi pendant les travaux ?',
        a: 'Souvent oui, selon l’ampleur du chantier. On en parle à la visite, et le devis vous le confirme par écrit.',
      },
    ],
  },
  {
    id: 'metiers',
    title: 'Métiers et zone',
    items: [
      {
        id: 'metiers',
        q: 'Quels travaux réalisez-vous ?',
        a: `${NUMBERS[SERVICES.length] ?? SERVICES.length} métiers en trois domaines : ${trades}.`,
      },
      {
        id: 'plans',
        q: 'Dessinez-vous les plans ?',
        a: `Oui : ${contact} dessine les plans et les croquis avant le devis, pour que vous décidiez sur pièces.`,
      },
      {
        id: 'zone',
        q: 'Où intervenez-vous ?',
        a: BRAND.zoneSentence,
      },
    ],
  },
];

/** Toutes les questions à plat (données structurées FAQPage). */
export const FAQS = FAQ_THEMES.flatMap((t) => t.items);

/** Questions choisies par `id`, dans l'ordre demandé. */
export const faqsById = (...ids) => ids.map((id) => FAQS.find((f) => f.id === id)).filter(Boolean);
