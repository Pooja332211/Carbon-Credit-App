def generate_recommendations(

    crop_type,

    soil_score,

    farm_size,

    organic
):

    recommendations = []

    sustainability_score = 70

    carbon_boost = 0

    # SOIL ANALYSIS
    if soil_score < 50:

        recommendations.append(
            "Improve soil health using compost and bio-fertilizers."
        )

        sustainability_score -= 10

    else:

        recommendations.append(
            "Soil health is stable for sustainable farming."
        )

        sustainability_score += 10

    # ORGANIC ANALYSIS
    if organic:

        recommendations.append(
            "Organic farming increases carbon credit eligibility."
        )

        sustainability_score += 15

        carbon_boost += 20

    else:

        recommendations.append(
            "Reduce chemical fertilizers for higher sustainability score."
        )

    # CROP ANALYSIS
    if crop_type.lower() == "rice":

        recommendations.append(
            "Use alternate wetting and drying irrigation to reduce methane emissions."
        )

        carbon_boost += 12

    elif crop_type.lower() == "sugarcane":

        recommendations.append(
            "Use drip irrigation to reduce water consumption."
        )

        carbon_boost += 8

    else:

        recommendations.append(
            "Adopt regenerative farming practices."
        )

    # FARM SIZE
    if farm_size > 10:

        recommendations.append(
            "Large farm detected. Eligible for ESG bulk carbon programs."
        )

        sustainability_score += 5

    # FINAL OUTPUT
    return {

        "crop_type": crop_type,

        "sustainability_score":
            sustainability_score,

        "carbon_improvement":
            carbon_boost,

        "recommendations":
            recommendations
    }