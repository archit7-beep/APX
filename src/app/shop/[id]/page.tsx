"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Star, ShieldCheck, Truck, RotateCcw, Plus, Minus, Check, ShoppingBag, ArrowLeft, Cpu } from "lucide-react";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import ProductCard from "@/components/ProductCard";
import TechProductPouch from "@/components/TechProductPouch";
import ProductReviewsSection from "@/components/ProductReviewsSection";

export default function ProductDetailPage() {
  const params = useParams();
  const idStr = Array.isArray(params.id) ? params.id[0] : params.id;
  const product = products.find(
    (p) => p.slug === idStr || p.id.toString() === idStr || p.id === parseInt(idStr || "1")
  );

  if (!product) return notFound();

  const [tier, setTier] = useState<"BASE" | "PRO">("BASE");
  const [variant, setVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addItem, toggleCart } = useCartStore();

  const unitPrice = tier === "BASE" ? product.price6oz : product.price12oz;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id * 100 + (tier === "BASE" ? 1 : 2) * 10,
        name: `${product.name} (${tier} • ${variant})`,
        price: unitPrice,
        image: product.image,
        variant: `${tier} • ${variant}`,
      });
    }

    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      toggleCart();
    }, 600);
  };

  const [selectedView, setSelectedView] = useState<number>(0);
  const viewsList = [
    { type: "pouch", label: "RETAIL POUCH", sub: "3D Packaging", image: null },
    ...(product.views
      ? product.views.map((v) => ({
          type: "image",
          label: v.label,
          sub: v.sub,
          image: v.url,
        }))
      : (product.images || []).map((imgUrl, idx) => ({
          type: "image",
          label: idx === 0 ? "FRONT VIEW" : idx === 1 ? "BACK VIEW" : `VIEW ${idx + 1}`,
          sub: idx === 0 ? "Hardware Unit" : `Angle ${idx + 1}`,
          image: imgUrl,
        }))),
  ];

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#F4F1ED] select-none">
      {/* ─── BREADCRUMB & BACK LINK ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black/70 hover:text-[#E06D2D] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Hardware Arsenal</span>
        </Link>

        <span className="font-mono text-xs text-black/40 uppercase tracking-widest hidden sm:inline">
          {product.category} // {product.roastLevel}
        </span>
      </div>

      {/* ─── MAIN PRODUCT SHOWCASE ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* ─── LEFT: MULTI-VIEW HARDWARE SHOWCASE & GALLERY (6 COLS) ─── */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-[#F0EDE8] border-2 border-black/80 rounded-[3rem] p-6 sm:p-10 flex flex-col items-center justify-center relative shadow-[8px_8px_0px_0px_#111111] min-h-[520px] overflow-hidden">
              {/* Top Tagline Badge */}
              <div className="absolute top-6 left-8 bg-[#111111] text-white px-4 py-1.5 rounded-full font-mono text-[10px] font-bold tracking-widest uppercase border border-black z-20">
                {viewsList[selectedView]?.label || product.tagline}
              </div>

              {/* View Indicator Tag */}
              {viewsList.length > 1 && (
                <div className="absolute top-6 right-8 bg-[#E06D2D] text-black px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-wider uppercase border border-black z-20">
                  {selectedView + 1} / {viewsList.length}
                </div>
              )}

              {/* Active Main View Display */}
              <div className="w-full max-w-[440px] h-[440px] my-4 flex items-center justify-center relative">
                {selectedView === 0 || !viewsList[selectedView]?.image ? (
                  <div className="w-full max-w-[380px] h-[440px]">
                    <TechProductPouch
                      productName={product.name}
                      shortName={product.shortName}
                      tagline={product.tagline}
                      accentColor={product.accentColor}
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center p-2 group">
                    {/* High-Tech Grid Subtle Backdrop */}
                    <div className="absolute inset-0 bg-[#E8E4DF] rounded-3xl border border-black/10 overflow-hidden">
                      <div
                        className="w-full h-full opacity-15"
                        style={{
                          backgroundImage: "radial-gradient(#111111 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      />
                    </div>

                    <img
                      src={viewsList[selectedView].image!}
                      alt={`${product.name} - ${viewsList[selectedView].label}`}
                      className="relative z-10 max-h-[380px] w-auto object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105"
                    />

                    <div className="absolute bottom-3 left-4 right-4 z-20 bg-black/85 backdrop-blur-sm text-white px-3 py-1.5 rounded-xl border border-white/20 flex items-center justify-between text-[11px] font-mono">
                      <span className="font-bold text-[#E06D2D]">{viewsList[selectedView].label}</span>
                      <span className="text-white/70">{viewsList[selectedView].sub}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Hardware Telemetry Spec Pill */}
              <div className="w-full bg-white/80 border-2 border-black/80 rounded-2xl p-4 text-center mt-2 shadow-inner z-10">
                <span className="font-mono text-[10px] text-black/50 font-bold uppercase tracking-[0.25em] block mb-1">
                  HARDWARE PERFORMANCE SPECS
                </span>
                <p className="font-dm-mono text-xs sm:text-sm font-bold text-black tracking-widest uppercase">
                  {product.notes}
                </p>
              </div>
            </div>

            {/* ─── THUMBNAIL GALLERY SELECTOR (FOR SECONDARY & THIRD VIEWS) ─── */}
            {viewsList.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {viewsList.map((view, idx) => {
                  const isSelected = selectedView === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedView(idx)}
                      className={`relative flex flex-col items-center p-2.5 rounded-2xl border-2 transition-all duration-200 cursor-pointer text-left ${
                        isSelected
                          ? "bg-[#111111] text-white border-black shadow-[4px_4px_0px_0px_#E06D2D] scale-[1.02]"
                          : "bg-[#F0EDE8] hover:bg-white text-black border-black/20 hover:border-black"
                      }`}
                    >
                      <div className="w-full h-16 rounded-xl bg-white/10 border border-black/10 overflow-hidden flex items-center justify-center mb-2 p-1">
                        {view.image ? (
                          <img
                            src={view.image}
                            alt={view.label}
                            className="h-full w-auto object-contain"
                          />
                        ) : (
                          <div className="font-mono text-[9px] font-bold text-center leading-tight">
                            📦 3D POUCH
                          </div>
                        )}
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider block truncate w-full text-center">
                        {idx === 0 ? "1. POUCH" : `${idx + 1}. ${view.label.replace(/^VIEW \d+ \/\/ /, "")}`}
                      </span>
                      <span className={`font-mono text-[9px] truncate w-full text-center ${isSelected ? "text-white/60" : "text-black/50"}`}>
                        {view.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ─── RIGHT: CONFIGURATION & ADD TO ARSENAL (6 COLS) ─── */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Title & Ratings */}
            <div>
              <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#E06D2D] uppercase block mb-1">
                {product.roastLevel}
              </span>
              <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-black leading-none mb-3">
                {product.name}
              </h1>

              {/* Star Rating */}
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill="#E06D2D"
                      color="#E06D2D"
                    />
                  ))}
                </div>
                <span className="font-mono text-xs font-bold text-black">
                  {product.rating} / 5.0
                </span>
                <span className="font-mono text-xs text-black/50">
                  ({product.reviews} Verified Hardware Benchmarks)
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="flex items-baseline gap-3">
              <span className="font-bebas text-5xl text-[#111111] leading-none">
                ₹{unitPrice.toLocaleString("en-IN")}
              </span>
              <span className="font-mono text-xs font-bold bg-[#111111] text-white px-2.5 py-1 rounded-md">
                MIL-SPEC 810H CERTIFIED
              </span>
            </div>

            {/* Description */}
            <p className="font-dm-mono text-xs sm:text-sm text-black/80 leading-relaxed border-t border-b border-black/10 py-4">
              {product.description}
            </p>

            {/* ─── OPTION 1: TIER SELECTOR (BASE VS PRO) ─── */}
            <div>
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-black/70 block mb-2">
                Hardware Configuration Tier: <span className="text-black font-bold">{tier} CONFIG</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(["BASE", "PRO"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTier(t)}
                    className={`py-3.5 px-4 rounded-xl border-2 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                      tier === t
                        ? "bg-[#111111] text-white border-black shadow-[3px_3px_0px_0px_#E06D2D]"
                        : "bg-white text-black border-black/20 hover:border-black"
                    }`}
                  >
                    {t === "BASE" ? `BASE CONFIG (₹${product.price6oz.toLocaleString("en-IN")})` : `PRO BUNDLE (₹${product.price12oz.toLocaleString("en-IN")})`}
                  </button>
                ))}
              </div>
            </div>

            {/* ─── OPTION 2: CHASSIS FINISH / SWITCH VARIANT ─── */}
            <div>
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-black/70 block mb-2">
                Chassis / Switch Spec: <span className="text-black font-bold">{variant}</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setVariant(v)}
                    className={`py-2.5 px-3 rounded-xl border-2 font-mono text-[11px] font-bold uppercase tracking-tight transition-all duration-150 cursor-pointer text-center ${
                      variant === v
                        ? "bg-[#111111] text-white border-black shadow-[2px_2px_0px_0px_#000]"
                        : "bg-white text-black border-black/20 hover:border-black"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* ─── TECHNICAL SPECIFICATIONS TABLE ─── */}
            <div className="bg-white rounded-2xl border-2 border-black/80 p-5 shadow-sm space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#E06D2D] mb-3">
                <Cpu size={16} />
                <span>BENCHMARK TELEMETRY</span>
              </div>
              {product.specs?.map((spec, i) => (
                <div key={i} className="flex items-center justify-between border-b border-black/5 pb-1.5 text-xs font-mono">
                  <span className="text-black/60">{spec.label}</span>
                  <span className="font-bold text-black">{spec.value}</span>
                </div>
              ))}
            </div>

            {/* ─── QUANTITY & ADD TO ARSENAL BUTTON ─── */}
            <div className="flex items-center gap-4 pt-2">
              {/* Stepper */}
              <div className="flex items-center border-2 border-black rounded-2xl bg-white shadow-sm overflow-hidden h-14">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-12 h-full flex items-center justify-center hover:bg-[#E06D2D] hover:text-white transition-colors cursor-pointer"
                >
                  <Minus size={16} strokeWidth={3} />
                </button>
                <span className="w-10 text-center font-mono font-bold text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-12 h-full flex items-center justify-center hover:bg-[#E06D2D] hover:text-white transition-colors cursor-pointer"
                >
                  <Plus size={16} strokeWidth={3} />
                </button>
              </div>

              {/* Add to Arsenal */}
              <button
                onClick={handleAddToCart}
                className={`flex-1 h-14 rounded-2xl font-bebas text-2xl tracking-widest flex items-center justify-center gap-3 border-2 border-black transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#111111] ${
                  added
                    ? "bg-[#22C55E] text-black"
                    : "bg-[#E06D2D] hover:bg-[#c95c20] text-black"
                }`}
              >
                {added ? (
                  <>
                    <Check size={22} strokeWidth={3} />
                    <span>ACQUIRED TO ARSENAL!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={22} />
                    <span>ADD TO ARSENAL • ₹{totalPrice.toLocaleString("en-IN")}</span>
                  </>
                )}
              </button>
            </div>

            {/* Trust Perks */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-black/10">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-black/70 uppercase">
                <Truck size={16} className="text-[#E06D2D] shrink-0" />
                <span>Free Shipping ₹1,999+</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-black/70 uppercase">
                <RotateCcw size={16} className="text-[#E06D2D] shrink-0" />
                <span>30-Day Field Test</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-black/70 uppercase">
                <ShieldCheck size={16} className="text-[#E06D2D] shrink-0" />
                <span>2-Yr Repair Warranty</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ─── PRODUCT-ORIENTED VERIFIED BENCHMARKS & REVIEWS SECTION ─── */}
      <ProductReviewsSection product={product} />

      {/* ─── RELATED GEAR ─── */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-20">
        <div className="text-center mb-12">
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#E06D2D] uppercase block mb-1">
            DEPLOYED FROM THE LAB
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-black tracking-wide leading-none">
            COMPATIBLE ARSENAL UNITS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 3)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </div>

    </div>
  );
}
