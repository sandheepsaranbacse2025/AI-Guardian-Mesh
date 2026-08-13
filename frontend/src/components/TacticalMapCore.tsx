"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, LayersControl, FeatureGroup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Center coordinates
const POSITION: [number, number] = [40.7128, -74.0060];

// Neo-futuristic DivIcons for Leaflet markers using glowing SVG layers
const createTacticalIcon = (color: string, label: string) => {
  return L.divIcon({
    html: `
      <div class="relative flex items-center justify-center">
        <div class="absolute w-5 h-5 rounded-full animate-ping opacity-60" style="background-color: ${color};"></div>
        <div class="relative w-3.5 h-3.5 rounded-full border-2 border-white shadow-[0_0_10px_${color}]" style="background-color: ${color};"></div>
      </div>
    `,
    className: "custom-tactical-icon",
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

interface TacticalMapCoreProps {
  incidents?: any[];
  sensors?: any[];
  hospitals?: any[];
  responders?: any[];
  activeLayers?: {
    traffic: boolean;
    flood: boolean;
    fire: boolean;
    hospitals: boolean;
    sensors: boolean;
  };
}

export default function TacticalMapCore({
  incidents = [],
  sensors = [],
  hospitals = [],
  responders = [],
  activeLayers = { traffic: true, flood: true, fire: true, hospitals: true, sensors: true }
}: TacticalMapCoreProps) {

  // Fix Leaflet sizing bug on initial load
  useEffect(() => {
    // Force Leaflet map redraw on window layout trigger
    window.dispatchEvent(new Event("resize"));
  }, []);

  return (
    <div className="w-full h-full relative border border-cyan-500/20 rounded-xl overflow-hidden glass-panel">
      
      {/* HUD tactical map overlays */}
      <div className="absolute top-4 left-14 z-[400] glass-panel px-3 py-1.5 border-cyan-500/30 text-[10px] font-mono text-brand-cyan tracking-widest pointer-events-none">
        HUD GRID: METROPOLIS TACTICAL FEED
      </div>

      <MapContainer 
        center={POSITION} 
        zoom={13} 
        scrollWheelZoom={true} 
        className="w-full h-full z-10"
        style={{ background: "#07111F" }}
      >
        {/* Dark futuristic tactical basemap */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* 1. Fire / Smoke Alerts Layer */}
        {activeLayers.fire && (
          <FeatureGroup>
            {incidents.filter(inc => inc.category === "Fire" || inc.category === "Smoke").map((inc) => (
              <Marker 
                key={`fire-${inc.id}`}
                position={[inc.latitude, inc.longitude]} 
                icon={createTacticalIcon("#ef4444", "FIRE")}
              >
                <Popup className="tactical-popup">
                  <div className="bg-brand-bg text-slate-100 p-2 font-sans text-xs">
                    <span className="font-bold text-red-500 uppercase font-display tracking-widest">{inc.category} DETECTED</span>
                    <h4 className="font-bold mt-1 text-white">{inc.title}</h4>
                    <p className="text-slate-400 mt-1 leading-relaxed">{inc.description || "YOLO detection match."}</p>
                    <div className="mt-2 text-[10px] text-brand-cyan font-mono">Confidence: {intPct(inc.confidence)}%</div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </FeatureGroup>
        )}

        {/* 2. Flood Risk Area Indicators */}
        {activeLayers.flood && (
          <FeatureGroup>
            {incidents.filter(inc => inc.category === "Flood").map((inc) => (
              <React.Fragment key={`flood-${inc.id}`}>
                <Marker 
                  position={[inc.latitude, inc.longitude]} 
                  icon={createTacticalIcon("#3b82f6", "FLOOD")}
                >
                  <Popup>
                    <div className="bg-brand-bg text-slate-100 p-2 font-sans text-xs">
                      <span className="font-bold text-blue-400 uppercase font-display tracking-widest">FLOOD THREAT AREA</span>
                      <h4 className="font-bold mt-1 text-white">{inc.title}</h4>
                      <div className="mt-2 text-[10px] text-brand-cyan font-mono">Precision Indicator: {intPct(inc.confidence)}%</div>
                    </div>
                  </Popup>
                </Marker>
                {/* Glowing hazard zone representation */}
                <Circle 
                  center={[inc.latitude, inc.longitude]} 
                  radius={400} 
                  pathOptions={{ color: "#3b82f6", fillColor: "#3b82f6", fillOpacity: 0.15, weight: 1 }}
                />
              </React.Fragment>
            ))}
          </FeatureGroup>
        )}

        {/* 3. IoT Sensor Node Indicators */}
        {activeLayers.sensors && (
          <FeatureGroup>
            {sensors.map((s) => {
              const isAnomaly = s.status !== "Normal";
              const markerColor = isAnomaly ? "#f59e0b" : "#10b981"; // Yellow vs green
              return (
                <Marker 
                  key={`sensor-${s.id}`}
                  position={[s.latitude, s.longitude]} 
                  icon={createTacticalIcon(markerColor, "SENSOR")}
                >
                  <Popup>
                    <div className="bg-brand-bg text-slate-100 p-2 font-sans text-xs">
                      <span className="font-bold uppercase font-display tracking-widest" style={{ color: markerColor }}>
                        {s.type.toUpperCase()} SENSOR
                      </span>
                      <h4 className="font-bold text-white mt-1">{s.name}</h4>
                      <div className="grid grid-cols-2 gap-2 mt-2 font-mono text-[10px]">
                        <div>Val: <span className="text-white">{s.value} {s.unit}</span></div>
                        <div>Max: <span className="text-slate-400">{s.threshold} {s.unit}</span></div>
                        <div>Status: <span style={{ color: markerColor }}>{s.status}</span></div>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </FeatureGroup>
        )}

        {/* 4. Hospitals Layer */}
        {activeLayers.hospitals && (
          <FeatureGroup>
            {hospitals.map((h) => (
              <Marker 
                key={`hosp-${h.id}`}
                position={[h.latitude, h.longitude]} 
                icon={createTacticalIcon("#8b5cf6", "HOSPITAL")}
              >
                <Popup>
                  <div className="bg-brand-bg text-slate-100 p-2 font-sans text-xs">
                    <span className="font-bold text-purple-400 uppercase font-display tracking-widest">MEDICAL NODE</span>
                    <h4 className="font-bold text-white mt-1">{h.name}</h4>
                    <div className="mt-2 font-mono text-[10px]">
                      Beds: <span className="text-white">{h.available_beds}/{h.total_beds} available</span><br />
                      Status: <span className={h.status === "Overload" ? "text-red-500" : "text-green-500"}>{h.status}</span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </FeatureGroup>
        )}

        {/* 5. Responders Dispatch Layer */}
        <FeatureGroup>
          {responders.map((resp) => (
            <Marker 
              key={`resp-${resp.id}`}
              position={[resp.latitude, resp.longitude]} 
              icon={createTacticalIcon("#06b6d4", "RESPONDER")}
            >
              <Popup>
                <div className="bg-brand-bg text-slate-100 p-2 font-sans text-xs">
                  <span className="font-bold text-cyan-400 uppercase font-display tracking-widest">{resp.type.toUpperCase()}</span>
                  <h4 className="font-bold text-white mt-1">{resp.name}</h4>
                  <div className="mt-2 font-mono text-[10px]">
                    Status: <span className="text-white">{resp.status}</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </FeatureGroup>

      </MapContainer>
    </div>
  );
}

const intPct = (val: number) => {
  if (!val) return 100;
  if (val > 1) return Math.round(val);
  return Math.round(val * 100);
};
