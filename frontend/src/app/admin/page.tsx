"use client";

import React, { useState } from "react";
import { ShieldCheck, Server, Key, AlertTriangle } from "lucide-react";

export default function AdminPage() {
  const [logs] = useState([
    { id: 1, time: "2026-08-09 20:10:02", category: "Auth", message: "User 'police_hq' validated JWT session.", status: "Success" },
    { id: 2, time: "2026-08-09 20:08:44", category: "Database", message: "SQLAlchemy flushed expired telemetry caches.", status: "Clean" },
    { id: 3, time: "2026-08-09 19:42:01", category: "GNN Core", message: "Graph convergence verified in 12ms. Loss: 0.041", status: "Converged" },
    { id: 4, time: "2026-08-09 19:35:10", category: "Security", message: "YOLO camera socket intercept detected. Handshake blocked.", status: "Intercepted" }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-4">
        <ShieldCheck className="h-6 w-6 text-brand-cyan glow-cyan" />
        <h3 className="font-display font-bold text-sm tracking-widest text-white">ADMINISTRATOR CONTROL SECURITY PLATFORM</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 columns: Audit Logs */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel p-5 border-cyan-500/15">
            <h4 className="font-display text-xs font-bold text-slate-200 mb-4">TACTICAL OPERATIONAL CONSOLE AUDITS</h4>
            <div className="space-y-3 font-mono text-[10px]">
              {logs.map((log) => (
                <div key={log.id} className="p-3 bg-slate-900/40 rounded border border-cyan-500/10 flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">[{log.time}]</span>
                      <span className="text-brand-cyan font-bold">[{log.category.toUpperCase()}]</span>
                    </div>
                    <p className="text-slate-300">{log.message}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                    log.status === "Success" || log.status === "Converged" ? "bg-green-500/10 text-green-400" : "bg-brand-purple/10 text-brand-purple"
                  }`}>{log.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Diagnostics */}
        <div className="glass-panel p-5 border-cyan-500/15 space-y-4">
          <div className="flex items-center gap-2 text-brand-cyan">
            <Server className="h-5 w-5 glow-cyan" />
            <span className="font-display font-bold text-xs text-white">DIAGNOSTIC STATUS MATRIX</span>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="flex justify-between border-b border-cyan-500/5 pb-2">
              <span className="text-slate-500">GNN CUDA load:</span>
              <span className="text-white">0.0% (CPU Fallback)</span>
            </div>
            <div className="flex justify-between border-b border-cyan-500/5 pb-2">
              <span className="text-slate-500">Memory usage:</span>
              <span className="text-brand-cyan">245 MB / 16 GB</span>
            </div>
            <div className="flex justify-between border-b border-cyan-500/5 pb-2">
              <span className="text-slate-500">PostgreSQL Status:</span>
              <span className="text-green-400 font-bold">ONLINE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Redis cache keys:</span>
              <span className="text-white">128 active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
