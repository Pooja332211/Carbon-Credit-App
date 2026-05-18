def calculate_carbon(
    crop_type,
    farm_size,
    organic
):

    base = farm_size * 1.8

    if organic:
        base *= 1.3

    if crop_type.lower() == "rice":
        base *= 1.2

    estimated_income = base * 980

    return {
        "credits": round(base, 2),
        "income": round(estimated_income, 2),
        "score": 94
    }
def calculate_carbon_credits(data):

    farming_type = data["farming_type"].lower()

    reduction_map = {
        "chemical": 0.0,
        "integrated": 0.25,
        "organic": 0.45,
        "natural": 0.65,
    }

    reduction = reduction_map.get(farming_type, 0.0)

    baseline_emissions = (
        (data["nitrogen"] * 0.01)
        + (data["water_amount"] * 0.002)
    )

    current_emissions = baseline_emissions * (1 - reduction)

    soil_bonus = data["organic_carbon"] * 5

    carbon_credits = (
        baseline_emissions
        - current_emissions
        + soil_bonus
    ) * data["area_ha"]

    carbon_credits = max(carbon_credits, 0)

    estimated_income = carbon_credits * 3500

    soil_score = min(
        100,
        (
            data["organic_carbon"] * 20
            + data["soil_moisture"] * 2
        )
    )

    return {
        "carbon_credits": round(carbon_credits, 2),
        "estimated_income": round(estimated_income, 2),
        "soil_score": round(soil_score, 2),
    }