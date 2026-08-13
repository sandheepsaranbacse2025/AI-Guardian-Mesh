from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.models.database import get_db, Hospital, Resource, Sensor
from pydantic import BaseModel
from typing import List, Dict
import datetime

router = APIRouter(prefix="/resources", tags=["Resources"])

class HospitalResponse(BaseModel):
    id: int
    name: str
    latitude: float
    longitude: float
    total_beds: int
    available_beds: int
    total_ambulances: int
    available_ambulances: int
    patient_inflow_rate: float
    status: str
    last_updated: datetime.datetime

    class Config:
        from_attributes = True

class EmergencyResourceResponse(BaseModel):
    id: int
    name: str
    type: str
    quantity: int
    available: int
    status: str
    latitude: float
    longitude: float
    last_updated: datetime.datetime

    class Config:
        from_attributes = True

class SensorResponse(BaseModel):
    id: int
    name: str
    type: str
    location_name: str
    latitude: float
    longitude: float
    status: str
    current_value: float
    alert_threshold: float
    unit: str
    last_updated: datetime.datetime

    class Config:
        from_attributes = True

@router.get("/hospitals", response_model=List[HospitalResponse])
def get_hospitals(db: Session = Depends(get_db)):
    return db.query(Hospital).all()

@router.get("/responders", response_model=List[EmergencyResourceResponse])
def get_responders(db: Session = Depends(get_db)):
    return db.query(Resource).all()

@router.get("/sensors", response_model=List[SensorResponse])
def get_sensors(db: Session = Depends(get_db)):
    return db.query(Sensor).all()

@router.get("/summary")
def get_resource_summary(db: Session = Depends(get_db)):
    hospitals = db.query(Hospital).all()
    responders = db.query(Resource).all()
    sensors = db.query(Sensor).all()

    total_beds = sum(h.total_beds for h in hospitals)
    avail_beds = sum(h.available_beds for h in hospitals)
    total_ambulances = sum(r.quantity for r in responders if r.type == "Ambulance")
    avail_ambulances = sum(r.available for r in responders if r.type == "Ambulance")
    total_fire_trucks = sum(r.quantity for r in responders if r.type == "FireTruck")
    avail_fire_trucks = sum(r.available for r in responders if r.type == "FireTruck")
    total_police_cars = sum(r.quantity for r in responders if r.type == "PoliceCar")
    avail_police_cars = sum(r.available for r in responders if r.type == "PoliceCar")
    
    anomalous_sensors = sum(1 for s in sensors if s.status != "Normal")

    return {
        "beds": {
            "total": total_beds,
            "available": avail_beds,
            "utilization": round(((total_beds - avail_beds) / total_beds) * 100, 1) if total_beds > 0 else 0
        },
        "responders": {
            "ambulances": {"total": total_ambulances, "available": avail_ambulances},
            "fire_trucks": {"total": total_fire_trucks, "available": avail_fire_trucks},
            "police_cars": {"total": total_police_cars, "available": avail_police_cars}
        },
        "sensors": {
            "total": len(sensors),
            "anomalous": anomalous_sensors
        }
    }
