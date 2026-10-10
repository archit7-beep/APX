"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  ShoppingBag,
  Zap,
  Target,
  Shield,
  Cpu,
  Sliders,
  Headphones,
  Keyboard,
  Mouse,
  Tv,
  Camera,
  Share2,
  Check,
} from "lucide-react";
import WavyDivider from "@/components/WavyDivider";
import { products, Product } from "@/data/products";
import { useCartStore } from "@/store/cartStore";

interface QuizAnswer {
  role: string;
  setup: string;
  acoustic: string;
  budget: string;
}

const steps = [
  {
    id: "role",
    title: "OPERATIVE PRIMARY MISSION",
    subtitle: "What is your primary battleground or daily workflow focus?",
    options: [
      {
        id: "esports",
        title: "COMPETITIVE ESPORTS // FPS",
        desc: "Requires sub-millisecond rapid triggers, 8000Hz polling, and featherlight mouse agility.",
        icon: Target,
        accent: "#EF4444",
        recommendedProducts: [2, 3], // Mech 65 HE, Mouse 8K
      },
      {
        id: "developer",
        title: "FULL-STACK ARCHITECT // CODING",
        desc: "Long typing marathons, multi-monitor productivity, and acoustic fatigue reduction.",
        icon: Cpu,
        accent: "#06B6D4",
        recommendedProducts: [2, 5, 8], // Mech 65 HE, Monitor OLED, Deskpad
      },
      {
        id: "audiophile",
        title: "CRITICAL AUDIO // SOUND DESIGN",
        desc: "Zero distortion DAC decoding, vacuum tube analog warmth, and 45dB active noise isolation.",
        icon: Headphones,
        accent: "#EC4899",
        recommendedProducts: [1, 6], // Ear Ultra, DAC Pro
      },
      {
        id: "creator",
        title: "STUDIO BROADCAST // 4K STREAMING",
        desc: "Sony Starvis 2 optics, rapid fast-charging matrix, and color-calibrated QD-OLED display.",
        icon: Camera,
        accent: "#E06D2D",
        recommendedProducts: [7, 4, 5], // Cam 4K, Power 140W, Monitor OLED
      },
    ],
  },
  {
    id: "setup",
    title: "TACTICAL ENVIRONMENT & MOBILITY",
    subtitle: "Where will this hardware deployment live?",
    options: [
      {
        id: "battlestation",
        title: "COMMAND DESK STATION",
        desc: "Dedicated heavy battle station with wide ballistic mat and heavy-duty unibody peripherals.",
        icon: Tv,
        accent: "#10B981",
        recommendedProducts: [5, 8, 2],
      },
      {
        id: "mobile",
        title: "EXPEDITIONARY // FIELD LAPTOP",
        desc: "High-density GaN charging, pocket DAC, and wireless noise-cancelling earbuds on the move.",
        icon: Zap,
        accent: "#EAB308",
        recommendedProducts: [4, 1, 6],
      },
      {
        id: "minimal",
        title: "STEALTH MINIMALIST LAB",
        desc: "Clean exposed transparent aesthetics, zero cable clutter, wireless 8K receiver.",
        icon: Shield,
        accent: "#8B5CF6",
        recommendedProducts: [3, 1, 4],
      },
    ],
  },
  {
    id: "acoustic",
    title: "TACTILE & SENSORY CALIBRATION",
    subtitle: "What mechanical feedback and response signature do you demand?",
    options: [
      {
        id: "instant",
        title: "HYPER-RAPID 0.1MM ACTUATION",
        desc: "Hall Effect magnetic flux switches registering at the speed of human thought with zero debounce delay.",
        icon: Zap,
        accent: "#EF4444",
        recommendedProducts: [2, 3],
      },
      {
        id: "thock",
        title: "DEEP GASKET MARBLE THOCKS",
        desc: "Multi-layer PORON acoustic dampening, custom lubed magnetic stems, double-shot PBT keycaps.",
        icon: Keyboard,
        accent: "#06B6D4",
        recommendedProducts: [2, 8],
      },
      {
        id: "analog",
        title: "ANALOG TUBE WARMTH // HI-RES DAC",
        desc: "Dual ESS Sabre 9038PRO decoders with illuminated triode vacuum tube harmonic richness.",
        icon: Sliders,
        accent: "#EC4899",
        recommendedProducts: [6, 1],
      },
    ],
  },
  {
    id: "budget",
    title: "ARSENAL DEPLOYMENT BUDGET",
    subtitle: "Select the scale of your hardware acquisition.",
    options: [
      {
        id: "entry",
        title: "TACTICAL ESSENTIAL (₹5,000 – ₹15,000)",
        desc: "Single flagship weapon (e.g. Ear Ultra, Mouse 8K, or Studio Cam) to instantly elevate your setup.",
        icon: Shield,
        accent: "#06B6D4",
      },
      {
        id: "mid",
        title: "PRO UPGRADE MATRIX (₹15,000 – ₹35,000)",
        desc: "Key hardware pairing (e.g. Mech 65 HE keyboard + Cyber Mouse 8K + Ballistic Desk Pad).",
        icon: Cpu,
        accent: "#E06D2D",
      },
      {
        id: "ultimate",
        title: "BIG BANG TOTAL VAULT (₹50,000+)",
        desc: "Complete 7-unit Arsenal in an IP67 Pelican flight case + QD-OLED 240Hz monitor.",
        icon: Sparkles,
        accent: "#22C55E",
      },
    ],
  },
];

export default function HardwareQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswer>>({});
  const [isCalculating, setIsCalculating] = useState(false);
  const [calcStatus, setCalcStatus] = useState("INITIALIZING TELEMETRY MATRIX...");
  const [copiedLink, setCopiedLink] = useState(false);
  const [addedAll, setAddedAll] = useState(false);

  const { addItem, toggleCart } = useCartStore();

  const handleSelectOption = (stepId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [stepId]: optionId }));

    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Final step: trigger calculation sequence
      setIsCalculating(true);
    }
  };

  useEffect(() => {
    if (isCalculating) {
      const statuses = [
        "PARSING MISSION PROFILE & LATENCY TOLERANCE...",
        "ANALYZING SENSOR CALIBRATION & REAPID-TRIGGER THRESHOLDS...",
        "COMPUTING DUAL ESS SABRE ACOUSTIC HARMONICS...",
        "MATCHING PUNE CLEANROOM HARDWARE TELEMETRY...",
        "COMPILING TAILORED ARSENAL LOADOUT...",
      ];

      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        if (idx < statuses.length) {
          setCalcStatus(statuses[idx]);
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsCalculating(false);
            setCurrentStep(steps.length); // Results step
          }, 600);
        }
      }, 400);

      return () => clearInterval(interval);
    }
  }, [isCalculating]);

  // Compute recommended products based on answers
  const getRecommendations = () => {
    const scores: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 };

    if (answers.role === "esports") {
      scores[2] += 5; // Mech 65 HE
      scores[3] += 5; // Mouse 8K
      scores[8] += 3; // Desk Pad
    } else if (answers.role === "developer") {
      scores[2] += 4;
      scores[5] += 5; // Monitor
      scores[8] += 4;
      scores[4] += 3;
    } else if (answers.role === "audiophile") {
      scores[1] += 5; // Ear Ultra
      scores[6] += 5; // DAC Pro
    } else if (answers.role === "creator") {
      scores[7] += 5; // Cam 4K
      scores[5] += 4;
      scores[4] += 4;
    }

    if (answers.setup === "battlestation") {
      scores[5] += 3;
      scores[8] += 3;
    } else if (answers.setup === "mobile") {
      scores[4] += 4;
      scores[1] += 3;
    } else if (answers.setup === "minimal") {
      scores[3] += 3;
      scores[1] += 3;
    }

    if (answers.acoustic === "instant") {
      scores[2] += 4;
      scores[3] += 3;
    } else if (answers.acoustic === "thock") {
      scores[2] += 4;
      scores[8] += 2;
    } else if (answers.acoustic === "analog") {
      scores[6] += 4;
      scores[1] += 3;
    }

    // Sort products by score
    const sorted = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .map(([id]) => products.find((p) => p.id === parseInt(id)))
      .filter((p): p is Product => Boolean(p));

    const primary = sorted[0] || products[1];
    const companions = sorted.slice(1, 3);

    return { primary, companions };
  };

  const { primary, companions } = getRecommendations();

  const handleAddAllToCart = () => {
    [primary, ...companions].forEach((p) => {
      addItem({
        id: p.id,
        name: p.name,
        price: p.price6oz,
        image: p.image,
        variant: p.variants[0] || "BASE",
      });
    });

    setAddedAll(true);
    setTimeout(() => {
      setAddedAll(false);
      toggleCart();
    }, 600);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCalculating(false);
  };

  const isResults = currentStep >= steps.length;
  const currentStepData = steps[currentStep];

  return (
    <div className="min-h-screen bg-[#F4F1ED] select-none">
      {/* Top spacing */}
      <div className="h-20 bg-[#F4F1ED]" />

      {/* Top Wavy Edge */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── QUIZ HEADER ─── */}
      <div className="bg-[#111111] text-white py-14 px-6 md:px-12 relative overflow-hidden">
        {/* Subtle grid backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-[1200px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-4 py-1.5 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-3 border border-black shadow-sm">
            <Sparkles size={14} />
            <span>AI HARDWARE TELEMETRY DIAGNOSTIC</span>
          </div>

          <h1 className="font-bebas text-6xl sm:text-7xl md:text-9xl text-white leading-none tracking-wide">
            FIND YOUR <span className="text-[#E06D2D]">LOADOUT</span>
          </h1>

          <p className="font-mono text-white/70 text-xs sm:text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
            Answer 4 quick operational parameters. Our Pune cleanroom diagnostic engine will compute your ideal primary weapon and tactical hardware matrix.
          </p>

          {/* Progress Bar (Visible during questions) */}
          {!isResults && (
            <div className="max-w-md mx-auto mt-8">
              <div className="flex justify-between font-mono text-xs text-white/60 mb-2 font-bold">
                <span>PHASE 0{currentStep + 1} OF 04</span>
                <span className="text-[#E06D2D]">{Math.round(((currentStep + 1) / steps.length) * 100)}% COMPLETE</span>
              </div>
              <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/10">
                <motion.div
                  className="h-full bg-[#E06D2D]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Wavy Edge */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />

      {/* ─── MAIN QUIZ CONTAINER ─── */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-12 md:py-16">
        {/* Calculation Loader Screen */}
        {isCalculating && (
          <div className="min-h-[440px] flex flex-col items-center justify-center text-center p-8 bg-white border-3 border-black rounded-[3rem] shadow-[8px_8px_0px_0px_#111111]">
            <div className="relative w-24 h-24 mb-6">
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-black/10 border-t-[#E06D2D]"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-3 rounded-full border-4 border-black/10 border-b-[#06B6D4]"
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Cpu size={32} className="text-[#E06D2D] animate-pulse" />
              </div>
            </div>

            <h3 className="font-bebas text-4xl text-black leading-none mb-2">
              CALCULATING HARMONICS...
            </h3>
            <p className="font-mono text-xs font-bold text-[#E06D2D] tracking-widest uppercase">
              {calcStatus}
            </p>
          </div>
        )}

        {/* Question Step View */}
        {!isCalculating && !isResults && currentStepData && (
          <motion.div
            key={currentStepData.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-[#F0EDE8] border-3 border-black rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-[8px_8px_0px_0px_#111111]"
          >
            {/* Question Heading */}
            <div className="mb-8">
              <span className="font-mono text-xs font-bold text-[#E06D2D] uppercase tracking-widest block mb-1">
                PARAMETER // 0{currentStep + 1}
              </span>
              <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-black leading-none mb-2">
                {currentStepData.title}
              </h2>
              <p className="font-dm-mono text-xs sm:text-sm text-black/70">
                {currentStepData.subtitle}
              </p>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentStepData.options.map((option) => {
                const IconComponent = option.icon;
                const isSelected = answers[currentStepData.id as keyof QuizAnswer] === option.id;

                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelectOption(currentStepData.id, option.id)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
                      isSelected
                        ? "bg-[#111111] text-white border-black shadow-[4px_4px_0px_0px_#E06D2D] scale-[1.01]"
                        : "bg-white hover:bg-white text-black border-black/80 hover:border-black hover:shadow-[4px_4px_0px_0px_#111111]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center border-2 border-black shrink-0 transition-transform group-hover:scale-110"
                        style={{ backgroundColor: option.accent }}
                      >
                        <IconComponent size={24} color="#000" strokeWidth={2.2} />
                      </div>

                      <div className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center shrink-0 ${
                        isSelected ? "bg-[#E06D2D]" : "bg-transparent"
                      }`}>
                        {isSelected && <Check size={14} color="#000" strokeWidth={3} />}
                      </div>
                    </div>

                    <div>
                      <h4 className={`font-bebas text-2xl tracking-wide leading-tight mb-1.5 ${
                        isSelected ? "text-white" : "text-black"
                      }`}>
                        {option.title}
                      </h4>
                      <p className={`font-dm-mono text-xs leading-relaxed ${
                        isSelected ? "text-white/70" : "text-black/70"
                      }`}>
                        {option.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-black/10">
              <button
                type="button"
                onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                disabled={currentStep === 0}
                className={`inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl border border-black/20 ${
                  currentStep === 0
                    ? "opacity-30 cursor-not-allowed text-black"
                    : "hover:bg-black/5 text-black cursor-pointer"
                }`}
              >
                <ArrowLeft size={16} />
                <span>Previous Parameter</span>
              </button>

              <span className="font-mono text-xs text-black/50 font-bold hidden sm:inline">
                CLICK ANY CARD TO ADVANCE
              </span>
            </div>
          </motion.div>
        )}

        {/* ─── RESULTS VIEW: TAILORED LOADOUT ─── */}
        {!isCalculating && isResults && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            {/* Result Header Badge Banner */}
            <div className="bg-[#111111] text-white border-3 border-black rounded-[3rem] p-8 md:p-12 shadow-[8px_8px_0px_0px_#E06D2D] relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#22C55E] text-black px-3.5 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-widest mb-2 border border-black">
                    <CheckCircle2 size={14} />
                    <span>DIAGNOSTIC COMPLETE • 98.6% TELEMETRY MATCH</span>
                  </div>
                  <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white leading-none">
                    YOUR RECOMMENDED <span className="text-[#E06D2D]">ARSENAL LOADOUT</span>
                  </h2>
                  <p className="font-dm-mono text-xs sm:text-sm text-white/70 mt-2 max-w-xl">
                    Engineered in Pune to match your operational focus ({answers.role?.toUpperCase()}) with tailored acoustic dampening and sub-millisecond response.
                  </p>
                </div>

                {/* Reset & Share Actions */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold uppercase px-4 py-3 rounded-xl border border-white/20 transition-colors cursor-pointer"
                  >
                    <Share2 size={16} />
                    <span>{copiedLink ? "COPIED!" : "SHARE"}</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 bg-[#E06D2D] hover:bg-[#ff7e36] text-black font-mono text-xs font-bold uppercase px-5 py-3 rounded-xl border-2 border-black neo-shadow-sm transition-all cursor-pointer"
                  >
                    <RotateCcw size={16} />
                    <span>RETAKE QUIZ</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ─── 1. PRIMARY MATCH WEAPON CARD (HERO SPOTLIGHT) ─── */}
            <div className="bg-white border-3 border-black rounded-[3rem] p-8 md:p-12 shadow-[8px_8px_0px_0px_#111111]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Product Visual Showcase */}
                <div className="lg:col-span-6 bg-[#F0EDE8] border-2 border-black rounded-3xl p-6 sm:p-10 flex flex-col items-center justify-center relative min-h-[360px] overflow-hidden">
                  <span className="absolute top-4 left-4 bg-[#111111] text-white px-3.5 py-1 rounded-full font-mono text-[10px] font-bold tracking-widest uppercase">
                    PRIMARY MATCH #01
                  </span>

                  <img
                    src={primary.image}
                    alt={primary.name}
                    className="max-h-[280px] w-auto object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 duration-300"
                  />

                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 border border-black/20 rounded-xl p-2.5 text-center">
                    <span className="font-mono text-[10px] font-bold text-[#E06D2D] uppercase tracking-wider block">
                      TELEMETRY SPEC: {primary.notes}
                    </span>
                  </div>
                </div>

                {/* Right Product Details & Actions */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#E06D2D] uppercase block mb-1">
                      {primary.category} // {primary.roastLevel}
                    </span>
                    <h3 className="font-bebas text-5xl sm:text-6xl text-black leading-none mb-3">
                      {primary.name}
                    </h3>
                    <p className="font-dm-mono text-xs sm:text-sm text-black/80 leading-relaxed">
                      {primary.description}
                    </p>
                  </div>

                  {/* Highlight Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {primary.features?.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 font-mono text-xs text-black/80">
                        <Check size={14} className="text-[#22C55E] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & Action */}
                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-black/10 flex-wrap">
                    <div>
                      <div className="font-bebas text-4xl text-black leading-none">
                        ₹{primary.price6oz.toLocaleString("en-IN")}
                      </div>
                      <span className="font-mono text-[10px] text-black/50 font-bold uppercase">
                        BASE CONFIG • FREE EXPRESS SHIPPING
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/shop/${primary.slug || primary.id}`}
                        className="font-mono text-xs font-bold text-black uppercase underline underline-offset-4 py-2 px-3 hover:text-[#E06D2D] transition-colors"
                      >
                        VIEW FULL SPECS →
                      </Link>

                      <button
                        onClick={() => {
                          addItem({
                            id: primary.id,
                            name: primary.name,
                            price: primary.price6oz,
                            image: primary.image,
                            variant: "BASE",
                          });
                          toggleCart();
                        }}
                        className="inline-flex items-center gap-2 bg-[#E06D2D] hover:bg-[#ff7e36] text-black font-mono text-xs font-bold uppercase px-6 py-3.5 rounded-xl border-2 border-black neo-shadow-sm transition-all cursor-pointer active:scale-95"
                      >
                        <ShoppingBag size={16} />
                        <span>ACQUIRE TO CART</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── 2. COMPANION GEAR MATRIX (ADDITIONAL MATCHES) ─── */}
            <div className="space-y-6">
              <div>
                <h3 className="font-bebas text-4xl sm:text-5xl text-black tracking-wide leading-none">
                  RECOMMENDED <span className="text-[#E06D2D]">COMPANION HARDWARE</span>
                </h3>
                <p className="font-dm-mono text-xs sm:text-sm text-black/70 mt-1">
                  Complete your loadout with these synergized peripherals.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {companions.map((comp, idx) => (
                  <div
                    key={comp.id}
                    className="bg-[#F0EDE8] border-2 border-black rounded-3xl p-6 flex flex-col justify-between shadow-[4px_4px_0px_0px_#111111]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-[10px] font-bold bg-[#111111] text-white px-2.5 py-1 rounded-full uppercase">
                          MATCH #0{idx + 2}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#E06D2D]">
                          ₹{comp.price6oz.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="w-full h-44 bg-white/60 border border-black/10 rounded-2xl flex items-center justify-center p-4 mb-4">
                        <img
                          src={comp.image}
                          alt={comp.name}
                          className="max-h-full w-auto object-contain drop-shadow-md"
                        />
                      </div>

                      <h4 className="font-bebas text-3xl text-black leading-tight mb-1">
                        {comp.name}
                      </h4>
                      <p className="font-dm-mono text-xs text-black/70 mb-4 line-clamp-2">
                        {comp.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-3 border-t border-black/10">
                      <Link
                        href={`/shop/${comp.slug || comp.id}`}
                        className="flex-1 py-2.5 text-center font-mono text-xs font-bold uppercase rounded-xl border border-black/30 hover:bg-white text-black transition-colors"
                      >
                        EXPLORE
                      </Link>
                      <button
                        onClick={() => {
                          addItem({
                            id: comp.id,
                            name: comp.name,
                            price: comp.price6oz,
                            image: comp.image,
                            variant: "BASE",
                          });
                          toggleCart();
                        }}
                        className="flex-1 py-2.5 bg-[#E06D2D] hover:bg-[#ff7e36] text-black font-mono text-xs font-bold uppercase rounded-xl border-2 border-black neo-shadow-sm transition-colors cursor-pointer"
                      >
                        + ADD
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ─── 3. 1-CLICK COMPLETE LOADOUT BUNDLE CTA ─── */}
            <div className="bg-[#E06D2D] border-3 border-black rounded-[3rem] p-8 md:p-12 text-black shadow-[8px_8px_0px_0px_#000] flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest block mb-1">
                  1-CLICK BUNDLE DEPLOYMENT
                </span>
                <h3 className="font-bebas text-4xl sm:text-5xl md:text-6xl leading-none">
                  ACQUIRE COMPLETE 3-PIECE LOADOUT
                </h3>
                <p className="font-dm-mono text-xs sm:text-sm text-black/80 mt-1 max-w-xl">
                  Add the {primary.shortName} and companion peripherals simultaneously. Includes free express shipping and 2-Year Apocalypse Hardware Warranty.
                </p>
              </div>

              <button
                onClick={handleAddAllToCart}
                className={`py-4 px-8 rounded-2xl font-bebas text-2xl tracking-widest uppercase transition-all duration-200 cursor-pointer border-2 border-black whitespace-nowrap shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 ${
                  addedAll
                    ? "bg-[#22C55E] text-white"
                    : "bg-[#111111] hover:bg-black text-white"
                }`}
              >
                {addedAll ? "✓ ALL 3 WEAPONS ADDED!" : `+ ADD COMPLETE LOADOUT (₹${(
                  primary.price6oz +
                  companions.reduce((sum, c) => sum + c.price6oz, 0)
                ).toLocaleString("en-IN")})`}
              </button>
            </div>

          </motion.div>
        )}
      </div>

      {/* Bottom padding before footer */}
      <div className="h-16 bg-[#F4F1ED]" />
    </div>
  );
}
