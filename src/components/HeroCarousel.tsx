"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import TechProductPouch from "./TechProductPouch";
import Interactive3DTilt from "./Interactive3DTilt";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/data/products";

const heroPouchProducts = products.slice(0, 5);

export default function HeroCarousel() {
  const [pos, setPos] = useState(0);
  const { addItem, toggleCart } = useCartStore();
  const n = heroPouchProducts.length;

  const prev = () => setPos((p) => (p - 1 + n) % n);
  const next = () => setPos((p) => (p + 1) % n);
  const activeProduct = heroPouchProducts[pos];

  useEffect(() => {
    const timer = setInterval(() => {
      setPos((p) => (p + 1) % n);
    }, 4500);
    return () => clearInterval(timer);
  }, [n]);

  // Exact Trigonometric Projection Math from apocalypsecoffee.com 'Susan' carousel engine
  const calculateTransform = (k: number) => {
    const rawDiff = ((k - pos + n / 2) % n + n) % n - n / 2;
    const rel = Math.max(-2, Math.min(2, rawDiff));
    const theta = (rel / 2) * Math.PI;
    const d = (Math.cos(theta) + 1) / 2;
    const bw = 290;
    const X_MULT = 0.65;
    const X = Math.abs(rel) >= 2 ? 0 : Math.sin(theta) * (bw * X_MULT);
    const BACK = 0.55;
    const S = BACK + (1 - BACK) * d;
    const alpha = Math.max(0, Math.min(1, (Math.min(2, n / 2) - Math.abs(rel)) * 2));
    const rotY = Math.sin(theta) * -8;
    const zIndex = Math.round(d * 40);

    return { X, S, rotY, alpha, zIndex, isCenter: Math.abs(rel) < 0.2 };
  };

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
      next(); // Swiped left -> next product
    } else if (diff < -45) {
      prev(); // Swiped right -> prev product
    }
    setTouchStartX(null);
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full max-w-[620px] h-[540px] flex items-center justify-center select-none perspective-[1200px] touch-pan-y"
    >
      {/* Left Navigation Arrow */}
      <button
        type="button"
        suppressHydrationWarning
        onClick={prev}
        aria-label="Previous Product"
        className="absolute -left-3 md:left-2 z-40 w-12 h-12 bg-[#E8E4DF] border-2 border-black rounded-xl neo-shadow btn-neo-hover flex items-center justify-center cursor-pointer shadow-md"
      >
        <ChevronLeft size={22} strokeWidth={2.5} className="text-black" />
      </button>

      {/* Right Navigation Arrow */}
      <button
        type="button"
        suppressHydrationWarning
        onClick={next}
        aria-label="Next Product"
        className="absolute -right-3 md:right-2 z-40 w-12 h-12 bg-[#E8E4DF] border-2 border-black rounded-xl neo-shadow btn-neo-hover flex items-center justify-center cursor-pointer shadow-md"
      >
        <ChevronRight size={22} strokeWidth={2.5} className="text-black" />
      </button>

      {/* 3D Carousel Container */}
      <div className="relative w-full h-full flex items-center justify-center">
        {heroPouchProducts.map((product, i) => {
          const { X, S, rotY, alpha, zIndex, isCenter } = calculateTransform(i);
          if (alpha <= 0.01) return null;

          return (
            <motion.div
              key={product.id}
              animate={{
                x: X,
                scale: S,
                rotateY: rotY,
                opacity: alpha,
                zIndex: zIndex,
                filter: isCenter ? "brightness(100%)" : "brightness(65%) blur(0.5px)",
              }}
              transition={{
                duration: 0.8,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="absolute cursor-pointer flex flex-col items-center w-[280px] h-[400px]"
              onClick={() => {
                if (!isCenter) setPos(i);
              }}
            >
              <Interactive3DTilt>
                <TechProductPouch
                  productName={product.name}
                  shortName={product.shortName}
                  tagline={product.tagline}
                  accentColor={product.accentColor}
                />
              </Interactive3DTilt>
            </motion.div>
          );
        })}
      </div>

      {/* Center Product Title & Quick Add Below Carousel */}
      <motion.div
        key={activeProduct.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute -bottom-16 left-1/2 -translate-x-1/2 z-40 w-full max-w-[360px] flex items-center justify-between gap-3 bg-white border-2 border-black px-4 py-2.5 rounded-xl neo-shadow"
      >
        <div>
          <p className="font-bebas text-xl text-black leading-none">{activeProduct.name}</p>
          <p className="font-bebas text-lg text-[#E06D2D] leading-none">₹{activeProduct.price.toLocaleString("en-IN")}</p>
        </div>
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => {
            addItem({
              id: activeProduct.id,
              name: activeProduct.name,
              price: activeProduct.price,
              image: `/tech-${activeProduct.id}.png`,
              variant: "BASE",
            });
            toggleCart();
          }}
          className="button-apocalypse bg-[#E06D2D] text-black font-mono text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg border border-black neo-shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag size={13} />
          <span className="wiggle-text">ACQUIRE</span>
        </button>
      </motion.div>
    </div>
  );
}
