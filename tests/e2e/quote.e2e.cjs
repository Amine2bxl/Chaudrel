/**
 * Parcours de devis de bout en bout, dans Chromium.
 *
 * Prérequis : `npm run build`, puis `MOCK_EMAIL=1 node scripts/serve-local.mjs`
 * (e-mails simulés écrits dans .local/mails.json), et Playwright installé.
 * Lancer : node tests/e2e/quote.e2e.cjs [url] [largeur]
 */
const { chromium } = require('playwright');
const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');

const BASE = process.argv[2] || 'http://localhost:4174';
const WIDTH = Number(process.argv[3] || 1280);
const mails = () => JSON.parse(readFileSync('.local/mails.json', 'utf8'));
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64'
);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 }, isMobile: WIDTH < 500, hasTouch: WIDTH < 500 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  // Le 400 du mauvais code est voulu : le navigateur le journalise, ce n'est pas une erreur du site.
  page.on('console', (m) => m.type() === 'error' && !/status of 400/.test(m.text()) && errors.push(m.text()));
  const before = mails().length;
  const step = async (label) => console.log(`  ✓ ${label}`);

  await page.goto(`${BASE}/devis?metier=toiture`, { waitUntil: 'networkidle' });
  assert.ok(await page.getByRole('radio', { name: 'Toiture' }).isChecked(), 'métier présélectionné depuis ?metier=');
  await step('métier présélectionné par ?metier=toiture');

  // Étape 1 : erreurs puis saisie.
  await page.getByRole('button', { name: 'Continuer' }).click();
  await page.getByText('Indiquez le type de bien.').waitFor();
  await step('erreurs de validation affichées (étape 1)');
  await page.getByText('Maison', { exact: true }).click();
  await page.getByLabel('Décrivez votre projet').fill('Toiture en tuiles à refaire, infiltrations au-dessus de la salle de bain.');
  await page.locator('input[type=file]').setInputFiles({ name: 'toit.png', mimeType: 'image/png', buffer: PNG });
  await page.getByText('toit.jpg').waitFor();
  await step('photo ajoutée et allégée en JPEG');
  await page.getByRole('button', { name: 'Continuer' }).click();

  // Étape 2.
  await page.getByLabel('Code postal du chantier').fill('1030');
  await page.getByLabel('Commune').fill('Schaerbeek');
  await page.getByText('Dans les 3 mois').click();
  await page.getByRole('button', { name: 'Continuer' }).click();
  await step('lieu et calendrier');

  // Étape 3 : WhatsApp sans numéro → erreur.
  await page.getByLabel('Prénom').fill('Camille');
  await page.getByLabel('Nom', { exact: true }).fill('Dupont');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('Camille.Dupont@exemple.be');
  await page.getByText('Sur WhatsApp').click();
  await page.locator('#f-consent').check();
  await page.getByRole('button', { name: 'Recevoir mon code' }).click();
  await page.getByText('Indiquez un numéro pour être recontacté').waitFor();
  await page.getByRole('textbox', { name: 'Téléphone' }).fill('0477 12 34 56');
  await page.getByRole('button', { name: 'Recevoir mon code' }).click();
  await page.getByRole('heading', { name: 'Vérifiez votre adresse e-mail' }).waitFor();
  await step('code demandé (téléphone exigé pour WhatsApp)');

  const otpMail = mails().slice(before).find((m) => /code de vérification/.test(m.subject));
  assert.ok(otpMail, 'e-mail de code envoyé');
  assert.deepEqual(otpMail.to, ['camille.dupont@exemple.be']);
  const code = otpMail.text.match(/code de vérification : (\d{6})/)[1];

  // Étape 4 : mauvais code, puis le bon.
  await page.getByLabel('Code de vérification').fill(code === '000000' ? '111111' : '000000');
  await page.getByRole('button', { name: 'Vérifier le code' }).click();
  await page.getByText('Code incorrect').waitFor();
  await page.getByLabel('Code de vérification').fill(code);
  await page.getByRole('button', { name: 'Vérifier le code' }).click();
  await page.getByRole('heading', { name: 'Relisez votre demande' }).waitFor();
  await step('mauvais code refusé, bon code accepté');

  // Récapitulatif modifiable.
  await page.getByRole('button', { name: 'Modifier : Lieu et calendrier' }).click();
  await page.getByLabel('Commune').fill('Schaerbeek (Josaphat)');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await page.locator('form').getByText('1030 Schaerbeek (Josaphat)').waitFor();
  await step('modification depuis le récapitulatif, retour sans nouveau code');

  // Envoi.
  await page.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await page.getByRole('heading', { name: 'Votre demande est envoyée.' }).waitFor();
  const sent = mails().slice(before);
  const notif = sent.find((m) => m.subject.startsWith('Demande de devis'));
  const ack = sent.find((m) => /bien reçue/.test(m.subject));
  assert.ok(notif && ack, 'notification et accusé envoyés');
  assert.equal(notif.reply_to, 'camille.dupont@exemple.be');
  assert.equal(notif.attachments.length, 1);
  assert.match(notif.text, /Schaerbeek \(Josaphat\)/);
  assert.match(notif.text, /0477 12 34 56/);
  assert.match(ack.text, /sur whatsapp/i);
  await step('demande transmise (pièce jointe comprise) et accusé de réception');

  // Le brouillon ne garde pas les coordonnées.
  const draft = await page.evaluate(() => sessionStorage.getItem('chaudrel:devis'));
  assert.equal(draft, null, 'brouillon effacé après envoi');
  assert.deepEqual(errors, [], `erreurs console : ${errors.join(' | ')}`);
  await step('brouillon effacé, aucune erreur console');

  await browser.close();
  console.log(`OK parcours de devis (${WIDTH}px)`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
