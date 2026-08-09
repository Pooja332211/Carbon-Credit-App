from fastapi import FastAPI

from fastapi.middleware.cors import (
    CORSMiddleware,
)

# DATABASE
from db import Base, engine

# =========================
# IMPORT MODELS
# IMPORTANT FOR TABLES
# =========================

from models.farmer import Farmer

from models.carbon_report import (
    CarbonReport,
)

from models.marketplace import (
    Marketplace,
)

from models.analytics_history import (
    AnalyticsHistory,
)

# =========================
# CREATE DATABASE TABLES
# =========================

Base.metadata.create_all(
    bind=engine
)

# =========================
# IMPORT ROUTES
# =========================

from api.routes.dashboard import (
    router as dashboard_router,
)

from api.routes.report import (
    router as report_router,
)

from api.routes.history import (
    router as history_router,
)

from api.auth import (
    router as auth_router,
)

from api.farmers import (
    router as farmer_router,
)

from api.carbon import (
    router as carbon_router,
)

from api.marketplace import (
    router as marketplace_router,
)

from api.recommendations import (
    router as recommendation_router,
)

from api.weather_ai import (
    router as weather_router,
)

from api.ai_report import (
    router as ai_report_router,
)

from api.analytics import (
    router as analytics_router,
)

from api.save_analytics import (
    router as save_analytics_router,
)

from api.analytics_history import (
    router as analytics_history_router,
)

from api.pdf_report import (
    router as pdf_router,
)

from api.live_weather import (
    router as live_weather_router,
)

from api.carbon_market import (
    router as carbon_market_router,
)

from api.carbon_history import (
    router as carbon_history_router,
)

from api.analytics_summary import (
    router as analytics_summary_router,
)

from api.ml_predict import (
    router as ml_predict_router,
)

# =========================
# FASTAPI APP
# =========================

app = FastAPI(
    title="ARKASHINE API",
    version="0.1.0",
    description="AI Climate Intelligence & Carbon Credit Ecosystem Platform"
)

# =========================
# CORS
# =========================

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)

# =========================
# ROOT
# =========================

@app.get("/")
def root():

    return {

        "message":
        "Arkashine Backend Running",

        "status":
        "success"
    }

# =========================
# HEALTH CHECK
# =========================

@app.get("/health")
def health():

    return {

        "status":
        "running",

        "project":
        "Arkashine Climate Intelligence Platform",

        "backend":
        "FastAPI",

        "database":
        "PostgreSQL"
    }

# =========================
# DASHBOARD
# =========================

app.include_router(

    dashboard_router,

    prefix="/api/v1",

    tags=["Dashboard"]
)

# =========================
# CARBON HISTORY
# =========================

app.include_router(

    carbon_history_router,

    prefix="/carbon-history",

    tags=["Carbon History"]
)

# =========================
# ANALYTICS SUMMARY
# =========================

app.include_router(

    analytics_summary_router,

    prefix="/analytics-summary",

    tags=["Analytics Summary"]
)

# =========================
# REPORTS
# =========================

app.include_router(

    report_router,

    prefix="/api/v1",

    tags=["Reports"]
)

# =========================
# HISTORY
# =========================

app.include_router(

    history_router,

    prefix="/api/v1",

    tags=["History"]
)

# =========================
# AUTH
# =========================

app.include_router(

    auth_router,

    prefix="/auth",

    tags=["Auth"]
)

# =========================
# FARMERS
# =========================

app.include_router(

    farmer_router,

    prefix="/farmers",

    tags=["Farmers"]
)

# =========================
# CARBON
# =========================

app.include_router(

    carbon_router,

    prefix="/carbon",

    tags=["Carbon"]
)

# =========================
# MARKETPLACE
# =========================

app.include_router(

    marketplace_router,

    prefix="/marketplace",

    tags=["Marketplace"]
)

# =========================
# AI RECOMMENDATIONS
# =========================

app.include_router(

    recommendation_router,

    prefix="/recommendations",

    tags=["AI Recommendations"]
)

# =========================
# WEATHER AI
# =========================

app.include_router(

    weather_router,

    prefix="/weather-ai",

    tags=["Weather Intelligence"]
)

# =========================
# LIVE WEATHER
# =========================

app.include_router(

    live_weather_router,

    prefix="/live-weather",

    tags=["Live Weather"]
)

# =========================
# CARBON MARKET
# =========================

app.include_router(

    carbon_market_router,

    prefix="/carbon-market",

    tags=["Carbon Market"]
)

# =========================
# AI REPORTS
# =========================

app.include_router(

    ai_report_router,

    prefix="/ai-report",

    tags=["AI Reports"]
)

# =========================
# ANALYTICS
# =========================

app.include_router(

    analytics_router,

    prefix="/analytics",

    tags=["Farm Analytics"]
)

# =========================
# SAVE ANALYTICS
# =========================

app.include_router(

    save_analytics_router,

    prefix="/save-analytics",

    tags=["Analytics Storage"]
)

# =========================
# ANALYTICS HISTORY
# =========================

app.include_router(

    analytics_history_router,

    prefix="/analytics-history",

    tags=["Analytics History"]
)

# =========================
# PDF REPORTS
# =========================

app.include_router(
    pdf_router,
    prefix="/pdf-report",
    tags=["PDF Reports"]
)

# =========================
# ML PREDICTIONS
# =========================
app.include_router(
    ml_predict_router,
    prefix="/api/ml",
    tags=["ML Predictions"]
)