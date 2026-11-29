/**
 * Fonctions serveur du devis : vérification d'e-mail (/api/otp) et envoi
 * (/api/lead). Resend est remplacé par un faux `fetch` qui garde les e-mails.
 * Lancer : npm test
 */
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

import otp from '../api/otp.js';
import lead from '../api/lead.js';
import { resetLimits, seal, checkAttachments, limited, mailboxKey } from '../api/_lib/security.js';
import { mailConfig } from '../api/_lib/mail.js';
import { validateQuote } from '../src/data/quote.js';

const ENV = {
  RESEND_API_KEY: 're_test',
  LEAD_FROM_EMAIL: 'site@chaudrelrenovation.be',
  LEAD_TO_EMAIL: 'devis@chaudrelrenovation.be',
  OTP_SECRET: 'x'.repeat(32),
};
let sent = [];

function setEnv(on = true) {
  for (const k of Object.keys(ENV)) delete process.env[k];
  if (on) Object.assign(process.env, ENV);
}

beforeEach(() => {
  resetLimits();
  sent = [];
  setEnv(true);
  globalThis.fetch = async (url, init) => {
    assert.equal(url, 'https://api.resend.com/emails');
    sent.push(JSON.parse(init.body));
    return { ok: true, status: 200, text: async () => '' };
  };
});

const FORM = { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' };

const call = async (handler, body, { method = 'POST', ip = '203.0.113.7', headers = FORM } = {}) => {
  const res = {
    statusCode: 0,
    headers: {},
    body: null,
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(c) {
      this.statusCode = c;
      return this;
    },
    json(b) {
      this.body = b;
      return this;
    },
  };
  await handler({ method, body, headers: { 'x-forwarded-for': ip, ...headers } }, res);
  return res;
};

const EMAIL = 'client@exemple.be';
const codeFromMail = (m) => m.text.match(/code de vérification : (\d{6})/)[1];

async function verifiedProof(email = EMAIL) {
  const r = await call(otp, { action: 'send', email });
  const code = codeFromMail(sent.at(-1));
  const v = await call(otp, { action: 'verify', email, code, token: r.body.token });
  return v.body.proof;
}

const LEAD = {
  projectType: 'Toiture',
  propertyType: 'Maison',
  description: 'Toiture en tuiles à refaire, infiltrations dans les combles.',
  postalCode: '1030',
  commune: 'Schaerbeek',
  timeline: 'Dans les 3 mois',
  budget: '',
  firstName: 'Camille',
  lastName: 'Dupont',
  email: EMAIL,
  phone: '',
  contactPref: 'email',
  consent: true,
};

const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex').toString('base64');

test('otp: sans configuration, 503 avec un code lisible par le formulaire', async () => {
  setEnv(false);
  const r = await call(otp, { action: 'send', email: EMAIL });
  assert.equal(r.statusCode, 503);
  assert.equal(r.body.code, 'email_unconfigured');
});

test('otp: refuse une adresse mal formée et les méthodes autres que POST', async () => {
  assert.equal((await call(otp, { action: 'send', email: 'pas-une-adresse' })).statusCode, 422);
  assert.equal((await call(otp, {}, { method: 'GET' })).statusCode, 405);
});

test('otp: envoie un code à 6 chiffres que le jeton ne révèle pas', async () => {
  const r = await call(otp, { action: 'send', email: EMAIL });
  assert.equal(r.statusCode, 200);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].to, [EMAIL]);
  const code = codeFromMail(sent[0]);
  assert.match(code, /^\d{6}$/);
  const payload = Buffer.from(r.body.token.split('.')[0], 'base64url').toString();
  assert.ok(!payload.includes(code), 'le code ne doit pas voyager dans le jeton');
});

test('otp: bon code → preuve ; mauvais code, jeton modifié ou autre adresse → refus', async () => {
  const r = await call(otp, { action: 'send', email: EMAIL });
  const code = codeFromMail(sent[0]);
  const wrong = code === '000000' ? '111111' : '000000';
  assert.equal((await call(otp, { action: 'verify', email: EMAIL, code: wrong, token: r.body.token })).statusCode, 400);
  const tampered = r.body.token.replace(/.$/, (c) => (c === 'A' ? 'B' : 'A'));
  assert.equal((await call(otp, { action: 'verify', email: EMAIL, code, token: tampered })).statusCode, 400);
  assert.equal((await call(otp, { action: 'verify', email: 'autre@exemple.be', code, token: r.body.token })).statusCode, 400);
  const ok = await call(otp, { action: 'verify', email: EMAIL, code, token: r.body.token });
  assert.equal(ok.statusCode, 200);
  assert.ok(ok.body.proof);
});

test('otp: un code expiré est refusé', async () => {
  const token = seal(ENV.OTP_SECRET, { t: 'otp', e: EMAIL, d: 'x', s: 'y', x: Date.now() - 1 });
  const r = await call(otp, { action: 'verify', email: EMAIL, code: '123456', token });
  assert.equal(r.statusCode, 410);
});

test('otp: limite les envois vers une même adresse et les essais par IP', async () => {
  for (let i = 0; i < 3; i++) assert.equal((await call(otp, { action: 'send', email: EMAIL }, { ip: `198.51.100.${i}` })).statusCode, 200);
  assert.equal((await call(otp, { action: 'send', email: EMAIL }, { ip: '198.51.100.9' })).statusCode, 429);
  resetLimits();
  const r = await call(otp, { action: 'send', email: EMAIL });
  let last;
  for (let i = 0; i < 11; i++) last = await call(otp, { action: 'verify', email: EMAIL, code: '999999', token: r.body.token });
  assert.equal(last.statusCode, 429);
});

test('lead: sans preuve de vérification, la demande est refusée', async () => {
  const r = await call(lead, { ...LEAD, proof: 'faux.jeton' });
  assert.equal(r.statusCode, 401);
  assert.equal(sent.length, 0);
});

test('lead: une preuve pour une autre adresse ne vaut pas', async () => {
  const proof = await verifiedProof('autre@exemple.be');
  sent = [];
  const r = await call(lead, { ...LEAD, proof });
  assert.equal(r.statusCode, 401);
});

test('lead: demande valide → notification + accusé de réception', async () => {
  const proof = await verifiedProof();
  sent = [];
  const r = await call(lead, { ...LEAD, proof, files: [{ name: 'toit.png', type: 'image/png', data: PNG }] });
  assert.equal(r.statusCode, 200);
  assert.equal(sent.length, 2);
  const [notif, ack] = sent;
  assert.deepEqual(notif.to, [ENV.LEAD_TO_EMAIL]);
  assert.equal(notif.reply_to, EMAIL);
  assert.equal(notif.attachments.length, 1);
  assert.equal(notif.attachments[0].filename, 'toit.png');
  assert.match(notif.text, /Toiture/);
  assert.deepEqual(ack.to, [EMAIL]);
  assert.match(ack.text, /Camille/);
  assert.ok(!('attachments' in ack), 'le prospect ne reçoit pas ses fichiers en retour');
});

test('configuration: sans LEAD_TO_EMAIL ou avec une clé courte, rien ne part', () => {
  assert.equal(mailConfig({ ...ENV, LEAD_TO_EMAIL: '' }).ready, false);
  assert.equal(mailConfig({ ...ENV, OTP_SECRET: 'x'.repeat(16) }).ready, false);
  assert.equal(mailConfig(ENV).ready, true);
});

test('origine: un envoi depuis un autre site ou hors JSON est refusé', async () => {
  const plain = { 'content-type': 'text/plain' };
  const cross = { 'content-type': 'application/json', 'sec-fetch-site': 'cross-site' };
  assert.equal((await call(otp, { action: 'send', email: EMAIL }, { headers: plain })).statusCode, 403);
  assert.equal((await call(otp, { action: 'send', email: EMAIL }, { headers: cross })).statusCode, 403);
  assert.equal((await call(lead, LEAD, { headers: cross })).statusCode, 403);
  assert.equal(sent.length, 0);
});

test('limites: variantes d’une même boîte comptées ensemble ; compteur borné', async () => {
  assert.equal(mailboxKey('V.I+1@Gmail.com'), 'vi@gmail.com');
  assert.equal(mailboxKey('v.i+2@googlemail.com'), 'vi@gmail.com');
  assert.equal(mailboxKey('a.b+x@exemple.be'), 'a.b@exemple.be');
  for (let i = 0; i < 3; i++)
    assert.equal((await call(otp, { action: 'send', email: `v.i+${i}@gmail.com` }, { ip: `198.51.100.${i}` })).statusCode, 200);
  assert.equal((await call(otp, { action: 'send', email: 'vi@gmail.com' }, { ip: '198.51.100.9' })).statusCode, 429);
  for (let i = 0; i < 1000; i++) limited('k', 2, 60_000);
  assert.equal(limited('k', 2, 60_000), true);
});

test('lead: un jeton de code ne vaut pas preuve ; deux demandes par heure et par adresse', async () => {
  const r = await call(otp, { action: 'send', email: EMAIL });
  assert.equal((await call(lead, { ...LEAD, proof: r.body.token })).statusCode, 401);
  const proof = await verifiedProof();
  sent = [];
  assert.equal((await call(lead, { ...LEAD, proof }, { ip: '192.0.2.1' })).statusCode, 200);
  assert.equal((await call(lead, { ...LEAD, proof }, { ip: '192.0.2.2' })).statusCode, 200);
  assert.equal((await call(lead, { ...LEAD, proof }, { ip: '192.0.2.3' })).statusCode, 429);
});

test('lead: champs hors liste blanche → 422 avec le détail', async () => {
  const proof = await verifiedProof();
  const r = await call(lead, { ...LEAD, proof, projectType: 'Cuisine', postalCode: '75001' });
  assert.equal(r.statusCode, 422);
  assert.ok(r.body.fields.projectType);
  assert.ok(r.body.fields.postalCode);
});

test('lead: un faux fichier image est refusé sur son contenu', async () => {
  const proof = await verifiedProof();
  const fake = Buffer.from('<script>alert(1)</script>').toString('base64');
  const r = await call(lead, { ...LEAD, proof, files: [{ name: 'photo.png', type: 'image/png', data: fake }] });
  assert.equal(r.statusCode, 422);
  assert.equal(r.body.code, 'files');
});

test('lead: le champ piège rempli ne déclenche aucun envoi', async () => {
  const r = await call(lead, { ...LEAD, company: 'robot' });
  assert.equal(r.statusCode, 200);
  assert.equal(sent.length, 0);
});

test('lead: si Resend refuse la notification, la demande échoue (502)', async () => {
  const proof = await verifiedProof();
  globalThis.fetch = async () => ({ ok: false, status: 500, text: async () => '' });
  const r = await call(lead, { ...LEAD, proof });
  assert.equal(r.statusCode, 502);
});

test('pièces jointes: nom nettoyé, extension tirée du contenu, plafond total', () => {
  const ok = checkAttachments([{ name: '../../etc/pass wd.exe', type: 'image/png', data: PNG }]);
  assert.equal(ok.files[0].filename, 'etc-pass-wd.png'); // ni chemin, ni extension d'origine
  const big = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(900 * 1024), Buffer.from('\n%%EOF\n')]).toString('base64');
  const r = checkAttachments([1, 2, 3, 4].map(() => ({ name: 'plan.pdf', data: big })));
  assert.match(r.error, /3 Mo/);
});

test('validation partagée: téléphone exigé seulement pour un rappel par téléphone ou WhatsApp', () => {
  assert.deepEqual(validateQuote(LEAD), {});
  assert.ok(validateQuote({ ...LEAD, contactPref: 'whatsapp' }).phone);
  assert.deepEqual(validateQuote({ ...LEAD, contactPref: 'phone', phone: '0477 12 34 56' }), {});
  assert.ok(validateQuote({ ...LEAD, description: 'trop court' }).description);
});

test('pièces jointes: faux PDF et faux MP4 refusés, octets réencodés', () => {
  const b64 = (s) => Buffer.from(s, 'latin1').toString('base64');
  assert.ok(checkAttachments([{ name: 'a.pdf', data: b64('%PDF-<html><script>x</script></html>') }]).error);
  assert.ok(checkAttachments([{ name: 'a.mp4', data: b64('AAAAftyp<html><script>x</script></html>') }]).error);
  const mp4 = Buffer.concat([Buffer.from([0, 0, 0, 24]), Buffer.from('ftypisom'), Buffer.alloc(40)]);
  assert.equal(checkAttachments([{ name: 'v.mp4', data: mp4.toString('base64') }]).files[0].filename, 'v.mp4');
  const ok = checkAttachments([{ name: 'p.pdf', data: b64('%PDF-1.4\n1 0 obj\n%%EOF\n') }]);
  assert.equal(ok.files[0].content, b64('%PDF-1.4\n1 0 obj\n%%EOF\n'));
});
