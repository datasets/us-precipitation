// Recompute every number quoted in README.md, FACT.md and datapackage.json from data/*.csv.
//   node scripts/recompute.mjs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const csv = (f) => {
  const [h, ...ls] = readFileSync(join(ROOT, "data", f), "utf8").trim().split("\n");
  const head = h.split(",");
  return ls.map((l) => { const r = l.split(","); return Object.fromEntries(head.map((k, i) => [k, ["state", "usps", "date"].includes(k) ? r[i] : Number(r[i])])); });
};
const a = csv("us-annual.csv"), m = csv("us-monthly.csv"), s = csv("states-annual.csv"), av = csv("states-average.csv");
const p = (...x) => console.log(...x);
const mean = (x) => x.reduce((t, v) => t + v, 0) / x.length;
const by = (arr, k) => [...arr].sort((x, y) => x[k] - y[k]);
p("Annual:", a.length, "years", a[0].year, "-", a.at(-1).year, "mean", mean(a.map((r) => r.precip_in)).toFixed(3));
const sa = by(a, "precip_in");
p("Driest 5:", sa.slice(0, 5).map((r) => `${r.year} ${r.precip_in}`).join("; "));
p("Wettest 5:", sa.slice(-5).reverse().map((r) => `${r.year} ${r.precip_in}`).join("; "));
const first = a.slice(0, 30), lastN = a.slice(-30);
p(`First 30 (${first[0].year}-${first.at(-1).year}) mean`, mean(first.map((r) => r.precip_in)).toFixed(2), `| last 30 (${lastN[0].year}-${lastN.at(-1).year}) mean`, mean(lastN.map((r) => r.precip_in)).toFixed(2),
  "| diff in", (mean(lastN.map((r) => r.precip_in)) - mean(first.map((r) => r.precip_in))).toFixed(3), "| pct", ((mean(lastN.map((r) => r.precip_in)) / mean(first.map((r) => r.precip_in)) - 1) * 100).toFixed(2));
p("Latest year:", a.at(-1).year, a.at(-1).precip_in, "| rank wettest", [...a].sort((x, y) => y.precip_in - x.precip_in).findIndex((r) => r.year === a.at(-1).year) + 1, "of", a.length);
p("Monthly:", m.length, "rows, last", m.at(-1).date, m.at(-1).precip_in);
const sm = by(m, "precip_in");
p("Driest month:", sm.slice(0, 3).map((r) => `${r.date} ${r.precip_in}`).join("; "), "| wettest", sm.slice(-3).reverse().map((r) => `${r.date} ${r.precip_in}`).join("; "));
p("Month means (Jan-Dec):", Array.from({ length: 12 }, (_, i) => mean(m.filter((r) => r.month === i + 1).map((r) => r.precip_in)).toFixed(2)).join(" "));
let worst = 0; for (const r of a) worst = Math.max(worst, Math.abs(m.filter((x) => x.year === r.year).reduce((t, x) => t + x.precip_in, 0) - r.precip_in));
p("Max |monthly sum - annual|", worst.toFixed(3));
p("States annual rows", s.length, "states", new Set(s.map((r) => r.usps)).size, "| AK first year", Math.min(...s.filter((r) => r.usps === "AK").map((r) => r.year)), "| HI first", Math.min(...s.filter((r) => r.usps === "HI").map((r) => r.year)));
p("1991-2020 averages top 5:", av.slice(0, 5).map((r) => `${r.state} ${r.average_1991_2020_in}`).join("; "), "| bottom 5:", av.slice(-5).map((r) => `${r.state} ${r.average_1991_2020_in}`).join("; "), "| ratio", (av[0].average_1991_2020_in / av.at(-1).average_1991_2020_in).toFixed(2));
// Each state's own wettest and driest year, and the latest year's rank
const L = a.at(-1).year;
const rec = {};
for (const r of s) (rec[r.usps] ||= []).push(r);
const wet = Object.values(rec).map((rs) => by(rs, "precip_in").at(-1));
p("Wettest year most often a state's record:", Object.entries(wet.reduce((o, r) => ((o[r.year] = (o[r.year] || 0) + 1), o), {})).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([y, n]) => `${y}: ${n} states`).join("; "));
const wetter = s.filter((r) => r.year === L).filter((r) => r.precip_in > av.find((x) => x.usps === r.usps).average_1991_2020_in).length;
p(`${L}: states above their 1991-2020 average`, wetter, "of 50");
