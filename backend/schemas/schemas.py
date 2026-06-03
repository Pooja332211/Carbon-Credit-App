from pydantic import BaseModel
from typing import List

class FieldInput(BaseModel):
    ph: float
    ec: float
    organic_carbon: float
    nitrogen: float
    phosphorus: float
    potassium: float
    moisture: float
    temperature: float
    crop_type: str
    fertilizer_used: str
    irrigation_type: str

class ReportResponse(BaseModel):
    soil_health: int
    soil_carbon: float
    carbon_credits: float
    co2_emission: float
    sustainability_score: int
    estimated_income: int
    recommendations: List[str]