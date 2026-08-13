"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, Map, AlertTriangle, TrendingUp, Play, ShieldAlert, 
  FileText, MessageSquare, Settings, ShieldCheck, Moon, Zap, User, RefreshCw
} from "lucide-react";

interface NavigationLayoutProps {
  children: React.ReactNode;
}

export default function NavigationLayout({ children }: NavigationLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<string>("Administrator");
  const [edgeMode, setEdgeMode] = useState<boolean>(false);
  const [sysTime, setSysTime] = useState<string>("");
  const [riskIndex, setRiskIndex] = useState<number>(34.2);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  // Sync systems configurations from localStorage
  useEffect(() => {
    const storedRole = localStorage.getItem("guardian_role") || "Administrator";
    const storedEdge = localStorage.getItem("guardian_edge") === "true";
    setRole(storedRole);
    setEdgeMode(storedEdge);

    const updateTime = () => {
      const now = new Date();
      setSysTime(now.toUTCString().replace("GMT", "UTC"));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [pathname]);

  // Connect to API to get live risk index
  useEffect(() => {
    const fetchRisk = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/health");
        // Simple polling fallback or standard simulation values
      } catch (e) {
        // Fallback simulation
      }
    };
    fetchRisk();
  }, []);

  const handleRoleChange = (newRole: string) => {
    setRole(newRole);
    localStorage.setItem("guardian_role", newRole);
    router.refresh();
  };

  // Nav items configuration
  const navItems = [
    { name: "Console overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "GIS Tactical Map", href: "/map", icon: Map },
    { name: "Live Detections", href: "/incidents", icon: AlertTriangle },
    { name: "XAI Predictions", href: "/predictions", icon: TrendingUp },
    { name: "What-If Simulator", href: "/simulation", icon: Play },
    { name: "Resource Telemetry", href: "/resources", icon: ShieldAlert },
    { name: "Reports Compile", href: "/reports", icon: FileText },
    { name: "AI Commander Chat", href: "/chat", icon: MessageSquare },
    { name: "System Settings", href: "/settings", icon: Settings },
    { name: "Admin Dashboard", href: "/admin", icon: ShieldCheck, adminOnly: true },
  ];

  // Landing page (/home or /) should have full-screen background without navigation chrome
  const isLanding = pathname === "/home" || pathname === "/";

  if (isLanding) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-brand-bg text-slate-100 cyber-grid">
      {/* 1. Collapsible Sidebar */}
      <aside 
        className={`flex flex-col border-r border-cyan-500/15 bg-brand-bg transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-16"
        } relative z-30`}
      >
        {/* Brand Banner */}
        <div className="flex items-center justify-between p-4 border-b border-cyan-500/15">
          {isSidebarOpen ? (
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-brand-cyan glow-cyan" />
              <span className="font-display font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple">
                MESH PROTOCOL
              </span>
            </div>
          ) : (
            <Zap className="h-5 w-5 text-brand-cyan mx-auto glow-cyan" />
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            if (item.adminOnly && role !== "Administrator") return null;
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-cyan-500/10 text-brand-cyan border-l-2 border-brand-cyan font-bold"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/40"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-brand-cyan" : ""}`} />
                {isSidebarOpen && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapsible toggle */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-3 text-center border-t border-cyan-500/15 text-slate-400 hover:text-slate-100 text-xs font-display flex items-center justify-center gap-2"
        >
          {isSidebarOpen ? "◀ COLLAPSE CONSOLE" : "▶"}
        </button>
      </aside>

      {/* 2. Main Content Canvas */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Operational Status Bar */}
        <header className="h-14 border-b border-cyan-500/15 bg-brand-bg/70 backdrop-blur-md flex items-center justify-between px-6 z-20">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-cyan animate-pulse glow-cyan" />
              <span className="font-display font-medium text-xs tracking-widest text-slate-400">
                CONSOLE LEVEL: <span className="text-brand-cyan">{role.toUpperCase()}</span>
              </span>
            </div>
            {edgeMode && (
              <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-display bg-brand-purple/20 text-brand-purple border border-brand-purple/30 px-2 py-0.5 rounded">
                <Moon className="h-3 w-3" /> OFFLINE EDGE ACTIVE
              </span>
            )}
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden lg:block text-xs font-mono text-slate-400">
              TIME: <span className="text-brand-cyan">{sysTime}</span>
            </span>

            {/* Quick Risk Indicator Gauge */}
            <div className="flex items-center gap-2 border-l border-cyan-500/15 pl-4">
              <span className="text-xs text-slate-400">SYS RISK INDEX:</span>
              <span className="font-display font-bold text-sm glow-cyan text-brand-cyan">
                {riskIndex}%
              </span>
            </div>
          </div>
        </header>

        {/* Main Canvas Scroll Body */}
        <main className="flex-1 overflow-y-auto p-6 relative">
          {children}
        </main>
      </div>
    </div>
  );
}
