"""
ml/model_pipeline.py
─────────────────────
Trains (or loads cached) XGBoost pipelines for:
  • total fertilizer loss  (kg/ha)
  • nitrogen loss           (kg/ha)

The models are retrained at process startup using both CSV datasets.
Model objects are module-level singletons (lazy-loaded once).
"""
import os
import joblib
import numpy as np
import pandas as pd
from typing import Tuple
from xgboost import XGBRegressor
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

from core.logger import get_logger

log = get_logger("ml.model_pipeline")

BASE_DIR = os.path.dirname(__file__)

# ── Paths ──────────────────────────────────────────────────────────
CSV1         = os.path.join(BASE_DIR, "AgroFertilizerLoss.csv")
CSV2         = os.path.join(BASE_DIR, "AgroFertilizerLossF.csv")
CACHE_TOTAL  = os.path.join(BASE_DIR, "_cache_total.pkl")
CACHE_N      = os.path.join(BASE_DIR, "_cache_n.pkl")

# ── Feature columns (matching lowercase CSV headers) ───────────────
FEATURES = [
    "soil_ph",
    "soil_organic_carbon",
    "total_nitrogen",
    "available_phosphorus",
    "available_potassium",
    "bulk_density",
    "rainfall",
    "temperature",
    "application_rate",
    "water_amount",
]

# ── Singleton state ────────────────────────────────────────────────
_model_total = None
_model_n     = None


def _load_data() -> pd.DataFrame:
    """Load and merge both CSV datasets."""
    dfs = []
    for path in (CSV1, CSV2):
        if os.path.exists(path):
            df = pd.read_csv(path)
            df.columns = df.columns.str.lower().str.strip()
            dfs.append(df)
    if not dfs:
        raise FileNotFoundError("No CSV data found in ml/ directory")
    return pd.concat(dfs, ignore_index=True)


def _build_pipeline() -> Pipeline:
    return Pipeline([
        ("scaler", StandardScaler()),
        ("model",  XGBRegressor(
            n_estimators=200,
            max_depth=6,
            learning_rate=0.05,
            subsample=0.85,
            colsample_bytree=0.8,
            random_state=42,
            n_jobs=-1,
        )),
    ])


def _train() -> Tuple[Pipeline, Pipeline]:
    log.info("Loading training data…")
    df = _load_data()
    df = df.dropna(subset=FEATURES)

    # Safety: keep only rows that have both target columns
    needed = FEATURES + ["total_fertilizer_loss_kg_ha", "nitrogen_loss"]
    df = df.dropna(subset=[c for c in needed if c in df.columns])

    X = df[FEATURES]

    log.info("Training on %d samples with %d features", len(X), len(FEATURES))

    model_total = _build_pipeline()
    model_total.fit(X, df["total_fertilizer_loss_kg_ha"])

    model_n = _build_pipeline()
    model_n.fit(X, df["nitrogen_loss"])

    log.info("Training complete")
    return model_total, model_n


def _load_models() -> Tuple[Pipeline, Pipeline]:
    global _model_total, _model_n
    if _model_total is not None and _model_n is not None:
        return _model_total, _model_n

    # Try loading from cache
    if os.path.exists(CACHE_TOTAL) and os.path.exists(CACHE_N):
        try:
            _model_total = joblib.load(CACHE_TOTAL)
            _model_n     = joblib.load(CACHE_N)
            log.info("Loaded models from cache")
            return _model_total, _model_n
        except Exception as e:
            log.warning("Cache load failed (%s), retraining…", e)

    _model_total, _model_n = _train()

    # Save cache
    try:
        joblib.dump(_model_total, CACHE_TOTAL)
        joblib.dump(_model_n,     CACHE_N)
    except Exception as e:
        log.warning("Cache save failed: %s", e)

    return _model_total, _model_n


# ── Public API ──────────────────────────────────────────────────────

def predict_sample(data: dict) -> Tuple[float, float]:
    """
    Predict fertilizer loss from a dict of raw input values.
    Keys are normalised internally.

    Returns:
        (total_loss_kg_ha, nitrogen_loss_kg_ha)
    """
    model_total, model_n = _load_models()

    # Normalise input keys
    d = {k.lower().strip(): v for k, v in data.items()}

    mapped = {
        "soil_ph":              float(d.get("soil_ph",              6.5)),
        "soil_organic_carbon":  float(d.get("soil_organic_carbon",  1.5)),
        "total_nitrogen":       float(d.get("nitrogen",             100)),
        "available_phosphorus": float(d.get("phosphorus",            30)),
        "available_potassium":  float(d.get("potassium",             40)),
        "bulk_density":         float(d.get("bulk_density",          1.2)),
        "rainfall":             float(d.get("rainfall",              50)),
        "temperature":          float(d.get("temperature",           25)),
        "application_rate":     float(d.get("application_rate",     150)),
        "water_amount":         float(d.get("water_amount",          50)),
    }

    df_in = pd.DataFrame([mapped])

    total_loss = float(model_total.predict(df_in)[0])
    n_loss     = float(model_n.predict(df_in)[0])

    # Clamp to physically reasonable range
    total_loss = max(0.0, min(total_loss, mapped["application_rate"]))
    n_loss     = max(0.0, min(n_loss, total_loss))

    log.debug("Prediction → total_loss=%.2f  n_loss=%.2f", total_loss, n_loss)
    return total_loss, n_loss


def warmup() -> None:
    """Call once at startup to pre-load / train models."""
    log.info("ML warmup started…")
    _load_models()
    log.info("ML warmup done")
