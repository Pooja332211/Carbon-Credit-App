def generate_ai_recommendations(data):

    recommendations = []

    farming_mode = data.get(
        "farming_mode",
        ""
    )

    moisture = data.get(
        "moisture",
        0
    )

    nitrogen = data.get(
        "nitrogen",
        0
    )

    organic_carbon = data.get(
        "organic_carbon",
        0
    )

    # FARMING MODE

    if farming_mode == "organic":

        recommendations.append(
            "Organic farming improves long-term soil sustainability and carbon sequestration."
        )

    else:

        recommendations.append(
            "Reducing chemical fertilizer usage can improve sustainability score and carbon credit value."
        )

    # MOISTURE

    if moisture < 40:

        recommendations.append(
            "Increase irrigation efficiency and water retention practices."
        )

    else:

        recommendations.append(
            "Current moisture levels are healthy for crop productivity."
        )

    # NITROGEN

    if nitrogen > 80:

        recommendations.append(
            "High nitrogen usage may increase emissions. Consider balanced fertilizer application."
        )

    # ORGANIC CARBON

    if organic_carbon > 2:

        recommendations.append(
            "Strong soil organic carbon levels improve carbon credit generation potential."
        )

    # CROP RECOMMENDATION

    if moisture > 60:

        crop = "Rice"

    elif moisture > 40:

        crop = "Wheat"

    else:

        crop = "Millets"

    return {

        "recommended_crop": crop,

        "recommendations": recommendations,
    }
def generate_ai_recommendations(data):
    recommendations = []

    if data['nitrogen'] > 80:
        recommendations.append(
            'Reduce nitrogen fertilizer by 15%'
        )

    if data['organic_carbon'] < 1:
        recommendations.append(
            'Add compost and biochar'
        )

    if data['moisture'] < 40:
        recommendations.append(
            'Use drip irrigation'
        )

    recommendations.append(
        'Plant cover crops for carbon sequestration'
    )

    return recommendations