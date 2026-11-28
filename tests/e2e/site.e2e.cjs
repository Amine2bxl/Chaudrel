/**
 * Recette de toutes les routes, dans Chromium, à 375, 768 et 1440 px :
 * statut, un seul H1, métadonnées (title, description, canonical, JSON-LD
 * valide), images avec alt et dimensions, aucun débordement horizontal,
 * aucune erreur console, liens internes qui mènent à une page existante,
 * accessibilité (axe-core, WCAG 2.2 AA). Puis les interactions clés :
 * maquette 3D, menu mobile, fenêtre de contact, galerie, filtres.
 *
 * Prérequis : npm run build, puis node scripts/serve-local.mjs (port 4174).
 * Lancer : node tests/e2e/site.e2e.cjs [url]
 */
const { chromium } = require('playwright');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const BASE = process.argv[2] || 'http://localhost:4174';
const AXE = readFileSync(path.join(__dirname, '../../node_modules/axe-core/axe.min.js'), 'utf8');
const sitemap = readFileSync(path.join(__dirname, '../../dist/sitemap.xml'), 'utf8');
const ROUTES = [...sitemap.matchAll(/<loc>https:\/\/chaudrelrenovation\.be([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
ROUTES.push('/liens', '/route-qui-n-existe-pas');
const WIDTHS = [375, 768, 1440];

const problems = [];
const report = (route, w, msg) => problems.push(`${route} @${w}: ${msg}`);

async function audit(page, route, w) {
  const errors = [];
  page.removeAllListeners('console');
  page.removeAllListeners('pageerror');
  const is404 = route.startsWith('/route-');
  // La page introuvable répond 404 : le navigateur le journalise, c'est voulu.
  page.on('console', (m) => m.type() === 'error' && !(is404 && /404/.test(m.text())) && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  const res = await page.goto(BASE + route, { waitUntil: 'networkidle' });
  const expected = route.startsWith('/route-') ? 404 : 200;
  if (res.status() !== expected) report(route, w, `statut ${res.status()}`);
  // Déclenche les apparitions au défilement, puis revient en haut.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  const info = await page.evaluate(() => {
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
      try {
        JSON.parse(s.textContent);
        return true;
      } catch {
        return false;
      }
    });
    return {
      h1: document.querySelectorAll('h1').length,
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content || '',
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      ldOk: ld.every(Boolean),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      imgs: [...document.images]
        .filter((i) => !i.closest('[aria-hidden="true"]'))
        .filter((i) => i.getAttribute('alt') === null || !i.getAttribute('width'))
        .map((i) => i.src),
      links: [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href').split('#')[0].split('?')[0]))],
    };
  });
  if (info.h1 !== 1) report(route, w, `${info.h1} H1`);
  if (!info.title || info.title.length > 70) report(route, w, `title « ${info.title} »`);
  if (!info.desc) report(route, w, 'description absente');
  if (!info.canonical) report(route, w, 'canonical absent');
  if (!info.ldOk) report(route, w, 'JSON-LD invalide');
  if (info.overflow > 1) report(route, w, `débordement horizontal ${info.overflow}px`);
  if (info.imgs.length) report(route, w, `images sans alt ou dimensions : ${info.imgs.join(', ')}`);
  if (errors.length) report(route, w, `console : ${errors.join(' | ')}`);
  return info.links;
}

async function axe(page, route) {
  // Contraste mesuré sur l'état final : apparitions et transitions figées.
  await page.addStyleTag({
    content: '*,*::before,*::after{transition:none!important;animation:none!important}.rv,.rv-veil>img{opacity:1!important;transform:none!important}.rv-veil::after{display:none!important}',
  });
  await page.addScriptTag({ content: AXE });
  const v = await page.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] });
    return r.violations.map((x) => `${x.id} (${x.impact}) ×${x.nodes.length} : ${x.nodes[0].target.join(' ')}`);
  });
  for (const x of v) report(route, 'axe', x);
}

(async () => {
  const browser = await chromium.launch();
  const links = new Set();
  for (const w of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 500 ? 812 : 900 }, isMobile: w < 500, hasTouch: w < 500 });
    const page = await ctx.newPage();
    for (const r of ROUTES) {
      (await audit(page, r, w)).forEach((l) => links.add(l));
      if (w === 1440) await axe(page, r);
    }
    await ctx.close();
  }

  // Liens internes : chaque cible répond 200 (ou redirige dans le site).
  const ctx = await browser.newContext();
  const req = ctx.request;
  for (const l of links) {
    const r = await req.get(BASE + l, { maxRedirects: 0 });
    if (r.status() !== 200) report(l, 'lien', `statut ${r.status()}`);
  }

  // Interactions clés.
  const page = await ctx.newPage();
  const check = async (label, fn) => {
    try {
      await fn();
      console.log(`  ✓ ${label}`);
    } catch (e) {
      report('interaction', label, e.message.split('\n')[0]);
    }
  };
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/services`, { waitUntil: 'networkidle' });
  await check('maquette : la liste choisit un métier et la fiche suit', async () => {
    await page.getByRole('button', { name: 'Toiture', exact: true }).click();
    await page.locator('#trade-panel').getByRole('heading', { name: 'Toiture' }).waitFor();
    if (!(await page.locator('.h3-face.is-lit').count())) throw new Error('aucune partie allumée');
  });
  await check('maquette : un clic sur la piscine choisit le métier Piscine', async () => {
    await page.getByRole('button', { name: 'Vue d’ensemble' }).click();
    await page.waitForTimeout(1100);
    const pool = page.locator('.h3-pool').first();
    const box = await pool.boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await page.locator('#trade-panel').getByRole('heading', { name: 'Piscine' }).waitFor();
  });
  await check('maquette : lien direct /services#facade', async () => {
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    await page.goto(`${BASE}/services#facade`, { waitUntil: 'networkidle' });
    await page.locator('#trade-panel').getByRole('heading', { name: 'Façade' }).waitFor();
  });
  await check('réalisations : filtre par métier', async () => {
    await page.goto(`${BASE}/realisations`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Toiture' }).click();
    await page.getByText(/^1 chantier/).waitFor();
  });
  await check('galerie : ouverture, flèche, fermeture par Échap', async () => {
    await page.goto(`${BASE}/realisations/chassis-et-volets`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Agrandir la photo/ }).first().click();
    await page.locator('dialog.lightbox[open]').waitFor();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Escape');
    await page.locator('dialog.lightbox[open]').waitFor({ state: 'detached' });
  });
  await check('fenêtre de contact : ouverture et fermeture', async () => {
    await page.getByRole('button', { name: /Nous joindre/ }).first().click();
    const dialog = page.locator('[role="dialog"][aria-labelledby="contact-dialog-title"]');
    await dialog.waitFor();
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
  });
  await check('menu mobile : ouverture et navigation', async () => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
    await page.locator('#mobile-menu').getByRole('link', { name: 'Notre méthode' }).click();
    await page.waitForURL('**/methode');
  });

  await browser.close();
  console.log(`${ROUTES.length} routes × ${WIDTHS.length} largeurs, ${links.size} liens internes.`);
  if (problems.length) {
    console.log(`\n${problems.length} problème(s) :\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
  console.log('OK recette du site');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
