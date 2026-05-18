def calculate_soil_health(data):
    score = (
        data.ph * 10 +
        data.organic_carbon * 25 +
        data.moisture * 0.5
    )

    return min(int(score), 100)