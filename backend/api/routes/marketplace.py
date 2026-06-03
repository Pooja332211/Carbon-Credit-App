from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def marketplace():

    return [
        {
            "buyer": "GreenEarth Industries",
            "crop_type": "Rice",
            "state": "Karnataka",
            "carbon_credits": 2400,
            "market_rate": 980,
            "co2_offset": "15 Tons",
            "esg_score": 85,
            "trust_score": 92,
            "verification_status": "VERIFIED",
        },
        {
            "buyer": "EcoFuture Energy",
            "crop_type": "Millets",
            "state": "Maharashtra",
            "carbon_credits": 5000,
            "market_rate": 1120,
            "co2_offset": "25.5 Tons",
            "esg_score": 88,
            "trust_score": 95,
            "verification_status": "VERIFIED",
        }
    ]
