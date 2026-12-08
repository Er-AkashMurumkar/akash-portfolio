// Runs after `vite build`: injects the server-rendered HTML into dist/index.html
// (so search engines see the full content without running JS) and writes
// robots.txt + sitemap.xml using the live site URL.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// Netlify sets URL to the site's primary address (your custom domain if you add one).
const siteUrl = (process.env.SITE_URL || process.env.URL || 'https://akash-murumkar.netlify.app').replace(/\/$/, '');

const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const appHtml = render();

const indexPath = path.join(dist, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
html = html.replace('<!--app-html-->', appHtml).replaceAll('%SITE_URL%', siteUrl);
fs.writeFileSync(indexPath, html);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>${siteUrl}/images/akash-murumkar.jpg</image:loc></image:image>
  </url>
  <url>
    <loc>${siteUrl}/akash-murumkar-resume.pdf</loc>
    <lastmod>${today}</lastmod>
    <priority>0.6</priority>
  </url>
</urlset>
`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${appHtml.length} chars of HTML for ${siteUrl}`);
