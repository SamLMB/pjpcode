# AGENTS.md

This file provides guidance to AI coding assistants when working with code in this repository.

## What this repo is

A static website serving the **PJP code**, a French family cookbook hosted at `pjpcode.com`. Built with [Eleventy 3](https://www.11ty.dev/) (`@11ty/eleventy`): 254 recipes are authored in Markdown, index/search/gallery pages are generated, and static assets (images, PDFs, Word/Excel files, CSS, JS, preserved entry pages) are passed through unchanged. `npm run serve` runs the local dev server at `http://localhost:8080`.

The two legacy entry pages (`/index.html` and `pjpcode/indexpjpcode.html`) are preserved as the original author wrote them — **do not restyle them**. Generated content starts at `pjpcode/voici.html`.

## Site structure and navigation flow

1. `/index.html` — root splash page; links to `pjpcode/indexpjpcode.html`.
2. `pjpcode/indexpjpcode.html` — photo of the cooks (`nous_deux.jpg`); the photo links to `voici.html`.
3. `pjpcode/voici.html` — the **sommaire**: numbered list of all 254 recipes generated from `pjpcode/voici.md` and `_data/recipes.js`.

Additional generated pages under `pjpcode/`:

- `recettes_alpha.html` — alphabetical index (French-collated via `_data/recipesAlpha.js`).
- `recettes_liste_par_numeros.html` — simplified numeric index.
- `recherche.html` — client-side MiniSearch keyword search backed by `search-index.json` (generated from `search-index.njk` + `_data/searchIndex.js`).
- `photos.html` — curated photo gallery driven by `_data/photos.js` with primary/all toggle and dispersal shuffle.
- `files/list.html` — combined live kitchen calculators (oven thermostat, US ↔ metric volumes/weights, everyday containers & dry ingredients, guest portions) powered by `js/outils.js`, plus downloads for the 4 original reference files.
- `commentaires/pierre.html` — reader letter from Pierre in Australia.

### Adding a recipe

1. Create `pjpcode/recipes/XXXX/recipe.md` (four-digit zero-padded number) and any `image-NN.<ext>` files.
2. Append `{ number, title, href }` to `_data/recipes.js` (`title` is verbatim lowercase; `href` is `"/pjpcode/recipes/XXXX/recipe.html"`).
3. Optionally add dish/process photos to `_data/photos.js`.

Index pages and `search-index.json` regenerate automatically on build.

## Recipe storage layout

Each recipe lives in `pjpcode/recipes/XXXX/` where `XXXX` is the four-digit zero-padded recipe number (e.g., `pjpcode/recipes/0001/`, `pjpcode/recipes/0030/`, `pjpcode/recipes/0254/`). The deployed URL is `pjpcode.com/pjpcode/recipes/0030/recipe.html` — flat `.html` URLs are preserved by `pjpcode/pjpcode.11tydata.js` (`permalink: "{{ page.filePathStem }}.html"`).

Inside each folder:

- `recipe.md` — **source of truth.** Front matter: `layout: recipe`, `number:`, Title Case `title:`, optional `subtitle:`, and optional `pdf:`/`docx:` flags (linked from `_layouts/recipe.njk` when set). Standard body sections: `## Ingrédients`, `## Préparation`, and optional `## Observations`.
- `recipe.pdf` / `recipe.docx` — optional downloadable Word/PDF copies (present on recipes 143+ and a few older ones).
- `image-01.<ext>`, `image-02.<ext>`, … — recipe images, two-digit zero-padded in appearance order, preserving original extension (`.jpg`, `.png`, `.gif`).

Top-level contents of `pjpcode/`:

- Generated Markdown/Nunjucks sources: `voici.md`, `recettes_alpha.md`, `recettes_liste_par_numeros.md`, `photos.md`, `recherche.md`, `search-index.njk`.
- Shared assets & config: `style.css`, `pjpcode.11tydata.js`.
- Preserved legacy pages & image: `indexpjpcode.html`, `lisez moi d'abord.htm`, `nous_deux.jpg`.
- Subdirectories: `recipes/` (254 recipe folders), `js/` (`minisearch.js`, `search.js`, `outils.js`), `files/`, `commentaires/`.

See `TASKS.md` for open items and optional future polish.

## Eleventy build

```text
package.json                        # Eleventy 3 + MiniSearch scripts/deps
.eleventy.js                        # Config (input ., output _site), passthroughs, pad filter
.eleventyignore                     # Excludes root docs (README.md, AGENTS.md, TASKS.md), etc.
_layouts/
  recipe.njk                        # Recipe page template
  page.njk                          # Generic page template (indices, search, gallery, etc.)
_data/
  recipes.js                        # 254-entry verbatim lowercase nav list
  recipesAlpha.js                   # French-collated alphabetical view of recipes.js
  searchIndex.js                    # Build-time title + ingredient extractor for search
  photos.js                         # Curated photography list for photos.html
.github/workflows/deploy.yml        # GitHub Pages deploy via Actions
pjpcode/
  style.css                         # Shared stylesheet
  pjpcode.11tydata.js               # Flat .html permalink directory data
  voici.md                          # Sommaire
  recettes_alpha.md                 # Alphabetical index
  recettes_liste_par_numeros.md     # Numeric index
  photos.md                         # Photo gallery
  recherche.md                      # Client-side search page
  search-index.njk                  # Outputs /pjpcode/search-index.json
  js/                               # minisearch.js, search.js, outils.js
  files/                            # Utility reference files + live calculators (list.md)
  commentaires/                     # Reader letter (pierre.md)
  recipes/XXXX/recipe.md            # 254 recipe source files (0001–0254)
```

**Why two title sources:** Each `recipe.md` uses a Title Case `title:` for its page heading, while `_data/recipes.js` keeps the verbatim lowercase titles from the original `voici` page for the navigation lists. They are intentionally separate — do not collapse them into one source.

**Local commands:**

- `npm install` — install dependencies.
- `npm run build` — one-shot build to `_site/`.
- `npm run serve` — dev server at `http://localhost:8080` with live reload. Serve `_site/` as document root so absolute paths like `/pjpcode/style.css` resolve properly.
- `npm run clean` — remove `_site/`.

**Note:** `.eleventyignore` excludes root Markdown docs (`README.md`, `AGENTS.md`, `TASKS.md`) so they are never published to `_site/`.

**Deploy:** `.github/workflows/deploy.yml` runs `npm run build` on pull requests targeting `master` and deploys `_site/` to GitHub Pages on push to `master` (or manual `workflow_dispatch`).

## Conventions & gotchas

- **Encodings:** All Markdown files, Nunjucks templates, and `/index.html` are UTF-8. The preserved legacy pages (`pjpcode/indexpjpcode.html` and the unlinked `pjpcode/lisez moi d'abord.htm`, kept on disk only and excluded from `_site/`) are ASCII HTML using HTML entities — leave them untouched.
- **Navigation & printing:** `_layouts/page.njk` and `_layouts/recipe.njk` share a compact header nav (`Sommaire`, `A–Z`, `Recherche`, `Photos`, `Outils`). Recipe pages include build-time prev/next navigation from `_data/recipes.js` and an `Imprimer` button backed by `@media print` rules in `pjpcode/style.css`.
- **Passthrough & images:** `.eleventy.js` scopes JS passthrough copying to `pjpcode/js/**/*.js` (never `pjpcode/**/*.js`, which would publish `pjpcode.11tydata.js`), and automatically adds `loading="lazy" decoding="async"` to Markdown-rendered images.
- **Filenames:** Filenames inside `pjpcode/recipes/XXXX/` are lowercase and normalized (`recipe.md`, `recipe.{pdf,docx}`, `image-NN.<ext>`).
- **Line endings:** `.gitattributes` sets `* text=auto` LF normalization; keep this in mind if commits show whitespace-only diffs on legacy files.
