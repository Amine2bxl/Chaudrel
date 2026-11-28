/**
 * Serveur de recette local : sert dist/ comme Vercel (URL propres, 404.html)
 * et exécute les fonctions /api/* du dépôt.
 *
 *   npm run build && node scripts/serve-local.mjs            → http://localhost:4174
 *   MOCK_EMAIL=1 node scripts/serve-local.mjs                → e-mails simulés
 *
 * Avec MOCK_EMAIL=1, aucun e-mail ne part : les envois vers Resend sont
 * interceptés et écrits dans MAIL_LOG (par défaut .local/mails.json), ce qui
 * permet aux tests de bout en bout de lire le code de vérification.
 * Outil de recette uniquement : jamais déployé.
 */
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';

const root = resolve('dist');
const port = Number(process.env.PORT || 4174);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

if (process.env.MOCK_EMAIL === '1') {
  process.env.RESEND_API_KEY ||= 're_local_mock';
  process.env.LEAD_FROM_EMAIL ||= 'site@chaudrelrenovation.be';
  process.env.LEAD_TO_EMAIL ||= 'devis@chaudrelrenovation.be';
  process.env.OTP_SECRET ||= 'local-recette-secret-0123456789abcdef';
  const log = resolve(process.env.MAIL_LOG || '.local/mails.json');
  mkdirSync(resolve(log, '..'), { recursive: true });
  writeFileSync(log, '[]');
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (String(url).startsWith('https://api.resend.com/')) {
      const mails = JSON.parse(readFileSync(log, 'utf8'));
      const m = JSON.parse(init.body);
      mails.push({ ...m, attachments: (m.attachments || []).map((a) => ({ filename: a.filename, bytes: a.content.length })) });
      writeFileSync(log, JSON.stringify(mails, null, 2));
      return new Response('{"id":"mock"}', { status: 200, headers: { 'content-type': 'application/json' } });
    }
    return realFetch(url, init);
  };
}

const handlers = {
  '/api/otp': (await import('../api/otp.js')).default,
  '/api/lead': (await import('../api/lead.js')).default,
};

function adapt(res) {
  res.status = (c) => {
    res.statusCode = c;
    return res;
  };
  res.json = (b) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(b));
    return res;
  };
  return res;
}

function file(path) {
  const p = normalize(join(root, path));
  if (p !== root && !p.startsWith(root + sep)) return null;
  for (const c of [p, join(p, 'index.html'), `${p}.html`]) if (existsSync(c) && statSync(c).isFile()) return c;
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const api = handlers[url.pathname];
  if (api) {
    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 4.5 * 1024 * 1024) {
        res.writeHead(413).end();
        return;
      }
    }
    req.body = raw;
    return api(req, adapt(res));
  }
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    path = '/__invalide__';
  }
  const f = file(path);
  if (f) {
    res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' });
    return res.end(readFileSync(f));
  }
  res.writeHead(404, { 'Content-Type': TYPES['.html'] });
  res.end(readFileSync(join(root, '404.html')));
}).listen(port, '127.0.0.1', () => console.log(`[serve-local] http://localhost:${port}${process.env.MOCK_EMAIL === '1' ? ' (e-mails simulés)' : ''}`));
