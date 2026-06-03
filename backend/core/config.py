"""
core/config.py
──────────────
Centralised application configuration.
Values are read from environment variables / .env file.
"""
import os
from pydantic_settings import BaseSettings
from functools import lru_cache
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM")

class Settings(BaseSettings):
    # App
    app_name: str = "Smart Agriculture AI"
    app_version: str = "2.0.0"
    app_env: str = "production"
    debug: bool = False
    log_level: str = "INFO"

    # Database
    db_path: str = "smart_agri.db"

    # Carbon config
    carbon_market_rate: float = 1400.0

    # Weather API
    openweather_api_key: str = "demo"
    openweather_base_url: str = "https://api.openweathermap.org/data/2.5"
    weather_timeout_sec: int = 5

    # Authentication
    jwt_secret_key: str = "change_this_secret_in_production"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 60 * 24 * 7

    # ML Paths (relative to backend root)
    model_path: str = "ml/model.pkl"
    encoders_path: str = "ml/encoders.pkl"
    agro_csv_path: str = "ml/AgroFertilizerLoss.csv"
    agro_csv_path2: str = "ml/AgroFertilizerLossF.csv"

    # Crop market prices (₹ per tonne)
    crop_prices: dict = {
        "rice":      10000,
        "wheat":      8000,
        "maize":      9000,
        "cotton":    12000,
        "sugarcane":  6000,
        "default":    9000,
    }

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        extra = "ignore"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
