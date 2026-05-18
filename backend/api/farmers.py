from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from core.database import get_db

from models.farmer import Farmer

router = APIRouter()


@router.get("/")
def get_farmers(
    db: Session = Depends(get_db)
):

    farmers = db.query(
        Farmer
    ).all()

    return farmers