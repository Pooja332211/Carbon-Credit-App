from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float

from db import Base


class Marketplace(Base):

    __tablename__ = "marketplace"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    project = Column(
        String,
        nullable=False
    )

    category = Column(
        String,
        nullable=False
    )

    roi = Column(
        String,
        nullable=False
    )

    impact = Column(
        String,
        nullable=False
    )

    price = Column(
        Float,
        nullable=False
    )