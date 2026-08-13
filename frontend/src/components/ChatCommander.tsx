"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Mic, MicOff, Terminal, Bot, User, ShieldAlert } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "commander";
  text: string;
  timestamp: string;
  widget?: React.ReactNode;
}

export default function ChatCommander() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-1",
      sender: "commander",
      text: "AI Commander initialized. Input emergency status queries, asset positioning commands, or run reports request.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat history
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    
    // Process response based on keywords
    setTimeout(() => {
      processCommand(textToSend);
    }, 1000);
  };

  const processCommand = (query: string) => {
    const text = query.toLowerCase();
    let responseText = "";
    let responseWidget: React.ReactNode = null;

    if (text.includes("flood") || text.includes("water")) {
      responseText = "Scanning IoT drainage and Hudson River telemetry... Alert: Flood likelihood at Route 9 underpass is predicted at 92%. Active rainfall is 12mm/hr.";
      responseWidget = (
        <div className="p-3 bg-blue-950/20 border border-blue-500/20 rounded mt-2 space-y-1.5">
          <div className="text-xs font-bold text-blue-400">FLOOD THREAT PROFILE</div>
          <div className="text-[10px] text-slate-300">Hudson River Basin Gauge: 4.8m (Alert: 5.0m)</div>
          <div className="text-[10px] text-slate-300">Evacuation Assembly Center: Highschool Gym</div>
        </div>
      );
    } else if (text.includes("hospital") || text.includes("bed")) {
      responseText = "Querying emergency medical databases... Active bed status compiled below. Metro Trauma Center is currently at Overload capacity. Re-routing recommended to Neo-Carthage General.";
      responseWidget = (
        <div className="p-3 bg-purple-950/20 border border-purple-500/20 rounded mt-2 space-y-2 text-[10px] font-mono">
          <div className="font-bold text-brand-purple">HOSPITAL BED ALLOCATION</div>
          <div className="grid grid-cols-3 border-b border-purple-500/10 pb-1 text-slate-400">
            <div>NAME</div>
            <div className="text-center">BEDS</div>
            <div className="text-right">STATUS</div>
          </div>
          <div className="grid grid-cols-3">
            <div>Neo-Carthage</div>
            <div className="text-center">142 / 500</div>
            <div className="text-right text-green-400">Normal</div>
          </div>
          <div className="grid grid-cols-3">
            <div>Metro Trauma</div>
            <div className="text-center">35 / 450</div>
            <div className="text-right text-red-400">Overload</div>
          </div>
        </div>
      );
    } else if (text.includes("report") || text.includes("generate")) {
      responseText = "Compiling executive briefing. Download link created for Incident Report 1004 (CCTV Fire Alert). Link contains active evidence fusion explanation.";
      responseWidget = (
        <div className="p-3 bg-cyan-950/20 border border-cyan-500/20 rounded mt-2 flex items-center justify-between text-xs">
          <span className="text-slate-300 font-mono">Incident_Briefing_1004.pdf</span>
          <a 
            href="http://localhost:8000/api/incidents/1/report"
            target="_blank"
            className="bg-brand-cyan text-brand-bg px-3 py-1 rounded text-[10px] font-display font-bold hover:bg-white"
          >
            DOWNLOAD
          </a>
        </div>
      );
    } else if (text.includes("simulate") || text.includes("earthquake")) {
      responseText = "Initializing simulation parameter check... Ground motion vectors estimated at 6.4 Richter. Casualty projection is 42. Active routing blocks Hudson bridge access.";
      responseWidget = (
        <div className="p-3 bg-red-950/20 border border-red-500/20 rounded mt-2 space-y-1.5">
          <div className="text-xs font-bold text-red-400">SIMULATED SEISMIC CRITICAL GRID</div>
          <div className="text-[10px] text-slate-300">Route 9 Bridges: Closed / Structural Anomaly</div>
          <div className="text-[10px] text-slate-300">Resource Priority: Dispatch RescueBoats to sector 3</div>
        </div>
      );
    } else {
      responseText = "System understands prompt. Available commands: 'Show highest flood risk', 'Which hospital has beds?', 'Simulate earthquake', or 'Generate incident report'.";
    }

    const cmdMsg: ChatMessage = {
      id: `cmd-${Date.now()}`,
      sender: "commander",
      text: responseText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      widget: responseWidget
    };

    setMessages(prev => [...prev, cmdMsg]);
  };

  const handleVoiceToggle = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate voice capture
      setTimeout(() => {
        setIsRecording(false);
        handleSend("Show highest flood risk");
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  return (
    <div className="glass-panel p-5 border-cyan-500/15 flex flex-col h-[500px] max-h-[600px] overflow-hidden">
      
      {/* Chat header */}
      <div className="flex items-center justify-between border-b border-cyan-500/15 pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-brand-cyan glow-cyan" />
          <h3 className="font-display font-bold text-sm tracking-widest text-white">AI COMMANDER LOG</h3>
        </div>
        <span className="text-[10px] font-mono text-slate-500">VOICE DECRYPT: ACTIVE</span>
      </div>

      {/* Message History */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4 scrollbar">
        {messages.map((msg) => {
          const isCmd = msg.sender === "commander";
          return (
            <div key={msg.id} className={`flex gap-3 max-w-[85%] ${isCmd ? "" : "ml-auto flex-row-reverse"}`}>
              {/* Avatar indicator */}
              <div className={`h-8 w-8 rounded-full border flex items-center justify-center shrink-0 ${
                isCmd ? "border-brand-purple bg-brand-purple/10 text-brand-purple" : "border-brand-cyan bg-brand-cyan/10 text-brand-cyan"
              }`}>
                {isCmd ? <Bot className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
              </div>

              {/* Message text bubble */}
              <div className="space-y-1">
                <div className={`p-3 rounded-lg text-xs leading-relaxed ${
                  isCmd ? "bg-slate-900/60 border border-slate-800 text-slate-200" : "bg-cyan-950/20 border border-brand-cyan/20 text-brand-cyan"
                }`}>
                  {msg.text}
                  {msg.widget && <div className="mt-1">{msg.widget}</div>}
                </div>
                <div className={`text-[8px] font-mono text-slate-500 ${isCmd ? "" : "text-right"}`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={scrollRef} />
      </div>

      {/* Input controls */}
      <div className="flex items-center gap-2.5 border-t border-cyan-500/15 pt-3">
        <button 
          onClick={handleVoiceToggle}
          className={`h-9 w-9 rounded border flex items-center justify-center shrink-0 transition ${
            isRecording 
              ? "bg-red-500/20 border-red-500 text-red-500 animate-pulse"
              : "bg-brand-bg/50 border-cyan-500/20 text-brand-cyan hover:border-brand-cyan"
          }`}
          title={isRecording ? "Listening... click to stop" : "Use Voice Command Input"}
        >
          {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>

        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
          placeholder={isRecording ? "Listening... transcribing audio stream" : "Input console instructions..."}
          disabled={isRecording}
          className="flex-1 glass-input text-xs h-9"
        />

        <button 
          onClick={() => handleSend(input)}
          className="h-9 px-4 rounded bg-brand-cyan hover:bg-white text-brand-bg text-xs font-display font-black tracking-widest transition flex items-center justify-center gap-1.5 shrink-0"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </div>

      {isRecording && (
        <div className="text-[10px] font-mono text-red-400 mt-2 text-center animate-pulse">
          🎤 AUDIO ENCRYPT STREAM OPEN: Say "Show flood risk" or "Hospital beds"
        </div>
      )}
    </div>
  );
}
