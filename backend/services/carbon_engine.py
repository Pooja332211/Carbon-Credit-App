import os
from core.config import get_settings
from services.weather_service import get_weather

settings = get_settings()

def get_market_rate() -> float:
    """Load configurable carbon market rate from settings."""
    return float(settings.carbon_market_rate)

def state_to_city(state: str) -> str:
    """Map regional states to representative cities for weather fetching."""
    st = str(state).strip().lower()
    if "karnataka" in st:
        return "Bangalore"
    elif "maharashtra" in st:
        return "Mumbai"
    elif "punjab" in st:
        return "Ludhiana"
    return "Bangalore"

def calculate_sustainability_score(soil_score: float, organic: bool, irrigation: str, fertilizer: str) -> float:
    """Approved Model 1: Sustainability Score (100 pts)
       - Soil Health: 40%
       - Organic Farming: 25% (Organic=100, Non-Organic=60)
       - Irrigation: 20% (Drip=100, Sprinkler=80, Flood=50)
       - Fertilizer: 15% (Low=100, Medium=70, High=40)
    """
    soil_contrib = soil_score * 0.40
    
    org_val = 100.0 if organic else 60.0
    org_contrib = org_val * 0.25
    
    irr = str(irrigation).strip().lower()
    irr_val = 100.0 if irr == "drip" else (80.0 if irr == "sprinkler" else 50.0)
    irr_contrib = irr_val * 0.20
    
    fert = str(fertilizer).strip().lower()
    fert_val = 100.0 if fert == "low" else (70.0 if fert == "medium" else 40.0)
    fert_contrib = fert_val * 0.15
    
    return round(soil_contrib + org_contrib + irr_contrib + fert_contrib, 2)

def calculate_esg_score(soil_score: float, organic: bool, irrigation: str, fertilizer: str) -> float:
    """Approved Model 2: ESG Score (100 pts)
       - Environmental Impact: 50%
       - Water Efficiency: 20% (Drip=100, Sprinkler=80, Flood=50)
       - Carbon Reduction: 20%
       - Sustainable Practices: 10%
    """
    org_val = 100.0 if organic else 60.0
    env_impact = (soil_score * 0.50) + (org_val * 0.50)
    
    irr = str(irrigation).strip().lower()
    water_eff = 100.0 if irr == "drip" else (80.0 if irr == "sprinkler" else 50.0)
    
    fert = str(fertilizer).strip().lower()
    fert_val = 100.0 if fert == "low" else (70.0 if fert == "medium" else 40.0)
    carbon_red = (org_val * 0.50) + (fert_val * 0.50)
    
    # Sustainable Practices: synergy between Organic and Irrigation
    if organic and irr == "drip":
        sust_prac = 100.0
    elif organic and irr == "sprinkler":
        sust_prac = 90.0
    elif organic and irr == "flood":
        sust_prac = 70.0
    elif irr == "drip":
        sust_prac = 80.0
    elif irr == "sprinkler":
        sust_prac = 70.0
    else:
        sust_prac = 50.0
        
    esg = (env_impact * 0.50) + (water_eff * 0.20) + (carbon_red * 0.20) + (sust_prac * 0.10)
    return round(esg, 2)

def calculate_trust_score(esg_score: float, sustainability_score: float) -> float:
    """Approved Model 3: Trust Score = (ESG + Sustainability) / 2"""
    return round((esg_score + sustainability_score) / 2.0, 2)

def calculate_climate_risk(soil_score: float, temp: float, rain: float, crop_type: str) -> str:
    """Approved Model 8: Climate Risk point-indexing evaluation."""
    risk_points = 0
    
    # Soil Risk
    if soil_score < 30:
        risk_points += 4
    elif soil_score < 50:
        risk_points += 2
        
    # Temperature Risk
    if temp >= 38:
        risk_points += 3
    elif temp >= 35:
        risk_points += 1
    elif temp < 10:
        risk_points += 2
        
    # Rainfall Risk
    if rain < 40:
        risk_points += 3
    elif rain < 60:
        risk_points += 1
    elif rain > 120:
        risk_points += 2
        
    # Crop Specific Water Stress
    crop = str(crop_type).strip().lower()
    if crop in ("rice", "sugarcane") and rain < 60:
        risk_points += 2
    elif crop == "cotton" and rain > 100:
        risk_points += 2
        
    if risk_points <= 2:
        return "Low"
    elif risk_points <= 5:
        return "Medium"
    else:
        return "High"

def calculate_ndvi_health(sustainability_score: float) -> str:
    """Estimate NDVI crop health classification based on sustainability score."""
    if sustainability_score >= 90:
        return "Excellent"
    elif sustainability_score >= 75:
        return "Healthy"
    elif sustainability_score >= 60:
        return "Moderate"
    return "Weak"

def calculate_carbon_all(data: dict) -> dict:
    """Centralized calculator returning all synchronized scores and metrics.
       Required inputs in data:
         - farm_size (float)
         - crop_type (str)
         - soil_score (float)
         - organic (bool)
         - state (str)
         - irrigation (str)
         - fertilizer_usage (str)
       Optional inputs in data:
         - temperature (float)
         - rainfall (float)
         - humidity (float)
    """
    farm_size = float(data.get("farm_size", 1.0))
    crop_type = str(data.get("crop_type", "Rice")).strip()
    soil_score = float(data.get("soil_score", 50.0))
    organic = bool(data.get("organic", False))
    state = str(data.get("state", "Karnataka")).strip()
    irrigation = str(data.get("irrigation", "Flood")).strip()
    fertilizer = str(data.get("fertilizer_usage", "Medium")).strip()
    
    # Weather integration
    user_temp = data.get("temperature")
    user_rain = data.get("rainfall")
    user_hum = data.get("humidity")
    
    fallback_w = {
        "temperature": float(user_temp) if user_temp is not None else 25.0,
        "humidity": float(user_hum) if user_hum is not None else 60.0,
        "rainfall": float(user_rain) if user_rain is not None else 0.0,
    }
    
    city = state_to_city(state)
    weather = get_weather(city, fallback=fallback_w)
    
    temp = weather["temperature"]
    rain = weather["rainfall"]
    hum = weather["humidity"]
    w_source = "Live API" if weather.get("source") == "live" else "User-Provided"
    
    # Calculate scores
    sust_score = calculate_sustainability_score(soil_score, organic, irrigation, fertilizer)
    esg_score = calculate_esg_score(soil_score, organic, irrigation, fertilizer)
    trust_score = calculate_trust_score(esg_score, sust_score)
    climate_risk = calculate_climate_risk(soil_score, temp, rain, crop_type)
    ndvi_health = calculate_ndvi_health(sust_score)
    
    # 4. Carbon Credits Calculation
    # Crop Factors
    crop_lower = crop_type.lower()
    crop_factors = {"rice": 1.2, "sugarcane": 2.0, "millet": 1.8, "cotton": 1.0}
    c_factor = crop_factors.get(crop_lower, 1.2)
    
    # Organic Factor
    o_factor = 1.3 if organic else 1.0
    
    # Irrigation Factor
    irr_factors = {"drip": 1.4, "sprinkler": 1.2, "flood": 1.0}
    i_factor = irr_factors.get(irrigation.lower(), 1.0)
    
    # Fertilizer Factor
    fert_factors = {"low": 1.3, "medium": 1.0, "high": 0.7}
    f_factor = fert_factors.get(fertilizer.lower(), 1.0)
    
    # Climate Factor
    clim_factor = 1.0
    if temp > 35:
        clim_factor -= 0.15
    elif temp < 15:
        clim_factor -= 0.10
        
    if rain < 50:
        clim_factor -= 0.20
    elif rain > 120:
        clim_factor -= 0.10
        
    if hum > 80 or hum < 30:
        clim_factor -= 0.05
        
    # Optimal weather bonus
    if 20 <= temp <= 30 and 60 <= rain <= 100:
        clim_factor += 0.10
        
    clim_factor = max(0.5, min(1.3, clim_factor))
    
    # Final credits calculation
    carbon_credits = round(farm_size * c_factor * (soil_score / 100.0) * o_factor * i_factor * f_factor * clim_factor, 2)
    co2_offset = round(carbon_credits * 0.35, 2)
    
    # Pricing
    rate = get_market_rate()
    market_value = round(carbon_credits * rate, 2)
    yearly_projection = market_value
    
    # Formatting Formula Breakdown for Transparency
    breakdown = (
        f"Credits = Size({farm_size}) × CropFactor({c_factor}) × SoilHealth({soil_score}/100) × "
        f"OrganicFactor({o_factor}) × IrrigationFactor({i_factor}) × FertilizerFactor({f_factor}) × "
        f"ClimateFactor({clim_factor:.2f})"
    )
    
    return {
        "carbon_credits": carbon_credits,
        "co2_offset": co2_offset,
        "esg_score": esg_score,
        "sustainability_score": sust_score,
        "trust_score": trust_score,
        "climate_risk": climate_risk,
        "ndvi_health": ndvi_health,
        "yearly_projection": yearly_projection,
        "market_value": market_value,
        "market_rate": rate,
        "temperature": temp,
        "rainfall": rain,
        "humidity": hum,
        "weather_source": w_source,
        "formula_breakdown": breakdown,
        "inputs": {
            "farm_size": farm_size,
            "crop_type": crop_type,
            "soil_score": soil_score,
            "organic": organic,
            "state": state,
            "irrigation": irrigation,
            "fertilizer_usage": fertilizer,
            "temperature": temp,
            "rainfall": rain,
            "humidity": hum,
        }
    }