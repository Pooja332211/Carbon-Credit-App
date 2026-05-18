from fastapi import APIRouter

router = APIRouter()

@router.get('/recommendations')
def recommendations():
    return {
        "recommendations": [
            "Use drip irrigation",
            "Reduce nitrogen fertilizer",
            "Add compost"
        ]
    }