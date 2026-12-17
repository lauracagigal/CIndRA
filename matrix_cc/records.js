// CIndRA product records: the hand-written "source-of-record" content shown with every product of the
// matrix (CIndRA CMPLV description). index.html combines it with products.js (captions, paths) and
// inventory.js (run dates, file inventory, code version, data copies; built by build_inventory_js.py) to
// assemble the record and its validation checks.
//
// Edit this file to document an indicator:
//   indicators['<code>']            one entry per indicator code of products.js ('N1.1', 'R2.3', ...)
//     methodId                      stable method identifier, cited in the record
//     methods                       short reproducible methods note (data, calculation, QC, period/baseline,
//                                   spatial treatment, aggregation, product-generation steps)
//     limitations                   list of known constraints and caveats
//     sources                       keys of `sources` below
//     parameters                    { name: value } used by the notebook
//     units                         default units; products: { '<product title>': { units } } overrides
//     spatial                       spatial scope; tokens {site}, {station}
//     qc                            QC reference (what was filtered / checked and where)
//     projections                   same fields, for the indicator's projection products
//   sources['<key>']                dataset, provider, version, url, citation and `copy`: the local data
//                                   file(s) the notebook reads (tokens {ghcn}, {station}, {eez}); its date is
//                                   reported as the date of the local copy
//   issues['<id>']                  issue log entries; `codes` and `sites` select the products they affect

window.CINDRA_RECORDS = {
  workflow: 'CIndRA matrix workflow v1 · CMPLV product record',

  sources: {
    ghcn_temp: {
      dataset: 'GHCN-Daily (TMIN, TMAX)', provider: 'NOAA National Centers for Environmental Information (NCEI)',
      version: 'GHCN-Daily v3 (station files, accessed via NCEI)', url: 'https://www.ncei.noaa.gov/data/global-historical-climatology-network-daily/',
      citation: 'Menne, M.J., et al. (2012). Global Historical Climatology Network – Daily (GHCN-Daily), Version 3. NOAA NCEI. doi:10.7289/V5D21VHZ',
      copy: ['../data/air_temp/GHCN_{ghcn}.pkl'],
    },
    ghcn_prcp: {
      dataset: 'GHCN-Daily (PRCP)', provider: 'NOAA National Centers for Environmental Information (NCEI)',
      version: 'GHCN-Daily v3 (station files, accessed via NCEI)', url: 'https://www.ncei.noaa.gov/data/global-historical-climatology-network-daily/',
      citation: 'Menne, M.J., et al. (2012). Global Historical Climatology Network – Daily (GHCN-Daily), Version 3. NOAA NCEI. doi:10.7289/V5D21VHZ',
      copy: ['../data/rainfall/GHCN_{ghcn}.pkl'],
    },
    oni: {
      dataset: 'Oceanic Niño Index (ONI)', provider: 'NOAA Climate Prediction Center / Physical Sciences Laboratory',
      version: 'ONI v5 (ERSSTv5)', url: 'https://psl.noaa.gov/data/correlation/oni.data',
      citation: 'NOAA CPC, Cold & Warm Episodes by Season (ONI v5).',
      copy: ['../data/rainfall/oni_index.pkl'],
    },
    co2_mlo: {
      dataset: 'Mauna Loa CO₂ monthly means, annual means and annual growth rates', provider: 'NOAA Global Monitoring Laboratory (GML) / Scripps Institution of Oceanography',
      version: 'NOAA GML trends files co2_mm_mlo.txt, co2_annmean_mlo.txt, co2_gr_mlo.txt', url: 'https://gml.noaa.gov/ccgg/trends/',
      citation: 'Lan, X., Tans, P. and Thoning, K.W.: Trends in globally-averaged CO₂ determined from NOAA Global Monitoring Laboratory measurements. Keeling, R. (SIO).',
      copy: ['../data/ghg/co2_mm_mlo.txt', '../data/ghg/co2_annmean_mlo.txt', '../data/ghg/co2_gr_mlo.txt'],
    },
    ibtracs: {
      dataset: 'IBTrACS best-track tropical cyclone archive (all basins)', provider: 'NOAA NCEI',
      version: 'IBTrACS v04r01 (IBTrACS.ALL.v04r01.nc)', url: 'https://www.ncei.noaa.gov/data/international-best-track-archive-for-climate-stewardship-ibtracs/v04r01/access/netcdf/IBTrACS.ALL.v04r01.nc',
      citation: 'Knapp, K.R., et al. (2010). The International Best Track Archive for Climate Stewardship (IBTrACS). BAMS 91, 363–376. doi:10.1175/2009BAMS2755.1',
      copy: ['../data/tcs/tcs_WP.nc'],
    },
    oni_tc: {
      dataset: 'Oceanic Niño Index (ONI)', provider: 'NOAA Climate Prediction Center / Physical Sciences Laboratory',
      version: 'ONI v5 (ERSSTv5)', url: 'https://psl.noaa.gov/data/correlation/oni.data',
      citation: 'NOAA CPC, Cold & Warm Episodes by Season (ONI v5).',
      copy: ['../data/tcs/oni_index.pkl'],
    },
    uhslc: {
      dataset: 'UHSLC Fast Delivery tide-gauge sea level (daily and hourly)', provider: 'University of Hawaii Sea Level Center (UHSLC)',
      version: 'Fast Delivery NetCDF (level-1 QC)', url: 'https://uhslc.soest.hawaii.edu/data/netcdf/fast/',
      citation: 'Caldwell, P.C., Merrifield, M.A., Thompson, P.R. (2015). Sea level measured by tide gauges from global oceans — the Joint Archive for Sea Level holdings. NOAA NCEI. doi:10.7289/V5V40S7W',
      copy: ['../data/sea_level/d007.nc', '../data/sea_level/h007.nc'],
    },
    cmems_sl: {
      dataset: 'Global Ocean gridded L4 sea surface heights and derived variables (DUACS)', provider: 'Copernicus Marine Service (CMEMS)',
      version: 'SEALEVEL_GLO_PHY_L4_MY_008_047 (daily P1D national; monthly P1M-m regional)', url: 'https://doi.org/10.48670/moi-00148',
      citation: 'E.U. Copernicus Marine Service Information (CMEMS). Global Ocean Gridded L4 Sea Surface Heights And Derived Variables Reprocessed. doi:10.48670/moi-00148',
      copy: ['../data/sea_level/cmems_L4_SSH_0.125deg_1993_2025.nc', '../data/regional/sea_level/cmems_L4_SLA_monthly_0.25deg_pacific_1993_2025.nc'],
    },
    cmems_carbon: {
      dataset: 'Global ocean surface carbon (CMEMS-LSCE observation-based reconstruction of the carbonate system)', provider: 'Copernicus Marine Service (CMEMS); LSCE',
      version: 'MULTIOBS_GLO_BGC_CARBON_SURFACE_MYNRT_015_008 (cmems_obs-mob_glo_bgc-car_my_irr-i, monthly, 0.25°)', url: 'https://doi.org/10.48670/moi-00047',
      citation: 'Chau, T.T.T., Gehlen, M., Metzl, N., Chevallier, F. (2024). CMEMS-LSCE: a global, 0.25°, monthly reconstruction of the surface ocean carbonate system. Earth System Science Data, 16, 121–160.',
      copy: ['../data/regional/biochemistry/copernicus_carbon_pacific_surface_monthly.nc'],
    },
    glorys12: {
      dataset: 'Global ocean physics reanalysis GLORYS12V1 (sea surface salinity, top level)', provider: 'Copernicus Marine Service (CMEMS); Mercator Ocean International',
      version: 'GLOBAL_MULTIYEAR_PHY_001_030 (cmems_mod_glo_phy_my_0.083deg_P1M-m), averaged 3 × 3 to 0.25°', url: 'https://doi.org/10.48670/moi-00021',
      citation: 'Lellouche, J.-M., et al. (2021). The Copernicus Global 1/12° Oceanic and Sea Ice GLORYS12 Reanalysis. Frontiers in Earth Science, 9, 698876.',
      copy: ['../data/regional/biochemistry/glorys12_salinity_pacific_surface_monthly_0p25deg.nc'],
    },
    li2024_tc: {
      dataset: 'Projected poleward migration of western North Pacific tropical-cyclone genesis latitude (CMIP6-HighResMIP, observation-constrained detection)',
      provider: 'Li & Zhou (2024), npj Climate and Atmospheric Science',
      version: 'Published value: +1.13° (JJASO, MME with the TRACK tracker; +1.16° with TempestExtremes)', url: 'https://doi.org/10.1038/s41612-024-00704-3',
      citation: 'Li, Z. & Zhou, W. (2024). Poleward migration of tropical cyclones over the western North Pacific in the CMIP6-HighResMIP models constrained by observations. npj Climate and Atmospheric Science 7, 161. doi:10.1038/s41612-024-00704-3',
    },
    highresmip_tc: {
      dataset: 'CMIP6 HighResMIP tropical storm tracks (TRACK and TempestExtremes), highresSST-present and highresSST-future',
      provider: 'Centre for Environmental Data Analysis (CEDA); Roberts (2019)',
      version: 'Track files v4, CMCC-CM2-VHR4, CNRM-CM6-1-HR, EC-Earth3P-HR, HadGEM3-GC31-HM (all members)', url: 'https://dap.ceda.ac.uk/badc/highresmip-derived/data/storm_tracks/',
      citation: 'Roberts, M. J. (2019). CMIP6 HighResMIP: Tropical storm tracks as calculated by the TRACK / TempestExtremes algorithm. CEDA, catalogue 0b42715a7a804290afa9b7e31f5d7753 and 438268b75fed4f27988dc02f8a1d756d (CC BY 4.0); Roberts, M. J. et al. (2020). J. Climate 33, 2557–2583.',
      copy: ['../data/projections/regional/tcs_highresmip'],
    },
    ar6_sl: {
      dataset: 'IPCC AR6 sea-level projections (total, medium confidence): ar6-regional-confidence (with vertical land motion) and ar6-regional_novlm-confidence (without)',
      provider: 'IPCC AR6 WGI / NASA Sea Level Change Team (Garner et al., 2021)',
      version: 'Zenodo record 6382554, version 20210809', url: 'https://doi.org/10.5281/zenodo.6382554',
      citation: 'Garner, G.G., et al. (2021). IPCC AR6 Sea Level Projections. Zenodo. doi:10.5281/zenodo.6382554; Fox-Kemper, B., et al. (2021). Ocean, Cryosphere and Sea Level Change. In: Climate Change 2021: The Physical Science Basis (IPCC AR6 WGI), Ch. 9.',
      copy: ['../data/projections/regional/sl_ar6_vlm_medium_locations.nc', '../data/projections/regional/sl_ar6_novlm_medium_pacific.nc', '../data/projections/regional/sl_ar6_novlm_medium_global_median.nc'],
    },
    warming_levels: {
      dataset: 'Global warming-level crossing years (IPCC AR6 SYR Figure SPM.4 multi-model mean)', provider: 'IPCC AR6 Synthesis Report',
      version: 'SPM.4 panel (a) data', url: 'https://www.ipcc.ch/report/ar6/syr/',
      citation: 'IPCC (2023). Climate Change 2023: Synthesis Report, Figure SPM.4.',
      copy: ['../data/projections/warming_levels_ipcc_ar6.pkl'],
    },
  },

  indicators: {},
  issues: {},
};

(() => {
  const R = window.CINDRA_RECORDS;

  // Shared pieces ------------------------------------------------------------------------------------------
  const station = 'GHCN-Daily station {station} ({site}); single-station point product, no spatial interpolation.';
  const ghcnQC = 'GHCN-Daily quality flags as distributed by NCEI; months and years with less than 75 % of daily '
    + 'observations removed by filter_by_time_completeness() in notebooks/historical/National/00_site_setup.ipynb '
    + '(the filtered series is the cached pickle read by the indicator notebook).';
  const trend = 'Linear trends are ordinary least-squares fits against year; a solid line marks p < 0.05, a dashed line p ≥ 0.05.';
  const stationLimits = [
    'Single station: values describe the station location and may not represent the whole country or EEZ.',
    'GHCN-Daily is quality-controlled but not homogenised: station relocations, instrument or observing-practice changes can introduce artificial jumps or trends.',
    'Missing data reduce comparability between years; the most recent year may be incomplete.',
    'Trend p-values assume independent annual values (no correction for autocorrelation); trends are descriptive.',
  ];
  const ghcnParams = { 'Reference period': '1961–1990 (WMO)', 'Completeness threshold': '75 % of days per month / year', 'Significance level': 'p < 0.05' };

  // ── Greenhouse gases ──
  R.indicators['N0.1'] = {
    methodId: 'CIndRA-M-GHG-01',
    methods: 'Monthly mean atmospheric CO₂ mole fraction measured at NOAA’s Mauna Loa Observatory (Hawaiʻi, 3400 m) since March 1958 is plotted '
      + 'as published by NOAA GML, together with NOAA’s seasonally-corrected series (the average seasonal cycle removed). Annual growth rates '
      + 'are NOAA’s published values (increase in concentration over each year) and are summarised as decadal means. The NOAA values are '
      + 'not recalculated: functions/co2.py downloads the three GML text files, parses them and the notebook produces the figures and tables.',
    limitations: [
      'Mauna Loa is a single background station: it represents the well-mixed global atmosphere, not local Pacific Island concentrations.',
      'The most recent months are preliminary and may be revised by NOAA.',
      'Gaps and the December 2022 – July 2023 measurements at Maunakea (after the Mauna Loa eruption) are handled by NOAA, not by CIndRA; early monthly means (to 1975) carry no daily-count information in the source file.',
    ],
    sources: ['co2_mlo'],
    parameters: { 'Series': 'monthly mean and deseasonalised (NOAA)', 'Growth rate': 'NOAA annual growth rate, decadal means' },
    units: 'ppm', products: { 'Annual growth rate': { units: 'ppm/year' } },
    spatial: 'Global background: Mauna Loa Observatory, Hawaiʻi (19.5° N, 155.6° W).',
    qc: 'NOAA GML quality control and data selection (only background air); values used as published.',
  };
  R.indicators['R0.1'] = R.indicators['N0.1'];

  // ── Air temperature ──
  R.indicators['N1.1'] = {
    methodId: 'CIndRA-M-AT-01',
    methods: 'Daily mean temperature is computed as TMEAN = (TMAX + TMIN) / 2 from GHCN-Daily, averaged to annual means and expressed as anomalies '
      + 'relative to the 1961–1990 mean. The 10 warmest years of the record are highlighted, with absolute values on the right axis. Years are '
      + 'classified as El Niño, La Niña or Neutral with the Oceanic Niño Index for the ENSO composites. ' + trend,
    limitations: stationLimits,
    sources: ['ghcn_temp', 'oni'],
    parameters: ghcnParams,
    units: '°C (anomaly relative to 1961–1990)',
    spatial: station, qc: ghcnQC,
  };
  R.indicators['N1.2'] = {
    methodId: 'CIndRA-M-AT-02',
    methods: 'Annual means of daily minimum (TMIN) and maximum (TMAX) temperature from GHCN-Daily, and of the diurnal temperature range '
      + '(TMAX − TMIN), with linear trends over the record. ' + trend,
    limitations: stationLimits,
    sources: ['ghcn_temp'],
    parameters: ghcnParams,
    units: '°C',
    spatial: station, qc: ghcnQC,
  };
  R.indicators['N1.3'] = {
    methodId: 'CIndRA-M-AT-03',
    methods: 'ETCCDI percentile-based indices: hot days (TX90p, TMAX above the 90th percentile), cold nights (TN10p, TMIN below the 10th '
      + 'percentile), warm nights (TN90p, TMIN above the 90th percentile) and cold days (TX10p, TMAX below the 10th percentile). Percentiles '
      + 'are computed for each calendar day from the 1961–1990 base period with a centred 5-day window (functions/temp_func.py). The annual '
      + 'percentage of days exceeding the threshold is expressed as an anomaly from its base-period mean and converted to days per year '
      + '(× 3.6525). A fixed-percentile variant uses a single station-wide 90th / 10th percentile of the base period. ' + trend,
    limitations: [
      ...stationLimits,
      'Base-period exceedance rates are computed in-sample, without the bootstrap of Zhang et al. (2005); this can create a small artificial discontinuity at 1990/1991.',
      'Annual rates of incomplete years are computed from the available days only.',
    ],
    sources: ['ghcn_temp'],
    parameters: { ...ghcnParams, 'Percentile window': 'centred 5-day window', 'Thresholds': 'calendar-day 90th / 10th percentiles of TMAX and TMIN' },
    units: 'days/year (anomaly relative to the 1961–1990 mean)',
    spatial: station, qc: ghcnQC,
  };

  // ── Rainfall ──
  const rainLimits = [
    ...stationLimits,
    'Rainfall varies strongly over short distances; a single gauge is a weak proxy for national rainfall.',
  ];
  R.indicators['N2.1'] = {
    methodId: 'CIndRA-M-RF-01',
    methods: 'Annual rainfall from GHCN-Daily PRCP, computed as the mean daily precipitation × 365.25 so that years with missing days are '
      + 'normalised to a full year, expressed as anomalies relative to the 1961–1990 mean; the 10 wettest years are highlighted. Dry-season '
      + '(November–April) and wet-season (May–October) totals are computed in the same way. ENSO composites use the Oceanic Niño Index. ' + trend,
    limitations: [...rainLimits, 'Normalising to 365.25 days assumes missing days are representative of the rest of the year.'],
    sources: ['ghcn_prcp', 'oni'],
    parameters: { ...ghcnParams, 'Seasons': 'dry Nov–Apr, wet May–Oct' },
    units: 'mm/year (anomaly relative to 1961–1990)',
    spatial: station, qc: ghcnQC,
  };
  R.indicators['N2.2'] = {
    methodId: 'CIndRA-M-RF-02',
    methods: 'Each day is classified as dry when PRCP < 1 mm (WMO / ETCCDI convention). Products: annual number of dry days, longest run of '
      + 'consecutive dry days within each calendar year and mean length of dry spells. ' + trend,
    limitations: [...rainLimits, 'Dry spells that cross the year boundary are split between the two years.'],
    sources: ['ghcn_prcp'],
    parameters: { ...ghcnParams, 'Dry-day threshold': 'PRCP < 1 mm' },
    units: 'days/year', products: { 'Max consecutive dry days': { units: 'days' }, 'Mean consecutive dry days': { units: 'days' } },
    spatial: station, qc: ghcnQC,
  };
  R.indicators['N2.3'] = {
    methodId: 'CIndRA-M-RF-03',
    methods: 'Wet days are days with PRCP > 1 mm. Heavy-rainfall days are days with PRCP above the 95th percentile of all daily values of the '
      + 'station record (threshold rounded to 0.01 mm). Products are annual counts with linear trends. ' + trend,
    limitations: [
      ...rainLimits,
      'The heavy-rainfall threshold is the 95th percentile of all days of the full record, not of wet days in the 1961–1990 base period as in ETCCDI R95p; values are not directly comparable with ETCCDI R95p.',
    ],
    sources: ['ghcn_prcp'],
    parameters: { ...ghcnParams, 'Wet-day threshold': 'PRCP > 1 mm', 'Heavy-rainfall threshold': '95th percentile of all daily PRCP (full record)' },
    units: 'days/year',
    spatial: station, qc: ghcnQC,
  };

  // ── Tropical cyclones ──
  const tcLimits = [
    'Best-track intensities differ between agencies; the WMO-agency wind is used, so categories may differ from JTWC-based climatologies.',
    'Counts before routine satellite monitoring (≈ 1970s) are likely incomplete, which can bias long-term trends.',
    'The 5° search radius is a convention: storms passing just outside it are not counted, and a storm passing at 5° may have had little local impact.',
    'Annual counts are small numbers; year-to-year variability (largely ENSO-driven) dominates and trends are uncertain.',
  ];
  const tcMethods = 'Tropical cyclone tracks from IBTrACS v04r01 (Western Pacific basin, storms from 1950 onwards) are selected when they pass '
    + 'within 5° of the site. Each storm is assigned a Saffir–Simpson category from the IBTrACS WMO wind (ibtracs_category, indicators_setup). '
    + 'Products show the selected tracks coloured by category and the annual number of storms by category, with a linear trend; ENSO composites '
    + 'group storms by the Oceanic Niño Index phase.';
  R.indicators['N3.1'] = {
    methodId: 'CIndRA-M-TC-01',
    methods: tcMethods + ' All storms are included; storms without wind information are shown in grey.',
    limitations: tcLimits,
    sources: ['ibtracs', 'oni_tc'],
    parameters: { 'Basin': 'WP', 'Search radius': '5° around the site', 'First year': '1950', 'Wind': 'IBTrACS WMO wind (wmo_wind)' },
    units: 'storms/year', products: { 'Historical TC tracks': { units: 'track maps (category)' } },
    spatial: 'Circle of 5° radius around {site}.',
    qc: 'IBTrACS best-track QC by the reporting agencies; no additional filtering besides basin, period and search radius.',
  };
  R.indicators['N3.1'].projections = {
    methodId: 'CIndRA-M-TC-P01',
    methods: 'Illustrative exposure change: every historical IBTrACS track since 1950 is shifted poleward by 1.13° of latitude (northward in the '
      + 'northern hemisphere, southward in the southern) and the storms passing within 5° of the site are compared before and after the shift. '
      + 'The 1.13° is the projected change in western North Pacific TC genesis latitude in the June–October peak season between 1980–2010 and '
      + '2020–2050 under SSP5-8.5, multi-model mean of four CMIP6-HighResMIP atmosphere-only models with the TRACK tracker (Li & Zhou, 2024).',
    limitations: [
      'The shift of the latitude of lifetime maximum intensity is smaller and less significant than the genesis shift; moving whole tracks by the genesis value is an upper-end simplification.',
      'The value is for the western North Pacific, SSP5-8.5 and 2020–2050; applying it in the South Pacific assumes a similar response.',
      'Shifted tracks keep their historical frequency, intensity and shape; projected changes in those are not represented.',
    ],
    sources: ['ibtracs', 'li2024_tc'],
    parameters: { 'Poleward shift': '1.13° latitude', 'Search radius': '5° around the site', 'First year': '1950' },
    units: 'storms (counts by category)', spatial: 'Circle of 5° radius around {site}.',
    qc: 'Published literature value used as reported; IBTrACS best-track QC by the reporting agencies.',
  };
  const tcPrjRegMethods = 'Tropical-cyclone tracks of the CMIP6-HighResMIP atmosphere-only runs (four high-resolution models, all members, TRACK and '
    + 'TempestExtremes trackers), 1980–2010 (highresSST-present) vs 2020–2050 (highresSST-future, SSP5-8.5), as in Li & Zhou (2024). Genesis is the '
    + 'first track point with a 10-m wind ≥ 34 kt; storms forming over land or poleward of a monthly latitude limit (20–35°, Li & Zhou, 2024; '
    + 'southern hemisphere: same limits six months later) are removed. Each TC is assigned to the Pacific subregion where it forms (boxes of the '
    + 'historical regional analysis); counts are per member and year, averaged over members and then models. IBTrACS 1980–2010 with the same '
    + 'definition gives the observed reference.';
  const tcPrjRegLimits = [
    'Small ensemble (four models, three with TempestExtremes); results depend on the tracker.',
    'Only SSP5-8.5 and 2020–2050 are available in the HighResMIP atmosphere-only runs.',
    'Models over- or under-count TCs in some subregions (compare with IBTrACS); relative changes are more robust than absolute numbers.',
    'The 25–75 km models underestimate the strongest winds, so TC categories are not analysed.',
    'Archive QC: duplicated storms are counted once and members covering < 80 % of the period are excluded (EC-Earth3P-HR TempestExtremes future r2i1p1f1).',
  ];
  (R.indicators['R3.1'] = R.indicators['R3.1'] || {}).projections = {
    methodId: 'CIndRA-M-TC-PR01', methods: tcPrjRegMethods + ' The poleward shift is the change in mean absolute latitude of genesis, of lifetime maximum intensity and of all track points '
      + '(≥ 34 kt); the track-density change is the multi-model mean of TC days per year per 2.5° cell.',
    limitations: tcPrjRegLimits, sources: ['highresmip_tc', 'ibtracs', 'li2024_tc'],
    parameters: { 'Periods': '1980–2010, 2020–2050 (SSP5-8.5)', 'Genesis': 'first point ≥ 34 kt', 'Peak season': 'Jun–Oct (north), Dec–Apr (south)' },
    units: '° latitude', spatial: 'Four Pacific TC subregions (genesis box).', qc: 'See the member QC table.',
  };
  (R.indicators['R3.2'] = R.indicators['R3.2'] || {}).projections = {
    methodId: 'CIndRA-M-TC-PR02', methods: tcPrjRegMethods,
    limitations: tcPrjRegLimits, sources: ['highresmip_tc', 'ibtracs', 'li2024_tc'],
    parameters: { 'Periods': '1980–2010, 2020–2050 (SSP5-8.5)', 'Genesis': 'first point ≥ 34 kt', 'Models': 'CMCC-CM2-VHR4, CNRM-CM6-1-HR, EC-Earth3P-HR, HadGEM3-GC31-HM' },
    units: 'TCs/year, %', spatial: 'Four Pacific TC subregions (genesis box).', qc: 'See the member QC table.',
  };
  R.indicators['N3.2'] = {
    ...R.indicators['N3.1'],
    methodId: 'CIndRA-M-TC-02',
    methods: tcMethods + ' Severe tropical cyclones are those reaching category 3 or higher.',
    parameters: { ...R.indicators['N3.1'].parameters, 'Severe': 'category ≥ 3' },
    products: { 'Severe TC tracks': { units: 'track maps (category)' } },
    projections: undefined,  // the TC projection record belongs to N3.1 only
  };

  // ── Sea level ──
  const slLimits = [
    'UHSLC Fast Delivery data have level-1 QC only; Research Quality data can differ slightly.',
    'Tide gauges measure relative sea level, including vertical land motion; altimetry measures absolute sea level on a ~12–25 km grid.',
    'Trend p-values ignore autocorrelation and the strong ENSO variability of the western Pacific; trends over ~30 years are descriptive.',
    'Storm years (May–April) or months with less than 75 % coverage are left missing, never counted as zero.',
  ];
  const slSpatial = 'UHSLC tide gauge {sealevel} and the CMEMS altimetry grid over the {site} EEZ.';
  const slQC = 'UHSLC level-1 QC; months need ≥ 75 % of days and storm years ≥ 75 % of hours (functions/sea_level.py).';
  R.indicators['N4.1'] = {
    methodId: 'CIndRA-M-SL-01',
    methods: 'Daily tide-gauge sea level (UHSLC Fast Delivery) and daily CMEMS altimetry at the nearest ocean cell are referenced to their 1993–2012 '
      + 'mean and fitted with ordinary least-squares trends over 1993–2024; the change is the fitted difference between the first and last day. '
      + 'Monthly altimetry gives per-cell trends and an EEZ-masked, cos(latitude)-weighted mean. The ENSO sensitivity regresses the detrended, '
      + 'de-seasoned gauge record on daily-interpolated ONI. ' + trend,
    limitations: slLimits, sources: ['uhslc', 'cmems_sl', 'oni'],
    parameters: { 'Period': '1993–2024', 'Reference': '1993–2012 mean', 'Significance level': 'p < 0.05' },
    units: 'mm/yr (rate), cm (change)', spatial: slSpatial, qc: slQC,
  };
  R.indicators['N4.2'] = {
    methodId: 'CIndRA-M-SL-02',
    methods: 'The gauge record is detrended over 1993–2024 and the mean seasonal cycle removed; storm-year (May–April) mean, minimum and maximum '
      + 'of daily anomalies and monthly anomalies are shown with ONI-based El Niño / La Niña periods (±0.5 °C for ≥ 5 months). Altimetry is '
      + 'detrended per cell and averaged over groups of storm years.',
    limitations: slLimits, sources: ['uhslc', 'cmems_sl', 'oni'],
    parameters: { 'Period': '1993–2024', 'Storm year': 'May–April, labelled by starting year' },
    units: 'cm (anomaly)', spatial: slSpatial, qc: slQC,
  };
  R.indicators['N4.3'] = {
    methodId: 'CIndRA-M-SL-03',
    methods: 'Hourly gauge sea level is referenced to the UHSLC MHHW datum of the station tidal epoch. A minor-flood day has at least one hour '
      + 'more than 30 cm above MHHW; flood hours count hourly exceedances. Counts are per storm year from the year before the tidal epoch to the '
      + 'last complete storm year, coloured by the dominant ENSO phase. ' + trend,
    limitations: [...slLimits, 'The 30 cm threshold is a regional proxy; local impact thresholds, waves and drainage are not considered.'],
    sources: ['uhslc', 'oni'],
    parameters: { 'Threshold': '30 cm above MHHW', 'Datum': 'UHSLC MHHW (station tidal epoch)', 'Storm year': 'May–April' },
    units: 'days/year, hours/year', spatial: slSpatial, qc: slQC,
  };
  R.indicators['N4.4'] = {
    methodId: 'CIndRA-M-SL-04',
    methods: 'The ten highest and ten lowest hourly sea levels of the full gauge record, relative to MHHW and separated by more than three days, '
      + 'are ranked and labelled with the ONI phase of the event month.',
    limitations: slLimits, sources: ['uhslc', 'oni'],
    parameters: { 'Separation': '> 3 days', 'Datum': 'MHHW' },
    units: 'm above MHHW', spatial: slSpatial, qc: slQC,
  };
  const slRegSpatial = 'Pacific window 125° E–115° W, 35° S–35° N; tide gauges within 0.5° of a Pacific EEZ (all gauges in the window for the change map; fixed list of 24 long-record gauges for the flood matrix).';
  R.indicators['R4.1'] = {
    methodId: 'CIndRA-M-SL-R01',
    methods: 'Monthly CMEMS altimetry (block-averaged to 0.25°) is fitted per cell with OLS trends over 1993–2025 and averaged with cos(latitude) '
      + 'weights. Tide-gauge monthly means (≥ 75 % of days) give relative trends for gauges with ≥ 70 % valid months; altimetry at the nearest '
      + 'ocean cell is sampled on the same months. The change map multiplies trends by the epoch length.',
    limitations: slLimits, sources: ['cmems_sl', 'uhslc'],
    parameters: { 'Period': '1993–2025', 'Grid': '0.25°', 'Valid months per station': '≥ 70 %' },
    units: 'mm/yr (trend), cm (change)', spatial: slRegSpatial, qc: slQC,
  };
  R.indicators['R4.2'] = {
    methodId: 'CIndRA-M-SL-R03',
    methods: R.indicators['N4.3'].methods + ' The regional total sums the stations with data in each storm year.',
    limitations: [...R.indicators['N4.3'].limitations, 'Regional totals are lowered in years when a station is missing.'],
    sources: ['uhslc'], parameters: { ...R.indicators['N4.3'].parameters, 'Matrix period': '1983–2025' },
    units: 'days/year', spatial: slRegSpatial, qc: slQC,
  };

  // ── Sea-level projections (IPCC AR6) ──
  const slPrjLimits = [
    'Medium-confidence projections exclude low-likelihood, high-impact ice-sheet processes; the upper tail could be substantially higher, especially after 2100.',
    'Vertical land motion is extrapolated linearly from observed rates; it is uncertain where motion is episodic (e.g. post-seismic subsidence).',
    'AR6 values are decadal; annual values are interpolated between decades and anchored at 0 cm in 2005 (centre of 1995–2014).',
  ];
  const slMatch = 'Each UHSLC gauge is matched to the nearest AR6 (PSMSL) tide-gauge location within 30 km, otherwise to the nearest ocean grid cell (flagged).';
  const gwlText = 'Values are read in the year each SSP first reaches +1.5, +2.0, +2.5 and +3.0 °C (IPCC AR6 multi-model mean global surface temperature), as in the other projection notebooks.';
  R.indicators['N4.1'].projections = {
    methodId: 'CIndRA-M-SL-P01',
    methods: 'IPCC AR6 relative sea-level projections with vertical land motion (ar6-regional-confidence, total, medium confidence) at the national '
      + 'tide gauge, for SSP1-2.6, SSP2-4.5, SSP3-7.0 and SSP5-8.5, relative to 1995–2014. ' + slMatch + ' ' + gwlText
      + ' The observed annual mean (≥ 75 % of days) is referenced to its own 1995–2014 mean. The VLM contribution is the difference with the '
      + 'no-VLM product at the same AR6 location.',
    limitations: slPrjLimits, sources: ['ar6_sl', 'uhslc', 'warming_levels'],
    parameters: { 'Product': 'AR6 total, medium confidence, with VLM', 'Reference': '1995–2014', 'Quantiles': '17th, 50th, 83rd (likely range)', 'Match radius': '30 km' },
    units: 'cm', spatial: 'UHSLC tide gauge {sealevel} (nearest AR6 tide-gauge location).', qc: 'Source quantiles used as published; matching distance reported in the notebook.',
  };
  R.indicators['N4.3'].projections = {
    methodId: 'CIndRA-M-SL-P03',
    methods: 'Hourly gauge sea level above the UHSLC MHHW datum of the last 19 complete storm years (one nodal cycle) is detrended to the 2005 '
      + 'mean sea level; for each sea-level offset the days with an hourly value more than 30 cm above MHHW are counted in every base year, '
      + 'giving a response curve. Projected flood days apply the AR6 relative sea-level projection (with VLM) at the gauge to that curve. '
      + gwlText + ' Simplification of Thompson et al. (2021), the method of the NASA Pacific Flooding Analysis Tool.',
    limitations: [...slPrjLimits,
      'Tidal nodal modulation and monthly sea-level variability are replayed from observed years rather than projected statistically.',
      'Curve ranges reflect the likely range of sea-level rise; warming-level boxes reflect interannual variability at the median rise.',
      'The 30 cm threshold is a regional proxy; local impact thresholds, waves and drainage are not considered.'],
    sources: ['ar6_sl', 'uhslc', 'warming_levels'],
    parameters: { 'Threshold': '30 cm above MHHW', 'Base years': 'last 19 complete storm years', 'Reference sea level': '2005 (centre of 1995–2014)' },
    units: 'days/year', spatial: 'UHSLC tide gauge {sealevel}.', qc: slQC,
  };
  const slPrjRegSpatial = 'Pacific window 125° E–115° W, 35° S–35° N (1° grid, land masked with Natural Earth); UHSLC gauges within 0.5° of a Pacific EEZ.';
  R.indicators['R4.1'].projections = {
    methodId: 'CIndRA-M-SL-PR05',
    methods: 'The gridded AR6 projections without vertical land motion and the tide-gauge projections with vertical land motion (UHSLC gauges within 0.5° of a Pacific EEZ, matched to the nearest AR6 location within 30 km) drawn '
      + 'on the same colour scale for 2050, 2100 and the 2020–2100 trend; the table gives, per station and scenario, the relative minus the '
      + 'absolute change at the same AR6 location (the vertical land motion contribution).',
    limitations: [...slPrjLimits, 'Grid and circles are different quantities (absolute vs relative sea level).'],
    sources: ['ar6_sl', 'uhslc'],
    parameters: { 'Products': 'AR6 total, medium confidence, with and without VLM', 'Reference': '1995–2014' },
    units: 'cm (change), mm/yr (trend)', spatial: slPrjRegSpatial, qc: 'Source quantiles used as published.',
  };

  // Issue log --------------------------------------------------------------------------------------------
  // Regional historical aragonite and salinity (notebooks/historical/Regional/biochemistry/e_aragonite, f_salinity).
  const bioRegionalMethods = 'Monthly surface fields over the Pacific window (125°E–115°W, 35°S–35°N): long-term mean, per-cell OLS trend of '
    + 'annual means (per decade), seasonal climatology and anomalies, ENSO-phase composites (ONI ±0.5 °C for ≥ 5 consecutive months) relative to '
    + 'the full-period mean, and cos(latitude)-weighted annual series over the whole window, the four ocean regions of the regional projections '
    + '(North Pacific Subtropical Gyre, Equatorial Upwelling, Western Equatorial Pacific, South Pacific Subtropical Gyre; complete years only) '
    + 'and each EEZ (grid-cell centres inside the polygon).';
  R.indicators['R6.6'] = {
    methodId: 'CIndRA-M-BGC-ARAG-R',
    methods: bioRegionalMethods + ' The mean of the per-value reconstruction uncertainty (1σ) is mapped and compared with the trend in each ocean region.',
    limitations: [
      'Ωar is not measured: it is calculated from carbonate-system variables reconstructed by neural networks trained on SOCAT surface CO₂ and GLODAP data.',
      'Ship-based CO₂ observations are sparse in the Western Equatorial Pacific, Melanesia and the South Pacific Subtropical Gyre; values there are mostly inferred (see the uncertainty map).',
      'Fewer observations before the 2000s: the start of the 1985–2024 series, and therefore the trends, are less constrained than recent years.',
      'Statistical reconstructions smooth interannual and ENSO variability; the long-term decline is the most robust signal.',
      'Open ocean at 0.25°: reefs, lagoons and coastal waters, where Ωar can differ strongly, are not resolved; reef thresholds (Ωar ≈ 3–3.5) are only indicative.',
      'Not directly comparable with the Earth-system-model projections (Jiang et al., 2023): compare rates of change, not absolute values.',
      'OLS trends ignore autocorrelation and are descriptive.',
    ],
    sources: ['cmems_carbon', 'oni'],
    parameters: { 'Period': '1985–2024', 'Reference (mean)': '1991–2020', 'Significance level': 'p < 0.05' },
    units: 'Ωar (dimensionless)', spatial: 'Pacific window, four ocean regions and Pacific EEZs.',
    qc: 'Non-finite values masked; ocean-region series use complete years only.',
  };
  R.indicators['R6.7'] = {
    methodId: 'CIndRA-M-BGC-SSS-R',
    methods: bioRegionalMethods + ' GLORYS12V1 surface salinity (top level, 0.49 m) is averaged over 3 × 3 cells from 1/12° to 0.25°. '
      + 'Ocean-region trends are also given for 2005 onwards (Argo period).',
    limitations: [
      'Reanalysis, not observations: before Argo (about 2004–2005) salinity in the tropical Pacific is weakly constrained and depends mostly on the model and its rainfall forcing.',
      'The change in the observing system can create or hide trends: compare the full-period and 2005 onwards trends before interpreting a trend as a change.',
      'Salinity follows rainfall, which varies with ENSO and the Interdecadal Pacific Oscillation; ~30-year trends can largely reflect these cycles.',
      'Surface level only; regridded to 0.25°, so coastal waters, lagoons and river plumes are not resolved (river runoff is climatological).',
      'Not directly comparable with the Earth-system-model projections (Jiang et al., 2023): compare rates of change, not absolute values.',
      'OLS trends ignore autocorrelation and are descriptive.',
    ],
    sources: ['glorys12', 'oni'],
    parameters: { 'Period': '1993–2025', 'Argo-period trends': '2005–2025', 'Reference (mean)': '1993–2020', 'Significance level': 'p < 0.05' },
    units: 'PSU', spatial: 'Pacific window, four ocean regions and Pacific EEZs.',
    qc: 'Non-finite values masked; ocean-region series use complete years only.',
  };

  // National historical aragonite and salinity (notebooks/historical/National/biochemistry/e_aragonite, f_salinity).
  const bioNationalMethods = 'Monthly surface fields from the Pacific files of the regional notebooks, cut to the EEZ of the site (grid-cell centres '
    + 'inside the polygon): long-term mean, per-cell OLS trend of annual means (per decade, non-significant cells dotted), cos(latitude)-weighted '
    + 'EEZ annual series and trend (complete years only), monthly seasonal cycle, and ENSO-phase composites (monthly ONI ±0.5 °C) relative to the '
    + 'full-period mean.';
  R.indicators['N6.5'] = {
    methodId: 'CIndRA-M-BGC-ARAG-N',
    methods: bioNationalMethods + ' The EEZ mean of the reconstruction uncertainty (1σ) is compared with the total change.',
    limitations: [
      'Ωar is not measured: it is calculated from carbonate-system variables reconstructed by neural networks trained on SOCAT surface CO₂ and GLODAP data.',
      'Few or no CO₂ observations exist in most national EEZs; values are mostly inferred from temperature, salinity, chlorophyll and atmospheric CO₂ (see the uncertainty map).',
      'Fewer observations before the 2000s: the start of the 1985–2024 series, and therefore the trend, is less constrained.',
      'Statistical reconstructions smooth interannual and ENSO variability; the long-term decline is the most robust signal.',
      'Open ocean at 0.25° (about 28 km): reefs, lagoons and coastal waters, where Ωar can differ strongly, are not resolved; reef thresholds (Ωar ≈ 3–3.5) are only indicative.',
      'Not directly comparable with the Earth-system-model projections (Jiang et al., 2023): compare rates of change, not absolute values.',
      'OLS trends ignore autocorrelation and are descriptive.',
    ],
    sources: ['cmems_carbon', 'oni'],
    parameters: { 'Period': '1985–2024', 'Reference (mean)': '1991–2020', 'ENSO thresholds': 'ONI ±0.5 °C', 'Significance level': 'p < 0.05' },
    units: 'Ωar (dimensionless)', spatial: 'EEZ of the selected site (maps show the surrounding rectangle).',
    qc: 'Non-finite values masked; EEZ series use complete years only.',
  };
  R.indicators['N6.6'] = {
    methodId: 'CIndRA-M-BGC-SSS-N',
    methods: bioNationalMethods + ' GLORYS12V1 surface salinity (top level, 0.49 m) averaged over 3 × 3 cells from 1/12° to 0.25°. '
      + 'The EEZ trend is also given for 2005 onwards (Argo period).',
    limitations: [
      'Reanalysis, not observations: before Argo (about 2004–2005) salinity in the tropical Pacific is weakly constrained and depends mostly on the model and its rainfall forcing.',
      'The change in the observing system can create or hide trends: compare the full-period and 2005 onwards trends before interpreting a trend as a change.',
      'Salinity follows rainfall, which varies with ENSO and the Interdecadal Pacific Oscillation; ~30-year trends can largely reflect these cycles.',
      'Surface level only; regridded to 0.25°, so coastal waters, lagoons and river plumes are not resolved (river runoff is climatological).',
      'Not directly comparable with the Earth-system-model projections (Jiang et al., 2023): compare rates of change, not absolute values.',
      'OLS trends ignore autocorrelation and are descriptive.',
    ],
    sources: ['glorys12', 'oni'],
    parameters: { 'Period': '1993–2025', 'Argo-period trend': '2005–2025', 'Reference (mean)': '1993–2020', 'ENSO thresholds': 'ONI ±0.5 °C', 'Significance level': 'p < 0.05' },
    units: 'PSU', spatial: 'EEZ of the selected site (maps show the surrounding rectangle).',
    qc: 'Non-finite values masked; EEZ series use complete years only.',
  };

  R.issues['ISS-001'] = {
    title: 'Koror TMAX drop from 2020',
    status: 'open',
    sites: ['palau'], codes: ['N1.1', 'N1.2', 'N1.3'],
    text: 'Mean annual TMAX at Koror (GHCN PSW00040309) falls by about 2.5 °C between 2018 and 2021, with no hot days from 2021 and 240 cold '
      + 'days in 2021. Likely an instrument or observing-practice change; recent values and trends that include 2020 onwards should be checked '
      + 'before use. 2026 is a partial year (117 days).',
  };
})();

// Indicator summary (the "Indicator summary" table of the matrix): one entry per indicator code.
//   desc     one-sentence description of what the indicator measures
//   source   historical data source(s)
//   period   nominal historical period; the page replaces it with the years found in the indicator's tables for
//            the selected site when those tables carry a year column or a "YYYY–YYYY" range
//   prj        projection data source and scenarios  } shown only when the indicator
//   prjPeriod  projection period / horizon            } has projection products
(() => {
  const S = window.CINDRA_RECORDS.summaries = {};
  const csiro = { prj: 'CMIP6 multi-model ensemble (CSIRO, 1° grid), SSP1-2.6 to SSP5-8.5', prjPeriod: '2015–2100; global warming levels +1.5 to +3.0 °C' };
  const ghcnT = 'NOAA GHCN-Daily station (TMAX, TMIN)';
  const ghcnP = 'NOAA GHCN-Daily station (PRCP)';
  const stationPeriod = 'Station record (varies by site, from the 1950s)';
  const ibtracs = 'IBTrACS v04r01 best tracks (NOAA NCEI); ENSO phase from ONI';
  const bgc = 'Copernicus Marine global biogeochemical reanalysis (GLOBAL_MULTIYEAR_BGC_001_029, 0.25°)';
  const occi = 'ESA Ocean Colour CCI v6.0 monthly chlorophyll-a (satellite)';
  const jiangSrc = 'CMIP6 Earth system models, decadal carbonate-system projections of Jiang et al. (2023), SSP1-2.6 to SSP5-8.5';
  const jiang = { prj: jiangSrc, prjPeriod: '2020–2100 (decadal)' };
  const ar6Src = 'IPCC AR6 sea-level projections (Garner et al., 2021), SSP1-2.6 to SSP5-8.5';
  const ar6 = { prj: ar6Src, prjPeriod: '2020–2150, relative to 1995–2014; warming levels' };
  const mhwPrj = { prj: 'CMIP6 marine heatwave statistics (Holbrook et al.), SSP1-2.6 and SSP5-8.5', prjPeriod: 'To 2100; global warming levels' };
  const era5 = 'ERA5 reanalysis (ECMWF, monthly) and NOAA GHCN-Daily stations inside the Pacific EEZs';
  const ghcnReg = 'NOAA GHCN-Daily stations inside the Pacific EEZs';

  S['N0.1'] = S['R0.1'] = {
    desc: 'Monthly and annual atmospheric CO₂ concentration at Mauna Loa, with the seasonal cycle removed and annual growth rates by decade.',
    source: 'NOAA Global Monitoring Laboratory / Scripps, Mauna Loa Observatory', period: '1958–present (monthly)',
    prj: 'CMIP6 global-mean CO₂ concentrations for SSP1-1.9 to SSP5-8.5 (Meinshausen et al., 2020)', prjPeriod: '2015–2100',
  };

  // National ──────────────────────────────────────────────────────────────────────────────────────────────
  S['N1.1'] = { desc: 'Annual mean air temperature at the national station as anomalies from 1961–1990, the 10 warmest years and the linear trend.',
    source: ghcnT + '; ENSO phase from ONI', period: stationPeriod, ...csiro };
  S['N1.2'] = { desc: 'Annual mean daily minimum and maximum temperature and the diurnal temperature range, with trends.',
    source: ghcnT, period: stationPeriod, ...csiro };
  S['N1.3'] = { desc: 'ETCCDI percentile indices: hot days (TX90p), cold nights (TN10p), warm nights (TN90p) and cold days (TX10p) per year.',
    source: ghcnT, period: stationPeriod, ...csiro };
  S['N2.1'] = { desc: 'Annual, dry-season (Nov–Apr) and wet-season (May–Oct) rainfall as anomalies from 1961–1990, the 10 wettest years and trends.',
    source: ghcnP + '; ENSO phase from ONI', period: stationPeriod, ...csiro };
  S['N2.2'] = { desc: 'Dry days (< 1 mm) per year and the maximum and mean length of consecutive dry spells.',
    source: ghcnP, period: stationPeriod, ...csiro };
  S['N2.3'] = { desc: 'Wet days (> 1 mm) and heavy-rainfall days (above the 95th percentile) per year.',
    source: ghcnP, period: stationPeriod, ...csiro };
  S['N3.1'] = { desc: 'Tropical cyclones passing near the site: tracks, annual counts by category and ENSO composites.',
    source: ibtracs, period: '1950–present (also summarised from 1979)',
    prj: 'Historical tracks shifted 1.13° poleward (projected genesis-latitude migration, Li & Zhou, 2024)',
    prjPeriod: 'Future climate (single projected shift, no time series)' };
  S['N3.2'] = { desc: 'Severe tropical cyclones (Category 3+) near the site: tracks, counts through time and relation to ENSO.',
    source: ibtracs, period: '1950–present (also summarised from 1979)' };
  S['N4.1'] = { desc: 'Rate and total change of absolute (satellite altimetry) and relative (tide gauge) sea level, and its relation to ENSO.',
    source: 'UHSLC tide gauge (Fast Delivery) and Copernicus Marine L4 altimetry (DUACS); ONI', period: '1993–present (altimetry)', ...ar6 };
  S['N4.2'] = { desc: 'Detrended sea-level anomalies by storm year at the tide gauge and over the EEZ, with ENSO phases.',
    source: 'Copernicus Marine L4 altimetry (DUACS) and UHSLC tide gauge; ONI', period: '1993–present (altimetry)' };
  S['N4.3'] = { desc: 'Days per storm year with hourly sea level above the minor (high-tide) flooding threshold of 30 cm over MHHW.',
    source: 'UHSLC tide gauge, hourly (Fast Delivery)', period: 'Tide-gauge record (varies by site)', prj: ar6Src + '; observed hourly variability', prjPeriod: ar6.prjPeriod };
  S['N4.4'] = { desc: 'Ranking of the highest daily sea levels recorded at the tide gauge, with their dates and ENSO phase.',
    source: 'UHSLC tide gauge, daily (Fast Delivery); ONI', period: 'Tide-gauge record (varies by site)' };
  S['N5.1'] = { desc: 'Mean sea surface temperature and its trend over the EEZ and at the site, and SST by ENSO phase.',
    source: 'NOAA OISST v2.1 (0.25°, satellite + in situ)', period: '1981–present',
    prj: 'CMIP6 multi-model ensemble, SSP1-2.6 to SSP5-8.5', prjPeriod: 'To 2100; global warming levels' };
  S['N5.2'] = { desc: 'Degree Heating Weeks (accumulated heat stress) and days per year at each coral-bleaching alert level.',
    source: 'NOAA Coral Reef Watch daily 5 km virtual station', period: '1985–present' };
  S['N5.3'] = { desc: 'Marine heatwaves (Hobday et al., 2016) over the EEZ and at the site: events, frequency, duration, intensity and trends.',
    source: 'NOAA OISST v2.1 daily (0.25°); climatology 1983–2012', period: '1982–present', ...mhwPrj };
  S['N6.1'] = { desc: 'Surface ocean pH (acidification) near the site: mean, trend, time series and ENSO composites.',
    source: bgc, period: '1993–present',
    prj: 'CMIP6 surface pH from the IPCC AR6 Interactive Atlas and ' + jiangSrc,
    prjPeriod: 'Warming levels (Atlas); 2020–2100 decadal (Jiang et al.)' };
  S['N6.2'] = { desc: 'Surface chlorophyll-a concentration (phytoplankton biomass proxy) near the site: mean, trend and time series.',
    source: occi + ' (NOAA PIFSC OceanWatch)', period: '1998–present' };
  S['N6.3'] = { desc: 'Estimated phytoplankton size (equivalent spherical diameter) derived from satellite ocean colour near the site.',
    source: 'NOAA PIFSC OceanWatch experimental MD50 product (satellite ocean colour)', period: '1998–present' };
  S['N6.4'] = { desc: 'Dissolved oxygen concentration near the site: mean, trend and time series.',
    source: bgc, period: '1993–present' };
  S['N6.5'] = { desc: 'Aragonite saturation state (Ωar) of surface seawater over the EEZ (calcification conditions for corals): mean, trend, uncertainty, seasonal cycle and ENSO composites.',
    source: 'Copernicus Marine CMEMS-LSCE carbonate-system reconstruction (0.25°)', period: '1985–2024', ...jiang };
  S['N6.6'] = { desc: 'Sea surface salinity over the EEZ: mean, trend (full period and Argo period), seasonal cycle and ENSO composites.',
    source: 'Copernicus Marine GLORYS12V1 reanalysis (0.25°)', period: '1993–2025', ...jiang };

  // Regional ──────────────────────────────────────────────────────────────────────────────────────────────
  S['R1.1'] = { desc: 'Mean air temperature and its trend over the Pacific basin: station trends, ERA5 maps and the EEZ-mean anomaly series.',
    source: era5, period: '1951–present (stations and ERA5)', ...csiro };
  S['R1.2'] = { desc: 'Trends in annual minimum and maximum temperature and in the diurnal range at every Pacific station.',
    source: ghcnReg, period: '1951–present (stations)', ...csiro };
  S['R1.3'] = { desc: 'Trends in hot days, cold nights, warm nights and cold days at every Pacific station and their station average.',
    source: ghcnReg, period: '1951–present (stations)', ...csiro };
  S['R2.1'] = { desc: 'Annual total rainfall and its trend over the Pacific basin: station trends, ERA5 maps and the EEZ-mean series.',
    source: era5, period: '1980–present (stations and ERA5)', ...csiro };
  S['R2.2'] = { desc: 'Trends in dry days and in the maximum and mean length of dry spells at every Pacific station.',
    source: ghcnReg, period: '1980–present (stations)', ...csiro };
  S['R2.3'] = { desc: 'Trends in wet days and heavy-rainfall days at every Pacific station.',
    source: ghcnReg, period: '1980–present (stations)', ...csiro };
  S['R3.1'] = { desc: 'Tropical-cyclone tracks by genesis subregion, track density and its change between periods.',
    source: 'IBTrACS v04r01 best tracks (NOAA NCEI)', period: '1981–present',
    prj: 'CMIP6-HighResMIP storm tracks (4 models, TRACK and TempestExtremes), SSP5-8.5', prjPeriod: '2020–2050 vs 1980–2010' };
  S['R3.2'] = { desc: 'Annual number of tropical cyclones per subregion and their composition by intensity category.',
    source: 'IBTrACS v04r01 best tracks (NOAA NCEI)', period: '1981–present',
    prj: 'CMIP6-HighResMIP storm tracks (4 models, TRACK and TempestExtremes), SSP5-8.5', prjPeriod: '2020–2050 vs 1980–2010' };
  S['R4.1'] = { desc: 'Sea-level trends and total change over the Pacific from altimetry, with relative trends at every tide gauge.',
    source: 'Copernicus Marine L4 altimetry (DUACS, monthly) and UHSLC tide gauges', period: '1993–present', ...ar6 };
  S['R4.2'] = { desc: 'Minor (high-tide) flooding days per storm year at the long-record Pacific tide gauges.',
    source: 'UHSLC tide gauges, hourly (Fast Delivery)', period: '1983–present' };
  S['R5.1'] = { desc: 'Mean sea surface temperature, its trend and five-year winter (DJF) anomalies over the Pacific.',
    source: 'NOAA OISST v2.1 monthly (0.25°)', period: '1982–present', ...csiro };
  S['R5.2'] = { desc: 'Marine-heatwave days, frequency, duration and intensity over the Pacific, their trends and ENSO anomalies.',
    source: 'NOAA OISST v2.1 daily (2° subsample); climatology 1983–2012', period: '1982–present', ...mhwPrj };
  S['R6.1'] = { desc: 'Surface ocean pH over the Pacific: mean, trend, seasonal cycle and ENSO anomalies.',
    source: bgc, period: '1993–present', prj: 'CMIP6 surface pH from the IPCC AR6 Interactive Atlas and ' + jiangSrc,
    prjPeriod: 'Warming levels (Atlas); 2020–2100 decadal (Jiang et al.)' };
  S['R6.2'] = { desc: 'Surface chlorophyll-a over the Pacific: mean, trend, seasonal cycle and ENSO anomalies.', source: bgc, period: '1993–present' };
  S['R6.3'] = { desc: 'Median phytoplankton size (MD50) over the Pacific: mean, trend, seasonal cycle and ENSO anomalies.',
    source: 'NOAA PIFSC OceanWatch experimental MD50 product (satellite ocean colour)', period: '1998–present' };
  S['R6.4'] = { desc: 'Phytoplankton biomass (carbon) over the Pacific: mean, trend, seasonal cycle and ENSO anomalies.', source: bgc, period: '1993–present' };
  S['R6.5'] = { desc: 'Dissolved oxygen over the Pacific: mean, trend, seasonal cycle and ENSO anomalies.', source: bgc, period: '1993–present' };
  S['R6.6'] = { desc: 'Aragonite saturation state (Ωar) of surface seawater over the Pacific: mean, trend, uncertainty, seasonal cycle and ENSO anomalies.',
    source: 'Copernicus Marine observation-based surface carbonate reconstruction (CMEMS-LSCE, MULTIOBS_GLO_BGC_CARBON_SURFACE_MYNRT_015_008, 0.25°)', period: '1985–2024', ...jiang };
  S['R6.7'] = { desc: 'Sea surface salinity over the Pacific: mean, trend (full period and Argo period), seasonal cycle and ENSO anomalies.',
    source: 'Copernicus Marine GLORYS12V1 ocean reanalysis (GLOBAL_MULTIYEAR_PHY_001_030), regridded to 0.25°', period: '1993–present', ...jiang };

  // Implications (`impacts`): what changes in the indicator mean for people, ecosystems and economic sectors
  // (fisheries, tourism, health and livelihoods, shipping, infrastructure and damages). Shown under the description.
  const I = {
    co2: 'Main driver of warming, sea-level rise and ocean acidification; sets the pace of every other impact listed here and is the reference for mitigation targets.',
    tmean: 'Heat stress on people and outdoor workers, higher energy demand for cooling, lower crop and livestock productivity, more favourable conditions for disease vectors (dengue), and less comfortable conditions for tourism.',
    tminmax: 'Warmer nights reduce recovery from daytime heat (health risk for the elderly and children); higher maxima affect labour productivity, crops, water demand and electricity grids.',
    hotcold: 'More hot days and warm nights increase heat-related illness, cooling costs and water demand; fewer cold nights shift pest and disease seasons in agriculture.',
    rain: 'Controls freshwater supply (rain-fed tanks, reservoirs and groundwater lenses), agriculture and hydropower; wetter or drier years affect water security, food production and tourism capacity.',
    dry: 'Longer dry spells lead to water rationing, crop and livestock losses, wildfire risk on high islands, saltwater intrusion in atoll groundwater and higher reliance on imported water and food.',
    heavy: 'Flash floods, landslides, erosion and sediment runoff onto reefs; damage to roads, houses and crops, water contamination and outbreaks of water-borne disease.',
    tc: 'Destructive winds, storm surge and flooding: loss of life, damage to housing, power, ports and crops, disruption of shipping, flights and tourism, and long recovery costs (often a large share of GDP in small islands).',
    tcSevere: 'Category 3+ storms cause most of the damage and casualties; they set design standards for buildings and infrastructure, insurance and disaster-risk financing, and emergency planning.',
    tcRegional: 'Shifts in where cyclones form and travel move risk to new islands and shipping routes, with consequences for insurance, port operations, fisheries vessels and regional disaster response.',
    slr: 'Coastal erosion, flooding of low-lying land, saltwater intrusion into groundwater and taro pits, and threats to ports, airports, roads, housing and tourism beaches; may force relocation of communities.',
    slAnom: 'Periods of high sea level (often La Niña in the west Pacific) amplify king tides, erosion and flooding; low sea level (El Niño) exposes and kills shallow reef flats.',
    flood: 'Recurrent "sunny-day" flooding of roads, homes and coastal infrastructure, salinisation of soils and wells, disruption of daily life and transport; an early warning of permanent inundation.',
    extremeSl: 'The highest water levels define flooding risk for ports, seawalls, airports and coastal housing, and are the basis for engineering design levels and coastal planning.',
    sst: 'Warmer oceans move tuna stocks (key fishing licence revenue), increase coral bleaching risk, fuel stronger tropical cyclones and affect reef tourism and coastal food security.',
    dhw: 'Accumulated heat stress causes coral bleaching and mortality, reducing reef fisheries, coastal protection against waves and the dive and snorkel tourism the reefs support.',
    mhw: 'Marine heatwaves cause coral bleaching, fish die-offs and shifts of pelagic fish; they hit reef fisheries, aquaculture (pearls, seaweed) and marine tourism.',
    ph: 'Acidification weakens coral and shellfish skeletons, slowing reef growth and recovery; it threatens reef fisheries, pearl and shellfish aquaculture and the coastal protection reefs provide.',
    chl: 'Chlorophyll indicates the base of the marine food web; changes alter where and how much fish (including tuna) can be caught, and blooms can affect water quality.',
    phyto: 'A shift towards smaller phytoplankton means less energy reaching fish, reducing the productivity of fisheries.',
    o2: 'Lower oxygen compresses the habitat of tuna and other fish towards the surface, changing catchability and stock distribution, and stresses reef and coastal species.',
    arag: 'Low aragonite saturation makes it harder for corals, shellfish and plankton to build shells and skeletons, weakening reefs, fisheries and pearl aquaculture.',
    sal: 'Salinity changes reflect rainfall and ocean circulation shifts; they affect coastal ecosystems, larval fish and the distribution of tuna and other pelagic fish.',
  };
  const impacts = {
    '0.1': I.co2, '1.1': I.tmean, '1.2': I.tminmax, '1.3': I.hotcold, '2.1': I.rain, '2.2': I.dry, '2.3': I.heavy,
  };
  Object.entries(impacts).forEach(([k, v]) => ['N', 'R'].forEach(p => { if (S[p + k]) S[p + k].impacts = v; }));
  Object.assign(S['N3.1'], { impacts: I.tc });
  Object.assign(S['N3.2'], { impacts: I.tcSevere });
  Object.assign(S['R3.1'], { impacts: I.tcRegional });
  Object.assign(S['R3.2'], { impacts: I.tc });
  Object.assign(S['N4.1'], { impacts: I.slr });
  Object.assign(S['N4.2'], { impacts: I.slAnom });
  Object.assign(S['N4.3'], { impacts: I.flood });
  Object.assign(S['N4.4'], { impacts: I.extremeSl });
  Object.assign(S['R4.1'], { impacts: I.slr });
  Object.assign(S['R4.2'], { impacts: I.flood });
  Object.assign(S['N5.1'], { impacts: I.sst });
  Object.assign(S['N5.2'], { impacts: I.dhw });
  Object.assign(S['N5.3'], { impacts: I.mhw });
  Object.assign(S['R5.1'], { impacts: I.sst });
  Object.assign(S['R5.2'], { impacts: I.mhw });
  Object.assign(S['N6.1'], { impacts: I.ph });
  Object.assign(S['N6.2'], { impacts: I.chl });
  Object.assign(S['N6.3'], { impacts: I.phyto });
  Object.assign(S['N6.4'], { impacts: I.o2 });
  Object.assign(S['N6.5'], { impacts: I.arag });
  Object.assign(S['N6.6'], { impacts: I.sal });
  Object.assign(S['R6.1'], { impacts: I.ph });
  Object.assign(S['R6.2'], { impacts: I.chl });
  Object.assign(S['R6.3'], { impacts: I.phyto });
  Object.assign(S['R6.4'], { impacts: I.chl });
  Object.assign(S['R6.5'], { impacts: I.o2 });
  Object.assign(S['R6.6'], { impacts: I.arag });
  Object.assign(S['R6.7'], { impacts: I.sal });
})();

// Variable introductions for the "Indicator summary" table: one short paragraph per variable (the group header row),
// taken from the shared background text of the Jupyter Book (notebooks/_background/*.md). Keep the two in step.
window.CINDRA_RECORDS.variables = {
  'Greenhouse Gases': 'The concentration of carbon dioxide (CO₂) in the atmosphere is the benchmark indicator of human-driven climate change: rising greenhouse gases drive the changes in temperature, rainfall, sea level and ocean chemistry described by the other indicators.',
  'Air Temperature': 'Surface air temperature is a primary measure of climate change. It is influenced by solar radiation, greenhouse gases and land-use change, and it affects human health, agriculture and energy demand for cooling. Because of the moderating influence of the ocean, many Pacific Island sites have a small annual temperature range (about 1 °C), so even modest warming increases heat stress and cooling needs, especially when humidity is high.',
  'Rainfall': 'Rainfall availability and extremes influence water security, agriculture, ecosystems and flood risk across Pacific islands. Pacific rainfall varies strongly over space and time because of the Intertropical and South Pacific Convergence Zones, monsoons, tropical cyclones and ENSO.',
  'Tropical Cyclones': 'Tropical cyclones produce damaging winds, waves, storm surge and intense rainfall. Their impacts can extend far beyond the track centre, and their climatology differs substantially across the Pacific.',
  'Sea Level': 'Rising sea level increases coastal flooding when combined with tides and waves, drives shoreline erosion and causes saltwater intrusion into aquifers and agricultural land. Satellite altimeters measure absolute sea level and tide gauges measure sea level relative to the land; ENSO causes large fluctuations, with lower levels during El Niño and higher levels during La Niña in the western tropical Pacific.',
  'Sea Surface Temperature': 'Sea-surface temperature (SST) describes thermal conditions at the ocean surface and is an important indicator of climate change, ENSO variability and stress on marine ecosystems.',
  'Ocean Biogeochemistry': 'Ocean biochemistry connects physical climate variability with marine ecosystems. Ocean pH reflects acidification from the uptake of atmospheric CO₂; chlorophyll-a is a proxy for phytoplankton abundance and phytoplankton size describes food-web structure; subsurface oxygen indicates habitat quality and the risk of hypoxia. These variables also respond to ENSO-driven changes in circulation, mixing and upwelling.',
};
