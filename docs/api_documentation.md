# API Documentation

This document describes the available API endpoints in the Arkashine production backend.

## Base URL
All API requests should be sent to the base URL:
`http://localhost:8000`

---

## 1. Authentication Endpoints

### Login
* **URL**: `/auth/login`
* **Method**: `POST`
* **Description**: Authenticate a farmer and retrieve their user profile.
* **Request Body (JSON)**:
  ```json
  {
    "phone": "9876543210",
    "password": "strongpassword"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "message": "Login successful",
    "user": {
      "email": "9876543210",
      "role": "farmer"
    }
  }
  ```

---

## 2. Farmer Endpoints

### List Farmers
* **URL**: `/farmers/`
* **Method**: `GET`
* **Description**: Retrieve a list of registered farmers.
* **Success Response (200 OK)**:
  ```json
  [
    {
      "id": 1,
      "name": "Pooja Devi",
      "email": "pooja@example.com",
      "state": "Karnataka",
      "farm_type": "organic"
    }
  ]
  ```

---

## 3. Carbon Endpoints

### Calculate Carbon Credits
* **URL**: `/carbon/calculate`
* **Method**: `POST`
* **Description**: Calculate carbon credits potential, esg score, and climate risk for a specific crop and farm setup.
* **Request Body (JSON)**:
  ```json
  {
    "crop_type": "Rice",
    "farm_size": 2.5,
    "soil_score": 78.0,
    "organic": true,
    "state": "Karnataka",
    "irrigation": "drip",
    "fertilizer_usage": "low"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "crop_type": "Rice",
    "farm_size": 2.5,
    "soil_score": 78.0,
    "organic": true,
    "state": "Karnataka",
    "irrigation": "drip",
    "fertilizer_usage": "low",
    "carbon_credits": 24.2,
    "co2_offset": 8.47,
    "esg_score": 90,
    "sustainability_score": 85,
    "trust_score": 88,
    "climate_risk": "Low",
    "verification_status": "ESG VERIFIED",
    "market_rate": 1400,
    "yearly_projection": 33880.0,
    "carbon_credit_potential": "High"
  }
  ```

---

## 4. Reports Endpoints

### Generate Report
* **URL**: `/api/v1/report`
* **Method**: `POST`
* **Description**: Run the master ML and agronomic pipeline to generate a comprehensive sustainability analysis report.
* **Request Body (JSON)**:
  ```json
  {
    "farming_mode": "organic",
    "farm_size": 2.0,
    "organic_carbon": 0.8,
    "nitrogen": 220.0,
    "phosphorus": 15.0,
    "potassium": 130.0,
    "ph": 6.5,
    "moisture": 65.0
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "farming_mode": "organic",
    "farm_size": 2.0,
    "soil_health": 72.4,
    "carbon_credits": 0.0,
    "co2_emission": 267.4,
    "carbon_saved": 0.0,
    "carbon_income": 0.0,
    "estimated_income": 38500.0,
    "sustainability_score": 48.27,
    "sustainability_grade": "C",
    "carbon_risk": "High",
    "farm_efficiency": 60.33,
    "eligible_schemes": ["PKVY Organic Farming Scheme"],
    "recommendations": ["Reduce nitrogen fertilizer usage"],
    "ai_summary": "..."
  }
  ```
