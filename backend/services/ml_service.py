def predict_yield(
    nitrogen,
    phosphorus,
    potassium,
    temperature,
    humidity,
    ph,
    rainfall,
):
    score = (
        nitrogen * 0.4
        + phosphorus * 0.3
        + potassium * 0.2
        + humidity * 0.1
    )

    return round(score / 10, 2)