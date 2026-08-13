class TrafficForecaster:
    def __init__(self):
        self.model_type = "Time-Series Congestion Predictor"

    def forecast_congestion(self, current_congestion: float, hour_of_day: int, is_raining: bool) -> dict:
        """
        Predict accident probability and congestion levels for a road segment.
        """
        # Base factor based on rush hour
        rush_hour_factor = 1.0
        if (7 <= hour_of_day <= 9) or (16 <= hour_of_day <= 18):
            rush_hour_factor = 1.6
            
        weather_factor = 1.4 if is_raining else 1.0
        
        predicted_congestion = min(0.99, current_congestion * rush_hour_factor * weather_factor)
        
        # Accident risk maps non-linearly to high traffic and weather conditions
        accident_probability = min(0.95, (predicted_congestion ** 2.2) * 0.5 * weather_factor)
        
        delay_minutes = int((predicted_congestion ** 1.8) * 20.0)
        
        return {
            "predicted_congestion": round(predicted_congestion, 2),
            "accident_probability": round(accident_probability, 2),
            "delay_minutes": delay_minutes,
            "status": "Gridlock" if predicted_congestion > 0.85 else ("Slow" if predicted_congestion > 0.5 else "Normal")
        }
