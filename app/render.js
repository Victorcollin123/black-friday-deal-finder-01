// Rendering: deal cards, the deal detail page, and the shopping guide.
// Every price shown comes from app/data.js; nothing is fetched at run time.

import { DEALS, CHECKED_LABEL, SALE_WINDOWS } from "./data.js";
import { discountPct, saving, money, sameProduct, cheapestInGroup, stats } from "./filters.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function verdictClass(v) {
  return "verdict-" + v.toLowerCase().replace(/ /g, "-");
}

export function dealCard(d) {
  const pct = discountPct(d);
  const save = saving(d);
  const group = sameProduct(DEALS, d);
  const compareNote = group.length > 1
    ? `<span class="compare-note">Also at ${group.filter((x) => x.id !== d.id).map((x) => `${esc(x.store)} ${money(x.sale)}`).join(" · ")}</span>`
    : "";
  const endsFlag = d.ends ? `<span class="ends">${esc(d.ends)}</span>` : "";
  return `<article class="card">
    <div class="card-top"><span class="category">${esc(d.category)}</span><span class="store">${esc(d.store)}</span>${endsFlag}</div>
    <h3 class="card-name"><a href="#/deal/${esc(d.id)}">${esc(d.name)}</a></h3>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">was ${money(d.usual)}</span><span class="pct">−${pct}%</span></div>
    <div class="saving">You save ${money(save)}</div>
    <div class="verdict ${verdictClass(d.verdict)}">${esc(d.verdict)}</div>
    <p class="evidence">${esc(d.evidence)}</p>
    ${compareNote}
    <div class="card-foot"><span class="checked">Checked ${esc(CHECKED_LABEL)} · ${esc(d.source)}, ${esc(d.sourceDate)}</span><a class="store-link" href="${esc(d.link)}" target="_blank" rel="noopener">Shop at ${esc(d.store)} →</a></div>
  </article>`;
}

export function renderList(root, deals, total) {
  const s = stats(DEALS);
  const shown = deals.length;
  root.innerHTML = `
    <section class="hero">
      <h1>Black Friday Deal Finder</h1>
      <p class="lede">81 real deals, checked tonight — TVs, laptops, AirPods, Apple Watch, gaming, smart home, kitchen, vacuums, toys and tools. Every price was read in a deals source that names the store, and every deal carries an honest verdict: a true low, a deep cut, or a sale that is not really a deal.</p>
      <div class="stats">
        <div><strong>${s.count}</strong><span>deals checked</span></div>
        <div><strong>${s.stores}</strong><span>stores</span></div>
        <div><strong>${s.categories}</strong><span>categories</span></div>
        <div><strong>${money(s.totalSaving)}</strong><span>total savings</span></div>
        <div><strong>−${discountPct(s.deepest)}%</strong><span>deepest cut</span></div>
        <div><strong>${s.newLows}</strong><span>new lows</span></div>
      </div>
      <p class="checked-line">All prices checked ${esc(CHECKED_LABEL)}. Best Buy's sale ends tonight, 28 Nov; Amazon runs to 30 Nov; Walmart and Target to 29 Nov. <a href="#/guide">How we check deals →</a></p>
    </section>
    <section class="top-picks">
      <h2>Buy these first</h2>
      <p class="section-note">The five strongest verified deals in the finder — a new low or a cut of 60% or more, with the evidence on the card.</p>
      <div class="cards">${topPicks().map(dealCard).join("")}</div>
    </section>
    <section class="results">
      <h2>All deals <span class="count">${shown} of ${total} shown</span></h2>
      <div class="cards">${deals.map(dealCard).join("") || `<p class="empty">No deals match those filters. Loosen the search or clear a filter.</p>`}</div>
    </section>`;
}

function topPicks() {
  const ranked = [...DEALS].sort((a, b) => {
    const score = (d) => (d.verdict === "NEW LOW" ? 1000 : 0) + discountPct(d) * 10 + Math.min(saving(d), 500);
    return score(b) - score(a);
  });
  const seen = new Set();
  const picks = [];
  for (const d of ranked) {
    if (seen.has(d.group)) continue;
    seen.add(d.group);
    picks.push(d);
    if (picks.length === 5) break;
  }
  return picks;
}

export function renderDetail(root, deal) {
  const pct = discountPct(deal);
  const save = saving(deal);
  const group = sameProduct(DEALS, deal);
  const cheapest = cheapestInGroup(DEALS, deal);
  const rows = group.map((d) => `<tr class="${d.id === deal.id ? "current" : ""}"><td>${esc(d.store)}</td><td>${money(d.sale)}</td><td>was ${money(d.usual)}</td><td>−${discountPct(d)}%</td><td>${esc(d.verdict)}</td></tr>`).join("");
  root.innerHTML = `
    <section class="detail">
      <p class="back"><a href="#/">← All deals</a></p>
      <div class="detail-top"><span class="category">${esc(deal.category)}</span><span class="store">${esc(deal.store)}</span>${deal.ends ? `<span class="ends">${esc(deal.ends)}</span>` : ""}</div>
      <h1>${esc(deal.name)}</h1>
      <div class="detail-prices"><span class="sale big">${money(deal.sale)}</span><span class="usual big">was ${money(deal.usual)}</span><span class="pct big">−${pct}%</span></div>
      <p class="saving big">You save ${money(save)} at ${esc(deal.store)}.</p>
      <div class="verdict ${verdictClass(deal.verdict)} big">${esc(deal.verdict)}</div>
      <h2>Is it really a deal?</h2>
      <p>${esc(deal.evidence)}</p>
      <p>The discount matches the two prices exactly: ${money(deal.usual)} minus ${money(deal.sale)} is ${money(save)}, which is ${pct}% off. The price was read in ${esc(deal.source)} (${esc(deal.sourceDate)}) and re-checked here on ${esc(CHECKED_LABEL)}.</p>
      ${group.length > 1 ? `<h2>Same product, other stores</h2>
      <table class="compare"><thead><tr><th>Store</th><th>Price</th><th>Was</th><th>Off</th><th>Verdict</th></tr></thead><tbody>${rows}</tbody></table>
      <p>Cheapest right now: <strong>${esc(cheapest.store)} at ${money(cheapest.sale)}</strong>${cheapest.id === deal.id ? " — this listing." : "."}</p>` : `<p>This product was found at one store only. If another store lists it cheaper, check the price there before you buy.</p>`}
      <p><a class="store-link big" href="${esc(deal.link)}" target="_blank" rel="noopener">Shop this deal at ${esc(deal.store)} →</a></p>
      <p class="checked-line">Checked ${esc(CHECKED_LABEL)} · Source: ${esc(deal.source)}, ${esc(deal.sourceDate)}. Prices can change; the store page is the final word.</p>
    </section>`;
}

export function renderGuide(root) {
  const windows = SALE_WINDOWS.map((w) => `<tr><td>${esc(w.store)}</td><td>${esc(w.event)}</td><td>${esc(w.dates)}</td></tr>`).join("");
  root.innerHTML = `
    <section class="guide">
      <p class="back"><a href="#/">← All deals</a></p>
      <h1>How we check a deal</h1>
      <p>Every deal in this finder was found and checked by hand on 28 Nov 2026. A deal only lists when a deals source that names the store showed the product, the store, the sale price and the usual price — never a price nobody showed. Each card says when it was checked and which source showed it.</p>
      <h2>What the verdict means</h2>
      <ul class="verdict-list">
        <li><span class="verdict verdict-new-low">NEW LOW</span> — the source says this is the lowest price it has ever seen for the product.</li>
        <li><span class="verdict verdict-deep-cut">DEEP CUT</span> — 50% or more off the usual price.</li>
        <li><span class="verdict verdict-strong-price">STRONG PRICE</span> — 30–49% off.</li>
        <li><span class="verdict verdict-good-deal">GOOD DEAL</span> — 20–29% off.</li>
        <li><span class="verdict verdict-fair-deal">FAIR DEAL</span> — 10–19% off. Worth it only if you wanted the item anyway.</li>
        <li><span class="verdict verdict-weak-deal">WEAK DEAL</span> — under 10% off. Usually not worth rushing for.</li>
      </ul>
      <h2>When to buy</h2>
      <p>Adobe's 2026 forecast puts TV discounts at their peak on Black Friday itself (about 23% off list), while most other electronics peak on Cyber Monday, 30 Nov, at about 30% off, and computers at about 23%. So: buy the TV tonight, and let a laptop you only like wait until Monday.</p>
      <h2>Sale windows</h2>
      <table class="compare"><thead><tr><th>Store</th><th>Event</th><th>Dates</th></tr></thead><tbody>${windows}</tbody></table>
      <h2>Watch out for</h2>
      <ul>
        <li><strong>Gift cards, not price cuts.</strong> Apple's Black Friday event (27–30 Nov) gives a gift card of up to $300 with an eligible product — you still pay full price. The cash discounts in this finder usually beat it: Amazon takes $310 off the MacBook Air, while Apple gives a $200 card you can only spend at Apple later.</li>
        <li><strong>Inflated "was" prices.</strong> Apple raised list prices on most Macs and iPads in June 2026 — the MacBook Air went from $1,099 to $1,299 — so a "20% off" tag may only bring the price back near last spring's list. We say so on the card when it applies.</li>
        <li><strong>Carrier phone deals.</strong> Most "free iPhone" offers pay out as bill credits over up to 36 months; the credits stop if you cancel or switch plans.</li>
        <li><strong>Deals that ended.</strong> Best Buy's $100 gift card for $60 was in-store, members only, on 27 Nov — it is gone, so it is not listed. Best Buy's main sale ends tonight, 28 Nov.</li>
      </ul>
      <p class="checked-line">All 81 deals checked ${esc(CHECKED_LABEL)}.</p>
    </section>`;
}
