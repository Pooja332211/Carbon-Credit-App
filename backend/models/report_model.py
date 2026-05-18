from sqlalchemy import Column
from sqlalchemy import Float
from sqlalchemy import Integer

from db import Base


class Report(Base):
    __tablename__ = "reports"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    soil_health = Column(Float)

    carbon_credits = Column(Float)

    co2_emission = Column(Float)

    sustainability_score = Column(Float)