"use client";

import React, { useState } from "react";
import { FileText, Download, FilePlus, ShieldCheck } from "lucide-react";

export default function ReportsPage() {
  const [reports, setReports] = useState([
    { id: 1004, title: "Executive Command Briefing - Dumpster Fire", date: "2026-08-09", category: "Fire", size: "240 KB" },
    { id: 1003, title: "Weather Multi-agent Prediction - East Underpass", date: "2026-08-09", category: "Flood", size: "310 KB" },
    { id: 1002, title: "Traffic Congestion and Delay Forecast - West Sector", date: "2026-08-08", category: "Traffic", size: "185 KB" }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-cyan-500/15 pb-4">
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-brand-cyan glow-cyan" />
          <h3 className="font-display font-bold text-sm tracking-widest text-white">REPORTS AND ARCHIVE DATABASE</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Archives List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel p-5 border-cyan-500/15 space-y-4">
            <h4 className="font-display text-xs font-bold text-slate-200">RECENTLY COMPILED EXECUTIVE SUMMARIES</h4>
            
            <div className="space-y-3">
              {reports.map((rep) => (
                <div key={rep.id} className="p-4 bg-slate-900/40 rounded border border-cyan-500/10 flex justify-between items-center hover:border-brand-cyan transition">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-500">[{rep.date}] ID: #REP-{rep.id}</span>
                    <h5 className="font-display text-xs font-bold text-white">{rep.title}</h5>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-mono text-slate-400">{rep.size}</span>
                    <a 
                      href={`http://localhost:8000/api/incidents/1/report`}
                      target="_blank"
                      className="bg-brand-cyan text-brand-bg px-3.5 py-1.5 rounded text-[10px] font-display font-black tracking-widest hover:bg-white transition duration-200"
                    >
                      DOWNLOAD
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Custom Compiler Controls */}
        <div className="glass-panel p-5 border-brand-purple/20 space-y-5">
          <div className="flex items-center gap-2 text-brand-purple">
            <FilePlus className="h-5 w-5 glow-purple" />
            <span className="font-display font-bold text-xs text-white">CUSTOM BRIEF COMPILER</span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Select emergency grids, incident categories, and active telemetry logs to compile an authenticated PDF Brief.
          </p>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-[10px] font-display text-slate-500">Target Area</label>
              <select className="w-full glass-input text-xs">
                <option>Metropolitan Core (All sectors)</option>
                <option>West Coast (Sector 4)</option>
                <option>Downtown Arc (Sector 12)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-display text-slate-500">Historical Scope</label>
              <select className="w-full glass-input text-xs">
                <option>Last 12 hours telemetry</option>
                <option>Last 24 hours logs</option>
                <option>Weekly risk graphs</option>
              </select>
            </div>
          </div>

          <a 
            href="http://localhost:8000/api/incidents/1/report"
            target="_blank"
            className="w-full bg-brand-purple text-white hover:bg-brand-purple/80 py-2.5 rounded font-display tracking-widest text-xs font-bold transition flex items-center justify-center gap-2"
          >
            <ShieldCheck className="h-4 w-4" /> COMPILE SECURE PDF
          </a>
        </div>
      </div>
    </div>
  );
}
