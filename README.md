Washington state gets less rain and snow than New Jersey: 43 inches a year against 48. Rain and melted snow across the contiguous United States, every month since January 1895, plus annual totals for all 50 states. The US averages about 30 inches a year, and the last 30 years have been about 1.3 inches (5%) wetter than the first 30.

## What stands out

- **The US is getting a little wetter.** The 30 years from 1996 to 2025 averaged 31 inches a year, against 29.6 in the first 30 years (1895 to 1924): about 1.3 inches, or 5%, more.
- **1973 was the wettest year on record, at 35 inches; 1910 the driest, at 25.** The next wettest are 2019, 1983 and 2018; the next driest 1917, 1956 and 1930.
- **The wettest and driest years sit about 5 inches either side of the average.** Only 5 of the 131 years from 1895 to 2025 passed 34 inches.
- **The wettest state gets six times as much as the driest.** In 1991 to 2020, Hawaii averaged about 62 inches a year, Louisiana 60 and Mississippi 58; Nevada got 10, Arizona 12 and Utah 14.
- **The wettest month on record is May 2019, at 4.5 inches; the driest October 1952, at 0.5.** May and June are the wettest months on average (about 3 inches), February the driest (2.1).
- **2018 was a record year in 9 states**, more than any other year.

## Data

Precipitation (rain plus the water in melted snow) in inches, from NOAA's nClimDiv database as published on its Climate at a Glance site. Four files in `data/`:

- `us-annual.csv`: contiguous US, one row per calendar year, 1895 to the latest complete year (131 rows to 2025). Columns: `year`, `precip_in`, `average_in` (the mean of all the years in the file, the long-run line in the chart).
- `us-monthly.csv`: contiguous US, one row per month from January 1895 (1,583 rows to November 2026). Columns: `date` (YYYY-MM), `year`, `month`, `precip_in`.
- `states-annual.csv`: the 50 states, one row per state and year (6,424 rows). Columns: `state`, `usps`, `year`, `precip_in`. Alaska starts in 1925 and Hawaii in 1991; the other 48 states in 1895.
- `states-average.csv`: each state's average annual precipitation over 1991 to 2020, the 30 years NOAA uses for its current climate normals, computed for this dataset from `states-annual.csv`. Columns: `state`, `usps`, `average_1991_2020_in`.

The contiguous US means the 48 states without Alaska and Hawaii. The monthly values add up to the annual value for every year (to 0.001 inch).

## Caveats

- **These are area averages, not station readings.** NOAA builds each value from weather stations, interpolated to a 5-kilometre grid and averaged over the area. A single city can be much wetter or drier than its state's figure.
- **The most recent months are provisional.** NOAA recomputes values as late station reports arrive and revises its method from time to time, so earlier values can change slightly between refreshes.
- **Precipitation is not the same as drought or flood risk.** Timing, temperature, evaporation and soil all matter. This dataset covers neither snow depth nor soil moisture.
- **Alaska (from 1925) and Hawaii (from 1991) have shorter records.** Their series are not comparable to the 1895 start of the other 48 states, and they are not part of the contiguous US figures.
- **There is no global series here.** NOAA's Climate at a Glance publishes global temperature but not global precipitation. NASA and NOAA's GPCP, GPCC and similar products cover the world but are different datasets.
- **The annual file only holds complete years.** The 2026 months so far are in `us-monthly.csv`, not in `us-annual.csv`.
- **Inches.** NOAA publishes inches; one inch is 25.4 millimetres.

## Source and licence

NOAA National Centers for Environmental Information (NCEI), [Climate at a Glance](https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/national/time-series): contiguous US and statewide precipitation, retrieved 2026-12-09 from the series CSV endpoints (`.../national/time-series/110/pcp/...` and `.../statewide/time-series/<id>/pcp/ann/12/...`). The underlying database is the NOAA Monthly U.S. Climate Divisional Database (nClimDiv): Vose, R. S., Applequist, S., Squires, M., Durre, I., Menne, M. J., Williams, C. N., Jr., Fenimore, C., Gleason, K. and Arndt, D. (2014), NOAA National Climatic Data Center, [doi:10.7289/V5M32STR](https://doi.org/10.7289/V5M32STR). Please cite it, and credit NOAA NCEI.

Licence: NOAA's data are a work of the US federal government and so in the public domain (17 U.S.C. 105). NCEI's record for nClimDiv (archived in `archive/ncei-nclimdiv-metadata.html`) states no use restriction on the data. It says "In most cases, electronic downloads of the data are free", asks for the citation above, and disclaims liability: "NOAA and NCEI make no warranty, expressed or implied, regarding these data" and "Users assume responsibility to determine the usability of these data". This is DataHub's tidy copy; it is not an official NOAA product and NOAA does not endorse it.

## Upkeep

Updated monthly. A GitHub Actions job fetches the series on the 9th of each month, rebuilds the files, runs a data check (no empty, shrunken or reshaped files) and commits to the main branch if it passes. NOAA publishes the previous month's national value in the first days of the month, and each January a new complete year is added. If a number quoted here or in a chart moves, the job opens an issue for an agent to update the text.
