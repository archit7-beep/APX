"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Percent } from "lucide-react";
import FloatingElements from "./FloatingElements";
import HeroCarousel from "./HeroCarousel";
import Link from "next/link";

const badges = [
  { color: "#16A34A", text: "CERTIFIED HIGH-GRADE" },
  { color: "#E06D2D", text: "SMALL-BATCH" },
  { color: "#111111", text: "ENGINEERED IN PUNE, INDIA" },
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-[#F4F1ED]">
      {/* Dynamic Floating Tech Elements with Colored Duo-Tone Shadows */}
      <FloatingElements />

      {/* Subtle background ambient blur */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[15%] right-[10%] w-[420px] h-[420px] rounded-full bg-[#E06D2D]/5 blur-3xl" />
        <div className="absolute bottom-[20%] left-[8%] w-[350px] h-[350px] rounded-full bg-[#27A1DD]/5 blur-3xl" />
      </motion.div>

      <div className="relative z-10 max-w-[1550px] mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">

          {/* ─── LEFT COLUMN: Text & CTAs ─── */}
          <div className="flex-1 max-w-[650px] flex flex-col gap-6">

            {/* Badges Row with Solid Colored Dots */}
            <motion.div
              className="flex flex-wrap gap-2.5"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {badges.map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/30 bg-[#F4F1ED] shadow-sm"
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ background: badge.color }}
                  />
                  <span className="font-mono text-[11px] md:text-xs tracking-wider uppercase font-semibold text-black/90">
                    {badge.text}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-0"
            >
              {/* Distressed Hand-Drawn Marker Style Headline */}
              <h1 className="font-marker text-[#E06D2D] text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none tracking-normal -rotate-1 drop-shadow-sm select-none">
                IT&apos;S THE END...
              </h1>
              {/* Giant Condensed Ultra-Bold Black Headline */}
              <h2 className="font-bebas text-black text-6xl sm:text-7xl md:text-8xl lg:text-[8.8rem] leading-[0.82] tracking-tight font-black uppercase select-none">
                OF BAD TECH.
              </h2>
            </motion.div>

            {/* Monospace Typewriter Description */}
            <motion.p
              className="font-dm-mono text-sm sm:text-base text-black/80 leading-relaxed max-w-[540px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              Engineered for the ones who don&apos;t follow the herd. We&apos;re putting an end to laggy corporate gadgets and pretentious tech culture, with mil-spec, small-batch electronics built with precision, without the ego, the jargon, or the cover-up. It&apos;s time to wake up to something better.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              <Link
                href="/shop"
                className="button-apocalypse inline-flex items-center justify-center bg-[#E06D2D] text-black font-dm-mono font-bold uppercase tracking-widest px-8 py-4 border-2 border-black rounded-xl neo-shadow text-sm cursor-pointer"
              >
                <span className="wiggle-text">ACQUIRE ARSENAL</span>
              </Link>
              <Link
                href="/cafes"
                className="flex items-center gap-2 font-dm-mono font-bold uppercase tracking-widest text-sm text-black hover:text-[#E06D2D] transition-colors group cursor-pointer"
              >
                <span className="underline underline-offset-4 decoration-2">VISIT THE LABS</span>
                <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* ─── RIGHT COLUMN: 3D Perspective Carousel ─── */}
          <motion.div
            className="flex-1 w-full flex justify-center items-center mt-6 lg:mt-0"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <HeroCarousel />
          </motion.div>
        </div>
      </div>

      {/* Floating Bottom-Right Discount Badge */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-[#F4F1ED] border-2 border-black rounded-full flex items-center justify-center neo-shadow btn-neo-hover cursor-pointer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, type: "spring" }}
        aria-label="Discounts and Rewards"
      >
        <Percent size={20} strokeWidth={3} className="text-black" />
      </motion.button>
    </section>
  );
}
