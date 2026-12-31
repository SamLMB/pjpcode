---
layout: page
title: Recherche de recettes
permalink: /pjpcode/recherche.html
---

Trouver rapidement une recette par intitulé, ingrédient ou numéro dans le livre de cuisine PJP code.

<div class="search-box-container">
  <label for="search-input" class="visually-hidden">Rechercher une recette</label>
  <input
    type="search"
    id="search-input"
    class="search-input"
    placeholder="Rechercher (ex. chocolat, veau, moules, pommes de terre, 86)..."
    aria-label="Rechercher une recette"
    autocomplete="off"
    autofocus
  >
  <div class="search-tags">
    <span>Suggestions :</span>
    <button type="button" class="search-tag" data-term="chocolat">chocolat</button>
    <button type="button" class="search-tag" data-term="pommes de terre">pommes de terre</button>
    <button type="button" class="search-tag" data-term="veau">veau</button>
    <button type="button" class="search-tag" data-term="moules">moules</button>
    <button type="button" class="search-tag" data-term="homard">homard</button>
    <button type="button" class="search-tag" data-term="blanquette">blanquette</button>
    <button type="button" class="search-tag" data-term="far">far</button>
    <button type="button" class="search-tag" data-term="sushis">sushis</button>
  </div>
  <p id="search-status" class="search-status" aria-live="polite">Chargement de l'index de recherche...</p>
</div>

<ul id="search-results" class="recipe-list"></ul>

<script src="/pjpcode/js/minisearch.js"></script>
<script src="/pjpcode/js/search.js"></script>
