from fastapi import APIRouter

from db import SessionLocal

from models.carbon_report import CarbonReport

router = APIRouter()


@router.get("/")
def get_history():

    db = SessionLocal()

    try:

        reports = db.query(
            CarbonReport
        ).order_by(
            CarbonReport.id.desc()
        ).all()

        result = []

        for report in reports:

            result.append({

                "id":
                report.id,

                "crop_type":
                report.crop_type,

                "state":
                report.state,

                "farm_size":
                report.farm_size,

                "carbon_credits":
                report.carbon_credits,

                "esg_score":
                report.esg_score,

                "climate_risk":
                report.climate_risk,

                "yearly_projection":
                report.yearly_projection,

                "sustainability_score":
                report.sustainability_score,

                "ndvi_health":
                report.ndvi_health,

                "soil_score":
                report.soil_score
            })

        return result

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        db.close()