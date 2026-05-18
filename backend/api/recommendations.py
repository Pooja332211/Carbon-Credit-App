from fastapi import APIRouter

from pydantic import BaseModel

router = APIRouter()


class RecommendationRequest(
    BaseModel
):

    crop_type: str

    soil_score: float

    farm_size: float

    organic: bool

    temperature: float = 32

    rainfall: float = 60

    state: str = "Karnataka"


@router.post("/")
def recommendations(
    data: RecommendationRequest
):

    recommendations = []

    sustainability_score = 70

    carbon_improvement = 12

    crop = data.crop_type.lower()

    state = data.state.lower()

    # =========================
    # SOIL ANALYSIS
    # =========================

    if data.soil_score >= 85:

        sustainability_score += 18

        recommendations.append(

            "Excellent soil health detected. High carbon retention potential."
        )

    elif data.soil_score >= 70:

        sustainability_score += 10

        recommendations.append(

            "Soil condition is stable for sustainable farming."
        )

    else:

        recommendations.append(

            "Improve organic compost and microbial activity to restore soil fertility."
        )

    # =========================
    # ORGANIC ANALYSIS
    # =========================

    if data.organic:

        sustainability_score += 14

        carbon_improvement += 8

        recommendations.append(

            "Organic farming increases carbon credit eligibility and ESG value."
        )

    else:

        recommendations.append(

            "Reduce synthetic fertilizer dependency for better carbon scoring."
        )

    # =========================
    # CROP ANALYSIS
    # =========================

    if crop == "rice":

        carbon_improvement += 12

        recommendations.append(

            "Use alternate wetting and drying irrigation to reduce methane emissions in rice farming."
        )

    elif crop == "sugarcane":

        carbon_improvement += 10

        recommendations.append(

            "Drip irrigation can significantly improve sustainability in sugarcane farming."
        )

    elif crop == "millet":

        sustainability_score += 12

        recommendations.append(

            "Millets are climate-resilient crops with strong sustainability performance."
        )

    elif crop == "cotton":

        recommendations.append(

            "Integrated pest management recommended to reduce chemical emissions."
        )

    else:

        recommendations.append(

            "Crop diversification can improve long-term carbon credit opportunities."
        )

    # =========================
    # WEATHER ANALYSIS
    # =========================

    if data.temperature >= 38:

        recommendations.append(

            "Extreme temperature risk detected. Heat-resilient irrigation scheduling advised."
        )

    if data.rainfall < 40:

        recommendations.append(

            "Low rainfall detected. Water conservation methods strongly recommended."
        )

    elif data.rainfall > 120:

        recommendations.append(

            "High rainfall may affect soil stability and nutrient retention."
        )

    # =========================
    # FARM SIZE ANALYSIS
    # =========================

    if data.farm_size >= 15:

        sustainability_score += 8

        recommendations.append(

            "Large farm eligible for bulk ESG and carbon marketplace programs."
        )

    # =========================
    # STATE-SPECIFIC ANALYSIS
    # =========================

    if state == "karnataka":

        recommendations.append(

            "Karnataka carbon farming initiatives and millet sustainability programs may improve subsidies."
        )

    elif state == "maharashtra":

        recommendations.append(

            "Maharashtra drip irrigation incentives can improve carbon efficiency."
        )

    elif state == "punjab":

        recommendations.append(

            "Crop residue management recommended to reduce stubble-burning emissions."
        )

    # =========================
    # LIMIT SCORE
    # =========================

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

        "soil_score":
        data.soil_score,

        "farm_size":
        data.farm_size,

        "organic":
        data.organic,

        "temperature":
        data.temperature,

        "rainfall":
        data.rainfall,

        "state":
        data.state,

        "sustainability_score":
        sustainability_score,

        "carbon_improvement":
        carbon_improvement,

        "recommendations":
        recommendations,
    }