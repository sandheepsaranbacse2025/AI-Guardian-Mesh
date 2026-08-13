"use client";

import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";
import { TrendingUp, Activity, Clock } from "lucide-react";

export default function SensorAnalytics() {
  // Real-time risk index over last 12 hours
  const riskHistory = [
    { time: "08:00", risk: 14.5, forecast: 16.0 },
    { time: "09:00", risk: 18.2, forecast: 20.0 },
    { time: "10:00", risk: 22.0, forecast: 25.0 },
    { time: "11:00", risk: 28.5, forecast: 30.0 },
    { time: "12:00", risk: 36.4, forecast: 42.0 },
    { time: "13:00", risk: 48.0, forecast: 50.0 },
    { time: "14:00", risk: 75.2, forecast: 80.0 },
    { time: "15:00", risk: 94.8, forecast: 95.0 },
    { time: "16:00", risk: 92.1, forecast: 90.0 },
    { time: "17:00", risk: 85.0, forecast: 88.0 },
    { time: "18:00", risk: 72.4, forecast: 75.0 },
    { time: "19:00", risk: 54.0, forecast: 58.0 },
  ];

  // Frequency by Incident Category
  const incidentData = [
    { name: "Fire", value: 320 },
    { name: "Flood", value: 180 },
    { name: "Accident", value: 560 },
    { name: "Crowd", value: 215 },
    { name: "Blockage", value: 120 },
  ];

  // Response times vs severity
  const responseData = [
    { severity: "Green", average: 8.5, predicted: 9.0 },
    { severity: "Yellow", average: 6.2, predicted: 7.0 },
    { severity: "Orange", average: 4.8, predicted: 5.2 },
    { severity: "Red", average: 3.4, predicted: 3.8 },
    { severity: "Critical", average: 2.1, predicted: 2.4 },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Risk Over Time */}
      <div className="glass-panel p-5 border-cyan-500/15">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-4.5 w-4.5 text-brand-cyan glow-cyan" />
          <h4 className="font-display text-xs font-bold tracking-widest text-slate-300">
            FUSED INCIDENT RISK GAP ANALYSIS
          </h4>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={riskHistory}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#0d1b30"
              />

              <XAxis
                dataKey="time"
                stroke="#64748b"
                tick={{ fontSize: 9 }}
              />

              <YAxis
                stroke="#64748b"
                tick={{ fontSize: 9 }}
              />

              <Tooltip
                contentStyle={{
                  background: "#07111F",
                  border: "1px solid rgba(0, 229, 255, 0.3)",
                }}
                labelStyle={{
                  fontSize: 10,
                  color: "#fff",
                  fontWeight: "bold",
                }}
                itemStyle={{ fontSize: 10 }}
              />

              <Legend
                verticalAlign="top"
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: 10 }}
              />

              <Line
                type="monotone"
                dataKey="risk"
                stroke="#00E5FF"
                strokeWidth={2}
                name="Active Fused Risk Index"
                activeDot={{ r: 6 }}
              />

              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#7C4DFF"
                strokeWidth={1}
                strokeDasharray="5 5"
                name="Predictive Risk Wavefront"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 2. Incident Frequency */}
        <div className="glass-panel p-5 border-cyan-500/15">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-4.5 w-4.5 text-brand-purple glow-purple" />

            <h4 className="font-display text-xs font-bold tracking-widest text-slate-300">
              HISTORICAL FREQUENCY BY AGENT TRIGGER
            </h4>
          </div>

          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={incidentData}
                margin={{
                  top: 5,
                  right: 10,
                  left: -25,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#0d1b30"
                />

                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  tick={{ fontSize: 9 }}
                />

                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 9 }}
                />

                <Tooltip
                  contentStyle={{
                    background: "#07111F",
                    border:
                      "1px solid rgba(124, 77, 255, 0.3)",
                  }}
                  itemStyle={{
                    fontSize: 10,
                    color: "#7C4DFF",
                  }}
                  labelStyle={{
                    fontSize: 10,
                    color: "#fff",
                  }}
                />

                <Bar
                  dataKey="value"
                  fill="url(#purpleGlow)"
                  radius={[4, 4, 0, 0]}
                />

                <defs>
                  <linearGradient
                    id="purpleGlow"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#7C4DFF"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="#7C4DFF"
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Average Response Times */}
        <div className="glass-panel p-5 border-cyan-500/15">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4.5 w-4.5 text-brand-cyan glow-cyan" />

            <h4 className="font-display text-xs font-bold tracking-widest text-slate-300">
              TEAM DISPATCH RESPONSE SPEED (MINUTES)
            </h4>
          </div>

          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={responseData}
                margin={{
                  top: 5,
                  right: 10,
                  left: -25,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#0d1b30"
                />

                <XAxis
                  dataKey="severity"
                  stroke="#64748b"
                  tick={{ fontSize: 9 }}
                />

                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 9 }}
                />

                <Tooltip
                  contentStyle={{
                    background: "#07111F",
                    border:
                      "1px solid rgba(0, 229, 255, 0.3)",
                  }}
                  itemStyle={{ fontSize: 10 }}
                  labelStyle={{
                    fontSize: 10,
                    color: "#fff",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="average"
                  stroke="#00E5FF"
                  fill="rgba(0, 229, 255, 0.15)"
                  name="Target Dispatch Time"
                />

                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="#7C4DFF"
                  fill="rgba(124, 77, 255, 0.05)"
                  name="Estimated Transit Delay"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}