"use client";

import React from "react";
import { motion } from "framer-motion";
import WavyDivider from "./WavyDivider";

const features = [
  {
    title: "MIL-SPEC CERTIFIED",
    desc: "Third-party certified aerospace tolerances. Zero synthetic or flimsy materials, ever.",
    accentColor: "#22C55E", // neon green
    icon: (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 36 V16 M20 28 C12 28 10 22 10 18 C16 18 18 22 20 26 M20 22 C28 22 30 16 30 12 C24 12 22 16 20 20" />
        <circle cx="20" cy="10" r="4" />
        <circle cx="20" cy="10" r="1.5" fill="#22C55E" />
      </svg>
    ),
  },
  {
    title: "SMALL-BATCH CRAFTED",
    desc: "Assembled in micro-lots and hand-calibrated every single morning in our Pune cleanroom.",
    accentColor: "#E06D2D", // orange
    icon: (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="#E06D2D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="10" width="16" height="22" rx="4" />
        <path d="M26 14 H30 C32 14 34 16 34 19 C34 22 32 24 30 24 H26" />
        <circle cx="18" cy="21" r="3" />
        <ellipse cx="18" cy="21" rx="6" ry="2" transform="rotate(30 18 21)" />
        <ellipse cx="18" cy="21" rx="6" ry="2" transform="rotate(-30 18 21)" />
      </svg>
    ),
  },
  {
    title: "FAMILY OWNED",
    desc: "Run by the same squad of obsessive hardware engineers since day one in Pune, India.",
    accentColor: "#EC4899", // neon pink
    icon: (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(14, 18) scale(0.65)">
          <path d="M10 2 C16 2 20 6 20 14 C20 20 14 24 10 24 C6 24 0 20 0 14 C0 6 4 2 10 2 Z" />
          <ellipse cx="6" cy="12" rx="2" ry="4" transform="rotate(20 6 12)" fill="#EC4899" />
          <ellipse cx="14" cy="12" rx="2" ry="4" transform="rotate(-20 14 12)" fill="#EC4899" />
        </g>
        <g transform="translate(3, 8) scale(0.65)">
          <path d="M10 2 C16 2 20 6 20 14 C20 20 14 24 10 24 C6 24 0 20 0 14 C0 6 4 2 10 2 Z" />
          <ellipse cx="6" cy="12" rx="2" ry="4" transform="rotate(20 6 12)" fill="#EC4899" />
          <ellipse cx="14" cy="12" rx="2" ry="4" transform="rotate(-20 14 12)" fill="#EC4899" />
        </g>
        <g transform="translate(24, 8) scale(0.65)">
          <path d="M10 2 C16 2 20 6 20 14 C20 20 14 24 10 24 C6 24 0 20 0 14 C0 6 4 2 10 2 Z" />
          <ellipse cx="6" cy="12" rx="2" ry="4" transform="rotate(20 6 12)" fill="#EC4899" />
          <ellipse cx="14" cy="12" rx="2" ry="4" transform="rotate(-20 14 12)" fill="#EC4899" />
        </g>
      </svg>
    ),
  },
  {
    title: "OPEN ARCHITECTURE",
    desc: "Right to repair guaranteed. Moddable firmware and replaceable parts with zero locks.",
    accentColor: "#06B6D4", // neon cyan
    icon: (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="20" cy="20" r="14" />
        <path d="M14 14 C20 10 26 16 22 22 C18 28 24 30 28 26" />
        <circle cx="16" cy="24" r="3" fill="#06B6D4" />
      </svg>
    ),
  },
  {
    title: "ZERO E-WASTE",
    desc: "100% recyclable unibody aluminum chassis from a carbon-neutral clean facility.",
    accentColor: "#14B8A6", // teal
    icon: (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 34 V18 M20 18 C20 8 32 8 32 8 C32 20 20 26 20 26 M20 24 C14 24 8 20 8 16 C14 16 18 19 20 24" />
      </svg>
    ),
  },
  {
    title: "PRECISION TUNED",
    desc: "Profiled to the exact millisecond and micro-ohm for ultra repeatable performance.",
    accentColor: "#A855F7", // purple
    icon: (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 8 V24 M16 12 H20 M16 16 H20 M16 20 H20" />
        <circle cx="20" cy="28" r="6" />
        <circle cx="20" cy="28" r="3" fill="#A855F7" />
        <path d="M16 6 C16 4 18 2 20 2 C22 2 24 4 24 6 V24 C26 25 28 28 28 31 C28 35 24 38 20 38 C16 38 12 35 12 31 C12 28 14 25 16 24 Z" />
      </svg>
    ),
  },
];

export default function WhySection() {
  return (
    <div className="relative">
      {/* Top Wavy Edge */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      <section className="bg-[#111111] text-white py-20 px-6 md:px-12 relative overflow-hidden select-none">
        <div className="max-w-[1550px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] font-bold mb-2">
              WHY APOCALYPSE
            </p>
            <h2 className="font-bebas text-6xl md:text-8xl text-white tracking-wide leading-none">
              WHAT SETS US APART
            </h2>
          </div>

          {/* 3x2 Grid of Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="bg-[#1a1a1d] hover:bg-[#202024] border border-white/10 hover:border-white/25 rounded-3xl p-8 flex flex-col items-center text-center transition-all duration-300 group"
              >
                {/* Neon Icon Container */}
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="font-bebas text-3xl text-white tracking-wider mb-3">
                  {item.title}
                </h3>

                {/* Monospace Description */}
                <p className="font-dm-mono text-xs sm:text-sm text-white/65 leading-relaxed max-w-[280px]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Wavy Edge */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />
    </div>
  );
}
