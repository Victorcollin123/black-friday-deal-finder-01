// Rendering for the deal finder: the list, one deal, and the guide pages.
// Every page is plain HTML strings — no framework, no network fetch.

import { deals, discountPct, saving, money, CHECKED_LABEL } from "./data.js";

const VERDICT_CLASS = {
  "NEW LOW": "v-newlow",
  "DEEP CUT": "v-deep",
  "STRONG PRICE": "v-strong",
  "GOOD DEAL": "v-good",
  "FAIR DEAL": "v-fair",
  "WEAK DEAL": "v-weak",
  "GIFT-CARD PLAY": "v-gift",
};

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCard(d) {
  const pct = discountPct(d);
  return `<article class="card">
    <div class="card-top"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.category)}</span></div>
    <h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
    <div class="prices"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="pct">-${pct}%</span></div>
    <div class="save">You save ${money(saving(d))}</div>
    <span class="verdict ${VERDICT_CLASS[d.verdict] || ""}">${esc(d.verdict)}</span>
    <p class="evidence">${esc(d.evidence)}</p>
    <div class="card-foot"><a class="buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a><a class="detail" href="#/deal/${d.id}">Why this is a deal →</a></div>
  </article>`;
}

export function dealPage(d) {
  const pct = discountPct(d);
  const others = deals.filter((x) => x.store === d.store && x.id !== d.id).slice(0, 6);
  return `<p class="crumbs"><a href="#/">All deals</a> › <a href="#/?store=${encodeURIComponent(d.store)}">${esc(d.store)}</a> › ${esc(d.category)}</p>
  <article class="detail-page">
    <div class="detail-head">
      <div><span class="store">${esc(d.store)}</span> <span class="cat">${esc(d.category)}</span></div>
      <h2>${esc(d.title)}</h2>
      <div class="prices big"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="pct">-${pct}%</span></div>
      <div class="save big">You save ${money(saving(d))} (${pct}% off)</div>
      <span class="verdict ${VERDICT_CLASS[d.verdict] || ""}">${esc(d.verdict)}</span>
    </div>
    <section class="why"><h3>Why this is a deal</h3><p>${esc(d.evidence)}</p></section>
    <section class="checked"><h3>Checked, and where</h3>
      <dl>
        <dt>Checked</dt><dd>${esc(CHECKED_LABEL)} — prices move all day on Black Friday, so check the price at checkout before you buy.</dd>
        <dt>Where the price was read</dt><dd>${esc(d.source)}</dd>
        <dt>Store link</dt><dd><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.url)}</a></dd>
      </dl>
    </section>
    <p><a class="buy big" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a></p>
    ${others.length ? `<section class="more"><h3>More at ${esc(d.store)}</h3><div class="grid">${others.map(dealCard).join("")}</div></section>` : ""}
  </article>`;
}

export function missing() {
  return `<p class="empty">That deal is not on this page. <a href="#/">Back to all deals</a>.</p>`;
}

export function guidePage() {
  return `<article class="guide">
  <p class="crumbs"><a href="#/">All deals</a> › How we check</p>
  <h2>How every deal on this page was checked</h2>
  <p>Every deal here was found and checked by this site's builder on Friday 27 November 2026, Black Friday itself, by reading a deals source that names the store — a retailer release, a deals roundup, or a news report of the store's price. Each deal page says exactly where its price was read and when. Nothing here is copied from another deal site's list, and no price is invented.</p>
  <h3>The verdict on every deal</h3>
  <ul>
    <li><span class="verdict v-newlow">NEW LOW</span> — the lowest price the source has seen for the item.</li>
    <li><span class="verdict v-deep">DEEP CUT</span> — 50% or more off.</li>
    <li><span class="verdict v-strong">STRONG PRICE</span> — 30–49% off with a solid saving.</li>
    <li><span class="verdict v-good">GOOD DEAL</span> — 20–29% off.</li>
    <li><span class="verdict v-fair">FAIR DEAL</span> — 10–19% off.</li>
    <li><span class="verdict v-weak">WEAK DEAL</span> — under 10% off. Still a cut, but a small one.</li>
    <li><span class="verdict v-gift">GIFT-CARD PLAY</span> — not a price cut at all.</li>
  </ul>
  <h3>Deals that are not discounts</h3>
  <p><strong>Apple's Black Friday Shopping Event (27–30 Nov)</strong> gives an Apple Gift Card of up to $300 with an eligible purchase — up to $200 with a MacBook Air, $125 with an iPad, $75 with AirPods — but you pay full price for the device. On a MacBook Air M5, Amazon's $310 off beats Apple's $200 gift card outright, so Apple's event is not listed as a deal on this page.</p>
  <p><strong>Target's first-100-guests gift card</strong> (a $25, $50 or $100 gift card for the first 100 eligible guests at every store, one $1,000 winner per store) is a lottery, not a deal you can buy, so it is not listed either.</p>
  <h3>Watch the list price</h3>
  <p>Amazon raised list prices on some Echo, Fire TV and Kindle devices earlier in 2026, so discounts on those are measured against a higher starting price than the devices used to carry. Where that applies, the deal's verdict says so. The same caution applies anywhere a store shows a "was" price it set itself: Best Buy, for example, lists savings rather than regular prices, so its "was" prices here are the sale price plus Best Buy's stated savings.</p>
  <h3>Sale dates, store by store</h3>
  <table class="dates">
    <tr><th>Store</th><th>Black Friday sale</th><th>Ends</th></tr>
    <tr><td>Amazon</td><td>Black Friday Week, from 19 Nov</td><td>30 Nov (Cyber Monday)</td></tr>
    <tr><td>Best Buy</td><td>Black Friday Sale, from 19 Nov</td><td>28 Nov; Cyber Sunday &amp; Monday 29–30 Nov</td></tr>
    <tr><td>Walmart</td><td>Black Friday Deals, from 23 Nov</td><td>29 Nov; Cyber Monday 30 Nov–2 Dec</td></tr>
    <tr><td>Target</td><td>Black Friday sale, from 22 Nov</td><td>29 Nov</td></tr>
    <tr><td>Costco</td><td>Black Friday, from 27 Nov</td><td>30 Nov</td></tr>
    <tr><td>Apple</td><td>Gift-card event, from 27 Nov</td><td>30 Nov</td></tr>
  </table>
  <h3>Before you buy</h3>
  <ul>
    <li>Check the price at checkout — Amazon prices change by the hour on Black Friday.</li>
    <li>Adobe's 2026 forecast puts the deepest electronics discounts on Cyber Monday, while TVs and toys peak on Black Friday — if a TV deal looks thin, Monday may beat it; if it looks deep, take it now.</li>
    <li>There is no standalone console price cut this year: only the Switch 2 bundle is discounted, and Sony and Microsoft announced no PS5 or Xbox console cuts.</li>
    <li>Best Buy excludes competitor prices from the Thursday before Thanksgiving through Cyber Monday; Walmart and Target match only their own prices; Target's Holiday Price Match runs to 24 Dec.</li>
  </ul>
  <p class="sources-note">Sources read for this page: Best Buy Black Friday release (17 Nov 2026); Amazon Black Friday Week announcement (9 Nov 2026); Target Black Friday release (17 Nov 2026); 9to5Toys Black Friday live blog; 9to5Google deals; Benzinga Black Friday tech deals (27 Nov 2026); TechResearchOnline Black Friday sales; Neeshu Black Friday deals; The World Data biggest deals; Black Friday Deals Diary (updated 27 Nov 2026); BeeBulletin Black Friday sale dates. All prices read 27 Nov 2026.</p>
  </article>`;
}
