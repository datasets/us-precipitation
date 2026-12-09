# Fact check: us-precipitation

Claims to check: the README lede and "What stands out", the `description`, the two `views` (titles, descriptions, chart labels) and the quoted NOAA terms against the archived page.

Recompute every number from the CSVs (Node 18+, no dependencies):

```sh
node scripts/recompute.mjs
node scripts/headline.mjs
```

and rebuild from the archive: `node scripts/build.mjs` (must leave `data/` unchanged: `git diff --stat data/`).

Independent cross-checks from the archive (not via our reader): `archive/national-annual.csv` has a 197312 row of 34.94 and 191012 is 24.9. The live endpoint should agree unless NOAA has revised it: https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/national/time-series/110/pcp/ann/12/1895-2025/data.csv

Claims not in the data: the quoted terms (`archive/ncei-nclimdiv-metadata.html`), the nClimDiv description (5 km grid, station-based; NCEI's lineage statement in the same page) and that Climate at a Glance has no global precipitation series (`global/time-series/globe/pcp/...` returns an HTML not-found page).
