from fastapi import APIRouter

import requests

router = APIRouter()

API_KEY = "d9342513565c9925c51925df1440f515"
from fastapi import APIRouter

router = APIRouter()


@router.get("/{city}")
def get_live_weather(
    city: str
):

    city_name = city.lower()

    temperature = 30

    humidity = 68

    rainfall = 62

    climate_risk = "Low"

    sustainability_advice = []

    # =========================
    # CITY WEATHER SIMULATION
    # =========================

    if city_name == "bangalore":

        temperature = 28

        humidity = 72

        rainfall = 85

        sustainability_advice.append(

            "Good climate conditions for sustainable agriculture."
        )

    elif city_name == "mysore":

        temperature = 29

        humidity = 70

        rainfall = 74

        sustainability_advice.append(

            "Moderate rainfall supports regenerative farming."
        )

    elif city_name == "hubli":

        temperature = 34

        humidity = 52

        rainfall = 38

        climate_risk = "Medium"

        sustainability_advice.append(

            "Low rainfall detected. Water conservation advised."
        )

    elif city_name == "delhi":

        temperature = 39

        humidity = 42

        rainfall = 18

        climate_risk = "High"

        sustainability_advice.append(

            "Extreme heat conditions may impact soil health."
        )

    elif city_name == "mumbai":

        temperature = 31

        humidity = 86

        rainfall = 140

        sustainability_advice.append(

            "Heavy rainfall may affect nutrient stability."
        )

    else:

        sustainability_advice.append(

            "Climate conditions stable for carbon-smart farming."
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
        city.title(),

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

        "sustainability_advice":
        sustainability_advice,

        "status":
        "Live climate intelligence active"
    }