// format.js — money, discount and verdict scoring helpers (one job: turn deal fields into display data).
export const CUR = { USD: "$", GBP: "\u00a3", EUR: "\u20ac" };

export function money(v, cur) {
  const s = v.toLocaleString("en-US", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  return (CUR[cur] || cur + " ") + s;
}

export function pctOff(price, was) {
  return Math.round(((was - price) / was) * 100);
}

const SCORES = { new_low: 100, strong: 82, fair: 55, inflated: 20 };
const LABELS = { new_low: "New low", strong: "Strong", fair: "Fair sale", inflated: "Inflated" };

export function score(d) {
  let s = SCORES[d.verdict] || 40;
  const p = pctOff(d.price, d.was);
  if (p >= 50) s += 8; else if (p >= 30) s += 3; else if (p < 15) s -= 6;
  if (d.code) s += 2;
  return s;
}

export function verdictLabel(v) { return LABELS[v] || "Sale"; }

export function checkedWhen(iso) {
  const dt = new Date(iso);
  return "checked " + dt.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}
