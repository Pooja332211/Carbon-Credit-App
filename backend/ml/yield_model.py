"""
ml/yield_model.py
──────────────────
Yield prediction using a calibrated factor model.
No additional .pkl file required — works purely from input features.

Uses agronomic relationships:
  • Soil factor  : SOC, pH optimality, nitrogen availability
  • Weather factor: temperature range suitability, rainfall adequacy
  • Fertilizer efficiency: efficiency of applied fertilizer
  • Base yield   : crop-specific potential under ideal conditions
"""
import math
from core.logger import get_logger

log = get_logger("ml.yield_model")

# Base potential yield (kg/ha) under ideal conditions per crop
BASE_YIELD_KG_HA = {
    "rice":      8000,
    "wheat":     6500,
    "maize":     10000,
    "cotton":    3500,
    "sugarcane": 70000,
    "default":   7000,
}

# Optimal temperature windows per crop (°C)
TEMP_OPTIMAL = {
    "rice":      (22, 32),
    "wheat":     (15, 25),
    "maize":     (20, 30),
    "cotton":    (25, 35),
    "sugarcane": (25, 35),
    "default":   (20, 30),
}

# Minimum rainfall for the crop season (mm)
RAIN_MIN = {
    "rice":      500,
    "wheat":     300,
    "maize":     400,
    "cotton":    450,
    "sugarcane": 1000,
    "default":   400,
}


def predict_yield(data: dict) -> float:
    """
    Predict adjusted yield (kg/ha) based on soil, weather, and fertilizer data.

    Parameters
    ----------
    data : dict  (lowercase keys, already normalised)

    Returns
    -------
    float : predicted yield in kg/ha
    """
    crop   = data.get("crop_type", "default").lower()
    n      = float(data.get("nitrogen",             100))
    soc    = float(data.get("soil_organic_carbon",  1.5))
    ph     = float(data.get("soil_ph",              6.5))
    rain   = float(data.get("rainfall",              50))
    temp   = float(data.get("temperature",           25))
    rate   = float(data.get("application_rate",     150))
    n_loss = float(data.get("_n_loss",                0))   # set by pipeline
    base   = float(data.get("yield_kg",               0))

    # ── Soil factor (0.3 → 1.2) ─────────────────────────────────────
    soc_score  = min(1.0, soc / 3.0)                        # 0–1 (3% = optimal)
    ph_score   = max(0.0, 1 - abs(ph - 6.5) / 3.0)          # 0–1 (6.5 optimal)
    n_score    = min(1.0, n / 300.0)                         # 0–1 (300 kg/ha = optimal)
    soil_factor = max(0.3, min(1.2, (soc_score + ph_score + n_score) / 3.0 * 1.2))

    # ── Weather factor (0.5 → 1.2) ──────────────────────────────────
    t_low, t_high = TEMP_OPTIMAL.get(crop, TEMP_OPTIMAL["default"])
    t_mid   = (t_low + t_high) / 2
    t_score = max(0.0, 1 - abs(temp - t_mid) / (t_mid - t_low + 1e-5) * 0.5)

    r_min   = RAIN_MIN.get(crop, RAIN_MIN["default"])
    r_score = min(1.0, rain / r_min)
    weather_factor = max(0.5, min(1.2, (t_score + r_score) / 2 * 1.2))

    # ── Fertilizer efficiency (0.4 → 1.0) ───────────────────────────
    eff = 1.0 - (n_loss / max(rate, 1))
    fert_factor = max(0.4, min(1.0, eff))

    # ── Base yield ───────────────────────────────────────────────────
    crop_base = BASE_YIELD_KG_HA.get(crop, BASE_YIELD_KG_HA["default"])
    # Blend user's stated yield with crop-potential (if user value supplied)
    if base > 0:
        base_yield = 0.6 * base + 0.4 * crop_base
    else:
        base_yield = float(crop_base)

    predicted = base_yield * soil_factor * weather_factor * fert_factor

    log.debug(
        "Yield | crop=%s base=%.0f soil=%.2f weather=%.2f fert=%.2f → %.0f kg/ha",
        crop, base_yield, soil_factor, weather_factor, fert_factor, predicted,
    )
    return round(predicted, 2)


def future_yield_trend(current_yield_kg_ha: float, years: int = 5) -> list[float]:
    """
    Generate a simple 5-year yield trend using a sigmoid growth curve.
    Assumes modest technology improvement (+8% / year, decelerating).

    Returns list of floats (kg/ha) for years 1 → years.
    """
    trend = []
    base  = current_yield_kg_ha
    for yr in range(1, years + 1):
        growth = 1 + 0.08 / (1 + 0.3 * yr)   # decelerating
        base  *= growth
        trend.append(round(base, 1))
    return trend
