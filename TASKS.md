# TASKS.md

Open work and optional enhancements for [pjpcode.com](https://pjpcode.com).
Check items off as they are resolved and trim stale completed notes.

## Open items

- [ ] **Dependency housekeeping (optional)** — deduplicate `pjpcode/js/minisearch.js` against the `minisearch` dependency in `package.json`.

## Optional polish (Phase 4)

- [ ] **Structured recipe metadata** — add `schema.org/Recipe` JSON-LD in `_layouts/recipe.njk` for SEO.
- [ ] **RSS feed** — generate an RSS feed for newly added recipes.

## Completed

- [x] **Eleventy migration & deployment** — replaced legacy Word-exported HTML with an Eleventy 3 static site deployed via GitHub Actions to GitHub Pages; decommissioned the old Google Cloud VM (`34.73.98.109`).
- [x] **All 254 recipes converted to Markdown** — `0001`–`0254` structured with `## Ingrédients`, `## Préparation`, and optional `## Observations`, including handwritten scans, DOCX/PDF placeholders, recipe #131, and rescued orphans (#95, #167, #204, #249, #250, #254).
- [x] **Legacy cleanup** — deleted all `RM_*` archive files and `pjpcode/orphan/`; moved utility files to `pjpcode/files/` and reader letter to `pjpcode/commentaires/pierre.md`.
- [x] **Standardized `.html` URLs** — consistent `.html` extensions across `voici.html`, `recettes_alpha.html`, `recettes_liste_par_numeros.html`, `photos.html`, `recherche.html`, and all recipe pages.
- [x] **Client-side keyword search** — `/pjpcode/recherche.html` powered by MiniSearch and build-time `/pjpcode/search-index.json`.
- [x] **Curated photo gallery** — `/pjpcode/photos.html` with 167 photos (88 primary), Fisher-Yates + coprime-stride dispersal shuffle, dynamic counts, mobile captions, and primary/all view toggle.
- [x] **Live kitchen calculators** — combined interactive tools page at `/pjpcode/files/list.html` (`pjpcode/js/outils.js`) covering oven thermostat (°C/°F/Th), US ↔ metric volumes & weights, everyday containers & dry ingredients, and guest portion scaling, audited against all 4 original files; renamed `récipients_et_unités.doc` to ASCII (`recipients_et_unites.doc`).
- [x] **Wave 2 site, UX, accessibility & print sweep** — scoped `.eleventy.js` JS passthrough (stopped leaking `pjpcode.11tydata.js`), excluded unlinked broken `pjpcode/lisez moi d'abord.htm` from `_site/`, flattened recipe `0086` `subtitle:` into `title:`, added lazy image loading, fixed `_data/searchIndex.js` `###` truncation & Markdown leaks, made `search.js` highlighting accent/ligature-insensitive & entity-safe with `?q=` URL sync, added shared header nav & recipe prev/next, added `pdf`/`docx` flags to recipes `0155`/`0160`/`0247` (plus `0247/image-02.jpg`), normalized `0143` flags to booleans, replaced hardcoded `253` counts with `{{ recipes.length }}`, fixed `.photo-grid img` margin leak & WCAG AA contrast, added keyboard/ARIA polish, added PR build checks in `.github/workflows/deploy.yml`, and added `@media print` stylesheet.
