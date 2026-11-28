// Deal finder boot + routing. Hash routes: #/ (list), #/deal/<id>, #/guide.
// Search and filters live in the toolbar; every change re-renders the list in place.

import { DEALS, CHECKED_LABEL } from "./data.js";
import { applyFilters, sortDeals } from "./filters.js";
import { renderList, renderDetail, renderGuide } from "./render.js";

const root = document.getElementById("app");

const state = {
  q: "",
  category: "All",
  store: "All",
  verdict: "All",
  minDiscount: "",
  maxPrice: "",
  sort: "best",
  onlyNewLows: false,
  onlyDeepCuts: false,
  onlyEndingSoon: false,
};

const CATEGORIES = ["All", ...new Set(DEALS.map((d) => d.category))].sort();
const STORES = ["All", ...new Set(DEALS.map((d) => d.store))].sort();
const VERDICTS = ["All", "NEW LOW", "DEEP CUT", "STRONG PRICE", "GOOD DEAL", "FAIR DEAL", "WEAK DEAL"];

function optionList(values, current) {
  return values.map((v) => `<option value="${v}"${v === current ? " selected" : ""}>${v}</option>`).join("");
}

function toolbar() {
  return `<form id="toolbar" class="toolbar" onsubmit="return false">
    <input id="q" type="search" placeholder="Search deals, stores, categories…" value="${state.q.replace(/"/g, "&quot;")}" aria-label="Search deals">
    <label>Category <select id="category">${optionList(CATEGORIES, state.category)}</select></label>
    <label>Store <select id="store">${optionList(STORES, state.store)}</select></label>
    <label>Verdict <select id="verdict">${optionList(VERDICTS, state.verdict)}</select></label>
    <label>Min. discount <select id="minDiscount">
      <option value="">Any</option>
      <option value="10"${state.minDiscount === "10" ? " selected" : ""}>10%+</option>
      <option value="20"${state.minDiscount === "20" ? " selected" : ""}>20%+</option>
      <option value="30"${state.minDiscount === "30" ? " selected" : ""}>30%+</option>
      <option value="50"${state.minDiscount === "50" ? " selected" : ""}>50%+</option>
    </select></label>
    <label>Max price <input id="maxPrice" type="number" min="0" step="1" placeholder="Any" value="${state.maxPrice}"></label>
    <label>Sort <select id="sort">
      <option value="best"${state.sort === "best" ? " selected" : ""}>Best first</option>
      <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest % off</option>
      <option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest saving</option>
      <option value="price-low"${state.sort === "price-low" ? " selected" : ""}>Price: low to high</option>
      <option value="price-high"${state.sort === "price-high" ? " selected" : ""}>Price: high to low</option>
      <option value="name"${state.sort === "name" ? " selected" : ""}>Name A–Z</option>
    </select></label>
  </form>
  <div class="chips">
    <button type="button" data-chip="newlows" class="${state.onlyNewLows ? "on" : ""}">New lows only</button>
    <button type="button" data-chip="deepcuts" class="${state.onlyDeepCuts ? "on" : ""}">50%+ off only</button>
    <button type="button" data-chip="ending" class="${state.onlyEndingSoon ? "on" : ""}">Ends tonight</button>
    <button type="button" data-chip="under100">Under $100</button>
    <button type="button" data-chip="tvs">TVs</button>
    <button type="button" data-chip="apple">Apple</button>
    <button type="button" data-chip="clear">Clear all</button>
  </div>`;
}

function currentDeals() {
  return sortDeals(applyFilters(DEALS, state), state.sort);
}

function render() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) {
    const id = decodeURIComponent(hash.slice(7));
    const deal = DEALS.find((d) => d.id === id);
    if (!deal) {
      root.innerHTML = `<p class="empty">No deal with that id. <a href="#/">Back to all deals</a>.</p>`;
    } else {
      renderDetail(root, deal);
    }
  } else if (hash === "#/guide") {
    renderGuide(root);
  } else {
    root.innerHTML = toolbar();
    const listHost = document.createElement("div");
    listHost.id = "list-host";
    root.appendChild(listHost);
    renderList(listHost, currentDeals(), DEALS.length);
    bindToolbar();
  }
  window.__shotReady = true;
}

function bindToolbar() {
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const verdict = document.getElementById("verdict");
  const minDiscount = document.getElementById("minDiscount");
  const maxPrice = document.getElementById("maxPrice");
  const sort = document.getElementById("sort");
  const rerender = () => {
    state.q = q.value;
    state.category = category.value;
    state.store = store.value;
    state.verdict = verdict.value;
    state.minDiscount = minDiscount.value;
    state.maxPrice = maxPrice.value;
    state.sort = sort.value;
    const listHost = document.getElementById("list-host");
    renderList(listHost, currentDeals(), DEALS.length);
  };
  q.addEventListener("input", rerender);
  category.addEventListener("change", rerender);
  store.addEventListener("change", rerender);
  verdict.addEventListener("change", rerender);
  minDiscount.addEventListener("change", rerender);
  maxPrice.addEventListener("input", rerender);
  sort.addEventListener("change", rerender);
  root.querySelectorAll("[data-chip]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chip = btn.dataset.chip;
      if (chip === "clear") {
        Object.assign(state, { q: "", category: "All", store: "All", verdict: "All", minDiscount: "", maxPrice: "", sort: "best", onlyNewLows: false, onlyDeepCuts: false, onlyEndingSoon: false });
      } else if (chip === "newlows") {
        state.onlyNewLows = !state.onlyNewLows;
      } else if (chip === "deepcuts") {
        state.onlyDeepCuts = !state.onlyDeepCuts;
      } else if (chip === "ending") {
        state.onlyEndingSoon = !state.onlyEndingSoon;
      } else if (chip === "under100") {
        state.maxPrice = "100";
      } else if (chip === "tvs") {
        state.category = "TVs";
      } else if (chip === "apple") {
        state.category = "Apple";
      }
      render();
    });
  });
}

window.addEventListener("hashchange", render);
render();
