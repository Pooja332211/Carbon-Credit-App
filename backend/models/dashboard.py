from datetime import datetime

from sqlalchemy import Column
from sqlalchemy import DateTime
from sqlalchemy import Float
from sqlalchemy import Integer
from sqlalchemy import String

from db import Base


class DashboardMetric(Base):
    __tablename__ = "dashboard_metrics"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    soil_health = Column(
        Float,
        nullable=False,
        default=0.0,
    )

    carbon_credits = Column(
        Float,
        nullable=False,
        default=0.0,
    )

    co2_emission = Column(
        Float,
        nullable=False,
        default=0.0,
    )

    sustainability_score = Column(
        Float,
        nullable=False,
        default=0.0,
    )

    estimated_income = Column(
        Float,
        nullable=False,
        default=0.0,
    )

    status = Column(
        String,
        nullable=False,
        default="updated",
    )

    created_at = Column(
        DateTime,
        nullable=False,
        default=datetime.utcnow,
    )
