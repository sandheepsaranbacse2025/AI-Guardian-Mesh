import random

class VisionAgentYOLO:
    def __init__(self):
        self.classes = ["Fire", "Smoke", "Flood", "Accident", "Crowd", "Fallen Person", "Road Blockage"]
        self.device = "CPU (Edge Mode Optimized)"

    def detect_in_frame(self, frame_id: int) -> dict:
        """
        Simulate YOLOv11 inference on a video frame.
        In a production pipeline, this loads ultralytics YOLO model:
            model = YOLO("yolov11-emergency.pt")
            results = model(frame)
        """
        # 4% chance of detecting a hazard in any random CCTV scan frame
        detected = random.random() < 0.05
        detections = []

        if detected:
            num_objects = random.randint(1, 3)
            for _ in range(num_objects):
                cls = random.choice(self.classes)
                conf = round(random.uniform(0.78, 0.98), 2)
                # Normalized bounding box coordinates [x_min, y_min, x_max, y_max]
                x_min = round(random.uniform(0.05, 0.5), 2)
                y_min = round(random.uniform(0.05, 0.5), 2)
                x_max = round(x_min + random.uniform(0.1, 0.4), 2)
                y_max = round(y_min + random.uniform(0.1, 0.4), 2)
                
                detections.append({
                    "class": cls,
                    "confidence": conf,
                    "bbox": [x_min, y_min, x_max, y_max]
                })

        return {
            "status": "success",
            "device": self.device,
            "detections": detections,
            "total_detected": len(detections)
        }
