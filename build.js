#!/usr/bin/env node
/* ============================================================
   Static build — renders one crawlable page per language.
     /            → français   (x-default)
     /en/         → english
     /ar/         → العربية (RTL)
   Also emits sitemap.xml, robots.txt and the favicon.
   Run:  node build.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const { CFG, T } = require('./src/content');
const { render } = require('./src/template');

const OUT = __dirname;
const PAGES = [
  { lang: 'fr', dir: '.',  base: '' },
  { lang: 'en', dir: 'en', base: '../' },
  { lang: 'ar', dir: 'ar', base: '../' }
];

function write(p, s) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s, 'utf8');
  console.log(`  ✓ ${path.relative(OUT, p).replace(/\\/g, '/')}  ${(Buffer.byteLength(s) / 1024).toFixed(1)} KB`);
}

console.log('\nCentre Dentaire Messnana — build\n');

/* ---- pages ---- */
for (const p of PAGES) {
  const html = render(T[p.lang], p.base);
  write(path.join(OUT, p.dir, 'index.html'), html);
}

/* ---- favicon (brand mark) ---- */
write(path.join(OUT, 'assets/img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44">
<circle cx="22" cy="22" r="22" fill="url(#g)"/>
<path d="M22 11c-1.9 0-2.6.9-3.9.9-1.3 0-1.9-.9-2.5.2-.8 1.4-.5 3.7.3 6.3.6 2 .7 3.8 1 5.4.3 1.2.7 2.3 1.5 2.3.9 0 1.1-1.4 1.4-2.7.2-1.3.5-2.6 1.6-2.6s1.4 1.3 1.6 2.6c.3 1.3.5 2.7 1.4 2.7.8 0 1.2-1.1 1.5-2.3.3-1.6.4-3.4 1-5.4.8-2.6 1.1-4.9.3-6.3-.6-1.1-1.2-.2-2.5-.2-1.3 0-2-.9-3.9-.9Z" fill="#fff"/>
<path d="M14 32h16" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>
<defs><linearGradient id="g" x1="4" y1="4" x2="40" y2="40"><stop offset="0" stop-color="#1FB6BC"/><stop offset="1" stop-color="#123A63"/></linearGradient></defs>
</svg>`);

/* ---- sitemap ---- */
const today = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${CFG.site}/`,    lang: 'fr' },
  { loc: `${CFG.site}/en/`, lang: 'en' },
  { loc: `${CFG.site}/ar/`, lang: 'ar' }
];
write(path.join(OUT, 'sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${u.lang === 'fr' ? '1.0' : '0.9'}</priority>
${urls.map(a => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.loc}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${CFG.site}/"/>
  </url>`).join('\n')}
</urlset>`);

/* ---- robots ---- */
write(path.join(OUT, 'robots.txt'),
`User-agent: *
Allow: /

Sitemap: ${CFG.site}/sitemap.xml`);

console.log('\nDone. Open index.html (or serve the folder).\n');
