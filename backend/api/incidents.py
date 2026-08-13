import datetime
from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from backend.models.database import get_db, Incident
from backend.reports.pdf_generator import generate_pdf_report
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter(prefix="/incidents", tags=["Incidents"])

class IncidentCreate(BaseModel):
    title: str
    description: str
    category: str
    priority: str
    latitude: float
    longitude: float
    confidence: float = 1.0
    source: str = "System"

class IncidentResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    category: str
    status: str
    priority: str
    latitude: float
    longitude: float
    confidence: float
    source: str
    created_at: datetime.datetime
    resolved_at: Optional[datetime.datetime]

    class Config:
        from_attributes = True

@router.get("", response_model=List[IncidentResponse])
def get_incidents(status: Optional[str] = None, category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(Incident)
    if status:
        query = query.filter(Incident.status == status)
    if category:
        query = query.filter(Incident.category == category)
    # Return latest incidents first
    return query.order_by(Incident.created_at.desc()).limit(100).all()

@router.post("", response_model=IncidentResponse)
def create_incident(incident_in: IncidentCreate, db: Session = Depends(get_db)):
    incident = Incident(
        title=incident_in.title,
        description=incident_in.description,
        category=incident_in.category,
        priority=incident_in.priority,
        latitude=incident_in.latitude,
        longitude=incident_in.longitude,
        confidence=incident_in.confidence,
        source=incident_in.source,
        status="Active",
        created_at=datetime.datetime.utcnow()
    )
    db.add(incident)
    db.commit()
    db.refresh(incident)
    return incident

@router.get("/{incident_id}", response_model=IncidentResponse)
def get_incident(incident_id: int, db: Session = Depends(get_db)):
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    return incident

@router.post("/{incident_id}/resolve", response_model=IncidentResponse)
def resolve_incident(incident_id: int, db: Session = Depends(get_db)):
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    incident.status = "Resolved"
    incident.resolved_at = datetime.datetime.utcnow()
    db.commit()
    db.refresh(incident)
    return incident

@router.get("/{incident_id}/report")
def download_incident_report(incident_id: int, db: Session = Depends(get_db)):
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    
    incident_data = {
        "id": incident.id,
        "title": incident.title,
        "description": incident.description,
        "category": incident.category,
        "status": incident.status,
        "priority": incident.priority,
        "latitude": incident.latitude,
        "longitude": incident.longitude,
        "confidence": incident.confidence,
        "source": incident.source,
        "created_at": incident.created_at.strftime('%Y-%m-%d %H:%M:%S UTC')
    }
    
    pdf_buffer = generate_pdf_report(incident_data)
    
    filename = f"Incident_Report_{incident.id}.pdf"
    headers = {
        'Content-Disposition': f'attachment; filename="{filename}"'
    }
    return Response(content=pdf_buffer.getvalue(), media_type="application/pdf", headers=headers)
