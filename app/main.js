// main.js — state, search, filters, sorting and routing (one job: what the shopper sees and in what order).
import { DEALS, SOURCES } from "./data.js";
import { score, pctOff } from "./format.js";
import { dealCard, detailHTML, sourcesHTML } from "./views.js";

const state = { q: "", cat: "all", store: "all", minOff: 0, sort: "best" };
const grid = document.getElementById("grid");
const countEl = document.getElementById("count");

function visible() {
  const q = state.q.trim().toLowerCase();
  let out = DEALS.filter(d =>
    (state.cat === "all" || d.cat === state.cat) &&
    (state.store === "all" || d.store === state.store) &&
    pctOff(d.price, d.was) >= state.minOff &&
    (!q || (d.product + " " + d.brand + " " + d.store).toLowerCase().includes(q)));
  const sorters = {
    best: (a, b) => score(b) - score(a),
    off: (a, b) => pctOff(b.price, b.was) - pctOff(a.price, a.was),
    price: (a, b) => a.price - b.price,
    saved: (a, b) => (b.was - b.price) - (a.was - a.price),
  };
  return out.sort(sorters[state.sort] || sorters.best);
}

function render() {
  const list = visible();
  countEl.textContent = `${list.length} of ${DEALS.length} deals`;
  grid.innerHTML = list.map(dealCard).join("") || `<p class="empty">No deals match \u2014 clear a filter to widen the net.</p>`;
  document.getElementById("sources").outerHTML = sourcesHTML(SOURCES, DEALS.length).replace('<footer class="footer">', '<footer class="footer" id="sources">');
  document.querySelectorAll(".card .detail").forEach(b =>
    b.addEventListener("click", () => openDetail(b.dataset.id)));
  document.querySelectorAll(".card").forEach(c =>
    c.addEventListener("click", (e) => { if (!e.target.closest("a,button")) openDetail(c.dataset.id); }));
}

function siblingsOf(d) {
  return DEALS.filter(x => x.group && x.group === d.group && x.id !== d.id);
}

function openDetail(id) {
  const d = DEALS.find(x => x.id === id);
  if (!d) return;
  document.body.insertAdjacentHTML("beforeend", detailHTML(d, siblingsOf(d)));
  document.getElementById("mclose").addEventListener("click", () => document.getElementById("modal").remove());
}

function bind(id, ev, fn) { document.getElementById(id).addEventListener(ev, fn); }

const stores = [...new Set(DEALS.map(d => d.store))].sort();
for (const s of stores) document.getElementById("store").insertAdjacentHTML("beforeend", `<option>${s}</option>`);

bind("q", "input", (e) => { state.q = e.target.value; render(); });
bind("cat", "change", (e) => { state.cat = e.target.value; render(); });
bind("store", "change", (e) => { state.store = e.target.value; render(); });
bind("minOff", "change", (e) => { state.minOff = +e.target.value; render(); });
bind("sort", "change", (e) => { state.sort = e.target.value; render(); });
bind("reset", "click", () => {
  Object.assign(state, { q: "", cat: "all", store: "all", minOff: 0, sort: "best" });
  document.getElementById("q").value = "";
  for (const s of ["cat", "store", "minOff", "sort"]) document.getElementById(s).value = s === "minOff" ? "0" : s === "sort" ? "best" : "all";
  render();
});

// lazy data was imported above; nothing else loads after first paint
render();
