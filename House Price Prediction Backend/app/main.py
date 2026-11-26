from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
from pathlib import Path
import joblib
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="King County House Price Prediction API",
    description="API for predicting house prices using Machine Learning",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://house-price-prediction-n9ng.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "King County House Price Prediction API is running!"
    }


# Get the project root directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Load trained model
model = joblib.load(BASE_DIR / "models" / "best_model.pkl")

# Load preprocessing objects
imputer = joblib.load(BASE_DIR / "models" / "imputer.pkl")
scaler = joblib.load(BASE_DIR / "models" / "scaler.pkl")

print("ML model loaded successfully!")
print("Imputer loaded successfully!")
print("Scaler loaded successfully!")



class HouseFeatures(BaseModel):

    grade: float
    sqft_living: float
    lat: float
    long: float
    sqft_living15: float
    waterfront: int
    yr_built: int
    sqft_lot: float
    zipcode: int
    sqft_lot15: float
    view: int
    bathrooms: float



@app.post("/predict")
def predict_house_price(house: HouseFeatures):

    # Convert input data into a DataFrame
    input_data = pd.DataFrame([house.model_dump()])

    # Handle missing values
    input_imputed = imputer.transform(input_data)

    # Scale the input features
    input_scaled = scaler.transform(input_imputed)

    # Generate prediction
    prediction = model.predict(input_scaled)

    # Extract predicted price
    predicted_price = prediction[0]

    return {
        "predicted_price": round(float(predicted_price), 2)
    }