"use client";

import React, { useState } from "react";
import { Play, ShieldAlert, ArrowRight, Compass, RefreshCw } from "lucide-react";

export default function WhatIfSimulator() {
  const [scenario, setScenario] = useState<string>("Heavy Rain");
  const [rain, setRain] = useState<number>(0.0);
  const [bridges, setBridges] = useState<string[]>([]);
  const [severity, setSeverity] = useState<number>(50);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simResults, setSimResults] = useState<any>(null);

  const toggleBridge = (name: string) => {
    if (bridges.includes(name)) {
      setBridges(bridges.filter(b => b !== name));
    } else {
      setBridges([...bridges, name]);
    }
  };

  const handleRunSimulation = async () => {
    setIsSimulating(true);
    setSimResults(null);
    
    try {
      const res = await fetch("http://localhost:8000/api/simulation/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario_name: scenario,
          precipitation_level: rain,
          bridges_closed: bridges,
          severity: severity / 100
        })
      });
      if (res.ok) {
        const data = await res.json();
        setSimResults(data);
      } else {
        // Fallback calculation logic on API error
        simulateFallback();
      }
    } catch (e) {
      simulateFallback();
    } finally {
      setIsSimulating(false);
    }
  };

  const simulateFallback = () => {
    setTimeout(() => {
      const risk = Math.min(99.8, 30.0 + (severity * 0.5) + (rain * 2.5) + (bridges.length * 8.0));
      const casualties = Math.round((risk ** 1.8) * (0.05 + (severity / 100) * 0.1));
      setSimResults({
        risk_score: risk,
        casualties_estimate: casualties,
        resource_shortage: {
          Ambulance: risk > 60 ? Math.round((risk - 60) * 0.3) : 0,
          FireTruck: scenario === "Chemical Leak" ? 4 : 0,
          PoliceCar: bridges.length * 3
        },
        evacuation_routes: [
          { from: "Lowland Suburbs", to: "Highschool Gym", status: "Rerouted / Clear", eta_mins: "20" },
          { from: "Commercial Center", to: "Metro Park Shelter", status: "Bottleneck Active", eta_mins: "38" }
        ]
      });
    }, 1500);
  };

  return (
    <div className="glass-panel p-6 border-brand-purple/20 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-6">
        <Play className="h-5 w-5 text-brand-purple glow-purple fill-brand-purple" />
        <h3 className="font-display font-bold text-sm tracking-widest text-white">WHAT-IF SCENARIO SANDBOX</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Side: Parameters Inputs */}
        <div className="space-y-5">
          {/* Scenario Selection */}
          <div className="space-y-2">
            <label className="text-xs font-display text-slate-400">Trigger Scenario Category</label>
            <select 
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="w-full glass-input text-xs"
            >
              <option value="Heavy Rain">Heavy Rain & Precipitation</option>
              <option value="Earthquake">Earthquake Tremor</option>
              <option value="Chemical Leak">Chemical Containment Leak</option>
              <option value="Stadium Event">Stadium Assembly Flow</option>
              <option value="Fire">Industrial Fire</option>
            </select>
          </div>

          {/* Severity Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="font-display text-slate-400">Impact Severity Coefficient</label>
              <span className="text-brand-purple font-mono">{severity}%</span>
            </div>
            <input 
              type="range"
              min="1"
              max="100"
              value={severity}
              onChange={(e) => setSeverity(parseInt(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-purple"
            />
          </div>

          {/* Precipitation Slider (Visible if Rain) */}
          {scenario === "Heavy Rain" && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-display text-slate-400">Rainfall Precipitation Intensity</label>
                <span className="text-brand-cyan font-mono">{rain} mm/hr</span>
              </div>
              <input 
                type="range"
                min="0"
                max="15"
                step="0.5"
                value={rain}
                onChange={(e) => setRain(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
              />
            </div>
          )}

          {/* Bridges Closure Checkboxes */}
          <div className="space-y-2">
            <label className="text-xs font-display text-slate-400">Municipal Bridge Operations</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 text-xs text-slate-300 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={bridges.includes("Guardian Gate Bridge")}
                  onChange={() => toggleBridge("Guardian Gate Bridge")}
                  className="rounded border-cyan-500/30 text-brand-cyan focus:ring-0 bg-transparent"
                />
                Close Guardian Gate Bridge
              </label>
              <label className="flex items-center gap-3 text-xs text-slate-300 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={bridges.includes("South Archway Overpass")}
                  onChange={() => toggleBridge("South Archway Overpass")}
                  className="rounded border-cyan-500/30 text-brand-cyan focus:ring-0 bg-transparent"
                />
                Close South Archway Overpass
              </label>
            </div>
          </div>

          <button 
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="w-full bg-brand-purple text-white hover:bg-brand-purple/80 py-2.5 rounded font-display tracking-widest text-xs font-bold transition flex items-center justify-center gap-2 mt-4"
          >
            {isSimulating ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" /> RUNNING COMPUTE MODELS...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> EXECUTE SIMULATION RUN
              </>
            )}
          </button>
        </div>

        {/* Right Side: Simulated Outcomes Display */}
        <div className="border border-cyan-500/10 rounded-lg bg-brand-bg/50 p-5 min-h-[300px] flex flex-col justify-between">
          {simResults ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-cyan-500/15 pb-3">
                <span className="text-xs font-display text-slate-400">SIMULATED RISKS</span>
                <span className="font-display font-black text-lg text-red-400 glow-purple">
                  {simResults.risk_score ? simResults.risk_score.toFixed(1) : "0.0"}% Threat
                </span>
              </div>

              {/* Casualty Indicator */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-brand-bg rounded border border-cyan-500/15">
                  <span className="text-[10px] text-slate-400 font-display">Est. Casualties</span>
                  <div className="font-display font-bold text-lg text-white mt-1">
                    {simResults.casualties_estimate || 0}
                  </div>
                </div>
                <div className="p-3 bg-brand-bg rounded border border-cyan-500/15">
                  <span className="text-[10px] text-slate-400 font-display">Predictive Confidence</span>
                  <div className="font-display font-bold text-lg text-brand-cyan mt-1">84%</div>
                </div>
              </div>

              {/* Logistical shortage alert */}
              <div className="space-y-2">
                <span className="text-[10px] font-display text-slate-400 uppercase tracking-widest">Resource Shortages Predicted</span>
                <div className="space-y-1.5">
                  {Object.entries(simResults.resource_shortage || {}).map(([key, val]) => (
                    <div key={key} className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">{key} Shortage:</span>
                      <span className={val as number > 0 ? "text-red-400 font-bold" : "text-green-400"}>
                        {val as number > 0 ? `+${val} units needed` : "None"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested evacuation routes */}
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-[10px] font-display text-slate-400 uppercase tracking-widest">
                  <Compass className="h-3.5 w-3.5 text-brand-cyan" /> Suggested Evacuation Routes
                </div>
                <div className="space-y-2">
                  {(simResults.evacuation_routes || []).map((route: any, idx: number) => (
                    <div key={idx} className="p-2.5 bg-cyan-950/10 rounded border border-cyan-500/10 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-white font-semibold">{route.from}</span>
                        <ArrowRight className="h-3 w-3 text-slate-500" />
                        <span className="text-brand-cyan">{route.to}</span>
                      </div>
                      <div className="text-[10px] font-mono text-right">
                        <div className="text-slate-400">{route.eta_mins} mins</div>
                        <div className={route.status.includes("Bottleneck") || route.status.includes("Congestion") ? "text-red-400 font-bold" : "text-green-400"}>
                          {route.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-500 py-12 space-y-3">
              <ShieldAlert className="h-10 w-10 text-slate-600" />
              <div className="text-xs font-display tracking-widest">AWAITING PARAMETERS FEED</div>
              <p className="text-[10px] text-slate-600 max-w-[250px] leading-relaxed">
                Configure event categories, rainfall limits, and bridge constraints on the left pane to trigger predictive simulation calculations.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
