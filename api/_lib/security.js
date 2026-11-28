/**
 * Briques de sécurité partagées par /api/otp et /api/lead.
 * (Fichier préfixé `_` : Vercel ne l'expose pas comme fonction.)
 */
import { createHmac, randomInt, randomBytes, timingSafeEqual } from 'node:crypto';

/* ---------- Jetons signés (HMAC-SHA256) ----------
   Un jeton = base64url(JSON) + '.' + base64url(signature). Sans la clé
   OTP_SECRET, il ne peut être ni forgé ni modifié. */

const b64 = (buf) => Buffer.from(buf).toString('base64url');
const sign = (secret, data) => createHmac('sha256', secret).update(data).digest();

export function seal(secret, payload) {
  const body = b64(JSON.stringify(payload));
  return `${body}.${b64(sign(secret, body))}`;
}

export function unseal(secret, token) {
  if (typeof token !== 'string' || token.length > 2048) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  if (!body || !sig) return null;
  const expected = sign(secret, body);
  const given = Buffer.from(sig, 'base64url');
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    return JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

/* ---------- Code de vérification ----------
   Six chiffres, tirés au hasard cryptographique. Le jeton ne contient jamais
   le code : seulement son empreinte HMAC liée à l'adresse et à un sel. */

export const OTP_TTL_MS = 10 * 60 * 1000;
export const PROOF_TTL_MS = 20 * 60 * 1000;

export function newCode() {
  return String(randomInt(0, 1_000_000)).padStart(6, '0');
}

export function codeDigest(secret, email, code, salt) {
  return b64(sign(secret, `otp|${email}|${code}|${salt}`));
}

export function newSalt() {
  return b64(randomBytes(12));
}

export function sameDigest(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

/* ---------- Limitation de débit ----------
   shortcut: compteurs en mémoire de l'instance (best effort) ; sur Vercel
   plusieurs instances se partagent le trafic, la limite réelle est donc
   « limite × instances ». Passer à un magasin partagé (Upstash Redis, Vercel
   KV) si le formulaire est la cible d'abus répétés. */

const buckets = new Map();

export function limited(key, max, windowMs, now = Date.now()) {
  const list = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  // Au-delà de la limite, on n'empile plus : la liste reste bornée à max + 1.
  if (list.length <= max) list.push(now);
  buckets.set(key, list);
  if (buckets.size > 5000) {
    // Ménage : on ne garde pas d'empreintes au-delà de la fenêtre.
    for (const [k, v] of buckets) if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
  }
  return list.length > max;
}

export function resetLimits() {
  buckets.clear();
}

/**
 * Clé de limitation d'une adresse : sans « +étiquette », et sans les points
 * pour Gmail, afin que v+1@, v+2@ ou v.i@gmail.com comptent comme une seule
 * boîte. Sert seulement aux compteurs, jamais à l'envoi.
 */
export function mailboxKey(email) {
  const [local = '', domain = ''] = String(email).toLowerCase().split('@');
  const base = local.split('+')[0];
  const gmail = domain === 'gmail.com' || domain === 'googlemail.com';
  return `${gmail ? base.replace(/\./g, '') : base}@${gmail ? 'gmail.com' : domain}`;
}

/**
 * Requête venue du formulaire du site : corps JSON (ce qui impose un contrôle
 * préalable CORS à toute page tierce) et, quand le navigateur l'indique,
 * même origine. Un `fetch` en `no-cors` depuis un autre site est refusé.
 */
export function fromOwnForm(req) {
  const type = String(req.headers?.['content-type'] || '').toLowerCase();
  if (!type.startsWith('application/json')) return false;
  const site = req.headers?.['sec-fetch-site'];
  return !site || site === 'same-origin';
}

export function clientIp(req) {
  const fwd = String(req.headers?.['x-forwarded-for'] || '');
  return fwd.split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
}

/* ---------- Entrées ---------- */

export const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

/** Texte nettoyé : coupé, sans caractères de contrôle (sauf retours à la ligne si multiline). */
export function clean(v, max = 200, multiline = false) {
  const s = String(v ?? '')
    .replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, '')
    .trim();
  return s.slice(0, max);
}

export function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
}

/* ---------- Pièces jointes ----------
   Le type déclaré ne prouve rien : on lit les premiers octets du fichier. */

const SIGNATURES = [
  { type: 'image/jpeg', ext: 'jpg', test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { type: 'image/png', ext: 'png', test: (b) => b.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { type: 'image/webp', ext: 'webp', test: (b) => b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP' },
  {
    type: 'application/pdf',
    ext: 'pdf',
    // En-tête et marque de fin : un fichier qui commence par %PDF- sans en être un est refusé.
    test: (b) => b.toString('latin1', 0, 5) === '%PDF-' && b.toString('latin1', Math.max(0, b.length - 1024)).includes('%%EOF'),
  },
  {
    type: 'video/mp4',
    ext: 'mp4',
    video: true,
    // Boîte « ftyp » : taille plausible et marque en quatre caractères imprimables.
    test: (b) =>
      b.length >= 16 &&
      b.toString('latin1', 4, 8) === 'ftyp' &&
      b.readUInt32BE(0) >= 16 &&
      b.readUInt32BE(0) <= Math.min(b.length, 256) &&
      /^[\x20-\x7e]{4}$/.test(b.toString('latin1', 8, 12)),
  },
  { type: 'video/webm', ext: 'webm', video: true, test: (b) => b.slice(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3])) },
];

export const ATTACH = {
  maxFiles: 5,
  maxVideo: 1,
  perFile: 1 * 1024 * 1024,
  perVideo: 1.5 * 1024 * 1024,
  total: 3 * 1024 * 1024,
};

const B64_RE = /^[A-Za-z0-9+/]+={0,2}$/;

/**
 * Vérifie et normalise les fichiers joints. Renvoie { files } ou { error }.
 * Chaque fichier : { name, type, data (base64) } → { filename, content }.
 */
export function checkAttachments(raw) {
  const list = Array.isArray(raw) ? raw : [];
  if (list.length > ATTACH.maxFiles + ATTACH.maxVideo) return { error: 'Trop de fichiers joints.' };
  const files = [];
  let total = 0;
  let videos = 0;
  let others = 0;
  for (const f of list) {
    const data = String(f?.data ?? '');
    if (!data) continue;
    if (data.length > 3 * 1024 * 1024 || !B64_RE.test(data)) return { error: 'Un des fichiers joints est illisible.' };
    const buf = Buffer.from(data, 'base64');
    const kind = SIGNATURES.find((s) => s.test(buf));
    if (!kind) return { error: 'Format non accepté. Formats possibles : JPG, PNG, WebP, PDF, et une vidéo MP4 ou WebM.' };
    if (kind.video) {
      videos += 1;
      if (videos > ATTACH.maxVideo) return { error: 'Une seule vidéo par demande.' };
      if (buf.length > ATTACH.perVideo) return { error: 'La vidéo dépasse la taille autorisée (1,5 Mo).' };
    } else {
      others += 1;
      if (others > ATTACH.maxFiles) return { error: `Jusqu’à ${ATTACH.maxFiles} photos ou plans par demande.` };
      if (buf.length > ATTACH.perFile) return { error: 'Un des fichiers dépasse la taille autorisée (1 Mo).' };
    }
    total += buf.length;
    if (total > ATTACH.total) return { error: 'L’ensemble des fichiers dépasse 3 Mo : retirez ou réduisez une pièce.' };
    // Nom de fichier : lettres, chiffres, tirets ; l'extension suit le contenu réel.
    const base =
      clean(f?.name, 80)
        .replace(/\.[^.]*$/, '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^\w-]+/g, '-')
        .replace(/^-+|-+$/g, '') || `piece-jointe-${files.length + 1}`;
    // Les octets envoyés sont exactement ceux qui ont été vérifiés.
    files.push({ filename: `${base}.${kind.ext}`, content: buf.toString('base64') });
  }
  return { files };
}
