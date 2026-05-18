from fastapi import APIRouter

from sqlalchemy import func

from db import SessionLocal

from models.carbon_report import CarbonReport

router = APIRouter()


@router.get("/")
def analytics_summary():

    db = SessionLocal()

    try:

        total_reports = db.query(
            CarbonReport
        ).count()

        if total_reports == 0:

            return {

                "total_reports": 0,

                "total_carbon_credits": 0,

                "average_esg_score": 0,

                "total_yearly_projection": 0
            }

        total_carbon_credits = db.query(
            func.sum(
                CarbonReport.carbon_credits
            )
        ).scalar()

        average_esg_score = db.query(
            func.avg(
                CarbonReport.esg_score
            )
        ).scalar()

        total_yearly_projection = db.query(
            func.sum(
                CarbonReport.yearly_projection
            )
        ).scalar()

        return {

            "total_reports":
            total_reports,

            "total_carbon_credits":
            round(
                total_carbon_credits,
                2
            ),

            "average_esg_score":
            round(
                average_esg_score,
                2
            ),

            "total_yearly_projection":
            round(
                total_yearly_projection,
                2
            ),
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        db.close()