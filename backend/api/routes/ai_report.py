from fastapi import APIRouter

from pydantic import BaseModel

router = APIRouter()


class ReportRequest(
    BaseModel
):

    farmer_name: str

    crop_type: str

    farm_size: float

    soil_score: float

    organic: bool

    state: str

    rainfall: float = 60

    temperature: float = 30


@router.post("/")
def generate_report(
    data: ReportRequest
):

    sustainability_score = 72

    carbon_credits = round(
        (
            data.soil_score
            * data.farm_size
        ) / 14.8,
        2
    )

    yearly_income = int(
        carbon_credits
        * 1450
    )

    ndvi_health = "Healthy"

    climate_risk = "Low"

    recommendations = []

    # =========================
    # SOIL ANALYSIS
    # =========================

    if data.soil_score >= 85:

        sustainability_score += 18

        recommendations.append(

            "Excellent soil health detected with high carbon retention potential."
        )

    elif data.soil_score >= 70:

        sustainability_score += 10

        recommendations.append(

            "Moderate sustainability profile suitable for carbon optimization."
        )

    else:

        climate_risk = "Medium"

        recommendations.append(

            "Soil restoration and compost management strongly recommended."
        )

    # =========================
    # ORGANIC ANALYSIS
    # =========================

    if data.organic:

        sustainability_score += 12

        recommendations.append(

            "Organic farming increases ESG and carbon credit eligibility."
        )

    else:

        recommendations.append(

            "Reducing synthetic fertilizer dependency can improve sustainability."
        )

    # =========================
    # WEATHER ANALYSIS
    # =========================

    if data.temperature >= 38:

        climate_risk = "High"

        recommendations.append(

            "Heat stress risk detected. Climate-smart irrigation advised."
        )

    if data.rainfall < 40:

        recommendations.append(

            "Low rainfall detected. Water conservation strategies recommended."
        )

    elif data.rainfall > 120:

        recommendations.append(

            "Heavy rainfall may affect soil nutrient retention."
        )

    # =========================
    # NDVI ESTIMATION
    # =========================

    if sustainability_score >= 90:

        ndvi_health = "Excellent"

    elif sustainability_score >= 75:

        ndvi_health = "Healthy"

    else:

        ndvi_health = "Moderate"

    # =========================
    # STATE-SPECIFIC INSIGHTS
    # =========================

    if data.state.lower() == "karnataka":

        recommendations.append(

            "Karnataka regenerative agriculture schemes may improve carbon incentives."
        )

    elif data.state.lower() == "maharashtra":

        recommendations.append(

            "Drip irrigation subsidies available in Maharashtra can improve sustainability."
        )

    elif data.state.lower() == "punjab":

        recommendations.append(

            "Crop residue management recommended to reduce emissions."
        )

    sustainability_score = min(
        sustainability_score,
        100
    )

    # =========================
    # FINAL REPORT
    # =========================

    return {

        "farmer_name":
        data.farmer_name,

        "crop_type":
        data.crop_type,

        "farm_size":
        data.farm_size,

        "soil_score":
        data.soil_score,

        "organic":
        data.organic,

        "state":
        data.state,

        "temperature":
        data.temperature,

        "rainfall":
        data.rainfall,

        "sustainability_score":
        sustainability_score,

        "carbon_credits":
        carbon_credits,

        "yearly_income_projection":
        yearly_income,

        "ndvi_health":
        ndvi_health,

        "climate_risk":
        climate_risk,

        "report_status":
        "Generated Successfully",

        "recommendations":
        recommendations,
    }