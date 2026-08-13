import random
import datetime
from sqlalchemy.orm import Session
from backend.models.database import User, Incident, Prediction, Sensor, Weather, Traffic, Hospital, Resource, CitizenReport, AILog
from backend.auth.security import get_password_hash

# Center coordinates for Neo-Carthage (Metropolitan Command Area)
LAT_CENTER = 40.7128
LON_CENTER = -74.0060

def seed_database(db: Session):
    # 1. Seed Users (if they don't exist)
    if db.query(User).count() == 0:
        users = [
            User(username="admin", hashed_password=get_password_hash("admin123"), role="Administrator", email="admin@guardian.gov"),
            User(username="police_hq", hashed_password=get_password_hash("police123"), role="Police", email="hq@police.gov"),
            User(username="hospital_central", hashed_password=get_password_hash("hospital123"), role="Hospital", email="er@hospital.org"),
            User(username="fire_station1", hashed_password=get_password_hash("fire123"), role="Fire Department", email="station1@fire.gov"),
            User(username="citizen_john", hashed_password=get_password_hash("citizen123"), role="Citizen", email="john@citizen.net"),
        ]
        db.add_all(users)
        db.commit()

    # 2. Seed Hospitals
    if db.query(Hospital).count() == 0:
        hospitals = [
            Hospital(name="Neo-Carthage General Hospital", latitude=LAT_CENTER+0.015, longitude=LON_CENTER-0.012, total_beds=500, available_beds=142, total_ambulances=15, available_ambulances=4, patient_inflow_rate=12.5, status="Warning"),
            Hospital(name="St. Jude Emergency Center", latitude=LAT_CENTER-0.022, longitude=LON_CENTER+0.018, total_beds=300, available_beds=180, total_ambulances=10, available_ambulances=8, patient_inflow_rate=4.2, status="Normal"),
            Hospital(name="Metro Trauma Center", latitude=LAT_CENTER+0.005, longitude=LON_CENTER+0.025, total_beds=450, available_beds=35, total_ambulances=20, available_ambulances=1, patient_inflow_rate=24.1, status="Overload"),
            Hospital(name="Westside Clinic & Surgery", latitude=LAT_CENTER-0.008, longitude=LON_CENTER-0.030, total_beds=200, available_beds=122, total_ambulances=6, available_ambulances=4, patient_inflow_rate=2.8, status="Normal"),
            Hospital(name="Children's Guardian Hospital", latitude=LAT_CENTER+0.028, longitude=LON_CENTER-0.002, total_beds=250, available_beds=110, total_ambulances=8, available_ambulances=5, patient_inflow_rate=5.0, status="Normal"),
        ]
        db.add_all(hospitals)
        db.commit()

    # 3. Seed Resources
    if db.query(Resource).count() == 0:
        resources = []
        resource_types = [
            ("Ambulance", "AMB-"),
            ("FireTruck", "FRT-"),
            ("PoliceCar", "POL-"),
            ("RescueBoat", "RBT-")
        ]
        for i in range(40):
            res_type, prefix = random.choice(resource_types)
            lat_off = random.uniform(-0.04, 0.04)
            lon_off = random.uniform(-0.04, 0.04)
            resources.append(Resource(
                name=f"{prefix}{1000 + i}",
                type=res_type,
                quantity=1,
                available=random.choice([0, 1]),
                status=random.choice(["Stationed", "Deployed", "Maintenance"]),
                latitude=LAT_CENTER + lat_off,
                longitude=LON_CENTER + lon_off
            ))
        db.add_all(resources)
        db.commit()

    # 4. Seed Sensors (to simulate IoT telemetry)
    sensors = []
    if db.query(Sensor).count() == 0:
        sensor_configs = [
            ("WaterLevel", "Hudson River Gauge North", LAT_CENTER+0.035, LON_CENTER-0.025, 4.2, 5.0, "m"),
            ("WaterLevel", "East River Basin South", LAT_CENTER-0.028, LON_CENTER+0.015, 2.1, 4.0, "m"),
            ("AirQuality", "Midtown AQI Sensor", LAT_CENTER+0.008, LON_CENTER-0.005, 52.0, 150.0, "AQI"),
            ("AirQuality", "Industrial Sector East", LAT_CENTER-0.015, LON_CENTER+0.035, 115.0, 150.0, "AQI"),
            ("Electricity", "Grid Substation Alpha", LAT_CENTER+0.022, LON_CENTER+0.021, 98.4, 110.0, "kV"),
            ("Electricity", "Downtown Substation Beta", LAT_CENTER-0.005, LON_CENTER-0.018, 97.1, 110.0, "kV"),
            ("BridgeStrain", "Guardian Gate Bridge Strain", LAT_CENTER+0.042, LON_CENTER+0.005, 14.8, 30.0, "mm"),
            ("BridgeStrain", "South Archway Overpass Strain", LAT_CENTER-0.032, LON_CENTER-0.022, 8.2, 25.0, "mm"),
            ("Sewage", "Sewer Level - Main Arterial A", LAT_CENTER-0.012, LON_CENTER+0.002, 65.0, 85.0, "%"),
            ("Sewage", "Sewer Level - Sub-district B", LAT_CENTER+0.015, LON_CENTER-0.032, 42.0, 80.0, "%")
        ]
        for s_type, name, lat, lon, val, threshold, unit in sensor_configs:
            sensor = Sensor(
                name=name,
                type=s_type,
                location_name=name.split(" - ")[0],
                latitude=lat,
                longitude=lon,
                status="Normal",
                current_value=val,
                alert_threshold=threshold,
                unit=unit,
                last_updated=datetime.datetime.utcnow()
            )
            sensors.append(sensor)
            db.add(sensor)
        db.commit()

    # 5. Seed 5000 Sensor Readings / Telemetry Log
    # In SQLite, adding 5000 individual records can take some time. Let's do it in bulk quickly.
    # We will simulate 500 historical readings for each of the 10 sensors (total 5000 records).
    # Since we store historical readings in AILog or as dynamic logs, let's write them to AILogs.
    if db.query(AILog).count() == 0:
        logs = []
        base_time = datetime.datetime.utcnow() - datetime.timedelta(days=5)
        for i in range(5000):
            agent = random.choice(["Vision", "Weather", "Traffic", "CitizenVoice", "Infrastructure", "Medical"])
            status_val = random.choices(["Success", "Warning", "Anomaly"], weights=[0.92, 0.06, 0.02])[0]
            
            # Formulate message
            if agent == "Vision":
                msg = f"CCTV feed {random.randint(1,100)} processed. Detections: {random.choice(['None', 'Crowd', 'Accident', 'Fallen Person'])}."
            elif agent == "Weather":
                msg = f"Weather report updated: Temp={random.uniform(20,35):.1f}C, Humidity={random.uniform(40,95):.0f}%."
            elif agent == "Traffic":
                msg = f"Road segment congestion updated: Congestion={random.uniform(0.1,0.95):.2f}."
            elif agent == "CitizenVoice":
                msg = f"Whisper processed citizen call. Transcription: '{random.choice(['Help, there is smoke', 'Tree fell on car', 'Heavy rain flooding basement'])}'"
            elif agent == "Infrastructure":
                msg = f"IoT sensor logged: CurrentValue={random.uniform(5.0, 120.0):.2f}"
            else:
                msg = f"Hospital beds capacity telemetry logged. Available={random.randint(10, 200)}"

            logs.append(AILog(
                agent_name=agent,
                status=status_val,
                log_message=msg,
                timestamp=base_time + datetime.timedelta(minutes=i * 1.4)
            ))
        # Use bulk insert for efficiency
        db.bulk_save_objects(logs)
        db.commit()

    # 6. Seed 1000 CCTV / Vision Events (represented as Incidents)
    # We will add 1000 historical incidents from CCTV or other sources, most of them "Resolved".
    if db.query(Incident).count() == 0:
        incidents = []
        categories = ["Fire", "Smoke", "Flood", "Accident", "Crowd", "Road Blockage"]
        statuses = ["Resolved"] * 950 + ["Active"] * 40 + ["Investigating"] * 10
        priorities = ["Green", "Yellow", "Orange", "Red", "Critical"]
        weights_priority = [0.4, 0.3, 0.2, 0.07, 0.03]
        
        base_time = datetime.datetime.utcnow() - datetime.timedelta(days=10)
        
        for i in range(1000):
            cat = random.choice(categories)
            status_val = statuses[i]
            prio = random.choices(priorities, weights=weights_priority)[0]
            lat_off = random.uniform(-0.05, 0.05)
            lon_off = random.uniform(-0.05, 0.05)
            
            created = base_time + datetime.timedelta(minutes=i * 14.4)
            resolved = None
            if status_val == "Resolved":
                resolved = created + datetime.timedelta(minutes=random.randint(30, 240))
                
            incidents.append(Incident(
                title=f"CCTV: {cat} alert in Sector {random.randint(1, 10)}",
                description=f"Automatic YOLOv11 identification of {cat} anomaly. Verification index match: {random.uniform(85,99):.1f}%.",
                category=cat,
                status=status_val,
                priority=prio,
                latitude=LAT_CENTER + lat_off,
                longitude=LON_CENTER + lon_off,
                confidence=random.uniform(0.75, 0.99),
                source="CCTV",
                created_at=created,
                resolved_at=resolved
            ))
        db.bulk_save_objects(incidents)
        db.commit()

    # 7. Seed Citizen Calls / Audio reports
    if db.query(CitizenReport).count() == 0:
        reports = [
            CitizenReport(phone_number="+15550199", transcript="There's a fire breaking out in the waste dumpster behind the central shopping plaza! Winds are strong and pushing it towards the warehouse.", sentiment="Panic", priority="High", emotion="Fear", latitude=LAT_CENTER+0.009, longitude=LON_CENTER-0.012),
            CitizenReport(phone_number="+15550241", transcript="The main underpass on Route 9 is completely underwater. Two cars are stuck. Please send help immediately!", sentiment="Panic", priority="Urgent", emotion="Panic", latitude=LAT_CENTER-0.021, longitude=LON_CENTER+0.008),
            CitizenReport(phone_number="+15550388", transcript="Hello, just reporting a traffic light failure on 5th Ave and Broadway. Traffic is backing up but no accidents yet.", sentiment="Calm", priority="Medium", emotion="Neutral", latitude=LAT_CENTER+0.011, longitude=LON_CENTER+0.019),
            CitizenReport(phone_number="+15550999", transcript="A large crowd is forming near the stadium and blocking the emergency exit gates. People are getting shoved. It looks dangerous.", sentiment="Fear", priority="High", emotion="Anger", latitude=LAT_CENTER+0.029, longitude=LON_CENTER-0.025),
            CitizenReport(phone_number="+15551102", transcript="I hear a strange cracking sound coming from the concrete support of the East Canal Bridge. It looks like some debris hit it.", sentiment="Concern", priority="High", emotion="Fear", latitude=LAT_CENTER-0.018, longitude=LON_CENTER-0.029),
        ]
        db.add_all(reports)
        db.commit()

    # 8. Seed Weather history & predictions
    if db.query(Weather).count() == 0:
        weather_records = []
        base_time = datetime.datetime.utcnow() - datetime.timedelta(hours=24)
        for i in range(48):  # 24h history + 24h forecast
            rain = random.uniform(0, 15) if i > 18 else random.uniform(0, 2)
            prob = min(0.98, (rain * 6) / 100.0 + (0.2 if i > 18 else 0.05))
            weather_records.append(Weather(
                temperature=random.uniform(22, 28),
                humidity=random.uniform(60, 95),
                wind_speed=random.uniform(5, 35),
                rainfall=rain,
                flood_probability=prob,
                alert_level="Orange" if prob > 0.7 else ("Yellow" if prob > 0.4 else "Green"),
                forecast_timestamp=base_time + datetime.timedelta(hours=i)
            ))
        db.add_all(weather_records)
        db.commit()

    # 9. Seed Traffic Congestion
    if db.query(Traffic).count() == 0:
        roads = ["Broadway Expressway", "Hudson River Parkway", "FDR Drive", "Grand Central Arterial", "Lexington Boulevard", "Canal Street Overpass"]
        traffic_records = []
        for rd in roads:
            cong = random.uniform(0.2, 0.95)
            p_accident = cong * 0.4
            delay = int(cong * 25)
            traffic_records.append(Traffic(
                road_name=rd,
                congestion_level=cong,
                accident_probability=p_accident,
                delay_minutes=delay,
                status="Gridlock" if cong > 0.85 else ("Slow" if cong > 0.5 else "Normal")
            ))
        db.add_all(traffic_records)
        db.commit()

    # 10. Seed Active Predictions
    if db.query(Prediction).count() == 0:
        predictions = [
            Prediction(target_event="Severe Flood: Route 9 Underpass", probability=0.92, location="Route 9 Underpass", latitude=LAT_CENTER-0.021, longitude=LON_CENTER+0.008, explanation="Rainfall exceeds 12mm/hr. Sewer Level sensor is at 89% capacity. Local traffic slowing down, blocking storm drains.", confidence=0.88, status="Pending", contributing_factors=[{"factor": "Rainfall Intensity", "weight": 0.45}, {"factor": "Sewer Level Capacity", "weight": 0.35}, {"factor": "Drain Obstruction", "weight": 0.20}]),
            Prediction(target_event="Critical Ambulance Delay: West Side", probability=0.78, location="West Sector District", latitude=LAT_CENTER-0.008, longitude=LON_CENTER-0.030, explanation="Canal Street Overpass congestion has reached 88% bottleneck. Available ambulances in Metro Trauma Center are down to 1. Predicted transit time to West Sector exceeds 14 mins.", confidence=0.81, status="Pending", contributing_factors=[{"factor": "Route Congestion", "weight": 0.50}, {"factor": "Ambulance Shortage", "weight": 0.30}, {"factor": "Patient Inflow Surge", "weight": 0.20}]),
            Prediction(target_event="Structural Failure Risk: East Canal Bridge", probability=0.64, location="East Canal Bridge", latitude=LAT_CENTER-0.018, longitude=LON_CENTER-0.029, explanation="IoT strain gauges report values crossing threshold (18.2mm). Citizen voice intelligence reports crack auditory warning. Wind gusts expected to hit 45km/h in next 2 hours.", confidence=0.72, status="Pending", contributing_factors=[{"factor": "IoT Sensor Anomaly", "weight": 0.55}, {"factor": "Citizen Acoustic Report", "weight": 0.25}, {"factor": "Wind Gust Forecast", "weight": 0.20}]),
        ]
        db.add_all(predictions)
        db.commit()
