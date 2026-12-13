# Adding a client's photos to the Projects page

You do **not** need to touch any code. Every project has three photo slots, and each
slot always has the same file name — so a new photo simply **replaces** the old one.

---

## The three files per project

Look in `public/images/`. Each project has exactly these three:

| What the client sends | File to replace |
| --- | --- |
| The 3D design / render | `<project>-design.jpg` |
| The photo from site, during the build | `<project>-build.jpg` |
| The finished building | `<project>-after.jpg` |

The four projects in the site right now:

| Project | Design | Under construction | Completed |
| --- | --- | --- | --- |
| Four-Bedroom Maisonette | `runda-maisonette-design.jpg` | `runda-maisonette-build.jpg` | `runda-maisonette-after.jpg` |
| Three-Storey Office Block | `town-office-block-design.jpg` | `town-office-block-build.jpg` | `town-office-block-after.jpg` |
| Open-Plan Office Refurbishment | `westlands-refit-design.jpg` | `westlands-refit-build.jpg` | `westlands-refit-after.jpg` |
| Retail & Office Conversion | `retail-block-design.jpg` | `retail-block-build.jpg` | `retail-block-after.jpg` |

## The steps

1. Save the client's photo with the **same name** as the file you are replacing,
   e.g. `town-office-block-design.jpg`.
2. Drag it into `public/images/` and choose **Replace** when VS Code asks.
3. Reload the site. If the old photo is still showing, press **Ctrl + Shift + R**
   (hard reload) — the browser was showing a cached copy.

That's it. The card in the Projects page and on the Home page updates by itself,
because both read the same three files.

## Photo tips

- **JPG** is safest. PNG also works if you name it `.png` in `content.js` — but then
  keep the name the same there.
- Landscape photos look best (the card is 4:3). 1200–1600 pixels wide is plenty;
  a 10 MB phone photo still works, it is just a slower download.
- The three photos should be **the same building from the same angle** — that is the
  whole point of the card.
- Optional: if a `-design.webp` / `-build.webp` / `-after.webp` file also exists with
  the same name, the site serves that (it is smaller). If you only replace the JPG,
  the site will keep serving the old WebP. **So also delete the matching `.webp`
  file** (or replace it too) when you swap a photo.

## Where the rest of the card comes from

The name, price, and the three spec values (type · plot · built area) are in
`src/data/content.js`. Find the project (they are in page order) and edit these lines:

```js
title: 'Three-Storey Office Block',
category: 'Commercial',              // Residential | Commercial | Renovation
price: 'From KSh 48,000,000',        // <- your real figure
specs: { type: 'Commercial block', plot: '0.5 acre', built: '1,850 m²' },
```

## Adding a brand-new project

Copy a whole `{ ... }` block in that file, edit the text, and give it a new `id`.
Then add three photos named after that `id`, e.g. for `id: 'thika-bungalow'`:

```
public/images/thika-bungalow-design.jpg
public/images/thika-bungalow-build.jpg
public/images/thika-bungalow-after.jpg
```

and point the three lines at them:

```js
design: asset('/images/thika-bungalow-design.jpg'),
build: asset('/images/thika-bungalow-build.jpg'),
after: asset('/images/thika-bungalow-after.jpg'),
```

## Adding many projects at once

Nothing to change in the layout — it grows with the list:

- **Projects page** shows 9 cards, then a **"Show 9 more projects"** button with a
  "Showing 9 of 24" counter underneath.
- **Home page** shows 4 cards with the same button.

So you can add 10 or 50 projects to `content.js` and both pages stay tidy.
(Tried with 24 projects: 9 cards, button click → 18, no errors.)

### Making the photos smaller before you upload them

Phone photos are often 3–5 MB each. Three per project adds up, so if you can,
resize to **1600 pixels wide** first. Any of these work:

- Windows: right-click → **Resize pictures** (PowerView), or Microsoft Photos → "Resize"
- Mac: Preview → Tools → **Adjust Size** → 1600 px
- Or ask me and I will compress a batch for you.

### Optional: WebP copies

The site loads faster with a smaller `.webp` beside each `.jpg`. If you want them
generated for a whole batch of photos, ask me — I can produce all of them in one go.
If you skip it, the site simply serves the JPGs.

## One last thing: the browser cache

`src/lib/asset.js` has a line `export const ASSET_VERSION = '2026-12-13c'`.
If you replace photos and your own browser still shows the old ones after a normal
reload, change that ending (`...-d`, `...-e` …) and reload. Visitors who have never
seen the site always get the new photos.
