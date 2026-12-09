# Air temperature

```{include} ../../../_background/air_temperature.md
```

Run the [national atmosphere setup](../00_site_setup.ipynb) first — it is shared with the rainfall notebooks and creates the cached GHCN `TMIN` / `TMAX` record. Analysis notebooks load the cached pickle and site JSON — they do not re-download data.

## Notebooks in this section

<div class="dashboard-grid">

<a href="a_mean_temperature.html" class="dashboard-card atmosphere">
  <h3>Mean temperature</h3>
  <p>Annual mean temperature, anomalies and their relationship with ENSO (ONI).</p>
</a>

<a href="b_min_max_temperature.html" class="dashboard-card atmosphere">
  <h3>Minimum and maximum temperature</h3>
  <p>Annual minimum and maximum temperature and the diurnal temperature range.</p>
</a>

<a href="c_hot_cold_days.html" class="dashboard-card atmosphere">
  <h3>Hot days and cold nights</h3>
  <p>Hot days (TX90p), cold nights (TN10p), warm nights (TN90p) and cold days (TX10p).</p>
</a>

</div>

**Hot / cold days and nights:** hot days exceed the 90th percentile of daily maximum temperature for that calendar day in 1961–1990; cold nights fall below the 10th percentile of daily minimum temperature for that calendar day in the same period. Warm nights (TN90p) are days whose minimum temperature exceeds the calendar-day 90th percentile of minimum temperature, and cold days (TX10p) are days whose maximum temperature falls below the calendar-day 10th percentile of maximum temperature.
