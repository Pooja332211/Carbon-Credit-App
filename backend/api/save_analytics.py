from fastapi import APIRouter

from pydantic import BaseModel

from db import SessionLocal

from models.analytics_history import (
    AnalyticsHistory,
)

router = APIRouter()


class SaveAnalyticsRequest(
    BaseModel
):

    crop_type: str

    farm_size: float

    soil_score: float

    sustainability_score: float

    carbon_credits: float

    ndvi_health: str

    climate_risk: str


@router.post("/")
def save_analytics(
    data: SaveAnalyticsRequest
):

    db = SessionLocal()

    try:

        analytics = AnalyticsHistory(

            crop_type=
            data.crop_type,

            farm_size=
            data.farm_size,

            soil_score=
            data.soil_score,

            sustainability_score=
            data.sustainability_score,

            carbon_credits=
            data.carbon_credits,

            ndvi_health=
            data.ndvi_health,

            climate_risk=
            data.climate_risk
        )

        db.add(analytics)

        db.commit()

        db.refresh(analytics)

        return {

            "message":
            "Analytics saved successfully",

            "analytics_id":
            analytics.id,

            "data": {

                "crop_type":
                analytics.crop_type,

                "farm_size":
                analytics.farm_size,

                "soil_score":
                analytics.soil_score,

                "sustainability_score":
                analytics.sustainability_score,

                "carbon_credits":
                analytics.carbon_credits,

                "ndvi_health":
                analytics.ndvi_health,

                "climate_risk":
                analytics.climate_risk
            }
        }

    except Exception as e:

        db.rollback()

        return {
            "error": str(e)
        }

    finally:

        db.close()