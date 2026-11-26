# 🏡 King County House Price Prediction

<p align="center">
  <strong>A Machine Learning Web Application for Predicting Residential Property Prices</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.14-blue?logo=python" alt="Python">
  <img src="https://img.shields.io/badge/Machine%20Learning-Scikit--learn-orange?logo=scikitlearn" alt="Scikit-learn">
  <img src="https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/Frontend-Next.js-black?logo=nextdotjs" alt="Next.js">
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel" alt="Vercel">
  <img src="https://img.shields.io/badge/Deployment-Render-46E3B7?logo=render" alt="Render">
</p>

---

## 🌐 Live Application

| Component | Link |
|---|---|
| **Frontend Application** | https://house-price-prediction-n9ng.vercel.app/ |
| **Backend API** | https://house-price-prediction-4-2dgy.onrender.com |
| **API Documentation (Swagger)** | https://house-price-prediction-4-2dgy.onrender.com/docs |

---

## 📌 Project Overview

The **King County House Price Prediction** project is a machine learning-based web application designed to estimate residential property prices in King County, Washington, USA.

The project uses historical house sales data to train and evaluate multiple regression algorithms. Different machine learning models are compared using regression evaluation metrics, and hyperparameter tuning is performed to improve their predictive performance.

After evaluating the models, a **Tuned Random Forest Regressor** was selected as the final prediction model because it achieved the lowest prediction errors and a strong coefficient of determination.

The trained model is integrated into a FastAPI backend and connected to a Next.js frontend, allowing users to enter property characteristics and receive estimated house prices through an interactive web application.

### 🎯 Project Objectives

- Explore and preprocess the King County house sales dataset.
- Identify relevant features that influence residential property prices.
- Develop and evaluate multiple machine learning regression models.
- Compare model performance using appropriate evaluation metrics.
- Improve model performance through hyperparameter tuning.
- Select the best-performing model for price prediction.
- Deploy the trained model through a REST API.
- Develop an interactive frontend for users to obtain price predictions.

---

## ✨ Key Features

- **House Price Prediction:** Predicts estimated residential property prices using machine learning.
- **Multiple Regression Models:** Implements and compares four regression algorithms.
- **Feature Selection:** Uses 12 selected predictor variables.
- **Data Preprocessing:** Handles missing values and scales numerical features.
- **Hyperparameter Tuning:** Optimizes model parameters to improve prediction performance.
- **Model Evaluation:** Uses MAE, MSE, RMSE, and R² Score.
- **REST API:** Provides predictions through a FastAPI backend.
- **Interactive Frontend:** Allows users to submit property information and view predictions.
- **Cloud Deployment:** Frontend and backend are hosted separately.

---

## 📊 Dataset

The project uses the **King County House Sales Dataset**, which contains residential property sales information from King County, Washington.

The dataset covers house sales from **May 2014 to May 2015**.

### Target Variable

| Variable | Description |
|---|---|
| `price` | Sale price of the residential property |

### Selected Predictor Variables

A total of 12 predictor variables were selected for model training.

| No. | Feature | Description |
|---|---|---|
| 1 | `grade` | Overall grade and construction quality of the property |
| 2 | `sqft_living` | Interior living area in square feet |
| 3 | `lat` | Geographical latitude of the property |
| 4 | `long` | Geographical longitude of the property |
| 5 | `sqft_living15` | Average living area of the 15 nearest neighbouring properties |
| 6 | `waterfront` | Indicates whether the property has a waterfront view |
| 7 | `yr_built` | Year the property was constructed |
| 8 | `sqft_lot` | Total land area in square feet |
| 9 | `zipcode` | Postal code of the property |
| 10 | `sqft_lot15` | Average land area of the 15 nearest neighbouring properties |
| 11 | `view` | Quality of the property's view |
| 12 | `bathrooms` | Number of bathrooms |

The selected features were used as predictors, while `price` was used as the target variable.

---

## ⚙️ Machine Learning Workflow

The project follows a structured machine learning pipeline.

### 1. Data Loading

The King County house sales dataset was loaded using Pandas for data inspection and preparation.

### 2. Exploratory Data Analysis (EDA)

Exploratory Data Analysis was performed to understand the dataset and identify useful variables for price prediction.

The analysis focused on:

- Understanding the dataset structure.
- Examining feature distributions.
- Identifying missing values.
- Investigating relationships between selected features and house prices.
- Selecting relevant predictor variables.

### 3. Feature Selection

Twelve predictor variables were selected based on their relevance to house price prediction.

The target variable was `price`, giving a total of 13 selected columns for the modelling dataset.

### 4. Data Preprocessing

The following preprocessing techniques were applied:

- **Train-Test Split:** The dataset was divided into 80% training data and 20% testing data.
- **Missing Value Imputation:** Missing values were handled using median imputation.
- **Feature Scaling:** StandardScaler was used to standardize the input features.

To prevent data leakage, the imputer and scaler were fitted using the training data only and subsequently applied to the test data.

### 5. Model Development

Four machine learning regression algorithms were initially implemented:

1. Linear Regression
2. Decision Tree Regressor
3. Random Forest Regressor
4. Gradient Boosting Regressor

Their performances were compared using the same evaluation metrics.

### 6. Hyperparameter Tuning

Hyperparameter tuning was performed on the Decision Tree, Random Forest, and Gradient Boosting models to optimize their performance.

The tuned models were evaluated using MAE, MSE, RMSE, and R² Score.

### 7. Final Model Selection

The tuned Random Forest Regressor was selected as the final model because it achieved the lowest MAE, MSE, and RMSE among the tuned models, while maintaining an R² score of 0.86.

---

## 🤖 Model Evaluation

Four regression algorithms were evaluated before hyperparameter tuning.

### Initial Model Comparison

| Model | MAE | MSE | RMSE | R² Score |
|---|---:|---:|---:|---:|
| Linear Regression | 130,259.08 | 4.65 × 10¹⁰ | 215,611.76 | 0.69 |
| Decision Tree | 102,511.04 | 3.88 × 10¹⁰ | 197,075.85 | 0.74 |
| Random Forest | 72,835.37 | 2.18 × 10¹⁰ | 147,789.74 | 0.86 |
| Gradient Boosting | 82,655.19 | 2.24 × 10¹⁰ | 149,806.59 | 0.85 |

Random Forest achieved the strongest initial performance across all four evaluation metrics.

### Model Comparison After Hyperparameter Tuning

After hyperparameter tuning, the three optimized models produced the following results:

| Model | MAE | MSE | RMSE | R² Score |
|---|---:|---:|---:|---:|
| Decision Tree | 90,849.57 | 3.17 × 10¹⁰ | 178,051.37 | 0.79 |
| **Random Forest** | **73,471.49** | **2.04 × 10¹⁰** | **142,867.66** | **0.86** |
| Gradient Boosting | 73,949.72 | 2.12 × 10¹⁰ | 145,753.03 | 0.86 |

### 📈 Evaluation Metrics

The following regression evaluation metrics were used:

**Mean Absolute Error (MAE)**

Measures the average absolute difference between actual and predicted house prices. Lower values indicate better prediction accuracy.

**Mean Squared Error (MSE)**

Measures the average squared difference between actual and predicted values. Larger prediction errors receive greater penalties.

**Root Mean Squared Error (RMSE)**

Represents the square root of MSE and expresses prediction error in the same unit as the target variable. Lower values indicate better performance.

**R² Score (Coefficient of Determination)**

Measures how much variation in the target variable is explained by the model. A score closer to 1 indicates stronger explanatory performance.

### 🏆 Final Model: Tuned Random Forest Regressor

The tuned Random Forest Regressor was selected as the final model.

| Evaluation Metric | Final Result |
|---|---:|
| MAE | **73,471.49** |
| MSE | **2.04 × 10¹⁰** |
| RMSE | **142,867.66** |
| R² Score | **0.86** |

**Why Random Forest was selected:**

- Achieved the lowest MAE among the tuned models.
- Achieved the lowest MSE among the tuned models.
- Achieved the lowest RMSE among the tuned models.
- Achieved an R² score of 0.86.
- Outperformed the tuned Gradient Boosting model across all three error metrics.

The R² score indicates that the model explains approximately 86% of the variation in house prices on the evaluated test dataset.

---

## 🛠️ Technology Stack

### Machine Learning and Backend

| Technology | Purpose |
|---|---|
| Python | Main programming language |
| Pandas | Data manipulation and analysis |
| NumPy | Numerical computations |
| Scikit-learn | Machine learning algorithms and preprocessing |
| Joblib | Saving and loading trained models |
| FastAPI | Backend REST API framework |
| Pydantic | Request data validation |
| Uvicorn | ASGI server |

### Frontend

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework |
| React | User interface development |
| JavaScript | Frontend functionality |
| Tailwind CSS | Styling and responsive design |
| Axios | HTTP requests to the backend |
| Lucide React | Icons |

### Deployment

| Platform | Purpose |
|---|---|
| Render | Backend API hosting |
| Vercel | Frontend hosting |
| GitHub | Source code management |

---

## 🏗️ System Architecture

The application follows a frontend-backend architecture.

```text
                 USER
                   |
                   v
          NEXT.JS FRONTEND
                   |
                   | HTTP POST Request
                   v
            FASTAPI BACKEND
                   |
                   v
           DATA VALIDATION
                   |
                   v
          DATA PREPROCESSING
                   |
             +-----+-----+
             |           |
             v           v
          IMPUTER      SCALER
             |           |
             +-----+-----+
                   |
                   v
          RANDOM FOREST MODEL
                   |
                   v
           PREDICTED PRICE
                   |
                   v
          FRONTEND RESPONSE
                   |
                   v
              USER VIEW
```

### Prediction Process

1. The user enters the property details through the frontend.
2. The frontend sends the input data to the FastAPI backend.
3. FastAPI validates the incoming request.
4. The saved imputer and scaler preprocess the input.
5. The processed data is passed to the trained Random Forest model.
6. The model generates a predicted house price.
7. The backend returns the prediction as a JSON response.
8. The frontend displays the estimated price to the user.

---

## 📁 Project Structure

```text
ML2/
│
├── Frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.js
│   │   │   ├── layout.js
│   │   │   └── globals.css
│   │   │
│   │   └── services/
│   │       └── predictionService.js
│   │
│   ├── package.json
│   └── next.config.mjs
│
├── House Price Prediction Backend/
│   │
│   ├── app/
│   │   └── main.py
│   │
│   ├── data/
│   │
│   ├── models/
│   │   ├── best_model.pkl
│   │   ├── imputer.pkl
│   │   └── scaler.pkl
│   │
│   ├── notebooks/
│   │
│   └── requirements.txt
│
├── .gitattributes
├── .gitignore
└── README.md
```

---

## 🚀 Running the Project Locally

### Prerequisites

Make sure the following are installed:

- Python
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Mesandu2007/House-Price-Prediction.git
```

Navigate to the project directory:

```bash
cd House-Price-Prediction
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd "House Price Prediction Backend"
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload --port 8001
```

The backend will run at:

```text
http://127.0.0.1:8001
```

Swagger API documentation:

```text
http://127.0.0.1:8001/docs
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory from the repository root:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the `Frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8001
```

Start the development server:

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:3000
```

---

## 🔌 API Documentation

The backend provides a REST API using FastAPI.

### Prediction Endpoint

| Property | Value |
|---|---|
| Endpoint | `/predict` |
| Method | `POST` |
| Content-Type | `application/json` |
| Purpose | Predicts a house price |

### Example Request

```json
{
  "grade": 7,
  "sqft_living": 1800,
  "lat": 47.5112,
  "long": -122.257,
  "sqft_living15": 1700,
  "waterfront": 0,
  "yr_built": 1995,
  "sqft_lot": 5000,
  "zipcode": 98001,
  "sqft_lot15": 5000,
  "view": 0,
  "bathrooms": 2.5
}
```

### Example Response

```json
{
  "predicted_price": 336172.98
}
```

*The response above is illustrative; the actual predicted value depends on the trained model and submitted property information.*

### Interactive API Testing

The API can be tested through the automatically generated Swagger documentation:

https://house-price-prediction-4-2dgy.onrender.com/docs

---

## ☁️ Deployment

The project is deployed using separate hosting platforms for the frontend and backend.

### Backend Deployment – Render

The FastAPI backend is hosted on Render.

**Backend URL:**

https://house-price-prediction-4-2dgy.onrender.com

**Start Command:**

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

### Frontend Deployment – Vercel

The Next.js frontend is hosted on Vercel.

**Frontend URL:**

https://house-price-prediction-n9ng.vercel.app/

### Environment Configuration

The frontend uses an environment variable to communicate with the deployed backend.

```env
NEXT_PUBLIC_API_URL=https://house-price-prediction-4-2dgy.onrender.com
```

The backend uses CORS configuration to allow requests from the frontend application.

---

## 🔮 Future Improvements

Potential improvements for future development include:

- Experimenting with additional regression algorithms.
- Further optimizing model hyperparameters.
- Performing more extensive feature engineering.
- Evaluating model performance using additional validation techniques.
- Incorporating more recent housing market data.
- Improving prediction accuracy for different property categories.
- Adding visualizations to help users understand predicted prices.
- Providing additional insights into the factors influencing house prices.

---

## 👨‍💻 Author

**Mesandu**

GitHub: [@Mesandu2007](https://github.com/Mesandu2007)

---

## 📄 License

This project was developed for educational and learning purposes.

