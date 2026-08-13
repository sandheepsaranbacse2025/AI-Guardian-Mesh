# AI Guardian Mesh | Predictive Emergency Intelligence Platform

AI Guardian Mesh is a neo-futuristic command center web application that combines multi-agent AI sensors (CCTV Vision, Weather, Traffic, Citizen Voice, IoT Infrastructure, Medical Buffers) to predict emergencies **before** they happen. It fuses these signals into a unified threat index using graph consensus reasoning and provides explainable justifications.

---

## 🚀 Key Features

* **Real-time Tactical Dashboard**: Immersive neofuturistic command console with streaming telemetry metrics and live logs.
* **Tactical GIS Map**: Interactive Leaflet overlays for traffic, water level sensors, hospitals, and dispatch locations.
* **Evidence Fusion Engine**: Node relationship graph demonstrating GNN causal reasoning.
* **What-If Sandbox Simulator**: Allows operators to toggle heavy rain, close bridges, and simulate grid casualties and evacuation delays.
* **AI Commander Assistant**: Direct natural language interaction console with audio/speech transcription simulator.
* **PDF Incident Reports**: Instantly compiles executive briefs with data tables and XAI explanations.

---

## 🛠️ Technology Stack

* **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, Recharts, React-Leaflet, Framer Motion.
* **Backend**: FastAPI (Python), SQLAlchemy.
* **Database fallback**: PostgreSQL or local SQLite file cache.
* **AI Engine**: YOLOv11 (Vision), Isolation Forest (Infrastructure Anomaly), Whisper (Citizen Speech), LSTM (Weather Threat), Graph Fusion Consensus (GNN).

---

## 📦 Getting Started & Installation

### Local Execution (No Docker)

#### 1. Setup Backend
1. Open PowerShell and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   .\venv\Scripts\Activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the uvicorn API server:
   ```bash
   python -m uvicorn main:app --reload
   ```
   The backend API will start at `http://localhost:8000`.

#### 2. Setup Frontend
1. Open a new PowerShell terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install npm packages:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` to view the platform!

---

### Execution via Docker

Ensure you have Docker and Docker Compose installed:
1. Run the entire mesh stack using docker-compose:
   ```bash
   docker-compose up --build
   ```
2. The frontend is accessible at `http://localhost:3000`, backend API at `http://localhost:8000`, PostgreSQL on `5432`, and Redis on `6379`.
