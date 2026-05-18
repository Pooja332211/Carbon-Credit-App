from fastapi import APIRouter

router = APIRouter()

latest_report = {
    "soil_health": 0,
    "carbon_credits": 0,
    "co2_emission": 0,
    "sustainability_score": 0,
    "estimated_income": 0,
    "carbon_income": 0,
    "farming_mode": "chemical",
}


@router.get("/dashboard")
def dashboard():

    return latest_report


@router.post("/dashboard/update")
def update_dashboard(data: dict):

    global latest_report

    latest_report = data

    return {
        "message":
        "Dashboard updated"
    }