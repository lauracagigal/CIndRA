"""The four Pacific ocean regions shared by the historical and projection ocean analyses.

The boxes are approximated from the phytoplankton-size reference figure. They are used by
``projections_regional.py`` (biochemical projections) and by the historical regional notebooks
(biochemistry and sea-surface temperature), so both periods are summarised over the same areas.

This module only depends on numpy, pandas, scipy, plotly and matplotlib/cartopy, so it can be
imported either as ``ocean_regions`` (``functions/`` on ``sys.path``) or as ``functions.ocean_regions``.
"""

import re

import numpy as np
import pandas as pd

# (lon_min, lon_max in 0–360 °E, lat_min, lat_max)
REGION_BOXES = {
    "North Pacific Subtropical Gyre": (125, 245, 10, 30),
    "Equatorial Upwelling": (165, 245, -5, 5),
    "Western Equatorial Pacific": (125, 165, -15, 5),
    "South Pacific Subtropical Gyre": (190, 245, -35, -15),
}
BOX_COLOR = "crimson"
# Ocean regions whose name goes at the right end of the box in the maps (avoids overlapping labels).
BOX_LABEL_RIGHT = ("Equatorial Upwelling",)


def region_slug(name):
    """File-name tag of a region: ``North Pacific Subtropical Gyre`` -> ``north_pacific_subtropical_gyre``."""
    return re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_")


def draw_region_boxes(ax, labels=True, label_size=9, zorder=6):
    """Dashed outline (and name) of the four ocean regions on a cartopy map."""
    import cartopy.crs as ccrs
    from matplotlib import patheffects
    from matplotlib.patches import Rectangle

    for name, (x0, x1, y0, y1) in REGION_BOXES.items():
        ax.add_patch(Rectangle((x0, y0), x1 - x0, y1 - y0, fill=False, edgecolor=BOX_COLOR, linewidth=1.3,
                               linestyle="--", transform=ccrs.PlateCarree(), zorder=zorder))
        if labels:  # region name just above the top edge of the box
            right = name in BOX_LABEL_RIGHT
            ax.text(x1 - 0.5 if right else x0 + 0.5, y1 + 0.4, name, transform=ccrs.PlateCarree(),
                    color=BOX_COLOR, fontsize=label_size, fontweight="bold",
                    ha="right" if right else "left", va="bottom", zorder=zorder + 1,
                    path_effects=[patheffects.withStroke(linewidth=2.5, foreground="white")])


def region_mean(da, box, lon="longitude", lat="latitude"):
    """Cosine-of-latitude weighted mean of ``da`` over the grid cells whose centres fall inside ``box``.

    Longitudes must be 0–360 °E; latitude may be in either order. Missing values (land) are ignored.
    """
    x0, x1, y0, y1 = box
    lon_in = ((da[lon] >= x0) & (da[lon] <= x1)).values
    lat_in = ((da[lat] >= y0) & (da[lat] <= y1)).values
    sub = da.isel({lon: lon_in, lat: lat_in})
    return sub.weighted(np.cos(np.deg2rad(sub[lat]))).mean((lat, lon))


def region_annual_series(da, lon="longitude", lat="latitude", complete_years=True):
    """Annual area-weighted means of a monthly field in each ocean region: {region: pandas Series indexed by year}."""
    years = pd.DatetimeIndex(da.time.values).year
    counts = pd.Series(years).value_counts()
    keep = counts[counts == 12].index if complete_years else counts.index
    out = {}
    for name, box in REGION_BOXES.items():
        monthly = region_mean(da, box, lon, lat).to_series()
        annual = monthly.groupby(pd.DatetimeIndex(monthly.index).year).mean()
        out[name] = annual.loc[annual.index.isin(keep)].sort_index()
    return out


def plot_annual_trend(series, label, units, title, line_color="#1f77b4"):
    """Plotly figure of an annual series with its OLS trend (solid if p < 0.05, dashed otherwise)."""
    import plotly.graph_objects as go
    from scipy import stats

    series = series.dropna()
    x = series.index.to_numpy()
    x_dates = pd.to_datetime([f"{year}-01-01" for year in x])
    y = series.to_numpy()
    fit = stats.linregress(x, y)
    significant = fit.pvalue < 0.05
    significance_text = "Significant (p < 0.05)" if significant else "Not significant (p ≥ 0.05)"

    fig = go.Figure()
    fig.add_trace(go.Scatter(
        x=x_dates, y=y, mode="lines+markers", name="Area-weighted annual mean",
        line=dict(color=line_color, width=2), marker=dict(size=7),
        hovertemplate="%{x|%Y}<br>%{y:.4g} " + units + "<extra></extra>",
    ))
    fig.add_trace(go.Scatter(
        x=x_dates, y=fit.intercept + fit.slope * x, mode="lines",
        line=dict(color="black", width=2.5, dash="solid" if significant else "dash"),
        name=f"Trend (rate = {fit.slope * 10:+.3g} {units}/decade) – {significance_text}",
        hovertemplate="Trend %{x|%Y}<br>%{y:.4g} " + units + "<extra></extra>",
    ))
    fig.update_layout(
        title=dict(text=title, x=0.5, xanchor="center"),
        xaxis=dict(title="Year", range=[x_dates.min(), x_dates.max()], showgrid=True),
        yaxis=dict(title=units, showgrid=True), template="plotly_white",
        width=1000, height=500, hovermode="x unified",
        legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="center", x=0.5, font=dict(size=13)),
        margin=dict(l=75, r=35, t=110, b=65),
    )
    return fig


def region_trend_table(series_by_region, units):
    """One row per region: period, mean, OLS rate per decade and p-value."""
    from scipy import stats

    rows = []
    for name, series in series_by_region.items():
        series = series.dropna()
        fit = stats.linregress(series.index.to_numpy(), series.to_numpy())
        rows.append({
            "Region": name,
            "Period": f"{series.index.min()}–{series.index.max()}",
            f"Mean ({units})": series.mean(),
            f"Trend ({units}/decade)": fit.slope * 10,
            "p-value": fit.pvalue,
            "Significant (p < 0.05)": "Yes" if fit.pvalue < 0.05 else "No",
        })
    return pd.DataFrame(rows)


# Colour of each ocean region in the comparison figure (Okabe–Ito, colour-blind safe).
REGION_COLORS = {
    "North Pacific Subtropical Gyre": "#0072B2",
    "Equatorial Upwelling": "#E69F00",
    "Western Equatorial Pacific": "#009E73",
    "South Pacific Subtropical Gyre": "#CC79A7",
}


def plot_region_comparison(series_by_region, label, units, title):
    """Plotly figure with the annual series and OLS trend of every ocean region on the same axes.

    Each region's series and trend share a legend entry group: clicking a region in the legend shows or
    hides both, double-clicking isolates it. Trends are solid if p < 0.05 and dashed otherwise.
    """
    import plotly.graph_objects as go
    from scipy import stats

    fig = go.Figure()
    for name, series in series_by_region.items():
        series = series.dropna()
        x = series.index.to_numpy()
        x_dates = pd.to_datetime([f"{year}-01-01" for year in x])
        fit = stats.linregress(x, series.to_numpy())
        significant = fit.pvalue < 0.05
        color = REGION_COLORS.get(name)
        rate = f"{fit.slope * 10:+.3g} {units}/decade{'' if significant else ', n.s.'}"
        fig.add_trace(go.Scatter(
            x=x_dates, y=series.to_numpy(), mode="lines+markers", name=f"{name} ({rate})",
            legendgroup=name, line=dict(color=color, width=2), marker=dict(size=6),
            hovertemplate=name + "<br>%{x|%Y}: %{y:.4g} " + units + "<extra></extra>",
        ))
        fig.add_trace(go.Scatter(
            x=x_dates, y=fit.intercept + fit.slope * x, mode="lines", name=f"{name} trend",
            legendgroup=name, showlegend=False,
            line=dict(color=color, width=2, dash="solid" if significant else "dash"),
            hovertemplate=name + " trend<br>%{x|%Y}: %{y:.4g} " + units + "<extra></extra>",
        ))
    fig.update_layout(
        title=dict(text=f"{title}<br><sup>Click a region in the legend to show / hide it; double-click to isolate it</sup>",
                   x=0.5, xanchor="center", y=0.97, yanchor="top"),
        xaxis=dict(title="Year", showgrid=True), yaxis=dict(title=units, showgrid=True),
        template="plotly_white", width=1000, height=580, hovermode="closest",
        legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="center", x=0.5, font=dict(size=12)),
        margin=dict(l=75, r=35, t=165, b=65),
    )
    return fig
