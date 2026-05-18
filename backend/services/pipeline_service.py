import traceback

from core.logger import get_logger
from core.config import get_settings

from ml.model_pipeline import predict_sample
from ml.yield_model import predict_yield, future_yield_trend

from services.weather_service import (
    get_weather,
    build_weather_insight,
)

from services.carbon_service import (
    build_wallet,
    calculate_baseline_emissions,
    calculate_carbon_credits,
    calculate_carbon_income,
    calculate_current_emissions,
    calculate_sequestration_bonus,
    calculate_soil_score,
    generate_recommendations,
    get_reduction_percent,
)

from services.xai_service import (
    generate_explanation,
    calculate_factor_impact,
)

from services.risk_service import analyse_risk

from db import save_report, log_audit

settings = get_settings()
log = get_logger("pipeline")

CROP_PRICES = {
    "rice": 10000,
    "wheat": 8000,
    "maize": 9000,
    "cotton": 12000,
    "sugarcane": 6000,
}

DEFAULTS = {
    "soil_ph": 6.5,
    "soil_organic_carbon": 1.5,
    "nitrogen": 100.0,
    "rainfall": 50.0,
    "temperature": 25.0,
    "humidity": 60.0,
    "application_rate": 150.0,
    "water_amount": 50.0,
    "yield_kg": 5000.0,
    "area_ha": 1.0,
    "crop_type": "rice",
    "farming_type": "chemical",
}


def run_prediction(raw: dict) -> dict:

    try:

        log.info("Pipeline started")

        # Normalize input
        data = {
            k.lower().strip(): v
            for k, v in raw.items()
        }

        # Alias mapping
        if (
            "organic_carbon" in data
            and "soil_organic_carbon" not in data
        ):
            data["soil_organic_carbon"] = data["organic_carbon"]

        # Apply defaults
        for k, v in DEFAULTS.items():
            data.setdefault(k, v)

        crop = str(
            data.get("crop_type", "rice")
        ).lower()

        area = float(
            data.get("area_ha", 1.0)
        )

        farmer = str(
            data.get("farmer_name", "Unknown")
        )

        location = str(
            data.get("location", "India")
        )

        farmer_id = data.get("farmer_id")
        latitude = data.get("latitude")
        longitude = data.get("longitude")

        # Weather
        weather = get_weather(
            location=location,
            fallback={
                "temperature":
                    data.get("temperature", 25),

                "humidity":
                    data.get("humidity", 60),

                "rainfall":
                    data.get("rainfall", 0),
            },
        )

        data["temperature"] = weather["temperature"]
        data["humidity"] = weather["humidity"]

        if weather.get("source") == "live":
            data["rainfall"] = weather["rainfall"]

        # ML Prediction
        try:

            total_loss, n_loss = predict_sample(data)

        except Exception:

            rate = float(
                data.get("application_rate", 150)
            )

            n_loss = rate * 0.18
            total_loss = rate * 0.28

        # Yield prediction
        data["_n_loss"] = n_loss

        yield_kg = predict_yield(data)

        yield_tons = round(
            yield_kg / 1000,
            2
        )

        future_yield = future_yield_trend(
            yield_kg,
            years=5
        )

        # =========================
        # CARBON ENGINE
        # =========================

        farming_type = str(
            data.get("farming_type", "chemical")
        ).lower()

        reduction_percent = get_reduction_percent(
            farming_type
        )

        baseline_emissions = (
            (
                float(data.get("nitrogen", 0))
                * 0.01
            )
            +
            (
                float(data.get("water_amount", 0))
                * 0.002
            )
            +
            (
                float(data.get("application_rate", 0))
                * 0.005
            )
        )

        current_emissions = (
            baseline_emissions
            * (1 - reduction_percent)
        )

        organic_carbon = float(
            data.get(
                "soil_organic_carbon",
                0
            )
        )

        sequestration_bonus = (
            organic_carbon
            * area
            * 2
        )

        carbon_credits = (
            (
                baseline_emissions
                - current_emissions
            )
            + sequestration_bonus
        ) * 25

        carbon_credits = max(
            carbon_credits,
            0
        )

        carbon_credits = round(
            carbon_credits,
            2
        )

        carbon_income = round(
            carbon_credits * 3500,
            2
        )

        emission_reduction_pct = round(
            reduction_percent * 100,
            2
        )

        # =========================
        # SOIL SCORE
        # =========================

        soil_score, soil_grade = calculate_soil_score(
            organic_carbon,
            float(data.get("soil_ph", 6.5)),
            float(data.get("nitrogen", 0)),
            float(data.get("water_amount", 0)),
        )

        # Recommendations
        recommendations = generate_recommendations(data)

        # Wallet
        wallet = build_wallet(
            credits=carbon_credits,
            income=carbon_income,
            season_credits=carbon_credits,
            history=[
                {
                    "crop_type": crop,
                    "farming_type": farming_type,
                    "carbon_credits": carbon_credits,
                    "estimated_income": carbon_income,
                }
            ],
        )

        # Income
        price_per_ton = CROP_PRICES.get(
            crop,
            9000
        )

        gross_income = round(
            yield_tons * price_per_ton,
            2
        )

        total_income = round(
            gross_income + carbon_income,
            2
        )

        # Save report
        save_report(
            farmer=farmer,
            location=location,
            crop_type=crop,
            farming_type=farming_type,
            area_ha=area,
            baseline_emissions=baseline_emissions,
            current_emissions=current_emissions,
            sequestration_bonus=sequestration_bonus,
            carbon_credits=carbon_credits,
            carbon_income=carbon_income,
            emission_reduction_pct=emission_reduction_pct,
            soil_score=soil_score,
            recommendations=recommendations,
            wallet=wallet,
            farmer_id=farmer_id,
            weather=weather,
            coordinates={"latitude": latitude, "longitude": longitude},
            report_json={
                "report": {
                    "carbon_analysis": {
                        "baseline_emissions":
                            baseline_emissions,

                        "current_emissions":
                            current_emissions,

                        "sequestration_bonus":
                            sequestration_bonus,

                        "carbon_credits":
                            carbon_credits,

                        "carbon_income":
                            carbon_income,

                        "emission_reduction_percent":
                            emission_reduction_pct,
                    }
                }
            },
        )

        log_audit(
            "report_generated",
            f"farmer={farmer}"
        )

        return {

            "report": {

                "carbon_analysis": {

                    "baseline_emissions":
                        baseline_emissions,

                    "current_emissions":
                        current_emissions,

                    "sequestration_bonus":
                        sequestration_bonus,

                    "carbon_credits":
                        carbon_credits,

                    "carbon_income":
                        carbon_income,

                    "emission_reduction_percent":
                        emission_reduction_pct,
                },

                "soil_summary": {
                    "overall_score":
                        soil_score,
                },

                "recommendations":
                    recommendations,

                "wallet":
                    wallet,
            }
        }

    except Exception as exc:

        log.error(
            "Pipeline error: %s",
            exc
        )

        traceback.print_exc()

        return {
            "error": str(exc)
        }