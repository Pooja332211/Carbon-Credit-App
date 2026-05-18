from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class FieldData(BaseModel):

    farming_mode: str

    farm_size: float

    organic_carbon: float

    nitrogen: float

    phosphorus: float

    potassium: float

    ph: float

    moisture: float


@router.post("/report")
def generate_report(data: FieldData):

    # FARMING MODE CONFIGURATION

    mode_config = {

        "chemical": {

            "emission_factor": 1.0,

            "credit_factor": 1.0,

            "profit_factor": 1.0,
        },

        "organic": {

            "emission_factor": 0.65,

            "credit_factor": 1.8,

            "profit_factor": 1.15,
        },

        "natural": {

            "emission_factor": 0.35,

            "credit_factor": 3.0,

            "profit_factor": 1.3,
        },

        "integrated": {

            "emission_factor": 0.75,

            "credit_factor": 1.4,

            "profit_factor": 1.1,
        },
    }

    mode = mode_config.get(
        data.farming_mode,
        mode_config["chemical"]
    )

    # SOIL HEALTH

    soil_health = min(
        100,
        round(
            (
                data.organic_carbon * 30
                + data.moisture * 0.6
                + data.phosphorus * 0.2
            ),
            2,
        ),
    )

    # CO2 EMISSIONS

    base_emission = (
        data.nitrogen * 1.8
        + data.potassium * 0.5
    )

    co2_emission = round(
        base_emission
        * mode["emission_factor"],
        2,
    )

    # CARBON SAVED

    carbon_saved = max(
        0,
        round(
            320 - co2_emission,
            2,
        ),
    )

    # CARBON CREDITS

    carbon_credits = round(
        (
            carbon_saved / 100
        )
        * mode["credit_factor"]
        * data.farm_size,
        2,
    )

    # CARBON MARKET VALUE

    carbon_price = 2200

    carbon_income = round(
        carbon_credits
        * carbon_price,
        2,
    )

    # FARM INPUT COST

    input_cost = (
        data.nitrogen * 12
        + data.phosphorus * 8
        + data.potassium * 7
    )

    # BASE CROP PROFIT

    crop_income = (
        25000
        * mode["profit_factor"]
        * data.farm_size
    )

    # TOTAL PROFIT

    estimated_income = round(
        crop_income
        + carbon_income
        - input_cost,
        2,
    )

    # SUSTAINABILITY SCORE

    sustainability_score = min(
        100,
        round(
            (
                soil_health
                + carbon_credits * 2
            )
            / 1.5,
            2,
        ),
    )

    # SUSTAINABILITY GRADE

    if sustainability_score >= 85:

        sustainability_grade = "A+"

    elif sustainability_score >= 70:

        sustainability_grade = "A"

    elif sustainability_score >= 55:

        sustainability_grade = "B"

    else:

        sustainability_grade = "C"

    # CARBON RISK

    if co2_emission > 180:

        carbon_risk = "High"

    elif co2_emission > 100:

        carbon_risk = "Moderate"

    else:

        carbon_risk = "Low"

    # FARM EFFICIENCY

    farm_efficiency = round(
        (
            soil_health
            + sustainability_score
        ) / 2,
        2,
    )

    # GOVERNMENT SCHEMES

    eligible_schemes = []

    if data.farming_mode == "organic":

        eligible_schemes.append(
            "PKVY Organic Farming Scheme"
        )

    if data.farming_mode == "natural":

        eligible_schemes.append(
            "Zero Budget Natural Farming"
        )

    if sustainability_score >= 80:

        eligible_schemes.append(
            "National Carbon Credit Program"
        )

    if carbon_credits >= 5:

        eligible_schemes.append(
            "Climate Smart Agriculture Incentive"
        )

    if soil_health >= 85:

        eligible_schemes.append(
            "Soil Health Improvement Mission"
        )

    # AI RECOMMENDATIONS

    recommendations = []

    if data.nitrogen > 60:

        recommendations.append(
            "Reduce nitrogen fertilizer usage"
        )

    if data.moisture < 40:

        recommendations.append(
            "Improve irrigation efficiency"
        )

    if data.organic_carbon < 2:

        recommendations.append(
            "Add compost and biochar"
        )

    if data.farming_mode == "chemical":

        recommendations.append(
            "Switch to integrated farming for higher carbon credits"
        )

    if data.farming_mode == "natural":

        recommendations.append(
            "Eligible for premium carbon credit programs"
        )

    if len(recommendations) == 0:

        recommendations.append(
            "Field conditions are excellent"
        )

    # AI SUMMARY

    ai_summary = f"""
This {data.farming_mode} farming system
for a {data.farm_size} acre farm shows
a sustainability score of
{sustainability_score}% with estimated
carbon credit earnings of
₹{carbon_income}.

The projected farmer income is
₹{estimated_income} with
{carbon_credits} ICUs of
carbon credits generated.

Carbon risk level is
{carbon_risk} and the farm
currently holds a
{sustainability_grade}
sustainability grade.
"""

    # FINAL RESULT

    result = {

        "farming_mode":
            data.farming_mode,

        "farm_size":
            data.farm_size,

        "soil_health":
            soil_health,

        "carbon_credits":
            carbon_credits,

        "co2_emission":
            co2_emission,

        "carbon_saved":
            carbon_saved,

        "carbon_income":
            carbon_income,

        "estimated_income":
            estimated_income,

        "sustainability_score":
            sustainability_score,

        "sustainability_grade":
            sustainability_grade,

        "carbon_risk":
            carbon_risk,

        "farm_efficiency":
            farm_efficiency,

        "eligible_schemes":
            eligible_schemes,

        "recommendations":
            recommendations,

        "ai_summary":
            ai_summary,
    }

    return result