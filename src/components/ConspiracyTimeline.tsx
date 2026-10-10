"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";

const electronicsTimelineCards = [
  {
    preTag: "PRE-2020 — THE HACKERSPACE YEARS",
    year: "PRE-2020",
    title: "A COMMUNITY MAKERSPACE WITH A LIVE TESTING BENCH.",
    body: "Archit and Priya run a beloved hardware makerspace + electronics lounge in Pune, India. Archit manages the test equipment, keeping the soldering stations stocked and helping creators debug custom circuits. Priya is on a mission to engineer input devices worthy of serious builders.",
    footerCaption: "THE MAKER YEARS",
    illustration: (
      <svg viewBox="0 0 240 120" className="w-full h-32 text-black" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="20" y1="95" x2="220" y2="95" strokeWidth="2.5" />
        <rect x="175" y="45" width="38" height="48" rx="2" fill="#F4F1ED" strokeWidth="1.5" />
        <line x1="175" y1="58" x2="213" y2="58" />
        <rect x="188" y="65" width="12" height="15" rx="1" />
        <line x1="194" y1="58" x2="194" y2="65" strokeWidth="2" stroke="#E06D2D" />
        <rect x="95" y="52" width="40" height="40" rx="3" fill="#F4F1ED" strokeWidth="1.5" />
        <path d="M102 72 Q112 55 118 72 T130 72" strokeWidth="1.5" stroke="#06B6D4" />
        <circle cx="104" cy="85" r="2" fill="currentColor" />
        <circle cx="112" cy="85" r="2" fill="currentColor" />
        <circle cx="55" cy="45" r="9" />
        <path d="M55 54 C45 62 40 72 40 92 M55 54 C65 62 70 72 70 92" />
        <line x1="65" y1="68" x2="88" y2="78" strokeWidth="2" />
        <circle cx="90" cy="79" r="1.5" fill="#E06D2D" />
      </svg>
    ),
  },
  {
    preTag: "2017 — 20,000 HOURS",
    year: "2017",
    title: "PRIYA TEACHES HERSELF TO CODE & SOLDER.",
    body: "No commercial peripheral on the market hits her latency bar. So she buys a precision SMD rework station, oscilloscope, and logic analyzer. Twenty thousand hours later, she has custom microcontroller firmware and optical switch debouncing dialed to the microsecond.",
    footerCaption: "20,000 HOURS",
    illustration: (
      <svg viewBox="0 0 240 120" className="w-full h-32 text-black" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="45" cy="38" r="15" strokeWidth="1.5" />
        <line x1="45" y1="38" x2="45" y2="28" strokeWidth="1.5" />
        <line x1="45" y1="38" x2="54" y2="38" strokeWidth="1.5" />
        <rect x="165" y="48" width="45" height="42" rx="3" fill="#F4F1ED" strokeWidth="1.5" />
        <rect x="173" y="55" width="28" height="14" rx="1" fill="#111" />
        <line x1="165" y1="78" x2="140" y2="82" strokeWidth="2" />
        <circle cx="110" cy="38" r="9" />
        <path d="M110 47 C100 55 90 65 85 90 M110 47 C120 55 125 65 125 90" />
        <line x1="98" y1="60" x2="80" y2="78" strokeWidth="2" />
        <rect x="68" y="76" width="22" height="12" rx="2" fill="#22C55E" />
        <path d="M78 72 Q75 62 82 55" strokeDasharray="2 2" stroke="#999" />
      </svg>
    ),
  },
  {
    preTag: "LATE 2019 — HARDWARE REUNION",
    year: "LATE 2019",
    title: "ANANYA & ROHAN JOIN FORCES.",
    body: "Ananya and Rohan move back to Pune from Bengaluru. She's an industrial designer building CNC-machined aluminum enclosures. He's spent a decade programming real-time DSP audio hardware. They unite to design the next generation of gear.",
    footerCaption: "HARDWARE REUNION",
    illustration: (
      <svg viewBox="0 0 240 120" className="w-full h-32 text-black" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="135" y="22" width="48" height="74" fill="#F4F1ED" strokeWidth="1.5" />
        <circle cx="142" cy="60" r="2" fill="currentColor" />
        <rect x="15" y="25" width="38" height="38" strokeWidth="1.5" />
        <line x1="15" y1="44" x2="53" y2="44" strokeDasharray="2 2" />
        <line x1="34" y1="25" x2="34" y2="63" strokeDasharray="2 2" />
        <circle cx="65" cy="42" r="8" />
        <path d="M65 50 V82 M55 60 L65 50 L75 60" />
        <rect x="42" y="62" width="16" height="22" rx="2" fill="#111" />
        <circle cx="95" cy="40" r="8" />
        <path d="M95 48 V82 M85 58 L95 48 L105 58" />
        <circle cx="160" cy="40" r="8" />
        <path d="M160 48 V82 M150 55 L160 48 L172 40" />
      </svg>
    ),
  },
  {
    preTag: "MARCH 2020 — THE SUPPLY CRASH",
    year: "MARCH 2020",
    title: "THE SHORTAGE ANSWERS THE QUESTION.",
    body: "Corporate hardware breaks, global supply chains seize up, and planned obsolescence leaves users stranded. The four founders gather around a workbench in the garage and bet everything on Apocalypse Tech: military-grade, fully repairable, small-batch electronics.",
    footerCaption: "THE SUPPLY CRASH",
    illustration: (
      <svg viewBox="0 0 240 120" className="w-full h-32 text-black" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="175" y="20" width="45" height="35" strokeWidth="1.5" />
        <line x1="197" y1="20" x2="197" y2="55" />
        <line x1="175" y1="38" x2="220" y2="38" />
        <ellipse cx="120" cy="80" rx="90" ry="20" fill="#F4F1ED" strokeWidth="1.5" />
        <rect x="110" y="65" width="18" height="18" rx="2" fill="#111" />
        <rect x="92" y="68" width="12" height="14" rx="1" fill="#E06D2D" />
        <circle cx="55" cy="45" r="8" />
        <path d="M55 53 C45 63 50 72 50 80" />
        <circle cx="92" cy="38" r="8" />
        <path d="M92 46 C85 56 98 58 92 70" />
        <circle cx="148" cy="38" r="8" />
        <path d="M148 46 C140 56 152 58 148 70" />
        <circle cx="185" cy="45" r="8" />
        <path d="M185 53 C175 63 180 72 180 80" />
      </svg>
    ),
  },
  {
    preTag: "OCTOBER 2020 — FIRST PRODUCTION RUN",
    year: "OCTOBER 2020",
    title: "DOORS OPEN & LAB 01 SELLS OUT.",
    body: "They lease a former aeronautics workshop with space for an automated SMT line, acoustic tuning chamber, and storefront. The first batch of custom mechanical boards and 7.1 headsets sells out within 48 hours.",
    footerCaption: "LAB 01 OPENING",
    illustration: (
      <svg viewBox="0 0 240 120" className="w-full h-32 text-black" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="40" y="25" width="160" height="70" rx="3" fill="#F4F1ED" strokeWidth="1.5" />
        <rect x="60" y="45" width="40" height="50" fill="#111" />
        <rect x="130" y="45" width="50" height="35" strokeWidth="1.5" />
        <line x1="130" y1="62" x2="180" y2="62" />
        <circle cx="22" cy="55" r="6" />
        <path d="M22 61 V85" />
        <circle cx="34" cy="52" r="6" />
        <path d="M34 58 V85" />
        <circle cx="48" cy="50" r="6" />
        <path d="M48 56 V85" />
      </svg>
    ),
  },
  {
    preTag: "2023 — ADVANCED LAB EXPANSION",
    year: "2023",
    title: "WEST COAST CLEANROOM OPENS.",
    body: "Demand surges across esports teams, audio engineers, and developer studios. A second facility opens featuring an ISO Class 6 cleanroom, 5-axis CNC unibody milling, and an open-door community repair station.",
    footerCaption: "CLEANROOM EXPANSION",
    illustration: (
      <svg viewBox="0 0 240 120" className="w-full h-32 text-black" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="25" y="30" width="55" height="65" rx="3" fill="#F4F1ED" strokeWidth="1.5" />
        <rect x="160" y="30" width="55" height="65" rx="3" fill="#F4F1ED" strokeWidth="1.5" />
        <path d="M80 50 Q120 40 160 50" strokeWidth="2" stroke="#06B6D4" />
        <path d="M80 75 Q120 85 160 75" strokeWidth="2" stroke="#06B6D4" />
        <circle cx="100" cy="45" r="3" fill="#E06D2D" />
        <circle cx="120" cy="45" r="3" fill="#22C55E" />
        <circle cx="140" cy="45" r="3" fill="#EC4899" />
      </svg>
    ),
  },
  {
    preTag: "TODAY — AND BEYOND",
    year: "NOW",
    title: "THE STORY CONTINUES.",
    body: "Tens of thousands of custom headsets, mechanical keyboards, OLED displays, and ultra-light mice deployed across the globe. But the core ethos remains unshakable: small-batch precision for those who refuse to settle.",
    footerCaption: "END OF BAD TECH",
    illustration: (
      <svg viewBox="0 0 240 120" className="w-full h-32 text-black" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 70 A30 30 0 0 1 110 70" strokeWidth="2.5" />
        <rect x="42" y="65" width="14" height="24" rx="4" fill="#111" />
        <rect x="104" y="65" width="14" height="24" rx="4" fill="#111" />
        <rect x="135" y="60" width="70" height="32" rx="3" fill="#111" />
        <circle cx="150" cy="72" r="3" fill="#E06D2D" />
        <circle cx="162" cy="72" r="3" fill="#06B6D4" />
        <circle cx="174" cy="72" r="3" fill="#22C55E" />
        <circle cx="186" cy="72" r="3" fill="#FDE047" />
        <path d="M125 25 L115 45 L127 45 L118 65 L138 40 L126 40 Z" fill="#E06D2D" stroke="#111" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function ConspiracyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1200);

  const updateProgress = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    // Progress: 0 when top of section meets top of viewport, 1 when bottom meets bottom
    const raw = -rect.top / scrollable;
    const clamped = Math.min(1, Math.max(0, raw));
    setProgress(clamped);
    setViewportWidth(window.innerWidth);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [updateProgress]);

  const totalCards = electronicsTimelineCards.length;
  // Responsive spacing between cards: tailored for small mobile screens (320px-400px) and desktops
  const cardStep = viewportWidth < 640 ? Math.min(330, Math.max(280, viewportWidth * 0.85)) : 480;

  // Map progress with 4% buffer at start and 6% buffer at end so Card 0 and Card 6 hold in center comfortably
  const effectiveProgress = Math.min(1, Math.max(0, (progress - 0.03) / 0.94));

  return (
    <section
      ref={containerRef}
      className="relative h-[450vh] bg-[#111111] select-none"
    >
      {/* Pinned Viewport Container (100vh pinned until all 450vh have scrolled through) */}
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center"
        style={{ perspective: "1400px" }}
      >
        {/* ─── FULL COVER CONSPIRACY NEWSPAPER BOARD BACKGROUND ─── */}
        <div
          className="absolute inset-0 h-full pointer-events-none z-0 opacity-95"
          style={{
            backgroundImage: "url('/timeline-background-cartoon.webp')",
            backgroundRepeat: "repeat-x",
            backgroundSize: "cover",
            backgroundPosition: `${-effectiveProgress * 50}% center`,
          }}
        />

        {/* ─── CENTERED CIRCULAR ORBITAL CARDS (FULL SCREEN 100VH VIEW) ─── */}
        <div className="relative z-10 w-full flex items-center justify-center h-[540px] md:h-[590px] overflow-visible">
          <div className="relative w-full h-full flex items-center justify-center">
            {electronicsTimelineCards.map((card, idx) => {
              // Normalized progress index for Card idx
              const cardTargetProgress = idx / (totalCards - 1);
              // Relative offset in card units (-total to +total)
              const diff = (effectiveProgress - cardTargetProgress) * (totalCards - 1);
              // Calculate horizontal translation in pixels
              const xOffset = -diff * cardStep;

              // Circular Orbital Arc Physics
              const u = diff;
              // Parabolic Bowl Arc Y: center is flat (0), sides curve up/down smoothly
              const arcY = Math.pow(Math.min(3, Math.abs(u)), 2) * (viewportWidth < 640 ? 18 : 32);
              // 3D yaw rotation Y (curving inward along circular path)
              const rotY = -Math.max(-25, Math.min(25, u * (viewportWidth < 640 ? 10 : 13)));
              // 3D roll rotation Z
              const rotZ = Math.max(-15, Math.min(15, u * (viewportWidth < 640 ? 4 : 5.5)));
              // Scale: 1.05x when dead center, gracefully scaled down to 0.88x on edges
              const scale = Math.max(0.86, 1.05 - Math.min(Math.abs(u) * 0.08, 0.22));
              // Stacking priority: center card on top
              const zIndex = Math.round(50 - Math.min(Math.abs(u) * 8, 40));
              const isCenter = Math.abs(u) < 0.35;

              return (
                <div
                  key={idx}
                  className="absolute w-[285px] sm:w-[340px] md:w-[380px] bg-[#F4F1ED] text-black rounded-[2rem] md:rounded-[2.2rem] p-5 sm:p-6 md:p-8 border-2 border-black flex flex-col justify-between select-none will-change-transform"
                  style={{
                    transform: `translate3d(${xOffset}px, ${arcY}px, 0px) rotateZ(${rotZ}deg) rotateY(${rotY}deg) scale(${scale})`,
                    opacity: 1, // 100% SOLID - NO FADING
                    zIndex: zIndex,
                    boxShadow: isCenter
                      ? "8px 8px 0px 0px #111111, 0px 20px 40px rgba(0,0,0,0.85)"
                      : "4px 4px 0px 0px #111111",
                    transition: "box-shadow 0.2s ease",
                  }}
                >
                  <div>
                    {/* Electronics Line-Art Illustration Box */}
                    <div className="bg-white border-2 border-black/80 rounded-2xl p-3 mb-4 flex flex-col items-center justify-center shadow-inner">
                      {card.illustration}
                      <p className="font-mono text-[9px] md:text-[9.5px] font-bold tracking-[0.2em] text-black/80 uppercase mt-2 text-center border-t border-black/10 pt-2 w-full">
                        {card.preTag}
                      </p>
                    </div>

                    {/* Orange Year Label */}
                    <p className="font-mono text-xs md:text-sm font-bold tracking-widest text-[#E06D2D] uppercase mb-1.5">
                      {card.year}
                    </p>

                    {/* Condensed Bold Headline */}
                    <h3 className="font-bebas text-2xl md:text-3xl text-black leading-[0.92] tracking-wide mb-3">
                      {card.title}
                    </h3>

                    {/* Monospace Electronics Story Body */}
                    <p className="font-dm-mono text-xs md:text-[12px] text-black/85 leading-relaxed">
                      {card.body}
                    </p>
                  </div>

                  {/* Bottom Milestone Footer */}
                  <div className="font-mono text-[9px] text-black/45 font-bold uppercase tracking-[0.25em] border-t border-black/10 pt-3.5 mt-5">
                    {card.footerCaption}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
