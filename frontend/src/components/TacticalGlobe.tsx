"use client";

import React, { useRef, useEffect } from "react";

export default function TacticalGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Handle resizing
    const resizeHandler = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resizeHandler);

    // Particle nodes on the 3D sphere surface
    const particleCount = 120;
    const particles: { x3d: number; y3d: number; z3d: number; size: number; color: string; speed: number; pulse: number }[] = [];
    const radius = Math.min(width, height) * 0.35;

    // Seed spherical nodes
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.acos(Math.random() * 2 - 1);
      const phi = Math.random() * Math.PI * 2;
      
      const x3d = radius * Math.sin(theta) * Math.cos(phi);
      const y3d = radius * Math.sin(theta) * Math.sin(phi);
      const z3d = radius * Math.cos(theta);

      particles.push({
        x3d,
        y3d,
        z3d,
        size: Math.random() * 2 + 1,
        color: i % 15 === 0 ? "#7C4DFF" : "#00E5FF", // Blinking purple alerts vs cyber cyan nodes
        speed: Math.random() * 0.005 + 0.002,
        pulse: Math.random() * Math.PI
      });
    }

    let angleY = 0;
    let angleX = 0.2; // slight tilt

    // Core Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Center of globe canvas
      const cx = width / 2;
      const cy = height / 2;
      
      angleY += 0.003; // Auto rotation

      // Project particles to 2D
      const projected: { x: number; y: number; z: number; size: number; color: string; pulseVal: number }[] = [];
      const sinY = Math.sin(angleY);
      const cosY = Math.cos(angleY);
      const sinX = Math.sin(angleX);
      const cosX = Math.cos(angleX);

      particles.forEach((p) => {
        // Rotate around Y-axis
        let x = p.x3d * cosY - p.z3d * sinY;
        let z = p.z3d * cosY + p.x3d * sinY;
        
        // Rotate around X-axis (tilt)
        let y = p.y3d * cosX - z * sinX;
        let rotZ = z * cosX + p.y3d * sinX;

        // Perspective scaling
        const fov = radius * 2.2;
        const scale = fov / (fov + rotZ);
        const x2d = cx + x * scale;
        const y2d = cy + y * scale;

        p.pulse += 0.05;
        const pulseVal = Math.sin(p.pulse) * 0.4 + 1.0;

        projected.push({
          x: x2d,
          y: y2d,
          z: rotZ,
          size: p.size * scale * (p.color === "#7C4DFF" ? pulseVal : 1.0),
          color: p.color,
          pulseVal
        });
      });

      // Draw wire connections representing the AI Mesh
      ctx.lineWidth = 0.35;
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        if (p1.z > 0) continue; // Skip nodes on back-side of globe for depth

        // Find nearest nodes to connect
        let connects = 0;
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          if (p2.z > 0) continue;

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < radius * 0.4 && connects < 4) {
            connects++;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            
            // Core mesh link lines: cyan/purple glow
            const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            gradient.addColorStop(0, p1.color === "#7C4DFF" ? "rgba(124, 77, 255, 0.15)" : "rgba(0, 229, 255, 0.15)");
            gradient.addColorStop(1, p2.color === "#7C4DFF" ? "rgba(124, 77, 255, 0.15)" : "rgba(0, 229, 255, 0.15)");
            
            ctx.strokeStyle = gradient;
            ctx.stroke();
          }
        }
      }

      // Draw particle nodes
      projected.forEach((p) => {
        if (p.z > radius * 0.2) return; // depth clipping back nodes
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Glow ring around critical alert points (purple)
        if (p.color === "#7C4DFF") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(124, 77, 255, ${0.4 / p.pulseVal})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeHandler);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      {/* Glow rings in background */}
      <div className="absolute w-[70vh] h-[70vh] rounded-full border border-cyan-500/5 animate-[spin_60s_linear_infinite]" />
      <div className="absolute w-[60vh] h-[60vh] rounded-full border border-brand-purple/10 animate-[spin_40s_linear_infinite]" />
      <canvas ref={canvasRef} className="w-full h-full relative z-10" />
    </div>
  );
}
