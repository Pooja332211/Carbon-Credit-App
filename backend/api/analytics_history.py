from fastapi import APIRouter

from db import SessionLocal

from models.analytics_history import (
    AnalyticsHistory,
)

router = APIRouter()


@router.get("/")
def get_history():

    db = SessionLocal()

    try:

        history = db.query(
            AnalyticsHistory
        ).order_by(
            AnalyticsHistory.id.desc()
        ).all()

        result = []

        for item in history:

            result.append({

                "id":
                item.id,

                "crop_type":
                item.crop_type,

                "farm_size":
                item.farm_size,

                "soil_score":
                item.soil_score,

                "sustainability_score":
                item.sustainability_score,

                "carbon_credits":
                item.carbon_credits,

                "ndvi_health":
                item.ndvi_health,

                "climate_risk":
                item.climate_risk
            })

        return result

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        db.close()