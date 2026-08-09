# ARKASHINE — AI Climate Intelligence & Carbon Credit Platform

**ARKASHINE** is a premium, production-ready AI Climate Intelligence and Carbon Credit Ecosystem designed for smallholder and commercial farmers in India. It calculates verified carbon credits (ICU), performs ESG compliance audits, provides coordinate-geolocated climate advisories, and generates professional PDF summaries to support sustainable agriculture.

---

## Project Metadata

* **Version**: `1.0`
* **Developed By**: Pooja C Sattigeri
* **University**: KLE Technological University
* **Core Technology Stack**:
  * **Frontend**: React Native, Expo, TypeScript, React Native Paper
  * **Backend**: FastAPI, Python, FPDF, Uvicorn, Requests
  * **Databases**: SQLite (smart_agri.db) & PostgreSQL (PostgreSQL postgres connection)
  * **Integrations**: OpenWeatherMap API & Expo Location coordinates geocoding

---

## Key Modules & Features

1. **Carbon Credit Estimator**: Guided 3-step wizard calculate credits based on farm size, soil organic score, crop type, and organic methods.
2. **ESG & Sustainability Scoring**: Automated compliance index calculations matching international carbon market rules.
3. **AI Recommendations Engine**: Priority-coded recommendation cards outlining specific advice, ecological reasoning, and expected sustainability benefits.
4. **Geolocation Weather (OpenWeatherMap)**: Automatic coordinate geolocating via Expo GPS, displaying ambient temperatures, rain depth (mm), wind speed, and "Last Updated: HH:MM" indicators.
5. **ESG Marketplace**: Exchange list outlining crop offsets, buyers, location filters, and transaction audit trails.
6. **Publication-Quality Reports**: Streaming FPDF engine outputs professional assessment reports containing project logo placeholders, calculation parameters, and legal caution warnings.

---

## Quick Start & Installation

### 1. Setup Backend Server
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### 2. Setup Frontend Mobile App
Update `frontend/services/api/index.ts` with your local IP address:
```typescript
export const BASE_URL = "http://YOUR_LOCAL_IP:8000";
```

Start the Expo Development Server:
```bash
cd frontend
npm install
npx expo start
```
Use the Expo Go client on your mobile device or run via Android Emulator to test.

---

## Verification & QA Compliance
* **TypeScript Build**: Verified using `npx tsc --noEmit` (**0 Errors, 0 Warnings**).
* **Python Compliant**: Syntax audited and validated using Python compiler engines.
* **OpenWeatherMap Integration**: Live coordination weather active.
