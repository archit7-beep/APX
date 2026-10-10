"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import TechProductPouch from "./TechProductPouch";
import Link from "next/link";
import { products } from "@/data/products";

export default function SpotlightBestSellers() {
  const [index, setIndex] = useState(0);

  const bestSellers = products.slice(0, 4);

  const prev = () => setIndex((i) => (i - 1 + bestSellers.length) % bestSellers.length);
  const next = () => setIndex((i) => (i + 1) % bestSellers.length);

  const current = bestSellers[index];
  const leftItem = bestSellers[(index - 1 + bestSellers.length) % bestSellers.length];
  const rightItem = bestSellers[(index + 1) % bestSellers.length];
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      setTouchStartX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || e.changedTouches.length === 0) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      next(); // Swiped left -> next
    } else if (diff < -45) {
      prev(); // Swiped right -> prev
    }
    setTouchStartX(null);
  };

  return (
    <section className="relative bg-[#111111] text-white py-24 px-6 md:px-12 overflow-hidden select-none">
      <div className="max-w-[1550px] mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] font-bold mb-2">
            BEST SELLERS // FLAGSHIP HARDWARE
          </p>
          <h2 className="font-bebas text-6xl md:text-8xl text-white tracking-wide leading-none">
            GEAR FOR SURVIVAL
          </h2>
        </div>

        {/* Carousel with Cyan Halftone Spotlight Beam */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-[900px] h-[580px] flex items-center justify-center touch-pan-y"
        >

          {/* Cyan Halftone Dot Spotlight Cone (Centered Behind Item) */}
          <div
            className="absolute inset-0 pointer-events-none flex justify-center items-center z-0 opacity-80"
            style={{
              maskImage: "radial-gradient(ellipse 65% 70% at 50% 50%, black 40%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse 65% 70% at 50% 50%, black 40%, transparent 80%)",
            }}
          >
            <div
              className="w-[500px] h-[540px] bg-halftone"
              style={{
                clipPath: "polygon(30% 0%, 70% 0%, 95% 100%, 5% 100%)",
                background: "radial-gradient(circle, #38BDF8 2px, transparent 2px)",
                backgroundSize: "18px 18px",
              }}
            />
          </div>

          {/* Left Preview Product */}
          <div
            onClick={prev}
            className="absolute left-2 sm:left-8 md:left-12 z-10 opacity-30 blur-[1px] hover:opacity-50 cursor-pointer transform -rotate-6 scale-75 transition-all hidden sm:block w-[240px] h-[340px]"
          >
            <TechProductPouch
              productName={leftItem.name}
              shortName={leftItem.shortName}
              tagline={leftItem.tagline}
              accentColor={leftItem.accentColor}
            />
          </div>

          {/* Left Arrow Button */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={prev}
            aria-label="Previous Best Seller"
            className="absolute left-2 md:left-14 z-30 w-12 h-12 bg-[#26262a] hover:bg-[#333338] border border-white/20 rounded-xl flex items-center justify-center neo-shadow-white btn-neo-hover cursor-pointer"
          >
            <ChevronLeft size={22} className="text-white" />
          </button>

          {/* Center Main Product */}
          <div className="relative z-20 flex flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -15 }}
                transition={{ duration: 0.35 }}
                className="relative flex flex-col items-center"
              >
                {/* Floating Tilted Price Sticker (Top Left) */}
                <motion.div
                  initial={{ rotate: -8, scale: 0.9 }}
                  animate={{ rotate: -8, scale: 1 }}
                  className="absolute -top-4 -left-10 z-40 bg-[#F4F1ED] text-black border-2 border-black px-4 py-2 rounded-xl neo-shadow"
                >
                  <p className="font-mono text-[9px] uppercase tracking-wider text-black/70 font-semibold leading-none">
                    STARTING AT
                  </p>
                  <p className="font-bebas text-2xl text-black leading-none mt-0.5 font-bold">
                    ₹{current.price6oz.toLocaleString("en-IN")}
                  </p>
                </motion.div>

                {/* Main Tech Product Packaging */}
                <div className="w-[280px] h-[400px]">
                  <TechProductPouch
                    productName={current.name}
                    shortName={current.shortName}
                    tagline={current.tagline}
                    accentColor={current.accentColor}
                  />
                </div>

                {/* Floating Tilted CTA Sticker Button (Bottom Right) */}
                <motion.div
                  initial={{ rotate: 5, scale: 0.9 }}
                  animate={{ rotate: 5, scale: 1 }}
                  className="absolute -bottom-3 -right-10 z-40"
                >
                  <Link
                    href={`/shop/${current.slug || current.id}`}
                    className="inline-flex items-center gap-2 bg-[#F4F1ED] hover:bg-white text-black font-bebas text-2xl tracking-widest px-6 py-2.5 rounded-xl border-2 border-black neo-shadow btn-neo-hover"
                  >
                    LEARN MORE
                    <ArrowRight size={18} strokeWidth={2.5} />
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={next}
            aria-label="Next Best Seller"
            className="absolute right-2 md:right-14 z-30 w-12 h-12 bg-[#26262a] hover:bg-[#333338] border border-white/20 rounded-xl flex items-center justify-center neo-shadow-white btn-neo-hover cursor-pointer"
          >
            <ChevronRight size={22} className="text-white" />
          </button>

          {/* Right Preview Product */}
          <div
            onClick={next}
            className="absolute right-2 sm:right-8 md:right-12 z-10 opacity-30 blur-[1px] hover:opacity-50 cursor-pointer transform rotate-6 scale-75 transition-all hidden sm:block w-[240px] h-[340px]"
          >
            <TechProductPouch
              productName={rightItem.name}
              shortName={rightItem.shortName}
              tagline={rightItem.tagline}
              accentColor={rightItem.accentColor}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
