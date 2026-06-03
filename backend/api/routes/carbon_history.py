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

                "soil_score":
                report.soil_score,

                "carbon_credits":
                report.carbon_credits,

                "co2_offset":
                report.co2_offset,

                "esg_score":
                report.esg_score,

                "sustainability_score":
                report.sustainability_score,

                "climate_risk":
                report.climate_risk,

                "verification_status":
                report.verification_status,

                "carbon_credit_potential":
                report.carbon_credit_potential,

                "market_rate":
                report.market_rate,

                "yearly_projection":
                report.yearly_projection
            })

        return result

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        db.close()
