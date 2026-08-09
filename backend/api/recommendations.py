from fastapi import APIRouter
from pydantic import BaseModel
from services.carbon_engine import calculate_carbon_all

router = APIRouter()


class RecommendationRequest(BaseModel):
    crop_type: str
    soil_score: float
    farm_size: float
    organic: bool
    temperature: float = 32
    rainfall: float = 60
    state: str = "Karnataka"
    irrigation: str = "flood"
    fertilizer_usage: str = "medium"


@router.post("/")
def recommendations(data: RecommendationRequest):
    input_data = data.dict()
    # Respect the values sent by the frontend instead of hardcoding
    # input_data["irrigation"] = data.irrigation
    # input_data["fertilizer_usage"] = data.fertilizer_usage
    
    # central calculations
    calc = calculate_carbon_all(input_data)
    
    recommendations_list = []
    carbon_improvement = 12
    crop = data.crop_type.lower()
    state = data.state.lower()
    
    if data.soil_score >= 85:
        recommendations_list.append("Excellent soil health detected. High carbon retention potential.")
    elif data.soil_score >= 70:
        recommendations_list.append("Soil condition is stable for sustainable farming.")
    else:
        recommendations_list.append("Improve organic compost and microbial activity to restore soil fertility.")
        
    if data.organic:
        carbon_improvement += 8
        recommendations_list.append("Organic farming increases carbon credit eligibility and ESG value.")
    else:
        recommendations_list.append("Reduce synthetic fertilizer dependency for better carbon scoring.")
        
    if crop == "rice":
        carbon_improvement += 12
        recommendations_list.append("Use alternate wetting and drying irrigation to reduce methane emissions in rice farming.")
    elif crop == "sugarcane":
        carbon_improvement += 10
        recommendations_list.append("Drip irrigation can significantly improve sustainability in sugarcane farming.")
    elif crop == "millet":
        recommendations_list.append("Millets are climate-resilient crops with strong sustainability performance.")
    elif crop == "cotton":
        recommendations_list.append("Integrated pest management recommended to reduce chemical emissions.")
    else:
        recommendations_list.append("Crop diversification can improve long-term carbon credit opportunities.")
        
    if calc["temperature"] >= 38:
        recommendations_list.append("Extreme temperature risk detected. Heat-resilient irrigation scheduling advised.")
        
    if calc["rainfall"] < 40:
        recommendations_list.append("Low rainfall detected. Water conservation methods strongly recommended.")
    elif calc["rainfall"] > 120:
        recommendations_list.append("High rainfall may affect soil stability and nutrient retention.")
        
    if data.farm_size >= 15:
        recommendations_list.append("Large farm eligible for bulk ESG and carbon marketplace programs.")
        
    if state == "karnataka":
        recommendations_list.append("Karnataka carbon farming initiatives and millet sustainability programs may improve subsidies.")
    elif state == "maharashtra":
        recommendations_list.append("Maharashtra drip irrigation incentives can improve carbon efficiency.")
    elif state == "punjab":
        recommendations_list.append("Crop residue management recommended to reduce stubble-burning emissions.")
        
    return {
        "crop_type": data.crop_type,
        "soil_score": data.soil_score,
        "farm_size": data.farm_size,
        "organic": data.organic,
        "temperature": calc["temperature"],
        "rainfall": calc["rainfall"],
        "state": data.state,
        "sustainability_score": calc["sustainability_score"],
        "esg_score": calc["esg_score"],
        "trust_score": calc["trust_score"],
        "carbon_improvement": carbon_improvement,
        "recommendations": recommendations_list,
        "weather_source": calc["weather_source"],
        "formula_breakdown": calc["formula_breakdown"]
    }