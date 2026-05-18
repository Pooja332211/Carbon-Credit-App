from fastapi import APIRouter

router = APIRouter()

@router.get('/carbon')
def carbon():
    return {
        "stored": 142,
        "emitted": 74,
        "credits": 14.8
    }