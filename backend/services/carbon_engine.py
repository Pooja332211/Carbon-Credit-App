def calculate_carbon(data):
    stored = data.organic_carbon * 100
    emitted = data.nitrogen * 1.4

    credits = max((stored - emitted) / 10, 0)

    return {
        "stored": round(stored, 2),
        "emitted": round(emitted, 2),
        "credits": round(credits, 2)
    }