"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Shield, Cpu, Zap, ArrowLeft, CheckCircle, Flame, Mail } from "lucide-react";

export default function EnterprisePage() {
  const [teamSize, setTeamSize] = useState("10-50 OPERATIVES");
  const [hardwareTypes, setHardwareTypes] = useState("FULL ARSENAL (MECH 65 HE + MOUSE 8K + OLED)");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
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
          B2B ARSENAL // CLANDESTINE ENTERPRISE FLEETS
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
              <Building2 size={14} />
              <span>CUSTOM B2B &amp; ESPORTS SQUAD FLEETS</span>
            </div>
            <h1 className="font-bebas text-6xl sm:text-7xl md:text-8xl text-white leading-none mb-4">
              ARM YOUR ENTIRE <br />
              <span className="text-[#E06D2D]">ORGANIZATION.</span>
            </h1>
            <p className="font-mono text-xs sm:text-sm text-white/70 leading-relaxed">
              Standard corporate IT gear is an insult to top-tier engineering teams. Outfit your developers, traders, creative directors, and clandestine squads with custom laser-engraved Apocalypse hardware batches assembled right in Pune.
            </p>
          </div>
        </div>
      </div>

      {/* ─── ENTERPRISE INQUIRY FORM ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-6">
        <div className="bg-white border-2 border-black rounded-[3rem] p-8 md:p-12 shadow-[8px_8px_0px_0px_#111111] max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] font-bold block mb-1">
              BULK DEPLOYMENT TELEMETRY
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-black">
              REQUEST SQUAD DEPLOYMENT QUOTE
            </h2>
            <p className="font-mono text-xs text-black/60 mt-1">
              Tiered discounts start at 10+ units with dedicated lab account managers.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="enterprise-form"
                onSubmit={handleSubmit}
                className="space-y-4"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-black block mb-1">Company / Organization</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Cybernetics Lab / Red Team Syndicate"
                    className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none focus:border-[#E06D2D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase text-black block mb-1">Lead Contact</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chief Systems Architect"
                      className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none focus:border-[#E06D2D]"
                    />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase text-black block mb-1">Work Email</span>
                    <input
                      type="email"
                      required
                      placeholder="lead@company.tech"
                      className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none focus:border-[#E06D2D]"
                    />
                  </div>
                </div>

                <div>
                  <span className="font-mono text-xs font-bold uppercase text-black block mb-1">Squad Size</span>
                  <select
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none cursor-pointer"
                  >
                    <option>5-10 UNITS (Small Strike Team)</option>
                    <option>10-50 OPERATIVES (Mid-Scale Dev Bunker)</option>
                    <option>50-200 OPERATIVES (Full Enterprise Fleet)</option>
                    <option>200+ OPERATIVES (Custom Production Run in Pune Cleanroom)</option>
                  </select>
                </div>

                <div>
                  <span className="font-mono text-xs font-bold uppercase text-black block mb-1">Hardware Focus</span>
                  <select
                    value={hardwareTypes}
                    onChange={(e) => setHardwareTypes(e.target.value)}
                    className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none cursor-pointer"
                  >
                    <option>FULL ARSENAL (MECH 65 HE + MOUSE 8K + OLED)</option>
                    <option>KEYBOARDS ONLY (MECH 65 HE HALL EFFECT)</option>
                    <option>AUDIO LABS ONLY (EAR ULTRA + BALANCED DAC)</option>
                    <option>DISPLAYS ONLY (240HZ QD-OLED MONITORS)</option>
                    <option>CUSTOM BESPOKE BUNDLE</option>
                  </select>
                </div>

                <button
                  type="submit"
                  suppressHydrationWarning
                  className="w-full bg-[#E06D2D] hover:bg-[#c95c20] text-black font-bebas text-2xl tracking-wider py-4 rounded-2xl border-2 border-black neo-shadow btn-neo-hover cursor-pointer mt-4"
                >
                  DISPATCH B2B FLEET PROPOSAL
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="enterprise-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircle size={48} className="text-[#22C55E] mx-auto mb-3" />
                <h3 className="font-bebas text-3xl text-black">TELEMETRY RECEIVED</h3>
                <p className="font-mono text-xs text-black/70 my-2">
                  Our B2B Enterprise Director in Pune will review your squad requirements and dispatch a custom tier quote with complimentary evaluation samples within 6 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-mono text-xs font-bold text-black underline uppercase"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
