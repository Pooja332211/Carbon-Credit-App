# Deployment & Running Instructions

This guide provides step-by-step instructions on setting up and deploying the Arkashine platform locally and using Docker.

## Prerequisites
- **Python**: Version 3.10 or 3.11
- **NodeJS & npm**: Version 18+ for running the Expo frontend
- **Docker & Docker Compose**: For containerized deployment

---

## Local Setup & Development

### 1. Backend Server Setup
Navigate into the backend directory, initialize a virtual environment, install dependencies, and run the FastAPI server:

```bash
# 1. Navigate to backend
cd backend

# 2. Initialize Virtual Environment
python -m venv venv
source venv/Scripts/activate # Windows
# source venv/bin/activate   # macOS / Linux

# 3. Install Python Dependencies
pip install -r requirements.txt

# 4. Run Development Server
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```
Swagger UI will be accessible at: `http://localhost:8000/docs`

### 2. Frontend App Setup
Navigate to the frontend directory, install npm packages, and run the Expo server:

```bash
# 1. Navigate to frontend
cd frontend

# 2. Install Node Packages
npm install

# 3. Start Expo router
npx expo start
```
Use the Expo Developer Tools in the browser to start it on the iOS Simulator, Android Emulator, or Web interface.

---

## Docker Setup

To run both services inside containers, execute the following commands in the project root:

```bash
# Build and run containers
docker-compose up --build
```

This will boot:
- **Backend API Server**: Listening at `http://localhost:8000`
- **Frontend App Server**: Web version listening at `http://localhost:19006` or standard Expo configuration.
