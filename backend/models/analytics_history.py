from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float

from db import Base


class AnalyticsHistory(Base):

    __tablename__ = "analytics_history"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    crop_type = Column(
        String,
        nullable=False
    )

    farm_size = Column(
        Float,
        nullable=False
    )

    soil_score = Column(
        Float,
        nullable=False
    )

    sustainability_score = Column(
        Float,
        nullable=False
    )

    carbon_credits = Column(
        Float,
        nullable=False
    )

    ndvi_health = Column(
        String,
        nullable=False
    )

    climate_risk = Column(
        String,
        nullable=False
    )