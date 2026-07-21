/* ═══════════════════════════════════════════════════════════════
   SUMMIT & SAGE — application
   Vanilla JS, no dependencies. Works from file:// or any host.
   ═══════════════════════════════════════════════════════════════ */
(function () {
"use strict";

/* ── State ─────────────────────────────────────── */
const LS = {
  get(k, d) { try { const v = localStorage.getItem("ss_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("ss_" + k, JSON.stringify(v)); } catch (e) {} }
};
const state = {
  view: "home", destId: null,
  search: "", sort: "rank", chips: new Set(),
  actFilter: "All",
  favs: new Set(LS.get("favs", [])),
  actFavs: new Set(LS.get("actFavs", [])),
  voters: LS.get("voters", []),
  ballots: LS.get("ballots", {}),      // { voterName: [id1, id2, id3] }
  budget: LS.get("budget", { dest: "salida", nights: 3, adults: 2, kids: 2, lodging: "mid", dining: "mix", activity: "moderate" }),
  compare: LS.get("compare", ["salida", "ouray", "steamboat"])
};
const D = DATA.destinations;
const byId = id => D.find(d => d.id === id);
const ranked = D.filter(d => d.rank).sort((a, b) => a.rank - b.rank);
const contenders = D.filter(d => d.contender);

/* ── Helpers ───────────────────────────────────── */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = sel => document.querySelector(sel);
const app = $("#app");
const gmap = (q, town) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q + ", " + (town || "") + " Colorado");
const gdir = d => "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent("Louisville, CO") + "&destination=" + encodeURIComponent(d.name + ", CO");
const overall = d => { const s = d.scores; return ((s.family * .22 + s.relax * .16 + s.adventure * .14 + s.scenic * .18 + s.walk * .15 + s.food * .15)).toFixed(1); };
const costSym = n => ["$", "$$", "$$$", "$$$$"][Math.max(0, Math.min(3, (n || 2) - 1))];
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  $("#toastRoot").appendChild(t); setTimeout(() => t.remove(), 2600);
}

/* ── Imagery: theme pools + graceful fallbacks ── */
const U = id => "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=1200&q=60";
const THEME = {
  "Scenic Drive": ["photo-1469854523086-cc02fe5d8800", "photo-1441974231531-c6227db76b6e"],
  "Lake": ["photo-1439066615861-d1af74d74000", "photo-1506744038136-46273834b3fb", "photo-1476514525535-07fb3b4ae5f1"],
  "Waterfall": ["photo-1433086966358-54859d0ed716", "photo-1432405972618-c60b0225b8f9"],
  "Hot Springs": ["photo-1554223090-7e482851df45", "photo-1531966662811-c6501e46eda6"],
  "Gondola": ["photo-1520681363448-b6b09e02e723", "photo-1506905925346-21bda4d32df4"],
  "Jeep/OHV": ["photo-1533241242276-46a506b40d66", "photo-1469854523086-cc02fe5d8800"],
  "Horseback": ["photo-1553284965-83fd3e82fa5a", "photo-1450052590821-8bf91254a353"],
  "Rafting": ["photo-1530866495561-507c9faab2ed", "photo-1504280390367-361c6d9f38f4"],
  "Fishing": ["photo-1445264718234-a623be589d37", "photo-1439066615861-d1af74d74000"],
  "Paddling": ["photo-1476514525535-07fb3b4ae5f1", "photo-1501785888041-af3ef285b470"],
  "River": ["photo-1500534623283-312aade485b7", "photo-1437482078695-73f5ca6c96e2"],
  "Hike": ["photo-1551632811-561732d1e306", "photo-1501554728187-ce583db33af7", "photo-1418065460487-3e41a6c84dc5"],
  "Viewpoint": ["photo-1469474968028-56623f02e42e", "photo-1464822759023-fed622ff2c3b"],
  "Historic": ["photo-1520095972714-909e91b038e5", "photo-1533105079780-92b9be482077"],
  "Museum": ["photo-1518998053901-5348d3961a04", "photo-1520095972714-909e91b038e5"],
  "Wildlife": ["photo-1472396961693-142e6e269027", "photo-1484406566174-9da000fda645"],
  "National Park": ["photo-1426604966848-d7adac402bff", "photo-1447752875215-b2761acb3c5d"],
  "Park": ["photo-1447752875215-b2761acb3c5d", "photo-1441716844725-09cedc13a4e7"],
  "Hidden Gem": ["photo-1470770841072-f978cf4d019e", "photo-1447058712372-c8cd1a9b1d1c"],
  "Brewery": ["photo-1436076863939-06870fe779c2", "photo-1571613316887-6f8d5cbf7ef7"],
  "Coffee": ["photo-1495474472287-4d71bcdd2085", "photo-1447933601403-0c6688de566e"],
  "Restaurant": ["photo-1414235077428-338989a2e8c0", "photo-1517248135467-4c7edcad34c4"],
  "Bakery & Sweets": ["photo-1509440159596-0249088772ff", "photo-1488900128323-21503983a07e"],
  "Picnic/Sunset": ["photo-1472120435266-53107fd0c44a", "photo-1472214103451-9374bd1c798e"],
  "Festival/Market": ["photo-1533900298318-6b8da08a523e", "photo-1414235077428-338989a2e8c0"],
  "Train": ["photo-1474487548417-781cb71495f3", "photo-1527684651001-731c474bbb5a"],
  "Adventure": ["photo-1522163182402-834f871fd851", "photo-1551632811-561732d1e306"],
  "Show/Theater": ["photo-1503095396549-807759245b35", "photo-1507924538820-ede94a04019d"],
  "Biking": ["photo-1471506480208-91b3a4cc78be", "photo-1441974231531-c6227db76b6e"],
  "Zipline": ["photo-1622163642998-1ea32b0bbc67", "photo-1551632811-561732d1e306"],
  "Arts": ["photo-1460661419201-fd4cecdf8a8b", "photo-1533900298318-6b8da08a523e"],
  "Wildflowers": ["photo-1465146344425-f00d5f5c8f07", "photo-1490750967868-88aa4486c946"]
};
const CAT_ICON = {
  "Scenic Drive": "🚙", "Lake": "🛶", "Waterfall": "💦", "Hot Springs": "♨️", "Gondola": "🚠",
  "Jeep/OHV": "🛞", "Horseback": "🐎", "Rafting": "🛟", "Fishing": "🎣", "Paddling": "🏄",
  "River": "🏞️", "Hike": "🥾", "Viewpoint": "🔭", "Historic": "🏛️", "Museum": "🖼️",
  "Wildlife": "🫎", "National Park": "🏔️", "Park": "🌲", "Hidden Gem": "💎", "Brewery": "🍺",
  "Coffee": "☕", "Restaurant": "🍽️", "Bakery & Sweets": "🍩", "Picnic/Sunset": "🌅",
  "Festival/Market": "🎪", "Train": "🚂", "Adventure": "🧗", "Show/Theater": "🎭",
  "Biking": "🚲", "Zipline": "🪂", "Arts": "🎨", "Wildflowers": "🌼"
};
function hashPick(arr, key) { let h = 0; for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0; return arr[h % arr.length]; }
function fallbackSVG(cat, noIcon) {
  const icon = noIcon ? "" : "<text x='400' y='258' font-size='96' text-anchor='middle' opacity='.9'>" + (CAT_ICON[cat] || "🏔️") + "</text>";
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#22463a'/><stop offset='1' stop-color='#5b87a6'/></linearGradient></defs><rect width='800' height='500' fill='url(#g)'/><path d='M0 390 L160 250 L290 360 L420 210 L560 340 L680 260 L800 350 L800 500 L0 500 Z' fill='rgba(255,255,255,.10)'/><path d='M0 440 L120 340 L260 420 L430 310 L600 420 L800 360 L800 500 L0 500 Z' fill='rgba(20,30,25,.28)'/>" + icon + "</svg>";
  return "data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, "%27");
}
/* Global image-error handler: try the theme's backup photo, then the SVG fallback. */
window.ssImgErr = function (img, cat, noIcon) {
  const pool = THEME[cat] || THEME["Viewpoint"];
  if (!img.dataset.f1) { img.dataset.f1 = "1"; img.src = U(img.src.includes(pool[0]) && pool[1] ? pool[1] : pool[0]); return; }
  img.onerror = null; img.src = fallbackSVG(cat, !!noIcon);
};
function imgTag(cat, key, cls, altText, overrideId, noIcon) {
  const pool = THEME[cat] || THEME["Viewpoint"];
  const primary = overrideId || hashPick(pool, key);
  return "<img class='" + cls + "' loading='lazy' alt='" + esc(altText || cat) + "' src='" + U(primary) + "' onerror=\"ssImgErr(this,'" + esc(cat).replace(/'/g, "&#39;") + "'" + (noIcon ? ",1" : "") + ")\">";
}
function heroBG(d) {
  const fb = fallbackSVG("Viewpoint", true);
  return "<div class='hero-bg' style=\"background-image:url('" + fb + "'),linear-gradient(135deg,#22463a,#5b87a6)\" data-img='" + U(d.heroImg) + "'></div>";
}
function hydrateHeroBGs(root) {
  (root || document).querySelectorAll(".hero-bg[data-img]").forEach(el => {
    const url = el.dataset.img; const im = new Image();
    im.onload = () => { el.style.backgroundImage = "url('" + url + "')"; };
    im.src = url;
  });
}

/* ── SVG icons ─────────────────────────────────── */
const I = {
  heart: f => "<svg viewBox='0 0 24 24' width='18' height='18' fill='" + (f ? "currentColor" : "none") + "' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z'/></svg>",
  car: "<svg viewBox='0 0 24 24' width='14' height='14' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63a6 6 0 0 0-.64 2.67V16h3'/><circle cx='6.5' cy='16.5' r='2.5'/><circle cx='16.5' cy='16.5' r='2.5'/></svg>",
  pin: "<svg viewBox='0 0 24 24' width='14' height='14' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z'/><circle cx='12' cy='10' r='3'/></svg>",
  sun: "<svg viewBox='0 0 24 24' width='14' height='14' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round'><circle cx='12' cy='12' r='4'/><path d='M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4'/></svg>",
  clock: "<svg viewBox='0 0 24 24' width='13' height='13' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round'><circle cx='12' cy='12' r='10'/><path d='M12 6v6l4 2'/></svg>",
  ext: "<svg viewBox='0 0 24 24' width='12' height='12' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M15 3h6v6'/><path d='M10 14 21 3'/><path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'/></svg>",
  arrow: "<svg viewBox='0 0 24 24' width='15' height='15' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12h14m-6-6 6 6-6 6'/></svg>",
  back: "<svg viewBox='0 0 24 24' width='15' height='15' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M19 12H5m6 6-6-6 6-6'/></svg>"
};

/* ── Score bar / ring ──────────────────────────── */
const SCORE_LABELS = { family: "Family", relax: "Relaxation", adventure: "Adventure", scenic: "Scenic beauty", walk: "Walkability", food: "Restaurants" };
function scoreBars(d, keys) {
  return (keys || Object.keys(SCORE_LABELS)).map(k =>
    "<div class='scorebar-row'><b>" + SCORE_LABELS[k] + "</b><div class='scorebar'><i style='width:" + (d.scores[k] * 10) + "%'></i></div><span>" + d.scores[k] + "</span></div>").join("");
}
function ring(val) {
  const pct = Math.min(100, val * 10), r = 34, c = 2 * Math.PI * r;
  return "<div class='ring'><svg width='82' height='82'><circle cx='41' cy='41' r='" + r + "' fill='none' stroke='#eee7d8' stroke-width='7'/><circle cx='41' cy='41' r='" + r + "' fill='none' stroke='#28503e' stroke-width='7' stroke-linecap='round' stroke-dasharray='" + (c * pct / 100).toFixed(1) + " " + c.toFixed(1) + "'/></svg><div class='ring-num'>" + val + "</div></div>";
}

/* ── Navigation ────────────────────────────────── */
function go(view, destId) {
  state.view = view; state.destId = destId || null;
  render(); window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}
document.addEventListener("click", e => {
  const nav = e.target.closest("[data-nav]");
  if (nav) { e.preventDefault(); go(nav.dataset.nav); $("#navLinks").classList.remove("open"); }
});
$("#burger").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
const heroViews = new Set(["home"]);
window.addEventListener("scroll", () => {
  $("#nav").classList.toggle("solid", window.scrollY > 60 || !heroViews.has(state.view));
}, { passive: true });
function refreshNav() {
  document.querySelectorAll(".nav-links a").forEach(a => a.classList.toggle("active", a.dataset.nav === state.view));
  $("#nav").classList.toggle("solid", window.scrollY > 60 || !heroViews.has(state.view));
  const n = state.favs.size + state.actFavs.size;
  const fc = $("#favCount"); fc.hidden = n === 0; fc.textContent = n;
}

/* ── Favorites ─────────────────────────────────── */
function toggleFav(id) {
  if (state.favs.has(id)) { state.favs.delete(id); toast("Removed " + byId(id).name + " from favorites"); }
  else { state.favs.add(id); toast("♥ Saved " + byId(id).name + " to favorites"); }
  LS.set("favs", [...state.favs]); refreshNav();
  const on = state.favs.has(id);
  document.querySelectorAll("[data-fav]").forEach(b => {
    if (b.dataset.fav !== id) return;
    b.classList.toggle("on", on);
    b.innerHTML = b.classList.contains("hero-fact") ? I.heart(on) + (on ? " Saved" : " Save") : I.heart(on);
  });
  if (state.view === "favorites") render();
}
function toggleActFav(key, label) {
  if (state.actFavs.has(key)) { state.actFavs.delete(key); toast("Removed activity"); }
  else { state.actFavs.add(key); toast("♥ Saved: " + label); }
  LS.set("actFavs", [...state.actFavs]); refreshNav();
  const on = state.actFavs.has(key);
  document.querySelectorAll("[data-actfav]").forEach(b => {
    if (b.dataset.actfav !== key) return;
    b.classList.toggle("on", on); b.innerHTML = I.heart(on);
  });
  if (state.view === "favorites") render();
}

/* ── Cards ─────────────────────────────────────── */
function destCard(d) {
  const fav = state.favs.has(d.id);
  const badge = d.rank ? "<div class='rank-badge'><b>#" + d.rank + "</b> ranked</div>" : "<div class='rank-badge'>Contender</div>";
  return "<article class='dest-card reveal' data-open='" + d.id + "'>" +
    "<div class='dest-card-img'>" + imgTag("Viewpoint", d.id, "", d.name, d.heroImg, true) + badge +
    "<button class='card-fav " + (fav ? "on" : "") + "' data-fav='" + d.id + "' title='Save to favorites'>" + I.heart(fav) + "</button>" +
    "<div class='dest-card-meta'><span class='dest-card-drive'>" + I.car + " " + esc(d.drive) + " away</span></div></div>" +
    "<div class='dest-card-body'><h3>" + esc(d.name) + "</h3><div class='dest-tagline'>" + esc(d.tagline) + "</div>" +
    "<p class='dest-card-desc'>" + esc(d.vibe) + "</p>" +
    "<div class='tag-row'>" + d.tags.slice(0, 4).map(t => "<span class='tag" + (t === "Hot Springs" ? " hot" : "") + "'>" + esc(t) + "</span>").join("") + "</div>" +
    scoreBars(d, ["family", "relax", "scenic"]) +
    "<div class='card-overall'><div class='overall-num'>" + overall(d) + "<small> / 10</small></div><span class='card-cta'>Explore " + esc(d.name) + " " + I.arrow + "</span></div>" +
    "</div></article>";
}

/* ── Views ─────────────────────────────────────── */
const CHIP_FILTERS = [
  { k: "Hot Springs", label: "♨️ Hot springs", test: d => d.tags.includes("Hot Springs") },
  { k: "Lake", label: "🛶 Lake life", test: d => d.tags.includes("Lake") || d.tags.includes("River") },
  { k: "close", label: "🚗 Under 3 hours", test: d => d.driveMin <= 190 },
  { k: "adventure", label: "🧗 Big adventure", test: d => d.scores.adventure >= 9 },
  { k: "relax", label: "🧘 Most relaxing", test: d => d.scores.relax >= 9 },
  { k: "gem", label: "💎 Hidden gem", test: d => d.tags.includes("Hidden Gem") },
  { k: "walk", label: "🚶 Walkable downtown", test: d => d.scores.walk >= 8 }
];
const SORTS = {
  rank: { label: "Our ranking", fn: (a, b) => (a.rank || 99) - (b.rank || 99) },
  drive: { label: "Shortest drive", fn: (a, b) => a.driveMin - b.driveMin },
  family: { label: "Family score", fn: (a, b) => b.scores.family - a.scores.family },
  relax: { label: "Relaxation", fn: (a, b) => b.scores.relax - a.scores.relax },
  adventure: { label: "Adventure", fn: (a, b) => b.scores.adventure - a.scores.adventure },
  scenic: { label: "Scenic beauty", fn: (a, b) => b.scores.scenic - a.scores.scenic },
  walk: { label: "Walkability", fn: (a, b) => b.scores.walk - a.scores.walk },
  food: { label: "Restaurants", fn: (a, b) => b.scores.food - a.scores.food }
};
function matchesSearch(d, q) {
  if (!q) return true; q = q.toLowerCase();
  if ((d.name + " " + d.region + " " + d.tagline + " " + d.tags.join(" ")).toLowerCase().includes(q)) return true;
  return d.activities.some(a => (a.n + " " + a.cat + " " + a.d).toLowerCase().includes(q));
}

function viewHome() {
  const q = state.search;
  let list = [...D];
  state.chips.forEach(k => { const f = CHIP_FILTERS.find(c => c.k === k); if (f) list = list.filter(f.test); });
  list = list.filter(d => matchesSearch(d, q)).sort(SORTS[state.sort].fn);
  const heroImgs = "photo-1464822759023-fed622ff2c3b";
  return "<section class='hero'><div class='hero-bg' data-img='" + U(heroImgs) + "' style=\"background-image:url('" + fallbackSVG("National Park", true) + "')\"></div><div class='hero-veil'></div>" +
    "<div class='hero-inner'><div class='hero-kicker'>A private guide for one Louisville, Colorado family</div>" +
    "<h1>Where should we <em>actually</em> go?</h1>" +
    "<p class='hero-sub'>We researched the whole state — travel press, tourism boards, trail data, and what real travelers say right now — to find the 10 mountain getaways that genuinely fit a 3-night family escape. Not the most famous. The best.</p>" +
    "<div class='hero-cta'><button class='btn btn-gold' data-nav='rankings'>See the Top 10 " + I.arrow + "</button><button class='btn btn-ghost' data-nav='vote'>Start the family vote</button></div>" +
    "<div class='hero-stats'><div class='hero-stat'><b>13</b><span>Towns researched</span></div><div class='hero-stat'><b>" + D.reduce((n, d) => n + d.activities.length, 0) + "</b><span>Things to do</span></div><div class='hero-stat'><b>" + DATA.generalSources.reduce((n, g) => n + g.urls.length, 0) + "+</b><span>Sources cited</span></div><div class='hero-stat'><b>3</b><span>Nights, planned</span></div></div></div>" +
    "<div class='hero-scroll'>▼</div></section>" +
    "<section class='section'><div class='kicker'>The destinations</div><h2>Twelve ways to leave Denver behind</h2>" +
    "<p class='section-lede'>Ten ranked picks plus three fully-researched contenders we ruled out — with the reasons why. Filter by what your family cares about, search anything, and tap a card to open the full guide.</p>" +
    "<div class='toolbar'><div class='search-wrap'><svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/></svg>" +
    "<input class='search-input' id='searchInput' type='search' placeholder='Search towns, waterfalls, hot springs, breweries…' value='" + esc(q) + "'></div>" +
    "<div class='select-wrap'><select id='sortSel'>" + Object.entries(SORTS).map(([k, s]) => "<option value='" + k + "'" + (state.sort === k ? " selected" : "") + ">Sort: " + s.label + "</option>").join("") + "</select></div></div>" +
    "<div class='chips'>" + CHIP_FILTERS.map(c => "<button class='chip " + (state.chips.has(c.k) ? "on" : "") + "' data-chip='" + c.k + "'>" + c.label + "</button>").join("") + "</div>" +
    "<div class='result-count'>" + list.length + " destination" + (list.length === 1 ? "" : "s") + (q || state.chips.size ? " match" : "") + "</div>" +
    "<div class='dest-grid'>" + (list.length ? list.map(destCard).join("") : "<div class='empty-state'><div class='big'>🏔️</div><h3>No matches</h3><p>Try clearing a filter or two.</p></div>") + "</div></section>";
}

function actCard(d, a) {
  const key = d.id + "::" + a.n;
  const fav = state.actFavs.has(key);
  const diffClass = { Easy: "diff-easy", Moderate: "diff-moderate", Hard: "diff-hard" }[a.diff] || "diff-na";
  const famLabel = a.fam === "yes" ? "Family-friendly" : a.fam === "teens" ? "Best for teens+" : "Adults";
  return "<article class='act-card reveal'><div class='act-img'>" + imgTag(a.cat, a.n, "", a.n) +
    "<span class='act-cat'>" + (CAT_ICON[a.cat] || "") + " " + esc(a.cat) + "</span><span class='act-cost'>" + esc(a.cost) + "</span>" +
    "<button class='card-fav " + (fav ? "on" : "") + "' data-actfav='" + esc(key) + "' data-actlabel='" + esc(a.n) + "' title='Save activity'>" + I.heart(fav) + "</button></div>" +
    "<div class='act-body'><h4>" + esc(a.n) + "</h4><p class='act-desc'>" + esc(a.d) + "</p>" +
    "<div class='act-facts'><span>" + I.car + " " + esc(a.drive) + "</span><span><i class='diff-dot " + diffClass + "'></i> " + esc(a.diff === "N-A" ? "Anyone" : a.diff) + "</span><span>" + I.clock + " " + esc(a.time) + "</span><span>👨‍👩‍👧 " + famLabel + "</span></div>" +
    "<div class='act-links'>" + (a.url ? "<a href='" + esc(a.url) + "' target='_blank' rel='noopener'>" + I.ext + " Website</a>" : "") +
    "<a href='" + gmap(a.n, d.name) + "' target='_blank' rel='noopener'>" + I.pin + " Map</a></div></div></article>";
}

function viewDetail(id) {
  const d = byId(id); if (!d) return viewHome();
  const cats = ["All", ...new Set(d.activities.map(a => a.cat))];
  const acts = state.actFilter === "All" ? d.activities : d.activities.filter(a => a.cat === state.actFilter);
  const fav = state.favs.has(d.id);
  return "<div class='back-float'><button class='btn btn-line btn-sm' data-nav='home'>" + I.back + " All destinations</button></div>" +
    "<section class='detail-hero'>" + heroBG(d) + "<div class='hero-veil'></div><div class='detail-hero-inner'>" +
    "<div class='rank-line'>" + (d.rank ? "Ranked #" + d.rank + " of 10" : "Contender — outside the top 10") + " · " + esc(d.region) + "</div>" +
    "<h1>" + esc(d.name) + "</h1><div class='tagline'>" + esc(d.tagline) + "</div>" +
    "<div class='hero-fact-row'><span class='hero-fact'>" + I.car + " " + esc(d.drive) + " · " + d.miles + " mi</span><span class='hero-fact'>" + I.sun + " " + esc(d.season.split("(")[0].trim()) + "</span><span class='hero-fact'>★ " + overall(d) + " / 10 overall</span>" +
    "<button class='hero-fact card-fav-inline' data-fav='" + d.id + "' style='cursor:pointer'>" + I.heart(fav) + " " + (fav ? "Saved" : "Save") + "</button>" +
    "<a class='hero-fact' href='" + gdir(d) + "' target='_blank' rel='noopener'>" + I.pin + " Directions</a></div></div></section>" +
    "<div class='detail-body'>" +
    (d.alert ? "<div class='ideal-box' style='margin-top:26px;background:#8a4a2b'><b>Check before you book</b>" + esc(d.alert) + "</div>" : "") +
    "<div class='detail-cols'><div><h2 class='detail-h'><small>Why it made the list</small>The case for " + esc(d.name) + "</h2>" +
    "<div class='prose'><p class='drop'>" + esc(d.whyRanked) + "</p><p><b>What makes it unique:</b> " + esc(d.unique) + "</p><p><b>The vibe:</b> " + esc(d.vibe) + "</p><p><b>Best season:</b> " + esc(d.season) + "</p></div>" +
    "<div class='pros-cons'><div class='pc-box pros'><h4>Why you'll love it</h4><ul>" + d.pros.map(p => "<li>" + esc(p) + "</li>").join("") + "</ul></div>" +
    "<div class='pc-box cons'><h4>Know before you go</h4><ul>" + d.cons.map(c => "<li>" + esc(c) + "</li>").join("") + "</ul></div></div>" +
    "<div class='ideal-box'><b>Ideal traveler</b>" + esc(d.ideal) + "</div></div>" +
    "<aside><div class='score-panel'><h3>Scorecard</h3><div class='overall-ring'>" + ring(overall(d)) + "<p><b>Overall recommendation.</b> Weighted for a family that values scenery, walkability and food as much as adventure.</p></div>" + scoreBars(d) +
    "<div style='margin-top:18px;display:flex;gap:8px;flex-wrap:wrap'><button class='btn btn-pine btn-sm' data-budget='" + d.id + "'>Estimate this trip</button><button class='btn btn-line btn-sm' data-print='" + d.id + "'>🖨 Print summary</button></div></div></aside></div>" +
    "<h2 class='detail-h' style='margin-top:56px'><small>Everything within ~90 minutes</small>" + d.activities.length + " things to do</h2>" +
    "<div class='act-toolbar'>" + cats.map(c => "<button class='chip " + (state.actFilter === c ? "on" : "") + "' data-actchip='" + esc(c) + "'>" + (c === "All" ? "All" : (CAT_ICON[c] || "") + " " + esc(c)) + "</button>").join("") + "</div>" +
    "<div class='act-grid'>" + acts.map(a => actCard(d, a)).join("") + "</div>" +
    "<h2 class='detail-h' style='margin-top:60px'><small>Where to stay</small>Neighborhoods & lodging</h2>" +
    "<p class='section-lede'>Rather than invent listings, here are the areas to search on Airbnb/VRBO — plus real, current hotels and lodges worth checking first.</p>" +
    "<div class='area-strip'>" + d.lodgingAreas.map(a => "<div class='area-pill'><b>" + esc(a.name) + "</b><p>" + esc(a.desc) + "</p></div>").join("") + "</div>" +
    "<div class='lodging-grid'>" + d.lodging.map(l => "<div class='lodge-card'><span class='lodge-type'>" + esc(l.type) + "</span><h4>" + esc(l.name) + "</h4><p>" + esc(l.desc) + "</p><a href='" + esc(l.url) + "' target='_blank' rel='noopener'>" + I.ext + " Check rates & book</a></div>").join("") +
    "<div class='lodge-card'><span class='lodge-type'>Vacation rentals</span><h4>Airbnb & VRBO</h4><p>Search the neighborhoods above by name for cabins and homes.</p>" +
    "<a href='https://www.airbnb.com/s/" + encodeURIComponent(d.name + "--CO") + "/homes' target='_blank' rel='noopener'>" + I.ext + " Airbnb: " + esc(d.name) + "</a>" +
    "<a href='https://www.vrbo.com/search?destination=" + encodeURIComponent(d.name + ", CO") + "' target='_blank' rel='noopener'>" + I.ext + " VRBO: " + esc(d.name) + "</a></div></div>" +
    "<h2 class='detail-h' style='margin-top:60px'><small>The plan</small>Your 3-night itinerary</h2>" +
    "<div class='itin'>" + d.itinerary.map((day, i) => "<div class='itin-day'><div class='itin-num'><small>DAY</small><b>" + (i + 1) + "</b></div><div class='itin-body'><h4>" + esc(day.t) + "</h4><ul>" + day.items.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul></div></div>").join("") + "</div>" +
    "<h2 class='detail-h' style='margin-top:56px'><small>Receipts</small>Sources for this destination</h2>" +
    "<div class='source-group'><ul>" + d.sources.map(s => "<li><a href='" + esc(s) + "' target='_blank' rel='noopener'>" + esc(s.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]) + "</a> — " + esc(s.replace(/^https?:\/\//, "").slice(0, 80)) + (s.length > 88 ? "…" : "") + "</li>").join("") + "</ul></div>" +
    "</div>";
}

function viewRankings() {
  return "<section class='section' style='padding-top:calc(var(--nav-h) + 40px)'><div class='kicker'>The verdict</div><h2>The Top 10, ranked — and why</h2>" +
    "<p class='section-lede'>" + esc(DATA.method) + "</p>" +
    "<div class='rank-list'>" + ranked.map(d =>
      "<article class='rank-row reveal' data-open='" + d.id + "'><div class='rank-row-num'>" + d.rank + "</div>" +
      "<div class='rank-row-img'>" + imgTag("Viewpoint", d.id + "rank", "", d.name, d.heroImg, true) + "</div>" +
      "<div class='rank-row-body'><h3>" + esc(d.name) + " <span style='font-size:.7em;color:var(--ink-faint);font-family:var(--sans);font-weight:450'>· " + esc(d.region) + "</span></h3>" +
      "<p class='why'>" + esc(d.whyRanked) + "</p>" +
      "<div class='rank-row-meta'><span>" + I.car + " <b>" + esc(d.drive) + "</b></span><span>★ <b>" + overall(d) + "</b>/10</span><span>Family <b>" + d.scores.family + "</b></span><span>Cost <b>" + costSym(d.costLevel) + "</b></span></div></div></article>").join("") + "</div>" +
    "<h2 style='margin-top:70px'>The contenders we ruled out</h2>" +
    "<p class='section-lede'>Three famous options, fully researched — and the honest reasons they didn't crack the ten.</p>" +
    "<div class='rank-list'>" + contenders.map(d =>
      "<article class='rank-row reveal' data-open='" + d.id + "'><div class='rank-row-num' style='font-size:1.2rem'>—</div>" +
      "<div class='rank-row-img'>" + imgTag("Viewpoint", d.id + "rank", "", d.name, d.heroImg, true) + "</div>" +
      "<div class='rank-row-body'><h3>" + esc(d.name) + "</h3><p class='why'>" + esc(d.contenderNote) + "</p>" +
      "<div class='rank-row-meta'><span>" + I.car + " <b>" + esc(d.drive) + "</b></span><span>★ <b>" + overall(d) + "</b>/10</span></div></div></article>").join("") + "</div></section>";
}

/* ── Map ───────────────────────────────────────── */
function project(lat, lng, W, H) {
  const x = (lng + 109.05) / (109.05 - 102.04) * (W - 90) + 45;
  const y = (41.0 - lat) / (41.0 - 36.99) * (H - 110) + 55;
  return [x, y];
}
function viewMap() {
  const W = 760, H = 560;
  const sel = state.destId && byId(state.destId) ? byId(state.destId) : ranked[0];
  const dots = D.map(d => {
    const [x, y] = project(d.lat, d.lng, W, H);
    const above = ["steamboat", "grandlake", "estespark", "glenwood", "summit"].includes(d.id);
    return "<g class='map-town" + (sel.id === d.id ? " sel" : "") + "' data-mapsel='" + d.id + "'><circle cx='" + x + "' cy='" + y + "' r='11' fill='rgba(0,0,0,0)'/><circle class='dot' cx='" + x + "' cy='" + y + "' r='" + (d.rank ? 8 : 6) + "'/>" +
      (d.rank ? "<text class='rk' x='" + x + "' y='" + (y + 3) + "' text-anchor='middle'>" + d.rank + "</text>" : "") +
      "<text x='" + x + "' y='" + (y + (above ? -13 : 22)) + "' text-anchor='middle'>" + esc(d.name.split(" &")[0]) + "</text></g>";
  }).join("");
  const [hx, hy] = project(HOME.lat, HOME.lng, W, H);
  const lines = D.map(d => { const [x, y] = project(d.lat, d.lng, W, H); return "<line x1='" + hx + "' y1='" + hy + "' x2='" + x + "' y2='" + y + "' stroke='#c98f2d' stroke-width='" + (sel.id === d.id ? 2 : 0) + "' stroke-dasharray='5 4' opacity='.8'/>"; }).join("");
  return "<section class='section' style='padding-top:calc(var(--nav-h) + 40px)'><div class='kicker'>Lay of the land</div><h2>The map</h2>" +
    "<p class='section-lede'>Every destination, plotted from home in Louisville. Tap a dot to preview; open the full guide or Google Maps from the panel.</p>" +
    "<div class='map-wrap'><div class='co-map'><svg viewBox='0 0 " + W + " " + H + "'>" +
    "<rect x='30' y='38' width='" + (W - 60) + "' height='" + (H - 76) + "' rx='14' fill='#f2efe6' stroke='#ddd5c2' stroke-width='2'/>" +
    "<text x='" + (W - 52) + "' y='" + (H - 52) + "' text-anchor='end' font-size='13' fill='#b3ab97' font-style='italic'>Colorado</text>" +
    "<path d='M30 " + (H * 0.42) + " C 180 " + (H * 0.34) + ", 300 " + (H * 0.52) + ", 470 " + (H * 0.40) + " S 700 " + (H * 0.46) + ", " + (W - 30) + " " + (H * 0.38) + "' fill='none' stroke='#e4ddc9' stroke-width='26' stroke-linecap='round' opacity='.55'/>" +
    lines + dots +
    "<g class='map-home'><circle cx='" + hx + "' cy='" + hy + "' r='7'/><text x='" + hx + "' y='" + (hy - 13) + "' text-anchor='middle' font-size='11.5' font-weight='700' fill='#b3593a' paint-order='stroke' stroke='rgba(250,248,244,.9)' stroke-width='3'>⌂ Louisville (home)</text></g>" +
    "</svg><div class='map-legend'><span><i style='background:var(--pine)'></i>Top 10</span><span><i style='background:var(--pine);opacity:.55'></i>Contender</span><span><i style='background:var(--clay)'></i>Home</span></div></div>" +
    "<div class='map-side'><div class='map-detail'><div class='kicker' style='margin-bottom:8px'>" + (sel.rank ? "#" + sel.rank + " · " : "") + esc(sel.region) + "</div><h3>" + esc(sel.name) + "</h3>" +
    "<p>" + esc(sel.tagline) + " · <b>" + esc(sel.drive) + "</b> from home (" + sel.miles + " miles).</p>" + scoreBars(sel, ["family", "relax", "adventure", "scenic"]) +
    "<div style='display:flex;gap:8px;margin-top:16px;flex-wrap:wrap'><button class='btn btn-pine btn-sm' data-open='" + sel.id + "'>Full guide " + I.arrow + "</button>" +
    "<a class='btn btn-line btn-sm' href='" + gdir(sel) + "' target='_blank' rel='noopener'>" + I.pin + " Google Maps route</a></div></div>" +
    "<div class='map-detail'><h3 style='font-size:1rem'>Drive times from Louisville</h3>" +
    [...D].sort((a, b) => a.driveMin - b.driveMin).map(d => "<div class='scorebar-row' style='cursor:pointer' data-mapsel='" + d.id + "'><b style='min-width:150px'>" + esc(d.name) + "</b><div class='scorebar'><i style='width:" + Math.min(100, d.driveMin / 4.3) + "%'></i></div><span style='min-width:58px'>" + esc(d.drive.replace(" hr ", "h").replace(" min", "m")) + "</span></div>").join("") +
    "</div></div></div></section>";
}

/* ── Compare ───────────────────────────────────── */
function viewCompare() {
  const picks = state.compare.map(byId).filter(Boolean);
  const rows = [
    ["Ranking", d => d.rank ? "#" + d.rank : "Contender"],
    ["Drive from Louisville", d => d.drive + " · " + d.miles + " mi"],
    ["Overall", d => "<b>" + overall(d) + "</b> / 10"],
    ["Best season", d => esc(d.season.split("(")[0].trim())],
    ["Cost level", d => costSym(d.costLevel)],
    ["Hot springs", d => d.tags.includes("Hot Springs") ? "♨️ Yes" : "—"],
    ["Signature", d => esc(d.unique)],
    ["Biggest con", d => esc(d.cons[0])]
  ];
  const scoreRows = Object.entries(SCORE_LABELS).map(([k, label]) => {
    const best = Math.max(...picks.map(p => p.scores[k]));
    return "<tr><th>" + label + "</th>" + picks.map(p => "<td class='" + (p.scores[k] === best ? "best" : "") + "'><span class='mini-bar'><i style='width:" + p.scores[k] * 10 + "%'></i></span>" + p.scores[k] + "</td>").join("") + "</tr>";
  }).join("");
  return "<section class='section' style='padding-top:calc(var(--nav-h) + 40px)'><div class='kicker'>Head to head</div><h2>Compare up to three</h2>" +
    "<p class='section-lede'>Line up the finalists your family is torn between. Green highlights the winner of each row.</p>" +
    "<div class='compare-pickers'>" + [0, 1, 2].map(i => "<div class='select-wrap'><select data-cmp='" + i + "'><option value=''>—</option>" + D.map(d => "<option value='" + d.id + "'" + (state.compare[i] === d.id ? " selected" : "") + ">" + esc(d.name) + "</option>").join("") + "</select></div>").join("") + "</div>" +
    (picks.length ? "<div class='compare-table-wrap'><table class='compare'><thead><tr><th></th>" + picks.map(p => "<th>" + esc(p.name) + "</th>").join("") + "</tr></thead><tbody>" +
      rows.map(([label, fn]) => "<tr><th>" + label + "</th>" + picks.map(p => "<td>" + fn(p) + "</td>").join("") + "</tr>").join("") + scoreRows +
      "<tr><th></th>" + picks.map(p => "<td><button class='btn btn-pine btn-sm' data-open='" + p.id + "'>Full guide</button></td>").join("") + "</tr>" +
      "</tbody></table></div>" : "<div class='empty-state'><div class='big'>⚖️</div><h3>Pick destinations above to compare</h3></div>") + "</section>";
}

/* ── Vote ──────────────────────────────────────── */
function tallies() {
  const pts = {}; Object.values(state.ballots).forEach(b => (b || []).forEach((id, i) => { if (id) pts[id] = (pts[id] || 0) + (3 - i); }));
  return Object.entries(pts).sort((a, b) => b[1] - a[1]);
}
function viewVote() {
  const t = tallies(); const max = t.length ? t[0][1] : 0;
  const doneCount = state.voters.filter(v => (state.ballots[v] || []).filter(Boolean).length === 3).length;
  const allDone = doneCount === state.voters.length && state.voters.length > 0;
  const tie = t.length > 1 && t[0][1] === t[1][1];
  const winner = t.length && allDone && !tie ? byId(t[0][0]) : null;
  const tied = t.length && allDone && tie ? t.filter(x => x[1] === t[0][1]).map(x => byId(x[0])) : null;
  return "<section class='section' style='padding-top:calc(var(--nav-h) + 40px)'><div class='kicker'>Democracy, family edition</div><h2>The family vote</h2>" +
    "<p class='section-lede'>Add everyone in the family, then each person picks their gold, silver and bronze. First place earns 3 points, second 2, third 1. Votes save on this device.</p>" +
    "<div class='vote-setup'><h3>1 · Who's voting?</h3><div class='voter-row'><input class='voter-input' id='voterName' placeholder='Add a name (e.g. Mom, Mario, Sofia…)' maxlength='24'><button class='btn btn-pine' id='addVoter'>Add voter</button></div>" +
    "<div class='voter-tags'>" + (state.voters.length ? state.voters.map(v => { const done = (state.ballots[v] || []).filter(Boolean).length; return "<span class='voter-tag'>" + esc(v) + " " + (done === 3 ? "✅" : "· " + done + "/3") + "<button data-rmvoter='" + esc(v) + "' title='Remove'>✕</button></span>"; }).join("") : "<span style='color:var(--ink-faint);font-size:.85rem'>No voters yet — add the family above.</span>") + "</div></div>" +
    state.voters.map(v => {
      const b = state.ballots[v] || [];
      return "<div class='ballot'><div class='ballot-header'><h3>2 · " + esc(v) + "'s ballot</h3><span class='ballot-hint'>Tap once for 🥇, again for 🥈, again for 🥉, again to clear</span></div>" +
        "<div class='ballot-grid'>" + ranked.map(d => {
          const pos = b.indexOf(d.id);
          const medal = pos === 0 ? "🥇" : pos === 1 ? "🥈" : pos === 2 ? "🥉" : "";
          return "<button class='ballot-card " + (pos >= 0 ? "v" + (pos + 1) : "") + "' data-vote='" + esc(v) + "' data-voteid='" + d.id + "'><span class='ballot-medal'>" + (medal || "·") + "</span><span><b>#" + d.rank + " " + esc(d.name) + "</b><small>" + esc(d.drive) + " · " + esc(d.tagline.slice(0, 44)) + "…</small></span></button>";
        }).join("") + "</div></div>";
    }).join("") +
    (t.length ? "<div class='tally'><h3 style='font-size:1.35rem;margin-bottom:14px'>3 · The standings" + (doneCount < state.voters.length ? " <small style='font-weight:400;color:var(--ink-faint)'>(" + doneCount + "/" + state.voters.length + " ballots complete)</small>" : "") + "</h3>" +
      t.map(([id, p]) => { const d = byId(id); return "<div class='tally-row'><b>" + esc(d.name) + "</b><div class='tally-bar'><i style='width:" + Math.max(8, p / max * 100) + "%'>" + p + " pt" + (p > 1 ? "s" : "") + "</i></div><span class='tally-pts'>" + p + "</span></div>"; }).join("") + "</div>" : "") +
    (tied ? "<div class='winner-box'><span class='trophy'>🤝</span><div><h3>It's a tie: " + tied.map(x => esc(x.name)).join(" vs ") + "</h3><p>Both landed on " + t[0][1] + " points. Tiebreaker ideas: compare them head-to-head, check the budget for each, or let whoever's driving decide.</p>" +
      "<div style='display:flex;gap:10px;margin-top:14px;flex-wrap:wrap'>" + tied.map(x => "<button class='btn btn-ghost btn-sm' data-open='" + x.id + "'>" + esc(x.name) + " guide</button>").join("") + "<button class='btn btn-gold btn-sm' data-nav='compare'>Compare them</button></div></div></div>" : "") +
    (winner ? "<div class='winner-box'><span class='trophy'>🏆</span><div><h3>The family has spoken: " + esc(winner.name) + "</h3><p>" + esc(winner.tagline) + " — " + esc(winner.drive) + " from home.</p>" +
      "<div style='display:flex;gap:10px;margin-top:14px;flex-wrap:wrap'><button class='btn btn-gold btn-sm' data-open='" + winner.id + "'>Open the full guide</button><button class='btn btn-ghost btn-sm' data-print='" + winner.id + "'>🖨 Print the trip plan</button><button class='btn btn-ghost btn-sm' data-budget='" + winner.id + "'>Estimate the budget</button></div></div></div>" : "") +
    "</section>";
}

/* ── Budget ────────────────────────────────────── */
function calcBudget() {
  const b = state.budget, d = byId(b.dest) || ranked[0], B = DATA.budget;
  const mult = B.townMultiplier[d.id] || 1;
  const [lo, hi] = B.lodgingPerNight[b.lodging];
  const lodgeLo = lo * mult * b.nights, lodgeHi = hi * mult * b.nights;
  const dining = b.nights * (b.adults * B.diningPerAdultDay[b.dining] + b.kids * B.diningPerAdultDay[b.dining] * B.kidFactor);
  const acts = b.nights * (b.adults + b.kids) * B.activitiesPerPersonDay[b.activity];
  const gas = d.miles * 2 * B.gasPerMile;
  return { d, lodgeLo, lodgeHi, dining, acts, gas, lo: lodgeLo + dining * 0.9 + acts * 0.85 + gas, hi: lodgeHi + dining * 1.15 + acts * 1.15 + gas };
}
const fmt = n => "$" + Math.round(n).toLocaleString("en-US");
function viewBudget() {
  const b = state.budget, r = calcBudget();
  const seg = (name, opts, cur) => "<div class='seg'>" + opts.map(([k, label, sub]) => "<button data-seg='" + name + ":" + k + "' class='" + (cur === k ? "on" : "") + "'>" + label + (sub ? "<small>" + sub + "</small>" : "") + "</button>").join("") + "</div>";
  return "<section class='section' style='padding-top:calc(var(--nav-h) + 40px)'><div class='kicker'>Reality check</div><h2>Budget estimator</h2>" +
    "<p class='section-lede'>Whole-family estimates at July 2026 prices, tuned per town (Telluride costs more than Salida — the model knows). Lodging means the entire cabin, hotel or Airbnb per night.</p>" +
    "<div class='budget-grid'><div class='budget-controls'>" +
    "<div class='bctl'><label>Destination</label><div class='select-wrap'><select id='bDest' style='width:100%'>" + D.map(x => "<option value='" + x.id + "'" + (b.dest === x.id ? " selected" : "") + ">" + (x.rank ? "#" + x.rank + " " : "") + esc(x.name) + "</option>").join("") + "</select></div></div>" +
    "<div class='bctl'><label>Nights <output>" + b.nights + "</output></label><input type='range' id='bNights' min='1' max='6' value='" + b.nights + "'></div>" +
    "<div class='bctl'><label>Adults <output>" + b.adults + "</output></label><input type='range' id='bAdults' min='1' max='6' value='" + b.adults + "'></div>" +
    "<div class='bctl'><label>Kids <output>" + b.kids + "</output></label><input type='range' id='bKids' min='0' max='6' value='" + b.kids + "'></div>" +
    "<div class='bctl'><label>Lodging style</label>" + seg("lodging", [["budget", "Budget", "motel / small cabin"], ["mid", "Comfortable", "nice Airbnb / hotel"], ["premium", "Premium", "resort / big cabin"], ["luxury", "Luxury", "the splurge"]], b.lodging) + "</div>" +
    "<div class='bctl'><label>Dining style</label>" + seg("dining", [["simple", "Keep it simple", "groceries + casual"], ["mix", "A nice mix", "one real dinner/day"], ["foodie", "Foodie trip", "the good tables"]], b.dining) + "</div>" +
    "<div class='bctl'><label>Activity level</label>" + seg("activity", [["light", "Low-key", "hikes & picnics"], ["moderate", "Balanced", "1 paid thing/day"], ["adventure", "Send it", "rafting, jeeps, tours"]], b.activity) + "</div></div>" +
    "<div class='budget-out'><h3>" + esc(r.d.name) + " · " + b.nights + " night" + (b.nights > 1 ? "s" : "") + "</h3>" +
    "<div class='budget-total'>" + fmt((r.lo + r.hi) / 2) + "<small> est. total</small></div><div class='budget-range'>Likely range " + fmt(r.lo) + " – " + fmt(r.hi) + "</div>" +
    "<div class='budget-lines'><div class='bline'><span>Lodging (" + b.nights + " nights)</span><b>" + fmt(r.lodgeLo) + "–" + fmt(r.lodgeHi) + "</b></div>" +
    "<div class='bline'><span>Food & drink</span><b>" + fmt(r.dining) + "</b></div>" +
    "<div class='bline'><span>Activities</span><b>" + fmt(r.acts) + "</b></div>" +
    "<div class='bline'><span>Gas (" + (r.d.miles * 2) + " mi round trip)</span><b>" + fmt(r.gas) + "</b></div></div>" +
    "<div class='budget-note'>Estimates blend current lodging medians, day-pass and outfitter prices from the cited sources, and a per-town cost multiplier. Festival weekends (FIBArk, Bluegrass, Wildflower) can push lodging 30–60% higher — book early.</div>" +
    "<div style='margin-top:16px'><button class='btn btn-gold btn-sm' data-open='" + r.d.id + "'>See what's included in " + esc(r.d.name) + "</button></div></div></div></section>";
}

/* ── Favorites ─────────────────────────────────── */
function viewFavorites() {
  const favD = D.filter(d => state.favs.has(d.id));
  const favA = [...state.actFavs].map(k => { const [id, n] = k.split("::"); const d = byId(id); const a = d && d.activities.find(x => x.n === n); return d && a ? { d, a } : null; }).filter(Boolean);
  return "<section class='section' style='padding-top:calc(var(--nav-h) + 40px)'><div class='kicker'>Shortlist</div><h2>Your favorites</h2>" +
    "<p class='section-lede'>Hearts save on this device — build the shortlist, then send everyone to the Family Vote.</p>" +
    (favD.length || favA.length ?
      (favD.length ? "<h3 style='margin:26px 0 6px'>Destinations</h3><div class='dest-grid'>" + favD.map(destCard).join("") + "</div>" : "") +
      (favA.length ? "<h3 style='margin:40px 0 6px'>Activities</h3><div class='act-grid'>" + favA.map(x => actCard(x.d, x.a)).join("") + "</div>" : "")
      : "<div class='empty-state'><div class='big'>🤍</div><h3>Nothing saved yet</h3><p>Tap the heart on any destination or activity card.</p><button class='btn btn-pine' data-nav='home' style='margin-top:16px'>Browse destinations</button></div>") + "</section>";
}

/* ── Sources ───────────────────────────────────── */
function viewSources() {
  return "<section class='section' style='padding-top:calc(var(--nav-h) + 40px)'><div class='kicker'>How we decided</div><h2>Research & sources</h2>" +
    "<div class='method-box'>" + esc(DATA.method) + " Each destination page lists its own primary sources; the cross-cutting ones are below. A note on honesty: details flagged on the Ouray page (2026 Gold Mountain Fire) and the Carbondale &amp; Redstone page (seasonal businesses) change fast — always confirm hours, permits and conditions before booking.</div>" +
    "<div class='source-groups'>" + DATA.generalSources.map(g => "<div class='source-group'><h3>" + esc(g.g) + "</h3><ul>" + g.urls.map(u => { const [url, note] = u.split("|"); return "<li><a href='" + esc(url) + "' target='_blank' rel='noopener'>" + esc(url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]) + "</a> — " + esc(note) + "</li>"; }).join("") + "</ul></div>").join("") + "</div></section>";
}

/* ── Print ─────────────────────────────────────── */
function printFor(id) {
  const d = byId(id); if (!d) return;
  state.budget.dest = id; LS.set("budget", state.budget);
  const r = calcBudget();
  const t = tallies();
  let sheet = "<div class='print-sheet'>" +
    "<h1>Summit &amp; Sage · Trip Plan: " + esc(d.name) + "</h1>" +
    "<p class='muted'>" + esc(d.tagline) + " — " + (d.rank ? "ranked #" + d.rank + " of 10" : "contender") + " · " + esc(d.drive) + " from Louisville (" + d.miles + " mi) · Best: " + esc(d.season) + "</p>" +
    (t.length ? "<p class='muted'><b>Family vote standings:</b> " + t.slice(0, 3).map(([tid, p], i) => (i + 1) + ". " + esc(byId(tid).name) + " (" + p + " pts)").join(" · ") + "</p>" : "") +
    "<h2>Why this trip</h2><p>" + esc(d.whyRanked) + "</p>" +
    "<h2>Scores</h2><p>" + Object.entries(SCORE_LABELS).map(([k, l]) => l + ": <b>" + d.scores[k] + "</b>/10").join(" · ") + " · Overall: <b>" + overall(d) + "</b>/10</p>" +
    "<h2>3-Night Itinerary</h2>" + d.itinerary.map((day, i) => "<h3>Day " + (i + 1) + " — " + esc(day.t.replace(/^Day \d+ — /, "")) + "</h3><ul>" + day.items.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>").join("") +
    "<h2>Estimated budget</h2><p>" + fmt(r.lo) + " – " + fmt(r.hi) + " for " + state.budget.adults + " adult(s) + " + state.budget.kids + " kid(s), " + state.budget.nights + " nights (" + state.budget.lodging + " lodging, " + state.budget.dining + " dining, " + state.budget.activity + " activities), incl. ~" + fmt(r.gas) + " gas.</p>" +
    "<h2>Where to stay</h2><ul>" + d.lodging.map(l => "<li><b>" + esc(l.name) + "</b> (" + esc(l.type) + ") — " + esc(l.desc) + " · " + esc(l.url) + "</li>").join("") + "</ul>" +
    "<p class='muted'>Airbnb areas: " + d.lodgingAreas.map(a => esc(a.name)).join(" · ") + "</p>" +
    "<h2 class='page-break'>Activity cheat sheet (" + d.activities.length + ")</h2>" +
    "<table><tr><th>Activity</th><th>Type</th><th>Drive</th><th>Difficulty</th><th>Time</th><th>Cost</th></tr>" +
    d.activities.map(a => "<tr><td><b>" + esc(a.n) + "</b></td><td>" + esc(a.cat) + "</td><td>" + esc(a.drive) + "</td><td>" + esc(a.diff) + "</td><td>" + esc(a.time) + "</td><td>" + esc(a.cost) + "</td></tr>").join("") + "</table>" +
    "<h2>Don't forget</h2><ul>" + d.cons.map(c => "<li>" + esc(c) + "</li>").join("") + "</ul>" +
    (d.alert ? "<p><b>⚠ " + esc(d.alert) + "</b></p>" : "") +
    "<p class='muted'>Sources: " + d.sources.map(esc).join(" · ") + "</p></div>";
  let holder = $("#printHolder");
  if (!holder) { holder = document.createElement("div"); holder.id = "printHolder"; holder.className = "print-only"; document.body.appendChild(holder); }
  holder.innerHTML = sheet;
  window.print();
}
function printChooser() {
  const t = tallies();
  const preset = state.destId || (t.length ? t[0][0] : "salida");
  openModal("Print a trip summary",
    "<p style='font-size:.9rem;color:var(--ink-soft);margin-bottom:14px'>Pick a destination — you'll get a clean, printable plan with the itinerary, activity cheat sheet, budget and lodging links.</p>" +
    "<div class='select-wrap'><select id='printSel' style='width:100%'>" + D.map(d => "<option value='" + d.id + "'" + (d.id === preset ? " selected" : "") + ">" + (d.rank ? "#" + d.rank + " " : "") + esc(d.name) + "</option>").join("") + "</select></div>" +
    "<div style='margin-top:18px;text-align:right'><button class='btn btn-pine' id='printGo'>🖨 Print</button></div>");
  $("#printGo").addEventListener("click", () => { const v = $("#printSel").value; closeModal(); printFor(v); });
}

/* ── Modal ─────────────────────────────────────── */
function openModal(title, bodyHTML) {
  $("#modalRoot").innerHTML = "<div class='modal-veil' id='mv'><div class='modal'><div class='modal-head'><h3>" + esc(title) + "</h3><button class='modal-x' id='mx'>✕</button></div><div class='modal-body'>" + bodyHTML + "</div></div></div>";
  $("#mx").addEventListener("click", closeModal);
  $("#mv").addEventListener("click", e => { if (e.target.id === "mv") closeModal(); });
}
function closeModal() { $("#modalRoot").innerHTML = ""; }

/* ── Render ────────────────────────────────────── */
function render() {
  let html = "";
  switch (state.view) {
    case "home": html = viewHome(); break;
    case "detail": html = viewDetail(state.destId); break;
    case "rankings": html = viewRankings(); break;
    case "map": html = viewMap(); break;
    case "compare": html = viewCompare(); break;
    case "vote": html = viewVote(); break;
    case "budget": html = viewBudget(); break;
    case "favorites": html = viewFavorites(); break;
    case "sources": html = viewSources(); break;
    default: html = viewHome();
  }
  app.innerHTML = html;
  refreshNav(); wire(); hydrateHeroBGs(app); observeReveals();
}

/* ── Wiring ────────────────────────────────────── */
function wire() {
  const si = $("#searchInput");
  if (si) si.addEventListener("input", e => {
    state.search = e.target.value;
    const grid = document.querySelector(".dest-grid"), rc = document.querySelector(".result-count");
    let list = [...D];
    state.chips.forEach(k => { const f = CHIP_FILTERS.find(c => c.k === k); if (f) list = list.filter(f.test); });
    list = list.filter(d => matchesSearch(d, state.search)).sort(SORTS[state.sort].fn);
    if (grid) grid.innerHTML = list.length ? list.map(destCard).join("") : "<div class='empty-state'><div class='big'>🏔️</div><h3>No matches</h3><p>Try clearing a filter or two.</p></div>";
    if (rc) rc.textContent = list.length + " destination" + (list.length === 1 ? "" : "s") + (state.search || state.chips.size ? " match" : "");
    observeReveals();
  });
  const ss = $("#sortSel"); if (ss) ss.addEventListener("change", e => { state.sort = e.target.value; render(); });
  ["bDest", "bNights", "bAdults", "bKids"].forEach(id => {
    const el = $("#" + id); if (!el) return;
    el.addEventListener(el.tagName === "SELECT" ? "change" : "input", e => {
      if (id === "bDest") state.budget.dest = e.target.value;
      if (id === "bNights") state.budget.nights = +e.target.value;
      if (id === "bAdults") state.budget.adults = +e.target.value;
      if (id === "bKids") state.budget.kids = +e.target.value;
      LS.set("budget", state.budget); render();
    });
  });
  const vn = $("#voterName"), av = $("#addVoter");
  if (av) {
    const add = () => {
      const name = vn.value.trim(); if (!name) return;
      if (state.voters.includes(name)) { toast("That name is already voting"); return; }
      state.voters.push(name); LS.set("voters", state.voters); render();
    };
    av.addEventListener("click", add);
    vn.addEventListener("keydown", e => { if (e.key === "Enter") add(); });
  }
}
document.addEventListener("click", e => {
  const open = e.target.closest("[data-open]");
  if (open && !e.target.closest("[data-fav],[data-actfav]")) { state.actFilter = "All"; go("detail", open.dataset.open); return; }
  const fav = e.target.closest("[data-fav]"); if (fav) { e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
  const afav = e.target.closest("[data-actfav]"); if (afav) { e.stopPropagation(); toggleActFav(afav.dataset.actfav, afav.dataset.actlabel); return; }
  const chip = e.target.closest("[data-chip]"); if (chip) { const k = chip.dataset.chip; state.chips.has(k) ? state.chips.delete(k) : state.chips.add(k); render(); return; }
  const achip = e.target.closest("[data-actchip]"); if (achip) { state.actFilter = achip.dataset.actchip; render(); return; }
  const ms = e.target.closest("[data-mapsel]"); if (ms) { state.destId = ms.dataset.mapsel; render(); return; }
  const cmp = e.target.closest("[data-cmp]"); if (cmp) return; // handled on change
  const seg = e.target.closest("[data-seg]"); if (seg) { const [k, v] = seg.dataset.seg.split(":"); state.budget[k] = v; LS.set("budget", state.budget); render(); return; }
  const rm = e.target.closest("[data-rmvoter]"); if (rm) { const v = rm.dataset.rmvoter; state.voters = state.voters.filter(x => x !== v); delete state.ballots[v]; LS.set("voters", state.voters); LS.set("ballots", state.ballots); render(); return; }
  const vote = e.target.closest("[data-vote]");
  if (vote) {
    const voter = vote.dataset.vote, id = vote.dataset.voteid;
    let b = (state.ballots[voter] || []).filter(Boolean);
    const pos = b.indexOf(id);
    if (pos >= 0) b.splice(pos, 1);            // clear existing → cycle out
    else if (b.length < 3) b.push(id);         // add to next slot
    else { toast(voter + " already has 3 picks — tap one to clear it first"); return; }
    state.ballots[voter] = b; LS.set("ballots", state.ballots); render(); return;
  }
  const bud = e.target.closest("[data-budget]"); if (bud) { state.budget.dest = bud.dataset.budget; LS.set("budget", state.budget); go("budget"); return; }
  const pr = e.target.closest("[data-print]"); if (pr) { printFor(pr.dataset.print); return; }
});
document.addEventListener("change", e => {
  const cmp = e.target.closest("[data-cmp]");
  if (cmp) { state.compare[+cmp.dataset.cmp] = e.target.value || null; state.compare = state.compare.filter((x, i) => i < 3); LS.set("compare", state.compare); render(); }
});
$("#printBtn").addEventListener("click", printChooser);

/* ── Reveal on scroll ──────────────────────────── */
let observer = null;
function observeReveals() {
  if (!("IntersectionObserver" in window)) { document.querySelectorAll(".reveal").forEach(el => el.classList.add("in")); return; }
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); observer.unobserve(en.target); } }), { threshold: 0.06 });
  document.querySelectorAll(".reveal:not(.in)").forEach(el => observer.observe(el));
}

render();
})();
