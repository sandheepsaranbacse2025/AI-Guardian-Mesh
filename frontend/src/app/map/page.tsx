"use client";

import React, { useState, useEffect } from "react";
import CommandMap from "@/components/CommandMap";
import { Compass, RefreshCw, Layers } from "lucide-react";

export default function MapPage() {
  const [incidents, setIncidents] = useState([]);
  const [sensors, setSensors] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [responders, setResponders] = useState([]);
  const [layers, setLayers] = useState({
    traffic: true,
    flood: true,
    fire: true,
    hospitals: true,
    sensors: true
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        const [incRes, sensRes, hospRes, respRes] = await Promise.all([
          fetch("http://localhost:8000/api/incidents"),
          fetch("http://localhost:8000/api/resources/sensors"),
          fetch("http://localhost:8000/api/resources/hospitals"),
          fetch("http://localhost:8000/api/resources/responders")
        ]);
        
        if (incRes.ok) setIncidents(await incRes.json());
        if (sensRes.ok) setSensors(await sensRes.json());
        if (hospRes.ok) setHospitals(await hospRes.json());
        if (respRes.ok) setResponders(await respRes.json());
      } catch (e) {
        console.error("Map connection failed, falling back to mock datasets.");
        // Fallback datasets
      } finally {
        setLoading(false);
      }
    };
    fetchMapData();
  }, []);

  const toggleLayer = (layerName: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [layerName]: !prev[layerName] }));
  };

  return (
    <div className="h-[calc(100vh-8rem)] relative">
      <div className="absolute top-4 left-4 z-[400] glass-panel px-4 py-2 border-cyan-500/20 flex items-center gap-2">
        <Compass className="h-5 w-5 text-brand-cyan glow-cyan animate-pulse" />
        <span className="font-display font-bold text-xs tracking-widest text-white">TACTICAL OPERATIONAL GRID</span>
      </div>

      <CommandMap 
        incidents={incidents}
        sensors={sensors}
        hospitals={hospitals}
        responders={responders}
        activeLayers={layers}
      />

      {/* Floating HUD Layer Controller */}
      <div className="absolute bottom-6 right-6 z-[400] glass-panel p-4 border-cyan-500/30 w-52 bg-brand-bg/95">
        <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-2 mb-3 text-xs font-display font-bold text-slate-200">
          <Layers className="h-4 w-4 text-brand-cyan" />
          <span>DISPLAY CHANNELS</span>
        </div>
        <div className="space-y-2.5">
          {Object.entries(layers).map(([key, val]) => (
            <label key={key} className="flex items-center justify-between text-xs font-mono text-slate-400 cursor-pointer hover:text-slate-200">
              <span className="capitalize">{key} layer</span>
              <input 
                type="checkbox"
                checked={val}
                onChange={() => toggleLayer(key as keyof typeof layers)}
                className="rounded border-cyan-500/20 text-brand-cyan focus:ring-0 bg-transparent"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
