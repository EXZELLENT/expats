// Builds one self-contained dist/index.html: the React bundle (esbuild) and the
// Tailwind CSS are inlined, so the page runs as a Claude Artifact or on any static host.
import { build } from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import tailwind from 'tailwindcss';
import tailwindConfig from './tailwind.config.js';

const root = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const src = (p) => path.join(root, 'src', p);

const js = await build({
  entryPoints: [src('main.jsx')],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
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

await fs.mkdir(path.join(root, 'dist'), { recursive: true });
await fs.writeFile(path.join(root, 'dist', 'index.html'), html);
// GitHub Pages: serve dist/ as-is on the custom domain.
await fs.writeFile(path.join(root, 'dist', 'CNAME'), 'expats.exzellent.co\n');
await fs.writeFile(path.join(root, 'dist', '.nojekyll'), '');
console.log(`dist/index.html  ${(html.length / 1024).toFixed(0)} KB  (js ${(bundle.length / 1024).toFixed(0)} KB, css + fonts ${(cssOut.length / 1024).toFixed(0)} KB)`);
