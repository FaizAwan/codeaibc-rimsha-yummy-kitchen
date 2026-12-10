/*
  Renders the recipe from js/recipe.js into the page.
  Ingredient quantities scale up or down with the serving control.
*/
(function () {
  "use strict";

  let servings = RECIPE.baseServings;
  const MIN_SERVINGS = 2;
  const MAX_SERVINGS = 8;

  // Converts a number into a readable fraction string (e.g. 0.5 -> "1/2").
  function formatNumber(value) {
    const fractions = { 0.25: "1/4", 0.33: "1/3", 0.5: "1/2", 0.67: "2/3", 0.75: "3/4" };
    const whole = Math.floor(value);
    const decimal = Math.round((value - whole) * 100) / 100;

    if (decimal === 0) return String(whole);

    let frac = fractions[decimal];
    if (!frac) {
      const rounded = Math.round(value * 4) / 4;
      return rounded % 1 === 0 ? String(rounded) : formatNumber(rounded);
    }
    return whole > 0 ? whole + " " + frac : frac;
  }

  function renderMeta() {
    const items = [
      { label: "Prep Time", value: RECIPE.prepTime },
      { label: "Cook Time", value: RECIPE.cookTime },
      { label: "Total Time", value: RECIPE.totalTime },
      { label: "Difficulty", value: RECIPE.difficulty }
    ];
    document.getElementById("meta-bar").innerHTML = items
      .map(i => `<div class="meta-item"><strong>${i.value}</strong><span>${i.label}</span></div>`)
      .join("");
  }

  function renderIntro() {
    const img = RECIPE.image
      ? `<img class="dish-photo" src="${RECIPE.image}" alt="${RECIPE.name}" loading="lazy" />`
      : "";
    document.getElementById("intro").innerHTML = `${img}<p>${RECIPE.intro}</p>`;
  }

  function renderIngredients() {
    const ratio = servings / RECIPE.baseServings;
    document.getElementById("serve-count").textContent = servings;
    document.getElementById("serve-display").textContent = servings;

    document.getElementById("ingredients").innerHTML = RECIPE.ingredients
      .map(ing => {
        const scaled = ing.qty * ratio;
        const note = ing.note ? ` <small style="color:#7a6b64">(${ing.note})</small>` : "";
        return `<li><span>${ing.item}${note}</span><span class="qty">${formatNumber(scaled)} ${ing.unit}</span></li>`;
      })
      .join("");
  }

  function renderSteps() {
    document.getElementById("steps").innerHTML = RECIPE.steps
      .map(s => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`)
      .join("");
  }

  function renderList(id, items) {
    document.getElementById(id).innerHTML = items.map(t => `<li>${t}</li>`).join("");
  }

  function renderPairing() {
    const p = RECIPE.pairing;
    document.getElementById("pairing").innerHTML = `
      <h2>Serve It With</h2>
      <div class="pair-box">
        <h3>Side: ${p.side.name}</h3>
        <p>${p.side.description}</p>
        <h3>Salad: ${p.salad.name}</h3>
        <p>${p.salad.description}</p>
        <h3>Drink: ${p.drink.name}</h3>
        <p>${p.drink.description}</p>
      </div>`;
  }

  function bindServingControls() {
    document.getElementById("serve-minus").addEventListener("click", () => {
      if (servings > MIN_SERVINGS) {
        servings--;
        renderIngredients();
      }
    });
    document.getElementById("serve-plus").addEventListener("click", () => {
      if (servings < MAX_SERVINGS) {
        servings++;
        renderIngredients();
      }
    });
  }

  function init() {
    document.title = RECIPE.name + " – Restaurant-Style Recipe";
    renderMeta();
    renderIntro();
    renderIngredients();
    renderSteps();
    renderList("tips", RECIPE.tips);
    renderList("presentation", RECIPE.presentation);
    renderList("mistakes", RECIPE.mistakes);
    renderPairing();
    bindServingControls();
  }

  document.addEventListener("DOMContentLoaded", init);
})();