# System Architecture Documentation

This document describes the high-level architecture of the Arkashine Carbon Credit Application, detailing the separation of concerns, the data flow, and components across both the frontend and backend.

## Architecture Diagram

```mermaid
graph TD
    subgraph Frontend [Expo React Native App]
        UI[React Native Screens & Components]
        Router[Expo Router / File-based Routing]
        API_Client[Fetch API Clients]
    end

    subgraph Backend [FastAPI Server]
        API_Layer[FastAPI Routing & Middleware]
        Services[Business Logic & Engines]
        ML_Pipelines[XGBoost & Agronomic Yield Pipelines]
        DB_Layer[SQLAlchemy Database Session]
    end

    subgraph Storage [Persistent Storage]
        SQLite[(SQLite Database)]
        ModelCache[(ML Model Cache files)]
    end

    UI --> Router
    Router --> API_Client
    API_Client -->|HTTP Requests| API_Layer
    API_Layer --> Services
    Services --> ML_Pipelines
    Services --> DB_Layer
    ML_Pipelines --> ModelCache
    DB_Layer --> SQLite
```

## Frontend Components Architecture
The frontend is built as a universal application using Expo (React Native). It contains:
- **`app/`**: File-based routing folder (Expo Router). Subdivided into screen directories such as `(tabs)`, `carbon`, `ai`, and `auth`.
- **`components/`**: Modular visual components, grouped into functional subdirectories:
  - `components/ai/` — Climate AI and insights visualizers
  - `components/carbon/` — Carbon credit listings, marketplace, and benefits
  - `components/charts/` — Visual progress indicators and trends charts
  - `components/common/` — Reusable structure elements, theme context, headers, and footer components
  - `components/ui/` — Fine-grained styling primitives, buttons, cards, and particle effects
- **`services/`**: Communication adapters with third-party components (location, Firebase) and the REST API layer.

## Backend System Architecture
The backend is a robust FastAPI application serving AI climate intelligence and carbon credit analytics:
- **`api/`**: Declares endpoints, request validation protocols, and routers.
- **`core/`**: Central application configurations, database connections, security helpers, and logger configurations.
- **`models/`**: Declarative database models (SQLAlchemy ORM).
- **`schemas/`**: Pydantic validation models for standard request and response objects.
- **`repositories/`**: Isolated database queries separating API routers from DB direct operations.
- **`services/`**: Modular service layers containing the core logic engines (e.g. soil health scoring, carbon metrics calculation, AI reporting).
- **`ml/`**: Datasets, model caching files, training pipelines, and yield prediction model.
- **`storage/`**: Local SQLite databases, file uploads, and generated reports.
