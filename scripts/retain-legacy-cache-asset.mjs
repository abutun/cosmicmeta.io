import { createHash } from 'node:crypto';
import { readFileSync, copyFileSync } from 'node:fs';

// Keep the immutable asset referenced by previously cached legacy-status HTML.
const name = 'index-Cjwj-LSV.css';
const expected = '1ef87b56b16b4a8fd21514a196b1247714787b117a1e5845b0e5896c2ff017ce';
const source = new URL('../public/assets/' + name, import.meta.url);
const target = new URL('../dist/assets/' + name, import.meta.url);
const digest = createHash('sha256').update(readFileSync(source)).digest('hex');
if (digest !== expected) throw new Error('Unexpected cached legacy stylesheet hash');
copyFileSync(source, target);

// Vite intentionally has publicDir disabled. Publish only these two fixed SEO files.
for (const file of ['robots.txt', 'sitemap.xml']) {
  copyFileSync(new URL('../www/' + file, import.meta.url), new URL('../dist/' + file, import.meta.url));
}
