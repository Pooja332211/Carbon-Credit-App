export const BASE_URL =
  "http://10.129.122.163:8000";

export function buildPdfReportUrl(report: any) {
  const params = new URLSearchParams();
  const co2Offset = String(report.co2_offset ?? "0")
    .replace(/[^0-9.-]/g, "");

  params.append(
    "farmer_name",
    report.farmer_name || "Arkashine Climate Partner"
  );
  params.append("crop_type", report.crop_type || "Crop");
  params.append("state", report.state || "Unknown");
  params.append("soil_score", String(report.soil_score ?? 0));
  params.append(
    "carbon_credits",
    String(report.carbon_credits ?? 0)
  );
  params.append("esg_score", String(report.esg_score ?? 0));
  params.append(
    "sustainability_score",
    String(report.sustainability_score ?? report.esg_score ?? 0)
  );
  params.append(
    "yearly_projection",
    String(report.yearly_projection ?? report.total_yearly_projection ?? 0)
  );
  params.append("co2_offset", co2Offset || "0");
  params.append(
    "verification_status",
    report.verification_status || "AI VERIFIED"
  );
  params.append(
    "carbon_credit_potential",
    report.carbon_credit_potential || "Medium"
  );
  if (Array.isArray(report.recommendations)) {
    params.append("recommendations", report.recommendations.join("|"));
  }

  return `${BASE_URL}/pdf-report/?${params.toString()}`;
}

// ==============================
// ANALYSIS
// ==============================

export async function analyzeFarm(data: any) {

  console.log("API URL");

  console.log(`${BASE_URL}/recommendations/`);

  const response = await fetch(
    `${BASE_URL}/recommendations/`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  console.log("STATUS");

  console.log(response.status);

  const result = await response.json();

  console.log("RESULT");

  console.log(result);

  return result;
}

// ==============================
// MARKETPLACE
// ==============================

export async function getMarketplace() {

  const response =
    await fetch(

      `${BASE_URL}/marketplace/`
    );

  return response.json();
}

// ==============================
// ANALYTICS HISTORY
// ==============================

export async function getAnalyticsHistory() {

  const response =
    await fetch(

      `${BASE_URL}/analytics-history/`
    );

  return response.json();
}

// ==============================
// CARBON HISTORY
// ==============================

export async function getCarbonHistory() {

  const response =
    await fetch(

      `${BASE_URL}/carbon-history/`
    );

  return response.json();
}

// ==============================
// ANALYTICS SUMMARY
// ==============================

export async function getAnalyticsSummary() {

  const response =
    await fetch(

      `${BASE_URL}/analytics-summary/`
    );

  return response.json();
}

// ==============================
// LIVE WEATHER
// ==============================

export async function getWeather(
  city = "Bangalore"
) {

  const response =
    await fetch(

      `${BASE_URL}/live-weather/${city}`
    );

  return response.json();
}


// ==============================
// CARBON ESTIMATOR & ASSESSMENT
// ==============================

export async function calculateCarbon(data: any) {
  const response = await fetch(
    `${BASE_URL}/carbon/calculate`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(data),
    }
  );
  return response.json();
}
