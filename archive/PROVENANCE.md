# Provenance

Retrieved 2026-12-09 by `scripts/fetch.mjs`. No key or login. Every request sends `User-Agent: datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. The terms were read before the bulk download (see Licence).

## What was fetched

| File here | Source URL | Notes |
|---|---|---|
| `national-annual.csv` | https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/national/time-series/110/pcp/ann/12/1895-2026/data.csv | Contiguous U.S. January-December precipitation (NCEI id 110; time scale 12 months ending December), inches. |
| `national-month-01.csv` to `national-month-12.csv` | .../national/time-series/110/pcp/1/<month>/1895-2026/data.csv | Contiguous U.S. precipitation for each single month (time scale 1). November 2026 is the latest month available on retrieval. |
| `state-<USPS>.csv` (50 files) | .../statewide/time-series/<id>/pcp/ann/12/1895-2026/data.csv | Statewide January-December precipitation. Ids 1 to 48 are the contiguous states alphabetically, 50 is Alaska (from 1925), 51 Hawaii (from 1991). |
| `ncei-nclimdiv-metadata.html` | https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00005 | NCEI's metadata record for nClimDiv: citation, use limitations, distribution liability, fees. Script blocks emptied. |

The CSVs are stored exactly as the endpoint returns them (two `#` comment lines with the series title and units, then `Date,Value` rows). `sources.json` records each URL, size, sha256 and retrieval date. Climate at a Glance is NCEI's own publication of nClimDiv, so this is the original producer. The same site publishes global temperature series but no global precipitation: `global/time-series/globe/pcp/...` returns NCEI's "page not found" HTML. That is why the dataset covers the US only.

## What the build does

`scripts/build.mjs` reads each series, checks every title line, value range, date continuity and that the last year matches across states, and writes four CSVs. The long-run `average_in` is the mean of every annual value in the file. `states-average.csv` averages each state's 1991 to 2020 annual values (30 values required). Checks (the build stops if any fails): numeric values between 0 and 400, no duplicate dates, annual series continuous from 1895 with at least 130 years, no monthly gaps, each year's twelve monthly values summing to the annual value to within 0.15 inch (they match to 0.001), 50 states.

## Licence

A work of the US federal government, so public domain (17 U.S.C. 105). NCEI's nClimDiv record (archived) states no use restriction; it says "Users assume responsibility to determine the usability of these data", "Distribution liability: NOAA and NCEI make no warranty, expressed or implied, regarding these data ..." and "Fees: In most cases, electronic downloads of the data are free." Suggested citation: Vose, Russell S.; Applequist, Scott; Squires, Mike; Durre, Imke; Menne, Matthew J.; Williams, Claude N., Jr.; Fenimore, Chris; Gleason, Karin; Arndt, Derek (2014): NOAA Monthly U.S. Climate Divisional Database (NClimDiv). NOAA National Climatic Data Center. doi:10.7289/V5M32STR.
