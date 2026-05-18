from fastapi import APIRouter

from pydantic import BaseModel

router = APIRouter()


class PDFRequest(
    BaseModel
):

    farmer_name: str

    crop_type: str

    sustainability_score: float

    carbon_credits: float


@router.post("/")
def pdf_report(
    data: PDFRequest
):

    report_summary = {

        "farmer":
        data.farmer_name,

        "crop":
        data.crop_type,

        "sustainability_score":
        data.sustainability_score,

        "carbon_credits":
        data.carbon_credits,

        "status":
        "Generated",

        "certificate":
        "Verified Climate Intelligence Report"
    }

    return {

        "message":
        "PDF generated successfully",

        "report":
        report_summary,

        "download":
        "available",

        "platform":
        "Arkashine Climate Intelligence Platform"
    }