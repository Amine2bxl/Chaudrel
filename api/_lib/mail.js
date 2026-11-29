/**
 * Envoi des e-mails par Resend (https://resend.com/docs/api-reference/emails/send-email).
 *
 * Variables d'environnement Vercel :
 *   RESEND_API_KEY   clé API Resend
 *   LEAD_FROM_EMAIL  expéditeur vérifié chez Resend (ex. site@chaudrelrenovation.be)
 *   LEAD_TO_EMAIL    destinataire(s) des demandes, séparés par des virgules (obligatoire)
 *   LEAD_BCC_EMAIL   copie cachée facultative
 *   OTP_SECRET       clé de signature des codes (32 caractères aléatoires ou plus)
 */

export function mailConfig(env = process.env) {
  // Le destinataire n'a pas de valeur par défaut : le dépôt est public, aucune
  // adresse personnelle n'y figure. L'adresse provisoire du brief se met dans
  // LEAD_TO_EMAIL (Vercel), et se remplace là par la boîte officielle.
  const ready = Boolean(
    env.RESEND_API_KEY && env.LEAD_FROM_EMAIL && env.LEAD_TO_EMAIL && env.OTP_SECRET && env.OTP_SECRET.length >= 32
  );
  return {
    ready,
    apiKey: env.RESEND_API_KEY,
    from: env.LEAD_FROM_EMAIL,
    to: env.LEAD_TO_EMAIL,
    bcc: env.LEAD_BCC_EMAIL || '',
    secret: env.OTP_SECRET,
  };
}

const list = (s) =>
  String(s || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

/** Envoie un e-mail texte. Lève une erreur si Resend refuse. */
export async function sendEmail(cfg, { to, subject, text, replyTo, attachments = [], bcc = '' }) {
  const payload = {
    from: cfg.from,
    to: list(to),
    // Sujet sur une ligne : aucun retour chariot venu d'un champ du formulaire.
    subject: String(subject).replace(/[\r\n]+/g, ' ').slice(0, 200),
    text,
  };
  if (list(bcc).length) payload.bcc = list(bcc);
  if (replyTo) payload.reply_to = replyTo;
  if (attachments.length) payload.attachments = attachments;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfg.apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!r.ok) {
    const err = new Error(`Resend ${r.status}`);
    err.status = r.status;
    throw err;
  }
  return r;
}

export const UNCONFIGURED = {
  code: 'email_unconfigured',
  error:
    'L’envoi en ligne est momentanément indisponible. Écrivez-nous à info@chaudrelrenovation.be : votre demande sera traitée de la même façon.',
};
