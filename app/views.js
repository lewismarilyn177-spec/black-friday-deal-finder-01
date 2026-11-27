// views.js — renders deal cards, the detail modal and the sources footer (one job: DOM from data).
import { money, pctOff, score, verdictLabel, checkedWhen } from "./format.js";

const RIBBON = { new_low: "r-low", strong: "r-strong", fair: "r-fair", inflated: "r-bad" };

function ribbon(v) { return `<span class="ribbon ${RIBBON[v] || "r-fair"}">${verdictLabel(v)}</span>`; }

export function dealCard(d) {
  return `<article class="card" data-id="${d.id}">
    <div class="card-top">${ribbon(d.verdict)}<span class="store">${d.store}</span></div>
    <h3 class="product">${d.product}</h3>
    <p class="brand-cat">${d.brand} \u00b7 ${d.cat}</p>
    <div class="prices">
      <span class="now">${money(d.price, d.cur)}</span>
      <s class="was">${money(d.was, d.cur)}</s>
      <span class="off">\u2212${pctOff(d.price, d.was)}%</span>
    </div>
    <p class="evidence">${d.ev}</p>
    <p class="meta">${checkedWhen(d.checked)} \u00b7 <a class="src" href="${d.srcUrl}" target="_blank" rel="noopener">${d.src}</a></p>
    <div class="card-actions">
      <a class="buy" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} \u2192</a>
      <button class="detail" data-id="${d.id}">Details</button>
    </div>
  </article>`;
}

export function detailHTML(d, siblings) {
  const cmp = siblings.length ? `<div class="compare"><h4>Same product at other stores</h4>${siblings.map(s =>
    `<p class="cmp-row"><span class="store">${s.store}</span> ${money(s.price, s.cur)} <s>${money(s.was, s.cur)}</s> \u2212${pctOff(s.price, s.was)}%</p>`).join("")}</div>` : "";
  return `<div class="modal" id="modal"><div class="sheet">
    <button class="close" id="mclose" aria-label="Close">\u00d7</button>
    <div class="card-top">${ribbon(d.verdict)}<span class="store">${d.store}</span></div>
    <h3>${d.product}</h3>
    <p class="brand-cat">${d.brand} \u00b7 ${d.cat}</p>
    <div class="prices"><span class="now">${money(d.price, d.cur)}</span> <s class="was">${money(d.was, d.cur)}</s> <span class="off">\u2212${pctOff(d.price, d.was)}%</span></div>
    <dl class="facts">
      <dt>Verdict</dt><dd>${verdictLabel(d.verdict)} \u2014 ${d.ev}</dd>
      <dt>Price checked</dt><dd>${checkedWhen(d.checked)}</dd>
      <dt>Source</dt><dd><a href="${d.srcUrl}" target="_blank" rel="noopener">${d.src}</a> \u2014 the deal page names the store and both prices</dd>
      ${d.code ? `<dt>Code</dt><dd><strong>${d.code}</strong> at checkout</dd>` : ""}
      ${d.until ? `<dt>Runs until</dt><dd>${d.until}</dd>` : ""}
    </dl>
    ${cmp}
    <a class="buy big" href="${d.url}" target="_blank" rel="noopener">Open this deal at ${d.store} \u2192</a>
  </div></div>`;
}

export function sourcesHTML(sources, count) {
  return `<footer class="footer"><p><strong>${count} deals</strong>, every one found and price-checked on 27 Nov 2026 against a named source that lists the store and both prices. Verdicts: <span class="ribbon r-low">New low</span> lowest tracked price \u00b7 <span class="ribbon r-strong">Strong</span> deep, genuine discount \u00b7 <span class="ribbon r-fair">Fair sale</span> routine seasonal cut \u00b7 <span class="ribbon r-bad">Inflated</span> was-price looks padded.</p>
  <ul>${sources.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a> \u2014 ${s.note}</li>`).join("")}</ul></footer>`;
}
