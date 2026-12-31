(function () {
  "use strict";

  function normalizeChar(ch) {
    return ch
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/œ/g, "oe")
      .replace(/æ/g, "ae");
  }

  function normalize(text) {
    if (!text) return "";
    return normalizeChar(String(text));
  }

  function buildNormalizedMap(text) {
    var norm = "";
    var origStarts = [];
    var origEnds = [];
    var str = String(text || "");

    for (var i = 0; i < str.length; ) {
      var cp = str.codePointAt(i);
      var ch = String.fromCodePoint(cp);
      var next = i + ch.length;
      var mapped = normalizeChar(ch);

      for (var j = 0; j < mapped.length; j++) {
        norm += mapped[j];
        origStarts.push(i);
        origEnds.push(next);
      }
      i = next;
    }

    return { norm: norm, origStarts: origStarts, origEnds: origEnds };
  }

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function findMatchRanges(text, query) {
    if (!text || !query) return [];
    var words = String(query)
      .trim()
      .split(/\s+/)
      .map(normalize)
      .filter(Boolean);
    if (!words.length) return [];

    // Deduplicate and match longer tokens first
    var unique = [];
    words.forEach(function (w) {
      if (unique.indexOf(w) === -1) unique.push(w);
    });
    unique.sort(function (a, b) {
      return b.length - a.length;
    });

    var mapped = buildNormalizedMap(text);
    var ranges = [];

    for (var w = 0; w < unique.length; w++) {
      var word = unique[w];
      var from = 0;
      while (from < mapped.norm.length) {
        var idx = mapped.norm.indexOf(word, from);
        if (idx === -1) break;
        var endIdx = idx + word.length - 1;
        if (endIdx < mapped.origEnds.length) {
          ranges.push([mapped.origStarts[idx], mapped.origEnds[endIdx]]);
        }
        from = idx + Math.max(1, word.length);
      }
    }

    if (!ranges.length) return [];

    // Sort and merge overlapping/adjacent ranges
    ranges.sort(function (a, b) {
      return a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1];
    });

    var merged = [ranges[0].slice()];
    for (var r = 1; r < ranges.length; r++) {
      var prev = merged[merged.length - 1];
      var cur = ranges[r];
      if (cur[0] <= prev[1]) {
        if (cur[1] > prev[1]) prev[1] = cur[1];
      } else {
        merged.push(cur.slice());
      }
    }
    return merged;
  }

  function highlightMatches(text, query) {
    if (!text) return "";
    var str = String(text);
    var ranges = findMatchRanges(str, query);
    if (!ranges.length) return escapeHtml(str);

    var out = "";
    var pos = 0;
    for (var i = 0; i < ranges.length; i++) {
      var start = ranges[i][0];
      var end = ranges[i][1];
      if (start > pos) out += escapeHtml(str.slice(pos, start));
      out += "<mark>" + escapeHtml(str.slice(start, end)) + "</mark>";
      pos = end;
    }
    if (pos < str.length) out += escapeHtml(str.slice(pos));
    return out;
  }

  function buildSnippet(ingredients, query) {
    if (!ingredients || !query || !String(query).trim()) return "";
    var text = String(ingredients);
    var maxLen = 180;
    if (text.length <= maxLen) return text;

    var ranges = findMatchRanges(text, query);
    if (!ranges.length) {
      return text.slice(0, maxLen).replace(/\s+\S*$/, "") + "…";
    }

    var matchStart = ranges[0][0];
    var start = Math.max(0, matchStart - 60);
    if (start > 0) {
      var prevSpace = text.indexOf(" ", start);
      if (prevSpace !== -1 && prevSpace < matchStart) start = prevSpace + 1;
    }

    var end = Math.min(text.length, start + maxLen);
    if (end < text.length) {
      var nextSpace = text.lastIndexOf(" ", end);
      if (nextSpace > start + 80) end = nextSpace;
    }

    var prefix = start > 0 ? "…" : "";
    var suffix = end < text.length ? "…" : "";
    return prefix + text.slice(start, end).trim() + suffix;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      normalize: normalize,
      escapeHtml: escapeHtml,
      highlightMatches: highlightMatches,
      buildSnippet: buildSnippet,
    };
  }

  if (typeof document === "undefined") return;

  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var searchStatus = document.getElementById("search-status");
  var sampleTags = document.querySelectorAll(".search-tag");

  if (!searchInput || !searchResults) return;

  var miniSearch = null;
  var allRecipes = [];

  function syncUrlQuery(query) {
    if (!window.history || !window.history.replaceState) return;
    var url = new URL(window.location.href);
    if (query) {
      url.searchParams.set("q", query);
    } else {
      url.searchParams.delete("q");
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  function renderList(items, query) {
    if (!items.length) {
      searchResults.innerHTML =
        '<li style="border: none; padding: 2rem 0; color: var(--color-muted); font-style: italic;">Aucune recette trouvée. Essayez un autre ingrédient ou terme.</li>';
      return;
    }

    var html = items
      .map(function (item) {
        var snippetText = buildSnippet(item.ingredients, query);
        var ingredientsSnippet = snippetText
          ? '<div class="search-snippet">' +
            highlightMatches(snippetText, query) +
            "</div>"
          : "";

        return (
          "<li>" +
          '<span class="num">' +
          escapeHtml(item.padNum) +
          "</span>" +
          '<div class="search-item-info">' +
          '<a href="' +
          escapeHtml(item.href) +
          '">' +
          highlightMatches(item.title, query) +
          "</a>" +
          ingredientsSnippet +
          "</div>" +
          "</li>"
        );
      })
      .join("");

    searchResults.innerHTML = html;
  }

  function performSearch() {
    var query = searchInput.value.trim();
    syncUrlQuery(query);

    if (!miniSearch) return;

    if (!query) {
      searchStatus.textContent = allRecipes.length + " recettes disponibles au total.";
      renderList(allRecipes, "");
      return;
    }

    var results = miniSearch.search(query, {
      prefix: true,
      fuzzy: 0.2,
      boost: { title: 4, navTitle: 3, padNum: 5, idStr: 5, ingredients: 1 },
    });

    var count = results.length;
    searchStatus.textContent =
      count +
      (count > 1 ? " recettes trouvées" : " recette trouvée") +
      ' pour "' +
      query +
      '".';

    renderList(results, query);
  }

  fetch("/pjpcode/search-index.json")
    .then(function (res) {
      if (!res.ok) throw new Error("Erreur de chargement de l'index de recherche");
      return res.json();
    })
    .then(function (data) {
      allRecipes = data;

      miniSearch = new window.MiniSearch({
        fields: ["title", "navTitle", "ingredients", "padNum", "idStr"],
        storeFields: ["id", "padNum", "title", "navTitle", "ingredients", "href"],
        processTerm: normalize,
        searchOptions: {
          processTerm: normalize,
        },
      });

      var docs = data.map(function (item) {
        return Object.assign({}, item, {
          idStr: String(item.id) + " " + item.padNum,
        });
      });

      miniSearch.addAll(docs);

      var urlParams = new URLSearchParams(window.location.search);
      var initialQuery = urlParams.get("q");
      var currentVal = searchInput.value.trim();

      if (currentVal) {
        performSearch();
      } else if (initialQuery) {
        searchInput.value = initialQuery;
        performSearch();
      } else {
        searchStatus.textContent = allRecipes.length + " recettes disponibles au total.";
        renderList(allRecipes, "");
      }
    })
    .catch(function (err) {
      searchStatus.textContent = "Impossible de charger l'index de recherche.";
      console.error(err);
    });

  searchInput.addEventListener("input", performSearch);

  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      searchInput.value = "";
      performSearch();
    } else if (e.key === "Enter") {
      if (!searchInput.value.trim()) return;
      var firstLink = searchResults.querySelector("a");
      if (firstLink) {
        window.location.href = firstLink.href;
      }
    }
  });

  sampleTags.forEach(function (tag) {
    tag.addEventListener("click", function () {
      var text = tag.getAttribute("data-term") || tag.textContent.trim();
      searchInput.value = text;
      searchInput.focus();
      performSearch();
    });
  });
})();
