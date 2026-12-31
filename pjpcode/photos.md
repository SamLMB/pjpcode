---
layout: page
title: Galerie de photos du PJP code
permalink: /pjpcode/photos.html
---
{%- set primaryCount = 0 -%}
{%- for p in photos -%}
  {%- if p.primary %}{% set primaryCount = primaryCount + 1 %}{% endif -%}
{%- endfor %}

Les plats, étapes de préparation et la famille en action dans le PJP code. Cliquez sur une photo pour ouvrir la recette correspondante.

<div class="gallery-controls">
  <div class="view-toggle" role="group" aria-label="Filtrer les photographies">
    <button type="button" class="toggle-btn active" aria-pressed="true" data-view="primary">Sélection principale ({{ primaryCount }})</button>
    <button type="button" class="toggle-btn" aria-pressed="false" data-view="all">Toutes les photos ({{ photos.length }})</button>
  </div>
  <p id="gallery-count" class="gallery-count" aria-live="polite">{{ photos.length }} photographies affichées</p>
</div>

<ul class="photo-grid">
{%- for p in photos %}
  <li data-recipe="{{ p.number if p.number else 'cooks' }}" data-primary="{{ 'true' if p.primary else 'false' }}">
    <a href="{{ p.href }}" title="{% if p.number %}{{ p.number | pad(3) }} — {% endif %}{{ p.title }}">
      <img src="{{ p.src }}" alt="{{ p.title }}" loading="lazy" decoding="async">
      <span class="photo-caption">{% if p.number %}<span class="photo-num">{{ p.number | pad(3) }}</span> {% endif %}{{ p.title }}</span>
    </a>
  </li>
{%- endfor %}
</ul>

<script>
(function () {
  var grid = document.querySelector('.photo-grid');
  var countEl = document.getElementById('gallery-count');
  var toggleBtns = document.querySelectorAll('.toggle-btn');
  if (!grid) return;

  var allItems = Array.prototype.slice.call(grid.children);
  var currentView = 'primary';

  function gcd(a, b) {
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a;
  }

  function simpleShuffle(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

  // Dispersal shuffle using Fisher-Yates + coprime stride to prevent clustering
  function dispersalShuffle(list) {
    var groups = new Map();
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var key = item.getAttribute('data-recipe') || ('solo-' + i);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }

    var shuffledGroups = simpleShuffle(
      Array.from(groups.values()).map(simpleShuffle)
    );

    shuffledGroups.sort(function (a, b) {
      return b.length - a.length;
    });

    var total = list.length;
    var stride = 5;
    while (stride < total && gcd(stride, total) !== 1) {
      stride++;
    }
    if (gcd(stride, total) !== 1) stride = 1;

    var result = new Array(total);
    var slot = 0;

    for (var s = 0; s < shuffledGroups.length; s++) {
      var grp = shuffledGroups[s];
      for (var m = 0; m < grp.length; m++) {
        while (result[slot] !== undefined) {
          slot = (slot + 1) % total;
        }
        result[slot] = grp[m];
        slot = (slot + stride) % total;
      }
    }
    return result;
  }

  function renderView(view) {
    currentView = view;
    var toDisplay = [];

    if (view === 'primary') {
      var primaries = allItems.filter(function (el) {
        return el.getAttribute('data-primary') === 'true';
      });
      toDisplay = simpleShuffle(primaries);
      if (countEl) {
        countEl.textContent = toDisplay.length + ' photographies sélectionnées (une par recette + cuisiniers)';
      }
    } else {
      toDisplay = dispersalShuffle(allItems);
      if (countEl) {
        countEl.textContent = toDisplay.length + ' photographies (collection complète, étapes et variantes)';
      }
    }

    grid.innerHTML = '';
    var frag = document.createDocumentFragment();
    for (var k = 0; k < toDisplay.length; k++) {
      frag.appendChild(toDisplay[k]);
    }
    grid.appendChild(frag);

    toggleBtns.forEach(function (btn) {
      var isActive = btn.getAttribute('data-view') === view;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  renderView('primary');

  toggleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetView = this.getAttribute('data-view');
      if (targetView !== currentView) {
        renderView(targetView);
      }
    });
  });
})();
</script>
