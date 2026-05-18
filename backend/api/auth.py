from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from core.database import get_db

from core.security import hash_password

from core.auth import create_access_token

from models.farmer import Farmer

router = APIRouter()


class RegisterRequest(BaseModel):

    name: str

    location: str

    crop_type: str

    farm_size: float

    soil_score: float

    password: str


@router.post("/register")
def register_farmer(
    data: RegisterRequest,
    db: Session = Depends(get_db)
):

    try:

        hashed_password = hash_password(
            data.password
        )

        farmer = Farmer(

            name=data.name,

            location=data.location,

            crop_type=data.crop_type,

            farm_size=data.farm_size,

            soil_score=data.soil_score,

            sustainability_score=85,

            password=hashed_password
        )

        db.add(farmer)

        db.commit()

        db.refresh(farmer)

        token = create_access_token({
            "farmer_id": farmer.id
        })

        return {
            "message": "Farmer registered",
            "token": token
        }

    except Exception as e:

        return {
            "error": str(e)
        }