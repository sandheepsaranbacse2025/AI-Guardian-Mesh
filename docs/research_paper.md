# Research Innovation Paper: Multi-modal Causal Graph Evidence Fusion for Emergency Mitigation

## 1. Abstract
Smart cities produce high volumes of telemetry via CCTV streams, meteorological logs, citizen voice calls, and structural sensors. However, these systems exist in isolation. This paper introduces the **AI Guardian Mesh**, a unified command platform mapping disjointed signals as a semantic directed causal graph. By executing graph consensus message-passing algorithms, we calculate a unified risk index and synthesize explainable justifications for emergency dispatches.

---

## 2. Problem Statement
Traditional dispatch platforms suffer from:
1. **Isolated Alerts**: A fire alarm triggers without verifying local wind speeds, traffic delays, or water pressure availability.
2. **False Positives**: Standard computer vision streams (YOLO) false-alert on smoke steam or crowd rushes.
3. **Black-box reasoning**: Advanced deep neural networks fail to provide human operators with verifiable rationales.

---

## 3. Architecture Overview
AI Guardian Mesh deploys six independent AI agents:
1. **Vision Agent**: YOLOv11 identifying object clusters (Fire, Smoke, Crowd, Collapsed Person).
2. **Weather Agent**: LSTM time-series forecast estimating flood margins.
3. **Traffic Agent**: Time-series predictor evaluating road segments bottlenecks.
4. **Citizen Agent**: Whisper speech transcriber mapping urgency semantic tags.
5. **Infrastructure Agent**: Isolation Forest tracing mechanical stressors anomalies.
6. **Medical Agent**: Bed utilization prediction for patient routing.

```
[Vision Detections] ──(0.35)──┐
[Citizen Panics]     ──(0.25)──┼─→ [ Evidence Fusion Graph ] ─→ Fused Threat Index (X%)
[Weather High Winds] ──(0.15)──┤               │
[Infra Anomalies]    ──(0.15)──┘               ↓
[Traffic Bottlenecks]──(0.10)──┘        Human-readable Explanation
```

---

## 4. Graph Consensus Fusion
Let each evidence source be represented as a node $v_i \in V$ with threat probability $p_i \in [0, 1]$ and model confidence $c_i \in [0, 1]$.
We define node importance coefficients $w_i$:
* $\sum w_i = 1$
* $w_{vision} = 0.35, w_{citizen} = 0.25, w_{infra} = 0.15, w_{weather} = 0.15, w_{traffic} = 0.10$.

The fused threat score $R_{fused}$ is calculated via:
$$R_{fused} = \frac{\sum_{i} (p_i \cdot c_i \cdot w_i)}{\sum_i w_i} \times 100\%$$

To verify consensus stability, the model confidence factor $C$ aggregates based on corroborated nodes:
$$C = 0.5 + (0.1 \times N_{corroborating})$$

---

## 5. Explainable AI (XAI) Synthesis
Rather than outputting a bare probability, the model compiles justifications connecting nodes.
* *Example*: If CCTV Fire alert is active AND Citizen Panic is high AND Winds are strong:
  * *Rationale*: "Fire alert confirmed via visual CCTV detectors and corroborated by urgent citizen voice logs. High winds (38km/h) amplify threat spreads."
  * *Dispatches*: Reroutes ambulances past congested paths.
