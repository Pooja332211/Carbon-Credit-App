from reportlab.pdfgen import canvas


def generate_pdf_report(
    farmer_name,
    sustainability_score,
    earnings,
):

    file_name = (
        f"{farmer_name}_report.pdf"
    )

    c = canvas.Canvas(file_name)

    c.setFont(
        "Helvetica-Bold",
        20
    )

    c.drawString(
        100,
        800,
        "ARKASHINE ESG REPORT"
    )

    c.setFont(
        "Helvetica",
        14
    )

    c.drawString(
        100,
        740,
        f"Farmer: {farmer_name}"
    )

    c.drawString(
        100,
        700,
        f"Sustainability Score: {sustainability_score}"
    )

    c.drawString(
        100,
        660,
        f"Estimated Earnings: ₹{earnings}"
    )

    c.drawString(
        100,
        600,
        "Climate Intelligence Verified"
    )

    c.save()

    return file_name