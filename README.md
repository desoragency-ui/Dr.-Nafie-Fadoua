# Centre Dentaire Messnana — website

Trilingual (FR / EN / AR-RTL) site for **Dr. Nafie Fadoua**, chirurgienne-dentiste, Mesnana — Tanger.
Static HTML/CSS/JS. No framework, no build tooling beyond Node for templating.

```bash
node build.js        # renders the 3 pages + sitemap.xml + robots.txt + favicon
```

Then open `index.html`, or serve the folder:

```bash
python -m http.server 8200
```

## Structure

| Path | What it is |
|---|---|
| `src/content.js` | **All copy + practice facts, in all 3 languages.** Edit here, never in the HTML. |
| `src/template.js` | Page markup, SVG icon set, JSON-LD, before/after placeholder art. |
| `build.js` | Renders `index.html` (FR), `en/index.html`, `ar/index.html`. |
| `assets/css/styles.css` | Design system. Logical properties → RTL mirrors automatically. |
| `assets/js/app.js` | Reveals, filters, before/after drag, counters, form → WhatsApp. |
| `assets/img/` | Photography. |

Generated files (`index.html`, `en/`, `ar/`, `sitemap.xml`, `robots.txt`) are **overwritten by every build** — edit `src/`, then rebuild.

## Brand

Palette taken from the clinic's own logo (teal tooth mark + deep navy on white):

- navy `#123A63` / `#0A2340` — authority, headings, primary buttons
- teal `#1FB6BC` / `#159AA0` — accents, icons, hover
- cool off-white `#F4F8FA` — page ground

Type: **Instrument Serif** (display) + **Plus Jakarta Sans** (UI) for FR/EN.
Arabic swaps both to **IBM Plex Sans Arabic** — a Latin serif cannot set Arabic.

## What works

- **Booking** — the form composes a prefilled WhatsApp message to `+212 665 06 28 44` and opens it. No backend, nothing to host, works the day it ships. Phone links go to the landline.
- **SEO** — one real crawlable page per language, `hreflang` + `x-default`, canonical, OG/Twitter, sitemap, robots, and three JSON-LD blocks: `Dentist` (address, geo, hours, 26 `MedicalProcedure` entries, social profiles), `FAQPage` (8 Q&As), `WebSite`.
- **All 26 services** listed and filterable by 8 categories.
- **Before/after** drag slider — pointer, keyboard (range input) and RTL-aware.
- **Animations** — hero line reveal, scroll reveals with stagger, animated counters, marquee, parallax hero, accordion. All disabled under `prefers-reduced-motion`.
- **Accessibility** — skip link, visible focus rings, labelled fields with inline errors, ≥44px touch targets, semantic headings, `aria-*` on menus/drawer.

## ⚠️ Replace before going live

These are placeholders or unverified. Do not publish as-is.

1. **Domain** — `CFG.site` in `src/content.js` is `https://centredentairemessnana.ma`. Canonical, hreflang and sitemap all derive from it. Set the real domain, then rebuild.
2. **Opening hours — needs fixing in two places.** Her Google Business listing currently claims **"Open 24 hours", 7 days a week**, which is almost certainly a misconfiguration and makes the listing look untrustworthy. The site does *not* repeat that claim; `CFG.hours` and `booking.hoursVals` hold a plausible placeholder with a visible "to confirm" note. Get the real hours from Dr. Nafie, put them in `CFG.hours` (feeds JSON-LD) and `booking.hoursVals` (feeds the visible table), **and correct the Google listing too** — mismatched hours between site and listing hurt local ranking.
3. **Before/after imagery — currently a LABELLED SIMULATION, not a patient case.**

   The slider resolves in three tiers, highest wins (see `hasRealCase` / `hasSim` in `src/template.js`):

   | Tier | Files | Label shown |
   |---|---|---|
   | 1 — real case | `assets/img/before.jpg` + `after.jpg` | none |
   | 2 — simulation | `assets/img/sim-before.jpg` + `sim-after.jpg` | badge in slider + amber disclosure note |
   | 3 — empty | neither present | placeholder art |

   Tier 2 is live. Those two files were cut from an image supplied as "a patient result" that is in
   fact **AI-generated** — it carries a Google-signed C2PA credential with
   `digitalSourceType = trainedAlgorithmicMedia` and has no camera EXIF. It is therefore presented
   as an illustration and never as Dr. Nafie's work: `SIMULATION` is burned into the pixels by
   `tools/split_ba.py`, shown as a badge in the slider, stated in the alt text, and spelled out in a
   disclosure line in all three languages. It is deliberately **excluded** from the `Dentist`
   JSON-LD — no `image`, no `review`, no outcome claim.

   **To replace with the real thing:** save one genuine case as `assets/img/before.jpg` +
   `assets/img/after.jpg` and run `node build.js`. Tier 1 takes over and the badge, the alt-text
   suffix and the disclosure note all disappear by themselves — no code change. Requires **written
   patient consent**. Shoot both frames the same way: same angle, same lighting, same distance,
   same crop. Mismatched framing exaggerates the difference and undermines the very claim you are
   making. Delete the `sim-*.jpg` pair once a real case is in.
4. **Patient reviews — done, and real.** Four genuine 5-star reviews are pulled from her Google Business listing (place `ChIJh7zZzraHCw0RJGPQcte_Zqo`) and live in `REVIEWS` in `src/content.js`, alongside the true aggregate `RATING = 4.8 / 144`. They are quoted verbatim and *not* translated — a testimonial stays in the language the patient wrote it in.
   - The listing also holds **one 1-star complaint** (pricing clarity / reception). It is not reproduced on her own marketing page, which is normal practice — but that is exactly why the real 4.8/144 aggregate and a link to the full listing are shown on every page, so nothing is overstated.
   - `aggregateRating` + `review` are in the `Dentist` JSON-LD, so Google can show star snippets. **These must stay truthful**: if you edit the copy, keep the numbers matching the live listing, and refresh them when the count moves.
   - To refresh: re-pull the listing and update `REVIEWS`/`RATING`, then rebuild.
5. **Her logo** — `logoMark` in `src/template.js` is now a faithful **vector redraw of her actual logo** (two-stroke tooth + "C.D.M"), because the only public copy is a 150×150 JPEG on her Instagram, too low-res and compression-artefacted to ship. Colours are sampled from that original: `#4C6967` slate teal-green (left stroke), `#397FBA` azure (right stroke), `#74BBF1` sky highlight. **Ask her for the original vector (AI/EPS/SVG)** and swap it in for print and large sizes.
6. **Her portrait** — the about section has a labelled empty slot.
7. **Email** — `CFG.email` is invented. Set it or remove it.
8. **Languages spoken** — the site claims Arabic / French / English. Confirm.
9. **Insurance** — the FAQ answer deliberately says "contact us to check your cover" rather than naming CNSS/AMO/mutuelles. Only make it specific once she confirms what she accepts.
10. **No prices anywhere** — by design; the copy routes to a written quote after examination. Add prices only if she wants them public.

## Generating imagery (DashScope / Alibaba Model Studio)

`tools/dashscope_gen.py` generates the remaining photography and an optional ambient hero clip,
then optimises and writes straight into `assets/`. Key comes from the environment only:

```bash
export DASHSCOPE_API_KEY="sk-..."            # git-bash; or setx on Windows
python tools/dashscope_gen.py --probe        # which models is this key allowed to use?
python tools/dashscope_gen.py                # the 5 missing stills
python tools/dashscope_gen.py --video-only   # ambient hero clip (wan3.0-video)
python tools/dashscope_gen.py --only hero --force   # replace an existing shot
```

Region: international / Singapore (`dashscope-intl.aliyuncs.com`). Image via
`text2image/image-synthesis`, video via `video-generation/video-synthesis`, both async + polled.

**Status as of this build: the supplied key authenticates but every model returns
`AccessDenied.Unpurchased`** — image, video, and even plain `qwen-plus` chat. That is an account
entitlement problem, not a code problem. The same key is rejected outright (`InvalidApiKey`) on the
Beijing host, which confirms it is an international-region key. To unblock, in Alibaba Cloud
Model Studio (Singapore): activate Model Studio, enable pay-as-you-go billing, then activate the
Wan / Qwen-Image models. Re-run `--probe` — when it prints an OK line, the generator works as-is.

## Swapping images

Drop replacements into `assets/img/` using the same filenames — no code change needed:

| File | Used for | Ratio |
|---|---|---|
| `hero.jpg` | hero background | 16:9, ≥1920px wide |
| `clinic-room.jpg` | about section | 4:3 |
| `aligners.jpg` | technology, left | 1:1 |
| `crowns.jpg` | technology, right | 1:1 |

Current photos are AI-generated interiors/macros that happen to match her navy+teal identity. **Real photos of her actual clinic will convert better** — swap them when available. Keep them under ~200 KB each (progressive JPEG, ~82 quality).

## Medical-claims discipline

The copy makes no guarantee of results, names no statistic that isn't verifiable, and carries a variability disclaimer under the before/after slider plus a "does not replace a consultation" note in the footer. The only hard numbers used are **24 years of experience** (from her own Instagram bio) and **26 services** (counted from her published list of acts). Keep it that way.
