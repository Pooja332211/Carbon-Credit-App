def generate_analytics(

    sustainability_score,

    carbon_credits,

    earnings,

    climate_score,
):

    risk_level = "Low"

    if climate_score < 50:
        risk_level = "High"

    elif climate_score < 70:
        risk_level = "Medium"

    growth_projection = (
        earnings * 1.18
    )

    esg_status = "Eligible"

    if sustainability_score < 70:
        esg_status = "Needs Improvement"

    return {

        "sustainability_score":
            sustainability_score,

        "climate_score":
            climate_score,

        "carbon_credits":
            carbon_credits,

        "estimated_earnings":
            earnings,

        "next_year_projection":
            growth_projection,

        "risk_level":
            risk_level,

        "esg_status":
            esg_status,

        "market_growth":
            "18% Annual Growth"
    }