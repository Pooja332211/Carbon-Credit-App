"""
services/risk_service.py
─────────────────────────
Risk analysis for fertilizer usage and climate conditions.
"""
from core.logger import get_logger

log = get_logger("service.risk")


def analyse_risk(data: dict, n_loss: float) -> dict:
    """
    Return risk levels for fertilizer and climate.

    Returns
    -------
    dict:
        fertilizer_risk: Low | Moderate | High
        climate_risk:    Low | Moderate | High
    """
    rate   = float(data.get("application_rate", 150))
    rain   = float(data.get("rainfall",          50))
    temp   = float(data.get("temperature",        25))
    n      = float(data.get("nitrogen",          100))

    eff = 1 - (n_loss / max(rate, 1))

    # ── Fertilizer risk ─────────────────────────────────────────
    if rate > 300 or eff < 0.4 or n > 300:
        fertilizer_risk = "High"
    elif rate > 200 or eff < 0.6 or n > 200:
        fertilizer_risk = "Moderate"
    else:
        fertilizer_risk = "Low"

    # ── Climate risk ─────────────────────────────────────────────
    climate_issues = 0
    if rain < 200:          climate_issues += 2
    elif rain < 400:        climate_issues += 1
    if temp > 38 or temp < 10: climate_issues += 2
    elif temp > 35 or temp < 15: climate_issues += 1

    if climate_issues >= 3:
        climate_risk = "High"
    elif climate_issues >= 1:
        climate_risk = "Moderate"
    else:
        climate_risk = "Low"

    log.debug("Risk | fert=%s climate=%s", fertilizer_risk, climate_risk)
    return {
        "fertilizer_risk": fertilizer_risk,
        "climate_risk":    climate_risk,
    }
