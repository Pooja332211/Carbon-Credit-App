"""
models/request_models.py
─────────────────────────
Pydantic v2 request schema for POST /api/v1/report.
All fields have sensible defaults so the frontend can send a partial payload.
"""
from pydantic import BaseModel, Field, field_validator, model_validator
from typing import Optional


class ReportRequest(BaseModel):
    # ── Farmer / Meta ─────────────────────────────────────────────────
    farmer_name:  str   = Field("Unknown Farmer", description="Farmer's name")
    location:     str   = Field("Delhi, India",   description="Farm location (city)")

    # ── Soil ──────────────────────────────────────────────────────────
    soil_ph:              float = Field(6.5,  ge=0,    le=14,   alias="soil_pH",             description="Soil pH 0–14")
    organic_carbon:       float = Field(1.5,  ge=0,    le=10,                                description="Organic carbon %")
    nitrogen:             float = Field(100,  ge=0,    le=500,                               description="Total nitrogen kg/ha")
    phosphorus:           float = Field(30,   ge=0,    le=500,                               description="Available phosphorus kg/ha")
    potassium:            float = Field(40,   ge=0,    le=800,                               description="Available potassium kg/ha")
    bulk_density:         float = Field(1.2,  ge=0.5,  le=2.5,                               description="Bulk density g/cm³")

    # ── Environment ───────────────────────────────────────────────────
    rainfall:             float = Field(50,   ge=0,    le=5000,                              description="Rainfall mm/month")
    temperature:          float = Field(25,   ge=-20,  le=60,                               description="Temperature °C")
    humidity:             float = Field(60,   ge=0,    le=100,                               description="Relative humidity %")
    latitude:             Optional[float] = Field(None, ge=-90, le=90,                       description="Device GPS latitude")
    longitude:            Optional[float] = Field(None, ge=-180, le=180,                     description="Device GPS longitude")

    # ── Farm operations ───────────────────────────────────────────────
    area_ha:              float = Field(1.0,  ge=0.01, le=10000,                             description="Farm area in hectares")
    crop_type:            str   = Field("rice",                                              description="Crop: rice|wheat|maize|cotton|sugarcane")
    yield_kg:             float = Field(5000, ge=0,                                          description="Expected yield kg/ha")
    fertilizer_type:      str   = Field("Urea",                                             description="Fertilizer product name")
    application_rate:     float = Field(150,  ge=0,    le=500,                               description="Fertilizer applied kg/ha")
    application_method:   str   = Field("Broadcast",                                        description="Broadcast|Drip|Foliar|Fertigation")
    water_amount:         float = Field(50,   ge=0,    le=10000,                             description="Irrigation water L/ha")
    farming_type:         str   = Field("chemical",                                          description="chemical|organic")

    # ── Optional overrides ─────────────────────────────────────────────
    market_price_per_kg:    Optional[float] = Field(None, ge=0, description="Override market price ₹/kg")
    carbon_market:          Optional[str]   = Field("voluntary_market")
    oc_increase_pct:        Optional[float] = Field(0.0, ge=0, le=100)

    # ── Field alias support (accept both soil_pH and soil_ph) ─────────
    model_config = {
        "populate_by_name": True,
        "json_schema_extra": {
            "example": {
                "farmer_name":    "Pooja Devi",
                "location":       "Ballari, Karnataka",
                "soil_pH":        6.5,
                "organic_carbon": 0.8,
                "nitrogen":       220,
                "rainfall":       800,
                "temperature":    28,
                "area_ha":        2.0,
                "crop_type":      "rice",
                "yield_kg":       6000,
                "fertilizer_type": "Urea",
                "application_rate": 200,
                "water_amount":   500,
                "farming_type":   "chemical",
            }
        },
    }

    # ── Validators ─────────────────────────────────────────────────────
    @field_validator("crop_type", mode="before")
    @classmethod
    def normalise_crop(cls, v: str) -> str:
        return v.lower().strip()

    @field_validator("farming_type", mode="before")
    @classmethod
    def normalise_farming(cls, v: str) -> str:
        return v.lower().strip()

    @field_validator("location", mode="before")
    @classmethod
    def clean_location(cls, v: str) -> str:
        # Extract city part only (before first comma)
        return v.split(",")[0].strip() if "," in v else v.strip()


class SignupRequest(BaseModel):
    farmer_name: str = Field(..., min_length=2, max_length=120)
    phone: str = Field(..., min_length=5, max_length=30)
    password: str = Field(..., min_length=6, max_length=128)
    location: str = Field("India", max_length=120)


class LoginRequest(BaseModel):
    phone: str = Field(..., min_length=5, max_length=30)
    password: str = Field(..., min_length=6, max_length=128)
