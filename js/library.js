/*
  Renders the recipe library: cuisine filter, search and recipe cards with photos.
  Clicking a card opens that recipe in the portion page via ?id=.
*/
(function () {
  "use strict";

  let activeCuisine = "All";
  let searchTerm = "";

  function getLibrary() {
    return window.RECIPE_LIBRARY || [];
  }

  function getCuisines() {
    const set = new Set(getLibrary().map(r => r.cuisine));
    return ["All"].concat(Array.from(set).sort());
  }

  function renderFilters() {
    document.getElementById("cuisine-filters").innerHTML = getCuisines()
      .map(c => `<button type="button" class="chip${c === activeCuisine ? " active" : ""}" data-cuisine="${c}">${c}</button>`)
      .join("");
  }

  function getFiltered() {
    const term = searchTerm.trim().toLowerCase();
    return getLibrary().filter(r => {
      const cuisineOk = activeCuisine === "All" || r.cuisine === activeCuisine;
      const searchOk = !term || r.name.toLowerCase().includes(term);
      return cuisineOk && searchOk;
    });
  }

  function renderCards() {
    const list = getFiltered();
    const grid = document.getElementById("recipe-grid");
    document.getElementById("result-count").textContent = list.length + " recipes found";

    if (list.length === 0) {
      grid.innerHTML = `<p class="empty">No recipes match your search.</p>`;
      return;
    }

    grid.innerHTML = list
      .map(r => `
        <a class="recipe-card" href="recipe-portion.html?id=${encodeURIComponent(r.id)}">
          <div class="card-photo">
            ${r.image
              ? `<img src="${r.image}" alt="${r.name}" loading="lazy" />`
              : `<span class="photo-fallback">🍽️</span>`}
          </div>
          <div class="card-body">
            <span class="cuisine-tag">${r.cuisine}</span>
            <h3>${r.name}</h3>
            <p>${r.intro}</p>
            <div class="card-meta">
              <span>⏱ ${r.totalTime}</span>
              <span>👥 ${r.baseServings} servings</span>
              <span>${r.difficulty}</span>
            </div>
          </div>
        </a>`)
      .join("");
  }

  function bindEvents() {
    document.getElementById("cuisine-filters").addEventListener("click", e => {
      const btn = e.target.closest("button[data-cuisine]");
      if (!btn) return;
      activeCuisine = btn.dataset.cuisine;
      renderFilters();
      renderCards();
    });

    document.getElementById("search").addEventListener("input", e => {
      searchTerm = e.target.value;
      renderCards();
    });
  }

  function init() {
    renderFilters();
    renderCards();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();