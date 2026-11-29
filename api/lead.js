/**
 * Réception des demandes de devis (fonction Vercel).
 *
 * Exige une preuve de vérification de l'adresse e-mail (/api/otp), valide
 * chaque champ contre la liste blanche partagée (src/data/quote.js) et le
 * contenu réel des fichiers joints, puis :
 *   1. envoie la demande complète à Chaudrel (LEAD_TO_EMAIL), pièces jointes
 *      comprises - c'est l'envoi dont dépend le succès ;
 *   2. envoie au prospect un accusé de réception avec le récapitulatif
 *      (best effort : son échec ne fait pas échouer la demande).
 *
 * Configuration : voir api/_lib/mail.js. Sans configuration, réponse 503 et
 * le formulaire propose téléphone, WhatsApp et e-mail : aucune demande n'est
 * perdue en silence. Aucune donnée personnelle n'est écrite dans les journaux.
 */
import {
  EMAIL_RE,
  checkAttachments,
  clean,
  clientIp,
  fromOwnForm,
  limited,
  mailboxKey,
  readBody,
  unseal,
} from './_lib/security.js';
import { UNCONFIGURED, mailConfig, sendEmail } from './_lib/mail.js';
import { CONTACT_PREFS, LIMITS, validateQuote } from '../src/data/quote.js';
import { BRAND } from '../src/data/site.js';

const TEN_MIN = 10 * 60 * 1000;
const HOUR = 60 * 60 * 1000;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }
  if (!fromOwnForm(req)) return res.status(403).json({ error: 'Requête refusée.' });
  if (limited(`lead-ip:${clientIp(req)}`, 5, TEN_MIN)) {
    return res.status(429).json({ code: 'too_many', error: 'Trop de demandes envoyées. Réessayez dans quelques minutes.' });
  }

  const body = readBody(req);
  // Champ piège invisible : rempli, c'est un robot. On répond comme si de rien n'était.
  if (clean(body.company)) return res.status(200).json({ ok: true });

  const cfg = mailConfig();
  if (!cfg.ready) {
    console.error('[lead] envoi non configuré : demande non transmise');
    return res.status(503).json(UNCONFIGURED);
  }

  const lead = {
    projectType: clean(body.projectType, 60),
    propertyType: clean(body.propertyType, 40),
    description: clean(body.description, LIMITS.description, true),
    postalCode: clean(body.postalCode, 8),
    commune: clean(body.commune, LIMITS.commune),
    timeline: clean(body.timeline, 60),
    budget: clean(body.budget, 60),
    firstName: clean(body.firstName, LIMITS.name),
    lastName: clean(body.lastName, LIMITS.name),
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, LIMITS.phone),
    contactPref: clean(body.contactPref, 20),
    consent: body.consent === true,
  };

  const errors = validateQuote(lead);
  if (!EMAIL_RE.test(lead.email)) errors.email = 'Adresse e-mail invalide.';
  if (Object.keys(errors).length) {
    return res.status(422).json({ code: 'invalid', error: 'Certaines informations sont à corriger.', fields: errors });
  }

  const proof = unseal(cfg.secret, body.proof);
  if (!proof || proof.t !== 'proof' || proof.v !== 'email' || proof.e !== lead.email || Date.now() > proof.x) {
    return res.status(401).json({ code: 'unverified', error: 'Votre adresse e-mail doit être vérifiée à nouveau avant l’envoi.' });
  }

  // Une adresse vérifiée n'ouvre pas un envoi illimité vers la boîte de Chaudrel.
  if (limited(`lead-to:${mailboxKey(lead.email)}`, 2, HOUR)) {
    return res.status(429).json({ code: 'too_many', error: 'Votre demande a déjà été envoyée. Pour la compléter, écrivez-nous.' });
  }

  const att = checkAttachments(body.files);
  if (att.error) return res.status(422).json({ code: 'files', error: att.error });

  const name = `${lead.firstName} ${lead.lastName}`;
  const pref = CONTACT_PREFS.find((c) => c.value === lead.contactPref)?.label.replace(/^./, (c) => c.toLowerCase());
  const where = [lead.postalCode, lead.commune].filter(Boolean).join(' ');
  const recap = [
    `Type de travaux : ${lead.projectType}`,
    `Type de bien : ${lead.propertyType}`,
    `Lieu du chantier : ${where}`,
    `Échéance souhaitée : ${lead.timeline || 'non précisée'}`,
    `Budget indicatif : ${lead.budget || 'non précisé'}`,
    '',
    'Description :',
    lead.description,
  ];

  try {
    await sendEmail(cfg, {
      to: cfg.to,
      bcc: cfg.bcc,
      replyTo: lead.email,
      subject: `Demande de devis · ${lead.projectType} · ${where}`,
      text: [
        `Nouvelle demande de devis reçue par le site, le ${new Date().toLocaleString('fr-BE', { timeZone: 'Europe/Brussels' })}.`,
        '',
        ...recap,
        '',
        `Pièces jointes : ${att.files.length ? `${att.files.length} fichier(s), joints à cet e-mail` : 'aucune'}`,
        '',
        'Contact :',
        `Nom : ${name}`,
        `E-mail (vérifié) : ${lead.email}`,
        `Téléphone : ${lead.phone || 'non communiqué'}`,
        `Préfère être recontacté : ${pref}`,
        '',
        'Consentement au traitement des données : oui.',
        'Répondre à cet e-mail écrit directement au prospect.',
      ].join('\n'),
      attachments: att.files,
    });
  } catch (err) {
    console.error('[lead] transmission impossible', err.status ?? err.message);
    return res.status(502).json({ code: 'send_failed', error: 'L’envoi a échoué. Réessayez, ou écrivez-nous si cela se reproduit.' });
  }

  try {
    await sendEmail(cfg, {
      to: lead.email,
      subject: 'Chaudrel Rénovation : votre demande de devis est bien reçue',
      text: [
        `Bonjour ${lead.firstName},`,
        '',
        'Nous avons bien reçu votre demande de devis. Voici ce que vous nous avez transmis :',
        '',
        ...recap,
        ...(att.files.length ? ['', `Pièces jointes : ${att.files.length} fichier(s)`] : []),
        '',
        'La suite :',
        `1. Nous prenons connaissance de votre demande et vous recontactons ${pref} pour en parler.`,
        '2. Si le projet le demande, nous convenons d’une visite sur place.',
        '3. Vous recevez un devis détaillé, poste par poste, gratuit et sans engagement.',
        '',
        BRAND.phones[0]
          ? `Une question d’ici là ? Appelez ${BRAND.phones[0].name} au ${BRAND.phones[0].number}.`
          : `Une question d’ici là ? Répondez simplement à cet e-mail, ou écrivez-nous à ${BRAND.email.toLowerCase()}.`,
        '',
        'À bientôt,',
        'Chaudrel Rénovation',
        `${BRAND.address.street}, ${BRAND.address.postalCode} ${BRAND.address.city}`,
      ].join('\n'),
    });
  } catch (err) {
    console.error('[lead] accusé de réception impossible', err.status ?? err.message);
  }

  return res.status(200).json({ ok: true });
}
