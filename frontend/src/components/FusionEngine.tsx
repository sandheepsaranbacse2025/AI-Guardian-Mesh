"use client";

import React, { useState } from "react";
import { Eye, CloudRain, Car, PhoneCall, Activity, HeartPulse, Brain, AlertTriangle } from "lucide-react";

interface AgentNode {
  id: string;
  name: string;
  value: string | number;
  confidence: number;
  details: string;
  icon: React.ComponentType<any>;
}

export default function FusionEngine() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  // Simulated node details reflecting the latest GNN fused calculations
  const nodes: AgentNode[] = [
    { id: "vision", name: "Vision Agent", value: "Fire Detected", confidence: 0.92, icon: Eye, details: "CCTV Sector 4 feeds parsed via YOLOv11. Identified fire cluster (heat pixels match ratio 92%)." },
    { id: "weather", name: "Weather Agent", value: "High Winds", confidence: 0.81, icon: CloudRain, details: "Wind speed at 38 km/h blowing East. Lowers water barrier limits and accelerates spark propagation." },
    { id: "traffic", name: "Traffic Agent", value: "Congested", confidence: 0.88, icon: Car, details: "Broadway expressway delay indexes exceed 14 minutes. High risk of evacuation blockage." },
    { id: "citizen", name: "Citizen Agent", value: "Panic Transcript", confidence: 0.95, icon: PhoneCall, details: "Whisper audio transcript flags panic emotion. Transcription: 'Dumpster fire spreading to warehouse!'" },
    { id: "infra", name: "Infrastructure Agent", value: "Anomaly Detected", confidence: 0.74, icon: Activity, details: "Isolation Forest flagged anomaly in local electrical grid transformer load. Temp is 82C." },
    { id: "medical", name: "Medical Agent", value: "Warning Status", confidence: 0.85, icon: HeartPulse, details: "West Metro trauma center beds down to 14%. Recommending alternative routing via St. Jude." },
  ];

  // Consensus synthesis
  const fusedRisk = 94.8;
  const fusedConfidence = 0.91;
  const xaiExplanation = "GNN fusion consensus completed: YOLO CCTV dumpster fire confirmation corroborated with Citizen Voice panic signals. Environmental risk factors (38km/h wind gusts) increase threat multiplier. High traffic congestion bottlenecks active responder paths.";

  return (
    <div className="glass-panel p-6 border-cyan-500/15 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-brand-purple glow-purple" />
          <h3 className="font-display font-bold text-sm tracking-widest text-white">EVIDENCE FUSION CONTEXT</h3>
        </div>
        <span className="text-[10px] font-mono text-brand-cyan tracking-wider border border-cyan-500/20 px-2 py-0.5 rounded bg-cyan-500/5">
          GNN REASONING: ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 items-center">
        
        {/* Left Side: Glowing Node Graph Visualization */}
        <div className="relative h-64 md:h-80 flex items-center justify-center border border-cyan-500/5 rounded-xl bg-brand-bg/40 p-4 overflow-hidden">
          
          {/* Pulsing connections mesh */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-48 rounded-full border border-brand-cyan/5 animate-pulse" />
            <div className="w-64 h-64 rounded-full border border-brand-purple/5 animate-ping opacity-20" />
          </div>

          {/* Central Fused Brain Core */}
          <div className="relative z-10 flex flex-col items-center justify-center w-24 h-24 rounded-full border-2 border-brand-purple bg-brand-bg shadow-[0_0_20px_rgba(124,77,255,0.4)] text-center animate-pulse">
            <Brain className="h-6 w-6 text-brand-purple mb-1 glow-purple" />
            <span className="font-display font-black text-xs text-white">{fusedRisk}%</span>
            <span className="text-[8px] font-mono text-brand-purple tracking-widest">FUSED RISK</span>
          </div>

          {/* Orbiting Agent Nodes */}
          {nodes.map((node, i) => {
            const angle = (i * 2 * Math.PI) / nodes.length;
            const radius = 100; // Orbit radius
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);
            const NodeIcon = node.icon;
            const isSelected = selectedAgent === node.id;

            return (
              <button
                key={node.id}
                onClick={() => setSelectedAgent(isSelected ? null : node.id)}
                className={`absolute w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 z-20 ${
                  isSelected 
                    ? "bg-brand-cyan border-brand-cyan shadow-[0_0_15px_rgba(0,229,255,0.6)] text-brand-bg"
                    : "bg-brand-bg/90 border-cyan-500/30 text-slate-400 hover:border-brand-cyan hover:text-white"
                }`}
                style={{
                  transform: `translate(${x}px, ${y}px)`
                }}
              >
                <NodeIcon className="h-4.5 w-4.5" />
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[8px] font-display font-semibold tracking-wider text-slate-400 whitespace-nowrap">
                  {node.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Side: Explainable AI Breakdown & Text */}
        <div className="space-y-4 flex flex-col justify-between h-full">
          <div className="space-y-4">
            <div className="p-4 bg-brand-bg/85 rounded-lg border border-brand-purple/20 shadow-inner">
              <div className="flex items-center gap-2 text-brand-purple text-xs font-display font-bold tracking-wider mb-2">
                <AlertTriangle className="h-4 w-4" /> THREAT CAUSALITY RATIONALE
              </div>
              <p className="text-slate-300 text-xs leading-relaxed italic">
                "{xaiExplanation}"
              </p>
            </div>

            {/* Selected Agent Node Inspection */}
            <div className="p-4 bg-cyan-950/20 rounded-lg border border-cyan-500/20 min-h-24">
              {selectedAgent ? (
                (() => {
                  const item = nodes.find(n => n.id === selectedAgent);
                  if (!item) return null;
                  const Icon = item.icon;
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-brand-cyan" />
                          <span className="font-display font-bold text-xs text-white">{item.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">Confidence: {Math.round(item.confidence * 100)}%</span>
                      </div>
                      <p className="text-slate-400 text-xs leading-relaxed">{item.details}</p>
                    </div>
                  );
                })()
              ) : (
                <div className="flex flex-col items-center justify-center text-center text-slate-500 h-16 py-2">
                  <span className="text-[10px] font-display tracking-widest uppercase">Select an orbiting agent node to trace input evidence telemetry</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-cyan-500/10 text-xs">
            <div>
              <span className="text-slate-400">Fused Confidence:</span>
              <div className="font-display font-bold text-slate-200">{Math.round(fusedConfidence * 100)}%</div>
            </div>
            <div>
              <span className="text-slate-400">Consensus Nodes:</span>
              <div className="font-display font-bold text-brand-cyan">6 of 6 corroborating</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
