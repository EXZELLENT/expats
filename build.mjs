// Builds one self-contained dist/index.html: the React bundle (esbuild) and the
// Tailwind CSS are inlined, so the page runs as a Claude Artifact or on any static host.
import { build } from 'esbuild';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import postcss from 'postcss';
import tailwind from 'tailwindcss';
import tailwindConfig from './tailwind.config.js';

const root = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const src = (p) => path.join(root, 'src', p);

// File names carry a hash of their content (berlin-sm.3f9a1c2b.webp, globe.8e41d0aa.js).
// GitHub Pages' CDN sometimes keeps a 0-byte copy of a file after a redeploy and ignores
// query strings, so a URL that changes with the content is the only reliable cache-buster.
const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 8);
// Clear only what this build writes with hashed names; dist/ may hold other local files.
await fs.rm(path.join(root, 'dist', 'photos'), { recursive: true, force: true });
for (const f of await fs.readdir(path.join(root, 'dist')).catch(() => [])) if (/^globe(\.[0-9a-f]{8})?\.js$/.test(f)) await fs.rm(path.join(root, 'dist', f));
await fs.mkdir(path.join(root, 'dist', 'photos'), { recursive: true });
const photoUrls = {};
for (const file of (await fs.readdir(src('photos'))).filter((f) => f.endsWith('.webp'))) {
  const buf = await fs.readFile(src(path.join('photos', file)));
  const name = file.replace(/\.webp$/, `.${hash(buf)}.webp`);
  await fs.writeFile(path.join(root, 'dist', 'photos', name), buf);
  photoUrls[file.replace(/\.webp$/, '')] = `photos/${name}`;
}
const photoFiles = Object.keys(photoUrls).length;

// The globe (three.js + land dots) is its own file, fetched only when its section scrolls near.
const globe = await build({
  entryPoints: [src('globe/scene.js')],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  target: ['es2020'],
  legalComments: 'none',
  logLevel: 'warning',
});
const globeJs = `/* three.js (MIT, mrdoob and contributors) · land outlines: Natural Earth (public domain) */\n${globe.outputFiles[0].text}`;
const globeName = `globe.${hash(globeJs)}.js`;
await fs.writeFile(path.join(root, 'dist', globeName), globeJs);

const js = await build({
  entryPoints: [src('main.jsx')],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  define: {
    'process.env.NODE_ENV': '"production"',
    __PHOTO_URLS__: JSON.stringify(photoUrls),
    __GLOBE_URL__: JSON.stringify(globeName),
  },
  legalComments: 'none',
  logLevel: 'warning',
});
const bundle = js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

const cssIn = await fs.readFile(src('styles.css'), 'utf8');
const css = await postcss([tailwind(tailwindConfig)]).process(cssIn, { from: src('styles.css') });

// Fonts and the favicon are inlined too, so nothing is fetched from another host
// (German courts treat Google Fonts hotlinking as a GDPR problem).
const dataUrl = async (file, type) => `data:${type};base64,${(await fs.readFile(src(file))).toString('base64')}`;
let cssOut = css.css;
for (const m of new Set(cssOut.match(/url\((?:["'])?fonts\/[\w.-]+\.woff2(?:["'])?\)/g) || [])) {
  const file = m.match(/fonts\/[\w.-]+\.woff2/)[0];
  cssOut = cssOut.split(m).join(`url(${await dataUrl(file, 'font/woff2')})`);
}
const favicon = await dataUrl('favicon-96.png', 'image/png');

const tpl = await fs.readFile(src('index.html'), 'utf8');
const html = tpl
  .replace('<!--FAVICON-->', () => favicon)
  .replace('<!--CSS-->', () => `<style>\n${cssOut}\n</style>`)
  .replace('<!--JS-->', () => `<script>\n${bundle}\n</script>`);

await fs.writeFile(path.join(root, 'dist', 'index.html'), html);
// GitHub Pages: serve dist/ as-is on the custom domain.
await fs.writeFile(path.join(root, 'dist', 'CNAME'), 'expats.exzellent.co\n');
await fs.writeFile(path.join(root, 'dist', '.nojekyll'), '');


// Empty visitor data until scripts/reach.mjs fills it from analytics (avoids a 404 on every visit).
await fs.writeFile(path.join(root, 'dist', 'reach.json'), '{"scopes":null}\n');

console.log(`dist/index.html  ${(html.length / 1024).toFixed(0)} KB  (js ${(bundle.length / 1024).toFixed(0)} KB, css + fonts ${(cssOut.length / 1024).toFixed(0)} KB), ${photoFiles} photo files, ${globeName} ${(globeJs.length / 1024).toFixed(0)} KB`);
