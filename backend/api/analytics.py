from fastapi import APIRouter
from pydantic import BaseModel
from services.carbon_engine import calculate_carbon_all

router = APIRouter()


class AnalyticsRequest(BaseModel):
    crop_type: str
    farm_size: float
    soil_score: float
    organic: bool
    rainfall: float = 60
    temperature: float = 30
    irrigation: str = "drip"
    fertilizer_usage: str = "low"


@router.post("/")
def analytics(data: AnalyticsRequest):
    # central calculations
    calc = calculate_carbon_all(data.dict())
    
    carbon_potential = "High" if calc["carbon_credits"] > 50 else ("Medium" if calc["carbon_credits"] > 25 else "Low")
    
    recommendations = []
    if data.soil_score >= 85:
        recommendations.append("Excellent soil health supports strong carbon sequestration.")
    elif data.soil_score >= 70:
        recommendations.append("Moderate sustainability performance detected.")
    else:
        recommendations.append("Low soil quality detected. Organic restoration recommended.")
        
    if data.organic:
        recommendations.append("Organic farming improves ESG and carbon marketplace value.")
    else:
        recommendations.append("Reduce synthetic chemical dependency for better sustainability.")
        
    if data.irrigation.lower() == "drip":
        recommendations.append("Drip irrigation improves water efficiency and carbon optimization.")
    elif data.irrigation.lower() == "flood":
        recommendations.append("Flood irrigation increases methane and water waste.")
        
    if data.fertilizer_usage.lower() == "low":
        recommendations.append("Low fertilizer dependency supports regenerative farming.")
    else:
        recommendations.append("Balanced fertilizer optimization recommended.")
        
    return {
        "crop_type": data.crop_type,
        "farm_size": data.farm_size,
        "soil_score": data.soil_score,
        "organic": data.organic,
        "temperature": calc["temperature"],
        "rainfall": calc["rainfall"],
        "irrigation": data.irrigation,
        "fertilizer_usage": data.fertilizer_usage,
        "sustainability_score": calc["sustainability_score"],
        "esg_score": calc["esg_score"],
        "trust_score": calc["trust_score"],
        "carbon_potential": carbon_potential,
        "estimated_carbon_credits": calc["carbon_credits"],
        "co2_offset": calc["co2_offset"],
        "yearly_projection": calc["yearly_projection"],
        "ndvi_health": calc["ndvi_health"],
        "climate_risk": calc["climate_risk"],
        "weather_source": calc["weather_source"],
        "formula_breakdown": calc["formula_breakdown"],
        "recommendations": recommendations,
    }