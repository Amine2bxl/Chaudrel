/**
 * Génère les variantes de largeur des photos, une fois pour toutes.
 *
 * Sans elles, un téléphone de 375 px télécharge le fichier prévu pour un écran
 * de bureau : 1400 px de large pour en afficher 375. Le navigateur choisit
 * ensuite tout seul, via `srcset`, la variante qui correspond à sa largeur ET
 * à sa densité de pixels.
 *
 * Idempotent : une variante déjà présente et plus récente que sa source est
 * conservée. Relancer après avoir ajouté une photo.
 *
 *   node scripts/responsive-images.mjs
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { resolve, join, parse } from 'node:path';

const dir = resolve(process.cwd(), 'public/photos');

/* Téléphone, tablette / demi-écran, écran large, puis trois paliers pour les
   écrans haute densité (une photo à 64 % d'un Mac de 1440 px en demande
   1 840 ; une pleine largeur 4K, 3 840). Une source plus étroite qu'un palier
   ne le reçoit pas (D-046). La source elle-même (3 840 px de grand côté
   depuis D-054) sert de dernier palier. */
const WIDTHS = [480, 800, 1200, 1600, 2400, 3200];
const VARIANT = new RegExp(`-(${WIDTHS.join('|')})$`);

/** Vrai si la commande existe sur cette machine (sips et cwebp : macOS ; identify et convert : ImageMagick). */
function has(cmd) {
  try {
    execFileSync('sh', ['-c', `command -v ${cmd}`], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}
const SIPS = has('sips');
const CWEBP = has('cwebp');

/** Largeur d'une image, en pixels. */
function widthOf(file) {
  if (SIPS) {
    const out = execFileSync('sips', ['-g', 'pixelWidth', file], { encoding: 'utf8' });
    return Number(out.match(/pixelWidth:\s*(\d+)/)?.[1] ?? 0);
  }
  return Number(execFileSync('identify', ['-format', '%w', file], { encoding: 'utf8' }));
}

/** Variante de largeur `w`, qualité 80. */
function encode(source, w, out) {
  if (CWEBP) execFileSync('cwebp', ['-q', '80', '-resize', String(w), '0', source, '-o', out], { stdio: 'ignore' });
  else execFileSync('convert', [source, '-resize', `${w}x`, '-quality', '80', out], { stdio: 'ignore' });
}

let made = 0;
let kept = 0;
let failed = null;
const manifest = {};

for (const name of readdirSync(dir)) {
  const { ext, name: base } = parse(name);
  // On ne repart jamais d'une variante : elle a déjà perdu des pixels.
  // Seuls les suffixes de largeur comptent : `pf-1` est une source, pas une variante.
  if (ext !== '.webp' || VARIANT.test(base)) continue;

  const source = join(dir, name);
  const sourceTime = statSync(source).mtimeMs;
  const full = widthOf(source);

  for (const w of WIDTHS) {
    // Agrandir une image ne crée pas de détail : on s'arrête à sa largeur.
    if (w >= full) continue;

    const out = join(dir, `${base}-${w}.webp`);
    if (existsSync(out) && statSync(out).mtimeMs >= sourceTime) {
      kept += 1;
      continue;
    }

    // -q 80 : le palier au-delà duquel l'œil ne distingue plus rien sur une
    // photo de chantier, et en deçà duquel les aplats se marbrent.
    try {
      encode(source, w, out);
      made += 1;
    } catch (err) {
      // Un encodeur absent ou cassé ne doit pas faire échouer le build : on
      // note l'échec, le manifeste reste partiel, et `srcset` s'abstient.
      failed = err.message.split('\n')[0];
    }
  }
}

/* Deuxième passe : on n'inscrit au manifeste que des fichiers qui existent
   vraiment. Une largeur annoncée mais absente produirait un 404 sur le
   téléphone de quelqu'un — c'est pire que pas de `srcset` du tout. */
for (const name of readdirSync(dir)) {
  const { ext, name: base } = parse(name);
  if (ext !== '.webp' || VARIANT.test(base)) continue;
  const widths = WIDTHS.filter((w) => existsSync(join(dir, `${base}-${w}.webp`)));
  // Dernière entrée : la largeur de la source, servie telle quelle (D-054).
  // Sans elle, `srcset` plafonnait au dernier palier (800 px pour une photo
  // de 1 200) et les écrans Retina recevaient une image floue.
  if (widths.length) manifest[`/photos/${base}.webp`] = [...widths, widthOf(join(dir, name))];
}

writeFileSync(
  resolve(process.cwd(), 'src/data/image-variants.json'),
  `${JSON.stringify(manifest, null, 2)}\n`
);

console.log(`[images] ${made} variantes générées, ${kept} déjà à jour, ${Object.keys(manifest).length} photos dans le manifeste`);
if (failed) {
  console.warn(`[images] encodeur indisponible — ${failed}`);
  console.warn('[images] réparer avec : brew reinstall webp libtiff (macOS) ou installer ImageMagick');
}
