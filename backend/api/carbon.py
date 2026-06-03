from fastapi import APIRouter
from pydantic import BaseModel
from db import SessionLocal
from models.carbon_report import CarbonReport
from services.carbon_engine import calculate_carbon_all

router = APIRouter()


class CarbonRequest(BaseModel):
    crop_type: str
    farm_size: float
    soil_score: float
    organic: bool
    state: str
    irrigation: str
    fertilizer_usage: str
    temperature: float = None
    rainfall: float = None
    humidity: float = None


@router.post("/calculate")
def calculate(request: CarbonRequest):
    db = SessionLocal()
    try:
        # central calculations
        calc = calculate_carbon_all(request.dict())
        
        report = CarbonReport(
            crop_type=request.crop_type,
            state=request.state,
            farm_size=request.farm_size,
            soil_score=request.soil_score,
            organic=request.organic,
            irrigation=request.irrigation,
            fertilizer_usage=request.fertilizer_usage,
            carbon_credits=calc["carbon_credits"],
            esg_score=calc["esg_score"],
            sustainability_score=calc["sustainability_score"],
            trust_score=calc["trust_score"],
            co2_offset=calc["co2_offset"],
            climate_risk=calc["climate_risk"],
            ndvi_health=calc["ndvi_health"],
            yearly_projection=calc["yearly_projection"]
        )

        db.add(report)
        db.commit()
        db.refresh(report)

        return {
            "message": "Carbon report saved",
            "data": calc
        }

    except Exception as e:
        db.rollback()
        return {"error": str(e)}

    finally:
        db.close()