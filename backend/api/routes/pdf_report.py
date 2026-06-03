from fastapi import APIRouter
from fastapi import HTTPException
from fastapi import Query
from fastapi.responses import Response

from services.pdf_service import build_pdf_report

router = APIRouter()


def _parse_float(value: float | str) -> float:
    if isinstance(value, (int, float)):
        return float(value)

    cleaned = "".join(
        char for char in value if char.isdigit() or char in ".-"
    )
    return float(cleaned or 0.0)


@router.get("/")
def pdf_report(
    farmer_name: str = Query("Arkashine Climate Partner"),
    crop_type: str = Query("Crop"),
    state: str = Query("Unknown"),
    soil_score: float = Query(0.0),
    carbon_credits: float = Query(0.0),
    esg_score: float = Query(0.0),
    sustainability_score: float = Query(0.0),
    co2_offset: str = Query("0.0"),
    yearly_projection: float = Query(0.0),
    verification_status: str = Query("AI VERIFIED"),
    carbon_credit_potential: str = Query("Medium"),
    recommendations: str = Query(""),
):
    try:
        recommendations_list = [
            item.strip()
            for item in recommendations.split("|")
            if item.strip()
        ]

        pdf_bytes = build_pdf_report(
            farmer_name=farmer_name,
            crop_type=crop_type,
            state=state,
            soil_score=soil_score,
            carbon_credits=carbon_credits,
            esg_score=esg_score,
            sustainability_score=sustainability_score,
            co2_offset=_parse_float(co2_offset),
            yearly_projection=yearly_projection,
            verification_status=verification_status,
            carbon_credit_potential=carbon_credit_potential,
            recommendations=recommendations_list,
        )

        headers = {
            "Content-Disposition": "attachment; filename=arkashine_carbon_report.pdf"
        }

        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers=headers,
        )
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate PDF report: {exc}",
        )
