import math

class MedicalAgentOverload:
    def __init__(self):
        pass

    def calculate_distance(self, lat1: float, lon1: float, lat2: float, lon2: float) -> float:
        """
        Haversine distance between coordinates in kilometers.
        """
        R = 6371.0 # Earth radius
        
        dlat = math.radians(lat2 - lat1)
        dlon = math.radians(lon2 - lon1)
        
        a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        
        return round(R * c, 2)

    def evaluate_hospitals(self, incident_lat: float, incident_lon: float, hospitals_list: list) -> dict:
        """
        Evaluate hospital availability buffers and recommend closest fit.
        """
        evaluations = []
        for h in hospitals_list:
            dist = self.calculate_distance(incident_lat, incident_lon, h.get("latitude"), h.get("longitude"))
            
            # Predict overload index: combinations of available beds vs inflow rate
            occupancy_rate = 1.0 - (h.get("available_beds") / h.get("total_beds"))
            
            # Higher values mean higher risk of delay / overload
            overload_risk = occupancy_rate * 0.7 + (h.get("inflow_rate") / 30.0) * 0.3
            overload_risk = min(0.99, max(0.01, overload_risk))
            
            status = "Normal"
            if overload_risk > 0.8:
                status = "Overload"
            elif overload_risk > 0.5:
                status = "Warning"
                
            evaluations.append({
                "id": h.get("id"),
                "name": h.get("name"),
                "distance_km": dist,
                "overload_probability": round(overload_risk, 2),
                "status": status,
                "available_beds": h.get("available_beds")
            })
            
        # Sort recommendations: closest hospital with available beds first, avoiding overloaded ones
        recommendations = sorted(
            evaluations,
            key=lambda x: (x["status"] == "Overload", x["distance_km"])
        )
        
        return {
            "evaluations": evaluations,
            "recommended_hospital": recommendations[0] if recommendations else None
        }
