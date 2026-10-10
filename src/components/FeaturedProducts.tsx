"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredProducts =
    activeCategory === "ALL"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative bg-[#111111] text-[#F4F1ED] pt-6 pb-24 overflow-hidden select-none">
      {/* ─── WAVY MOUNTAIN TOP SILHOUETTE EDGE ─── */}
      <div className="w-full overflow-hidden leading-none -mt-8 mb-8">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          className="w-full h-12 md:h-16 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C200,10 380,55 580,25 C780,-5 960,45 1160,18 C1300,-2 1390,30 1440,20 L1440,70 L0,70 Z"
            fill="#111111"
          />
        </svg>
      </div>

      <div className="max-w-[1650px] mx-auto px-6 md:px-12">
        {/* ─── SECTION HEADER WITH FILTER PILLS & ARROWS ─── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs md:text-sm font-bold tracking-[0.25em] text-[#E06D2D] uppercase block mb-1">
              FULL ARSENAL // DEPLOYED HARDWARE
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide leading-none">
              ALL GEAR &amp; MATRIX
            </h2>
          </div>

          {/* Right: Category Filter Pills + Arrow Buttons */}
          <div className="flex items-center gap-4 flex-wrap">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 flex-wrap bg-white/5 p-1.5 rounded-2xl border border-white/10">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setActiveCategory(cat)}
                    className={`font-mono text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#1a1a1a] text-[#E06D2D] border-[#E06D2D] shadow-sm"
                        : "bg-transparent text-white/60 border-transparent hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Left / Right Carousel Controls */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => scroll("left")}
                aria-label="Previous products"
                className="w-11 h-11 bg-[#1e1e1e] hover:bg-[#2a2a2a] text-white rounded-xl border border-white/20 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => scroll("right")}
                aria-label="Next products"
                className="w-11 h-11 bg-[#1e1e1e] hover:bg-[#2a2a2a] text-white rounded-xl border border-white/20 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* ─── HORIZONTAL SCROLLABLE PRODUCTS ROW WITH RIGHT EDGE FADE ─── */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex items-stretch gap-6 overflow-x-auto pb-6 scrollbar-none scroll-smooth snap-x snap-mandatory"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="snap-start shrink-0 w-[290px] sm:w-[330px] md:w-[350px]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Right Edge Fade Mask */}
          <div className="pointer-events-none absolute top-0 right-0 bottom-6 w-24 bg-gradient-to-l from-[#111111] to-transparent hidden md:block" />
        </div>

        {/* ─── BOTTOM QUIZ BANNER (SCREENSHOT 2) ─── */}
        <div className="mt-16 bg-[#E06D2D] text-black rounded-[2.5rem] p-8 md:p-12 border-2 border-black flex flex-col md:flex-row items-center justify-between gap-6 shadow-[8px_8px_0px_0px_#000]">
          <div className="text-center md:text-left">
            <h3 className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-wide leading-none">
              NOT SURE WHERE TO START?
            </h3>
            <p className="font-dm-mono text-xs sm:text-sm text-black/80 mt-2 font-bold tracking-wide">
              Take our 60-second hardware selector quiz and let our systems engineers spec your battlestation.
            </p>
          </div>

          <Link
            href="/shop"
            className="bg-[#111111] text-white hover:bg-black font-bebas text-2xl tracking-widest px-8 py-4 rounded-2xl border-2 border-black neo-shadow btn-neo-hover cursor-pointer whitespace-nowrap shrink-0"
          >
            TAKE THE HARDWARE QUIZ
          </Link>
        </div>

      </div>
    </section>
  );
}
