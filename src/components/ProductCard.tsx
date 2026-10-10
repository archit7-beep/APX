"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Info, Plus, Check } from "lucide-react";
import { Product } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import TechProductPouch from "./TechProductPouch";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedTier, setSelectedTier] = useState<"BASE" | "PRO">("BASE");
  const [added, setAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotX: 0, rotY: 0, scale: 1 });

  const cardRef = useRef<HTMLDivElement>(null);
  const { addItem, toggleCart } = useCartStore();

  const currentPrice = selectedTier === "BASE" ? product.price6oz : product.price12oz;

  // 3D Parallax Tilt Calculation on Mouse Move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0 to 1
    const y = (e.clientY - rect.top) / rect.height; // 0 to 1

    const rotX = -(y - 0.5) * 16;
    const rotY = (x - 0.5) * 16;
    setTilt({ rotX, rotY, scale: 1.03 });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!cardRef.current || e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = cardRef.current.getBoundingClientRect();
    const x = (touch.clientX - rect.left) / rect.width;
    const y = (touch.clientY - rect.top) / rect.height;
    if (x >= -0.1 && x <= 1.1 && y >= -0.1 && y <= 1.1) {
      const rotX = -(y - 0.5) * 16;
      const rotY = (x - 0.5) * 16;
      setTilt({ rotX, rotY, scale: 1.03 });
      setIsHovered(true);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotX: 0, rotY: 0, scale: 1 });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      id: product.id * 10 + (selectedTier === "BASE" ? 1 : 2),
      name: `${product.name} (${selectedTier})`,
      price: currentPrice,
      image: product.image,
      variant: selectedTier,
    });

    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      toggleCart();
    }, 600);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={() => setIsHovered(true)}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      onTouchCancel={handleMouseLeave}
      className="group relative bg-[#F0EDE8] border-2 border-black/80 rounded-[2.4rem] p-6 flex flex-col justify-between select-none shadow-[6px_6px_0px_0px_#111111] hover:shadow-[12px_12px_0px_0px_#111111] active:shadow-[8px_8px_0px_0px_#111111] transition-all duration-300 w-full min-w-[280px] max-w-[360px] mx-auto overflow-hidden touch-manipulation"
    >
      {/* ─── HOLOGRAPHIC FOIL LIGHT SWEEP EFFECT ON HOVER ─── */}
      <div
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-[250%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 z-30"
      />

      {/* ─── TOP ROW: PRICE & TIER TOGGLE (BASE | PRO) ─── */}
      <div className="flex items-center justify-between mb-4 relative z-20">
        {/* Dynamic Price */}
        <span className="font-bebas text-3xl sm:text-4xl text-[#111111] tracking-wide leading-none">
          ₹{currentPrice.toLocaleString("en-IN")}
        </span>

        {/* BASE | PRO Pill Switcher */}
        <div className="flex items-center bg-[#111111]/10 rounded-full p-1 border border-black/20">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setSelectedTier("BASE")}
            className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
              selectedTier === "BASE"
                ? "bg-[#1a1a1a] text-white shadow-sm"
                : "text-black/60 hover:text-black"
            }`}
          >
            BASE
          </button>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setSelectedTier("PRO")}
            className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
              selectedTier === "PRO"
                ? "bg-[#1a1a1a] text-white shadow-sm"
                : "text-black/60 hover:text-black"
            }`}
          >
            PRO
          </button>
        </div>
      </div>

      {/* ─── CENTER: 3D INTERACTIVE TILT PACKAGING CONTAINER ─── */}
      <Link href={`/shop/${product.slug || product.id}`} className="block my-2 relative py-2 z-10">
        <div className="relative h-64 sm:h-72 w-full flex items-center justify-center perspective-[800px]">
          {/* Inset backdrop card */}
          <div className="absolute inset-0 bg-[#E8E4DF]/70 rounded-3xl border border-black/5 -z-10" />

          {/* Interactive 3D Tilt Pouch Render */}
          <div
            className="w-full h-full p-2 transition-transform ease-out will-change-transform duration-150"
            style={{
              transform: `perspective(800px) rotateX(${tilt.rotX}deg) rotateY(${tilt.rotY}deg) scale(${tilt.scale}) translateZ(20px)`,
            }}
          >
            <TechProductPouch
              productName={product.name}
              shortName={product.shortName}
              tagline={product.tagline}
              accentColor={product.accentColor}
              isHovered={isHovered}
            />
          </div>
        </div>
      </Link>

      {/* ─── INFO: TITLE & HARDWARE SPECS ─── */}
      <div className="mt-2 mb-4 relative z-20">
        <Link href={`/shop/${product.slug || product.id}`}>
          <h3 className="font-bebas text-2xl sm:text-3xl text-black tracking-wide leading-tight hover:text-[#E06D2D] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="font-dm-mono text-[11px] font-bold text-black/60 tracking-widest uppercase mt-1">
          {product.notes}
        </p>
      </div>

      {/* ─── BOTTOM ROW: INFO & ADD TO ARSENAL BUTTONS ─── */}
      <div className="flex items-center gap-3 pt-2 relative z-20">
        {/* Info Button */}
        <Link
          href={`/shop/${product.slug || product.id}`}
          aria-label={`View ${product.name} specs`}
          className="w-12 h-12 bg-[#E8E4DF] hover:bg-black/10 text-black rounded-2xl border-2 border-black/20 flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <Info size={20} strokeWidth={2} />
        </Link>

        {/* Add to Arsenal Button */}
        <button
          type="button"
          suppressHydrationWarning
          onClick={handleAddToCart}
          className={`flex-1 h-12 rounded-2xl font-bebas text-xl tracking-wider flex items-center justify-center gap-2 border-2 border-black transition-all duration-200 cursor-pointer shadow-[3px_3px_0px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#111111] ${
            added
              ? "bg-[#22C55E] text-black"
              : "bg-[#E06D2D] hover:bg-[#c95c20] text-black"
          }`}
        >
          {added ? (
            <>
              <Check size={18} strokeWidth={3} />
              <span>ACQUIRED!</span>
            </>
          ) : (
            <>
              <Plus size={18} strokeWidth={3} />
              <span>ADD TO ARSENAL</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
