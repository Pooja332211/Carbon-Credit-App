import os
import joblib
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import RandomForestRegressor
from sklearn.pipeline import Pipeline

def train_model():
    base_dir = os.path.dirname(__file__)
    csv_path = os.path.join(base_dir, "synthetic_dataset.csv")
    
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"Synthetic dataset not found at: {csv_path}")
        
    df = pd.read_csv(csv_path)
    
    # Define features and target
    X = df.drop(columns=["carbon_credits"])
    y = df["carbon_credits"]
    
    categorical_features = ["crop_type", "irrigation", "fertilizer_usage"]
    numeric_features = ["farm_size", "soil_score", "organic", "temperature", "rainfall"]
    
    preprocessor = ColumnTransformer(
        transformers=[
            ("num", StandardScaler(), numeric_features),
            ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_features)
        ]
    )
    
    pipeline = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            ("model", RandomForestRegressor(n_estimators=150, random_state=42))
        ]
    )
    
    print("Training Random Forest Regressor model...")
    pipeline.fit(X, y)
    
    model_path = os.path.join(base_dir, "carbon_model.pkl")
    joblib.dump(pipeline, model_path)
    print(f"Saved trained ML model pipeline to: {model_path}")

if __name__ == "__main__":
    train_model()
