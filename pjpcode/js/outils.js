(function () {
  "use strict";

  var UNICODE_FRACTIONS = {
    "¼": "1/4",
    "½": "1/2",
    "¾": "3/4",
    "⅓": "1/3",
    "⅔": "2/3",
    "⅛": "1/8",
    "⅜": "3/8",
    "⅝": "5/8",
    "⅞": "7/8",
  };

  var VOLUME_UNITS = {
    tsp: { label: "tsp", name: "teaspoon (tsp)", ml: 4.92892159375, system: "us", dec: 2 },
    tbsp: { label: "tbsp", name: "tablespoon (tbsp)", ml: 14.78676478125, system: "us", dec: 2 },
    floz: { label: "fl oz", name: "fluid ounce (fl oz)", ml: 29.5735295625, system: "us", dec: 2 },
    cup: { label: "cup", name: "cup (tasse US)", ml: 236.5882365, system: "us", dec: 2 },
    pint: { label: "pint", name: "pint (US)", ml: 473.176473, system: "us", dec: 2 },
    quart: { label: "quart", name: "quart (US)", ml: 946.352946, system: "us", dec: 2 },
    gallon: { label: "gallon", name: "gallon (US)", ml: 3785.411784, system: "us", dec: 3 },
    ml: { label: "ml", name: "millilitre (ml)", ml: 1, system: "metric", dec: 1 },
    cl: { label: "cl", name: "centilitre (cl)", ml: 10, system: "metric", dec: 2 },
    dl: { label: "dl", name: "décilitre (dl)", ml: 100, system: "metric", dec: 2 },
    l: { label: "L", name: "litre (L)", ml: 1000, system: "metric", dec: 3 },
  };

  var VOLUME_DISPLAY_ORDER = ["ml", "cl", "dl", "l", "tsp", "tbsp", "floz", "cup", "pint", "quart", "gallon"];

  var WEIGHT_UNITS = {
    g: { label: "g", name: "gramme (g)", g: 1, system: "metric", dec: 1 },
    kg: { label: "kg", name: "kilogramme (kg)", g: 1000, system: "metric", dec: 3 },
    oz: { label: "oz", name: "ounce (oz)", g: 28.349523125, system: "us", dec: 2 },
    lb: { label: "lb", name: "pound (lb)", g: 453.59237, system: "us", dec: 3 },
  };

  var WEIGHT_DISPLAY_ORDER = ["g", "kg", "oz", "lb"];

  var OVEN_HINTS = {
    1: "Très doux (étuve, pousse des pâtes)",
    2: "Très doux (maintien au chaud)",
    3: "Doux (séchage, meringues, cuisson lente)",
    4: "Doux (mijotage, basses températures)",
    5: "Modéré (gâteaux moelleux, terrines)",
    6: "Moyen (cuisson classique : gâteaux, gratins, volailles)",
    7: "Chaud (rôtis, tartes, pâtes feuilletées)",
    8: "Très chaud (pizzas, soufflés, gratins dorés)",
    9: "Maximum (saisir, griller)",
  };

  var CONTAINERS = [
    {
      id: "cac",
      label: "Cuillère à café (= à thé)",
      cl: 0.5,
      weights: [
        { name: "Sel, sucre, café", g: 5 },
        { name: "Farine, semoule", g: 4 },
        { name: "Cacao, fécule", g: 3 },
      ],
    },
    {
      id: "cad",
      label: "Cuillère à dessert",
      cl: 1,
      weights: [],
    },
    {
      id: "cas",
      label: "Cuillère à soupe",
      cl: 1.5,
      weights: [
        { name: "Sucre, beurre", g: 15 },
        { name: "Farine, crème fraîche", g: 12 },
      ],
    },
    {
      id: "liqueur",
      label: "Verre à liqueur",
      cl: 3,
      weights: [],
    },
    {
      id: "tasse_cafe",
      label: "Tasse à café",
      cl: 10,
      weights: [],
    },
    {
      id: "moutarde",
      label: "Verre à moutarde",
      cl: 15,
      weights: [
        { name: "Farine, semoule", g: 100 },
        { name: "Riz", g: 125 },
        { name: "Sucre", g: 140 },
      ],
    },
    {
      id: "grand_verre",
      label: "Grand verre",
      cl: 25,
      weights: [
        { name: "Farine, semoule", g: 150 },
        { name: "Riz", g: 200 },
        { name: "Sucre", g: 220 },
      ],
    },
    {
      id: "bol",
      label: "Bol",
      cl: 35,
      weights: [
        { name: "Farine", g: 220 },
        { name: "Riz", g: 300 },
      ],
    },
  ];

  var DRY_INGREDIENTS = [
    { id: "farine", label: "Farine", gPerCup: 100, ref: "1 tasse = 100 g (4 oz)" },
    { id: "fecule", label: "Fécule", gPerCup: 100, ref: "1 tasse = 100 g (4 oz)" },
    { id: "sucre_poudre", label: "Sucre en poudre", gPerCup: 200, ref: "1/2 tasse = 100 g (4 oz)" },
    { id: "sucre_glace", label: "Sucre glace", gPerCup: 200, ref: "1/2 tasse = 100 g (4 oz)" },
    {
      id: "beurre",
      label: "Beurre ou margarine",
      gPerCup: 200,
      ref: "1/2 tasse = 100 g (4 oz) · 1 c. à table (= à soupe) = 15 g (1/2 oz)",
    },
    {
      id: "noix",
      label: "Noix, noisettes, amandes concassées",
      gPerCup: 400 / 3,
      ref: "3/4 de tasse = 100 g (4 oz)",
    },
    { id: "fromage", label: "Fromage râpé", gPerCup: 100, ref: "1 tasse = 100 g (4 oz)" },
    {
      id: "miel",
      label: "Miel ou sirop d'érable",
      gPerCup: 337.5,
      ref: "1 tasse 1/3 = 450 g (16 oz)",
    },
    { id: "creme", label: "Crème fraîche", gPerCup: 175, ref: "1 tasse = 175 g (6 oz)" },
    {
      id: "fruits_secs",
      label: "Fruits secs (raisins, etc.)",
      gPerCup: 150,
      ref: "1/2 tasse = 75 g (3 oz)",
    },
    {
      id: "fruits_frais",
      label: "Fruits frais (framboises, cerises…)",
      gPerCup: 50,
      ref: "2 tasses (1 pinte) = 100 g (4 oz)",
    },
    { id: "cereales", label: "Céréales", gPerCup: 175, ref: "1 tasse = 175 g (6 oz)" },
  ];

  var PORTIONS = [
    { label: "Viande (sans os)", minG: 150, maxG: 200 },
    { label: "Viande (hachée)", minG: 125, maxG: 150 },
    { label: "Poisson (entier)", minG: 250, maxG: 250 },
    { label: "Poisson (filets)", minG: 200, maxG: 200 },
    { label: "Salade — plat principal (légumes, riz, pâtes…)", minG: 300, maxG: 300 },
    { label: "Salade — entrée", minG: 200, maxG: 200 },
    { label: "Garniture de légumes", minG: 175, maxG: 200 },
    { label: "Pâtes (poids cuites) — plat principal", minG: 125, maxG: 125 },
    { label: "Pâtes (poids cuites) — garniture", minG: 100, maxG: 100 },
    { label: "Riz (poids cuit) — plat principal", minG: 120, maxG: 120 },
    { label: "Riz (poids cuit) — garniture", minG: 75, maxG: 75 },
    { label: "Fruits (salade, compote…)", minG: 125, maxG: 150 },
  ];

  function parseQty(raw) {
    if (typeof raw === "number") {
      return isFinite(raw) && raw >= 0 ? raw : NaN;
    }
    if (typeof raw !== "string") return NaN;

    var s = raw.trim();
    if (!s) return NaN;

    // Expand Unicode fractions, inserting a space if preceded by a digit (e.g. "1½" -> "1 1/2")
    s = s.replace(/(\d)?([¼½¾⅓⅔⅛⅜⅝⅞])/g, function (_, digit, frac) {
      var expanded = UNICODE_FRACTIONS[frac];
      return digit ? digit + " " + expanded : expanded;
    });

    s = s.replace(/\u2044/g, "/").replace(/,/g, ".").replace(/\s+/g, " ").trim();
    if (!s || s.indexOf("-") === 0) return NaN;

    // Strip French/space thousands separators when input is not a fraction
    if (s.indexOf("/") === -1) {
      var prev;
      do {
        prev = s;
        s = s.replace(/(\d)\s(\d{3})(?=\s|\.|$)/g, "$1$2");
      } while (s !== prev);
    }

    // Mixed fraction: "1 1/3"
    var mixed = s.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (mixed) {
      var whole = parseFloat(mixed[1]);
      var num = parseFloat(mixed[2]);
      var den = parseFloat(mixed[3]);
      if (den === 0) return NaN;
      return whole + num / den;
    }

    // Simple fraction: "3/4"
    var fracMatch = s.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
    if (fracMatch) {
      var fNum = parseFloat(fracMatch[1]);
      var fDen = parseFloat(fracMatch[2]);
      if (fDen === 0) return NaN;
      return fNum / fDen;
    }

    // Plain decimal/integer (including leading-decimal ".5")
    if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)) return NaN;
    var val = parseFloat(s);
    return isFinite(val) && val >= 0 ? val : NaN;
  }

  function formatFr(value, maxDecimals) {
    if (!isFinite(value)) return "—";
    var dec = typeof maxDecimals === "number" ? maxDecimals : 1;
    var factor = Math.pow(10, dec);
    var rounded = Math.round(value * factor) / factor;
    if (Object.is(rounded, -0) || rounded === 0) rounded = 0;
    return new Intl.NumberFormat("fr-FR", {
      maximumFractionDigits: dec,
    }).format(rounded);
  }

  function formatWeight(grams) {
    if (!isFinite(grams)) return "—";
    if (Math.round(grams) >= 1000) {
      return formatFr(grams / 1000, 2) + " kg";
    }
    if (grams > 0 && grams < 10) {
      return formatFr(grams, 1) + " g";
    }
    return formatFr(Math.round(grams), 0) + " g";
  }

  function formatWeightRange(minG, maxG, guests) {
    var a = minG * guests;
    var b = maxG * guests;
    if (minG === maxG) return formatWeight(a);
    if (Math.round(a) < 1000 && Math.round(b) < 1000) {
      if (a < 10 && b < 10) {
        return formatFr(a, 1) + " à " + formatFr(b, 1) + " g";
      }
      return formatFr(Math.round(a), 0) + " à " + formatFr(Math.round(b), 0) + " g";
    }
    if (Math.round(a) >= 1000 && Math.round(b) >= 1000) {
      return formatFr(a / 1000, 2) + " à " + formatFr(b / 1000, 2) + " kg";
    }
    return formatWeight(a) + " à " + formatWeight(b);
  }

  function ovenFromTh(th) {
    var c = th * 30;
    var f = (c * 9) / 5 + 32;
    return { th: th, c: c, f: f };
  }

  function ovenFromC(c) {
    var th = c / 30;
    var f = (c * 9) / 5 + 32;
    return { th: th, c: c, f: f };
  }

  function ovenFromF(f) {
    var c = ((f - 32) * 5) / 9;
    var th = c / 30;
    return { th: th, c: c, f: f };
  }

  function convertVolume(amount, fromUnit, toUnit) {
    var from = VOLUME_UNITS[fromUnit];
    var to = VOLUME_UNITS[toUnit];
    if (!from || !to || !isFinite(amount)) return NaN;
    return (amount * from.ml) / to.ml;
  }

  function convertWeight(amount, fromUnit, toUnit) {
    var from = WEIGHT_UNITS[fromUnit];
    var to = WEIGHT_UNITS[toUnit];
    if (!from || !to || !isFinite(amount)) return NaN;
    return (amount * from.g) / to.g;
  }

  function getOvenHint(th) {
    var rounded = Math.max(1, Math.min(9, Math.round(th)));
    return OVEN_HINTS[rounded] || "";
  }

  function formatPlainNumber(value, maxDecimals) {
    if (!isFinite(value)) return "";
    var factor = Math.pow(10, maxDecimals);
    var rounded = Math.round(value * factor) / factor;
    return String(rounded);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initTabs() {
    var buttons = document.querySelectorAll(".tools-tabs .toggle-btn[data-tab]");
    var panels = document.querySelectorAll(".tool-panel[data-panel]");
    if (!buttons.length || !panels.length) return;

    var validTabs = ["four", "mesures", "recipients", "portions", "tout"];

    function activate(tab, updateHash) {
      if (validTabs.indexOf(tab) === -1) tab = "four";

      buttons.forEach(function (btn) {
        var isMatch = btn.getAttribute("data-tab") === tab;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", isMatch ? "true" : "false");
      });

      panels.forEach(function (panel) {
        var name = panel.getAttribute("data-panel");
        var show = tab === "tout" || name === tab;
        panel.classList.toggle("is-hidden", !show);
      });

      if (updateHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + tab);
      }
    }

    buttons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        activate(btn.getAttribute("data-tab"), true);
      });
      btn.addEventListener("keydown", function (e) {
        var nextIdx = -1;
        if (e.key === "ArrowRight") {
          nextIdx = (idx + 1) % buttons.length;
        } else if (e.key === "ArrowLeft") {
          nextIdx = (idx - 1 + buttons.length) % buttons.length;
        } else if (e.key === "Home") {
          nextIdx = 0;
        } else if (e.key === "End") {
          nextIdx = buttons.length - 1;
        }
        if (nextIdx !== -1) {
          e.preventDefault();
          var target = buttons[nextIdx];
          target.focus();
          activate(target.getAttribute("data-tab"), true);
        }
      });
    });

    window.addEventListener("hashchange", function () {
      var hash = (window.location.hash || "").replace(/^#/, "");
      activate(validTabs.indexOf(hash) !== -1 ? hash : "four", false);
    });

    var initial = (window.location.hash || "").replace(/^#/, "");
    activate(validTabs.indexOf(initial) !== -1 ? initial : "four", false);
  }

  function initOven() {
    var thInput = document.getElementById("oven-th");
    var cInput = document.getElementById("oven-c");
    var fInput = document.getElementById("oven-f");
    var hintEl = document.getElementById("oven-hint");
    var rows = document.querySelectorAll("#oven-table tbody tr[data-th]");
    if (!thInput || !cInput || !fInput) return;

    function highlightRow(th) {
      var nearest = Math.round(th);
      if (nearest < 1 || nearest > 9) nearest = -1;
      rows.forEach(function (row) {
        var rowTh = parseInt(row.getAttribute("data-th"), 10);
        row.classList.toggle("is-active", rowTh === nearest);
      });
    }

    function clearOven(skipField) {
      if (skipField !== "th") thInput.value = "";
      if (skipField !== "c") cInput.value = "";
      if (skipField !== "f") fInput.value = "";
      if (hintEl) hintEl.textContent = "";
      rows.forEach(function (row) {
        row.classList.remove("is-active");
      });
    }

    function apply(values, skipField) {
      if (skipField !== "th") thInput.value = formatPlainNumber(values.th, 1);
      if (skipField !== "c") cInput.value = formatPlainNumber(values.c, 0);
      if (skipField !== "f") fInput.value = formatPlainNumber(values.f, 0);

      if (hintEl) {
        if (values.th < 0.5) {
          hintEl.textContent = "Sous le thermostat 1 (fermentation, séchage très doux).";
        } else if (values.th >= 9.5) {
          hintEl.textContent = "Au-delà du thermostat 9 (gril ou four à pizza très chaud).";
        } else {
          var rounded = Math.max(1, Math.min(9, Math.round(values.th)));
          if (Math.abs(values.th - rounded) >= 0.15) {
            hintEl.textContent =
              "Proche du Th " +
              rounded +
              " — " +
              getOvenHint(values.th) +
              " (" +
              formatFr(Math.round(values.c), 0) +
              " °C / " +
              formatFr(Math.round(values.f), 0) +
              " °F).";
          } else {
            hintEl.textContent =
              "Th " +
              rounded +
              " — " +
              getOvenHint(values.th) +
              " (≈ " +
              formatFr(Math.round(values.c), 0) +
              " °C / " +
              formatFr(Math.round(values.f), 0) +
              " °F).";
          }
        }
      }
      highlightRow(values.th);
    }

    thInput.addEventListener("input", function () {
      var raw = thInput.value.trim();
      if (!raw) {
        clearOven("th");
        return;
      }
      var th = parseFloat(raw.replace(",", "."));
      if (!isFinite(th) || th < 0) return;
      apply(ovenFromTh(th), "th");
    });

    cInput.addEventListener("input", function () {
      var raw = cInput.value.trim();
      if (!raw) {
        clearOven("c");
        return;
      }
      var c = parseFloat(raw.replace(",", "."));
      if (!isFinite(c) || c < 0) return;
      apply(ovenFromC(c), "c");
    });

    fInput.addEventListener("input", function () {
      var raw = fInput.value.trim();
      if (!raw) {
        clearOven("f");
        return;
      }
      var f = parseFloat(raw.replace(",", "."));
      if (!isFinite(f)) return;
      apply(ovenFromF(f), "f");
    });

    document.querySelectorAll(".tool-chip[data-oven-th]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        apply(ovenFromTh(parseFloat(chip.getAttribute("data-oven-th"))), null);
      });
    });

    document.querySelectorAll(".tool-chip[data-oven-c]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        apply(ovenFromC(parseFloat(chip.getAttribute("data-oven-c"))), null);
      });
    });

    document.querySelectorAll(".tool-chip[data-oven-f]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        apply(ovenFromF(parseFloat(chip.getAttribute("data-oven-f"))), null);
      });
    });

    rows.forEach(function (row) {
      row.addEventListener("click", function () {
        var rowTh = parseFloat(row.getAttribute("data-th"));
        if (isFinite(rowTh)) {
          apply(ovenFromTh(rowTh), null);
        }
      });
      row.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          var rowTh = parseFloat(row.getAttribute("data-th"));
          if (isFinite(rowTh)) {
            apply(ovenFromTh(rowTh), null);
          }
        }
      });
    });

    apply(ovenFromTh(6), null);
  }

  function initMeasures() {
    var volAmount = document.getElementById("vol-amount");
    var volUnit = document.getElementById("vol-unit");
    var volResults = document.getElementById("vol-results");

    var wtAmount = document.getElementById("wt-amount");
    var wtUnit = document.getElementById("wt-unit");
    var wtResults = document.getElementById("wt-results");

    function renderVolume() {
      if (!volAmount || !volUnit || !volResults) return;
      var qty = parseQty(volAmount.value);
      var from = volUnit.value;
      var fromDef = VOLUME_UNITS[from];

      if (!isFinite(qty) || !fromDef) {
        volResults.innerHTML =
          '<p class="tool-hint">Saisissez une quantité positive (ex. <code>1/2</code>, <code>1 1/3</code>, <code>2,5</code>).</p>';
        return;
      }

      var targetSystem = fromDef.system === "us" ? "metric" : "us";
      volResults.innerHTML = VOLUME_DISPLAY_ORDER.map(function (key) {
        var u = VOLUME_UNITS[key];
        var val = convertVolume(qty, from, key);
        var dec = val >= 100 ? Math.min(u.dec, 1) : u.dec;
        var accent = u.system === targetSystem ? " is-accent" : "";
        return (
          '<div class="tool-result-card' +
          accent +
          '">' +
          '<span class="tool-result-value">' +
          formatFr(val, dec) +
          " " +
          escapeHtml(u.label) +
          "</span>" +
          '<span class="tool-result-label">' +
          escapeHtml(u.name) +
          "</span>" +
          "</div>"
        );
      }).join("");
    }

    function renderWeight() {
      if (!wtAmount || !wtUnit || !wtResults) return;
      var qty = parseQty(wtAmount.value);
      var from = wtUnit.value;
      var fromDef = WEIGHT_UNITS[from];

      if (!isFinite(qty) || !fromDef) {
        wtResults.innerHTML =
          '<p class="tool-hint">Saisissez une quantité positive (ex. <code>250</code>, <code>1/2</code>, <code>1,5</code>).</p>';
        return;
      }

      var targetSystem = fromDef.system === "us" ? "metric" : "us";
      wtResults.innerHTML = WEIGHT_DISPLAY_ORDER.map(function (key) {
        var u = WEIGHT_UNITS[key];
        var val = convertWeight(qty, from, key);
        var dec = key === "g" && val >= 20 ? 0 : u.dec;
        var accent = u.system === targetSystem ? " is-accent" : "";
        return (
          '<div class="tool-result-card' +
          accent +
          '">' +
          '<span class="tool-result-value">' +
          formatFr(val, dec) +
          " " +
          escapeHtml(u.label) +
          "</span>" +
          '<span class="tool-result-label">' +
          escapeHtml(u.name) +
          "</span>" +
          "</div>"
        );
      }).join("");
    }

    if (volAmount && volUnit) {
      volAmount.addEventListener("input", renderVolume);
      volUnit.addEventListener("change", renderVolume);
      document.querySelectorAll(".tool-chip[data-vol-qty]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          volAmount.value = chip.getAttribute("data-vol-qty");
          renderVolume();
        });
      });
      renderVolume();
    }

    if (wtAmount && wtUnit) {
      wtAmount.addEventListener("input", renderWeight);
      wtUnit.addEventListener("change", renderWeight);
      document.querySelectorAll(".tool-chip[data-wt-qty]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          wtAmount.value = chip.getAttribute("data-wt-qty");
          renderWeight();
        });
      });
      renderWeight();
    }
  }

  function initContainersAndDry() {
    var contQty = document.getElementById("cont-qty");
    var contSelect = document.getElementById("cont-select");
    var contOutput = document.getElementById("cont-output");

    var dryIng = document.getElementById("dry-ing");
    var dryCups = document.getElementById("dry-cups");
    var dryGrams = document.getElementById("dry-grams");
    var dryOz = document.getElementById("dry-oz");
    var dryRefNote = document.getElementById("dry-ref-note");

    function findContainer(id) {
      for (var i = 0; i < CONTAINERS.length; i++) {
        if (CONTAINERS[i].id === id) return CONTAINERS[i];
      }
      return CONTAINERS[0];
    }

    function findDry(id) {
      for (var i = 0; i < DRY_INGREDIENTS.length; i++) {
        if (DRY_INGREDIENTS[i].id === id) return DRY_INGREDIENTS[i];
      }
      return DRY_INGREDIENTS[0];
    }

    function renderContainer() {
      if (!contQty || !contSelect || !contOutput) return;
      var qty = parseQty(contQty.value);
      var item = findContainer(contSelect.value);

      if (!isFinite(qty)) {
        contOutput.innerHTML =
          '<p class="tool-hint">Saisissez une quantité positive (ex. <code>1</code>, <code>2</code>, <code>1/2</code>).</p>';
        return;
      }

      var totalCl = item.cl * qty;
      var totalMl = totalCl * 10;
      var clDec = totalCl < 1 ? 2 : 1;
      var mlDec = totalMl < 10 ? 1 : 0;
      var cards = [
        '<div class="tool-result-card is-accent">' +
          '<span class="tool-result-value">' +
          formatFr(totalCl, clDec) +
          " cl</span>" +
          '<span class="tool-result-label">' +
          formatFr(totalMl, mlDec) +
          " ml</span>" +
          "</div>",
      ];

      if (item.weights.length) {
        item.weights.forEach(function (w) {
          cards.push(
            '<div class="tool-result-card">' +
              '<span class="tool-result-value">' +
              formatWeight(w.g * qty) +
              "</span>" +
              '<span class="tool-result-label">' +
              escapeHtml(w.name) +
              "</span>" +
              "</div>"
          );
        });
      } else {
        cards.push(
          '<div class="tool-result-card">' +
            '<span class="tool-result-value">' +
            formatFr(totalCl / 100, 3) +
            " L</span>" +
            '<span class="tool-result-label">Équivalence volume seul</span>' +
            "</div>"
        );
      }

      contOutput.innerHTML = cards.join("");
    }

    function updateDry(source) {
      if (!dryIng || !dryCups || !dryGrams || !dryOz) return;
      var item = findDry(dryIng.value);
      var ozPerG = 1 / WEIGHT_UNITS.oz.g;

      if (dryRefNote) {
        dryRefNote.textContent = "Repère PJP : " + item.ref + ".";
      }

      var cups;
      var grams;
      var oz;

      if (source === "grams") {
        if (!dryGrams.value.trim()) {
          dryCups.value = "";
          dryOz.value = "";
          return;
        }
        grams = parseQty(dryGrams.value);
        if (!isFinite(grams)) return;
        cups = grams / item.gPerCup;
        oz = grams * ozPerG;
        dryCups.value = formatPlainNumber(cups, 2);
        dryOz.value = formatPlainNumber(oz, 2);
      } else if (source === "oz") {
        if (!dryOz.value.trim()) {
          dryCups.value = "";
          dryGrams.value = "";
          return;
        }
        oz = parseQty(dryOz.value);
        if (!isFinite(oz)) return;
        grams = oz * WEIGHT_UNITS.oz.g;
        cups = grams / item.gPerCup;
        dryCups.value = formatPlainNumber(cups, 2);
        dryGrams.value = formatPlainNumber(grams, 0);
      } else {
        if (!dryCups.value.trim()) {
          dryGrams.value = "";
          dryOz.value = "";
          return;
        }
        cups = parseQty(dryCups.value);
        if (!isFinite(cups)) return;
        grams = cups * item.gPerCup;
        oz = grams * ozPerG;
        dryGrams.value = formatPlainNumber(grams, 0);
        dryOz.value = formatPlainNumber(oz, 2);
      }
    }

    if (contQty && contSelect) {
      contSelect.innerHTML = CONTAINERS.map(function (c) {
        return '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.label) + "</option>";
      }).join("");
      contSelect.value = "moutarde";

      contQty.addEventListener("input", renderContainer);
      contSelect.addEventListener("change", renderContainer);
      document.querySelectorAll(".tool-chip[data-cont-qty]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          contQty.value = chip.getAttribute("data-cont-qty");
          renderContainer();
        });
      });
      renderContainer();
    }

    if (dryIng && dryCups && dryGrams && dryOz) {
      dryIng.innerHTML = DRY_INGREDIENTS.map(function (d) {
        return '<option value="' + escapeHtml(d.id) + '">' + escapeHtml(d.label) + "</option>";
      }).join("");
      dryIng.value = "farine";
      dryCups.value = "1";

      var lastSource = "cups";
      dryIng.addEventListener("change", function () {
        updateDry(lastSource);
      });
      dryCups.addEventListener("input", function () {
        lastSource = "cups";
        updateDry("cups");
      });
      dryGrams.addEventListener("input", function () {
        lastSource = "grams";
        updateDry("grams");
      });
      dryOz.addEventListener("input", function () {
        lastSource = "oz";
        updateDry("oz");
      });
      document.querySelectorAll(".tool-chip[data-dry-cups]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          lastSource = "cups";
          dryCups.value = chip.getAttribute("data-dry-cups");
          updateDry("cups");
        });
      });
      updateDry("cups");
    }
  }

  function initPortions() {
    var decBtn = document.getElementById("guests-dec");
    var incBtn = document.getElementById("guests-inc");
    var guestsInput = document.getElementById("guests-input");
    var tbody = document.getElementById("portions-body");
    var guestsLabel = document.getElementById("portions-guests-label");
    if (!guestsInput || !tbody) return;

    function clampGuests(val) {
      var n = parseInt(val, 10);
      if (!isFinite(n) || n < 1) return 1;
      if (n > 100) return 100;
      return n;
    }

    function render(guests) {
      var n = clampGuests(guests);
      if (guestsLabel) {
        guestsLabel.textContent = "Pour " + n + (n > 1 ? " personnes" : " personne");
      }

      tbody.innerHTML = PORTIONS.map(function (row) {
        var perGuest = formatWeightRange(row.minG, row.maxG, 1);
        var total = formatWeightRange(row.minG, row.maxG, n);
        return (
          "<tr>" +
          "<td>" +
          escapeHtml(row.label) +
          "</td>" +
          '<td class="num-col">' +
          escapeHtml(perGuest) +
          "</td>" +
          '<td class="num-col total-col">' +
          escapeHtml(total) +
          "</td>" +
          "</tr>"
        );
      }).join("");
    }

    if (decBtn) {
      decBtn.addEventListener("click", function () {
        var n = clampGuests(parseInt(guestsInput.value, 10) - 1);
        guestsInput.value = String(n);
        render(n);
      });
    }

    if (incBtn) {
      incBtn.addEventListener("click", function () {
        var n = clampGuests(parseInt(guestsInput.value, 10) + 1);
        guestsInput.value = String(n);
        render(n);
      });
    }

    guestsInput.addEventListener("input", function () {
      var n = parseInt(guestsInput.value, 10);
      if (!isFinite(n) || n < 1) return;
      render(n);
    });

    guestsInput.addEventListener("blur", function () {
      var n = clampGuests(guestsInput.value);
      guestsInput.value = String(n);
      render(n);
    });

    document.querySelectorAll(".tool-chip[data-guests]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var n = clampGuests(chip.getAttribute("data-guests"));
        guestsInput.value = String(n);
        render(n);
      });
    });

    render(4);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      parseQty: parseQty,
      formatFr: formatFr,
      formatWeight: formatWeight,
      formatWeightRange: formatWeightRange,
      ovenFromTh: ovenFromTh,
      ovenFromC: ovenFromC,
      ovenFromF: ovenFromF,
      convertVolume: convertVolume,
      convertWeight: convertWeight,
      getOvenHint: getOvenHint,
      VOLUME_UNITS: VOLUME_UNITS,
      VOLUME_DISPLAY_ORDER: VOLUME_DISPLAY_ORDER,
      WEIGHT_UNITS: WEIGHT_UNITS,
      OVEN_HINTS: OVEN_HINTS,
      CONTAINERS: CONTAINERS,
      DRY_INGREDIENTS: DRY_INGREDIENTS,
      PORTIONS: PORTIONS,
    };
  }

  if (typeof document !== "undefined") {
    initTabs();
    initOven();
    initMeasures();
    initContainersAndDry();
    initPortions();
  }
})();
