import os
import datetime
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Boolean, ForeignKey, Text, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Dual-database support: PostgreSQL or local SQLite fallback for out-of-the-box operation
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./guardian_mesh.db")

# In SQLite, we need to allow multi-thread access
if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
else:
    engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=True)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(50), default="Citizen")  # Administrator, Police, Hospital, Fire Department, Citizen
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Incident(Base):
    __tablename__ = "incidents"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String(50), nullable=False)  # Fire, Smoke, Flood, Accident, Crowd, Anomaly
    status = Column(String(50), default="Active")  # Active, Investigating, Resolved
    priority = Column(String(50), default="Yellow")  # Green, Yellow, Orange, Red, Critical
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    confidence = Column(Float, default=1.0)
    source = Column(String(50), default="System")  # CCTV, Citizen, Sensor
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    resolved_at = Column(DateTime, nullable=True)

class Prediction(Base):
    __tablename__ = "predictions"
    id = Column(Integer, primary_key=True, index=True)
    target_event = Column(String(100), nullable=False)
    probability = Column(Float, nullable=False)
    location = Column(String(100), nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    explanation = Column(Text, nullable=True)
    confidence = Column(Float, default=1.0)
    contributing_factors = Column(JSON, nullable=True)  # List of dicts: {'factor': str, 'weight': float}
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    status = Column(String(50), default="Pending")  # Pending, Occurred, Prevented

class Sensor(Base):
    __tablename__ = "sensors"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    type = Column(String(50), nullable=False)  # WaterLevel, AirQuality, Electricity, BridgeStrain, Sewage
    location_name = Column(String(100), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    status = Column(String(50), default="Normal")  # Normal, Active, Error
    current_value = Column(Float, nullable=False)
    alert_threshold = Column(Float, nullable=False)
    unit = Column(String(20), nullable=False)
    last_updated = Column(DateTime, default=datetime.datetime.utcnow)

class Weather(Base):
    __tablename__ = "weather"
    id = Column(Integer, primary_key=True, index=True)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    wind_speed = Column(Float, nullable=False)
    rainfall = Column(Float, nullable=False)
    flood_probability = Column(Float, nullable=False)
    alert_level = Column(String(50), default="Green")  # Green, Yellow, Orange, Red
    forecast_timestamp = Column(DateTime, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Traffic(Base):
    __tablename__ = "traffic"
    id = Column(Integer, primary_key=True, index=True)
    road_name = Column(String(100), nullable=False)
    congestion_level = Column(Float, nullable=False)  # 0.0 to 1.0
    accident_probability = Column(Float, nullable=False)
    delay_minutes = Column(Integer, default=0)
    status = Column(String(50), default="Normal")  # Normal, Slow, Gridlock
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

class Hospital(Base):
    __tablename__ = "hospitals"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    total_beds = Column(Integer, nullable=False)
    available_beds = Column(Integer, nullable=False)
    total_ambulances = Column(Integer, nullable=False)
    available_ambulances = Column(Integer, nullable=False)
    patient_inflow_rate = Column(Float, default=0.0)  # patients per hour
    status = Column(String(50), default="Normal")  # Normal, Warning, Overload
    last_updated = Column(DateTime, default=datetime.datetime.utcnow)

class Resource(Base):
    __tablename__ = "resources"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    type = Column(String(50), nullable=False)  # Ambulance, FireTruck, PoliceCar, RescueBoat
    quantity = Column(Integer, default=1)
    available = Column(Integer, default=1)
    status = Column(String(50), default="Stationed")  # Stationed, Deployed, Maintenance
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    last_updated = Column(DateTime, default=datetime.datetime.utcnow)

class CitizenReport(Base):
    __tablename__ = "citizen_reports"
    id = Column(Integer, primary_key=True, index=True)
    phone_number = Column(String(20), nullable=True)
    transcript = Column(Text, nullable=False)
    sentiment = Column(String(50), default="Neutral")  # Fear, Anger, Calm, Panic
    priority = Column(String(50), default="Medium")  # Low, Medium, High, Urgent
    emotion = Column(String(50), default="Neutral")
    audio_file_path = Column(String(255), nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

class SimulationResult(Base):
    __tablename__ = "simulation_results"
    id = Column(Integer, primary_key=True, index=True)
    scenario_name = Column(String(100), nullable=False)  # Close Bridge, Earthquake, etc.
    precipitation_level = Column(Float, default=0.0)
    bridges_closed = Column(JSON, nullable=True)  # List of strings
    risk_score = Column(Float, nullable=False)
    casualties_estimate = Column(Integer, default=0)
    resource_shortage = Column(JSON, nullable=True)
    evacuation_routes = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AILog(Base):
    __tablename__ = "ai_logs"
    id = Column(Integer, primary_key=True, index=True)
    agent_name = Column(String(50), nullable=False)  # Vision, Weather, Traffic, etc.
    status = Column(String(50), nullable=False)  # Success, Warning, Anomaly
    log_message = Column(Text, nullable=False)
    error_details = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
