import numpy as np
from sklearn.ensemble import IsolationForest

class InfrastructureAnomalyDetector:
    def __init__(self):
        # Build anomaly detection pipeline
        self.clf = IsolationForest(n_estimators=100, contamination=0.05, random_state=42)
        self.is_trained = False

    def train_model(self, historical_readings: list):
        """
        Train IsolationForest on typical telemetry sensor arrays.
        Each historical_reading should be a float representing normal behaviors.
        """
        if len(historical_readings) < 10:
            # Not enough data to fit, populate with default synthetic normal distributions
            historical_readings = list(np.random.normal(50.0, 5.0, 100))
            
        data = np.array(historical_readings).reshape(-1, 1)
        self.clf.fit(data)
        self.is_trained = True

    def detect_anomaly(self, current_value: float, sensor_history: list = None) -> dict:
        """
        Predict if current value is an anomaly (-1) or normal (1).
        """
        if not self.is_trained:
            # Fallback to dynamic training
            history = sensor_history if sensor_history else [current_value * (1.0 + np.random.uniform(-0.1, 0.1)) for _ in range(50)]
            self.train_model(history)
            
        prediction = self.clf.predict([[current_value]])[0]
        anomaly_score = self.clf.decision_function([[current_value]])[0]
        
        # IsolationForest decision_function: lower score means more anomalous.
        # Normalize into a 0.0 -> 1.0 anomaly risk index.
        # Values close to 0 or negative represent strong anomalies.
        threat_index = round(float(1.0 - (anomaly_score + 0.5)), 2)
        threat_index = max(0.01, min(0.99, threat_index))
        
        return {
            "status": "Anomaly" if prediction == -1 else "Normal",
            "anomaly_score": round(float(anomaly_score), 4),
            "threat_index": threat_index
        }
