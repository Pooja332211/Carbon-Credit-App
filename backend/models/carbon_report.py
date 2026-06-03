from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float
from sqlalchemy import Boolean

from db import Base


class CarbonReport(Base):

    __tablename__ = "carbon_reports"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    crop_type = Column(
        String,
        nullable=False
    )

    state = Column(
        String,
        nullable=False
    )

    farm_size = Column(
        Float,
        nullable=False
    )

    soil_score = Column(
        Float,
        nullable=True
    )

    organic = Column(
        Boolean,
        default=False
    )

    irrigation = Column(
        String,
        nullable=True
    )

    fertilizer_usage = Column(
        String,
        nullable=True
    )

    carbon_credits = Column(
        Float,
        nullable=False
    )

    esg_score = Column(
        Float,
        nullable=False
    )

    sustainability_score = Column(
        Float,
        nullable=True
    )

    climate_risk = Column(
        String,
        nullable=False
    )

    ndvi_health = Column(
        String,
        nullable=True
    )

    trust_score = Column(
        Float,
        nullable=True
    )

    co2_offset = Column(
        Float,
        nullable=True
    )

    yearly_projection = Column(
        Float,
        nullable=False
    )

    status = Column(
        String,
        default="Generated"
    )