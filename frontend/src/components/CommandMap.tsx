"use client";

import dynamic from "next/dynamic";
import React from "react";

// Dynamically import the Leaflet map component with SSR disabled
const DynamicMapCore = dynamic(
  () => import("./TacticalMapCore"),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center bg-brand-bg border border-cyan-500/20 rounded-xl glass-panel relative">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-brand-cyan mb-2"></div>
        <span className="font-display font-bold text-xs tracking-widest text-brand-cyan">INITIALIZING TACTICAL GPS RADAR...</span>
      </div>
    )
  }
);

interface CommandMapProps {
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

export default function CommandMap(props: CommandMapProps) {
  return <DynamicMapCore {...props} />;
}
