"""
api/routes/pdf.py
──────────────────
Endpoint to generate PDF reports for the Carbon Credit platform.
"""
from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import Response
from core.auth import get_current_user
from db import get_report_by_id
from fpdf import FPDF
from core.logger import get_logger
import io

log = get_logger("api.pdf")
router = APIRouter()

class ReportPDF(FPDF):
    def header(self):
        self.set_font("helvetica", "B", 18)
        self.set_text_color(22, 101, 52) # Dark green
        self.cell(0, 10, "Smart Agriculture Carbon Report", border=False, align="C", new_x="LMARGIN", new_y="NEXT")
        self.set_font("helvetica", "I", 12)
        self.set_text_color(100, 100, 100)
        self.cell(0, 10, "Sustainable Farming & Carbon Income", border=False, align="C", new_x="LMARGIN", new_y="NEXT")
        self.ln(10)

    def footer(self):
        self.set_y(-15)
        self.set_font("helvetica", "I", 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f"Page {self.page_no()}", align="C")

@router.get(
    "/report/{report_id}/pdf",
    summary="Download PDF Report",
    tags=["PDF"]
)
async def download_report_pdf(report_id: int, current_user: dict = Depends(get_current_user)):
    report = get_report_by_id(report_id)
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    if report["farmer_id"] != current_user["id"]:
        raise HTTPException(status_code=403, detail="Not authorized to view this report")
        
    try:
        pdf = ReportPDF()
        pdf.add_page()
        
        # Section 1: Farmer Details
        pdf.set_font("helvetica", "B", 14)
        pdf.set_text_color(0, 0, 0)
        pdf.cell(0, 10, "Farmer & Farm Details", new_x="LMARGIN", new_y="NEXT")
        pdf.set_font("helvetica", "", 12)
        pdf.cell(0, 8, f"Name: {report.get('farmer', 'Unknown')}", new_x="LMARGIN", new_y="NEXT")
        pdf.cell(0, 8, f"Location: {report.get('location', 'Unknown')}", new_x="LMARGIN", new_y="NEXT")
        pdf.cell(0, 8, f"Crop Type: {report.get('crop_type', 'Unknown').capitalize()}", new_x="LMARGIN", new_y="NEXT")
        pdf.cell(0, 8, f"Farming Type: {report.get('farming_type', 'Unknown').capitalize()}", new_x="LMARGIN", new_y="NEXT")
        pdf.cell(0, 8, f"Area: {report.get('area_ha', 0)} hectares", new_x="LMARGIN", new_y="NEXT")
        pdf.ln(5)
        
        # Section 2: Carbon Analysis
        pdf.set_font("helvetica", "B", 14)
        pdf.cell(0, 10, "Carbon Emissions & Credits", new_x="LMARGIN", new_y="NEXT")
        pdf.set_font("helvetica", "", 12)
        pdf.cell(0, 8, f"Baseline Emissions: {report.get('baseline_emissions', 0):.2f} kg CO2e", new_x="LMARGIN", new_y="NEXT")
        pdf.cell(0, 8, f"Current Emissions: {report.get('current_emissions', 0):.2f} kg CO2e", new_x="LMARGIN", new_y="NEXT")
        pdf.cell(0, 8, f"Emission Reduction: {report.get('emission_reduction_pct', 0)}%", new_x="LMARGIN", new_y="NEXT")
        pdf.cell(0, 8, f"Carbon Credits Earned: {report.get('carbon_credits', 0)} ICU", new_x="LMARGIN", new_y="NEXT")
        pdf.cell(0, 8, f"Estimated Carbon Income: ₹{report.get('carbon_income', 0)}", new_x="LMARGIN", new_y="NEXT")
        pdf.ln(5)
        
        # Section 3: Soil Health
        pdf.set_font("helvetica", "B", 14)
        pdf.cell(0, 10, "Soil Health Summary", new_x="LMARGIN", new_y="NEXT")
        pdf.set_font("helvetica", "", 12)
        pdf.cell(0, 8, f"Soil Score: {report.get('soil_score', 0)} / 100", new_x="LMARGIN", new_y="NEXT")
        pdf.ln(5)
        
        # Section 4: AI Recommendations
        pdf.set_font("helvetica", "B", 14)
        pdf.cell(0, 10, "AI Recommendations", new_x="LMARGIN", new_y="NEXT")
        pdf.set_font("helvetica", "", 12)
        recs = report.get("recommendations", [])
        if recs:
            for rec in recs:
                # Use multi_cell for long recommendations
                pdf.multi_cell(0, 8, f"• {rec}", new_x="LMARGIN", new_y="NEXT")
        else:
            pdf.cell(0, 8, "No specific recommendations at this time.", new_x="LMARGIN", new_y="NEXT")
            
        pdf_bytes = pdf.output()
        
        headers = {
            "Content-Disposition": f"attachment; filename=carbon_report_{report_id}.pdf"
        }
        return Response(content=bytes(pdf_bytes), media_type="application/pdf", headers=headers)
        
    except Exception as exc:
        log.error("Failed to generate PDF: %s", exc)
        raise HTTPException(status_code=500, detail="Failed to generate PDF report")
