// Filtering and sorting for the deal finder. Pure functions over the deal list.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= deal.sale) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function saving(deal) {
  return Math.max(0, +(deal.usual - deal.sale).toFixed(2));
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

// Verdict order for the "best first" sort: real lows first, then deepest cuts.
const VERDICT_RANK = {
  "NEW LOW": 0,
  "DEEP CUT": 1,
  "STRONG PRICE": 2,
  "GOOD DEAL": 3,
  "FAIR DEAL": 4,
  "WEAK DEAL": 5,
};

export function verdictRank(deal) {
  return VERDICT_RANK[deal.verdict] ?? 9;
}

export function applyFilters(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    if (f.category && f.category !== "All" && d.category !== f.category) return false;
    if (f.store && f.store !== "All" && d.store !== f.store) return false;
    if (f.verdict && f.verdict !== "All" && d.verdict !== f.verdict) return false;
    if (f.minDiscount && discountPct(d) < Number(f.minDiscount)) return false;
    if (f.maxPrice !== "" && f.maxPrice != null && d.sale > Number(f.maxPrice)) return false;
    if (f.onlyNewLows && d.verdict !== "NEW LOW") return false;
    if (f.onlyDeepCuts && discountPct(d) < 50) return false;
    if (f.onlyEndingSoon && d.ends !== "Ends 28 Nov") return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  switch (sort) {
    case "discount":
      return list.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
    case "saving":
      return list.sort((a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a));
    case "price-low":
      return list.sort((a, b) => a.sale - b.sale);
    case "price-high":
      return list.sort((a, b) => b.sale - a.sale);
    case "name":
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case "best":
    default:
      return list.sort((a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a) || saving(b) - saving(a));
  }
}

// The same product listed at more than one store: the detail page compares them.
export function sameProduct(deals, deal) {
  return deals.filter((d) => d.group === deal.group);
}

export function cheapestInGroup(deals, deal) {
  const group = sameProduct(deals, deal);
  return group.reduce((best, d) => (d.sale < best.sale ? d : best), group[0]);
}

export function stats(deals) {
  const stores = new Set(deals.map((d) => d.store)).size;
  const categories = new Set(deals.map((d) => d.category)).size;
  const totalSaving = deals.reduce((sum, d) => sum + saving(d), 0);
  const deepest = deals.reduce((best, d) => (discountPct(d) > discountPct(best) ? d : best), deals[0]);
  const newLows = deals.filter((d) => d.verdict === "NEW LOW").length;
  const deepCuts = deals.filter((d) => discountPct(d) >= 50).length;
  return { count: deals.length, stores, categories, totalSaving, deepest, newLows, deepCuts };
}
