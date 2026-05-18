from fastapi import APIRouter

from pydantic import BaseModel

router = APIRouter()


class AnalyticsRequest(
    BaseModel
):

    crop_type: str

    farm_size: float

    soil_score: float

    organic: bool

    rainfall: float = 60

    temperature: float = 30

    irrigation: str = "drip"

    fertilizer_usage: str = "low"


@router.post("/")
def analytics(
    data: AnalyticsRequest
):

    sustainability_score = 65

    carbon_potential = "Medium"

    ndvi_health = "Stable"

    climate_risk = "Low"

    recommendations = []

    # =========================
    # SOIL ANALYSIS
    # =========================

    if data.soil_score >= 85:

        sustainability_score += 18

        carbon_potential = "High"

        recommendations.append(

            "Excellent soil health supports strong carbon sequestration."
        )

    elif data.soil_score >= 70:

        sustainability_score += 10

        recommendations.append(

            "Moderate sustainability performance detected."
        )

    else:

        climate_risk = "Medium"

        recommendations.append(

            "Low soil quality detected. Organic restoration recommended."
        )

    # =========================
    # ORGANIC ANALYSIS
    # =========================

    if data.organic:

        sustainability_score += 15

        recommendations.append(

            "Organic farming improves ESG and carbon marketplace value."
        )

    else:

        recommendations.append(

            "Reduce synthetic chemical dependency for better sustainability."
        )

    # =========================
    # IRRIGATION ANALYSIS
    # =========================

    if data.irrigation.lower() == "drip":

        sustainability_score += 8

        recommendations.append(

            "Drip irrigation improves water efficiency and carbon optimization."
        )

    elif data.irrigation.lower() == "flood":

        climate_risk = "High"

        recommendations.append(

            "Flood irrigation increases methane and water waste."
        )

    # =========================
    # FERTILIZER ANALYSIS
    # =========================

    if data.fertilizer_usage.lower() == "low":

        sustainability_score += 8

        recommendations.append(

            "Low fertilizer dependency supports regenerative farming."
        )

    else:

        recommendations.append(

            "Balanced fertilizer optimization recommended."
        )

    # =========================
    # WEATHER ANALYSIS
    # =========================

    if data.temperature >= 38:

        climate_risk = "High"

        recommendations.append(

            "Extreme heat risk detected."
        )

    if data.rainfall < 40:

        recommendations.append(

            "Low rainfall detected. Water conservation required."
        )

    elif data.rainfall > 120:

        recommendations.append(

            "Heavy rainfall may affect soil nutrient stability."
        )

    # =========================
    # NDVI ESTIMATION
    # =========================

    if sustainability_score >= 90:

        ndvi_health = "Excellent"

    elif sustainability_score >= 75:

        ndvi_health = "Healthy"

    elif sustainability_score >= 60:

        ndvi_health = "Moderate"

    else:

        ndvi_health = "Weak"

    # =========================
    # CARBON ESTIMATION
    # =========================

    estimated_carbon_credits = round(
        (
            sustainability_score
            * data.farm_size
        ) / 16,
        2
    )

    yearly_projection = int(
        estimated_carbon_credits
        * 1400
    )

    sustainability_score = min(
        sustainability_score,
        100
    )

    # =========================
    # FINAL RESPONSE
    # =========================

    return {

        "crop_type":
        data.crop_type,

        "farm_size":
        data.farm_size,

        "soil_score":
        data.soil_score,

        "organic":
        data.organic,

        "temperature":
        data.temperature,

        "rainfall":
        data.rainfall,

        "irrigation":
        data.irrigation,

        "fertilizer_usage":
        data.fertilizer_usage,

        "sustainability_score":
        sustainability_score,

        "carbon_potential":
        carbon_potential,

        "estimated_carbon_credits":
        estimated_carbon_credits,

        "yearly_projection":
        yearly_projection,

        "ndvi_health":
        ndvi_health,

        "climate_risk":
        climate_risk,

        "recommendations":
        recommendations,
    }