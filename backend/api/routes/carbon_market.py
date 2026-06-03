from fastapi import APIRouter

from pydantic import BaseModel

router = APIRouter()


class MarketRequest(
    BaseModel
):

    carbon_credits: float

    sustainability_score: float

    farm_size: float

    crop_type: str


@router.post("/")
def market_analysis(
    data: MarketRequest
):

    marketplace_projects = []

    base_price = (
        data.carbon_credits
        * 18
    )

    premium_bonus = (
        data.sustainability_score
        * 12
    )

    estimated_income = int(
        base_price
        + premium_bonus
    )

    # =========================
    # ESG CATEGORY
    # =========================

    if data.sustainability_score >= 90:

        esg_category = "Platinum"

        investment_rating = "Excellent"

    elif data.sustainability_score >= 75:

        esg_category = "Gold"

        investment_rating = "High"

    elif data.sustainability_score >= 60:

        esg_category = "Silver"

        investment_rating = "Moderate"

    else:

        esg_category = "Bronze"

        investment_rating = "Basic"

    # =========================
    # PROJECTS
    # =========================

    marketplace_projects.append({

        "project":
        "Regenerative Agriculture Initiative",

        "price":
        estimated_income,

        "roi":
        "18%",

        "impact":
        "630kg CO2 Saved",

        "category":
        esg_category
    })

    marketplace_projects.append({

        "project":
        "Organic Carbon Restoration",

        "price":
        estimated_income + 2200,

        "roi":
        "24%",

        "impact":
        "Soil Carbon Recovery",

        "category":
        "Climate Smart"
    })

    marketplace_projects.append({

        "project":
        "Sustainable Water Optimization",

        "price":
        estimated_income + 4100,

        "roi":
        "31%",

        "impact":
        "Water & ESG Efficiency",

        "category":
        "ESG Verified"
    })

    # =========================
    # FARM INSIGHTS
    # =========================

    recommendations = []

    if data.crop_type.lower() == "rice":

        recommendations.append(

            "Rice farming can generate strong carbon credits using methane reduction techniques."
        )

    elif data.crop_type.lower() == "millet":

        recommendations.append(

            "Millets are highly climate-resilient and ESG friendly."
        )

    elif data.crop_type.lower() == "sugarcane":

        recommendations.append(

            "Efficient irrigation can improve sustainability scoring."
        )

    else:

        recommendations.append(

            "Crop diversification may improve long-term carbon monetization."
        )

    if data.farm_size >= 15:

        recommendations.append(

            "Large farm eligible for enterprise carbon marketplace programs."
        )

    # =========================
    # FINAL RESPONSE
    # =========================

    return {

        "crop_type":
        data.crop_type,

        "farm_size":
        data.farm_size,

        "carbon_credits":
        data.carbon_credits,

        "sustainability_score":
        data.sustainability_score,

        "estimated_market_income":
        estimated_income,

        "investment_rating":
        investment_rating,

        "esg_category":
        esg_category,

        "marketplace_projects":
        marketplace_projects,

        "recommendations":
        recommendations,

        "status":
        "Marketplace analysis completed"
    }