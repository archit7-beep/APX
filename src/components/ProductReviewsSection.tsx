"use client";

import React, { useRef } from "react";
import { Product } from "@/data/products";
import { productReviewsData, ProductReview } from "@/data/productReviews";
import WavyDivider from "./WavyDivider";
import { Star, Shield, Cpu, Wrench, Heart, Zap, CheckCircle2, PenLine } from "lucide-react";

interface ProductReviewsSectionProps {
  product: Product;
}

export default function ProductReviewsSection({ product }: ProductReviewsSectionProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const reviews: ProductReview[] = productReviewsData[product.id] || [];

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const topPerks = [
    { icon: Heart, label: "FAMILY OWNED" },
    { icon: Shield, label: "MIL-SPEC 810H" },
    { icon: Cpu, label: "MODDABLE FIRMWARE" },
    { icon: Wrench, label: "RIGHT TO REPAIR" },
    { icon: Zap, label: "PRECISION CALIBRATED" },
    { icon: CheckCircle2, label: "SMALL BATCH" },
  ];

  return (
    <div className="w-full bg-[#F4F1ED] select-none overflow-hidden mt-16">
      {/* ─── TOP ICON BADGES ROW (Matching Screenshot) ─── */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-8">
        <div className="flex flex-wrap items-center justify-between gap-6 opacity-70">
          {topPerks.map((perk, i) => {
            const Icon = perk.icon;
            return (
              <div key={i} className="flex items-center gap-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-black/80">
                <Icon size={16} className="text-[#E06D2D]" />
                <span>{perk.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── TOP WAVY TRANSITION INTO DARK REVIEWS CONTAINER ─── */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── MAIN REVIEWS CONTAINER (DARK CHALKBOARD) ─── */}
      <div className="bg-[#111111] text-[#F4F1ED] py-16 px-6 md:px-12 relative overflow-hidden">
        {/* Subtle background tech grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-[1600px] mx-auto relative z-10 space-y-10">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            {/* Left Title */}
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] font-bold block mb-2">
                REVIEWS // VERIFIED BENCHMARKS
              </span>
              <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white leading-none tracking-wide">
                WHAT OPERATORS ARE SAYING
              </h2>
            </div>

            {/* Right: Big Rating Score Block matching screenshot */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/15 px-6 py-4 rounded-2xl">
              {/* Circular Orange Pen Badge */}
              <div className="w-12 h-12 rounded-full bg-[#E06D2D] text-black flex items-center justify-center shadow-md">
                <PenLine size={20} strokeWidth={2.5} />
              </div>

              {/* Score Number & Stars */}
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-bebas text-4xl sm:text-5xl text-white leading-none">
                    {product.rating.toFixed(2)}
                  </span>
                  <div className="flex gap-1 text-[#E06D2D]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="#E06D2D" strokeWidth={0} />
                    ))}
                  </div>
                </div>
                <p className="font-mono text-[10px] font-bold text-white/50 uppercase tracking-widest mt-0.5">
                  BASED ON {product.reviews} VERIFIED BENCHMARKS
                </p>
              </div>

              {/* Carousel Arrows */}
              <div className="flex items-center gap-2 pl-4 border-l border-white/15 ml-2">
                <button
                  onClick={() => scroll("left")}
                  aria-label="Previous Reviews"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-mono text-sm transition-colors cursor-pointer"
                >
                  ←
                </button>
                <button
                  onClick={() => scroll("right")}
                  aria-label="Next Reviews"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-mono text-sm transition-colors cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* ─── HORIZONTAL REVIEW CARDS CAROUSEL ─── */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-none pb-6 pt-2 snap-x snap-mandatory"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="flex-shrink-0 w-[320px] sm:w-[380px] md:w-[420px] rounded-3xl bg-[#F4F1ED] text-black p-6 sm:p-8 border-2 border-black/15 shadow-2xl flex flex-col justify-between snap-start transition-transform hover:-translate-y-1 duration-200"
              >
                <div className="space-y-4">
                  {/* Star Rating */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[#E06D2D]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={18} fill="#E06D2D" strokeWidth={0} />
                      ))}
                    </div>

                    <span className="font-mono text-[9px] font-bold px-2.5 py-1 rounded-full bg-black/10 text-black/70 uppercase tracking-wider">
                      {rev.tierUsed}
                    </span>
                  </div>

                  {/* Review Headline in Quotes */}
                  <h3 className="font-bold text-base sm:text-lg text-black leading-snug">
                    &ldquo;{rev.title}&rdquo;
                  </h3>

                  {/* Review Body */}
                  <p className="font-mono text-xs sm:text-[13px] text-black/75 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>

                {/* Reviewer Details Footer */}
                <div className="pt-6 mt-6 border-t border-black/10 flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-black/60">
                  <div className="flex items-center gap-1.5 text-black">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    <span>{rev.author}</span>
                  </div>

                  <span className="text-black/40 text-[10px]">
                    {rev.location} • {rev.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── BOTTOM WAVY TRANSITION BACK OUT TO CREAM ─── */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />
    </div>
  );
}
