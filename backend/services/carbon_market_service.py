def calculate_market_value(

    credits,

    sustainability_score
):

    base_price = 980

    bonus = 0

    if sustainability_score >= 90:

        bonus = 220

    elif sustainability_score >= 75:

        bonus = 120

    final_price = (
        base_price + bonus
    )

    total_value = (
        credits * final_price
    )

    return {

        "credits": credits,

        "market_price_per_credit":
            final_price,

        "estimated_total_value":
            total_value,

        "market_trend":
            "Growing",

        "buyer_demand":
            "High"
    }