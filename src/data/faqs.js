/**
 * Questions fréquentes, par thème.
 *
 * Réponses fondées sur ce qui est confirmé : les six métiers, la zone
 * (toute la Belgique), le devis gratuit et sans engagement, la méthode en
 * quatre étapes. ⚠️ Aucun prix, aucune durée, aucun délai de réponse n'est
 * affirmé (docs/CONTENT_INVENTORY.md).
 */

import { BRAND } from '@/data/site';

const team = BRAND.team.map((m) => m.name).join(', ').replace(/, ([^,]*)$/, ' et $1');

export const FAQ_GROUPS = [
  {
    id: 'devis',
    title: 'Le devis',
    items: [
      {
        q: 'Le devis est-il gratuit ?',
        a: 'Oui, gratuit et sans engagement. Quand le projet le demande, il est établi après une visite sur place : une rénovation se chiffre mieux en voyant le bâtiment.',
      },
      {
        q: 'Que faut-il préparer pour demander un devis ?',
        a: 'Une description du projet, la commune du chantier et, si possible, quelques photos des pièces ou des façades concernées. Le formulaire vous guide et accepte photos, plans et une courte vidéo.',
        link: { to: '/conseils/preparer-sa-demande-de-devis', label: 'Préparer sa demande de devis' },
      },
      {
        q: 'Pourquoi un devis poste par poste ?',
        a: 'Pour que vous sachiez ce que coûte chaque partie du chantier, ce qui est compris et ce qui ne l’est pas. Vous pouvez alors arbitrer, phaser les travaux ou comparer sur une base claire.',
        link: { to: '/conseils/lire-un-devis-de-renovation', label: 'Lire un devis de rénovation' },
      },
      {
        q: 'Pourquoi vérifier mon adresse e-mail dans le formulaire ?',
        a: 'Pour être sûrs de pouvoir vous répondre : un code vous est envoyé, vous le saisissez, et votre demande part avec une adresse confirmée. Le code ne sert qu’à cette vérification.',
      },
    ],
  },
  {
    id: 'chantier',
    title: 'Le chantier',
    items: [
      {
        q: 'Combien de temps durent les travaux ?',
        a: 'Cela dépend de l’ampleur du projet et de l’état du bâtiment. L’ordre des interventions et le démarrage sont fixés avec vous avant de commencer.',
      },
      {
        q: 'Peut-on habiter le logement pendant les travaux ?',
        a: 'Cela dépend de l’ampleur du chantier et des pièces concernées. Nous en parlons à la visite, et le devis précise ce qui est possible.',
      },
      {
        q: 'Qui sont mes interlocuteurs ?',
        a: `Les responsables de l’entreprise : ${team}. Vous savez à qui vous adresser, de la visite à la livraison.`,
      },
      {
        q: 'Qui choisit les matériaux ?',
        a: 'Vous, avec nos conseils. Le devis précise pour chaque poste ce qui relève de la fourniture et ce qui relève de la pose.',
      },
      {
        q: 'Faut-il un permis d’urbanisme ?',
        a: 'Certains travaux en demandent un : modification de structure, de volume ou de l’aspect d’une façade, par exemple. Le service urbanisme de votre commune vous le confirme ; nous en parlons dès la visite.',
      },
    ],
  },
  {
    id: 'entreprise',
    title: 'Chaudrel',
    items: [
      {
        q: 'Quels travaux réalisez-vous ?',
        a: 'Six métiers : rénovation complète, finitions intérieures, aménagement extérieur, toiture, façade et piscine. Nous pouvons en prendre un seul en charge ou les coordonner dans une rénovation complète.',
        link: { to: '/services', label: 'Nos six métiers' },
      },
      {
        q: 'Où intervenez-vous ?',
        a: `${BRAND.zoneSentence} Bruxelles reste notre point d’attache.`,
      },
      {
        q: 'Depuis quand l’entreprise existe-t-elle ?',
        a: `Chaudrel Rénovation a été fondée en ${BRAND.founded}. Son siège est à Schaerbeek, ${BRAND.address.street}.`,
      },
    ],
  },
];

/** Toutes les questions, à plat (données structurées FAQPage). */
export const FAQS = FAQ_GROUPS.flatMap((g) => g.items);
