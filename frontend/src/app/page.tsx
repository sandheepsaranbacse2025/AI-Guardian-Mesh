"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Zap, Brain, Shield, Clock, MapPin, Radio, Activity, Eye, Globe, ChevronRight, 
  Terminal, Server, HelpCircle, Users, Mail, Play, AlertOctagon 
} from "lucide-react";
import TacticalGlobe from "@/components/TacticalGlobe";

export default function LandingPage() {
  const [showSimulationModal, setShowSimulationModal] = useState(false);

  const stats = [
    { label: "Active CCTV Streams", value: "1,280+", icon: Eye },
    { label: "IoT Sensor Feeds", value: "5,400+", icon: Activity },
    { label: "Mean Response Delay", value: "3.2 mins", icon: Clock },
    { label: "AI Prediction Accuracy", value: "98.4%", icon: Brain },
  ];

  const agents = [
    {
      name: "Vision Agent",
      role: "CCTV Sentinel",
      desc: "Scans hundreds of real-time feeds using YOLOv11 and OpenCV, identifying fires, crowd collapses, crashes, and blockages.",
      color: "border-cyan-500/30 text-brand-cyan"
    },
    {
      name: "Weather Agent",
      role: "Climate Forecast",
      desc: "LSTM time-series neural networks ingest atmospheric telemetry, predicting flood and storm thresholds up to 6 hours ahead.",
      color: "border-purple-500/30 text-brand-purple"
    },
    {
      name: "Traffic Agent",
      role: "Gridlock Analyst",
      desc: "Monitors municipal flow arrays, mapping congestion vectors and calculating delay ratios for responder vehicles.",
      color: "border-cyan-500/30 text-brand-cyan"
    },
    {
      name: "Citizen Voice Agent",
      role: "Speech Semantic Core",
      desc: "Whisper transcribes direct incident reports, evaluating panic coefficients and sentiment flags to prioritize dispatch queues.",
      color: "border-purple-500/30 text-brand-purple"
    },
    {
      name: "Infrastructure Agent",
      role: "Anomaly Detector",
      desc: "Isolation Forest algorithm analyzes bridge strain, sub-grid stresses, and drainage systems, identifying structural decay.",
      color: "border-cyan-500/30 text-brand-cyan"
    },
    {
      name: "Medical Agent",
      role: "Surge Allocator",
      desc: "Tracks hospital bed and ambulance telemetry, forecasting bed-shortages and suggesting optimal emergency routing.",
      color: "border-purple-500/30 text-brand-purple"
    }
  ];

  return (
    <div className="min-h-screen bg-brand-bg text-slate-100 overflow-x-hidden font-sans relative cyber-grid">
      
      {/* BACKGROUND GLOBE ELEMENT */}
      <div className="absolute top-0 right-[-10%] w-[60%] h-[90vh] opacity-30 md:opacity-75 z-0 pointer-events-none">
        <TacticalGlobe />
      </div>

      {/* 1. Header Banner */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-cyan-500/10">
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-brand-cyan glow-cyan" />
          <span className="font-display font-black tracking-widest text-lg text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple">
            AI GUARDIAN MESH
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-display tracking-widest text-slate-400">
          <a href="#stats" className="hover:text-brand-cyan transition">STATISTICS</a>
          <a href="#agents" className="hover:text-brand-cyan transition">AI ARCHITECTURE</a>
          <a href="#tech" className="hover:text-brand-cyan transition">TECH STACK</a>
          <a href="#research" className="hover:text-brand-cyan transition">INNOVATION</a>
        </nav>

        <Link 
          href="/dashboard" 
          className="glass-panel px-5 py-2 text-xs font-display tracking-widest text-brand-cyan hover:bg-brand-cyan hover:text-brand-bg transition duration-300 border border-brand-cyan/30"
        >
          ENTER CONSOLE
        </Link>
      </header>

      {/* 2. Hero Sector */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-brand-cyan text-xs font-display tracking-wider">
            <Radio className="h-3 w-3 animate-pulse" /> MULTI-AGENT THREAT FUSION CONSOLE
          </div>
          
          <h1 className="font-display text-5xl md:text-6xl font-black tracking-tight leading-none">
            Predict Tomorrow. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple glow-cyan">
              Protect Today.
            </span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed">
            AI Guardian Mesh fuses distributed CCTV vision, IoT telemetry, and semantic citizen voices to predict, explain, and manage emergencies before they escalate.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link 
              href="/dashboard"
              className="bg-brand-cyan text-brand-bg px-8 py-3.5 rounded-lg text-sm font-display font-bold tracking-wider hover:bg-white transition duration-300 shadow-[0_0_15px_rgba(0,229,255,0.4)]"
            >
              LAUNCH COMMAND CENTER
            </Link>
            
            <button 
              onClick={() => setShowSimulationModal(true)}
              className="glass-panel border border-brand-purple/30 text-slate-100 hover:border-brand-purple px-8 py-3.5 rounded-lg text-sm font-display tracking-wider transition duration-300 flex items-center gap-2"
            >
              <Play className="h-4 w-4 text-brand-purple glow-purple fill-brand-purple" /> WATCH AI SIMULATION
            </button>
          </div>
        </div>
      </section>

      {/* 3. Live AI Statistics */}
      <section id="stats" className="relative z-10 max-w-7xl mx-auto px-6 py-16 border-t border-cyan-500/10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="glass-panel p-6 border-cyan-500/15 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-display tracking-widest text-slate-400">{stat.label}</span>
                  <Icon className="h-5 w-5 text-brand-cyan" />
                </div>
                <span className="font-display text-3xl font-black text-white glow-cyan">{stat.value}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. How Multi-Agent AI Works */}
      <section id="agents" className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-cyan-500/10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-3xl font-bold tracking-wider">INTELLIGENCE PROCESSING LAYER</h2>
          <div className="h-1 w-20 bg-brand-cyan mx-auto rounded" />
          <p className="text-slate-400 text-sm">
            Six specialized AI agents feed their telemetry and confidence curves directly into the core GNN Consensus Brain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, i) => (
            <div key={i} className="glass-panel p-6 hover:border-cyan-400/40 transition duration-300 flex flex-col justify-between h-64">
              <div>
                <span className="text-xs font-display font-semibold tracking-wider text-slate-500">{agent.role}</span>
                <h3 className="font-display text-lg font-bold text-white mt-1 mb-3">{agent.name}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{agent.desc}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-display tracking-widest text-brand-cyan mt-4">
                AGENT ACTIVATED <ChevronRight className="h-3.5 w-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Technology Stack */}
      <section id="tech" className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-cyan-500/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-3xl font-bold tracking-wider">TACTICAL HIGH-PERFORMANCE STACK</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Engineered with modern, reactive frameworks and deep model inference networks to support edge computations and ultra-low latency dashboards.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <Terminal className="h-5 w-5 text-brand-cyan mt-1" />
                <div>
                  <span className="font-display text-sm font-bold text-slate-200">FastAPI backend</span>
                  <p className="text-slate-400 text-xs mt-1">Under 15ms routing execution with complete websocket streaming loop.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Server className="h-5 w-5 text-brand-purple mt-1" />
                <div>
                  <span className="font-display text-sm font-bold text-slate-200">GNN Consensus Core</span>
                  <p className="text-slate-400 text-xs mt-1">Cross-references multi-modal nodes and outputs explainable synthesis.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 border-cyan-500/15 font-mono text-xs text-brand-cyan space-y-2">
            <div className="text-slate-500">// INITIALIZING MESH ARCHITECTURE</div>
            <div>&gt; Loading YOLOv11 vision weights... <span className="text-white">DONE</span></div>
            <div>&gt; Initializing Whisper Speech-to-Text engine... <span className="text-white">ONLINE</span></div>
            <div>&gt; Connecting local Postgres telemetry database... <span className="text-white">CONNECTED</span></div>
            <div>&gt; Activating Isolation Forest anomaly thresholds... <span className="text-white">READY</span></div>
            <div>&gt; Deploying Next.js console dashboard... <span className="text-white">PORT 3000 ACTIVE</span></div>
          </div>
        </div>
      </section>

      {/* 6. Research & Innovation */}
      <section id="research" className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-cyan-500/10 bg-slate-900/20 rounded-xl mb-16">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 text-brand-purple bg-brand-purple/10 border border-brand-purple/20 px-3 py-1 rounded-full text-xs font-display tracking-widest">
            <Brain className="h-3.5 w-3.5" /> EXPLAINABLE DISASTER MITIGATION SYSTEM
          </div>
          <h2 className="font-display text-3xl font-black text-white tracking-wide">NOVELTY: MULTI-MODAL EVIDENCE FUSION</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Standard systems rely on individual alarms, causing massive dispatch delays and false positives. AI Guardian Mesh links inputs as a semantic causal graph. By verifying CCTV alarms against citizen recordings and meteorological metrics, we produce a single Risk Score justified by transparent, human-readable rationales.
          </p>
        </div>
      </section>

      {/* 7. Team & Contact Info */}
      <section id="team" className="relative z-10 max-w-7xl mx-auto px-6 py-16 border-t border-cyan-500/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-brand-cyan" />
              <span className="font-display font-bold text-slate-200 tracking-wider">COMMAND OPERATIONS COUNCIL</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Designed and built by elite software architects and security experts committed to smart municipal engineering.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-brand-purple" />
              <span className="font-display font-bold text-slate-200 tracking-wider">TACTICAL INQUIRIES</span>
            </div>
            <p className="text-slate-400 text-xs">
              Secure Communications: <span className="text-brand-cyan font-mono">mesh-hq@guardian.gov</span>
            </p>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="relative z-10 border-t border-cyan-500/10 bg-brand-bg/80 py-8 text-center text-xs text-slate-500 font-mono">
        © 2026 AI GUARDIAN MESH PROTOCOL. ALL CONSOLE RIGHTS RESERVED. SECURED VIA DEFENSE GRID.
      </footer>

      {/* SIMULATION PREVIEW MODAL */}
      {showSimulationModal && (
        <div className="fixed inset-0 bg-brand-bg/90 backdrop-blur-md flex items-center justify-center p-6 z-50">
          <div className="glass-panel max-w-lg w-full p-8 border-brand-purple/30 relative">
            <button 
              onClick={() => setShowSimulationModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold"
            >
              ✕
            </button>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-purple mb-2">
                <AlertOctagon className="h-6 w-6 glow-purple" />
                <span className="font-display font-bold text-lg text-white">SYSTEM DEMO MODE</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                You are entering the tactical command interface simulator. The console will connect to local telemetry streaming servers (FastAPI loop), displaying actual real-time alerts, GPS overlays, What-If calculators, and command chatbot services.
              </p>
              <div className="p-4 bg-brand-bg rounded border border-cyan-500/10 text-xs font-mono text-brand-cyan">
                Username: <span className="text-white">admin</span><br />
                Password: <span className="text-white">admin123</span>
              </div>
              <div className="flex justify-end gap-4 pt-2">
                <button 
                  onClick={() => setShowSimulationModal(false)}
                  className="px-4 py-2 text-xs font-display text-slate-400 hover:text-white"
                >
                  CANCEL
                </button>
                <Link 
                  href="/dashboard"
                  className="bg-brand-purple text-white px-6 py-2 rounded text-xs font-display font-bold hover:bg-brand-purple/80 transition"
                >
                  PROCEED TO CONSOLE
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
