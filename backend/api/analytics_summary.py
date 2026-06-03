from fastapi import APIRouter
from sqlalchemy import func
from db import SessionLocal
from models.carbon_report import CarbonReport

router = APIRouter()


@router.get("/")
def analytics_summary():
    db = SessionLocal()
    try:
        total_reports = db.query(CarbonReport).count()
        if total_reports == 0:
            return {
                "total_reports": 0,
                "total_carbon_credits": 0,
                "average_esg_score": 0,
                "average_sustainability_score": 0,
                "average_trust_score": 0,
                "total_yearly_projection": 0,
                "co2_offset": "0.0 Tons",
                "sustainability_duration": 0.0,
                "verification_status": "N/A"
            }

        total_carbon_credits = db.query(func.sum(CarbonReport.carbon_credits)).scalar() or 0.0
        average_esg_score = db.query(func.avg(CarbonReport.esg_score)).scalar() or 0.0
        average_sust_score = db.query(func.avg(CarbonReport.sustainability_score)).scalar() or 0.0
        average_trust_score = db.query(func.avg(CarbonReport.trust_score)).scalar() or 0.0
        total_yearly_projection = db.query(func.sum(CarbonReport.yearly_projection)).scalar() or 0.0

        co2_offset_value = round(total_carbon_credits * 0.35, 2)
        sustainability_duration_value = round(average_esg_score / 18.2, 1)

        verification_status = "ESG VERIFIED" if average_esg_score >= 90 else "AI VERIFIED"

        return {
            "total_reports": total_reports,
            "total_carbon_credits": round(total_carbon_credits, 2),
            "average_esg_score": round(average_esg_score, 2),
            "average_sustainability_score": round(average_sust_score, 2),
            "average_trust_score": round(average_trust_score, 2),
            "total_yearly_projection": round(total_yearly_projection, 2),
            "co2_offset": f"{co2_offset_value} Tons",
            "sustainability_duration": sustainability_duration_value,
            "verification_status": verification_status
        }
    except Exception as e:
        return {"error": str(e)}
    finally:
        db.close()