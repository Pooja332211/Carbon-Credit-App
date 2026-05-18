"""
models/response_models.py
──────────────────────────
Pydantic v2 response schemas for the Smart Agriculture carbon credit API.
"""
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class CarbonAnalysis(BaseModel):
    baseline_emissions: float = Field(..., description="Baseline CO₂e emissions in kg")
    current_emissions: float = Field(..., description="Current emissions after farming-type reduction in kg")
    sequestration_bonus: float = Field(..., description="Carbon sequestration bonus in kg")
    carbon_credits: float = Field(..., description="Carbon credits earned")
    carbon_income: float = Field(..., description="Estimated carbon income in ₹")
    emission_reduction_percent: float = Field(..., description="Emission reduction percentage from farming type")


class SoilSummary(BaseModel):
    overall_score: float = Field(..., description="Soil health score from 0 to 100")


class Wallet(BaseModel):
    total_credits: float = Field(..., description="Total carbon credits in the wallet")
    total_income: float = Field(..., description="Total carbon income in ₹")
    season_credits: float = Field(..., description="Seasonal carbon credits")
    credit_history: List[Dict[str, Any]] = Field(..., description="Credit history entries")


class Report(BaseModel):
    carbon_analysis: CarbonAnalysis
    soil_summary: SoilSummary
    recommendations: List[str]
    wallet: Wallet


class ReportResponse(BaseModel):
    report: Report


class ErrorResponse(BaseModel):
    error: str
    detail: Optional[str] = None
    code: int = 500
