"use client";

import React from "react";

interface TechPackageProps {
  name: string;
  tagline: string;
  accentColor: string;
  stickerBg?: string;
  stickerTextColor?: string;
  origin?: string;
  specs?: string;
  iconType?: "bomb" | "flask" | "eye" | "alien" | "circuit" | "nuclear";
  className?: string;
}

export default function TechPackagePouch({
  name,
  tagline,
  accentColor = "#E06D2D",
  stickerBg,
  stickerTextColor = "#111111",
  origin = "PUNE - MH, INDIA",
  specs = "PRECISION TUNED • ZERO LAG",
  iconType = "bomb",
  className = "",
}: TechPackageProps) {
  const finalStickerBg = stickerBg || accentColor;

  return (
    <div
      className={`relative w-[290px] h-[460px] rounded-2xl bg-[#0f0f10] text-white flex flex-col justify-between overflow-hidden select-none border-4 border-[#242426] shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(0,0,0,0.6)] ${className}`}
      style={{
        backgroundImage: `
          radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.12) 0%, transparent 60%),
          linear-gradient(180deg, #18181a 0%, #0d0d0e 45%, #080809 100%)
        `,
      }}
    >
      {/* Pouch Foil Top Seal & Tear Notch */}
      <div className="relative w-full border-b-2 border-black/80 bg-[#1e1e22] pt-2 pb-1.5 px-3 flex items-center justify-between shadow-inner">
        {/* Left notch */}
        <div className="w-2 h-2.5 rounded-r-full bg-[#0a0a0b] -ml-3" />
        <span className="font-mono text-[8px] tracking-[0.25em] text-white/70 uppercase font-semibold text-center flex-1">
          THE LAST TECH YOU&apos;LL EVER NEED.
        </span>
        {/* Right notch */}
        <div className="w-2 h-2.5 rounded-l-full bg-[#0a0a0b] -mr-3" />
      </div>

      {/* Foil Zipper Line */}
      <div className="w-full h-1 bg-black/60 border-y border-white/10 flex justify-center gap-1.5 overflow-hidden py-[0.5px]">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="w-1 h-full bg-white/20" />
        ))}
      </div>

      {/* Sci-Fi All-Seeing Eye + Cityscape + UFO Illustration */}
      <div className="relative w-full px-4 pt-2 flex flex-col items-center">
        <svg viewBox="0 0 240 65" className="w-full max-h-[58px] text-white/80" fill="none">
          {/* Beams */}
          <path d="M120 12 L40 60 M120 12 L70 60 M120 12 L100 60 M120 12 L140 60 M120 12 L170 60 M120 12 L200 60" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" strokeOpacity="0.4" />
          
          {/* UFOs */}
          <g transform="translate(45, 20) scale(0.6)">
            <ellipse cx="20" cy="8" rx="14" ry="4" fill="currentColor" fillOpacity="0.7" />
            <circle cx="20" cy="5" r="4" fill="currentColor" />
          </g>
          <g transform="translate(170, 22) scale(0.6)">
            <ellipse cx="20" cy="8" rx="14" ry="4" fill="currentColor" fillOpacity="0.7" />
            <circle cx="20" cy="5" r="4" fill="currentColor" />
          </g>

          {/* All-seeing eye */}
          <path d="M95 14 Q120 0 145 14 Q120 28 95 14 Z" stroke="currentColor" strokeWidth="1.5" fill="#0d0d0e" />
          <circle cx="120" cy="14" r="5" fill="currentColor" />
          <circle cx="120" cy="14" r="2" fill="#0d0d0e" />
          {/* Lasers from eye */}
          <path d="M120 0 L120 5 M105 4 L110 8 M135 4 L130 8" stroke="currentColor" strokeWidth="1" />

          {/* Skyline silhouette */}
          <path d="M20 60 L20 48 L28 48 L28 42 L35 42 L35 52 L45 52 L45 38 L52 38 L52 60 L65 60 L65 44 L75 44 L75 60 L165 60 L165 44 L175 44 L175 60 L188 60 L188 38 L195 38 L195 52 L205 52 L205 42 L212 42 L212 48 L220 48 L220 60 Z" fill="currentColor" fillOpacity="0.35" />
        </svg>

        {/* Brand Header */}
        <div className="text-center mt-1">
          <h3 className="font-bebas text-4xl text-white tracking-[0.18em] leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            APOCALYPSE
          </h3>
          <p className="font-mono text-[8px] tracking-[0.35em] text-white/60 uppercase -mt-0.5">
            TECH LABS &bull; HARDWARE
          </p>
        </div>
      </div>

      {/* Main Apocalyptic Sticker / Label */}
      <div className="mx-4 my-1.5 p-3 rounded-lg border-2 border-black flex flex-col items-center justify-between relative shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
        style={{
          background: finalStickerBg,
          color: stickerTextColor,
        }}
      >
        {/* Subtle sticker texture lines */}
        <div className="absolute inset-0 bg-black/5 rounded-md pointer-events-none" />

        {/* Top Tag */}
        <div className="font-mono text-[7.5px] uppercase font-bold tracking-widest px-2 py-0.5 border border-black/30 rounded-full mb-1 bg-black/10">
          SEASONAL PROTOCOL
        </div>

        {/* Large Distressed Headline */}
        <div className="font-bebas text-3xl tracking-wider leading-none text-center font-black drop-shadow-sm">
          {tagline}
        </div>

        {/* Center Graphic */}
        <div className="my-1 flex items-center justify-center">
          {iconType === "bomb" && (
            <div className="flex items-center gap-2">
              <span className="text-lg">☢️</span>
              <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-bebas text-xs font-black bg-black text-white">
                50G
              </div>
              <span className="text-lg">⚡</span>
            </div>
          )}
          {iconType === "flask" && (
            <div className="flex items-center gap-2">
              <span className="text-lg">🧪</span>
              <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-mono text-[9px] font-black bg-white text-black">
                0ms
              </div>
              <span className="text-lg">🧬</span>
            </div>
          )}
          {iconType === "nuclear" && (
            <div className="flex items-center gap-2">
              <span className="text-lg">💥</span>
              <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-bebas text-xs bg-black text-yellow-400">
                MAX
              </div>
              <span className="text-lg">⚡</span>
            </div>
          )}
          {iconType === "circuit" && (
            <div className="flex items-center gap-2">
              <span className="text-lg">👾</span>
              <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-mono text-[8px] bg-black text-white">
                4K
              </div>
              <span className="text-lg">🔮</span>
            </div>
          )}
        </div>

        {/* Product Spec notes */}
        <div className="w-full border-t border-black/30 pt-1 mt-0.5 text-center">
          <p className="font-mono text-[8px] font-bold tracking-widest uppercase leading-tight">
            {specs}
          </p>
          <p className="font-mono text-[7px] tracking-wider opacity-80 uppercase mt-0.5">
            {origin}
          </p>
        </div>

        {/* Micro Seal */}
        <div className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full border border-black/60 flex items-center justify-center text-[6px] font-mono font-bold leading-none text-center bg-white/40">
          RAW<br/>SPEC
        </div>
      </div>

      {/* Bag Bottom Info & Craft Seal */}
      <div className="pb-3 px-3 text-center border-t border-white/5 bg-black/40">
        <div className="flex items-center justify-center gap-2 text-white/50 text-[7.5px] font-mono uppercase tracking-[0.2em] mb-0.5">
          <span>CRAFT ASSEMBLED</span>
          <span className="text-[#E06D2D]">⚡</span>
          <span>SMALL BATCH</span>
        </div>
        <p className="font-mono text-[7.5px] text-white/40 uppercase tracking-[0.15em]">
          FAMILY OWNED SINCE 2024 &bull; -WHOLE GEAR-
        </p>
        <p className="font-mono text-[7px] text-white/30 tracking-widest mt-0.5">
          NET WT. CALIBRATED SPECS
        </p>
      </div>
    </div>
  );
}
