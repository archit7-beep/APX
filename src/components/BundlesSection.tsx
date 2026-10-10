"use client";

import React, { useState, useRef } from "react";
import { products, Product } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import TechProductPouch from "@/components/TechProductPouch";
import Link from "next/link";

interface BundlePouchGroupProps {
  product: Product;
  tier: "base" | "pro";
}

function TriplePouchGraphic({ product, tier }: BundlePouchGroupProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 1200)}
      className="relative w-full h-[220px] sm:h-[240px] flex items-center justify-center cursor-pointer select-none group touch-manipulation"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-20 group-hover:opacity-40 blur-2xl rounded-full transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: product.accentColor }}
      />

      {/* Left Back Pouch */}
      <div className="absolute left-1/2 -translate-x-[75%] top-3 w-[110px] sm:w-[125px] h-[170px] sm:h-[190px] opacity-75 group-hover:opacity-90 -rotate-12 transition-all duration-300 pointer-events-none">
        <TechProductPouch
          productName={product.name}
          shortName={`${product.shortName}-L`}
          tagline={product.tagline}
          accentColor={product.accentColor}
          isHovered={hovered}
        />
      </div>

      {/* Right Back Pouch */}
      <div className="absolute left-1/2 -translate-x-[25%] top-3 w-[110px] sm:w-[125px] h-[170px] sm:h-[190px] opacity-75 group-hover:opacity-90 rotate-12 transition-all duration-300 pointer-events-none">
        <TechProductPouch
          productName={product.name}
          shortName={`${product.shortName}-R`}
          tagline={product.tagline}
          accentColor={product.accentColor}
          isHovered={hovered}
        />
      </div>

      {/* Center Front Pouch */}
      <div className="relative z-10 w-[125px] sm:w-[145px] h-[195px] sm:h-[220px] transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-2">
        <TechProductPouch
          productName={product.name}
          shortName={product.shortName}
          tagline={product.tagline}
          accentColor={product.accentColor}
          isHovered={hovered}
        />
      </div>

      {/* 3-PACK STAMP BADGE */}
      <div className="absolute bottom-2 right-4 z-20 bg-black/90 text-[#F4F1ED] font-mono text-[9px] font-bold px-2 py-0.5 rounded border border-white/20 uppercase tracking-widest shadow-md">
        3x BUNDLE
      </div>
    </div>
  );
}

export default function BundlesSection() {
  const addItem = useCartStore((s) => s.addItem);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Big Bang Bundle State
  const [bigBangTier, setBigBangTier] = useState<"base" | "pro">("base");
  const [showContentsModal, setShowContentsModal] = useState(false);
  const [addedBigBang, setAddedBigBang] = useState(false);

  // 3-Pack Tiers state for each product
  const [packTiers, setPackTiers] = useState<Record<number, "base" | "pro">>({
    1: "base",
    2: "base",
    3: "base",
    4: "base",
    6: "base",
    7: "base",
  });

  const [addedPacks, setAddedPacks] = useState<Record<number, boolean>>({});

  const handleTierChange = (id: number, tier: "base" | "pro") => {
    setPackTiers((prev) => ({ ...prev, [id]: tier }));
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Add Big Bang Bundle to cart
  const handleAddBigBang = () => {
    const isPro = bigBangTier === "pro";
    const price = isPro ? 74999 : 49999;
    addItem({
      id: 9999, // Special bundle ID
      name: `BIG BANG ARSENAL (${isPro ? "PRO TITANIUM" : "BASE EDITION"} • 7 UNITS)`,
      price,
      image: "/tech-ear-ultra.png",
      variant: isPro ? "Pro Titanium 7-Pack" : "Base Edition 7-Pack",
    });
    setAddedBigBang(true);
    setTimeout(() => setAddedBigBang(false), 2000);
  };

  // Add 3-Pack Bundle to cart
  const handleAdd3Pack = (product: Product) => {
    const tier = packTiers[product.id] || "base";
    const unitPrice = tier === "base" ? product.price6oz : product.price12oz;
    // 3-pack with 15% discount (Buy 2.55 instead of 3)
    const bundlePrice = Math.round(unitPrice * 3 * 0.85);

    addItem({
      id: product.id * 1000 + (tier === "base" ? 1 : 2),
      name: `${product.name} (3-PACK BUNDLE)`,
      price: bundlePrice,
      image: product.image,
      variant: `${tier === "base" ? "Base" : "Pro"} • 3x Hardware Units`,
    });

    setAddedPacks((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedPacks((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  // 6 selected products for the 3-pack carousel (Audio, Keyboard, Mouse, Power, DAC, Cam)
  const bundleProducts = products.filter((p) => p.id !== 5); // Exclude large monitor for portable 3-packs

  return (
    <div className="w-full bg-[#111111] text-[#F4F1ED] py-16 px-4 sm:px-6 md:px-12 relative overflow-hidden select-none">
      {/* Subtle background circuit traces */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto relative z-10 space-y-16">
        {/* ══════════════════════════════════════════════════════════════
            1. TOP: BIG BANG ARSENAL BUNDLE CARD
        ══════════════════════════════════════════════════════════════ */}
        <div className="relative rounded-3xl bg-[#18181A] border-2 border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Collage Grid / Hardware Mosaic */}
            <div className="lg:col-span-6 bg-[#0e0e10] p-6 sm:p-8 relative overflow-hidden flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
              {/* Radial gradient backing */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#E06D2D]/10 via-cyan-500/5 to-purple-500/10 pointer-events-none" />

              {/* 3-Column Masonry Matrix of Pouch Boxes */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-[480px] h-[340px] sm:h-[400px] overflow-hidden relative">
                {/* Column 1 */}
                <div className="flex flex-col gap-3 -translate-y-6">
                  {products.slice(0, 3).map((p) => (
                    <div
                      key={`col1-${p.id}`}
                      className="w-full h-[155px] sm:h-[180px] rounded-xl overflow-hidden bg-black/40 border border-white/5 p-1 transition-transform hover:scale-105"
                    >
                      <TechProductPouch
                        productName={p.name}
                        shortName={`C1-${p.shortName}`}
                        tagline={p.tagline}
                        accentColor={p.accentColor}
                        isHovered={false}
                      />
                    </div>
                  ))}
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-3 translate-y-3">
                  {products.slice(3, 6).map((p) => (
                    <div
                      key={`col2-${p.id}`}
                      className="w-full h-[155px] sm:h-[180px] rounded-xl overflow-hidden bg-black/40 border border-white/5 p-1 transition-transform hover:scale-105"
                    >
                      <TechProductPouch
                        productName={p.name}
                        shortName={`C2-${p.shortName}`}
                        tagline={p.tagline}
                        accentColor={p.accentColor}
                        isHovered={false}
                      />
                    </div>
                  ))}
                </div>

                {/* Column 3 */}
                <div className="flex flex-col gap-3 -translate-y-12">
                  {[products[6], products[0], products[1]].map((p, idx) => (
                    <div
                      key={`col3-${p.id}-${idx}`}
                      className="w-full h-[155px] sm:h-[180px] rounded-xl overflow-hidden bg-black/40 border border-white/5 p-1 transition-transform hover:scale-105"
                    >
                      <TechProductPouch
                        productName={p.name}
                        shortName={`C3-${p.shortName}-${idx}`}
                        tagline={p.tagline}
                        accentColor={p.accentColor}
                        isHovered={false}
                      />
                    </div>
                  ))}
                </div>

                {/* Fade edges */}
                <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#0e0e10] to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0e0e10] to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Right Information & Bundle Configuration */}
            <div className="lg:col-span-6 p-6 sm:p-10 md:p-12 flex flex-col justify-between space-y-6">
              {/* Header tags */}
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#E06D2D] uppercase tracking-widest mb-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#E06D2D] animate-ping" />
                  HARDWARE VAULT • BUY 6, GET 1 FREE
                </div>

                <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white leading-none tracking-wide">
                  <span className="text-[#E06D2D]">BIG BANG</span> ARSENAL BUNDLE
                </h2>

                {/* Badges / Pill Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="font-mono text-[10px] sm:text-xs font-bold px-3 py-1 bg-white/5 border border-white/15 rounded-full text-white/90">
                    • 7 HARDWARE UNITS
                  </span>
                  <span className="font-mono text-[10px] sm:text-xs font-bold px-3 py-1 bg-white/5 border border-white/15 rounded-full text-white/90">
                    • MIL-SPEC PELICAN CASE
                  </span>
                  <span className="font-mono text-[10px] sm:text-xs font-bold px-3 py-1 bg-[#E06D2D]/15 border border-[#E06D2D]/40 rounded-full text-[#E06D2D]">
                    • +1 FREE DONGLE &amp; CABLES
                  </span>
                </div>

                {/* Description */}
                <p className="font-mono text-white/70 text-xs sm:text-sm mt-4 leading-relaxed max-w-xl">
                  Every flagship unit in the Apocalypse lineup, from rapid-trigger Hall Effect keyboards and transparent 140W GaN power bricks to 4K studio optics. Packed in a custom IP67 reinforced Pelican flight case. Equip your dream battlestation or deploy to someone who demands extreme hardware.
                </p>
              </div>

              {/* Tier Selection Buttons */}
              <div className="space-y-3">
                <span className="font-mono text-[11px] font-bold text-white/50 uppercase tracking-wider block">
                  SELECT CONFIGURATION:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* BASE TIER */}
                  <button
                    onClick={() => setBigBangTier("base")}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer ${
                      bigBangTier === "base"
                        ? "bg-[#F4F1ED] text-black border-[#E06D2D] shadow-[0_0_20px_rgba(224,109,45,0.25)]"
                        : "bg-black/40 text-white/70 border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      BASE HARDWARE SUITE
                    </div>
                    <div className="font-bebas text-2xl sm:text-3xl leading-none mt-1">
                      ₹49,999{" "}
                      <span className="font-mono text-xs text-black/50 line-through">
                        ₹62,000
                      </span>
                    </div>
                    <div className="font-mono text-[10px] mt-1 text-[#E06D2D] font-bold">
                      7 UNITS • SAVE ₹12,001 (19% OFF)
                    </div>
                  </button>

                  {/* PRO TITANIUM TIER */}
                  <button
                    onClick={() => setBigBangTier("pro")}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer ${
                      bigBangTier === "pro"
                        ? "bg-[#F4F1ED] text-black border-[#E06D2D] shadow-[0_0_20px_rgba(224,109,45,0.25)]"
                        : "bg-black/40 text-white/70 border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      PRO TITANIUM MATRIX
                    </div>
                    <div className="font-bebas text-2xl sm:text-3xl leading-none mt-1">
                      ₹74,999{" "}
                      <span className="font-mono text-xs text-black/50 line-through">
                        ₹94,000
                      </span>
                    </div>
                    <div className="font-mono text-[10px] mt-1 text-[#E06D2D] font-bold">
                      7 PRO UNITS • SAVE ₹19,001 (20% OFF)
                    </div>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 flex-wrap pt-2">
                <button
                  onClick={handleAddBigBang}
                  className={`flex-1 min-w-[200px] py-4 px-6 rounded-xl font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-lg cursor-pointer flex items-center justify-center gap-2 ${
                    addedBigBang
                      ? "bg-green-500 text-black shadow-green-500/30"
                      : "bg-[#E06D2D] text-black hover:bg-[#ff7e36] shadow-[#E06D2D]/30 active:scale-[0.98]"
                  }`}
                >
                  {addedBigBang ? (
                    <>✓ BIG BANG BUNDLE ADDED</>
                  ) : (
                    <>+ ADD BIG BANG ARSENAL ({bigBangTier === "base" ? "₹49,999" : "₹74,999"})</>
                  )}
                </button>

                <button
                  onClick={() => setShowContentsModal(true)}
                  className="font-mono text-xs font-bold text-white/80 hover:text-white uppercase tracking-wider underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors cursor-pointer py-2 px-3"
                >
                  SEE WHAT&apos;S INSIDE
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            2. BOTTOM: TACTICAL 3-PACK CAROUSEL
        ══════════════════════════════════════════════════════════════ */}
        <div className="space-y-6 pt-6">
          {/* Header Row */}
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h3 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide leading-none">
                TACTICAL <span className="text-[#E06D2D]">3-PACK</span> ARSENALS
              </h3>
              <p className="font-mono text-white/60 text-xs sm:text-sm mt-1">
                Three identical hardware units per tactical crate — same deal: 15% off, or 20% off with priority deployment.
              </p>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollCarousel("left")}
                aria-label="Previous Slide"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all cursor-pointer"
              >
                ←
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                aria-label="Next Slide"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all cursor-pointer"
              >
                →
              </button>
            </div>
          </div>

          {/* Carousel Track with Right Fade Mask */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-none pb-6 pt-2 snap-x snap-mandatory"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {bundleProducts.map((product) => {
              const currentTier = packTiers[product.id] || "base";
              const unitPrice =
                currentTier === "base" ? product.price6oz : product.price12oz;
              const originalPrice = Math.round(unitPrice * 3);
              const bundlePrice = Math.round(originalPrice * 0.85);
              const isAdded = addedPacks[product.id];

              return (
                <div
                  key={product.id}
                  className="flex-shrink-0 w-[290px] sm:w-[320px] rounded-2xl bg-[#F4F1ED] text-black border-2 border-black/10 overflow-hidden shadow-xl flex flex-col justify-between snap-start transition-transform hover:-translate-y-1 duration-200"
                >
                  {/* Top Bar: Pricing & Tier Selector */}
                  <div className="p-4 flex items-center justify-between border-b border-black/10 bg-white/40">
                    <div>
                      <div className="font-bebas text-3xl leading-none text-black">
                        ₹{bundlePrice.toLocaleString("en-IN")}
                      </div>
                      <div className="font-mono text-[10px] text-black/50 font-bold">
                        <span className="line-through">₹{originalPrice.toLocaleString("en-IN")}</span>{" "}
                        <span className="text-[#E06D2D]">15% OFF</span>
                      </div>
                    </div>

                    {/* Tier Pills */}
                    <div className="flex bg-black/10 p-0.5 rounded-lg">
                      <button
                        onClick={() => handleTierChange(product.id, "base")}
                        className={`font-mono text-[9px] font-bold px-2 py-1 rounded transition-all cursor-pointer ${
                          currentTier === "base"
                            ? "bg-black text-white shadow-sm"
                            : "text-black/60 hover:text-black"
                        }`}
                      >
                        BASE
                      </button>
                      <button
                        onClick={() => handleTierChange(product.id, "pro")}
                        className={`font-mono text-[9px] font-bold px-2 py-1 rounded transition-all cursor-pointer ${
                          currentTier === "pro"
                            ? "bg-[#E06D2D] text-black shadow-sm"
                            : "text-black/60 hover:text-black"
                        }`}
                      >
                        PRO
                      </button>
                    </div>
                  </div>

                  {/* Middle Graphic: Triple Stacked Pouches */}
                  <div className="p-4 bg-gradient-to-b from-[#111111]/5 to-transparent">
                    <TriplePouchGraphic product={product} tier={currentTier} />
                  </div>

                  {/* Bottom: Title & Action Button */}
                  <div className="p-4 pt-2 border-t border-black/10 bg-white/40 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="font-bebas text-2xl tracking-wide leading-none text-black">
                        {product.shortName} BUNDLE
                      </div>
                      <Link
                        href={`/shop/${product.slug || product.id}`}
                        className="w-6 h-6 rounded-full border border-black/20 flex items-center justify-center font-mono text-[10px] font-bold text-black/60 hover:text-black hover:border-black transition-colors"
                        title="View Hardware Telemetry"
                      >
                        ⓘ
                      </Link>
                    </div>

                    <button
                      onClick={() => handleAdd3Pack(product)}
                      className={`w-full py-2.5 px-4 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow flex items-center justify-center gap-1.5 ${
                        isAdded
                          ? "bg-green-600 text-white"
                          : "bg-[#E06D2D] text-black hover:bg-[#ff7e36] active:scale-[0.98]"
                      }`}
                    >
                      {isAdded ? "✓ 3-PACK ADDED" : "+ ADD TO ARSENAL"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          3. "SEE WHAT'S INSIDE" MODAL
      ══════════════════════════════════════════════════════════════ */}
      {showContentsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#18181A] border-2 border-white/20 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
              <div>
                <span className="font-mono text-xs text-[#E06D2D] font-bold tracking-widest uppercase">
                  COMPLETE VAULT MANIFEST
                </span>
                <h3 className="font-bebas text-3xl sm:text-4xl text-white">
                  WHAT&apos;S INSIDE THE BIG BANG ARSENAL
                </h3>
              </div>
              <button
                onClick={() => setShowContentsModal(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-mono text-lg transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Body - Items List */}
            <div className="p-6 overflow-y-auto space-y-4">
              <p className="font-mono text-xs text-white/70">
                The Big Bang Arsenal includes all 7 full-sized flagship electronics packaged in a CNC foam-cut Pelican 1510 waterproof flight case. Hand-assembled in Pune, India.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {products.map((p, index) => (
                  <div
                    key={p.id}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3.5"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-black flex-shrink-0"
                      style={{ backgroundColor: p.accentColor }}
                    >
                      0{index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-bebas text-lg leading-tight text-white truncate">
                        {p.name}
                      </div>
                      <div className="font-mono text-[10px] text-white/50 truncate">
                        {p.notes}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#E06D2D]/10 border border-[#E06D2D]/30 flex items-center gap-3">
                <span className="text-xl">🎁</span>
                <div className="font-mono text-xs text-[#F4F1ED]">
                  <strong>BONUS TACTICAL ACCESSORIES:</strong> Includes braided Kevlar USB-C 240W cables, titanium switch puller, micro-fiber lens cloth, and 2-Year Apocalypse Hardware Warranty across India.
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-white/10 bg-black/40 flex items-center justify-between gap-4">
              <div className="font-bebas text-3xl text-white">
                {bigBangTier === "base" ? "₹49,999.00" : "₹74,999.00"}
              </div>
              <button
                onClick={() => {
                  handleAddBigBang();
                  setShowContentsModal(false);
                }}
                className="py-3 px-6 rounded-xl bg-[#E06D2D] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#ff7e36] transition-colors cursor-pointer"
              >
                + ADD BIG BANG BUNDLE TO CART
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
