/**
 * Typographie française : espace insécable avant « : ; ? ! » et après « « ».
 * Ne touche que les chaînes de caractères et les lignes de texte JSX, jamais
 * le code. Relancer après une modification de textes :
 *   node scripts/fr-typo.mjs            (écrit)
 *   node scripts/fr-typo.mjs --check    (échoue si un texte n'est pas corrigé)
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const NBSP = ' ';
const fix = (t) =>
  t
    .replace(/(?<=[\p{L}\p{N}’»)\]]) ([:;?!])(?=[\s'"`)]|$)/gu, `${NBSP}$1`)
    .replace(/« /g, `«${NBSP}`)
    .replace(/ »/g, `${NBSP}»`);

/* Chaînes sur une ligne : '…', "…", `…` (sans interpolation multi-ligne). */
const STRING = /'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\\n]|\\.)*`/g;
/* Ligne de texte JSX : commence par une lettre, sans syntaxe de code. */
const isJsxText = (line) => /^\s+[\p{L}«(]/u.test(line) && !/[=;{}<>]|=>|\bimport\b|\bexport\b|\breturn\b/.test(line);

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(jsx?|mjs)$/.test(f)) out.push(p);
  }
  return out;
}

const check = process.argv.includes('--check');
let changed = 0;
for (const file of walk('src')) {
  const src = readFileSync(file, 'utf8');
  const jsx = file.endsWith('.jsx');
  const next = src
    .split('\n')
    .map((line) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return line; // commentaires
      if (jsx && isJsxText(line)) return fix(line);
      return line.replace(STRING, (s) => (/^['"]\S*['"]$/.test(s) ? s : fix(s)));
    })
    .join('\n');
  if (next !== src) {
    changed += 1;
    if (check) console.error(`[fr-typo] à corriger : ${file}`);
    else writeFileSync(file, next);
  }
}
if (check && changed) process.exit(1);
console.log(`[fr-typo] ${changed} fichier(s) ${check ? 'à corriger' : 'corrigé(s)'}`);
