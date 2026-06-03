from fastapi import APIRouter
from services.carbon_engine import get_market_rate

router = APIRouter()


@router.get("/")
def marketplace():
    rate = get_market_rate()
    return [
        {
            "buyer": "GreenEarth Industries",
            "crop_type": "Rice",
            "state": "Karnataka",
            "carbon_credits": 2400,
            "market_rate": rate,
            "estimated_income": int(2400 * rate),
            "co2_offset": f"{int(2400 * 0.35)} Tons",
            "esg_score": 85,
            "trust_score": 92,
            "verification_status": "VERIFIED",
        },
        {
            "buyer": "EcoFuture Energy",
            "crop_type": "Millet",
            "state": "Maharashtra",
            "carbon_credits": 5000,
            "market_rate": rate,
            "estimated_income": int(5000 * rate),
            "co2_offset": f"{int(5000 * 0.35)} Tons",
            "esg_score": 88,
            "trust_score": 95,
            "verification_status": "VERIFIED",
        }
    ]