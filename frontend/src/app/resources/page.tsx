"use client";

import React, { useState, useEffect } from "react";
import { ShieldAlert, HeartPulse, Activity, UserCheck } from "lucide-react";

export default function ResourcesPage() {
  const [sensors, setSensors] = useState<any[]>([]);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [responders, setResponders] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const [sensRes, hospRes, respRes, sumRes] = await Promise.all([
          fetch("http://localhost:8000/api/resources/sensors"),
          fetch("http://localhost:8000/api/resources/hospitals"),
          fetch("http://localhost:8000/api/resources/responders"),
          fetch("http://localhost:8000/api/resources/summary")
        ]);

        if (sensRes.ok) setSensors(await sensRes.json());
        if (hospRes.ok) setHospitals(await hospRes.json());
        if (respRes.ok) setResponders(await respRes.json());
        if (sumRes.ok) setSummary(await sumRes.json());
      } catch (e) {
        // Fallback simulated datasets
        setSensors([
          { id: 1, name: "Hudson River Gauge North", type: "WaterLevel", location_name: "Hudson River", status: "Normal", current_value: 4.2, alert_threshold: 5.0, unit: "m" },
          { id: 2, name: "Industrial Sector East AQI", type: "AirQuality", location_name: "Industrial Sector", status: "Warning", current_value: 115.0, alert_threshold: 150.0, unit: "AQI" },
          { id: 3, name: "Grid Substation Alpha Load", type: "Electricity", location_name: "Substation Alpha", status: "Normal", current_value: 98.4, alert_threshold: 110.0, unit: "kV" }
        ]);
        setHospitals([
          { id: 1, name: "Neo-Carthage General Hospital", total_beds: 500, available_beds: 142, total_ambulances: 15, available_ambulances: 4, patient_inflow_rate: 12.5, status: "Warning" },
          { id: 2, name: "St. Jude Emergency Center", total_beds: 300, available_beds: 180, total_ambulances: 10, available_ambulances: 8, patient_inflow_rate: 4.2, status: "Normal" },
          { id: 3, name: "Metro Trauma Center", total_beds: 450, available_beds: 35, total_ambulances: 20, available_ambulances: 1, patient_inflow_rate: 24.1, status: "Overload" }
        ]);
        setResponders([
          { id: 1, name: "POL-1002", type: "PoliceCar", quantity: 1, available: 1, status: "Stationed" },
          { id: 2, name: "FRT-1004", type: "FireTruck", quantity: 1, available: 0, status: "Deployed" },
          { id: 3, name: "AMB-1009", type: "Ambulance", quantity: 1, available: 1, status: "Stationed" }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-4">
        <ShieldAlert className="h-6 w-6 text-brand-cyan glow-cyan" />
        <h3 className="font-display font-bold text-sm tracking-widest text-white">RESOURCES AND Telemetry GRID</h3>
      </div>

      {loading ? (
        <div className="text-center py-20 text-xs font-mono text-brand-cyan">DECRYPTING INFRASTRUCTURE CHANNELS...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Hospitals Panel */}
          <div className="glass-panel p-5 border-cyan-500/15 space-y-4">
            <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-3">
              <HeartPulse className="h-4.5 w-4.5 text-brand-purple glow-purple" />
              <h4 className="font-display text-xs font-bold text-slate-200">MEDICAL LOGISTICS BUFFER</h4>
            </div>
            <div className="space-y-3">
              {hospitals.map((h) => (
                <div key={h.id} className="p-3 bg-slate-900/40 rounded border border-cyan-500/10 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">{h.name}</span>
                    <span className={`text-[10px] font-mono font-bold ${
                      h.status === "Overload" ? "text-red-400" : (h.status === "Warning" ? "text-yellow-400" : "text-green-400")
                    }`}>{h.status.toUpperCase()}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400">
                    <div>Beds: <span className="text-slate-200">{h.available_beds} / {h.total_beds}</span></div>
                    <div>Inflow: <span className="text-slate-200">{h.patient_inflow_rate} / hr</span></div>
                    <div>Ambulances: <span className="text-slate-200">{h.available_ambulances} / {h.total_ambulances}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Responders Panel */}
          <div className="glass-panel p-5 border-cyan-500/15 space-y-4">
            <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-3">
              <UserCheck className="h-4.5 w-4.5 text-brand-cyan glow-cyan" />
              <h4 className="font-display text-xs font-bold text-slate-200">TACTICAL DISPATCH MATRIX</h4>
            </div>
            <div className="space-y-3">
              {responders.slice(0, 5).map((r) => (
                <div key={r.id} className="p-3 bg-slate-900/40 rounded border border-cyan-500/10 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-white">{r.name}</span>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">{r.type.toUpperCase()}</div>
                  </div>
                  <span className={`text-[10px] font-mono font-bold ${
                    r.status === "Deployed" ? "text-brand-purple" : "text-brand-cyan"
                  }`}>{r.status.toUpperCase()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* IoT Sensor Threshold telemetry */}
          <div className="glass-panel p-5 border-cyan-500/15 space-y-4">
            <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-3">
              <Activity className="h-4.5 w-4.5 text-brand-cyan glow-cyan" />
              <h4 className="font-display text-xs font-bold text-slate-200">MUNICIPAL SENSOR MATRIX</h4>
            </div>
            <div className="space-y-3">
              {sensors.map((s) => (
                <div key={s.id} className="p-3 bg-slate-900/40 rounded border border-cyan-500/10 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-300">{s.name}</span>
                    <span className={`text-[10px] font-mono ${
                      s.status === "Warning" || s.status === "Active" ? "text-yellow-400 font-bold" : "text-green-400"
                    }`}>{s.status}</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1 rounded overflow-hidden">
                    <div 
                      className={`h-full ${s.status === "Warning" ? "bg-yellow-400" : "bg-brand-cyan"}`}
                      style={{ width: `${Math.min(100, (s.current_value / s.alert_threshold) * 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>Val: {s.current_value} {s.unit}</span>
                    <span>Max: {s.alert_threshold} {s.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
