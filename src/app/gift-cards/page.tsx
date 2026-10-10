"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles, Flame, Check, ShoppingBag, ArrowLeft, Shield, Zap, Heart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import WavyDivider from "@/components/WavyDivider";

const AMOUNTS = [
  { value: 500, label: "₹500", desc: "A little tease // Peripheral snack" },
  { value: 1500, label: "₹1,500", desc: "Sweet spot // Braided cable lust" },
  { value: 3000, label: "₹3,000", desc: "Aggressive love // Switch upgrade" },
  { value: 6969, label: "₹6,969", desc: "Full kink // Hall Effect obsession" },
  { value: 15000, label: "₹15,000", desc: "Domination tier // Heavy arsenal" },
];

const KINKY_THEMES = [
  {
    id: "overclocked",
    title: "OVERCLOCKED DESIRE",
    subtitle: "Hotter than an unthrottled GPU with no thermal paste",
    color: "#E06D2D",
    gradient: "from-[#1a1a1a] via-[#2a1708] to-[#E06D2D]",
    quote: "For when normal gear just doesn't hit the spot anymore. Spoil them until they overheat.",
  },
  {
    id: "midnight",
    title: "MIDNIGHT CLANDESTINE",
    subtitle: "Zero safe words for low frame rates",
    color: "#8B5CF6",
    gradient: "from-[#111111] via-[#1a0f2e] to-[#8B5CF6]",
    quote: "Tactical hardware for sweaty 3 AM marathons. Discretion guaranteed.",
  },
  {
    id: "raw-metal",
    title: "BONDAGE & BRAIDED CABLES",
    subtitle: "Tight tolerances, zero slack, 100% submission",
    color: "#06B6D4",
    gradient: "from-[#0f172a] via-[#082f49] to-[#06B6D4]",
    quote: "Mil-spec aerospace aluminum that won't flex no matter how rough you get.",
  },
];

export default function GiftCardsPage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(3000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [selectedTheme, setSelectedTheme] = useState(KINKY_THEMES[0]);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [personalNote, setPersonalNote] = useState(
    "Here's some raw horsepower for your desk setup. Don't be gentle with it."
  );
  const [added, setAdded] = useState(false);

  const { addItem, toggleCart } = useCartStore();

  const finalAmount = isCustom ? Math.max(100, parseInt(customAmount || "100", 10)) : selectedAmount;
  const voucherCode = `APX-${selectedTheme.id.toUpperCase().slice(0, 4)}-${finalAmount}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;

  const handleAddToCart = () => {
    addItem({
      id: 999000 + finalAmount,
      name: `APOCALYPSE GIFT VOUCHER (₹${finalAmount.toLocaleString("en-IN")}) — ${selectedTheme.title}`,
      price: finalAmount,
      image: "/apocalypse-tech-badge.png",
      variant: `${selectedTheme.title} // TO: ${recipientName || "Operative"}`,
    });

    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      toggleCart();
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F4F1ED] select-none pt-24 pb-20">
      {/* ─── TOP BREADCRUMB ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black/70 hover:text-[#E06D2D] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Hardware Arsenal</span>
        </Link>
        <span className="font-mono text-xs text-black/40 uppercase tracking-widest">
          DIGITAL VOUCHER // RAW GEAR CURRENCY
        </span>
      </div>

      {/* ─── HERO HEADER ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 pt-4 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-3 py-1 rounded-full font-mono text-[11px] font-bold tracking-widest uppercase mb-3 border border-black shadow-sm">
              <Flame size={14} />
              <span>UNLIMITED HARDWARE SEDUCTION</span>
            </div>
            <h1 className="font-bebas text-6xl sm:text-7xl md:text-8xl text-black leading-none">
              DIGITAL WAR <span className="text-[#E06D2D]">VOUCHERS</span>
            </h1>
            <p className="font-mono text-xs sm:text-sm text-black/70 max-w-2xl mt-3 leading-relaxed">
              Spoil your favorite tech degenerate with instant tactical credit. Delivered digitally in seconds with zero expiry, custom provocative artwork, and military-grade encryption.
            </p>
          </div>
        </div>
      </div>

      {/* ─── MAIN BUILDER GRID ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* ─── LEFT: LIVE HOLOGRAPHIC GIFT CARD PREVIEW (6 COLS) ─── */}
          <div className="lg:col-span-6 flex flex-col gap-6 sticky top-28">
            <div
              className={`w-full aspect-[16/10] rounded-[2.5rem] p-8 md:p-10 border-3 border-black text-white relative flex flex-col justify-between overflow-hidden shadow-[12px_12px_0px_0px_#111111] bg-gradient-to-br ${selectedTheme.gradient} transition-all duration-500`}
            >
              {/* Halftone matrix texture backdrop */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              />

              {/* Holographic light reflection sheen */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[pulse_4s_ease-in-out_infinite] pointer-events-none" />

              {/* Card Top Row */}
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-black/40 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                    <Gift size={20} style={{ color: selectedTheme.color }} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/60 block">
                      APOCALYPSE LABS PUNE
                    </span>
                    <span className="font-bebas text-2xl tracking-wider text-white">
                      TACTICAL VOUCHER
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-bebas text-4xl sm:text-5xl text-white tracking-wide block leading-none">
                    ₹{finalAmount.toLocaleString("en-IN")}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-white/50">
                    INR // NO EXPIRY
                  </span>
                </div>
              </div>

              {/* Card Center Cheeky Quote */}
              <div className="relative z-10 my-4 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <p className="font-marker text-xs sm:text-sm text-white/90 leading-snug">
                  &ldquo;{personalNote || selectedTheme.quote}&rdquo;
                </p>
                <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-white/60">
                  <span>FOR: {recipientName || "ANONYMOUS OPERATIVE"}</span>
                  <span className="text-[#E06D2D] font-bold">{selectedTheme.subtitle}</span>
                </div>
              </div>

              {/* Card Bottom Row: Chip & Voucher Code */}
              <div className="flex items-end justify-between relative z-10 pt-2">
                <div>
                  <span className="font-mono text-[9px] uppercase text-white/40 tracking-widest block mb-0.5">
                    ENCRYPTED REDEMPTION KEY
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] text-white/90 bg-black/50 px-2.5 py-1 rounded-md border border-white/10 inline-block">
                    {voucherCode}
                  </span>
                </div>

                <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">
                  <Shield size={12} className="text-emerald-400" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    MIL-SPEC AUTH
                  </span>
                </div>
              </div>
            </div>

            {/* Seductive Subtext */}
            <div className="bg-[#E8E4DF] border-2 border-black rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 text-black font-mono text-xs font-bold uppercase mb-1">
                <Sparkles size={16} className="text-[#E06D2D]" />
                <span>WHY APOCALYPSE VOUCHERS HIT DIFFERENT</span>
              </div>
              <p className="font-mono text-xs text-black/70 leading-relaxed">
                Zero fees, instant cryptographic dispatch to email, valid across our entire catalog from 8000Hz magnetic keyboards to 240Hz QD-OLED monitors. Never expires, never compromises.
              </p>
            </div>
          </div>

          {/* ─── RIGHT: CONFIGURATOR & CHECKOUT (6 COLS) ─── */}
          <div className="lg:col-span-6 flex flex-col gap-8 bg-white border-2 border-black rounded-[2.5rem] p-8 md:p-12 shadow-[8px_8px_0px_0px_#111111]">
            
            {/* Step 1: Select Amount */}
            <div>
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-black flex items-center justify-between mb-3">
                <span>1. SELECT VOUCHER TIER</span>
                <span className="text-[#E06D2D]">₹{finalAmount.toLocaleString("en-IN")}</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-3">
                {AMOUNTS.map((amt) => {
                  const active = !isCustom && selectedAmount === amt.value;
                  return (
                    <button
                      key={amt.value}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => {
                        setSelectedAmount(amt.value);
                        setIsCustom(false);
                      }}
                      className={`p-3 rounded-xl border-2 font-mono text-left transition-all duration-150 cursor-pointer ${
                        active
                          ? "bg-[#111111] text-white border-black shadow-[3px_3px_0px_0px_#E06D2D]"
                          : "bg-[#F4F1ED] text-black border-black/20 hover:border-black"
                      }`}
                    >
                      <span className="font-bebas text-2xl block leading-none">{amt.label}</span>
                      <span className={`text-[9px] block truncate ${active ? "text-white/60" : "text-black/50"}`}>
                        {amt.desc}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setIsCustom(true)}
                  className={`p-3 rounded-xl border-2 font-mono text-left transition-all duration-150 cursor-pointer ${
                    isCustom
                      ? "bg-[#111111] text-white border-black shadow-[3px_3px_0px_0px_#E06D2D]"
                      : "bg-[#F4F1ED] text-black border-black/20 hover:border-black"
                  }`}
                >
                  <span className="font-bebas text-2xl block leading-none">CUSTOM</span>
                  <span className={`text-[9px] block ${isCustom ? "text-white/60" : "text-black/50"}`}>
                    Any Amount
                  </span>
                </button>
              </div>

              {isCustom && (
                <div className="mt-3 flex items-center gap-2">
                  <span className="font-mono text-sm font-bold">₹</span>
                  <input
                    type="number"
                    min="100"
                    max="100000"
                    placeholder="Enter custom amount (min ₹100)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="flex-1 bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-2 font-mono text-sm outline-none"
                  />
                </div>
              )}
            </div>

            {/* Step 2: Choose Kinky Theme */}
            <div>
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-black block mb-3">
                2. CHOOSE CARD VIBE &amp; AESTHETIC
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {KINKY_THEMES.map((theme) => {
                  const isThemeSelected = selectedTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setSelectedTheme(theme)}
                      className={`p-3 rounded-xl border-2 text-left transition-all duration-150 cursor-pointer ${
                        isThemeSelected
                          ? "bg-[#111111] text-white border-black shadow-[3px_3px_0px_0px_#000]"
                          : "bg-[#F4F1ED] text-black border-black/20 hover:border-black"
                      }`}
                    >
                      <span className="font-mono text-[11px] font-bold uppercase block leading-tight mb-1">
                        {theme.title}
                      </span>
                      <span className={`font-mono text-[9px] block leading-tight ${isThemeSelected ? "text-white/60" : "text-black/50"}`}>
                        {theme.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Recipient Information */}
            <div className="space-y-4">
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-black block">
                3. RECIPIENT TELEMETRY
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="font-mono text-[10px] text-black/60 uppercase block mb-1">Recipient Name</span>
                  <input
                    type="text"
                    placeholder="e.g. My Favorite Hacker"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-2.5 font-mono text-xs outline-none focus:border-[#E06D2D]"
                  />
                </div>

                <div>
                  <span className="font-mono text-[10px] text-black/60 uppercase block mb-1">Recipient Email</span>
                  <input
                    type="email"
                    placeholder="hacker@apocalypse.tech"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-2.5 font-mono text-xs outline-none focus:border-[#E06D2D]"
                  />
                </div>
              </div>

              <div>
                <span className="font-mono text-[10px] text-black/60 uppercase block mb-1">
                  Personal Love / Kink Note
                </span>
                <textarea
                  rows={3}
                  value={personalNote}
                  onChange={(e) => setPersonalNote(e.target.value)}
                  className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl p-3 font-mono text-xs outline-none focus:border-[#E06D2D] resize-none"
                />
              </div>
            </div>

            {/* Step 4: Add to Cart Action */}
            <div className="pt-2 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] text-black/50 uppercase block">Total Due</span>
                <span className="font-bebas text-4xl text-black leading-none">
                  ₹{finalAmount.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                type="button"
                suppressHydrationWarning
                onClick={handleAddToCart}
                className={`w-full sm:w-auto flex-1 h-14 rounded-2xl font-bebas text-2xl tracking-wider flex items-center justify-center gap-2 border-2 border-black transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 ${
                  added
                    ? "bg-[#22C55E] text-black"
                    : "bg-[#E06D2D] hover:bg-[#c95c20] text-black"
                }`}
              >
                {added ? (
                  <>
                    <Check size={20} strokeWidth={3} />
                    <span>VOUCHER SECURED!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} />
                    <span>ACQUIRE DIGITAL VOUCHER</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
