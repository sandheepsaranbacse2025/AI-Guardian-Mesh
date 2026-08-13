"use client";

import React, { useState, useEffect } from "react";
import { Settings, Shield, Moon, Globe, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  const [role, setRole] = useState("Administrator");
  const [edge, setEdge] = useState(false);
  const [lang, setLang] = useState("en");

  useEffect(() => {
    setRole(localStorage.getItem("guardian_role") || "Administrator");
    setEdge(localStorage.getItem("guardian_edge") === "true");
    setLang(localStorage.getItem("guardian_lang") || "en");
  }, []);

  const saveSettings = () => {
    localStorage.setItem("guardian_role", role);
    localStorage.setItem("guardian_edge", edge ? "true" : "false");
    localStorage.setItem("guardian_lang", lang);
    alert("Operational modifications successfully stored in grid cache.");
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-4">
        <Settings className="h-6 w-6 text-brand-cyan glow-cyan" />
        <h3 className="font-display font-bold text-sm tracking-widest text-white">GRID SYSTEMS CONFIGURATION</h3>
      </div>

      <div className="max-w-xl mx-auto glass-panel p-6 border-cyan-500/15 space-y-6">
        {/* Role switching */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-display text-slate-400">
            <Shield className="h-4 w-4 text-brand-cyan" /> ACTIVE OPERATIONAL LEVEL ROLE
          </label>
          <select 
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full glass-input text-xs"
          >
            <option value="Administrator">Administrator (All system parameters open)</option>
            <option value="Police">Police Command (Focus traffic & crowd grid)</option>
            <option value="Fire Department">Fire Headquarters (Focus active fires)</option>
            <option value="Hospital">Emergency Medical Room (Focus bed allocations)</option>
            <option value="Citizen">Citizen Node (Read-only status alarms)</option>
          </select>
        </div>

        {/* Local Edge computing */}
        <div className="flex items-center justify-between p-4 bg-slate-900/40 rounded border border-cyan-500/10">
          <div className="space-y-1">
            <label className="flex items-center gap-2 text-xs font-display text-slate-200">
              <Moon className="h-4 w-4 text-brand-purple glow-purple" /> SECURE EDGE OFFLINE NODE
            </label>
            <p className="text-[10px] text-slate-400 max-w-[320px]">
              Toggles offline processing models utilizing local NumPy arrays instead of remote cloud APIs during network blackout events.
            </p>
          </div>
          <input 
            type="checkbox"
            checked={edge}
            onChange={(e) => setEdge(e.target.checked)}
            className="rounded border-cyan-500/20 text-brand-purple focus:ring-0 bg-transparent h-5 w-5 cursor-pointer"
          />
        </div>

        {/* Global Languages */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-display text-slate-400">
            <Globe className="h-4 w-4 text-brand-cyan" /> DECRYPTION DIALECTS (MOCK LANGUAGE)
          </label>
          <select 
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="w-full glass-input text-xs"
          >
            <option value="en">English (US Global Grid)</option>
            <option value="es">Español (EU Sector)</option>
            <option value="fr">Français (Western Sector)</option>
            <option value="de">Deutsch (Central Grid)</option>
          </select>
        </div>

        {/* Save */}
        <button 
          onClick={saveSettings}
          className="w-full bg-brand-cyan text-brand-bg hover:bg-white py-2.5 rounded font-display tracking-widest text-xs font-bold transition flex items-center justify-center gap-2"
        >
          <RefreshCw className="h-4 w-4" /> COMMIT CACHE MODIFICATIONS
        </button>
      </div>
    </div>
  );
}
