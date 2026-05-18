"""
services/xai_service.py
────────────────────────
Explainable AI (XAI) service.
Generates human-readable factor-by-factor explanations of why the
predicted yield changed and what the dominant drivers are.
"""
from core.logger import get_logger

log = get_logger("service.xai")


def generate_explanation(data: dict, n_loss: float, total_loss: float) -> list[str]:
    """
    Return a list of plain-English explanations for the model's output.

    Covers:
      1. Soil pH impact
      2. Nitrogen status
      3. Organic carbon impact
      4. Rainfall / weather impact
      5. Fertilizer efficiency
      6. Temperature effect
      7. Overall outlook
    """
    soc    = float(data.get("soil_organic_carbon", 1.5))
    ph     = float(data.get("soil_ph",             6.5))
    n      = float(data.get("nitrogen",            100))
    rain   = float(data.get("rainfall",             50))
    temp   = float(data.get("temperature",          25))
    rate   = float(data.get("application_rate",    150))
    eff    = round(1 - (n_loss / max(rate, 1)), 3)
    crop   = data.get("crop_type", "rice")

    explanations = []

    # 1. pH impact
    if 6.0 <= ph <= 7.5:
        explanations.append(
            f"✅ Soil pH ({ph:.1f}) is within the optimal 6.0–7.5 range, enabling maximum "
            f"nutrient availability and microbial activity for {crop}."
        )
    elif ph < 6.0:
        explanations.append(
            f"⚠️ Acidic soil (pH {ph:.1f}) restricts phosphorus and molybdenum uptake, "
            f"reducing {crop} yield potential by an estimated 8–15%."
        )
    else:
        explanations.append(
            f"⚠️ Alkaline soil (pH {ph:.1f}) limits iron, manganese, and zinc availability, "
            f"potentially reducing yield by 5–10%."
        )

    # 2. Nitrogen
    if n < 80:
        explanations.append(
            f"📉 Nitrogen is critically low ({n:.0f} kg/ha). Nitrogen deficiency is the #1 "
            f"limiting factor — expect 20–30% yield suppression without supplementation."
        )
    elif n > 250:
        explanations.append(
            f"⚠️ Excess nitrogen ({n:.0f} kg/ha) causes luxury uptake, increased lodging risk, "
            f"and higher N₂O emissions ({n_loss:.1f} kg/ha lost to leaching/volatilisation)."
        )
    else:
        explanations.append(
            f"✅ Nitrogen level ({n:.0f} kg/ha) is adequate for the crop stage. "
            f"Predicted loss is {n_loss:.1f} kg/ha — within acceptable bounds."
        )

    # 3. SOC
    if soc < 0.5:
        explanations.append(
            f"⚠️ Organic carbon is very low ({soc:.2f}%). Poor SOC reduces water retention "
            f"and soil biology, compounding drought and nutrient stress effects."
        )
    elif soc < 1.5:
        explanations.append(
            f"📊 Organic carbon ({soc:.2f}%) is moderate. Each 0.1% SOC increase improves "
            f"water-holding capacity by ~14 L/m³ and releases 20–40 kg available N/ha."
        )
    else:
        explanations.append(
            f"✅ High organic carbon ({soc:.2f}%) indicates excellent soil biology, "
            f"contributing to improved yield resilience and reduced fertilizer requirements."
        )

    # 4. Rainfall
    if rain < 200:
        explanations.append(
            f"🌧️ Very low rainfall ({rain:.0f} mm) creates severe water stress. "
            f"Water deficit is the dominant factor limiting photosynthesis and yield."
        )
    elif rain < 500:
        explanations.append(
            f"🌧️ Below-average rainfall ({rain:.0f} mm) — supplemental irrigation is "
            f"needed at tillering and grain-fill stages to maintain yield targets."
        )
    else:
        explanations.append(
            f"✅ Adequate rainfall ({rain:.0f} mm) supports crop water requirement. "
            f"Natural rainfall is a positive yield driver in this analysis."
        )

    # 5. Fertilizer efficiency
    if eff < 0.55:
        explanations.append(
            f"🔬 Fertilizer use efficiency is low ({eff*100:.0f}%) — {n_loss:.1f} kg/ha of "
            f"nitrogen was lost to leaching, volatilisation, or runoff. "
            f"Optimised timing and placement could recover 15–25% of lost N."
        )
    else:
        explanations.append(
            f"✅ Fertilizer efficiency is {eff*100:.0f}% — relatively good. "
            f"Split application and slow-release fertilizers can push this above 80%."
        )

    # 6. Temperature
    if 20 <= temp <= 33:
        explanations.append(
            f"🌡️ Temperature ({temp:.1f}°C) is within the optimal growth range for {crop}. "
            f"Heat stress is not a limiting factor in this analysis."
        )
    elif temp > 35:
        explanations.append(
            f"🌡️ High temperature ({temp:.1f}°C) accelerates evapotranspiration and "
            f"reduces grain fill duration, potentially cutting yield by 10–20%."
        )
    else:
        explanations.append(
            f"🌡️ Cool temperature ({temp:.1f}°C) may slow crop development. "
            f"Consider cold-tolerant varieties or delayed sowing."
        )

    return explanations


def calculate_factor_impact(
    data: dict,
    n_loss: float,
    total_loss: float,
    soil_score: float,
) -> dict:
    """
    Return percentage contribution of each factor to yield impact (0–100).
    Values are normalised so they sum to approximately 100.
    """
    soc   = float(data.get("soil_organic_carbon", 1.5))
    ph    = float(data.get("soil_ph",             6.5))
    n     = float(data.get("nitrogen",            100))
    rain  = float(data.get("rainfall",             50))
    temp  = float(data.get("temperature",          25))
    rate  = float(data.get("application_rate",    150))
    eff   = 1 - (n_loss / max(rate, 1))

    # Raw scores (0–1)
    raw_soil    = (soil_score / 100) * 0.45
    raw_weather = min(1.0, rain / 800) * 0.6 + min(1.0, max(0, 1 - abs(temp - 27) / 15)) * 0.4
    raw_fert    = max(0.3, eff)

    total = raw_soil + raw_weather + raw_fert + 1e-9

    soil_pct    = round((raw_soil    / total) * 100, 1)
    weather_pct = round((raw_weather / total) * 100, 1)
    fert_pct    = round((raw_fert    / total) * 100, 1)

    # Normalise to 100
    diff = 100 - soil_pct - weather_pct - fert_pct
    soil_pct += diff   # absorb rounding into soil

    return {
        "soil":                  round(soil_pct, 1),
        "weather":               round(weather_pct, 1),
        "fertilizer_efficiency": round(fert_pct, 1),
    }
