// The deal finder: hash routes, search, filters and sorting.
//   #/                 the full list, with search and filters
//   #/deal/<id>        one deal, with its evidence and check
//   #/guide            how every deal was checked
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, stores, categories, discountPct, saving, money, totalSaving, CHECKED_LABEL } from "./data.js";
import { dealCard, dealPage, missing, guidePage, esc } from "./views.js";

const app = document.getElementById("app");
const VERDICTS = ["NEW LOW", "DEEP CUT", "STRONG PRICE", "GOOD DEAL", "FAIR DEAL", "WEAK DEAL", "GIFT-CARD PLAY"];

function params() {
  const q = new URLSearchParams(location.hash.split("?")[1] || "");
  return {
    q: (q.get("q") || "").toLowerCase(),
    cat: q.get("cat") || "",
    store: q.get("store") || "",
    min: Number(q.get("min") || 0),
    max: Number(q.get("max") || 0),
    verdict: q.get("verdict") || "",
    sort: q.get("sort") || "discount",
  };
}

function applyFilters(list, p) {
  let out = list.slice();
  if (p.q) out = out.filter((d) => (d.title + " " + d.store + " " + d.category).toLowerCase().includes(p.q));
  if (p.cat) out = out.filter((d) => d.category === p.cat);
  if (p.store) out = out.filter((d) => d.store === p.store);
  if (p.min) out = out.filter((d) => discountPct(d) >= p.min);
  if (p.max) out = out.filter((d) => d.price <= p.max);
  if (p.verdict) out = out.filter((d) => d.verdict === p.verdict);
  if (p.sort === "discount") out.sort((a, b) => discountPct(b) - discountPct(a));
  else if (p.sort === "saving") out.sort((a, b) => saving(b) - saving(a));
  else if (p.sort === "price") out.sort((a, b) => a.price - b.price);
  else if (p.sort === "name") out.sort((a, b) => a.title.localeCompare(b.title));
  return out;
}

function statsBar(list) {
  const best = list.reduce((m, d) => (discountPct(d) > discountPct(m) ? d : m), list[0]);
  return `<section class="stats">
    <div><strong>${deals.length}</strong><span>checked deals</span></div>
    <div><strong>${stores.length}</strong><span>stores</span></div>
    <div><strong>${categories.length}</strong><span>categories</span></div>
    <div><strong>${money(totalSaving())}</strong><span>total savings</span></div>
    <div><strong>-${discountPct(best)}%</strong><span>deepest cut: ${esc(best.title)}</span></div>
    <div><strong>${list.length}</strong><span>showing now</span></div>
  </section>`;
}

function filterBar(p) {
  const opt = (v, label, cur) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
  return `<form class="filters" id="filters">
    <input type="search" name="q" placeholder="Search deals, stores, categories…" value="${esc(p.q)}" aria-label="Search deals">
    <select name="cat" aria-label="Category"><option value="">All categories</option>${categories.map((c) => opt(c, c, p.cat)).join("")}</select>
    <select name="store" aria-label="Store"><option value="">All stores</option>${stores.map((s) => opt(s, s, p.store)).join("")}</select>
    <select name="min" aria-label="Minimum discount">
      ${opt("0", "Any discount", p.min === 0 ? "0" : "")}
      ${[20, 30, 40, 50].map((n) => opt(String(n), n + "% off or more", p.min === n ? String(n) : "")).join("")}
    </select>
    <select name="max" aria-label="Maximum price">
      ${opt("0", "Any price", p.max === 0 ? "0" : "")}
      ${[50, 100, 200, 500].map((n) => opt(String(n), "Under $" + n, p.max === n ? String(n) : "")).join("")}
    </select>
    <select name="verdict" aria-label="Verdict"><option value="">Any verdict</option>${VERDICTS.map((v) => opt(v, v, p.verdict)).join("")}</select>
    <select name="sort" aria-label="Sort by">
      ${opt("discount", "Biggest discount first", p.sort)}
      ${opt("saving", "Biggest saving first", p.sort)}
      ${opt("price", "Lowest price first", p.sort)}
      ${opt("name", "Name A–Z", p.sort)}
    </select>
    <button type="submit">Filter</button>
    <a class="reset" href="#/">Reset</a>
  </form>`;
}

function listPage() {
  const p = params();
  const list = applyFilters(deals, p);
  const top = list.slice(0, 5);
  document.title = "Black Friday Deal Finder 2026 — 50 checked deals";
  app.innerHTML = `
  <section class="hero">
    <h2>Black Friday Deal Finder 2026</h2>
    <p class="lede">50 real Black Friday and Cyber Monday deals — TVs, laptops, AirPods, Apple Watch, gaming, home, kitchen, toys, fashion and gift cards — every price read at the store or a deals source on ${esc(CHECKED_LABEL)}, with a verdict on whether each one is really a deal.</p>
    <p class="contents">In this finder: the deepest cuts · every store's sale dates · how each deal was checked · the deals that are not discounts · what to check before you buy</p>
  </section>
  ${statsBar(list)}
  <nav class="chips" aria-label="Quick filters">
    <span>Quick picks:</span>
    <a href="#/?max=50">Under $50</a>
    <a href="#/?min=50">50% off or more</a>
    <a href="#/?verdict=NEW%20LOW">New lows only</a>
    <a href="#/?cat=TVs">TVs</a>
    <a href="#/?cat=Laptops">Laptops</a>
    <a href="#/?cat=Audio">Audio</a>
    <a href="#/?sort=saving">Biggest savings</a>
  </nav>
  ${filterBar(p)}
  <section class="top5"><h3>Deepest cuts right now</h3><ol>${top.map((d) => `<li><a href="#/deal/${d.id}">${esc(d.title)}</a> — ${esc(d.store)} <strong>${money(d.price)}</strong> <s>${money(d.was)}</s> (-${discountPct(d)}%, ${esc(d.verdict)})</li>`).join("")}</ol></section>
  ${list.length ? `<div class="grid">${list.map(dealCard).join("")}</div>` : `<p class="empty">No deals match those filters. <a href="#/">Show all ${deals.length} deals</a>.</p>`}
  <section class="notes">
    <h3>Read this before you buy</h3>
    <ul>
      <li><strong>Apple's event is not a discount.</strong> Apple gives a gift card of up to $300 with a full-price purchase — Amazon's $310 off a MacBook Air M5 beats it. <a href="#/guide">Full explanation →</a></li>
      <li><strong>Check the price at checkout.</strong> Amazon prices change by the hour on Black Friday.</li>
      <li><strong>TVs peak today; electronics peak Monday.</strong> Adobe's forecast puts the deepest electronics cuts on Cyber Monday, TVs and toys on Black Friday.</li>
    </ul>
    <p><a href="#/guide">How every deal was checked, the verdicts, and every store's sale dates →</a></p>
  </section>`;
  const form = document.getElementById("filters");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const q = new URLSearchParams();
    for (const [k, v] of fd.entries()) if (v !== "" && v !== "0" && !(k === "sort" && v === "discount")) q.set(k, v);
    location.hash = "#/" + (q.toString() ? "?" + q.toString() : "");
  });
  window.__shotReady = true;
}

function render() {
  window.__shotReady = false;
  const dealMatch = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | Black Friday Deal Finder`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else if (location.hash.startsWith("#/guide")) {
    document.title = "How we check deals | Black Friday Deal Finder";
    app.innerHTML = guidePage();
  } else {
    listPage();
    return;
  }
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
