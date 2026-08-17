/* ============================================================
   Page template — rendered once per language by build.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const { CFG, SERVICE_GROUPS, REVIEWS, RATING } = require('./content');

/* Before/after imagery resolves in three tiers, highest first:
     1. real consented case  — assets/img/before.jpg + after.jpg   (no label)
     2. labelled simulation  — assets/img/sim-before.jpg + sim-after.jpg
     3. placeholder art      — drawn inline by baPlaceholder()
   Drop a real pair in and rebuild: it wins automatically and the
   simulation badge and note disappear on their own. */
const IMG_DIR = path.join(__dirname, '..', 'assets', 'img');
const have = f => fs.existsSync(path.join(IMG_DIR, f));
const hasRealCase = ['before.jpg', 'after.jpg'].every(have);
const hasSim = !hasRealCase && ['sim-before.jpg', 'sim-after.jpg'].every(have);

/* ---------- SVG icon set (Lucide-style, 1.6 stroke) ---------- */
const S = (d, extra = '') =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${extra}</svg>`;

const ICON = {
  tooth:   S('<path d="M12 3c-2.2 0-3 1-4.5 1S5 3.4 4.3 4.7C3.4 6.3 3.7 9 4.6 12c.7 2.3.8 4.4 1.2 6.3.3 1.4.8 2.7 1.7 2.7 1.1 0 1.3-1.6 1.6-3.2.3-1.5.6-3 1.9-3s1.6 1.5 1.9 3c.3 1.6.5 3.2 1.6 3.2.9 0 1.4-1.3 1.7-2.7.4-1.9.5-4 1.2-6.3.9-3 1.2-5.7.3-7.3C18.9 3.4 18.2 4 16.5 4S14.2 3 12 3Z"/>'),
  sparkle: S('<path d="M12 3l1.6 4.6L18 9.2l-4.4 1.6L12 15.4l-1.6-4.6L6 9.2l4.4-1.6L12 3Z"/><path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/><path d="M5 14l.6 1.6L7.2 16l-1.6.6L5 18.2l-.6-1.6L2.8 16l1.6-.4L5 14Z"/>'),
  implant: S('<path d="M12 2.5 9.5 6h5L12 2.5Z"/><path d="M12 6v3"/><path d="M9 9h6"/><path d="M9.6 12h4.8"/><path d="M10.2 15h3.6"/><path d="M11 18h2"/><path d="M12 9v12.5"/>'),
  crown:   S('<path d="M4 17h16l1-9-5 3.2L12 5 8 11.2 3 8l1 9Z"/><path d="M5.5 20.5h13"/>'),
  align:   S('<path d="M4 6h16"/><path d="M4 18h16"/><rect x="6.5" y="3.6" width="3.4" height="4.8" rx="1"/><rect x="13.6" y="3.6" width="3.4" height="4.8" rx="1"/><rect x="6.5" y="15.6" width="3.4" height="4.8" rx="1"/><rect x="13.6" y="15.6" width="3.4" height="4.8" rx="1"/>'),
  child:   S('<circle cx="12" cy="8" r="4"/><path d="M6 21c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M9.7 7.6h.01"/><path d="M14.3 7.6h.01"/>'),
  laser:   S('<path d="M13 2 4.5 13.2H11l-1 8.8 8.5-11.2H12l1-8.8Z"/>'),
  syringe: S('<path d="m18.5 2.5 3 3"/><path d="m16 5 3 3"/><path d="M14.5 6.5 17.5 9.5 9 18H5.5v-3.5L14.5 6.5Z"/><path d="m11 10 3 3"/><path d="M5.5 18.5 3 21"/>'),
  scan:    S('<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>'),
  shield:  S('<path d="M12 2.8 4.8 5.6v5.2c0 4.5 3 8.6 7.2 10 4.2-1.4 7.2-5.5 7.2-10V5.6L12 2.8Z"/><path d="m9.2 12 2 2 3.6-3.8"/>'),
  clock:   S('<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 2"/>'),
  pin:     S('<path d="M20 10.5c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10.2" r="2.9"/>'),
  phone:   S('<path d="M6.3 3.5h3l1.5 4-2 1.4a11 11 0 0 0 5.3 5.3l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.3 5.7a2 2 0 0 1 2-2.2Z"/>'),
  wa:      `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2Zm0 1.8a8.1 8.1 0 0 1 0 16.2 8 8 0 0 1-4.1-1.1l-.4-.3-3 .8.8-2.9-.3-.5A8.1 8.1 0 0 1 12 3.8Zm-3.3 3.9c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2s.8 2.3 1 2.5c.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.7 2.7.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.4-.2-1.6-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-1.9-1.2 7.3 7.3 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.4 0-.6l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.3Z"/></svg>`,
  star:    `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9 2.9-6Z"/></svg>`,
  check:   S('<path d="m4.5 12.5 5 5 10-11"/>'),
  chev:    S('<path d="m6 9 6 6 6-6"/>'),
  globe:   S('<circle cx="12" cy="12" r="9"/><path d="M3.2 9h17.6"/><path d="M3.2 15h17.6"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>'),
  cal:     S('<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17"/><path d="M8 3v3.5"/><path d="M16 3v3.5"/>'),
  arrow:   S('<path d="M5 12h13"/><path d="m12.5 5.5 6 6.5-6 6.5"/>'),
  drag:    S('<path d="M8 6 4 12l4 6"/><path d="m16 6 4 6-4 6"/>'),
  quote:   S('<path d="M9.5 6.5C7 7.7 5.5 10 5.5 12.8c0 2.3 1.3 3.9 3.1 3.9 1.6 0 2.8-1.1 2.8-2.7 0-1.5-1-2.6-2.4-2.6-.3 0-.6 0-.8.1.2-1.3 1.2-2.5 2.6-3.2l-1.3-1.8Z"/><path d="M17.5 6.5c-2.5 1.2-4 3.5-4 6.3 0 2.3 1.3 3.9 3.1 3.9 1.6 0 2.8-1.1 2.8-2.7 0-1.5-1-2.6-2.4-2.6-.3 0-.6 0-.8.1.2-1.3 1.2-2.5 2.6-3.2l-1.3-1.8Z"/>'),
  spark2:  S('<path d="M12 4v4"/><path d="M12 16v4"/><path d="M4 12h4"/><path d="M16 12h4"/><path d="m6.4 6.4 2.8 2.8"/><path d="m14.8 14.8 2.8 2.8"/><path d="m17.6 6.4-2.8 2.8"/><path d="m9.2 14.8-2.8 2.8"/>'),

  /* --- platform marks (official glyph shapes, single colour) --- */
  instagram: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.42.37 1.06.42 2.23.06 1.25.07 1.65.07 4.85s0 3.6-.07 4.85c-.05 1.17-.25 1.8-.42 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.17-1.06.37-2.23.42-1.25.06-1.65.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.42-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.17-.42-.37-1.06-.42-2.23C2.21 15.6 2.2 15.2 2.2 12s0-3.6.07-4.85c.05-1.17.25-1.8.42-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.17 1.06-.37 2.23-.42C8.45 2.21 8.85 2.2 12 2.2Zm0 1.98c-3.14 0-3.5.01-4.73.07-.94.04-1.4.2-1.72.32-.34.13-.58.29-.84.55-.26.26-.42.5-.55.84-.12.32-.28.78-.32 1.72-.06 1.23-.07 1.59-.07 4.73s.01 3.5.07 4.73c.4.94.2 1.4.32 1.72.13.34.29.58.55.84.26.26.5.42.84.55.32.12.78.28 1.72.32 1.23.06 1.59.07 4.73.07s3.5-.01 4.73-.07c.94-.04 1.4-.2 1.72-.32.34-.13.58-.29.84-.55.26-.26.42-.5.55-.84.12-.32.28-.78.32-1.72.06-1.23.07-1.59.07-4.73s-.01-3.5-.07-4.73c-.04-.94-.2-1.4-.32-1.72a2.27 2.27 0 0 0-.55-.84 2.27 2.27 0 0 0-.84-.55c-.32-.12-.78-.28-1.72-.32-1.23-.06-1.59-.07-4.73-.07Zm0 3.37a5.03 5.03 0 1 1 0 10.06 5.03 5.03 0 0 1 0-10.06Zm0 1.98a3.05 3.05 0 1 0 0 6.1 3.05 3.05 0 0 0 0-6.1Zm6.4-2.2a1.18 1.18 0 1 1-2.35 0 1.18 1.18 0 0 1 2.35 0Z"/></svg>`,
  facebook:  `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.25 10.44 22v-7.02H7.9v-2.92h2.54v-2.2c0-2.52 1.49-3.91 3.77-3.91 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.92h-2.33V22C18.34 21.25 22 17.08 22 12.06Z"/></svg>`,
  tiktok:    `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.1v13.2a2.5 2.5 0 1 1-1.8-2.4V9.6a5.7 5.7 0 1 0 4.9 5.6V8.9a6.4 6.4 0 0 0 3.7 1.2V7a3.7 3.7 0 0 1-3.7-3.7V2Z"/></svg>`
};

const GROUP_ICON = {};
SERVICE_GROUPS.forEach(g => { GROUP_ICON[g.id] = g.icon; });

/* ---------- Brand mark ----------------------------------------------
   Vector redraw of the clinic's existing logo (the only copy available
   publicly is a 150px JPEG on her Instagram, too low-res and artefacted
   to ship). Same construction: a tooth drawn as two strokes — slate
   teal-green on the left, azure on the right — over "C.D.M".
   Colours sampled from that original: #4C6967 / #397FBA / #74BBF1.
   Ask Dr. Nafie for the original vector to replace this.
   ------------------------------------------------------------------ */
const logoMark = `
<svg class="logo__mark" viewBox="0 0 48 48" aria-hidden="true">
  <!-- left half of the tooth: slate teal-green -->
  <path d="M23.2 9.6c-2.6-1.7-6.2-2.3-8.2-.4-2.2 2.1-2.3 6-1.4 9.6.8 3 1.2 5.6 1.5 8.4.3 2.6.7 5.2 2.2 5.4 1.6.2 2-2.4 2.4-4.6.3-1.9.7-3.7 1.6-4.5"
        fill="none" stroke="#4C6967" stroke-width="3.1" stroke-linecap="round"/>
  <!-- right half of the tooth: azure -->
  <path d="M24.8 9.6c2.6-1.7 6.2-2.3 8.2-.4 2.2 2.1 2.3 6 1.4 9.6-.8 3-1.2 5.6-1.5 8.4-.3 2.6-.7 5.2-2.2 5.4-1.6.2-2-2.4-2.4-4.6-.3-1.9-.7-3.7-1.6-4.5"
        fill="none" stroke="#397FBA" stroke-width="3.1" stroke-linecap="round"/>
  <!-- inner highlight -->
  <path d="M24 13.6c-1.4-.9-3.3-1.3-4.4-.3-1.2 1.1-1.2 3.3-.7 5.3"
        fill="none" stroke="#74BBF1" stroke-width="1.5" stroke-linecap="round" opacity=".9"/>
  <text x="24" y="43.4" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif"
        font-size="8.4" font-weight="700" letter-spacing=".9" fill="#17517E">C.D.M</text>
</svg>`;

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/&(?!(amp|lt|gt|quot|#\d+);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const jsonld = o => JSON.stringify(o).replace(/</g, '\\u003c');

function render(t, base) {
  const L = t.lang;
  const root = base === '' ? './' : base;
  const href = { fr: root, en: root + 'en/', ar: root + 'ar/' };
  const canon = CFG.site + (L === 'fr' ? '/' : `/${L}/`);
  const A = p => base + p;                                     // asset path
  const rtl = t.dir === 'rtl';

  /* ---- flatten services for grid + booking <select> ---- */
  const svcRows = [];
  SERVICE_GROUPS.forEach(g => g.items.forEach(k => {
    const it = t.services.items[k];
    svcRows.push({ key: k, group: g.id, icon: GROUP_ICON[g.id], n: it.n, d: it.d });
  }));

  /* ---- structured data ---- */
  const ldClinic = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': CFG.site + '/#clinic',
    name: CFG.brand,
    description: t.meta.desc,
    url: canon,
    image: CFG.site + '/assets/img/hero.jpg',
    telephone: CFG.tel1.href,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Résidence Hala 2, Issam 112, 1er étage N°5, Route de Mesnana',
      addressLocality: 'Tanger', postalCode: '90000', addressCountry: 'MA'
    },
    geo: { '@type': 'GeoCoordinates', latitude: CFG.geo.lat, longitude: CFG.geo.lng },
    hasMap: CFG.maps,
    openingHoursSpecification: CFG.hours.map(h => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.d.split(',').map(d => 'https://schema.org/' + { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday' }[d]),
      opens: h.o, closes: h.c
    })),
    sameAs: [CFG.social.instagram, CFG.social.facebook, CFG.social.tiktok],
    availableLanguage: ['ar', 'fr', 'en'],
    founder: { '@type': 'Person', name: CFG.doctor, jobTitle: t.about.h2b },
    medicalSpecialty: 'Dentistry',
    availableService: svcRows.map(s => ({ '@type': 'MedicalProcedure', name: s.n, description: s.d })),
    // Real figures from the clinic's Google Business listing
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: RATING.score, reviewCount: RATING.count,
      bestRating: 5, worstRating: 1
    },
    review: REVIEWS.map(r => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      reviewRating: { '@type': 'Rating', ratingValue: r.stars, bestRating: 5 },
      reviewBody: r.text
    }))
  };
  const ldFaq = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: t.faq.items.map(f => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
  const ldWeb = {
    '@context': 'https://schema.org', '@type': 'WebSite',
    name: CFG.brand, url: canon, inLanguage: L,
    publisher: { '@id': CFG.site + '/#clinic' }
  };

  const waBase = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(t.booking.waIntro)}`;

  /* ================= HTML ================= */
  return `<!DOCTYPE html>
<html lang="${L}" dir="${t.dir}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.desc)}" />
<meta name="keywords" content="${esc(t.meta.keywords)}" />
<meta name="author" content="${CFG.doctor}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="theme-color" content="#123A63" />
<link rel="canonical" href="${canon}" />
<link rel="alternate" hreflang="fr" href="${CFG.site}/" />
<link rel="alternate" hreflang="en" href="${CFG.site}/en/" />
<link rel="alternate" hreflang="ar" href="${CFG.site}/ar/" />
<link rel="alternate" hreflang="x-default" href="${CFG.site}/" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${CFG.brand}" />
<meta property="og:locale" content="${t.locale}" />
<meta property="og:title" content="${esc(t.meta.title)}" />
<meta property="og:description" content="${esc(t.meta.desc)}" />
<meta property="og:url" content="${canon}" />
<meta property="og:image" content="${CFG.site}/assets/img/hero.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(t.meta.title)}" />
<meta name="twitter:description" content="${esc(t.meta.desc)}" />
<meta name="twitter:image" content="${CFG.site}/assets/img/hero.jpg" />
<link rel="icon" href="${A('assets/img/favicon.svg')}" type="image/svg+xml" />
<link rel="apple-touch-icon" href="${A('assets/img/favicon.svg')}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" as="image" href="${A('assets/img/hero.jpg')}" fetchpriority="high" />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1${rtl ? '&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700' : ''}&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="${A('assets/css/styles.css')}" />
<script type="application/ld+json">${jsonld(ldClinic)}</script>
<script type="application/ld+json">${jsonld(ldFaq)}</script>
<script type="application/ld+json">${jsonld(ldWeb)}</script>
</head>
<body class="no-js${rtl ? ' is-rtl' : ''}">
<script>document.body.classList.remove('no-js');document.body.classList.add('js');</script>
<a class="skip" href="#main">${t.a11y.skip}</a>

<!-- ══ Top bar ══ -->
<div class="topbar">
  <div class="topbar__in">
    <span class="topbar__urgent">${ICON.spark2}${t.bar.urgent}</span>
    <div class="topbar__act">
      <a href="tel:${CFG.tel1.href}">${ICON.phone}<span>${CFG.tel1.label}</span></a>
      <a href="${waBase}" target="_blank" rel="noopener" class="topbar__wa">${ICON.wa}<span>${t.bar.wa}</span></a>
    </div>
  </div>
</div>

<!-- ══ Header ══ -->
<header class="hdr" id="hdr">
  <div class="hdr__in">
    <a class="logo" href="${href[L]}" aria-label="${CFG.brand}">
      ${logoMark}
      <span class="logo__txt">
        <strong>Centre Dentaire<br/>Messnana</strong>
        <em>${CFG.doctor}</em>
      </span>
    </a>

    <nav class="nav" aria-label="${t.nav.services}">
      <a href="#services">${t.nav.services}</a>
      <a href="#tech">${t.nav.tech}</a>
      <a href="#results">${t.nav.results}</a>
      <a href="#about">${t.nav.about}</a>
      <a href="#faq">${t.nav.faq}</a>
    </nav>

    <div class="hdr__end">
      <div class="lang" id="lang">
        <button class="lang__btn" aria-expanded="false" aria-haspopup="true" aria-label="${t.a11y.langPick}">
          ${ICON.globe}<span>${L.toUpperCase()}</span>${ICON.chev}
        </button>
        <div class="lang__menu" role="menu">
          <a href="${href.fr}" role="menuitem" ${L === 'fr' ? 'aria-current="true"' : ''} hreflang="fr">Français</a>
          <a href="${href.en}" role="menuitem" ${L === 'en' ? 'aria-current="true"' : ''} hreflang="en">English</a>
          <a href="${href.ar}" role="menuitem" ${L === 'ar' ? 'aria-current="true"' : ''} hreflang="ar">العربية</a>
        </div>
      </div>
      <a class="btn btn--pri hdr__cta" href="#booking">${ICON.cal}${t.nav.book}</a>
      <button class="burger" id="burger" aria-label="${t.a11y.menu}" aria-expanded="false" aria-controls="drawer">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<!-- ══ Mobile drawer ══ -->
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-hidden="true" aria-label="${t.nav.services}">
  <button class="drawer__x" id="drawerX" aria-label="${t.a11y.close}">✕</button>
  <nav class="drawer__nav">
    <a href="#services">${t.nav.services}</a>
    <a href="#tech">${t.nav.tech}</a>
    <a href="#results">${t.nav.results}</a>
    <a href="#about">${t.nav.about}</a>
    <a href="#faq">${t.nav.faq}</a>
    <a href="#booking">${t.nav.contact}</a>
  </nav>
  <div class="drawer__langs">
    <a href="${href.fr}" ${L === 'fr' ? 'class="on"' : ''}>FR</a>
    <a href="${href.en}" ${L === 'en' ? 'class="on"' : ''}>EN</a>
    <a href="${href.ar}" ${L === 'ar' ? 'class="on"' : ''}>ع</a>
  </div>
  <a class="btn btn--wa btn--block" href="${waBase}" target="_blank" rel="noopener">${ICON.wa}${t.bar.wa}</a>
  <a class="btn btn--ghost btn--block" href="tel:${CFG.tel2.href}">${ICON.phone}${CFG.tel2.label}</a>
</aside>

<main id="main">

<!-- ══ HERO ══ -->
<section class="hero">
  <div class="hero__bg">
    <img src="${A('assets/img/hero.jpg')}" alt="${L === 'fr' ? 'Salle de soins du Centre Dentaire Messnana à Tanger' : L === 'en' ? 'Treatment room at Centre Dentaire Messnana in Tangier' : 'غرفة العلاج بمركز أسنان مسنانة بطنجة'}" width="1920" height="1080" fetchpriority="high" decoding="async" />
    <span class="hero__wash"></span>
  </div>
  <div class="hero__in">
    <p class="eyebrow eyebrow--on-dark rv">${ICON.pin}${t.hero.eyebrow}</p>
    <h1 class="hero__h1">
      <span class="ln"><span>${t.hero.h1a}</span></span>
      <span class="ln"><span class="em">${t.hero.h1b}</span></span>
    </h1>
    <p class="hero__sub rv">${t.hero.sub}</p>
    <div class="hero__cta rv">
      <a class="btn btn--wa btn--lg" href="${waBase}" target="_blank" rel="noopener">${ICON.wa}${t.hero.cta1}</a>
      <a class="btn btn--glass btn--lg" href="tel:${CFG.tel1.href}">${ICON.phone}${t.hero.cta2}</a>
    </div>
    <p class="hero__note rv">${ICON.check}${t.hero.note}</p>
    <ul class="hero__chips rv">
      <li><b class="count" data-to="${CFG.years}">0</b><span>${t.hero.chip1}</span></li>
      <li><b class="count" data-to="${svcRows.length}">0</b><span>${t.hero.chip2}</span></li>
      <li><b>${ICON.laser}</b><span>${t.hero.chip3}</span></li>
    </ul>
  </div>
</section>

<!-- ══ Marquee ══ -->
<div class="mq" aria-hidden="true">
  <div class="mq__t">
    ${[0, 1].map(() => t.marquee.map(m => `<span>${m}</span><i>${ICON.tooth}</i>`).join('')).join('')}
  </div>
</div>

<!-- ══ Pain / empathy ══ -->
<section class="pain">
  <div class="wrap">
    <div class="pain__head">
      <p class="eyebrow rv">${t.pain.eyebrow}</p>
      <h2 class="h2 rv">${t.pain.h2a}<br/><em>${t.pain.h2b}</em></h2>
      <p class="lead rv">${t.pain.lead}</p>
    </div>
    <div class="pain__grid">
      ${t.pain.items.map((p, i) => `
      <article class="pcard rv">
        <span class="pcard__n">0${i + 1}</span>
        <h3>${p.t}</h3><p>${p.d}</p>
      </article>`).join('')}
    </div>
  </div>
</section>

<!-- ══ SERVICES ══ -->
<section class="svc" id="services">
  <div class="wrap">
    <div class="sec__head">
      <p class="eyebrow rv">${ICON.tooth}${t.services.eyebrow}</p>
      <h2 class="h2 rv">${t.services.h2a}<br/><em>${t.services.h2b}</em></h2>
      <p class="lead rv">${t.services.lead}</p>
    </div>

    <div class="chips rv" id="filters" role="tablist" aria-label="${t.services.eyebrow}">
      <button class="chip is-on" data-f="all" role="tab" aria-selected="true">${t.services.all}</button>
      ${SERVICE_GROUPS.map(g => `<button class="chip" data-f="${g.id}" role="tab" aria-selected="false">${ICON[g.icon]}${t.services.groups[g.id].n}</button>`).join('')}
    </div>

    <div class="svc__grid" id="svcGrid">
      ${svcRows.map(s => `
      <article class="scard rv" data-g="${s.group}">
        <span class="scard__ico">${ICON[s.icon]}</span>
        <h3>${s.n}</h3>
        <p>${s.d}</p>
        <span class="scard__tag">${t.services.groups[s.group].n}</span>
        <a class="scard__go" href="#booking" aria-label="${t.nav.book} — ${s.n}">${ICON.arrow}</a>
      </article>`).join('')}
    </div>
  </div>
</section>

<!-- ══ TECH ══ -->
<section class="tech" id="tech">
  <div class="wrap">
    <div class="sec__head sec__head--light">
      <p class="eyebrow eyebrow--on-dark rv">${ICON.scan}${t.tech.eyebrow}</p>
      <h2 class="h2 h2--light rv">${t.tech.h2a}<br/><em>${t.tech.h2b}</em></h2>
      <p class="lead lead--light rv">${t.tech.lead}</p>
    </div>
    <div class="tech__grid">
      <figure class="tech__fig tech__fig--a rvm">
        <img src="${A('assets/img/scanner.jpg')}" alt="${t.services.items.scan3d.n}" width="1024" height="1024" loading="lazy" decoding="async" />
      </figure>
      <div class="tech__list">
        ${t.tech.items.map((x, i) => `
        <div class="titem rv">
          <span class="titem__n">${String(i + 1).padStart(2, '0')}</span>
          <div><h3>${x.t}</h3><p>${x.d}</p></div>
        </div>`).join('')}
      </div>
      <figure class="tech__fig tech__fig--b rvm">
        <img src="${A('assets/img/laser.jpg')}" alt="${t.services.items.laserperio.n}" width="900" height="900" loading="lazy" decoding="async" />
      </figure>
    </div>
  </div>
</section>

<!-- ══ BEFORE / AFTER ══ -->
<section class="ba" id="results">
  <div class="wrap">
    <div class="sec__head">
      <p class="eyebrow rv">${ICON.sparkle}${t.results.eyebrow}</p>
      <h2 class="h2 rv">${t.results.h2a} <em>${t.results.h2b}</em></h2>
      <p class="lead rv">${t.results.lead}</p>
    </div>

    <div class="ba__stage rv">
      <div class="ba__box" id="baBox" data-rtl="${rtl}">
        <div class="ba__pane ba__pane--after">
          ${hasRealCase ? baImg('after.jpg', t.results.after, A)
            : hasSim ? baImg('sim-after.jpg', `${t.results.after} — ${t.results.simBadge}`, A)
            : baPlaceholder('after', t.results.after, t.results.placeholder)}
        </div>
        <div class="ba__pane ba__pane--before" id="baBefore">
          ${hasRealCase ? baImg('before.jpg', t.results.before, A)
            : hasSim ? baImg('sim-before.jpg', `${t.results.before} — ${t.results.simBadge}`, A)
            : baPlaceholder('before', t.results.before, t.results.placeholder)}
        </div>
        ${hasSim ? `<span class="ba__badge">${t.results.simBadge}</span>` : ''}
        <span class="ba__tag ba__tag--b">${t.results.before}</span>
        <span class="ba__tag ba__tag--a">${t.results.after}</span>
        <input class="ba__range" id="baRange" type="range" min="0" max="100" value="50"
               aria-label="${t.results.before} / ${t.results.after}" />
        <span class="ba__handle" id="baHandle" aria-hidden="true">${ICON.drag}</span>
      </div>
    </div>
    ${hasSim ? `<p class="ba__disc ba__disc--sim rv">${ICON.spark2}<strong>${t.results.simBadge} —</strong> ${t.results.simNote}</p>` : ''}
    <p class="ba__disc rv">${ICON.shield}${t.results.disclaimer}</p>
  </div>
</section>

<!-- ══ JOURNEY ══ -->
<section class="jr">
  <div class="wrap">
    <div class="sec__head">
      <p class="eyebrow rv">${ICON.cal}${t.journey.eyebrow}</p>
      <h2 class="h2 rv">${t.journey.h2a}<br/><em>${t.journey.h2b}</em></h2>
    </div>
    <ol class="jr__grid">
      ${t.journey.steps.map((s, i) => `
      <li class="jstep rv">
        <span class="jstep__dot">${i + 1}</span>
        <h3>${s.t}</h3><p>${s.d}</p>
      </li>`).join('')}
    </ol>
    <div class="jr__cta rv"><a class="btn btn--pri btn--lg" href="#booking">${ICON.cal}${t.nav.book}</a></div>
  </div>
</section>

<!-- ══ ABOUT ══ -->
<section class="ab" id="about">
  <div class="wrap ab__wrap">
    <div class="ab__media">
      <figure class="ab__photo rvm">
        <img src="${A('assets/img/clinic-room.jpg')}" alt="${L === 'fr' ? 'Cabinet dentaire du Dr. Nafie Fadoua à Tanger' : L === 'en' ? 'Dr. Nafie Fadoua’s dental clinic in Tangier' : 'عيادة د. نافع فدوى بطنجة'}" width="1400" height="1050" loading="lazy" decoding="async" />
      </figure>
      <div class="ab__portrait rv">
        <span class="ab__ph">${ICON.child}<em>${t.about.photoNote}</em></span>
      </div>
    </div>
    <div class="ab__txt">
      <p class="eyebrow rv">${t.about.eyebrow}</p>
      <h2 class="h2 rv">${t.about.h2a}<br/><em>${t.about.h2b}</em></h2>
      <p class="rv">${t.about.p1}</p>
      <p class="rv">${t.about.p2}</p>
      <ul class="ab__stats rv">
        ${t.about.stats.map(s => `<li><b class="count" data-to="${s.n}">0</b><span>${s.l}</span></li>`).join('')}
      </ul>
      <ul class="ab__vals rv">
        ${t.about.values.map(v => `<li>${ICON.check}${v}</li>`).join('')}
      </ul>
    </div>
  </div>
</section>

<!-- ══ REVIEWS ══ -->
<section class="rev">
  <div class="wrap">
    <div class="sec__head">
      <p class="eyebrow rv">${ICON.star}${t.reviews.eyebrow}</p>
      <h2 class="h2 rv">${t.reviews.h2a} <em>${t.reviews.h2b}</em></h2>
      <p class="lead rv">${t.reviews.lead}</p>
    </div>
    <div class="rev__score rv">
      <b>${RATING.score.toString().replace('.', L === 'en' ? '.' : ',')}</b>
      <span class="rev__stars" aria-hidden="true">${ICON.star.repeat(5)}</span>
      <span class="rev__meta">${RATING.count} ${t.reviews.of} · ${t.reviews.badge}</span>
    </div>

    <div class="rev__rail" id="revRail" tabindex="0" role="region" aria-label="${t.reviews.eyebrow}">
      ${REVIEWS.map(r => `
      <figure class="rcard">
        <span class="rcard__stars" aria-label="${r.stars}/5">${ICON.star.repeat(r.stars)}</span>
        <blockquote>${r.text}</blockquote>
        <figcaption>
          <span class="rcard__av" aria-hidden="true">${r.author.trim().charAt(0).toUpperCase()}</span>
          <span class="rcard__who"><b>${r.author}</b><i>${r.when[L] || r.when.fr} · ${t.reviews.src}</i></span>
        </figcaption>
      </figure>`).join('')}
      <a class="rcard rcard--cta" href="${CFG.maps}" target="_blank" rel="noopener">
        <span class="rcard__q">${ICON.star}</span>
        <b>${t.reviews.cta}</b>
        <span aria-hidden="true">${ICON.arrow}</span>
      </a>
    </div>
    <p class="rev__hint rv">${ICON.drag}${t.reviews.hint}</p>
  </div>
</section>

<!-- ══ FAQ ══ -->
<section class="faq" id="faq">
  <div class="wrap faq__wrap">
    <div class="faq__aside">
      <p class="eyebrow rv">${t.faq.eyebrow}</p>
      <h2 class="h2 rv">${t.faq.h2a}<br/><em>${t.faq.h2b}</em></h2>
      <a class="btn btn--wa rv" href="${waBase}" target="_blank" rel="noopener">${ICON.wa}${t.bar.wa}</a>
    </div>
    <div class="faq__list rv">
      ${t.faq.items.map((f, i) => `
      <details class="qa"${i === 0 ? ' open' : ''}>
        <summary><span>${f.q}</span>${ICON.chev}</summary>
        <div class="qa__a"><p>${f.a}</p></div>
      </details>`).join('')}
    </div>
  </div>
</section>

<!-- ══ BOOKING ══ -->
<section class="bk" id="booking">
  <div class="wrap bk__wrap">
    <div class="bk__form-col">
      <p class="eyebrow rv">${ICON.cal}${t.booking.eyebrow}</p>
      <h2 class="h2 rv">${t.booking.h2a}<br/><em>${t.booking.h2b}</em></h2>
      <p class="lead rv">${t.booking.lead}</p>

      <form class="bk__form rv" id="bkForm" novalidate
            data-wa="https://wa.me/${CFG.whatsapp}" data-intro="${esc(t.booking.waIntro)}">
        <div class="fld">
          <label for="bName">${t.booking.name} <i>*</i></label>
          <input id="bName" name="name" type="text" autocomplete="name" placeholder="${t.booking.namePh}" required />
          <small class="err" data-err="name">${t.booking.errName}</small>
        </div>
        <div class="fld">
          <label for="bPhone">${t.booking.phone} <i>*</i></label>
          <input id="bPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="${t.booking.phonePh}" required />
          <small class="err" data-err="phone">${t.booking.errPhone}</small>
        </div>
        <div class="fld fld--full">
          <label for="bSvc">${t.booking.service}</label>
          <select id="bSvc" name="service">
            <option value="">${t.booking.servicePick}</option>
            <option value="${esc(t.booking.urgent)}">⚡ ${t.booking.urgent}</option>
            ${SERVICE_GROUPS.map(g => `<optgroup label="${t.services.groups[g.id].n}">${g.items.map(k => `<option>${esc(t.services.items[k].n)}</option>`).join('')}</optgroup>`).join('')}
          </select>
        </div>
        <div class="fld">
          <label for="bDay">${t.booking.day}</label>
          <input id="bDay" name="day" type="date" />
        </div>
        <div class="fld">
          <label for="bTime">${t.booking.time}</label>
          <select id="bTime" name="time">
            <option value="">${t.booking.timeAny}</option>
            <option>${t.booking.timeAm}</option>
            <option>${t.booking.timePm}</option>
          </select>
        </div>
        <div class="fld fld--full">
          <label for="bMsg">${t.booking.msg}</label>
          <textarea id="bMsg" name="msg" rows="3" placeholder="${t.booking.msgPh}"></textarea>
        </div>
        <button class="btn btn--wa btn--lg btn--block" type="submit">${ICON.wa}${t.booking.submit}</button>
        <p class="bk__or">${t.booking.call} <a href="tel:${CFG.tel1.href}">${CFG.tel1.label}</a> · <a href="tel:${CFG.tel2.href}">${CFG.tel2.label}</a></p>
      </form>
    </div>

    <aside class="bk__side">
      <div class="icard rv">
        <h3>${ICON.clock}${t.booking.hoursTitle}</h3>
        <ul class="hrs">
          ${t.booking.days.map((d, i) => `<li><span>${d}</span><b>${t.booking.hoursVals[i]}</b></li>`).join('')}
        </ul>
        <p class="icard__note">${t.booking.hoursNote}</p>
      </div>
      <div class="icard rv">
        <h3>${ICON.pin}${t.booking.addrTitle}</h3>
        <p class="addr">${t.booking.addr}</p>
        <div class="icard__btns">
          <a class="btn btn--pri" href="${CFG.mapsDir}" target="_blank" rel="noopener">${ICON.pin}${t.booking.dir}</a>
          <a class="btn btn--ghost" href="${CFG.maps}" target="_blank" rel="noopener">${ICON.star}Google</a>
        </div>
      </div>
      <div class="icard icard--map rv">
        <h3>${ICON.globe}${t.booking.mapTitle}</h3>
        <div class="mapbox">
          <iframe title="${t.booking.mapTitle} — ${CFG.brand}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=${CFG.geo.lat},${CFG.geo.lng}&hl=${L}&z=17&output=embed"></iframe>
        </div>
      </div>
    </aside>
  </div>
</section>

</main>

<!-- ══ Footer ══ -->
<footer class="ft">
  <div class="wrap">
    <div class="ft__top">
      <div class="ft__brand">
        <a class="logo logo--ft" href="${href[L]}">${logoMark}<span class="logo__txt"><strong>Centre Dentaire<br/>Messnana</strong><em>${t.footer.tag}</em></span></a>
        <p>${t.footer.about}</p>
        <div class="ft__soc">
          <span>${t.footer.follow}</span>
          <a class="soc soc--ig" href="${CFG.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram — @centre.dentaire.messnana">${ICON.instagram}</a>
          <a class="soc soc--fb" href="${CFG.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook — ${CFG.brand}">${ICON.facebook}</a>
          <a class="soc soc--tt" href="${CFG.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok — @centre.dentaire.me">${ICON.tiktok}</a>
          <a class="soc soc--gg" href="${CFG.maps}" target="_blank" rel="noopener" aria-label="Google — ${t.reviews.cta}">${ICON.star}</a>
        </div>
      </div>
      <div class="ft__cols">
        <div>
          <h4>${t.footer.colCare}</h4>
          ${['implant', 'veneers', 'whitening', 'aligners', 'scan3d'].map(k => `<a href="#services">${t.services.items[k].n}</a>`).join('')}
        </div>
        <div>
          <h4>${t.footer.colClinic}</h4>
          <a href="#about">${t.nav.about}</a>
          <a href="#tech">${t.nav.tech}</a>
          <a href="#results">${t.nav.results}</a>
          <a href="#faq">${t.nav.faq}</a>
        </div>
        <div>
          <h4>${t.footer.colContact}</h4>
          <a href="tel:${CFG.tel1.href}">${CFG.tel1.label}</a>
          <a href="tel:${CFG.tel2.href}">${CFG.tel2.label}</a>
          <a href="${waBase}" target="_blank" rel="noopener">WhatsApp</a>
          <a href="${CFG.maps}" target="_blank" rel="noopener">Google Maps</a>
        </div>
      </div>
    </div>
    <p class="ft__legal">${t.footer.legalNote}</p>
    <div class="ft__btm">
      <span>© <span id="yr"></span> ${CFG.brand} — ${CFG.doctor}. ${t.footer.rights}</span>
      <span class="ft__langs">
        <a href="${href.fr}" ${L === 'fr' ? 'class="on"' : ''}>FR</a>
        <a href="${href.en}" ${L === 'en' ? 'class="on"' : ''}>EN</a>
        <a href="${href.ar}" ${L === 'ar' ? 'class="on"' : ''}>ع</a>
      </span>
    </div>
  </div>
</footer>

<!-- ══ Sticky mobile CTA ══ -->
<div class="mbar">
  <a href="tel:${CFG.tel1.href}">${ICON.phone}<span>${t.bar.call}</span></a>
  <a class="mbar__wa" href="${waBase}" target="_blank" rel="noopener">${ICON.wa}<span>${t.bar.wa}</span></a>
  <a href="#booking">${ICON.cal}<span>${t.booking.eyebrow}</span></a>
</div>

<button class="totop" id="totop" aria-label="${t.a11y.top}">${ICON.chev}</button>
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script src="${A('assets/js/app.js')}" defer></script>
</body>
</html>`;
}

/* One pane of the before/after slider, backed by a real image file. */
function baImg(file, alt, A) {
  return `<img class="ba__img" src="${A('assets/img/' + file)}" alt="${alt}" width="1000" height="478" loading="lazy" decoding="async" />`;
}

/* Clearly-labelled placeholder art for the before/after slider.
   Replaced by the clinic's own consented case photos. */
function baPlaceholder(kind, label, note) {
  const after = kind === 'after';
  const teeth = Array.from({ length: 8 }, (_, i) => {
    const x = 26 + i * 31;
    const skew = after ? 0 : [3, -4, 2, -6, 5, -3, 4, -2][i];
    const y = after ? 60 : 60 + [0, 5, -3, 7, -2, 6, 1, 4][i];
    const w = after ? 26 : 26 - Math.abs(skew) * 0.6;
    return `<rect x="${x}" y="${y}" width="${w}" height="${after ? 56 : 50}" rx="9"
      fill="${after ? '#FFFFFF' : '#E4DBC4'}" transform="rotate(${skew} ${x + 13} ${y + 28})"/>`;
  }).join('');
  return `
  <div class="baph ${after ? 'baph--a' : 'baph--b'}">
    <svg viewBox="0 0 300 170" class="baph__svg" aria-hidden="true">
      <rect width="300" height="170" fill="${after ? '#0E3457' : '#1B2A38'}"/>
      <ellipse cx="150" cy="92" rx="128" ry="66" fill="${after ? '#8E2E4A' : '#6E2C3C'}" opacity=".55"/>
      ${teeth}
      <ellipse cx="150" cy="150" rx="118" ry="26" fill="#000" opacity=".25"/>
    </svg>
    <span class="baph__lbl">${label}</span>
    <span class="baph__note">${note}</span>
  </div>`;
}

module.exports = { render, ICON };
