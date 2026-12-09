// Print the headline numbers the README and views quote, as JSON, rounded the way they are quoted.
//   node scripts/headline.mjs            print
//   node scripts/headline.mjs --check    exit 1 if they differ from scripts/headline.json (the quoted values)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const rows = (f) => readFileSync(join(ROOT, "data", f), "utf8").trim().split("\n").slice(1).map((l) => l.split(","));
const a = rows("us-annual.csv").map(([y, v]) => [Number(y), Number(v)]);
const mean = (x) => x.reduce((t, v) => t + v, 0) / x.length;
const sorted = [...a].sort((x, y) => x[1] - y[1]);
const f30 = mean(a.slice(0, 30).map((r) => r[1])), l30 = mean(a.slice(-30).map((r) => r[1]));
const av = rows("states-average.csv").map(([s, , v]) => [s, Number(v)]);
const h = {
  wettestYear: sorted.at(-1)[0], wettestInches: Math.round(sorted.at(-1)[1]),
  driestYear: sorted[0][0], driestInches: Math.round(sorted[0][1]),
  longRunMeanInches: Math.round(mean(a.map((r) => r[1]))),
  first30MeanInches: Math.round(f30 * 10) / 10, last30MeanInches: Math.round(l30),
  lastMinusFirst30Inches: Math.round((l30 - f30) * 10) / 10, lastMinusFirst30Percent: Math.round((l30 / f30 - 1) * 100),
  wettestState: av[0][0], driestState: av.at(-1)[0],
};
if (process.argv.includes("--check")) {
  const want = JSON.parse(readFileSync(join(ROOT, "scripts/headline.json"), "utf8"));
  const moved = Object.keys(h).filter((k) => h[k] !== want[k]).map((k) => `${k}: quoted ${want[k]}, data ${h[k]}`);
  if (moved.length) { console.log(moved.join("\n")); process.exit(1); }
  console.log("Headline numbers unchanged");
} else console.log(JSON.stringify(h, null, 2));
