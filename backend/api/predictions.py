from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.models.database import get_db, Prediction
from pydantic import BaseModel
from typing import List, Optional
import datetime

router = APIRouter(prefix="/predictions", tags=["Predictions"])

class PredictionResponse(BaseModel):
    id: int
    target_event: str
    probability: float
    location: str
    latitude: Optional[float]
    longitude: Optional[float]
    explanation: Optional[str]
    confidence: float
    contributing_factors: Optional[list]
    timestamp: datetime.datetime
    status: str

    class Config:
        from_attributes = True

@router.get("", response_model=List[PredictionResponse])
def get_predictions(status: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(Prediction)
    if status:
        query = query.filter(Prediction.status == status)
    return query.order_by(Prediction.probability.desc()).all()
