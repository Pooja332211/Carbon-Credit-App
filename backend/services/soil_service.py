"""
services/soil_service.py
─────────────────────────
Soil health scoring and parameter classification.
Score is 0–100 using a weighted multi-parameter index.
"""
from core.logger import get_logger

log = get_logger("service.soil")


# ── Classification thresholds ──────────────────────────────────────

def classify_nitrogen(n: float) -> str:
    """Total nitrogen kg/ha → Low|Medium|High"""
    if n < 80:   return "Low"
    if n < 200:  return "Medium"
    return "High"


def classify_organic_carbon(oc: float) -> str:
    """Organic carbon % → Low|Medium|High"""
    if oc < 0.5:  return "Low"
    if oc < 1.5:  return "Medium"
    return "High"


def classify_phosphorus(p: float) -> str:
    if p < 15:   return "Low"
    if p < 30:   return "Medium"
    return "High"


def classify_potassium(k: float) -> str:
    if k < 110:  return "Low"
    if k < 280:  return "Medium"
    return "High"


def classify_ph(ph: float) -> str:
    if ph < 6.0:   return "Acidic"
    if ph <= 7.5:  return "Optimal"
    return "Alkaline"


# ── Scoring ────────────────────────────────────────────────────────

def _score_soc(soc: float) -> float:
    """Max 25 pts: SOC 0 → 3 %"""
    return min(25.0, (soc / 3.0) * 25.0)


def _score_ph(ph: float) -> float:
    """Max 25 pts: optimal at pH 6.5, penalty for deviation"""
    return max(0.0, 25.0 - abs(ph - 6.5) * 8.0)


def _score_nitrogen(n: float) -> float:
    """Max 20 pts: 0–300 kg/ha range"""
    return min(20.0, (n / 300.0) * 20.0)


def _score_phosphorus(p: float) -> float:
    """Max 15 pts"""
    return min(15.0, (p / 40.0) * 15.0)


def _score_potassium(k: float) -> float:
    """Max 10 pts"""
    return min(10.0, (k / 200.0) * 10.0)


def _score_bulk_density(bd: float) -> float:
    """Max 5 pts: optimal near 1.2 g/cm³"""
    return max(0.0, 5.0 - abs(bd - 1.2) * 5.0)


def soil_health(data: dict) -> tuple[float, str]:
    """
    Compute soil health score (0–100) and letter grade.

    Parameters
    ----------
    data : dict (lowercase keys)

    Returns
    -------
    (score: float, grade: str)   grade: Excellent|Good|Fair|Poor
    """
    soc = float(data.get("soil_organic_carbon", 1.5))
    ph  = float(data.get("soil_ph",             6.5))
    n   = float(data.get("nitrogen",            100))
    p   = float(data.get("phosphorus",           30))
    k   = float(data.get("potassium",            40))
    bd  = float(data.get("bulk_density",         1.2))

    score = (
        _score_soc(soc)
        + _score_ph(ph)
        + _score_nitrogen(n)
        + _score_phosphorus(p)
        + _score_potassium(k)
        + _score_bulk_density(bd)
    )
    score = round(min(100.0, max(0.0, score)), 2)

    if score >= 80:   grade = "Excellent"
    elif score >= 65: grade = "Good"
    elif score >= 50: grade = "Fair"
    elif score >= 35: grade = "Poor"
    else:             grade = "Critical"

    log.debug("Soil score=%.1f grade=%s", score, grade)
    return score, grade


def soil_parameters(data: dict) -> dict:
    """Return classification dict for all parameters."""
    return {
        "nitrogen":       classify_nitrogen(float(data.get("nitrogen", 100))),
        "organic_carbon": classify_organic_carbon(float(data.get("soil_organic_carbon", 1.5))),
        "phosphorus":     classify_phosphorus(float(data.get("phosphorus", 30))),
        "potassium":      classify_potassium(float(data.get("potassium", 40))),
        "ph_status":      classify_ph(float(data.get("soil_ph", 6.5))),
    }


def soil_summary_text(score: float, grade: str, params: dict) -> str:
    ph_s  = params["ph_status"]
    n_s   = params["nitrogen"]
    oc_s  = params["organic_carbon"]
    return (
        f"Soil scored {score:.0f}/100 — {grade}. "
        f"pH is {ph_s}, Nitrogen is {n_s}, Organic Carbon is {oc_s}."
    )
