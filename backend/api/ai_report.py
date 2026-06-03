from fastapi import APIRouter
from pydantic import BaseModel
from services.carbon_engine import calculate_carbon_all

router = APIRouter()


class ReportRequest(BaseModel):
    farmer_name: str
    crop_type: str
    farm_size: float
    soil_score: float
    organic: bool
    state: str
    rainfall: float = 60
    temperature: float = 30


@router.post("/")
def generate_report(data: ReportRequest):
    input_data = data.dict()
    input_data["irrigation"] = "flood"
    input_data["fertilizer_usage"] = "medium"
    
    # central calculations
    calc = calculate_carbon_all(input_data)
    
    recommendations = []
    if data.soil_score >= 85:
        recommendations.append("Excellent soil health detected with high carbon retention potential.")
    elif data.soil_score >= 70:
        recommendations.append("Moderate sustainability profile suitable for carbon optimization.")
    else:
        recommendations.append("Soil restoration and compost management strongly recommended.")
        
    if data.organic:
        recommendations.append("Organic farming increases ESG and carbon credit eligibility.")
    else:
        recommendations.append("Reducing synthetic fertilizer dependency can improve sustainability.")
        
    if calc["temperature"] >= 38:
        recommendations.append("Heat stress risk detected. Climate-smart irrigation advised.")
        
    if calc["rainfall"] < 40:
        recommendations.append("Low rainfall detected. Water conservation strategies recommended.")
    elif calc["rainfall"] > 120:
        recommendations.append("Heavy rainfall may affect soil nutrient retention.")
        
    if data.state.lower() == "karnataka":
        recommendations.append("Karnataka regenerative agriculture schemes may improve carbon incentives.")
    elif data.state.lower() == "maharashtra":
        recommendations.append("Drip irrigation subsidies available in Maharashtra can improve sustainability.")
    elif data.state.lower() == "punjab":
        recommendations.append("Crop residue management recommended to reduce emissions.")
        
    return {
        "farmer_name": data.farmer_name,
        "crop_type": data.crop_type,
        "farm_size": data.farm_size,
        "soil_score": data.soil_score,
        "organic": data.organic,
        "state": data.state,
        "temperature": calc["temperature"],
        "rainfall": calc["rainfall"],
        "humidity": calc["humidity"],
        "sustainability_score": calc["sustainability_score"],
        "esg_score": calc["esg_score"],
        "trust_score": calc["trust_score"],
        "carbon_credits": calc["carbon_credits"],
        "co2_offset": calc["co2_offset"],
        "yearly_income_projection": calc["yearly_projection"],
        "ndvi_health": calc["ndvi_health"],
        "climate_risk": calc["climate_risk"],
        "weather_source": calc["weather_source"],
        "formula_breakdown": calc["formula_breakdown"],
        "report_status": "Generated Successfully",
        "recommendations": recommendations,
    }