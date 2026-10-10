"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Terminal, Flame, Zap, ArrowLeft, CheckCircle, ShieldAlert } from "lucide-react";

export default function HardwareProgramPage() {
  const [role, setRole] = useState("ESPORTS COMPETITOR / AIM GOD");
  const [setup, setSetup] = useState("");
  const [ndaAccepted, setNdaAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ndaAccepted) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1ED] select-none pt-28 pb-20">
      {/* ─── TOP BREADCRUMB ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black/70 hover:text-[#E06D2D] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Return to Command Center</span>
        </Link>
        <span className="font-mono text-xs text-black/40 uppercase tracking-widest">
          CLANDESTINE SYNDICATE // BETA HARDWARE TESTING
        </span>
      </div>

      {/* ─── HERO HEADER ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 pt-4 pb-12">
        <div className="bg-[#111111] text-white rounded-[3rem] p-8 md:p-14 border-3 border-black shadow-[10px_10px_0px_0px_#E06D2D] relative overflow-hidden">
          {/* Halftone matrix */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #E06D2D 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-3.5 py-1 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-4 border border-black">
              <Terminal size={14} />
              <span>CLANDESTINE FIELD OPERATIVES ONLY</span>
            </div>
            <h1 className="font-bebas text-6xl sm:text-7xl md:text-8xl text-white leading-none mb-4">
              TEST THE UNRELEASED. <br />
              <span className="text-[#E06D2D]">BREAK THE PROTOTYPES.</span>
            </h1>
            <p className="font-mono text-xs sm:text-sm text-white/70 leading-relaxed">
              Before our electronics are deemed safe for general deployment, we hand uncalibrated, experimental prototypes over to our syndicate of hardcore testers in Pune and across India. We expect you to abuse them, push them past thermal limits, and tell us everything.
            </p>
          </div>
        </div>
      </div>

      {/* ─── APPLICATION FORM ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-6">
        <div className="bg-white border-2 border-black rounded-[3rem] p-8 md:p-12 shadow-[8px_8px_0px_0px_#111111] max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] font-bold block mb-1">
              OPERATIVE SELECTION PIPELINE
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-black">
              JOIN THE BETA LAB SYNDICATE
            </h2>
            <p className="font-mono text-xs text-black/60 mt-1">
              Prototypes are shipped free of charge to approved testers.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="beta-form"
                onSubmit={handleSubmit}
                className="space-y-4"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-black block mb-1">Operative Call-Sign / Name</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cipher // Archit"
                    className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none focus:border-[#E06D2D]"
                  />
                </div>

                <div>
                  <span className="font-mono text-xs font-bold uppercase text-black block mb-1">Primary Weapon / Discipline</span>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none cursor-pointer"
                  >
                    <option>ESPORTS COMPETITOR / AIM GOD (Valorant, CS2, Apex)</option>
                    <option>HARDCORE KERNEL / EMBEDDED DEVELOPER</option>
                    <option>AUDIOPHILE / ACOUSTIC RESEARCHER</option>
                    <option>COLORIST / DISPLAY GRADING MASTER</option>
                    <option>CHRONIC HARDWARE DESTROYER</option>
                  </select>
                </div>

                <div>
                  <span className="font-mono text-xs font-bold uppercase text-black block mb-1">Current Battlestation Coordinates</span>
                  <textarea
                    rows={3}
                    required
                    placeholder="List your current rig, daily driver peripherals, and how many hours you game/code per day..."
                    value={setup}
                    onChange={(e) => setSetup(e.target.value)}
                    className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl p-4 font-mono text-xs outline-none focus:border-[#E06D2D] resize-none"
                  />
                </div>

                <div className="flex items-start gap-3 bg-[#F4F1ED] p-4 rounded-xl border border-black/20">
                  <input
                    type="checkbox"
                    id="nda"
                    required
                    checked={ndaAccepted}
                    onChange={(e) => setNdaAccepted(e.target.checked)}
                    className="mt-1 w-4 h-4 cursor-pointer accent-[#E06D2D]"
                  />
                  <label htmlFor="nda" className="font-mono text-[11px] text-black/80 leading-relaxed cursor-pointer">
                    I pledge complete radio silence. I agree never to leak unannounced CAD schematics, PCB prototypes, or firmware benchmarks to corporate spies.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!ndaAccepted}
                  suppressHydrationWarning
                  className={`w-full font-bebas text-2xl tracking-wider py-4 rounded-2xl border-2 border-black transition-all cursor-pointer mt-4 ${
                    ndaAccepted
                      ? "bg-[#E06D2D] hover:bg-[#c95c20] text-black neo-shadow btn-neo-hover"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed border-gray-400"
                  }`}
                >
                  ENLIST IN CLANDESTINE HARDWARE PROGRAM
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="beta-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircle size={48} className="text-[#22C55E] mx-auto mb-3" />
                <h3 className="font-bebas text-3xl text-black">ENLISTMENT LOGGED</h3>
                <p className="font-mono text-xs text-black/70 my-2">
                  Your profile has been queued in our Hinjawadi triage database. When a prototype batch matches your telemetry, a sealed testing kit will arrive at your coordinates.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-mono text-xs font-bold text-black underline uppercase"
                >
                  Submit Another Application
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
