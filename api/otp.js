/**
 * Vérification de l'adresse e-mail du formulaire de devis (D-029).
 *
 * POST { action: 'send', email }
 *   → envoie un code à 6 chiffres et renvoie { token } (jeton signé : adresse,
 *     empreinte du code, sel, expiration 10 min). Le code n'est jamais
 *     renvoyé au navigateur.
 * POST { action: 'verify', email, code, token }
 *   → renvoie { proof } (preuve signée, valable 1 h) si le code est bon.
 *
 * Abus pris en compte : envoi de codes en rafale à une adresse (limite par
 * adresse et par IP), essais de codes (limite par IP, expiration courte,
 * empreinte à clé secrète : impossible à casser hors ligne).
 */
import {
  EMAIL_RE,
  OTP_TTL_MS,
  PROOF_TTL_MS,
  clean,
  clientIp,
  codeDigest,
  fromOwnForm,
  limited,
  mailboxKey,
  newCode,
  newSalt,
  readBody,
  sameDigest,
  seal,
  unseal,
} from './_lib/security.js';
import { UNCONFIGURED, mailConfig, sendEmail } from './_lib/mail.js';

const TEN_MIN = 10 * 60 * 1000;
const DAY = 24 * 60 * 60 * 1000;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }
  if (!fromOwnForm(req)) return res.status(403).json({ error: 'Requête refusée.' });
  const cfg = mailConfig();
  if (!cfg.ready) return res.status(503).json(UNCONFIGURED);

  const body = readBody(req);
  const ip = clientIp(req);
  const email = clean(body.email, 200).toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return res.status(422).json({ code: 'email_invalid', error: 'Adresse e-mail incomplète. Exemple : prenom@exemple.be' });
  }

  if (body.action === 'send') {
    // shortcut: compteurs par instance ; le plafond global protège le quota d'envoi
    // (Resend) tant qu'aucun magasin partagé ou règle de pare-feu Vercel n'est en place.
    if (
      limited(`send-ip:${ip}`, 6, TEN_MIN) ||
      limited(`send-ip-day:${ip}`, 20, DAY) ||
      limited(`send-to:${mailboxKey(email)}`, 3, TEN_MIN) ||
      limited('send-all', 80, DAY)
    ) {
      return res.status(429).json({ code: 'too_many', error: 'Trop de codes demandés. Réessayez dans quelques minutes.' });
    }
    const code = newCode();
    const salt = newSalt();
    const token = seal(cfg.secret, {
      t: 'otp',
      e: email,
      d: codeDigest(cfg.secret, email, code, salt),
      s: salt,
      x: Date.now() + OTP_TTL_MS,
    });
    try {
      await sendEmail(cfg, {
        to: email,
        subject: `${code} : votre code de vérification Chaudrel`,
        text: [
          'Bonjour,',
          '',
          `Votre code de vérification : ${code}`,
          '',
          'Saisissez-le dans le formulaire de demande de devis pour confirmer votre adresse. Il est valable dix minutes.',
          '',
          'Si vous n’avez rien demandé, ignorez cet e-mail : aucune demande ne sera envoyée sans ce code.',
          '',
          'Chaudrel Rénovation',
        ].join('\n'),
      });
    } catch (err) {
      console.error('[otp] envoi du code impossible', err.status ?? err.message);
      return res.status(502).json({ code: 'send_failed', error: 'Le code n’a pas pu être envoyé. Vérifiez l’adresse ou réessayez.' });
    }
    return res.status(200).json({ token, ttl: OTP_TTL_MS / 1000 });
  }

  if (body.action === 'verify') {
    if (limited(`verify-ip:${ip}`, 10, TEN_MIN)) {
      return res.status(429).json({ code: 'too_many', error: 'Trop d’essais. Demandez un nouveau code dans quelques minutes.' });
    }
    const t = unseal(cfg.secret, body.token);
    if (!t || t.t !== 'otp' || t.e !== email) {
      return res.status(400).json({ code: 'token_invalid', error: 'Ce code ne correspond pas à cette adresse. Demandez un nouveau code.' });
    }
    if (Date.now() > t.x) {
      return res.status(410).json({ code: 'expired', error: 'Ce code a expiré. Demandez-en un nouveau.' });
    }
    const code = clean(body.code, 12).replace(/\D/g, '');
    if (code.length !== 6 || !sameDigest(codeDigest(cfg.secret, email, code, t.s), t.d)) {
      return res.status(400).json({ code: 'code_wrong', error: 'Code incorrect. Vérifiez les six chiffres reçus par e-mail.' });
    }
    return res.status(200).json({ proof: seal(cfg.secret, { t: 'proof', e: email, v: 'email', x: Date.now() + PROOF_TTL_MS }) });
  }

  return res.status(400).json({ error: 'Action inconnue.' });
}
