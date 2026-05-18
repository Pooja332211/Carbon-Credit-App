"""
services/weather_service.py
────────────────────────────
Fetches real-time weather from OpenWeatherMap.
Falls back to supplied user values if:
  • API key is not configured
  • Network call fails or times out
  • Location string not found
"""
import requests

import httpx
from core.config import get_settings
from core.logger import get_logger

settings = get_settings()
log = get_logger("service.weather")

def get_weather(city):

    return {
        "city": city,
        "temperature": 31,
        "humidity": 74,
        "rainfall": "Moderate"
    }

def get_weather(location: str, fallback: dict | None = None) -> dict:
    """
    Fetch temperature, humidity, and rainfall for a city.

    Parameters
    ----------
    location : city name (already extracted from user input)
    fallback : dict with user-supplied temperature/rainfall/humidity

    Returns
    -------
    dict:
        temperature (°C), humidity (%), rainfall (mm/1h), source (str)
    """
    api_key = settings.openweather_api_key
    fb = fallback or {}

    # Return fallback immediately if no real key
    if not api_key or api_key in ("demo", "your_openweather_api_key_here", ""):
        log.info("Weather: using user-supplied values (no API key)")
        return {
            "temperature": fb.get("temperature", 25.0),
            "humidity":    fb.get("humidity",    60.0),
            "rainfall":    fb.get("rainfall",     0.0),
            "source":      "user_input",
        }

    try:
        url = f"{settings.openweather_base_url}/weather"
        params = {
            "q":     location,
            "appid": api_key,
            "units": "metric",
        }
        with httpx.Client(timeout=settings.weather_timeout_sec) as client:
            resp = client.get(url, params=params)
            resp.raise_for_status()

        data = resp.json()
        rain = data.get("rain", {}).get("1h", 0.0)

        result = {
            "temperature": float(data["main"]["temp"]),
            "humidity":    float(data["main"]["humidity"]),
            "rainfall":    float(rain),
            "source":      "live",
        }
        log.info(
            "Weather live | location=%s temp=%.1f°C humidity=%.0f%% rain=%.1fmm",
            location, result["temperature"], result["humidity"], result["rainfall"],
        )
        return result

    except httpx.HTTPStatusError as exc:
        log.warning("Weather API HTTP %s for '%s': %s", exc.response.status_code, location, exc)
    except httpx.RequestError as exc:
        log.warning("Weather API network error for '%s': %s", location, exc)
    except Exception as exc:
        log.warning("Weather API unexpected error: %s", exc)

    # Fallback to user values
    log.info("Weather: falling back to user-supplied values")
    return {
        "temperature": fb.get("temperature", 25.0),
        "humidity":    fb.get("humidity",    60.0),
        "rainfall":    fb.get("rainfall",     0.0),
        "source":      "user_input_fallback",
    }


def build_weather_insight(weather: dict, crop: str) -> str:
    """Generate a human-readable weather insight string."""
    temp  = weather["temperature"]
    rain  = weather["rainfall"]
    hum   = weather["humidity"]
    src   = "Live data" if weather.get("source") == "live" else "Based on your input"

    # Temperature assessment
    if temp < 15:
        temp_msg = f"Temperature ({temp:.1f}°C) is too cold for most crops — risk of frost stress."
    elif temp <= 25:
        temp_msg = f"Temperature ({temp:.1f}°C) is cool and optimal for {crop}."
    elif temp <= 33:
        temp_msg = f"Temperature ({temp:.1f}°C) is warm — good growing conditions for {crop}."
    else:
        temp_msg = f"Temperature ({temp:.1f}°C) is high — apply mulching and increase irrigation."

    # Rainfall assessment
    if rain <= 0:
        rain_msg = "No immediate rainfall recorded. Ensure irrigation is active."
    elif rain < 2:
        rain_msg = f"Light rainfall ({rain:.1f} mm/h) — supplement with irrigation."
    else:
        rain_msg = f"Active rainfall ({rain:.1f} mm/h) — reduce irrigation accordingly."

    # Humidity
    hum_msg = ""
    if hum > 80:
        hum_msg = " High humidity increases fungal disease risk — monitor closely."
    elif hum < 30:
        hum_msg = " Low humidity may increase water stress — check soil moisture."

    return f"{src}: {temp_msg} {rain_msg}{hum_msg}"
