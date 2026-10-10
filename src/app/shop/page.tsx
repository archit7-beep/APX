"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import WavyDivider from "@/components/WavyDivider";
import BundlesSection from "@/components/BundlesSection";

function ShopContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState("Featured");

  useEffect(() => {
    if (catParam) {
      const match = categories.find(
        (c) => c.toUpperCase() === catParam.toUpperCase()
      );
      if (match) {
        setActiveCategory(match);
      }
    }
  }, [catParam]);

  const filtered = (
    activeCategory === "ALL"
      ? products
      : products.filter((p) => p.category.toUpperCase() === activeCategory.toUpperCase())
  ).sort((a, b) => {
    if (sortBy === "Price: Low to High") return a.price6oz - b.price6oz;
    if (sortBy === "Price: High to Low") return b.price6oz - a.price6oz;
    if (sortBy === "Top Rated") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-[#F4F1ED]">
      {/* Top spacing */}
      <div className="h-20 bg-[#F4F1ED]" />

      {/* ─── TOP WAVY TRANSITION INTO DARK HEADER ─── */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── PAGE HEADER (DARK CHALKBOARD) ─── */}
      <div className="bg-[#111111] text-[#F4F1ED] py-14 px-6 md:px-12 relative overflow-hidden select-none">
        <div className="max-w-[1600px] mx-auto relative z-10">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] mb-2 block font-bold">
            FULL ARSENAL // HARDWARE MATRIX
          </span>
          <h1 className="font-bebas text-6xl sm:text-8xl md:text-9xl text-white leading-none">
            ALL HARDWARE &amp; <span className="text-[#E06D2D]">PERIPHERALS</span>
          </h1>
          <p className="font-mono text-white/60 text-xs sm:text-sm mt-4 max-w-xl leading-relaxed">
            Small-batch, military-grade electronics engineered with transparent glyph aesthetics and heavy-duty unibody chassis. Built to outlast.
          </p>
        </div>
      </div>

      {/* ─── BOTTOM WAVY TRANSITION FROM DARK HEADER INTO CREAM AREA ─── */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />

      {/* ─── FILTER & SORT BAR ─── */}
      <div className="sticky top-[72px] z-30 bg-[#F4F1ED]/95 backdrop-blur-md border-b-2 border-black/15 px-6 md:px-12 py-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-4 flex-wrap">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-mono text-[11px] font-bold uppercase tracking-wider px-4 py-2 border-2 border-black rounded-xl transition-all duration-150 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#E06D2D] text-black shadow-[2px_2px_0px_0px_#000]"
                    : "bg-white hover:bg-[#E8E4DF] text-black/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-black/60">
              {filtered.length} HARDWARE UNITS
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="font-mono text-xs font-bold bg-white border-2 border-black rounded-xl px-3 py-2 outline-none cursor-pointer shadow-sm"
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* ─── PRODUCTS GRID ─── */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-12 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* ─── WAVY TRANSITION INTO DARK BUNDLES SECTION ─── */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── BUNDLES & TACTICAL 3-PACK SECTION ─── */}
      <BundlesSection />

      {/* ─── WAVY TRANSITION BACK OUT OF BUNDLES SECTION ─── */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />
      
      {/* Bottom padding before footer */}
      <div className="h-12 bg-[#F4F1ED]" />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F1ED]" />}>
      <ShopContent />
    </Suspense>
  );
}
