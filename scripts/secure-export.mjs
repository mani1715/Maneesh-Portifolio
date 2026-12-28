import { createHash } from 'node:crypto';
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { contact, projects } from '../lib/portfolio-data.ts';

// Only publish assets referenced by the portfolio. An extra file in public/
// would otherwise be copied verbatim by Next, even if it was ignored by Git.
const assets = new Set([
  '/favicon.svg',
  contact.portrait,
  contact.resume,
  contact.portfolio,
  ...projects.flatMap(project => project.screenshots.map(shot => shot.src)),
]);
const routes = ['index.html', '404.html', ...projects.map(p => `work/${p.slug}/index.html`)];
const segments = projects.map(p => `work/${p.slug}/__next.work.$d$slug.__PAGE__.txt`);
const files = await readdir('out', { recursive: true, withFileTypes: true });
const paths = new Set();
const pages = [];

for (const entry of files) {
  if (entry.isSymbolicLink()) throw new Error('Links are not allowed in the export.');
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const name = relative('out', file).replaceAll('\\', '/');
  paths.add(name);
  // Windows Next builds can leave segment paths nested. The client requests
  // dot-separated files on every OS. Linux exports already have these names.
  const segment = name.match(/^(.*\/)?(__next\.[^/]+\/.+\.txt)$/);
  if (segment) {
    const alias = (segment[1] ?? '') + segment[2].replaceAll('/', '.');
    await copyFile(file, join('out', alias));
    paths.add(alias);
  }
  if (name.endsWith('.html')) pages.push(file);
  if (assets.has('/' + name)) continue;
  // Next emits client chunks, fonts, static HTML and route payloads.
  if (/^_next\/static\/.+\.(js|css|woff2)$/.test(name)) continue;
  if (/\.(html|txt)$/.test(name)) continue;
  throw new Error(`Unexpected file in export: ${name}`);
}
for (const name of [...routes, ...segments, ...[...assets].map(asset => asset.slice(1))]) {
  if (!paths.has(name)) throw new Error(`Missing exported page or asset: ${name}`);
}
for (const entry of await readdir('public', { recursive: true, withFileTypes: true })) {
  const name = '/' + relative('public', join(entry.parentPath, entry.name)).replaceAll('\\', '/');
  if (entry.isSymbolicLink() || (entry.isFile() && !assets.has(name))) {
    throw new Error(`Review unreferenced public file before publishing: ${name}`);
  }
}

// Next's inline bootstrap and route data differ with every build. Let each
// document authorize exactly its own scripts, without unsafe-inline for JS.
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc=/.test(attrs)) {
      if (!/\bsrc="\/_next\/static\//.test(attrs)) throw new Error(`Unexpected script in ${file}`);
      continue;
    }
    const hash = createHash('sha256').update(body.replaceAll('\r\n', '\n')).digest('base64');
    hashes.add(`'sha256-${hash}'`);
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`,
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'", // CSS custom properties and Radix positioning
    "img-src 'self' data:",
    "font-src 'self'",
    "object-src 'none'",
    "frame-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
  const charset = /<head><meta charset="utf-8"\s*\/?>/i;
  if (!charset.test(html) || html.includes('http-equiv="Content-Security-Policy"')) {
    throw new Error(`Unexpected document head in ${file}. Run a fresh build.`);
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}">`;
  await writeFile(file, html.replace(charset, match => match + meta));
}

// Keep the OFL notices with the locally served font files.
await mkdir('out/licenses', { recursive: true });
for (const font of ['dm-sans', 'space-grotesk']) {
  await copyFile(`node_modules/@fontsource-variable/${font}/LICENSE`, `out/licenses/${font}.txt`);
}
console.log(`Verified ${assets.size} public assets and protected ${pages.length} HTML files.`);
