# 🌱 Smart Agriculture AI — Production Backend

FastAPI backend powering the Smart Soil Dashboard.

## Quick Start

```bash
# 1. Create virtual environment
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure environment
cp .env .env.local
# Edit .env.local → add your OpenWeatherMap API key

# 4. Run (development)
python run.py

# 5. Run (production)
python run.py --prod
```

Open → http://localhost:8000  
Swagger docs → http://localhost:8000/docs  
Redoc → http://localhost:8000/redoc

---

## API Endpoint

### `POST /api/v1/report`

**Request body (JSON):**

```json
{
  "farmer_name":    "Pooja Devi",
  "location":       "Ballari",
  "soil_pH":        6.5,
  "organic_carbon": 0.8,
  "nitrogen":       220,
  "phosphorus":     15,
  "potassium":      130,
  "rainfall":       800,
  "temperature":    28,
  "humidity":       65,
  "area_ha":        2.0,
  "crop_type":      "rice",
  "yield_kg":       6000,
  "fertilizer_type": "Urea",
  "application_rate": 200,
  "application_method": "Broadcast",
  "water_amount":   500,
  "farming_type":   "chemical"
}
```

**Response:**

```json
{
  "report": {
    "soil_summary": {
      "overall_score": 72.4,
      "overall_grade": "Good",
      "parameters": {
        "nitrogen": "High",
        "organic_carbon": "Medium",
        "phosphorus": "Low",
        "potassium": "High",
        "ph_status": "Optimal"
      },
      "summary": "Soil scored 72/100 — Good. pH is Optimal, Nitrogen is High, Organic Carbon is Medium."
    },
    "fertilizer_comparison": {
      "before": 200.0,
      "after": 169.8,
      "saving_kg": 30.2,
      "saving_cost": 1510.0,
      "reduction_pct": 15.1
    },
    "carbon_analysis": {
      "current_emission": 267.4,
      "optimized_emission": 231.8,
      "impact": "High",
      "carbon_credits": 0.0
    },
    "income": {
      "yield_tons": 4.85,
      "price_per_ton": 10000,
      "fertilizer_cost": 10000,
      "carbon_bonus": 0.0,
      "total_income": 38500,
      "net_income_per_ha": 19250
    },
    "ai_explanation": ["...6 strings..."],
    "factor_impact": { "soil": 42.1, "weather": 33.6, "fertilizer_efficiency": 24.3 },
    "future_yield": [5192.3, 5554.2, 5891.2, 6205.8, 6501.0],
    "weather_insight": "Based on your input: Temperature (28.0°C) is warm...",
    "risk_analysis": { "fertilizer_risk": "Moderate", "climate_risk": "Low" },
    "recommendations": ["...up to 7 strings..."]
  }
}
```

---

## Architecture

```
smart_agri_backend/
├── main.py                    # FastAPI app + lifespan
├── run.py                     # Uvicorn launcher
├── db.py                      # SQLite layer (WAL mode)
├── .env                       # Environment config
├── requirements.txt
│
├── core/
│   ├── config.py              # Pydantic settings (reads .env)
│   └── logger.py              # Structured logging
│
├── api/
│   └── routes/
│       ├── report.py          # POST /api/v1/report
│       └── records.py         # GET  /api/v1/records
│
├── models/
│   ├── request_models.py      # Pydantic v2 input schema
│   └── response_models.py     # Pydantic v2 output schema
│
├── ml/
│   ├── model_pipeline.py      # XGBoost: fertilizer loss (auto-trains)
│   ├── yield_model.py         # Agronomic yield estimator
│   ├── AgroFertilizerLoss.csv # Training data (15 000 rows)
│   └── AgroFertilizerLossF.csv
│
└── services/
    ├── pipeline_service.py    # Master orchestrator: run_prediction()
    ├── weather_service.py     # OpenWeatherMap + fallback
    ├── soil_service.py        # Scoring + classification
    ├── carbon_service.py      # CO₂e + credit calculations
    ├── xai_service.py         # AI explanations + factor impact
    ├── risk_service.py        # Fertilizer + climate risk
    └── recommendation_service.py  # Dynamic recommendations
```

---

## Configuration

| Variable | Default | Description |
|---|---|---|
| `OPENWEATHER_API_KEY` | `demo` | OpenWeatherMap free key |
| `DB_PATH` | `smart_agri.db` | SQLite file path |
| `LOG_LEVEL` | `INFO` | DEBUG/INFO/WARNING |
| `APP_ENV` | `production` | development/production |

---

## ML Models

- **Fertilizer Loss Model**: XGBoost trained on 15 000 agronomic records.  
  Auto-trains on startup from `ml/AgroFertilizerLoss.csv` + `ml/AgroFertilizerLossF.csv`.  
  Cached to `ml/_cache_total.pkl` and `ml/_cache_n.pkl` after first run.

- **Yield Model**: Physics-based agronomic factor model.  
  No additional training required — uses soil, weather, and fertilizer inputs.

---

## Performance

- Cold start (model training): ~8–12 sec  
- Warm start (cached models): ~1–2 sec  
- Per-request inference: **< 200 ms**  
- Target met: < 2 sec total response time ✅

---

## Machine Learning Integration

- **Model**: Random Forest Regression Regressor.
- **Dataset**: Trained on a synthetic agricultural dataset (`ml/synthetic_dataset.csv`, 800 records) generated from rules-based agronomic engine bounds.
- **Inference API**: `/api/ml/predict` allows real-time comparison predictions against the core rule-based carbon calculation engine.
- **Training Pipeline**: Retrained on-demand or via `python ml/train_model.py`.
- **Future Improvements**:
  - Training on real agricultural datasets (e.g. state census records).
  - Integrating government agricultural databases.
  - Adding satellite SAR radar and optical NDVI imagery inputs.
  - Connecting physical IoT soil moisture/temperature sensors for automated updates.

