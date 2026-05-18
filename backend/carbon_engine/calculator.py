def calculate_carbon(
    crop_type,
    farm_size,
    soil_score,
    organic,
    state,
    irrigation,
    fertilizer_usage,
):

    # BASE CREDIT FACTORS

    crop_factors = {

        "Rice": 2.4,

        "Wheat": 1.8,

        "Sugarcane": 2.1,

        "Cotton": 1.7,

        "Millets": 1.4,
    }

    # STATE CLIMATE FACTORS

    state_factors = {

        "Karnataka": 1.2,

        "Maharashtra": 1.1,

        "Punjab": 1.4,

        "Tamil Nadu": 1.15,

        "Kerala": 1.0,
    }

    # IRRIGATION FACTORS

    irrigation_factors = {

        "drip": 1.4,

        "sprinkler": 1.2,

        "flood": 0.8,
    }

    # FERTILIZER FACTORS

    fertilizer_factors = {

        "low": 1.3,

        "medium": 1.0,

        "high": 0.7,
    }

    crop_factor = crop_factors.get(
        crop_type,
        1.0
    )

    state_factor = state_factors.get(
        state,
        1.0
    )

    irrigation_factor = (
        irrigation_factors.get(
            irrigation,
            1.0
        )
    )

    fertilizer_factor = (
        fertilizer_factors.get(
            fertilizer_usage,
            1.0
        )
    )

    organic_bonus = (
        1.3 if organic else 1.0
    )

    soil_factor = (
        soil_score / 100
    )

    # FINAL CARBON CREDITS

    carbon_credits = (

        farm_size
        * crop_factor
        * state_factor
        * irrigation_factor
        * fertilizer_factor
        * organic_bonus
        * soil_factor
    )

    carbon_credits = round(
        carbon_credits,
        2
    )

    # ESG SCORE

    esg_score = min(

        100,

        int(
            (
                soil_score
                * irrigation_factor
                * organic_bonus
            )
        )
    )

    # CLIMATE RISK

    if soil_score >= 80:

        climate_risk = "Low"

    elif soil_score >= 60:

        climate_risk = "Medium"

    else:

        climate_risk = "High"

    # MARKET VALUE

    yearly_projection = round(
        carbon_credits * 1400,
        2
    )

    return {

        "carbon_credits":
        carbon_credits,

        "esg_score":
        esg_score,

        "climate_risk":
        climate_risk,

        "yearly_projection":
        yearly_projection,
    }