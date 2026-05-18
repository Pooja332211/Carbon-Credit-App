def calculate_emission(nitrogen):
    nitrogen_loss = nitrogen * 0.12
    conversion_factor = 5.4

    emission = nitrogen_loss * conversion_factor

    return round(emission, 2)