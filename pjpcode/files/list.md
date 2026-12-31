---
layout: page
title: Petits outils et références
---

Convertisseurs et tables de référence issus du cahier PJP code, réunis sur une seule page. Les fichiers originaux restent téléchargeables en bas de page.

<div class="tools-tabs">
  <div class="view-toggle" role="tablist" aria-label="Outils de cuisine">
    <button type="button" id="tab-four" class="toggle-btn active" role="tab" aria-selected="true" aria-controls="panel-four" data-tab="four">Four &amp; Thermostat</button>
    <button type="button" id="tab-mesures" class="toggle-btn" role="tab" aria-selected="false" aria-controls="panel-mesures" data-tab="mesures">Mesures US ↔ Métrique</button>
    <button type="button" id="tab-recipients" class="toggle-btn" role="tab" aria-selected="false" aria-controls="panel-recipients" data-tab="recipients">Récipients &amp; Ingrédients</button>
    <button type="button" id="tab-portions" class="toggle-btn" role="tab" aria-selected="false" aria-controls="panel-portions" data-tab="portions">Proportions par convive</button>
    <button type="button" id="tab-tout" class="toggle-btn" role="tab" aria-selected="false" data-tab="tout">Tout afficher</button>
  </div>
</div>

<section class="tool-panel" id="panel-four" role="tabpanel" data-panel="four" aria-labelledby="tab-four">
  <h2 id="heading-four">Four &amp; Thermostat</h2>
  <p class="tool-hint">Modifiez n'importe quel champ (thermostat français, °C ou °F) : les deux autres se mettent à jour instantanément.</p>

  <div class="tool-grid-3">
    <div class="tool-field">
      <label for="oven-th">Thermostat (1–9)</label>
      <input type="number" id="oven-th" class="tool-input" step="any" min="0" max="12" inputmode="decimal">
    </div>
    <div class="tool-field">
      <label for="oven-c">Celsius (°C)</label>
      <input type="number" id="oven-c" class="tool-input" step="any" min="0" max="360" inputmode="decimal">
    </div>
    <div class="tool-field">
      <label for="oven-f">Fahrenheit (°F)</label>
      <input type="number" id="oven-f" class="tool-input" step="any" min="32" max="680" inputmode="decimal">
    </div>
  </div>

  <p id="oven-hint" class="tool-hint is-emphasis" aria-live="polite"></p>

  <div class="tool-presets">
    <span>Repères rapides :</span>
    <button type="button" class="tool-chip" data-oven-th="4">Th 4 (120 °C)</button>
    <button type="button" class="tool-chip" data-oven-th="5">Th 5 (150 °C)</button>
    <button type="button" class="tool-chip" data-oven-th="6">Th 6 (180 °C)</button>
    <button type="button" class="tool-chip" data-oven-c="190">190 °C</button>
    <button type="button" class="tool-chip" data-oven-th="7">Th 7 (210 °C)</button>
    <button type="button" class="tool-chip" data-oven-f="350">350 °F</button>
    <button type="button" class="tool-chip" data-oven-f="400">400 °F</button>
    <button type="button" class="tool-chip" data-oven-f="450">450 °F</button>
  </div>

  <div class="table-wrap">
    <table class="tool-table tool-table-clickable" id="oven-table">
      <thead>
        <tr>
          <th class="num-col">Thermostat</th>
          <th class="num-col">Celsius (°C)</th>
          <th class="num-col">Fahrenheit (°F)</th>
          <th>Allure du four</th>
        </tr>
      </thead>
      <tbody>
        <tr data-th="1" tabindex="0" role="button"><td class="num-col">1</td><td class="num-col">30 °C</td><td class="num-col">85 °F</td><td>Très doux (étuve, pousse des pâtes)</td></tr>
        <tr data-th="2" tabindex="0" role="button"><td class="num-col">2</td><td class="num-col">60 °C</td><td class="num-col">140 °F</td><td>Très doux (maintien au chaud)</td></tr>
        <tr data-th="3" tabindex="0" role="button"><td class="num-col">3</td><td class="num-col">90 °C</td><td class="num-col">195 °F</td><td>Doux (séchage, meringues, cuisson lente)</td></tr>
        <tr data-th="4" tabindex="0" role="button"><td class="num-col">4</td><td class="num-col">120 °C</td><td class="num-col">250 °F</td><td>Doux (mijotage, basses températures)</td></tr>
        <tr data-th="5" tabindex="0" role="button"><td class="num-col">5</td><td class="num-col">150 °C</td><td class="num-col">300 °F</td><td>Modéré (gâteaux moelleux, terrines)</td></tr>
        <tr data-th="6" tabindex="0" role="button"><td class="num-col">6</td><td class="num-col">180 °C</td><td class="num-col">350 °F</td><td>Moyen (cuisson classique : gâteaux, gratins, volailles)</td></tr>
        <tr data-th="7" tabindex="0" role="button"><td class="num-col">7</td><td class="num-col">210 °C</td><td class="num-col">410 °F</td><td>Chaud (rôtis, tartes, pâtes feuilletées)</td></tr>
        <tr data-th="8" tabindex="0" role="button"><td class="num-col">8</td><td class="num-col">240 °C</td><td class="num-col">460 °F</td><td>Très chaud (pizzas, soufflés, gratins dorés)</td></tr>
        <tr data-th="9" tabindex="0" role="button"><td class="num-col">9</td><td class="num-col">270 °C</td><td class="num-col">520 °F</td><td>Maximum (saisir, griller)</td></tr>
      </tbody>
    </table>
  </div>

  <p class="tool-source-note">Sources originales : <a href="thermostat.xls">thermostat.xls</a> et <a href="four_mesures_us_et_eu.pdf">four_mesures_us_et_eu.pdf</a> (les valeurs °F du tableau reprennent les arrondis du fichier d'origine ; le convertisseur utilise la formule exacte °F = °C × 9/5 + 32).</p>
</section>

<section class="tool-panel" id="panel-mesures" role="tabpanel" data-panel="mesures" aria-labelledby="tab-mesures">
  <h2 id="heading-mesures">Mesures US ↔ Métrique</h2>

  <div class="tool-split">
    <div class="tool-subcard">
      <h3>Volumes</h3>
      <div class="tool-grid-2">
        <div class="tool-field">
          <label for="vol-amount">Quantité</label>
          <input type="text" id="vol-amount" class="tool-input" value="1" placeholder="ex. 1/2, 1 1/3, 2,5">
        </div>
        <div class="tool-field">
          <label for="vol-unit">Unité</label>
          <select id="vol-unit" class="tool-select">
            <optgroup label="Mesures américaines (US)">
              <option value="tsp">teaspoon (tsp)</option>
              <option value="tbsp">tablespoon (tbsp)</option>
              <option value="floz">fluid ounce (fl oz)</option>
              <option value="cup" selected>cup (tasse US)</option>
              <option value="pint">pint (US)</option>
              <option value="quart">quart (US)</option>
              <option value="gallon">gallon (US)</option>
            </optgroup>
            <optgroup label="Mesures métriques">
              <option value="ml">millilitre (ml)</option>
              <option value="cl">centilitre (cl)</option>
              <option value="dl">décilitre (dl)</option>
              <option value="l">litre (L)</option>
            </optgroup>
          </select>
        </div>
      </div>

      <div class="tool-presets">
        <span>Fractions :</span>
        <button type="button" class="tool-chip" data-vol-qty="1/4">¼</button>
        <button type="button" class="tool-chip" data-vol-qty="1/3">⅓</button>
        <button type="button" class="tool-chip" data-vol-qty="1/2">½</button>
        <button type="button" class="tool-chip" data-vol-qty="2/3">⅔</button>
        <button type="button" class="tool-chip" data-vol-qty="3/4">¾</button>
        <button type="button" class="tool-chip" data-vol-qty="1">1</button>
        <button type="button" class="tool-chip" data-vol-qty="1 1/2">1 ½</button>
        <button type="button" class="tool-chip" data-vol-qty="2">2</button>
      </div>

      <div id="vol-results" class="tool-result-grid" aria-live="polite"></div>
    </div>

    <div class="tool-subcard">
      <h3>Poids</h3>
      <div class="tool-grid-2">
        <div class="tool-field">
          <label for="wt-amount">Quantité</label>
          <input type="text" id="wt-amount" class="tool-input" value="1" placeholder="ex. 250, 1/2, 1,5">
        </div>
        <div class="tool-field">
          <label for="wt-unit">Unité</label>
          <select id="wt-unit" class="tool-select">
            <optgroup label="Mesures américaines (US)">
              <option value="oz">ounce (oz)</option>
              <option value="lb" selected>pound (lb)</option>
            </optgroup>
            <optgroup label="Mesures métriques">
              <option value="g">gramme (g)</option>
              <option value="kg">kilogramme (kg)</option>
            </optgroup>
          </select>
        </div>
      </div>

      <div class="tool-presets">
        <span>Valeurs rapides :</span>
        <button type="button" class="tool-chip" data-wt-qty="1/2">½</button>
        <button type="button" class="tool-chip" data-wt-qty="1">1</button>
        <button type="button" class="tool-chip" data-wt-qty="4">4</button>
        <button type="button" class="tool-chip" data-wt-qty="8">8</button>
        <button type="button" class="tool-chip" data-wt-qty="100">100</button>
        <button type="button" class="tool-chip" data-wt-qty="250">250</button>
        <button type="button" class="tool-chip" data-wt-qty="500">500</button>
      </div>

      <div id="wt-results" class="tool-result-grid" aria-live="polite"></div>
    </div>
  </div>

  <details class="tool-details">
    <summary>Table de référence complète (issue de weights_and_measures.xls)</summary>
    <div class="table-wrap">
      <table class="tool-table">
        <thead>
          <tr>
            <th>Mesure américaine</th>
            <th>Équivalence</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>3 teaspoons</td><td>1 tablespoon</td></tr>
          <tr><td>4 tablespoons</td><td>1/4 cup</td></tr>
          <tr><td>5 1/3 tablespoons</td><td>1/3 cup</td></tr>
          <tr><td>8 tablespoons</td><td>1/2 cup</td></tr>
          <tr><td>10 2/3 tablespoons</td><td>2/3 cup</td></tr>
          <tr><td>12 tablespoons</td><td>3/4 cup</td></tr>
          <tr><td>16 tablespoons</td><td>1 cup</td></tr>
          <tr><td>1 tablespoon</td><td>1/2 fluid ounce</td></tr>
          <tr><td>1 cup</td><td>8 fluid ounces</td></tr>
          <tr><td>1 cup</td><td>1/2 pint</td></tr>
          <tr><td>2 cups</td><td>1 pint</td></tr>
          <tr><td>4 cups</td><td>1 quart</td></tr>
          <tr><td>2 pints</td><td>1 quart</td></tr>
          <tr><td>4 quarts</td><td>1 gallon</td></tr>
          <tr><td>1 tablespoon</td><td>14,79 ml</td></tr>
          <tr><td>1 cup</td><td>236,6 ml</td></tr>
          <tr><td>1,06 quart</td><td>1 L</td></tr>
          <tr><td>1 pound</td><td>453,59 g</td></tr>
          <tr><td>1 ounce</td><td>28,35 g</td></tr>
        </tbody>
      </table>
    </div>
  </details>

  <p class="tool-source-note">Sources originales : <a href="weights_and_measures.xls">weights_and_measures.xls</a> et <a href="four_mesures_us_et_eu.pdf">four_mesures_us_et_eu.pdf</a>.</p>
</section>

<section class="tool-panel" id="panel-recipients" role="tabpanel" data-panel="recipients" aria-labelledby="tab-recipients">
  <h2 id="heading-recipients">Récipients courants &amp; Ingrédients secs</h2>

  <div class="tool-split">
    <div class="tool-subcard">
      <h3>Équivalences par récipient</h3>
      <div class="tool-grid-2">
        <div class="tool-field">
          <label for="cont-qty">Nombre</label>
          <input type="text" id="cont-qty" class="tool-input" value="1" placeholder="ex. 1, 2, 1/2">
        </div>
        <div class="tool-field">
          <label for="cont-select">Récipient</label>
          <select id="cont-select" class="tool-select"></select>
        </div>
      </div>

      <div class="tool-presets">
        <span>Quantité :</span>
        <button type="button" class="tool-chip" data-cont-qty="1/2">½</button>
        <button type="button" class="tool-chip" data-cont-qty="1">1</button>
        <button type="button" class="tool-chip" data-cont-qty="2">2</button>
        <button type="button" class="tool-chip" data-cont-qty="3">3</button>
        <button type="button" class="tool-chip" data-cont-qty="4">4</button>
      </div>

      <div id="cont-output" class="tool-result-grid" aria-live="polite"></div>
    </div>

    <div class="tool-subcard">
      <h3>Ingrédients secs (tasses ↔ g ↔ oz)</h3>
      <div class="tool-field">
        <label for="dry-ing">Ingrédient</label>
        <select id="dry-ing" class="tool-select"></select>
      </div>

      <div class="tool-grid-3">
        <div class="tool-field">
          <label for="dry-cups">Tasses (cups)</label>
          <input type="text" id="dry-cups" class="tool-input" value="1">
        </div>
        <div class="tool-field">
          <label for="dry-grams">Grammes (g)</label>
          <input type="text" id="dry-grams" class="tool-input" inputmode="decimal">
        </div>
        <div class="tool-field">
          <label for="dry-oz">Ounces (oz)</label>
          <input type="text" id="dry-oz" class="tool-input" inputmode="decimal">
        </div>
      </div>

      <div class="tool-presets">
        <span>Tasses :</span>
        <button type="button" class="tool-chip" data-dry-cups="1/4">¼</button>
        <button type="button" class="tool-chip" data-dry-cups="1/2">½</button>
        <button type="button" class="tool-chip" data-dry-cups="3/4">¾</button>
        <button type="button" class="tool-chip" data-dry-cups="1">1</button>
        <button type="button" class="tool-chip" data-dry-cups="1 1/3">1 ⅓</button>
        <button type="button" class="tool-chip" data-dry-cups="2">2</button>
      </div>

      <p id="dry-ref-note" class="tool-hint is-emphasis" aria-live="polite"></p>
    </div>
  </div>

  <details class="tool-details">
    <summary>Tableaux de référence du document original (récipients, ingrédients secs et liquides)</summary>
    <div class="table-wrap">
      <table class="tool-table">
        <thead>
          <tr>
            <th>Récipient courant</th>
            <th>Volume</th>
            <th>Poids usuels</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1 cuillère à café (= à thé)</td><td>0,5 cl</td><td>5 g (sel, sucre, café) · 4 g (farine, semoule) · 3 g (cacao, fécule)</td></tr>
          <tr><td>1 cuillère à dessert</td><td>1 cl</td><td>—</td></tr>
          <tr><td>1 cuillère à soupe</td><td>1,5 cl</td><td>15 g (sucre, beurre) · 12 g (farine, crème fraîche)</td></tr>
          <tr><td>1 verre à liqueur</td><td>3 cl</td><td>—</td></tr>
          <tr><td>1 tasse à café</td><td>10 cl</td><td>—</td></tr>
          <tr><td>1 verre à moutarde</td><td>15 cl</td><td>100 g (farine, semoule) · 125 g (riz) · 140 g (sucre)</td></tr>
          <tr><td>1 grand verre</td><td>25 cl</td><td>150 g (farine, semoule) · 200 g (riz) · 220 g (sucre)</td></tr>
          <tr><td>1 bol</td><td>35 cl</td><td>220 g (farine) · 300 g (riz)</td></tr>
          <tr><td>1 gallon</td><td>3,785 L</td><td>—</td></tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap">
      <table class="tool-table">
        <thead>
          <tr>
            <th>Ingrédient sec (mesure en tasse ou cuillère)</th>
            <th class="num-col">Grammes</th>
            <th class="num-col">Ounces (oz)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1 tasse de farine</td><td class="num-col">100 g</td><td class="num-col">4 oz</td></tr>
          <tr><td>1 tasse de fécule</td><td class="num-col">100 g</td><td class="num-col">4 oz</td></tr>
          <tr><td>1/2 tasse de sucre en poudre</td><td class="num-col">100 g</td><td class="num-col">4 oz</td></tr>
          <tr><td>1/2 tasse de sucre glace</td><td class="num-col">100 g</td><td class="num-col">4 oz</td></tr>
          <tr><td>1 cuillère à table (= à soupe) de beurre ou de margarine</td><td class="num-col">15 g</td><td class="num-col">1/2 oz</td></tr>
          <tr><td>1/2 tasse de beurre ou de margarine</td><td class="num-col">100 g</td><td class="num-col">4 oz</td></tr>
          <tr><td>3/4 de tasse de noix, noisettes, amandes concassées</td><td class="num-col">100 g</td><td class="num-col">4 oz</td></tr>
          <tr><td>1 tasse de fromage râpé</td><td class="num-col">100 g</td><td class="num-col">4 oz</td></tr>
          <tr><td>1 tasse 1/3 de miel ou de sirop d'érable</td><td class="num-col">450 g</td><td class="num-col">16 oz</td></tr>
          <tr><td>1 tasse de crème fraîche</td><td class="num-col">175 g</td><td class="num-col">6 oz</td></tr>
          <tr><td>1/2 tasse de fruits secs (raisins ou autres)</td><td class="num-col">75 g</td><td class="num-col">3 oz</td></tr>
          <tr><td>2 tasses (1 pinte) de fruits frais (framboises, cerises ou autres)</td><td class="num-col">100 g</td><td class="num-col">4 oz</td></tr>
          <tr><td>1 tasse de céréales</td><td class="num-col">175 g</td><td class="num-col">6 oz</td></tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap">
      <table class="tool-table">
        <thead>
          <tr>
            <th>Ingrédient liquide (mesure en tasse)</th>
            <th>Volume métrique</th>
            <th>Volume impérial / note</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1/4 tasse</td><td>50 ml</td><td>2 fl oz</td></tr>
          <tr><td>1/2 tasse</td><td>120 ml</td><td>4 fl oz</td></tr>
          <tr><td>3/4 tasse</td><td>175 ml</td><td>6 fl oz</td></tr>
          <tr><td>1 tasse</td><td>240 ml</td><td>8 fl oz</td></tr>
          <tr><td>1 tasse 1/4</td><td>300 ml</td><td>10 fl oz (1/2 pinte)</td></tr>
          <tr><td>2 tasses 1/2</td><td>575 ml</td><td>20 fl oz (1 pinte)</td></tr>
        </tbody>
      </table>
    </div>
  </details>

  <p class="tool-source-note">Source originale : <a href="recipients_et_unites.doc">recipients_et_unites.doc</a> (page 1). Le convertisseur <code>oz</code> utilise la valeur exacte (<code>1 oz = 28,35 g</code>), alors que le document original utilise des arrondis culinaires (ex. <code>100 g ≈ 4 oz</code>). Le tableau des liquides d'origine repose sur des tasses arrondies (<code>240 ml</code>) et la pinte impériale (<code>20 fl oz</code>), contrairement à l'onglet <em>Mesures US ↔ Métrique</em> (<code>236,6 ml</code> / <code>16 fl oz</code>), et le tableau ci-dessus omet une ligne redondante du <code>.doc</code> (<code>1 tasse 1/4 = 175 g / 6 oz</code>).</p>
</section>

<section class="tool-panel" id="panel-portions" role="tabpanel" data-panel="portions" aria-labelledby="tab-portions">
  <h2 id="heading-portions">Proportions par convive</h2>
  <p class="tool-hint">Estimez les quantités à prévoir par personne adulte et multipliez automatiquement selon le nombre d'invités.</p>

  <div class="tool-stepper-row">
    <div class="tool-stepper">
      <button type="button" id="guests-dec" class="stepper-btn" aria-label="Retirer un convive">−</button>
      <input type="number" id="guests-input" class="tool-input stepper-input" value="4" min="1" max="100" aria-label="Nombre de convives">
      <button type="button" id="guests-inc" class="stepper-btn" aria-label="Ajouter un convive">+</button>
    </div>
    <span id="portions-guests-label" class="tool-hint is-emphasis" aria-live="polite">Pour 4 personnes</span>
    <div class="tool-presets">
      <button type="button" class="tool-chip" data-guests="2">2</button>
      <button type="button" class="tool-chip" data-guests="4">4</button>
      <button type="button" class="tool-chip" data-guests="6">6</button>
      <button type="button" class="tool-chip" data-guests="8">8</button>
      <button type="button" class="tool-chip" data-guests="10">10</button>
      <button type="button" class="tool-chip" data-guests="12">12</button>
    </div>
  </div>

  <div class="table-wrap">
    <table class="tool-table">
      <thead>
        <tr>
          <th>Aliment / plat</th>
          <th class="num-col">Par personne</th>
          <th class="num-col">Total à prévoir</th>
        </tr>
      </thead>
      <tbody id="portions-body"></tbody>
    </table>
  </div>

  <p class="tool-source-note">Source originale : <a href="recipients_et_unites.doc">recipients_et_unites.doc</a> (page 2).</p>
</section>

<section class="tools-originals" aria-labelledby="heading-originals">
  <h2 id="heading-originals">Fichiers originaux</h2>
  <p>Les quatre documents de référence originaux du PJP code, disponibles au téléchargement :</p>
  <ul>
    <li><strong><a href="four_mesures_us_et_eu.pdf">Four — mesures US et EU</a></strong> <em>(PDF, 1 page)</em> — fiche imprimable réunissant les tableaux de conversion des mesures américaines/européennes et la table thermostat 1–9 (°C / °F).</li>
    <li><strong><a href="thermostat.xls">Thermostat</a></strong> <em>(Excel)</em> — table des thermostats de four français (1 à 9) avec leurs équivalences en Celsius et Fahrenheit.</li>
    <li><strong><a href="weights_and_measures.xls">Weights and measures</a></strong> <em>(Excel)</em> — tableau de correspondances des mesures américaines et européennes (teaspoon, tablespoon, cup, fl oz, pint, quart, gallon, ml, L, pound, ounce, g).</li>
    <li><strong><a href="recipients_et_unites.doc">Récipients et unités</a></strong> <em>(Word, 2 pages)</em> — équivalences des récipients courants (cuillères, verres, bol), poids des ingrédients secs et volumes des liquides par tasse, et proportions recommandées par personne adulte.</li>
  </ul>
</section>

<script src="/pjpcode/js/outils.js"></script>
