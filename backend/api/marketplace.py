from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def marketplace():

    return [
        {
            "buyer": "GreenEarth Industries",
            "credits": 2400,
            "price": 980
        },
        {
            "buyer": "EcoFuture Energy",
            "credits": 5000,
            "price": 1120
        }
    ]