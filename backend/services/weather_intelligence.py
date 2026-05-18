def analyze_weather(

    temperature,

    humidity,

    rainfall
):

    alerts = []

    score = 80

    if temperature > 38:

        alerts.append(
            "High temperature risk detected."
        )

        score -= 10

    if humidity < 30:

        alerts.append(
            "Low humidity may affect crops."
        )

        score -= 10

    if rainfall < 20:

        alerts.append(
            "Low rainfall risk. Irrigation recommended."
        )

        score -= 15

    if rainfall > 80:

        alerts.append(
            "Heavy rainfall detected. Flood monitoring advised."
        )

    if not alerts:

        alerts.append(
            "Weather conditions are stable."
        )

    return {

        "climate_score": score,

        "alerts": alerts
    }