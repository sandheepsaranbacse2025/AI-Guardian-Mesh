"use client";

import React from "react";
import WhatIfSimulator from "@/components/WhatIfSimulator";
import { Play } from "lucide-react";

export default function SimulationPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-4">
        <Play className="h-6 w-6 text-brand-purple glow-purple fill-brand-purple" />
        <h3 className="font-display font-bold text-sm tracking-widest text-white">WHAT-IF SCENARIOS SIMULATION GRID</h3>
      </div>

      <div className="max-w-6xl mx-auto">
        <WhatIfSimulator />
      </div>
    </div>
  );
}
