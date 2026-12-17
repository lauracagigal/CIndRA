# Ocean biochemistry

```{include} ../../../_background/biochemistry.md
```

This section analyses six complementary indicators within the selected national exclusive economic zone (EEZ): surface-ocean pH, chlorophyll-a concentration, estimated median phytoplankton size, subsurface dissolved oxygen, aragonite saturation state and sea surface salinity.

## Open an analysis

<div class="dashboard-grid">

<a href="a_oceanic_pH.html" class="dashboard-card ocean">
  <h3>Ocean acidification: pH</h3>
  <p>Examine mean surface pH, spatial and temporal change, seasonal variability, point values and relationships with ENSO.</p>
</a>

<a href="b_chlorophyll.html" class="dashboard-card ocean">
  <h3>Chlorophyll-a</h3>
  <p>Analyse satellite chlorophyll-a as an indicator of phytoplankton abundance and marine productivity.</p>
</a>

<a href="c_phytoplankton.html" class="dashboard-card ocean">
  <h3>Phytoplankton size</h3>
  <p>Explore estimated median phytoplankton size, its trends, seasonal cycle and ENSO-related patterns.</p>
</a>

<a href="d_dissolved_o2.html" class="dashboard-card ocean">
  <h3>Dissolved oxygen</h3>
  <p>Assess subsurface oxygen concentration, spatial change, seasonal variability and climate modulation.</p>
</a>

<a href="e_aragonite.html" class="dashboard-card ocean">
  <h3>Aragonite saturation state</h3>
  <p>Map mean Ωar, its decline and reconstruction uncertainty over the EEZ (observation-based reconstruction, 1985–2024).</p>
</a>

<a href="f_salinity.html" class="dashboard-card ocean">
  <h3>Sea surface salinity</h3>
  <p>Analyse surface salinity, its trend over the full and Argo periods, seasonal cycle and ENSO patterns (GLORYS12 reanalysis, 1993–2025).</p>
</a>

</div>

## Workflow

The pH, chlorophyll, phytoplankton and oxygen notebooks use the common national site configuration in `data/sites/palau.json`, resolve paths from the CIndRA repository root and mask gridded observations to the configured Palau EEZ. The aragonite and salinity notebooks cut the Pacific files of the regional notebooks to the EEZ of the site selected with the environment variable `CINDRA_SITE` (`palau` by default, `marshall`, `samoa` or `guam`); their limitations are described at the top of each notebook. They present a consistent sequence of mean conditions, trends, seasonal and annual variability, EEZ averages, the configured point and ENSO composites.

Their line-based time series use interactive figures, allowing values to be inspected, traces to be hidden and selected periods to be zoomed.

The cached input datasets are stored under `data/biochemistry/`; figures are written to `matrix_cc/figures/`.

```{note}
Biogeochemical indicators are derived from complementary satellite and model products. Differences in source, depth, spatial resolution and observational coverage should be considered when comparing indicators.
```
