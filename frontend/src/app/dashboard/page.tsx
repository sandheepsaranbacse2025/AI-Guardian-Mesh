"use client";

import React, { useState, useEffect } from "react";
import { 
  Zap, AlertTriangle, Shield, HeartPulse, CloudRain, Car, Eye, 
  Activity, Bell, Users, Download, ArrowRight, Play, RefreshCw 
} from "lucide-react";
import CommandMap from "@/components/CommandMap";
import SensorAnalytics from "@/components/SensorAnalytics";
import FusionEngine from "@/components/FusionEngine";

export default function Dashboard() {
  const [telemetry, setTelemetry] = useState<any>(null);
  const [socketStatus, setSocketStatus] = useState<"CONNECTED" | "DISCONNECTED" | "CONNECTING">("CONNECTING");
  const [selectedIncident, setSelectedIncident] = useState<any>(null);
  const [mapLayers, setMapLayers] = useState({
    traffic: true,
    flood: true,
    fire: true,
    hospitals: true,
    sensors: true
  });

  // Connect to live WebSocket feed
  useEffect(() => {
    let ws: WebSocket;
    let fallbackInterval: NodeJS.Timeout;

    const connectWebSocket = () => {
      setSocketStatus("CONNECTING");
      ws = new WebSocket("ws://localhost:8000/ws/telemetry");

      ws.onopen = () => {
        setSocketStatus("CONNECTED");
        console.log("WebSocket connected to telemetry server.");
      };

      ws.onmessage = (event) => {
        const payload = JSON.parse(event.data);
        if (payload.type === "INITIAL_STATE" || payload.type === "TELEMETRY_UPDATE") {
          setTelemetry(payload.data);
        }
      };

      ws.onerror = (err) => {
        console.error("WebSocket error, falling back to simulated telemetry.");
        setSocketStatus("DISCONNECTED");
        triggerSimulatedFallback();
      };

      ws.onclose = () => {
        setSocketStatus("DISCONNECTED");
        triggerSimulatedFallback();
      };
    };

    const triggerSimulatedFallback = () => {
      // Clear previous fallback if any
      if (fallbackInterval) clearInterval(fallbackInterval);
      
      console.log("Simulating telemetry updates client-side.");
      // Load initial mock structure
      const initialMock = getMockTelemetryState();
      setTelemetry(initialMock);

      fallbackInterval = setInterval(() => {
        setTelemetry((prev: any) => {
          if (!prev) return getMockTelemetryState();
          
          // Randomly update weather and traffic
          const updatedWeather = {
            ...prev.weather,
            temperature: Math.max(18, Math.min(38, prev.weather.temperature + (Math.random() - 0.5))),
            rainfall: Math.max(0, prev.weather.rainfall + (Math.random() - 0.5))
          };

          const updatedSensors = prev.sensors.map((s: any) => {
            const noise = (Math.random() - 0.5) * 0.1 * s.value;
            const newVal = Math.max(0.1, s.value + noise);
            return {
              ...s,
              value: parseFloat(newVal.toFixed(2)),
              status: newVal > s.threshold ? "Active" : "Normal"
            };
          });

          // Add a new mock incident sometimes
          let updatedIncidents = [...prev.active_incidents];
          if (Math.random() < 0.1) {
            const categories = ["Fire", "Smoke", "Flood", "Accident", "Crowd"];
            const cat = categories[Math.floor(Math.random() * categories.length)];
            const lat = 40.7128 + (Math.random() - 0.5) * 0.05;
            const lon = -74.0060 + (Math.random() - 0.5) * 0.05;
            updatedIncidents.unshift({
              id: Date.now(),
              title: `AI Vision: Simulated ${cat} in Sector ${Math.floor(Math.random() * 10) + 1}`,
              category: cat,
              priority: cat === "Fire" || cat === "Flood" ? "Red" : "Orange",
              latitude: lat,
              longitude: lon,
              confidence: parseFloat((0.75 + Math.random() * 0.23).toFixed(2)),
              created_at: new Date().toISOString()
            });
          }

          // Keep incidents capped
          if (updatedIncidents.length > 8) updatedIncidents.pop();

          // Calculate fused risk index based on counts
          const riskVal = Math.min(99.6, 15 + updatedIncidents.length * 9.5 + updatedSensors.filter((s:any) => s.status !== "Normal").length * 4.5);

          return {
            ...prev,
            risk_score: parseFloat(riskVal.toFixed(1)),
            weather: updatedWeather,
            sensors: updatedSensors,
            active_incidents: updatedIncidents
          };
        });
      }, 4000);
    };

    connectWebSocket();

    return () => {
      if (ws) ws.close();
      if (fallbackInterval) clearInterval(fallbackInterval);
    };
  }, []);

  const toggleLayer = (layer: keyof typeof mapLayers) => {
    setMapLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Metrics HUD */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Risk index meter */}
        <div className="glass-panel p-5 border-cyan-500/15 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-display text-slate-400 uppercase tracking-wider">COMMAND BRAIN RISK INDEX</span>
            <div className="font-display font-black text-3xl text-brand-cyan glow-cyan mt-1">
              {telemetry ? telemetry.risk_score : "34.2"}%
            </div>
          </div>
          <Zap className="h-8 w-8 text-brand-cyan glow-cyan animate-pulse" />
        </div>

        {/* Server WebSocket status */}
        <div className="glass-panel p-5 border-cyan-500/15 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-display text-slate-400 uppercase tracking-wider">TELEMETRY GRID PROTOCOL</span>
            <div className={`font-mono text-xs mt-1.5 font-bold ${
              socketStatus === "CONNECTED" ? "text-green-400" : "text-brand-purple animate-pulse"
            }`}>
              {socketStatus}
            </div>
          </div>
          <RefreshCw className={`h-6 w-6 ${socketStatus === "CONNECTING" ? "animate-spin text-brand-purple" : "text-slate-500"}`} />
        </div>

        {/* Active emergencies counts */}
        <div className="glass-panel p-5 border-cyan-500/15 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-display text-slate-400 uppercase tracking-wider">ACTIVE INCIDENTS CONTEXT</span>
            <div className="font-display font-black text-3xl text-red-400 glow-purple mt-1">
              {telemetry ? telemetry.active_incidents.length : "0"}
            </div>
          </div>
          <AlertTriangle className="h-8 w-8 text-red-500 animate-pulse" />
        </div>

        {/* Active IoT sensor counts */}
        <div className="glass-panel p-5 border-cyan-500/15 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-display text-slate-400 uppercase tracking-wider">DEPLOYED IoT MESH Telemetry</span>
            <div className="font-display font-black text-3xl text-slate-200 mt-1">
              {telemetry ? telemetry.sensors.length : "0"}
            </div>
          </div>
          <Activity className="h-8 w-8 text-slate-500" />
        </div>
      </div>

      {/* 2. Map and Side Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Map Canvas and Layer HUD */}
        <div className="lg:col-span-2 space-y-6">
          <div className="h-[450px] relative">
            <CommandMap 
              incidents={telemetry?.active_incidents || []}
              sensors={telemetry?.sensors || []}
              hospitals={telemetry?.hospitals || []}
              activeLayers={mapLayers}
            />

            {/* Map Layer control panel */}
            <div className="absolute bottom-6 right-6 z-[400] glass-panel p-3 border-cyan-500/30 flex flex-col gap-2 bg-brand-bg/95">
              <span className="text-[9px] font-display text-slate-400 font-bold tracking-widest border-b border-cyan-500/15 pb-1 mb-1">MAP CHANNELS</span>
              {Object.entries(mapLayers).map(([key, val]) => (
                <button
                  key={key}
                  onClick={() => toggleLayer(key as keyof typeof mapLayers)}
                  className={`flex items-center justify-between gap-6 text-[10px] font-mono transition text-left ${
                    val ? "text-brand-cyan font-bold" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <span className="capitalize">{key} layer</span>
                  <span className="text-[8px]">{val ? "ON" : "OFF"}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Core evidence GNN consensus display */}
          <FusionEngine />
        </div>

        {/* Right 1 Column: Active Alerts details list */}
        <div className="space-y-6">
          
          {/* Active Incidents listing */}
          <div className="glass-panel p-5 border-cyan-500/15 flex flex-col h-[350px]">
            <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-3 mb-3">
              <AlertTriangle className="h-4.5 w-4.5 text-red-500 animate-pulse" />
              <h4 className="font-display text-xs font-bold tracking-widest text-white">LIVE EMERGENCIES STREAM</h4>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar">
              {telemetry && telemetry.active_incidents.length > 0 ? (
                telemetry.active_incidents.map((inc: any) => (
                  <button
                    key={inc.id}
                    onClick={() => setSelectedIncident(selectedIncident?.id === inc.id ? null : inc)}
                    className={`w-full p-3 rounded text-left border transition ${
                      selectedIncident?.id === inc.id 
                        ? "bg-red-950/20 border-red-500 shadow-inner" 
                        : "bg-slate-900/40 border-cyan-500/10 hover:border-cyan-500/30"
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-red-400 font-bold uppercase tracking-wider">{inc.category}</span>
                      <span className="text-slate-500">{new Date(inc.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}</span>
                    </div>
                    <div className="text-xs font-bold text-white mt-1.5 truncate">{inc.title}</div>
                    
                    {selectedIncident?.id === inc.id && (
                      <div className="mt-2.5 pt-2 border-t border-cyan-500/10 space-y-2 text-[10px] text-slate-300 leading-relaxed">
                        <p>{inc.description || "Automatic YOLO camera validation trigger."}</p>
                        <div className="flex justify-between items-center pt-1 font-mono text-[9px]">
                          <span>CONFIDENCE: {Math.round(inc.confidence * 100)}%</span>
                          <a 
                            href={`http://localhost:8000/api/incidents/${inc.id}/report`}
                            target="_blank"
                            className="bg-brand-purple text-white px-2 py-0.5 rounded flex items-center gap-1 font-display font-semibold hover:bg-white hover:text-brand-bg transition"
                          >
                            <Download className="h-3 w-3" /> PDF REPORT
                          </a>
                        </div>
                      </div>
                    )}
                  </button>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center text-center text-slate-500 h-full py-12">
                  <span className="text-[10px] font-display tracking-widest uppercase">No Active Threat Vectors Detected</span>
                </div>
              )}
            </div>
          </div>

          {/* Meteorological Intelligence */}
          <div className="glass-panel p-5 border-cyan-500/15 space-y-3">
            <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-3">
              <CloudRain className="h-4.5 w-4.5 text-brand-cyan glow-cyan" />
              <h4 className="font-display text-xs font-bold tracking-widest text-white">WEATHER MATRIX INTERCEPT</h4>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">TEMPERATURE</span>
                <div className="text-white font-bold">{telemetry ? telemetry.weather.temperature.toFixed(1) : "24.5"}°C</div>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">HUMIDITY INDEX</span>
                <div className="text-white font-bold">{telemetry ? telemetry.weather.humidity.toFixed(0) : "75"}%</div>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">WIND VELOCITY</span>
                <div className="text-white font-bold">{telemetry ? telemetry.weather.wind_speed.toFixed(1) : "12.8"} km/h</div>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">ACTIVE PRECIPITATION</span>
                <div className="text-brand-cyan font-bold">{telemetry ? telemetry.weather.rainfall.toFixed(1) : "0.0"} mm/hr</div>
              </div>
            </div>
            {telemetry && telemetry.weather.rainfall > 6.0 && (
              <div className="p-2.5 bg-blue-950/20 rounded border border-blue-500/20 text-[10px] text-blue-400 font-mono flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-ping" />
                Rainfall intensity exceeds 6mm/hr. Triggering drainage overflow warnings.
              </div>
            )}
          </div>

          {/* AI Log System Output streams */}
          <div className="glass-panel p-5 border-cyan-500/15 h-[230px] flex flex-col">
            <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-3 mb-2">
              <Eye className="h-4.5 w-4.5 text-brand-purple glow-purple" />
              <h4 className="font-display text-xs font-bold tracking-widest text-white">INTELLIGENCE LOG TELEMETRY</h4>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 font-mono text-[9px] text-slate-400 scrollbar">
              {telemetry && telemetry.recent_logs ? (
                telemetry.recent_logs.map((log: any, idx: number) => (
                  <div key={idx} className="flex gap-1.5 items-start">
                    <span className="text-slate-500">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                    <span className={log.status === "Anomaly" ? "text-red-400" : (log.status === "Warning" ? "text-yellow-400" : "text-brand-cyan")}>
                      {log.agent_name.toUpperCase()}:
                    </span>
                    <span className="text-slate-300">{log.log_message}</span>
                  </div>
                ))
              ) : (
                <div className="text-slate-600 italic py-8 text-center">Loading system streams...</div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* 3. Sensor Analytics Plots */}
      <SensorAnalytics />
    </div>
  );
}

// Client-side simulation fallback data structure
function getMockTelemetryState() {
  return {
    risk_score: 34.2,
    weather: {
      temperature: 24.5,
      humidity: 75.0,
      wind_speed: 12.8,
      rainfall: 0.0,
      flood_probability: 0.05,
      alert_level: "Green"
    },
    sensors: [
      { id: 1, name: "Hudson River Gauge North", type: "WaterLevel", value: 4.2, threshold: 5.0, status: "Normal", unit: "m", latitude: 40.7478, longitude: -74.031 },
      { id: 2, name: "Midtown AQI Sensor", type: "AirQuality", value: 52.0, threshold: 150.0, status: "Normal", unit: "AQI", latitude: 40.7208, longitude: -74.011 }
    ],
    traffic: [
      { id: 1, road_name: "Broadway Expressway", congestion_level: 0.42, accident_probability: 0.15, delay_minutes: 4, status: "Normal" }
    ],
    hospitals: [
      { id: 1, name: "Neo-Carthage General Hospital", available_beds: 142, total_beds: 500, available_ambulances: 4, status: "Warning", patient_inflow_rate: 12.5, latitude: 40.7278, longitude: -74.018 }
    ],
    active_incidents: [
      {
        id: 1,
        title: "CCTV: Smoke alert in Sector 4",
        category: "Smoke",
        priority: "Orange",
        latitude: 40.7218,
        longitude: -74.0180,
        confidence: 0.88,
        created_at: new Date().toISOString()
      }
    ],
    recent_logs: [
      { id: 1, agent_name: "Vision", status: "Success", log_message: "CCTV feed processed. Detections: Smoke in Sector 4.", timestamp: new Date().toISOString() },
      { id: 2, agent_name: "Weather", status: "Success", log_message: "Weather report logged. Temp=24.5C.", timestamp: new Date().toISOString() }
    ]
  };
}
