# PJP Code

A static website serving the **PJP code**, a French family cookbook by Françoise and Jean-Pierre Bourdier, live at [pjpcode.com](https://pjpcode.com).

The site contains **254 recipes** (`0001`–`0254`) authored in Markdown and built with [Eleventy 3](https://www.11ty.dev/) (`@11ty/eleventy`), deployed to GitHub Pages via GitHub Actions.

## Features

- **Three recipe indices:** numbered sommaire (`voici.html`), French-collated alphabetical list (`recettes_alpha.html`), and compact numeric list (`recettes_liste_par_numeros.html`).
- **Client-side keyword search:** fuzzy, accent-normalized search by title, ingredient, or recipe number at `/pjpcode/recherche.html`, powered by [MiniSearch](https://lucaong.github.io/minisearch/) and a build-time JSON index.
- **Curated photo gallery:** `/pjpcode/photos.html` displays 167 photographs (88 primary dish/step shots) with a dispersal shuffle and a primary/all view toggle.
- **Kitchen calculators & reference tools:** combined interactive calculator page at `/pjpcode/files/list.html` (oven thermostat, US ↔ metric volumes & weights, everyday containers & dry ingredients, guest portions) powered by `pjpcode/js/outils.js`, with downloadable copies of all 4 original files.
- **Print-ready recipes:** `@media print` stylesheet in `pjpcode/style.css` hides navigation chrome and expands all calculator panels for clean kitchen printing.
- **Preserved origin pages:** the original splash page (`/index.html`) and cooks' welcome page (`/pjpcode/indexpjpcode.html`) remain intact as originally written.

## Architecture & Navigation Flow

### Navigation flow

1. `/index.html` — original splash page linking into the cookbook.
2. `/pjpcode/indexpjpcode.html` — welcome page with the cooks' photo (`nous_deux.jpg`), linking to `voici.html`.
3. `/pjpcode/voici.html` — Eleventy-generated **sommaire** linking to all 254 recipes, search, photo gallery, utility files, and reader comments.

### Build pipeline

- **Recipe data & indices:** `_data/recipes.js` holds the 254 verbatim lowercase navigation titles. `_data/recipesAlpha.js` sorts the same list using `Intl.Collator('fr')`. Both feed `voici.md`, `recettes_alpha.md`, and `recettes_liste_par_numeros.md`.
- **Search index:** `_data/searchIndex.js` reads each `recipe.md` at build time to extract the Title Case heading and `## Ingrédients` section. `pjpcode/search-index.njk` outputs `/pjpcode/search-index.json`, which is loaded client-side by `pjpcode/js/minisearch.js` and `pjpcode/js/search.js`.
- **Photo gallery:** `_data/photos.js` lists curated real photography across the collection (excluding manuscript scans and diplomas) for `pjpcode/photos.md`.
- **Flat `.html` URLs:** `pjpcode/pjpcode.11tydata.js` sets `permalink: "{{ page.filePathStem }}.html"` so URLs match the on-disk layout rather than rewriting to `/foo/index.html`.
- **Kitchen calculators:** `pjpcode/files/list.md` + `pjpcode/js/outils.js` provide four tabbed, URL-hash-addressable calculators (zero runtime Excel/Word parsing) while keeping the original `.pdf`/`.xls`/`.doc` downloads.
- **Templates & styling:** `_layouts/recipe.njk` wraps recipe pages (prev/next navigation, optional PDF/Word download links, print button), `_layouts/page.njk` wraps index/utility pages, and both share a compact header nav and `pjpcode/style.css` (with `@media print` rules).
- **Eleventy config:** `.eleventy.js` defines the `pad` Nunjucks filter, adds `loading="lazy" decoding="async"` to Markdown-rendered images, and passthrough-copies static assets (images, PDFs, DOCX/DOC, XLS, CSS, `pjpcode/js/**/*.js`, preserved HTML, `index.html`, `CNAME`, and `.nojekyll`).

## Directory Map

```text
.
├── .eleventy.js                    # Eleventy configuration, passthroughs, pad filter
├── .eleventyignore                 # Excludes root docs, node_modules, _site, .github
├── .github/workflows/deploy.yml    # GitHub Pages build & deploy workflow
├── .gitattributes                  # LF normalization (* text=auto)
├── .nojekyll                       # Disable Jekyll processing on GitHub Pages
├── CNAME                           # Custom domain (pjpcode.com)
├── index.html                      # Preserved root splash page
├── package.json                    # Scripts & dependencies (Eleventy 3, MiniSearch)
├── AGENTS.md                       # AI coding assistant guide & conventions
├── README.md                       # Project documentation (this file)
├── TASKS.md                        # Open items & optional future polish
├── _data/
│   ├── photos.js                   # Curated gallery data (167 photos, 88 primary)
│   ├── recipes.js                  # 254-entry verbatim lowercase nav-title list
│   ├── recipesAlpha.js             # French-collated alphabetical recipe list
│   └── searchIndex.js              # Build-time title + ingredients extractor
├── _layouts/
│   ├── page.njk                    # Layout for index, search, gallery, and utility pages
│   └── recipe.njk                  # Layout for individual recipes
└── pjpcode/
    ├── pjpcode.11tydata.js         # Keeps flat .html permalinks
    ├── style.css                   # Shared site stylesheet
    ├── indexpjpcode.html           # Preserved welcome page with cooks' photo
    ├── lisez moi d'abord.htm       # Preserved legacy info page (excluded from _site/)
    ├── nous_deux.jpg               # Cooks' photo
    ├── voici.md                    # Sommaire (/pjpcode/voici.html)
    ├── recettes_alpha.md           # Alphabetical index (/pjpcode/recettes_alpha.html)
    ├── recettes_liste_par_numeros.md # Numeric index (/pjpcode/recettes_liste_par_numeros.html)
    ├── photos.md                   # Photo gallery (/pjpcode/photos.html)
    ├── recherche.md                # Search page (/pjpcode/recherche.html)
    ├── search-index.njk            # Generates /pjpcode/search-index.json
    ├── js/
    │   ├── minisearch.js           # Bundled MiniSearch library
    │   ├── outils.js               # Live kitchen calculators & tab switching
    │   └── search.js               # Client-side search UI logic
    ├── commentaires/
    │   └── pierre.md               # Reader letter from Pierre
    ├── files/
    │   ├── list.md                 # Live kitchen calculators + original downloads
    │   ├── four_mesures_us_et_eu.pdf
    │   ├── recipients_et_unites.doc
    │   ├── thermostat.xls
    │   └── weights_and_measures.xls
    └── recipes/
        └── XXXX/                   # Zero-padded recipe folders (0001–0254)
            ├── recipe.md           # Source of truth (Markdown + front matter)
            ├── image-01.<ext>      # Optional zero-padded images
            └── recipe.{pdf,docx}   # Optional downloadable copies
```

## Local Development

**Prerequisites:** Node.js 20+ and npm.

```bash
npm install      # Install dependencies
npm run serve    # Start local dev server at http://localhost:8080 (live reload)
npm run build    # One-shot production build into _site/
npm run clean    # Delete the generated _site/ directory
```

Always preview the site through `npm run serve` (or another server rooted at `_site/`) rather than opening HTML files directly from disk — absolute paths such as `/pjpcode/style.css` and `/pjpcode/search-index.json` require `_site/` as the document root.

## Adding a Recipe

1. **Create the recipe folder and Markdown file:** add `pjpcode/recipes/XXXX/recipe.md` using a four-digit zero-padded number (e.g., `0255`).

   ```markdown
   ---
   layout: recipe
   number: 255
   title: "Titre en casse de titre"
   # subtitle: "Sous-titre optionnel"
   # pdf: true
   # docx: true
   ---

   ## Ingrédients

   - ...

   ## Préparation

   1. ...

   ## Observations

   - ...
   ```

2. **Add media (optional):** save images in the same folder as `image-01.jpg`, `image-02.jpg`, … matching the original file extension. If providing downloadable copies, name them `recipe.pdf` / `recipe.docx` and enable the corresponding front matter flag(s).
3. **Register in navigation:** append an entry to `_data/recipes.js` with the recipe number, verbatim lowercase title, and href:

   ```js
   {"number": 255, "title": "titre en minuscules", "href": "/pjpcode/recipes/0255/recipe.html"},
   ```

4. **Add to gallery (optional):** add dish or preparation photos to `_data/photos.js` if you want them featured on `/pjpcode/photos.html`.
5. **Verify locally:** run `npm run serve` and check the new recipe page, all three indices, search results, and (if applicable) the photo gallery.

## Deployment

Deployment is automated by `.github/workflows/deploy.yml`:

- Triggers on push to `master` or manual `workflow_dispatch` (and runs a build-only check on pull requests targeting `master`).
- Checks out the repository, sets up Node.js 20 with npm caching, runs `npm ci` and `npm run build`.
- Uploads `_site/` and publishes it to GitHub Pages.
- Custom domain routing (`pjpcode.com`) is configured via the root `CNAME` file; `.nojekyll` bypasses Jekyll processing.

## Project Documentation

- `TASKS.md` — open items, pending decisions, and optional future enhancements.
- `AGENTS.md` — concise conventions and guardrails for AI coding assistants.
