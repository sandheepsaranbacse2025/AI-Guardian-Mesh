from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.models.database import get_db, SimulationResult
from pydantic import BaseModel
from typing import List, Dict, Optional
import random

router = APIRouter(prefix="/simulation", tags=["What-If Simulation"])

class SimulationRequest(BaseModel):
    scenario_name: str
    precipitation_level: float = 0.0
    bridges_closed: List[str] = []
    severity: float = 0.5  # 0.0 to 1.0

class SimulationResponse(BaseModel):
    id: int
    scenario_name: str
    precipitation_level: float
    bridges_closed: List[str]
    risk_score: float
    casualties_estimate: int
    resource_shortage: Dict[str, int]
    evacuation_routes: List[Dict[str, str]]

    class Config:
        from_attributes = True

@router.post("/run", response_model=SimulationResponse)
def run_simulation(req: SimulationRequest, db: Session = Depends(get_db)):
    # 1. AI Simulation Model Calculation (weighted logic simulating XGBoost/LSTM inputs)
    # Severity and precipitation levels directly influence results
    risk_score = 30.0 + (req.severity * 50.0)
    if req.precipitation_level > 5.0:
        risk_score += (req.precipitation_level * 3.0)
    if req.bridges_closed:
        risk_score += len(req.bridges_closed) * 8.0
    
    # Cap risk score at 100%
    risk_score = min(99.8, risk_score)
    
    # Casualty predictions
    casualties = int((risk_score ** 1.8) * (0.05 + req.severity * 0.1))
    
    # Resource shortage estimation
    ambulance_shortage = 0
    fire_truck_shortage = 0
    police_shortage = 0
    
    if risk_score > 60:
        ambulance_shortage = int((risk_score - 60) * 0.3)
    if req.scenario_name in ["Fire", "Chemical Leak"] or risk_score > 75:
        fire_truck_shortage = int((risk_score - 50) * 0.2)
    if req.bridges_closed or risk_score > 50:
        police_shortage = int(risk_score * 0.15)
        
    shortage = {
        "Ambulance": ambulance_shortage,
        "FireTruck": fire_truck_shortage,
        "PoliceCar": police_shortage
    }
    
    # Generate mock evacuation routes
    evac_routes = []
    if req.scenario_name == "Earthquake":
        evac_routes = [
            {"from": "Downtown Hub", "to": "Metro Park Shelter", "status": "Clear", "eta_mins": "12"},
            {"from": "West Coast Sector", "to": "St. Jude Assembly", "status": "Congested", "eta_mins": "24"}
        ]
    elif req.precipitation_level > 8.0:
        evac_routes = [
            {"from": "Main Street Underpass", "to": "North Ridge Heights", "status": "Critical Congestion", "eta_mins": "35"},
            {"from": "Lowland Residential", "to": "Highschool Gym Shelter", "status": "Clear", "eta_mins": "15"}
        ]
    else:
        evac_routes = [
            {"from": "Industrial Zone", "to": "Eastern Shelter A", "status": "Clear", "eta_mins": "10"},
            {"from": "Waterfront Boulevard", "to": "St. Jude Assembly", "status": "Normal", "eta_mins": "14"}
        ]

    # Save to database
    result = SimulationResult(
        scenario_name=req.scenario_name,
        precipitation_level=req.precipitation_level,
        bridges_closed=req.bridges_closed,
        risk_score=risk_score,
        casualties_estimate=casualties,
        resource_shortage=shortage,
        evacuation_routes=evac_routes
    )
    
    db.add(result)
    db.commit()
    db.refresh(result)
    
    return result

@router.get("/history", response_model=List[SimulationResponse])
def get_simulation_history(db: Session = Depends(get_db)):
    return db.query(SimulationResult).order_by(SimulationResult.created_at.desc()).limit(10).all()
