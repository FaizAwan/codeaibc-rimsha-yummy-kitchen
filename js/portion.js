/*
  Renders a recipe portion (photo, ingredients and steps) on recipe-portion.html.
  Reads ?id= from the URL and looks it up in RECIPE_LIBRARY.
  Falls back to the main RECIPE (Chicken Karahi) if no id is given.
*/
(function () {
  "use strict";

  let recipe = RECIPE;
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

  function findRecipe() {
    const id = new URLSearchParams(window.location.search).get("id");
    const library = window.RECIPE_LIBRARY || [];
    if (!id) return RECIPE;
    return library.find(r => r.id === id) || RECIPE;
  }

  function renderHeader() {
    document.title = recipe.name + " – Recipe Portion";
    document.getElementById("portion-title").textContent = recipe.name;
    document.getElementById("portion-subtitle").textContent =
      recipe.cuisine + " · " + recipe.totalTime + " · Ingredients and steps for quick cooking.";

    const photo = document.getElementById("portion-photo");
    if (photo) {
      if (recipe.image) {
        photo.innerHTML = `<img src="${recipe.image}" alt="${recipe.name}" />`;
        photo.style.display = "";
      } else {
        photo.innerHTML = "";
        photo.style.display = "none";
      }
    }
  }

  function renderIngredients() {
    const ratio = servings / recipe.baseServings;
    document.getElementById("portion-serve-count").textContent = servings;
    document.getElementById("portion-serve-display").textContent = servings;

    document.getElementById("portion-ingredients").innerHTML = recipe.ingredients
      .map(ing => {
        const scaled = ing.qty * ratio;
        const note = ing.note ? ` <small style="color:#7a6b64">(${ing.note})</small>` : "";
        return `<li><span>${ing.item}${note}</span><span class="qty">${formatNumber(scaled)} ${ing.unit}</span></li>`;
      })
      .join("");
  }

  function renderSteps() {
    document.getElementById("portion-steps").innerHTML = recipe.steps
      .map(s => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`)
      .join("");
  }

  function bindServingControls() {
    document.getElementById("portion-minus").addEventListener("click", () => {
      if (servings > MIN_SERVINGS) {
        servings--;
        renderIngredients();
      }
    });
    document.getElementById("portion-plus").addEventListener("click", () => {
      if (servings < MAX_SERVINGS) {
        servings++;
        renderIngredients();
      }
    });
  }

  function init() {
    recipe = findRecipe();
    servings = recipe.baseServings;
    renderHeader();
    renderIngredients();
    renderSteps();
    bindServingControls();
  }

  document.addEventListener("DOMContentLoaded", init);
})();