const BASE_URL =
  "http://10.129.122.163:8000";

// ==============================
// ANALYSIS
// ==============================

export async function analyzeFarm(
  data: any
) {

  const response =
    await fetch(

      `${BASE_URL}/recommendations/`,

      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body:
          JSON.stringify(data),
      }
    );

  return response.json();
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