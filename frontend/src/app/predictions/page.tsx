"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp, AlertTriangle, HelpCircle, ShieldCheck } from "lucide-react";

export default function PredictionsPage() {
  const [predictions, setPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/predictions");
        if (res.ok) {
          setPredictions(await res.json());
        }
      } catch (e) {
        // Fallback mock predictions
        setPredictions([
          {
            id: 1,
            target_event: "Severe Flood: Route 9 Underpass",
            probability: 0.92,
            location: "Route 9 Underpass",
            explanation: "Rainfall exceeds 12mm/hr. Sewer Level sensor is at 89% capacity. Local traffic slowing down, blocking storm drains.",
            confidence: 0.88,
            contributing_factors: [
              { factor: "Rainfall Intensity", weight: 0.45 },
              { factor: "Sewer Level Capacity", weight: 0.35 },
              { factor: "Drain Obstruction", weight: 0.20 }
            ],
            timestamp: new Date().toISOString(),
            status: "Pending"
          },
          {
            id: 2,
            target_event: "Critical Ambulance Delay: West Side",
            probability: 0.78,
            location: "West Sector District",
            explanation: "Canal Street Overpass congestion has reached 88% bottleneck. Available ambulances in Metro Trauma Center are down to 1. Predicted transit time to West Sector exceeds 14 mins.",
            confidence: 0.81,
            contributing_factors: [
              { factor: "Route Congestion", weight: 0.50 },
              { factor: "Ambulance Shortage", weight: 0.30 },
              { factor: "Patient Inflow Surge", weight: 0.20 }
            ],
            timestamp: new Date().toISOString(),
            status: "Pending"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchPredictions();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-4">
        <TrendingUp className="h-6 w-6 text-brand-cyan glow-cyan" />
        <h3 className="font-display font-bold text-sm tracking-widest text-white">XAI PREDICTIONS FORECASTS</h3>
      </div>

      {loading ? (
        <div className="text-center py-20 text-xs font-mono text-brand-cyan">PROCESSING SIMULATION WAVEFRONTS...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {predictions.map((pred) => (
            <div key={pred.id} className="glass-panel p-5 border-cyan-500/15 flex flex-col justify-between space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest">TARGET PROFILE: {pred.location}</div>
                  <h4 className="font-display font-bold text-sm text-white mt-1">{pred.target_event}</h4>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-slate-500">PROBABILITY</div>
                  <div className="font-display font-black text-lg text-brand-purple glow-purple">{Math.round(pred.probability * 100)}%</div>
                </div>
              </div>

              {/* Explanations XAI */}
              <div className="p-3 bg-brand-bg/80 rounded border border-brand-purple/20 text-xs text-slate-300 leading-relaxed italic">
                "{pred.explanation}"
              </div>

              {/* Contributing factors */}
              <div className="space-y-2">
                <span className="text-[10px] font-display text-slate-400 uppercase tracking-widest">Contributing Threat Factors</span>
                <div className="space-y-1.5">
                  {(pred.contributing_factors || []).map((factor: any, index: number) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-slate-400">{factor.factor}</span>
                        <span className="text-brand-cyan">{Math.round(factor.weight * 100)}% weight</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                        <div className="bg-brand-cyan h-full" style={{ width: `${factor.weight * 100}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Integrity status bar */}
              <div className="flex justify-between items-center text-[10px] font-mono border-t border-cyan-500/10 pt-3">
                <div className="flex items-center gap-1 text-green-400">
                  <ShieldCheck className="h-3.5 w-3.5" /> ALGORITHM LOGICAL MATCH
                </div>
                <span className="text-slate-500">Model Confidence: {Math.round(pred.confidence * 100)}%</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
