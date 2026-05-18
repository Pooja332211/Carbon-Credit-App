from fastapi import APIRouter

from pydantic import BaseModel

from db import SessionLocal

from models.carbon_report import CarbonReport

router = APIRouter()


class CarbonRequest(BaseModel):

    crop_type: str

    farm_size: float

    soil_score: float

    organic: bool

    state: str

    irrigation: str

    fertilizer_usage: str


@router.post("/calculate")
def calculate(
    request: CarbonRequest
):

    carbon_credits = round(
        (
            request.farm_size
            * request.soil_score
        ) / 14.67,
        2
    )

    esg_score = min(
        100,
        int(
            request.soil_score
            + 12
        )
    )

    yearly_projection = int(
        carbon_credits * 1400
    )

    climate_risk = "Low"

    db = SessionLocal()

    try:

        report = CarbonReport(

            crop_type=
            request.crop_type,

            state=
            request.state,

            farm_size=
            request.farm_size,

            carbon_credits=
            carbon_credits,

            esg_score=
            esg_score,

            climate_risk=
            climate_risk,

            yearly_projection=
            yearly_projection
        )

        db.add(report)

        db.commit()

        db.refresh(report)

        return {

            "message":
            "Carbon report saved",

            "data": {

                "carbon_credits":
                carbon_credits,

                "esg_score":
                esg_score,

                "climate_risk":
                climate_risk,

                "yearly_projection":
                yearly_projection
            }
        }

    except Exception as e:

        db.rollback()

        return {
            "error": str(e)
        }

    finally:

        db.close()