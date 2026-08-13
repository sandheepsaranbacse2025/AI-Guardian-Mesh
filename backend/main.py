import asyncio
import datetime
import random
import logging
from fastapi import FastAPI, Depends, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from backend.models.database import init_db, SessionLocal, get_db, Sensor, Weather, Traffic, Hospital, Incident, AILog
from backend.services.seeder import seed_database
from backend.websocket.stream import manager
from backend.api import auth, incidents, predictions, resources, simulation
from backend.auth.security import RoleChecker

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("AIGuardianMesh")

app = FastAPI(
    title="AI Guardian Mesh - Command Center API",
    description="Futuristic command center API with real-time evidence fusion and predictive analytics",
    version="1.0.0"
)

# CORS configurations
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Route mounting
app.include_router(auth.router, prefix="/api")
app.include_router(incidents.router, prefix="/api")
app.include_router(predictions.router, prefix="/api")
app.include_router(resources.router, prefix="/api")
app.include_router(simulation.router, prefix="/api")

@app.get("/api/health")
def health_check():
    return {"status": "operational", "system": "AI Guardian Mesh", "timestamp": datetime.datetime.utcnow()}

# WebSocket handler
@app.websocket("/ws/telemetry")
async def websocket_telemetry(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        # Send initial state
        db = SessionLocal()
        try:
            state = get_current_system_state(db)
            await websocket.send_json({"type": "INITIAL_STATE", "data": state})
        finally:
            db.close()
            
        while True:
            # Keep-alive loop
            data = await websocket.receive_text()
            # Handle incoming client messages if any
    except WebSocketDisconnect:
        manager.disconnect(websocket)

# Background streaming generator simulating live sensors
async def telemetry_streaming_task():
    logger.info("Starting background telemetry simulation task...")
    while True:
        await asyncio.sleep(4.0)  # Stream updates every 4 seconds
        db = SessionLocal()
        try:
            # 1. Simulate data updates
            update_sensors_and_telemetry(db)
            # 2. Get current system state
            state = get_current_system_state(db)
            # 3. Broadcast to all active websockets
            await manager.broadcast({"type": "TELEMETRY_UPDATE", "data": state})
        except Exception as e:
            logger.error(f"Error in telemetry streaming task: {e}")
        finally:
            db.close()

def get_current_system_state(db: Session) -> dict:
    sensors = db.query(Sensor).all()
    weather = db.query(Weather).order_by(Weather.forecast_timestamp.desc()).first()
    traffic = db.query(Traffic).all()
    hospitals = db.query(Hospital).all()
    active_incidents = db.query(Incident).filter(Incident.status != "Resolved").all()
    recent_logs = db.query(AILog).order_by(AILog.timestamp.desc()).limit(15).all()

    # Calculate live AI risk index based on current incidents and anomalies
    active_incident_count = len(active_incidents)
    anomalous_sensors = sum(1 for s in sensors if s.status != "Normal")
    base_risk = 12.0
    risk_score = base_risk + (active_incident_count * 8.5) + (anomalous_sensors * 5.0)
    if weather and weather.flood_probability > 0.4:
        risk_score += weather.flood_probability * 20.0
    risk_score = min(99.6, risk_score)

    return {
        "risk_score": round(risk_score, 1),
        "weather": {
            "temperature": weather.temperature if weather else 24.0,
            "humidity": weather.humidity if weather else 75.0,
            "wind_speed": weather.wind_speed if weather else 12.0,
            "rainfall": weather.rainfall if weather else 0.0,
            "flood_probability": weather.flood_probability if weather else 0.05,
            "alert_level": weather.alert_level if weather else "Green"
        },
        "sensors": [
            {
                "id": s.id,
                "name": s.name,
                "type": s.type,
                "value": round(s.current_value, 2),
                "threshold": s.alert_threshold,
                "status": s.status,
                "unit": s.unit,
                "latitude": s.latitude,
                "longitude": s.longitude
            } for s in sensors
        ],
        "traffic": [
            {
                "id": t.id,
                "road_name": t.road_name,
                "congestion_level": round(t.congestion_level, 2),
                "accident_probability": round(t.accident_probability, 2),
                "delay_minutes": t.delay_minutes,
                "status": t.status
            } for t in traffic
        ],
        "hospitals": [
            {
                "id": h.id,
                "name": h.name,
                "available_beds": h.available_beds,
                "total_beds": h.total_beds,
                "available_ambulances": h.available_ambulances,
                "status": h.status,
                "inflow_rate": h.patient_inflow_rate,
                "latitude": h.latitude,
                "longitude": h.longitude
            } for h in hospitals
        ],
        "active_incidents": [
            {
                "id": inc.id,
                "title": inc.title,
                "category": inc.category,
                "priority": inc.priority,
                "latitude": inc.latitude,
                "longitude": inc.longitude,
                "confidence": inc.confidence,
                "created_at": inc.created_at.isoformat()
            } for inc in active_incidents
        ],
        "recent_logs": [
            {
                "id": l.id,
                "agent_name": l.agent_name,
                "status": l.status,
                "log_message": l.log_message,
                "timestamp": l.timestamp.isoformat()
            } for l in recent_logs
        ]
    }

def update_sensors_and_telemetry(db: Session):
    # 1. Randomly update weather
    weather = db.query(Weather).order_by(Weather.forecast_timestamp.desc()).first()
    if weather:
        weather.temperature += random.uniform(-0.5, 0.5)
        # Keep temperature realistic
        weather.temperature = max(15.0, min(42.0, weather.temperature))
        weather.humidity = max(20.0, min(100.0, weather.humidity + random.uniform(-2, 2)))
        db.commit()

    # 2. Randomly update traffic levels
    traffic_items = db.query(Traffic).all()
    for t in traffic_items:
        t.congestion_level = max(0.1, min(0.98, t.congestion_level + random.uniform(-0.05, 0.05)))
        t.delay_minutes = int(t.congestion_level * 30)
        t.status = "Gridlock" if t.congestion_level > 0.85 else ("Slow" if t.congestion_level > 0.5 else "Normal")
    db.commit()

    # 3. Randomly update sensor values
    sensors = db.query(Sensor).all()
    for s in sensors:
        noise = random.uniform(-0.05, 0.05) * s.current_value
        # For water levels, keep positive
        s.current_value = max(0.1, s.current_value + noise)
        
        # Check threshold
        if s.current_value > s.alert_threshold:
            s.status = "Active"
            # Add anomaly log
            db.add(AILog(
                agent_name="Infrastructure",
                status="Anomaly",
                log_message=f"Sensor {s.name} exceeded alert threshold. Value: {s.current_value:.2f} {s.unit} (Threshold: {s.alert_threshold} {s.unit})"
            ))
        else:
            s.status = "Normal"
    db.commit()

    # 4. Low-probability incident trigger (simulating YOLOv11 CCTV vision hits)
    if random.random() < 0.08:
        categories = ["Fire", "Smoke", "Flood", "Accident", "Crowd"]
        cat = random.choice(categories)
        lat_off = random.uniform(-0.03, 0.03)
        lon_off = random.uniform(-0.03, 0.03)
        priority = "Red" if cat in ["Fire", "Flood"] else ("Orange" if cat in ["Accident", "Smoke"] else "Yellow")
        
        new_inc = Incident(
            title=f"AI Vision: {cat} detected in CCTV Sector {random.randint(1,12)}",
            description=f"Automatic CCTV detection via Vision Agent YOLOv11. Triggered at {datetime.datetime.utcnow().strftime('%H:%M:%S UTC')}. Confirming with Citizen Voice streams.",
            category=cat,
            status="Active",
            priority=priority,
            latitude=40.7128 + lat_off,
            longitude=-74.0060 + lon_off,
            confidence=round(random.uniform(0.85, 0.99), 2),
            source="CCTV"
        )
        db.add(new_inc)
        db.add(AILog(
            agent_name="Vision",
            status="Warning",
            log_message=f"Vision Agent triggered {cat} warning in Sector."
        ))
        db.commit()

# Startup trigger
@app.on_event("startup")
async def startup_event():
    logger.info("Initializing database schemas...")
    init_db()
    
    logger.info("Seeding data...")
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
        
    # Start live telemetry stream loop
    asyncio.create_task(telemetry_streaming_task())
