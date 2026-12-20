/**
 * Vérifie le site statique et les pages légales dans dist/ après export + PWA.
 * Échoue si une page manque, si un lien relatif est cassé, ou si un traceur / une URL store apparaît.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const errors = [];

const required = [
  'index.html',
  'privacy/index.html',
  'support/index.html',
  'terms/index.html',
  'en/privacy/index.html',
  'en/support/index.html',
  'en/terms/index.html',
  'site/index.html',
  'site/en/index.html',
  'site/site.css',
  'icons/icon-192.png',
  'manifest.webmanifest',
  'sw.js',
];

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/index.html introuvable — lancez d’abord `npm run export:web`.');
  process.exit(1);
}

for (const rel of required) {
  if (!fs.existsSync(path.join(dist, rel))) errors.push(`manquant : ${rel}`);
}

const htmlFiles = [];
const walk = (dir) => {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (ent.name.endsWith('.html') || ent.name.endsWith('.css')) htmlFiles.push(p);
  }
};
walk(dist);

const tracking = /googletagmanager|google-analytics|gtag\(|facebook\.net|hotjar|segment\.com|plausible\.io|umami|mixpanel|sentry\.io/i;
const stores = /apps\.apple\.com|play\.google\.com|itunes\.apple\.com/i;
const attrRe = /\b(?:href|src)=["']([^"']+)["']/gi;

function resolveTarget(fromRel, raw) {
  const href = raw.trim();
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return { external: href };
  const bare = href.split('#')[0].split('?')[0];
  if (bare.startsWith('/pulaar-learn/')) return { rel: bare.slice('/pulaar-learn/'.length) };
  if (bare === '/pulaar-learn' || bare === '/pulaar-learn/') return { rel: '' };
  if (href.startsWith('/')) return { abs: href };
  const fromDir = path.posix.dirname(fromRel);
  const joined = path.posix.normalize(path.posix.join(fromDir === '.' ? '' : fromDir, bare));
  return { rel: joined === '.' ? '' : joined };
}

function existsRel(rel) {
  const clean = rel.replace(/\/$/, '');
  if (!clean) return fs.existsSync(path.join(dist, 'index.html'));
  const candidates = [
    path.join(dist, clean),
    path.join(dist, clean, 'index.html'),
    path.join(dist, `${clean}.html`),
  ];
  return candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile());
}

for (const file of htmlFiles) {
  const rel = path.relative(dist, file).split(path.sep).join('/');
  const text = fs.readFileSync(file, 'utf8');
  if (tracking.test(text)) errors.push(`${rel} contient un traceur`);
  if (stores.test(text)) errors.push(`${rel} contient une URL de store`);
  if (rel.endsWith('.html') && !/<html[\s>]/i.test(text)) errors.push(`${rel} n’est pas un document HTML`);
  if (rel !== 'index.html' && rel !== '404.html' && rel.endsWith('.html')) {
    if (!/name=["']viewport["']/.test(text)) errors.push(`${rel} : viewport manquant`);
    if (!/<html[^>]*lang=/.test(text)) errors.push(`${rel} : lang manquant`);
  }
  for (const match of text.matchAll(attrRe)) {
    const resolved = resolveTarget(rel, match[1]);
    if (!resolved) continue;
    if (resolved.external) continue;
    if (resolved.abs) {
      errors.push(`${rel} : lien absolu interne « ${match[1]} » (utiliser un chemin relatif)`);
      continue;
    }
    if (resolved.rel.startsWith('..')) {
      errors.push(`${rel} : lien hors du site « ${match[1]} »`);
      continue;
    }
    if (!existsRel(resolved.rel)) errors.push(`${rel} : lien cassé « ${match[1]} » → ${resolved.rel}`);
  }
}

const pwa = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!pwa.includes('manifest.webmanifest')) errors.push('PWA : manifeste absent de index.html');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`check-site: ok — ${required.length} fichiers requis, ${htmlFiles.length} HTML/CSS contrôlés.`);
