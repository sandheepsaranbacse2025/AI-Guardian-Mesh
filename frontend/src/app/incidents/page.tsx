"use client";

import React, { useState, useEffect } from "react";
import { AlertOctagon, Download, Eye, ShieldAlert, CheckCircle } from "lucide-react";

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/incidents");
        if (res.ok) {
          const data = await res.json();
          setIncidents(data);
        }
      } catch (e) {
        // Fallback mock database items
        setIncidents([
          { id: 1004, title: "CCTV Smoke alert in Sector 4", category: "Smoke", status: "Active", priority: "Orange", latitude: 40.7128, longitude: -74.006, source: "CCTV", confidence: 0.88, created_at: new Date().toISOString() },
          { id: 1003, title: "Sensor Alert: Flood Risk Route 9 Underpass", category: "Flood", status: "Active", priority: "Red", latitude: 40.7101, longitude: -74.009, source: "Sensor", confidence: 0.92, created_at: new Date().toISOString() },
          { id: 1002, title: "Citizen: Vehicle collision on East Canal", category: "Accident", status: "Resolved", priority: "Yellow", latitude: 40.7182, longitude: -74.002, source: "Citizen", confidence: 0.95, created_at: new Date().toISOString() }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchIncidents();
  }, []);

  const handleResolve = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/api/incidents/${id}/resolve`, { method: "POST" });
      if (res.ok) {
        setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status: "Resolved" } : inc));
      }
    } catch (e) {
      setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status: "Resolved" } : inc));
    }
  };

  const filteredIncidents = incidents.filter(inc => {
    if (filter === "All") return true;
    if (filter === "Active") return inc.status === "Active";
    if (filter === "Resolved") return inc.status === "Resolved";
    return inc.priority === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-cyan-500/15 pb-4">
        <div className="flex items-center gap-2">
          <AlertOctagon className="h-6 w-6 text-brand-cyan glow-cyan" />
          <h3 className="font-display font-bold text-sm tracking-widest text-white">LIVE HAZARD DISPATCH LOGS</h3>
        </div>

        {/* Filters */}
        <div className="flex gap-2.5">
          {["All", "Active", "Resolved", "Red", "Orange"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-[10px] font-display tracking-wider border rounded transition ${
                filter === f 
                  ? "bg-brand-cyan border-brand-cyan text-brand-bg font-bold" 
                  : "border-cyan-500/20 text-slate-400 hover:text-white"
              }`}
            >
              {f === "Red" ? "CRITICAL (RED)" : (f === "Orange" ? "WARNING (ORANGE)" : f.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-xs font-mono text-brand-cyan">SYNCHRONIZING EMERGENCIES JOURNAL...</div>
      ) : (
        <div className="glass-panel overflow-hidden border-cyan-500/15">
          <table className="w-full text-left border-collapse font-sans text-xs">
            <thead>
              <tr className="bg-slate-900/60 border-b border-cyan-500/15 font-display text-[10px] tracking-wider text-slate-400">
                <th className="p-4">INCIDENT ID</th>
                <th className="p-4">CATEGORY</th>
                <th className="p-4">TITLE / LOGS</th>
                <th className="p-4">PRECISION</th>
                <th className="p-4 text-center">STATUS</th>
                <th className="p-4 text-right">OPERATIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyan-500/5">
              {filteredIncidents.map((inc) => (
                <tr key={inc.id} className="hover:bg-slate-950/20 transition">
                  <td className="p-4 font-mono text-[10px] text-slate-400">#INC-{inc.id}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-display font-semibold tracking-wider ${
                      inc.priority === "Red" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                    }`}>
                      {inc.category.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 font-semibold text-slate-200">{inc.title}</td>
                  <td className="p-4 font-mono text-slate-400">{Math.round((inc.confidence || 0.88) * 100)}%</td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      inc.status === "Active" ? "text-red-400 animate-pulse" : "text-green-400"
                    }`}>
                      {inc.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2.5">
                    {inc.status === "Active" && (
                      <button 
                        onClick={() => handleResolve(inc.id)}
                        className="text-green-400 hover:text-white transition inline-flex items-center gap-1 text-[10px]"
                        title="Mark Resolved"
                      >
                        <CheckCircle className="h-3.5 w-3.5" /> RESOLVE
                      </button>
                    )}
                    <a 
                      href={`http://localhost:8000/api/incidents/${inc.id}/report`}
                      target="_blank"
                      className="text-brand-cyan hover:text-white transition inline-flex items-center gap-1 text-[10px]"
                      title="Download PDF"
                    >
                      <Download className="h-3.5 w-3.5" /> BRIEFING
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredIncidents.length === 0 && (
            <div className="text-center py-16 text-slate-500 italic">No incidents matching the active filter settings.</div>
          )}
        </div>
      )}
    </div>
  );
}
