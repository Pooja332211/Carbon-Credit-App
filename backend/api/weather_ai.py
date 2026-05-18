from fastapi import APIRouter

from pydantic import BaseModel

router = APIRouter()


class WeatherRequest(
    BaseModel
):

    city: str

    crop_type: str


@router.post("/")
def weather_ai(
    data: WeatherRequest
):

    city = data.city.lower()

    crop = data.crop_type.lower()

    climate_risk = "Low"

    recommendation = []

    temperature = 30

    rainfall = 60

    humidity = 68

    # =========================
    # CITY ANALYSIS
    # =========================

    if city == "bangalore":

        rainfall = 85

        humidity = 72

    elif city == "hubli":

        temperature = 35

        rainfall = 38

        climate_risk = "Medium"

    elif city == "delhi":

        temperature = 40

        rainfall = 20

        climate_risk = "High"

    # =========================
    # CROP ANALYSIS
    # =========================

    if crop == "rice":

        recommendation.append(

            "Alternate wetting and drying irrigation recommended."
        )

    elif crop == "millet":

        recommendation.append(

            "Millets perform well under climate stress conditions."
        )

    elif crop == "sugarcane":

        recommendation.append(

            "Drip irrigation improves sustainability performance."
        )

    else:

        recommendation.append(

            "Crop diversification recommended for long-term sustainability."
        )

    # =========================
    # WEATHER INSIGHTS
    # =========================

    if rainfall < 40:

        recommendation.append(

            "Low rainfall detected. Water conservation strongly advised."
        )

    elif rainfall > 120:

        recommendation.append(

            "Heavy rainfall may affect nutrient retention."
        )

    if temperature >= 38:

        recommendation.append(

            "Extreme heat stress detected."
        )

    # =========================
    # NDVI ESTIMATION
    # =========================

    if rainfall >= 80:

        ndvi_health = "Excellent"

    elif rainfall >= 50:

        ndvi_health = "Healthy"

    else:

        ndvi_health = "Moderate"

    # =========================
    # FINAL RESPONSE
    # =========================

    return {

        "city":
        data.city,

        "crop_type":
        data.crop_type,

        "temperature":
        f"{temperature}°C",

        "humidity":
        f"{humidity}%",

        "rainfall":
        f"{rainfall} mm",

        "climate_risk":
        climate_risk,

        "ndvi_health":
        ndvi_health,

        "recommendations":
        recommendation,

        "status":
        "AI climate analysis completed"
    }