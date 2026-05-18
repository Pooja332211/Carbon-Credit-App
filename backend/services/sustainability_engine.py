def calculate_sustainability(data):
    score = 0

    if data['organic_carbon'] > 1:
        score += 30

    if data['nitrogen'] < 80:
        score += 20

    if data['ph'] >= 6 and data['ph'] <= 7.5:
        score += 25

    if data['moisture'] > 40:
        score += 25

    return min(score, 100)