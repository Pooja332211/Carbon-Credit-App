import os
import joblib
import pandas as pd

_model = None

def load_carbon_model():
    global _model
    if _model is not None:
        return _model
        
    base_dir = os.path.dirname(__file__)
    model_path = os.path.join(base_dir, "carbon_model.pkl")
    
    if os.path.exists(model_path):
        _model = joblib.load(model_path)
    else:
        # If cache pkl is absent, trigger training automatically
        from ml.dataset_generator import generate_dataset
        from ml.train_model import train_model
        generate_dataset()
        train_model()
        _model = joblib.load(model_path)
        
    return _model

def predict_carbon_credits_ml(data: dict) -> float:
    model = load_carbon_model()
    
    df_in = pd.DataFrame([{
        "crop_type": str(data.get("crop_type", "Rice")).strip().lower(),
        "farm_size": float(data.get("farm_size", 10.0)),
        "soil_score": float(data.get("soil_score", 50.0)),
        "organic": 1 if bool(data.get("organic", False)) else 0,
        "irrigation": str(data.get("irrigation", "Flood")).strip().lower(),
        "fertilizer_usage": str(data.get("fertilizer_usage", "Medium")).strip().lower(),
        "temperature": float(data.get("temperature", 25.0)),
        "rainfall": float(data.get("rainfall", 80.0))
    }])
    
    pred = float(model.predict(df_in)[0])
    return round(max(0.0, pred), 2)
