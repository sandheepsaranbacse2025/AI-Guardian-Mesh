class EvidenceFusionEngine:
    def __init__(self):
        # Maps input sources to relative node coefficients
        self.node_weights = {
            "vision": 0.35,      # High accuracy visual validation
            "citizen": 0.25,     # Direct observer reports
            "weather": 0.15,     # Aggravating environmental variables
            "traffic": 0.10,     # Accessibility bottlenecks
            "infrastructure": 0.15 # Primary mechanical warnings
        }

    def fuse_evidence(self, vision_conf: float, citizen_urgency: str, wind_speed: float, road_blocked: bool, infra_threat: float) -> dict:
        """
        GNN-style weighted consensus reasoning.
        Builds a relationship map to compile unified event risk and natural language justification.
        """
        score = 0.0
        explanations = []
        
        # 1. Vision Node
        if vision_conf > 0.0:
            score += vision_conf * self.node_weights["vision"]
            explanations.append(f"Vision Agent YOLO detected hazard in CCTV with {int(vision_conf * 100)}% accuracy.")
            
        # 2. Citizen Node
        citizen_score = 0.0
        if citizen_urgency == "Urgent":
            citizen_score = 0.95
        elif citizen_urgency == "High":
            citizen_score = 0.75
        elif citizen_urgency == "Medium":
            citizen_score = 0.45
        
        if citizen_score > 0.0:
            score += citizen_score * self.node_weights["citizen"]
            explanations.append(f"Citizen Voice Agent Whisper parsed emergency phone transcript as '{citizen_urgency}' priority.")
            
        # 3. Weather Node (Wind speeds exacerbate fires / floods)
        weather_factor = min(1.0, wind_speed / 45.0)
        score += weather_factor * self.node_weights["weather"]
        if weather_factor > 0.4:
            explanations.append(f"Weather Agent registered high wind speeds ({wind_speed} km/h), amplifying spread potential.")
            
        # 4. Traffic Node
        if road_blocked:
            score += 1.0 * self.node_weights["traffic"]
            explanations.append("Traffic Agent signaled complete road blockage, delaying dispatch times.")
            
        # 5. Infrastructure Node
        if infra_threat > 0.2:
            score += infra_threat * self.node_weights["infrastructure"]
            explanations.append(f"Infrastructure Agent Isolation Forest registered sensor anomaly threat index at {int(infra_threat * 100)}%.")

        # Normalize score into a final fused percentage
        max_possible = sum(self.node_weights.values())
        fused_score = (score / max_possible) * 100.0
        # Cap range
        fused_score = min(99.6, max(1.0, fused_score))
        
        # Determine confidence factor of the model based on number of active corroborating nodes
        active_nodes = sum(1 for v in [vision_conf > 0, citizen_score > 0, weather_factor > 0.4, road_blocked, infra_threat > 0.2] if v)
        confidence_factor = 0.5 + (active_nodes * 0.1)

        return {
            "risk_score": round(fused_score, 1),
            "confidence": round(confidence_factor, 2),
            "evidence_list": explanations,
            "justification": f"Fusing intelligence across {active_nodes} active agent nodes. " + " ".join(explanations)
        }
