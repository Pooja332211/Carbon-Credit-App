from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String

from db import Base


class Farmer(Base):

    __tablename__ = "farmers"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String,
        nullable=False
    )

    email = Column(
        String,
        unique=True,
        nullable=False
    )

    password = Column(
        String,
        nullable=False
    )

    state = Column(
        String,
        nullable=True
    )

    farm_type = Column(
        String,
        nullable=True
    )