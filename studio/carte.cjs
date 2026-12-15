/**
 * Carte de visite Chaudrel — recto / verso, 85 × 55 mm + 3 mm de fonds perdus
 * (soit 91 × 61 mm), avec traits de coupe et TrimBox / BleedBox dans le PDF.
 *
 *   node studio/carte.cjs marque        (depuis la racine du dépôt)
 *
 * Lit `marque.json` et les SVG de `logo/`, puis écrit dans `carte-de-visite/` :
 *   carte-de-visite-chaudrel.pdf   le PDF d'impression (2 pages, fonds perdus)
 *   recto.png / verso.png          les aperçus (zone de coupe seule)
 *   qr-devis-carte*.svg / .png     le QR vers /devis?utm_source=carte
 *
 * Nécessite Playwright + Chromium et une connexion internet pour les polices
 * Google (Prata, Albert Sans). Le contact imprimé est `carte.contact` dans
 * marque.json s'il est renseigné, sinon le premier contact.
 */
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');
const { chromium } = require('playwright');
const { PDFDocument } = require('pdf-lib');

const ROOT = path.resolve(process.argv[2] || 'marque');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const M = JSON.parse(read('marque.json'));
const C = M.couleurs;
const T = M.polices.titre;
const S = M.polices.texte;
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const gf = (f) => f.replace(/ /g, '+');
const FONTS = `<link href="https://fonts.googleapis.com/css2?family=${gf(S)}:wght@400;500;600&family=${gf(T)}&display=block" rel="stylesheet">`;

const OUT = path.join(ROOT, 'carte-de-visite');
fs.mkdirSync(OUT, { recursive: true });

/* Logo crème / bronze du main : lettres crème, porte bronze. */
const LOGO = read(`logo/${M.slug}-logo-cream.svg`);
const MONO = read(`logo/${M.slug}-monogram-cream.svg`);

/* Contact imprimé : Matteo (seul contact du site) si `carte.contact` le nomme. */
const CONTACT = M.contacts.find((c) => c.nom === M.carte?.contact) || M.contacts[0];

/* Destination du QR : le devis du site, avec la source « carte » pour mesurer. */
const url = `https://${M.domaine}/devis?utm_source=carte`;

const mm = 72 / 25.4;
const W = 91;
const H = 61;
const B = 3; // fonds perdus
const TRIM_W = W - 2 * B; // 85 mm
const TRIM_H = H - 2 * B; // 55 mm

const ICON = (d) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  phone: ICON('<path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>'),
  mail: ICON('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>'),
  pin: ICON('<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>'),
  globe: ICON('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
};

/* Traits de coupe : 8 repères fins dans les fonds perdus, aux angles de la zone de coupe. */
const cropMarks = () => {
  const t = 0.16;
  const a = 0.1; // départ au bord de la page
  const b = B - 0.85; // fin avant la zone de coupe
  const len = b - a;
  const bar = (style) => `<i style="${style}"></i>`;
  let s = '';
  for (const x of [B, W - B]) {
    // vertical : au-dessus et en dessous de la zone de coupe
    s += bar(`left:${x - t / 2}mm;top:${a}mm;width:${t}mm;height:${len}mm`);
    s += bar(`left:${x - t / 2}mm;top:${H - b}mm;width:${t}mm;height:${len}mm`);
  }
  for (const y of [B, H - B]) {
    // horizontal : à gauche et à droite de la zone de coupe
    s += bar(`left:${a}mm;top:${y - t / 2}mm;width:${len}mm;height:${t}mm`);
    s += bar(`left:${W - b}mm;top:${y - t / 2}mm;width:${len}mm;height:${t}mm`);
  }
  return s;
};

const pageHtml = (qrSvg) => `<!doctype html><html lang="fr"><head><meta charset="utf-8">${FONTS}
<style>
@page{size:${W}mm ${H}mm;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}mm;background:#110E0C;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.sheet{position:relative;width:${W}mm;height:${H}mm;overflow:hidden;break-after:page;page-break-after:always;
  color:${C.creme};font-family:'${S}',sans-serif;
  background:
    radial-gradient(56mm 42mm at 50% 34%,rgba(174,138,86,.20),rgba(174,138,86,.05) 56%,transparent 76%),
    linear-gradient(158deg,#231B16 0%,${C.nuit} 52%,#110E0C 100%)}
.sheet:last-child{break-after:auto;page-break-after:auto}
.sheet::after{content:'';position:absolute;inset:0;background:
  radial-gradient(110mm 70mm at 50% 120%,rgba(0,0,0,.5),transparent 65%);pointer-events:none}
.glow{position:absolute;left:50%;top:-9mm;width:46mm;height:2mm;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(205,174,126,.55),transparent);opacity:.5;pointer-events:none}
.grain{position:absolute;inset:0;opacity:.022;pointer-events:none;
  background-image:radial-gradient(rgba(255,255,255,.6) .12mm,transparent .13mm);background-size:.45mm .45mm}
.trim{position:absolute;left:${B}mm;top:${B}mm;width:${TRIM_W}mm;height:${TRIM_H}mm}
.frame{position:absolute;left:3.7mm;top:3.7mm;right:3.7mm;bottom:3.7mm;border:.22mm solid rgba(205,174,126,.34);pointer-events:none}
.frame::before,.frame::after{content:'';position:absolute;width:1.8mm;height:1.8mm;border:.22mm solid ${C.bronzeClair};transform:rotate(45deg);background:${C.nuit}}
.frame::before{left:-1mm;top:-1mm}.frame::after{right:-1mm;bottom:-1mm}
.marks i{position:absolute;background:rgba(205,174,126,.8);display:block}

/* ---------- Recto ---------- */
.recto{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 8mm}
.logo{width:40mm}.logo svg{width:100%;height:auto;display:block}
.tagline{font:500 5.5pt '${S}';letter-spacing:.27em;text-transform:uppercase;color:${C.bronzeClair};margin-top:3.4mm}
.orn{display:flex;align-items:center;gap:1.4mm;margin-top:3mm}
.orn i{display:block;width:9mm;height:.18mm;background:linear-gradient(90deg,transparent,${C.bronze})}
.orn i:last-child{background:linear-gradient(90deg,${C.bronze},transparent)}
.orn b{display:block;width:1.1mm;height:1.1mm;border:.18mm solid ${C.bronzeClair};transform:rotate(45deg)}

/* ---------- Verso ---------- */
.verso{position:absolute;left:5.6mm;right:5.6mm;top:5mm;bottom:5mm;display:flex;gap:4.2mm}
.colL{flex:1;display:flex;flex-direction:column;justify-content:space-between;min-width:0}
.logo-small{width:22.5mm}.logo-small svg{width:100%;height:auto;display:block}
.contacts{list-style:none;display:flex;flex-direction:column;gap:1.55mm}
.contacts li{display:flex;align-items:flex-start;gap:1.7mm;font:500 6.3pt/1.42 '${S}';color:${C.creme};letter-spacing:.01em}
.contacts .ico{width:2.5mm;height:2.5mm;flex:none;color:${C.bronzeClair};margin-top:.15mm}
.contacts li span{display:block;min-width:0}
.divider{width:.2mm;flex:none;background:linear-gradient(180deg,transparent,rgba(205,174,126,.42) 18%,rgba(205,174,126,.42) 82%,transparent)}
.colR{width:23.4mm;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.qr-tile{width:23.4mm;height:23.4mm;padding:2mm;border-radius:1.7mm;background:${C.cremeLogo};
  border:.22mm solid rgba(205,174,126,.75);outline:.45mm solid rgba(0,0,0,.28);outline-offset:.3mm}
.qr-tile svg{width:100%;height:100%;display:block}
.qr-t{font:600 5.3pt '${S}';letter-spacing:.2em;text-transform:uppercase;color:${C.bronzeClair};margin-top:2.6mm}
.qr-s{font:400 4.8pt/1.4 '${S}';color:rgba(234,224,211,.66);margin-top:.7mm;max-width:26mm;text-wrap:balance}
</style></head><body>
<section class="sheet">
  <div class="glow"></div><div class="grain"></div>
  <div class="trim">
    <div class="frame"></div>
    <div class="recto">
      <div class="logo">${LOGO}</div>
      <p class="tagline">Transformer un espace. Créer un lieu.</p>
      <div class="orn"><i></i><b></b><i></i></div>
    </div>
  </div>
  <div class="marks">${cropMarks()}</div>
</section>
<section class="sheet">
  <div class="glow"></div><div class="grain"></div>
  <div class="trim">
    <div class="frame"></div>
    <div class="verso">
      <div class="colL">
        <div class="logo-small">${LOGO}</div>
        <ul class="contacts">
          <li>${ICONS.phone}<span>${esc(CONTACT.tel)}</span></li>
          <li>${ICONS.mail}<span>${esc(M.email)}</span></li>
          <li>${ICONS.pin}<span>${M.adresse.map(esc).join('<br>')}</span></li>
          <li>${ICONS.globe}<span>${esc(M.domaine)}</span></li>
        </ul>
      </div>
      <div class="divider"></div>
      <div class="colR">
        <div class="qr-tile">${qrSvg}</div>
        <p class="qr-t">Devis gratuit</p>
        <p class="qr-s">Scannez pour décrire votre projet.</p>
      </div>
    </div>
  </div>
  <div class="marks">${cropMarks()}</div>
</section>
</body></html>`;

async function main() {
  /* QR : modules encre sur fond transparent ; la tuile crème du verso fournit le fond. */
  const qrSvg = await QRCode.toString(url, {
    type: 'svg',
    margin: 0,
    errorCorrectionLevel: 'Q',
    color: { dark: C.nuit, light: '#00000000' },
  });

  /* Fichiers QR autonomes (pour impression, signature, réseaux). */
  const qrOpts = { errorCorrectionLevel: 'Q', margin: 2 };
  fs.writeFileSync(path.join(OUT, 'qr-devis-carte.svg'), await QRCode.toString(url, { ...qrOpts, type: 'svg', color: { dark: C.nuit, light: '#FFFFFF' } }));
  await QRCode.toFile(path.join(OUT, 'qr-devis-carte.png'), url, { ...qrOpts, width: 660, color: { dark: C.nuit, light: '#FFFFFF' } });
  fs.writeFileSync(path.join(OUT, 'qr-devis-carte-or.svg'), await QRCode.toString(url, { ...qrOpts, type: 'svg', color: { dark: C.or, light: '#00000000' } }));
  await QRCode.toFile(path.join(OUT, 'qr-devis-carte-or-transparent.png'), url, { ...qrOpts, width: 1200, color: { dark: C.or, light: '#00000000' } });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 420, height: 300 }, deviceScaleFactor: 4 });
  await page.setContent(pageHtml(qrSvg), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  /* PDF d'impression : 2 pages 91 × 61 mm, puis TrimBox / BleedBox à 85 × 55 mm. */
  const raw = await page.pdf({ width: `${W}mm`, height: `${H}mm`, printBackground: true, preferCSSPageSize: true });
  const pdf = await PDFDocument.load(raw);
  pdf.setTitle('Chaudrel Rénovation — Carte de visite');
  pdf.setAuthor(M.nom);
  pdf.setSubject(`Carte de visite ${TRIM_W} × ${TRIM_H} mm, fonds perdus ${B} mm`);
  pdf.setCreator('studio/carte.cjs');
  for (const p of pdf.getPages()) {
    p.setMediaBox(0, 0, W * mm, H * mm);
    p.setBleedBox(0, 0, W * mm, H * mm);
    p.setTrimBox(B * mm, B * mm, TRIM_W * mm, TRIM_H * mm);
    p.setCropBox(0, 0, W * mm, H * mm);
  }
  fs.writeFileSync(path.join(OUT, 'carte-de-visite-chaudrel.pdf'), await pdf.save());

  /* Aperçus : uniquement la zone de coupe (sans fonds perdus ni traits de coupe). */
  const trims = page.locator('.trim');
  await trims.nth(0).screenshot({ path: path.join(OUT, 'recto.png') });
  await trims.nth(1).screenshot({ path: path.join(OUT, 'verso.png') });

  await browser.close();
  console.log(`carte   ${path.relative(process.cwd(), path.join(OUT, 'carte-de-visite-chaudrel.pdf'))}  (${TRIM_W}×${TRIM_H} mm + ${B} mm de fonds perdus, 2 pages)`);
  console.log(`aperçus ${path.relative(process.cwd(), path.join(OUT, 'recto.png'))}, ${path.relative(process.cwd(), path.join(OUT, 'verso.png'))}`);
  console.log(`QR      ${url}`);
  console.log(`contact ${CONTACT.nom} — ${CONTACT.tel}`);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
