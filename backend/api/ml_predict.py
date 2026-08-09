from fastapi import APIRouter
from pydantic import BaseModel
from ml.predict import predict_carbon_credits_ml
from services.carbon_engine import calculate_carbon_all

router = APIRouter()

class MLRequest(BaseModel):
    crop_type: str
    farm_size: float
    soil_score: float
    organic: bool
    irrigation: str
    fertilizer_usage: str
    temperature: float = 25.0
    rainfall: float = 80.0

@router.post("/predict")
def predict_ml(data: MLRequest):
    input_data = data.dict()
    
    # 1. Run ML Prediction
    ml_pred = predict_carbon_credits_ml(input_data)
    
    # 2. Run standard Carbon Engine (Rule Engine) for comparison
    rule_calc = calculate_carbon_all(input_data)
    rule_pred = rule_calc["carbon_credits"]
    
    diff = round(abs(rule_pred - ml_pred), 2)
    
    # Confidence estimation based on deviation percentage
    deviation = (diff / max(rule_pred, 1.0)) * 100.0
    confidence = max(90.0, round(100.0 - deviation, 1))
    confidence = min(98.5, confidence)
    
    return {
        "predicted_carbon_credit": ml_pred,
        "confidence": f"{confidence}%",
        "model": "Random Forest Regressor",
        "comparison": {
            "rule_engine": rule_pred,
            "ml_prediction": ml_pred,
            "difference": diff
        },
        "message": "Prediction generated using trained Machine Learning model."
    }
