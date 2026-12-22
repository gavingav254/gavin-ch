import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile } from '../src/data/profile';
import { projects } from '../src/data/projects';
import { articles } from '../src/data/articles';

const base = profile.siteUrl.replace(/\/+$/, '');

const paths = [
  '/',
  ...projects.map((project) => `/work/${project.slug}`),
  // Planned outlines are intentionally left out: they are thin pages, not published writing.
  ...articles
    .filter((article) => article.status === 'published' || article.status === 'external')
    .map((article) => `/writing/${article.slug}`),
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map((path) => `  <url><loc>${base}${path}</loc></url>`),
  '</urlset>',
  '',
].join('\n');

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(here, '../public');
mkdirSync(publicDir, { recursive: true });
writeFileSync(resolve(publicDir, 'sitemap.xml'), xml, 'utf8');

console.log(`sitemap: wrote ${paths.length} URLs to public/sitemap.xml`);
