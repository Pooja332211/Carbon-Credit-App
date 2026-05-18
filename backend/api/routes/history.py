from fastapi import APIRouter

from db import SessionLocal

from models.carbon_report import CarbonReport

router = APIRouter()


@router.get("/history")
def history():

    db = SessionLocal()

    try:

        reports = db.query(
            CarbonReport
        ).order_by(
            CarbonReport.id.desc()
        ).all()

        return reports

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        db.close()