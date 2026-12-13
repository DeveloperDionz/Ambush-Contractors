# Ambush Contractors Ltd — website

React + Vite + Tailwind CSS v4 single-page site with seven routes.

## Run

```bash
npm install      # one time, after unzipping
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview
```

## What is not in this folder

`node_modules/` is not included (it is 170 MB and rebuilt by `npm install`).
`dist/` is created by `npm run build`. Nothing else is missing: every page,
image, font, logo and data file is here.

## Adding project photos

See **[HOW-TO-ADD-PHOTOS.md](HOW-TO-ADD-PHOTOS.md)** — every project has three
fixed file names in `public/images/` (`<project>-design.jpg`, `-build.jpg`,
`-after.jpg`), so a new photo just replaces the old file. No code changes needed.

## Structure

```
src/
  App.jsx                  routes + per-page meta
  main.jsx                 Router, fonts (Archivo + Inter, self-hosted), global CSS
  index.css                Tailwind import, theme tokens, blueprint textures
  data/
    hero.js                hero slides: images, kickers, headline segments
    site.js                company details, nav, form options
    content.js             services, projects (photo paths, price, specs), testimonials
    standards.js           certifications, licences, memberships, FAQ
  components/
    HeaderHero.jsx         Brixon-style hero: slat image sweep, typing headline,
                           pinned nav, cursor reveal (home page only)
    Navbar.jsx             sticky nav bar, all 7 links + utility bar (inner pages)
    Footer.jsx
    UI.jsx                 Button, SectionHeading, PageHero, StatStrip, Picture
    Icons.jsx              inline SVG icon set + star ratings
    StageGallery.jsx       three-stage badge + tab helper used by the project cards
    ProjectCard.jsx        one card per project: 3D design → under construction →
                           completed, photo swaps inside the same card
    WhatsAppButton.jsx     floating "chat on WhatsApp" button (all pages)
    TestimonialCarousel.jsx rotating reviews with photos + star ratings
    ContactCTA.jsx
    Seo.jsx                per-page title / description / OG tags
    ScrollManager.jsx      scroll to top, honour #anchors
  pages/                   Home, Services, Projects, About, Testimonials,
                           Standards, Contact
public/
  images/                  WebP + JPEG (hero slides, 4 projects × 3 stages, team, 4 client photos)
  images/logo-mark.png     gold AA monogram, transparent PNG (header, footer, contact panel)
  images/logo-full.png     full lockup with the wordmark (social sharing / print)
  favicon.svg              navy tile + gold monogram
  robots.txt, sitemap.xml, favicon.svg
```

## Notes

- **Navigation**: every page link (Home, Services, Projects, About, Testimonials, Our Standards, Contact) is always visible in a bar at the top — inline on ≥lg screens, wrapped pills below it. There is no hamburger menu.
- **Home page header** (`src/components/HeaderHero.jsx`) follows the Brixon component pattern: oversized wordmark, vertical-slat image sweep between 4 slides, typewriter headline with muted segments, orange/outline CTA pair, side visual card, slide dots, cursor-driven slat reveal, and a sticky top bar listing all seven pages (inline on desktop, a wrapped two-row link rail on phones — no hamburger). Copy, images and kickers live in `src/data/hero.js`. Inner pages use the standard sticky `Navbar`.
- **Design tokens** live in `src/index.css` (`--navy`, `--steel`, `--amber`, `--paper`, `--line`).
- **Textures**: the blueprint grid overlay and hazard-stripe dividers were removed on request — only the flat navy panels and the photos carry the theme now.
- **Blueprint textures**: `.bp-grid` / `.bp-grid-light` grid overlays, `.stripes` hazard divider.
- **Image caching**: every image is loaded through `asset()` in `src/lib/asset.js`. Bump `ASSET_VERSION` after replacing artwork so browsers fetch the new file, and the dev server sends `Cache-Control: no-store` for `/images/`.
- **Images** ship as WebP with a JPEG fallback via `<Picture>` (`src/components/UI.jsx`), all lazy-loaded except the hero.
- **WhatsApp**: every WhatsApp button/link uses `whatsappLink()` in `src/data/site.js` and opens a direct chat with +254 723 605 337 in a new tab, optionally pre-filled (the contact form pre-fills name, project type, location, budget and scope).
- **Projects** are shown in three stages — `design` (3D render), `build` (under construction) and `after` (completed). Add new projects in `src/data/content.js` with those three image paths and matching `…Alt` text.
- **Quote form** is client-side validated, then hands off to the user's mail client (`mailto:`) with a WhatsApp fallback — there is no backend, so nothing is stored. To collect submissions server-side, point `onSubmit` in `src/pages/Contact.jsx` at your endpoint.
- **Canonical domain** in `index.html`, `robots.txt`, `sitemap.xml` and `src/components/Seo.jsx` is `https://www.ambushcontractors.co.ke/` — update if the site goes live elsewhere.
- **Deploying**: because routing is client-side, configure the host to rewrite unknown paths to `/index.html` (Netlify `_redirects`, Vercel rewrites, nginx `try_files`).
- The Google Map on the contact page is an `iframe` embed of Kiambu Polytechnic on Kiambu Road — swap the `mapEmbed` value in `src/data/site.js` for an exact place ID once the office pin is on Google Maps.
