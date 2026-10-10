"use client";

import React from "react";

interface TechProductPouchProps {
  productName: string;
  shortName: string;
  tagline: string;
  accentColor: string;
  isHovered?: boolean;
  className?: string;
}

export default function TechProductPouch({
  productName,
  shortName,
  tagline,
  accentColor,
  isHovered = false,
  className = "",
}: TechProductPouchProps) {
  const safeId = shortName.replace(/[^a-zA-Z0-9]/g, "-");

  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 280 400"
        className="w-full h-full drop-shadow-2xl overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Packaging Foil Gradients */}
          <linearGradient id={`foil-grad-${safeId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#24262c" />
            <stop offset="35%" stopColor="#141518" />
            <stop offset="70%" stopColor="#0d0e10" />
            <stop offset="100%" stopColor="#18191d" />
          </linearGradient>

          <linearGradient id={`sheen-${safeId}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0.03" />
            <stop offset="30%" stopColor="white" stopOpacity="0.14" />
            <stop offset="60%" stopColor="white" stopOpacity="0.0" />
            <stop offset="100%" stopColor="white" stopOpacity="0.06" />
          </linearGradient>

          {/* Neon Glow Filter on Hover */}
          <filter id={`neon-glow-${safeId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Transparent Glass Window Pattern */}
          <pattern id={`grid-pcb-${safeId}`} width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />
            <circle cx="6" cy="6" r="0.75" fill="rgba(255,255,255,0.15)" />
          </pattern>
        </defs>

        {/* ─── POUCH SHADOW BACKDROP (ARMOR OFFSET) ─── */}
        <rect
          x={isHovered ? "32" : "28"}
          y={isHovered ? "32" : "28"}
          width="230"
          height="350"
          rx="22"
          fill={accentColor}
          opacity={isHovered ? "1" : "0.85"}
          className="transition-all duration-300"
          filter={isHovered ? `url(#neon-glow-${safeId})` : undefined}
        />

        {/* ─── MAIN MATTE BLACK FOIL POUCH BODY ─── */}
        <rect
          x="20"
          y="20"
          width="230"
          height="350"
          rx="20"
          fill={`url(#foil-grad-${safeId})`}
          stroke="#000000"
          strokeWidth="3.5"
        />

        {/* Top Zip Seal Strip & Tear Notch */}
        <path d="M 20 60 L 250 60" stroke="#000" strokeWidth="3" />
        <path d="M 20 64 L 250 64" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="3 3" />
        
        {/* Tear notches */}
        <path d="M 17 55 L 25 60 L 17 65 Z" fill="#F4F1ED" stroke="#000" strokeWidth="1.5" />
        <path d="M 253 55 L 245 60 L 253 65 Z" fill="#F4F1ED" stroke="#000" strokeWidth="1.5" />

        {/* Top Pegboard Euro Slot */}
        <rect x="120" y="32" width="30" height="8" rx="4" fill="#000" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

        {/* ─── TRANSPARENT NOTHING-INSPIRED HARDWARE WINDOW ─── */}
        <rect
          x="36"
          y="80"
          width="198"
          height="160"
          rx="14"
          fill="#0a0b0d"
          stroke="#000000"
          strokeWidth="2"
        />
        <rect
          x="36"
          y="80"
          width="198"
          height="160"
          rx="14"
          fill={`url(#grid-pcb-${safeId})`}
        />

        {/* Internal Glyph / Copper Traces & Microchip */}
        <g transform="translate(46, 92)">
          {/* Circuit Trace Lines with Pulse Glow */}
          <path
            d="M 10 30 H 60 L 80 50 H 130 M 10 70 H 40 L 60 90 H 140 M 100 10 V 40 L 120 60 V 100"
            stroke={accentColor}
            strokeWidth={isHovered ? "2.2" : "1.5"}
            strokeOpacity={isHovered ? "1" : "0.7"}
            fill="none"
            className="transition-all duration-300"
          />
          <circle cx="80" cy="50" r="3" fill={accentColor} />
          <circle cx="60" cy="90" r="3" fill="#fff" />
          <circle cx="120" cy="60" r="3" fill={accentColor} />

          {/* Central Microcontroller / Core Module */}
          <rect x="55" y="35" width="68" height="68" rx="10" fill="#14161a" stroke={isHovered ? accentColor : "#2a2d35"} strokeWidth={isHovered ? "2" : "1.5"} className="transition-colors duration-300" />
          <rect x="63" y="43" width="52" height="52" rx="6" fill="#090a0c" stroke={accentColor} strokeWidth="1.5" />
          
          {/* Nothing Glyph White LED Strip Bar (Glowing on Hover) */}
          <rect
            x="70"
            y="52"
            width="38"
            height="4"
            rx="2"
            fill="#FFFFFF"
            opacity={isHovered ? "1" : "0.85"}
            filter={isHovered ? "drop-shadow(0 0 4px #FFFFFF)" : undefined}
          />
          <path
            d="M 70 64 Q 89 74 108 64"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity={isHovered ? "1" : "0.85"}
            filter={isHovered ? "drop-shadow(0 0 4px #FFFFFF)" : undefined}
          />
          
          {/* Signature Red Glyph Status Dot (Glowing on Hover) */}
          <circle
            cx="89"
            cy="80"
            r="3.5"
            fill="#EF4444"
            filter={isHovered ? "drop-shadow(0 0 6px #EF4444)" : undefined}
          />

          {/* Stamped Chip Code */}
          <text x="89" y="49" fill="rgba(255,255,255,0.7)" fontSize="6" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            APX-GLYPH-8K
          </text>
        </g>

        {/* ─── ANIMATED LASER SCANLINE ON HOVER ─── */}
        {isHovered && (
          <g>
            <line
              x1="36"
              y1="160"
              x2="234"
              y2="160"
              stroke={accentColor}
              strokeWidth="2"
              strokeOpacity="0.8"
              filter={`url(#neon-glow-${safeId})`}
              className="animate-pulse"
            />
            <rect
              x="36"
              y="140"
              width="198"
              height="40"
              fill={`linear-gradient(to bottom, transparent, ${accentColor}22, transparent)`}
              opacity="0.6"
            />
          </g>
        )}

        {/* Glass Reflection Highlight */}
        <path
          d="M 36 80 L 140 80 L 70 240 L 36 240 Z"
          fill="white"
          fillOpacity={isHovered ? "0.08" : "0.04"}
          className="transition-all duration-300"
        />

        {/* ─── BRANDING & TYPOGRAPHY (NOTHING + ARMOR INSPIRED) ─── */}
        {/* Main APOCALYPSE Dot-Matrix / Industrial Stencil Header */}
        <text
          x="135"
          y="272"
          fill={isHovered ? "#FFFFFF" : "rgba(255,255,255,0.9)"}
          fontSize="24"
          fontFamily="'Arnel', 'Bebas Neue', Impact, sans-serif"
          fontWeight="900"
          letterSpacing="3"
          textAnchor="middle"
        >
          APOCALYPSE
        </text>

        {/* Product Model Name Tag */}
        <rect
          x="44"
          y="284"
          width="182"
          height="24"
          rx="6"
          fill={accentColor}
          stroke="#000"
          strokeWidth="1.5"
        />
        <text
          x="135"
          y="300"
          fill="#000000"
          fontSize="12"
          fontFamily="monospace"
          fontWeight="900"
          letterSpacing="1.5"
          textAnchor="middle"
        >
          {shortName.toUpperCase()}
        </text>

        {/* Tagline / Subtitle */}
        <text
          x="135"
          y="322"
          fill="rgba(255,255,255,0.75)"
          fontSize="7.5"
          fontFamily="monospace"
          fontWeight="bold"
          letterSpacing="1.2"
          textAnchor="middle"
        >
          {tagline}
        </text>

        {/* ─── BOTTOM MIL-SPEC CERTIFICATION BADGES ─── */}
        <line x1="40" y1="334" x2="230" y2="334" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        
        {/* Left Badge: Mil Spec */}
        <rect x="42" y="340" width="48" height="15" rx="3" fill="#1b1c20" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
        <text x="66" y="350" fill="#FFFFFF" fontSize="6" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
          MIL-STD 810H
        </text>

        {/* Center: Est 2024 */}
        <text x="135" y="351" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
          LAB 01 • SF / CALIF
        </text>

        {/* Right Badge: 0.1ms */}
        <rect x="180" y="340" width="48" height="15" rx="3" fill="#1b1c20" stroke={accentColor} strokeWidth="0.8" />
        <text x="204" y="350" fill={accentColor} fontSize="6" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
          0.1MS LATENCY
        </text>

        {/* Sheen Overlay */}
        <rect
          x="20"
          y="20"
          width="230"
          height="350"
          rx="20"
          fill={`url(#sheen-${safeId})`}
          pointerEvents="none"
        />
      </svg>
    </div>
  );
}
