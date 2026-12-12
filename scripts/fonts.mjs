/**
 * Satoshi (Indian Type Foundry, Fontshare) : récupérée à chaque build, jamais
 * commitée. La licence ITF FFL autorise l'auto-hébergement sur notre site mais
 * interdit de publier le fichier dans un dépôt public (§ 02) - ce dépôt l'est.
 * Le fichier atterrit dans public/fonts/ (ignoré par Git) et Vite le sert.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const OUT = new URL('../public/fonts/satoshi-variable.woff2', import.meta.url);
const CSS = 'https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap'; // @1 = variable 300-900

if (existsSync(OUT)) process.exit(0);

try {
  const css = await (await fetch(CSS)).text();
  const url = css.match(/url\('([^']+\.woff2)'\)/)?.[1];
  if (!url) throw new Error('aucune URL woff2 dans la réponse Fontshare');
  const res = await fetch(url.startsWith('//') ? `https:${url}` : url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  // Un woff2 commence par la signature « wOF2 ».
  if (buf.subarray(0, 4).toString() !== 'wOF2') throw new Error('fichier reçu qui n’est pas un woff2');
  mkdirSync(new URL('.', OUT), { recursive: true });
  writeFileSync(OUT, buf);
  console.log(`Satoshi : ${(buf.length / 1024).toFixed(0)} Ko -> public/fonts/`);
} catch (e) {
  // shortcut: si Fontshare ne répond pas, le site part avec la police de repli (system-ui) ; relancer le déploiement.
  console.warn(`\n⚠ Satoshi non récupérée (${e.message}) : police de repli utilisée.\n`);
}
