import math
import random

class WeatherLSTM:
    def __init__(self):
        self.seq_len = 24  # Lookback sequence
        self.hidden_dim = 64

    def predict_flood_probability(self, historical_rain_mm: list) -> list:
        """
        Takes list of rainfall levels for last 24 hours.
        Applies a simulated LSTM recurrence loop forecasting the next 6 hours of flood risk.
        """
        if len(historical_rain_mm) < self.seq_len:
            # Pad sequence if too short
            historical_rain_mm = [0.0] * (self.seq_len - len(historical_rain_mm)) + historical_rain_mm
        
        predictions = []
        # LSTM simulated math update states:
        current_risk_state = 0.05
        
        # Accumulate memory state of preceding rainfall
        for rain in historical_rain_mm:
            current_risk_state = 0.85 * current_risk_state + 0.15 * (rain / 20.0)
        
        # Predict 6 hours into future
        future_trend = 1.0  # Assumes rain continues
        for hour in range(1, 7):
            # Sigmoidal output activation
            prob = 1.0 / (1.0 + math.exp(-10.0 * (current_risk_state - 0.5)))
            predictions.append({
                "hour_ahead": hour,
                "probability": round(min(0.99, max(0.01, prob)), 2)
            })
            # Decay or surge based on trend
            current_risk_state += random.uniform(-0.02, 0.08) * future_trend
            
        return predictions
