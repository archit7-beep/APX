"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import WavyDivider from "./WavyDivider";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  width: number;
  height: number;
  rotation: number;
  vRot: number;
  type: "keycap" | "chip" | "glyph" | "diode";
  color: string;
  label: string;
}

export default function TechRevolutionSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; vx: number; vy: number; active: boolean; prevX: number; prevY: number }>({
    x: -1000,
    y: -1000,
    vx: 0,
    vy: 0,
    active: false,
    prevX: -1000,
    prevY: -1000,
  });

  // Trigger drop when entering viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Physics Simulation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    const colors = ["#E06D2D", "#06B6D4", "#EF4444", "#10B981", "#8B5CF6", "#F59E0B"];
    const keyLabels = ["APX", "ESC", "8K", "SYS", "HE", "DAC", "PRO", "RAW", "ALT", "FN"];

    // Spawn chunky particles
    if (inView && particlesRef.current.length === 0) {
      const count = Math.min(Math.floor(width / 34), 38);
      const newParticles: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const pType: Particle["type"] =
          i % 4 === 0 ? "keycap" : i % 4 === 1 ? "chip" : i % 4 === 2 ? "glyph" : "diode";

        const w = pType === "chip" ? 54 : pType === "keycap" ? 48 : pType === "glyph" ? 44 : 46;
        const h = pType === "chip" ? 42 : pType === "keycap" ? 48 : pType === "glyph" ? 44 : 36;
        const radius = Math.max(w, h) / 2;

        newParticles.push({
          x: (i / count) * (width - 120) + 60 + (Math.random() - 0.5) * 30,
          y: -Math.random() * 260 - 50, // Staggered drop from top
          vx: (Math.random() - 0.5) * 2,
          vy: Math.random() * 2 + 3,
          radius,
          width: w,
          height: h,
          rotation: (Math.random() - 0.5) * Math.PI,
          vRot: (Math.random() - 0.5) * 0.08,
          type: pType,
          color: colors[i % colors.length],
          label: keyLabels[i % keyLabels.length],
        });
      }
      particlesRef.current = newParticles;
    }

    const gravity = 0.35; // Balanced realistic gravity
    const airDrag = 0.985;
    const floorBounce = -0.42;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const floorY = height - 16;

      // ─── 1. UPDATE PARTICLES POSITION & VELOCITY ───
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Apply Gravity
        p.vy += gravity;

        // Apply velocities
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        // Apply Air Friction
        p.vx *= airDrag;
        p.vy *= airDrag;
        p.vRot *= 0.98;

        // ─── MOUSE DISTURBANCE: LAUNCH INTO AIR & SCATTER ───
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influenceRadius = 140;

          if (dist < influenceRadius && dist > 1) {
            const forceRatio = (1 - dist / influenceRadius);
            const force = forceRatio * 9;

            // Compute blast vector: sideways spread + strong upward pop
            const nx = dx / dist;
            p.vx += nx * force + mouse.vx * 0.3;
            // Pop upwards into air!
            p.vy += -Math.abs(force * 1.3) - Math.abs(mouse.vy * 0.4) - 2.5;
            p.vRot += (nx * forceRatio * 0.15) + (Math.random() - 0.5) * 0.1;
          }
        }

        // ─── FLOOR COLLISION & BOUNCE ───
        const bottomLimit = floorY - p.height / 2;
        if (p.y >= bottomLimit) {
          p.y = bottomLimit;
          p.vy *= floorBounce;
          p.vx *= 0.88;
          p.vRot *= 0.85;

          if (Math.abs(p.vy) < 0.4) {
            p.vy = 0;
          }
        }

        // ─── WALL & CEILING BOUNDARIES (STAY IN BANNER) ───
        const halfW = p.width / 2;
        if (p.x < halfW + 10) {
          p.x = halfW + 10;
          p.vx = Math.abs(p.vx) * 0.6;
        } else if (p.x > width - halfW - 10) {
          p.x = width - halfW - 10;
          p.vx = -Math.abs(p.vx) * 0.6;
        }

        // Ceiling bounce
        if (p.y < p.height / 2 + 10) {
          p.y = p.height / 2 + 10;
          p.vy = Math.abs(p.vy) * 0.5; // softly deflect downwards
        }
      }

      // ─── 2. PARTICLE-TO-PARTICLE COLLISION & SEPARATION (PREVENTS STICKING) ───
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];

          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = (p1.radius + p2.radius) * 0.95;

          if (dist < minDist && dist > 0.01) {
            // Push overlapping particles apart
            const overlap = (minDist - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;

            p1.x -= nx * overlap;
            p1.y -= ny * overlap;
            p2.x += nx * overlap;
            p2.y += ny * overlap;

            // Elastic bounce impulse between particles
            const rvx = p2.vx - p1.vx;
            const rvy = p2.vy - p1.vy;
            const velAlongNormal = rvx * nx + rvy * ny;

            if (velAlongNormal < 0) {
              const impulse = -(1 + 0.5) * velAlongNormal * 0.5;
              p1.vx -= impulse * nx;
              p1.vy -= impulse * ny;
              p2.vx += impulse * nx;
              p2.vy += impulse * ny;

              p1.vRot += (Math.random() - 0.5) * 0.04;
              p2.vRot += (Math.random() - 0.5) * 0.04;
            }
          }
        }
      }

      // ─── 3. DRAW PARTICLES ───
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // Soft Drop Shadow
        ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 4;

        if (p.type === "keycap") {
          // Chunky Mechanical Keycap
          ctx.fillStyle = "#161618";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(-p.width / 2, -p.height / 2, p.width, p.height, 10);
          ctx.fill();
          ctx.stroke();

          // Recessed Keycap Top Dish
          ctx.shadowColor = "transparent";
          ctx.fillStyle = "#26262B";
          ctx.beginPath();
          ctx.roundRect(-p.width / 2 + 5, -p.height / 2 + 5, p.width - 10, p.height - 10, 6);
          ctx.fill();

          // Engraved Neon Legend
          ctx.fillStyle = p.color;
          ctx.font = "900 13px monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(p.label, 0, 1);
        } else if (p.type === "chip") {
          // Transparent Glass Microchip with Exposed Die & Gold Pins
          ctx.fillStyle = "#111215";
          ctx.strokeStyle = "#27272A";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(-p.width / 2, -p.height / 2, p.width, p.height, 6);
          ctx.fill();
          ctx.stroke();

          ctx.shadowColor = "transparent";

          // Silicon Core Window
          ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(-p.width / 4, -p.height / 3.5, p.width / 2, p.height / 1.75, 4);
          ctx.fill();
          ctx.stroke();

          // Glowing Center Glyph Dot
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
          ctx.fill();

          // Gold corner index pin
          ctx.fillStyle = "#F59E0B";
          ctx.beginPath();
          ctx.arc(-p.width / 2 + 6, -p.height / 2 + 6, 2.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === "glyph") {
          // Tactical Glowing Glyph Lens Disc
          ctx.fillStyle = "#18181B";
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, p.width / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.shadowColor = "transparent";

          // Internal Glyph LED Ring
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, p.width / 3, 0, Math.PI * 1.5);
          ctx.stroke();

          // Red status dot
          ctx.fillStyle = "#EF4444";
          ctx.beginPath();
          ctx.arc(p.width / 4, p.height / 4, 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Heavy Duty Solid-State Power Inductor / Capacitor
          ctx.fillStyle = "#E06D2D";
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(-p.width / 2, -p.height / 2, p.width, p.height, 6);
          ctx.fill();
          ctx.stroke();

          ctx.shadowColor = "transparent";

          // Polarity Stripe
          ctx.fillStyle = "#111111";
          ctx.fillRect(-p.width / 2 + 6, -p.height / 2 + 3, 5, p.height - 6);

          ctx.fillStyle = "#FFFFFF";
          ctx.font = "bold 9px monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("APX", 4, 1);
        }

        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [inView]);

  // Track Mouse Movement for smooth disturbance
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    if (mouseRef.current.prevX === -1000) {
      mouseRef.current.prevX = currentX;
      mouseRef.current.prevY = currentY;
    }

    mouseRef.current.vx = currentX - mouseRef.current.prevX;
    mouseRef.current.vy = currentY - mouseRef.current.prevY;
    mouseRef.current.prevX = currentX;
    mouseRef.current.prevY = currentY;

    mouseRef.current.x = currentX;
    mouseRef.current.y = currentY;
    mouseRef.current.active = true;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canvasRef.current || e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = canvasRef.current.getBoundingClientRect();
    const currentX = touch.clientX - rect.left;
    const currentY = touch.clientY - rect.top;

    if (mouseRef.current.prevX === -1000) {
      mouseRef.current.prevX = currentX;
      mouseRef.current.prevY = currentY;
    }

    mouseRef.current.vx = currentX - mouseRef.current.prevX;
    mouseRef.current.vy = currentY - mouseRef.current.prevY;
    mouseRef.current.prevX = currentX;
    mouseRef.current.prevY = currentY;

    mouseRef.current.x = currentX;
    mouseRef.current.y = currentY;
    mouseRef.current.active = true;
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
    mouseRef.current.x = -1000;
    mouseRef.current.y = -1000;
    mouseRef.current.prevX = -1000;
    mouseRef.current.prevY = -1000;
  };

  // Click burst to toss items into the air
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    particlesRef.current.forEach((p) => {
      const dx = p.x - clickX;
      const dy = p.y - clickY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 220) {
        const force = (1 - dist / 220) * 14;
        const angle = Math.atan2(dy, dx);
        p.vx += Math.cos(angle) * force;
        p.vy += -Math.abs(force * 1.4) - 4; // Fling into air
        p.vRot += (Math.random() - 0.5) * 0.3;
      }
    });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canvasRef.current || e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = touch.clientX - rect.left;
    const clickY = touch.clientY - rect.top;

    particlesRef.current.forEach((p) => {
      const dx = p.x - clickX;
      const dy = p.y - clickY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 220) {
        const force = (1 - dist / 220) * 14;
        const angle = Math.atan2(dy, dx);
        p.vx += Math.cos(angle) * force;
        p.vy += -Math.abs(force * 1.4) - 4; // Fling into air
        p.vRot += (Math.random() - 0.5) * 0.3;
      }
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      onTouchCancel={handleMouseLeave}
      onClick={handleClick}
      className="relative bg-[#F4F1ED] select-none overflow-hidden cursor-pointer touch-manipulation"
    >
      {/* ─── TOP WAVY TRANSITION ─── */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── FULL-BLEED PHYSICS CANVAS ─── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* ─── MAIN CONTENT ─── */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 pt-10 pb-16 sm:pt-14 sm:pb-20 text-center space-y-5 pointer-events-auto">
        {/* Headlines matching screenshot */}
        <div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-[#111111] leading-none tracking-normal">
            READY FOR THE
          </h2>
          <h2 className="font-marker text-4xl sm:text-6xl md:text-7xl text-[#E06D2D] leading-tight tracking-wide drop-shadow-sm mt-1 sm:mt-2">
            TECH REVOLUTION?
          </h2>
        </div>

        {/* 3 Value Pillars with Icons matching screenshot */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-1 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-black/80">
          {/* Item 1: Shield */}
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#E06D2D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span>MIL-SPEC CERTIFIED</span>
          </div>

          {/* Item 2: Chip */}
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#E06D2D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="9" y="9" width="6" height="6" />
              <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
            </svg>
            <span>SMALL-BATCH ASSEMBLED</span>
          </div>

          {/* Item 3: Duo Skulls */}
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#E06D2D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="9" cy="12" r="1.5" />
              <circle cx="15" cy="12" r="1.5" />
              <path d="M8 18h8M10 21h4M12 2a9 9 0 0 0-9 9c0 3.5 2 6.5 5 7.9V21a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.1c3-1.4 5-4.4 5-7.9a9 9 0 0 0-9-9z" />
            </svg>
            <span>FAMILY-OWNED</span>
          </div>
        </div>

        {/* CTA Button matching screenshot */}
        <div className="pt-2">
          <Link
            href="/shop"
            className="inline-block px-7 py-3 rounded-xl bg-[#E06D2D] text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#ff7e36] transition-all duration-200 border-2 border-black/80 shadow-[3px_3px_0px_0px_#111111] hover:shadow-[5px_5px_0px_0px_#111111] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0px_0px_#111111]"
          >
            SHOP ALL HARDWARE
          </Link>
        </div>
      </div>

      {/* ─── BOTTOM WAVY TRANSITION ─── */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />
    </div>
  );
}
