"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Wrench, ShieldCheck, Cpu, Zap, ArrowLeft, CheckCircle, Flame, AlertCircle } from "lucide-react";
import WavyDivider from "@/components/WavyDivider";

export default function WarrantyPage() {
  const [serialNumber, setSerialNumber] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [abuseLevel, setAbuseLevel] = useState("HIGH SPEED COMPETITIVE ABUSE");
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `RMA-PUNE-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(id);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F1ED] select-none pt-28 pb-20">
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
          TELEMETRY // WARRANTY &amp; RIGHT TO REPAIR
        </span>
      </div>

      {/* ─── HERO BANNER ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 pt-4 pb-12">
        <div className="bg-[#111111] text-white rounded-[3rem] p-8 md:p-14 border-3 border-black relative overflow-hidden shadow-[10px_10px_0px_0px_#E06D2D]">
          {/* Halftone backdrop */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #E06D2D 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-3.5 py-1 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-4 border border-black">
              <Wrench size={14} />
              <span>THE ZERO-BULLSHIT REPAIR PROTOCOL</span>
            </div>
            <h1 className="font-bebas text-6xl sm:text-7xl md:text-8xl text-white leading-none mb-4">
              WE DON&apos;T JUDGE <br />
              <span className="text-[#E06D2D]">HOW ROUGH YOU GET.</span>
            </h1>
            <p className="font-mono text-xs sm:text-sm text-white/70 leading-relaxed">
              Most corporate tech brands void your warranty the moment you open a screw or spill anything during an intense midnight session. Not Apocalypse. We build our gear like titanium tanks because we know you like to push things to the absolute redline.
            </p>
          </div>
        </div>
      </div>

      {/* ─── 3 PILLARS OF OUR WARRANTY ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white border-2 border-black rounded-3xl p-7 shadow-[6px_6px_0px_0px_#111111] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#E06D2D]/20 border-2 border-black flex items-center justify-center text-[#E06D2D] mb-4">
                <Flame size={24} />
              </div>
              <h3 className="font-bebas text-2xl text-black tracking-wide mb-2">
                OVERCLOCK &amp; RAGE FORGIVENESS
              </h3>
              <p className="font-mono text-xs text-black/70 leading-relaxed">
                Pushed your Hall Effect rapid triggers to 0.05mm and hammered them in competitive rage? We consider aggressive usage a compliment. If it fails, our Pune lab replaces the switch socket in 48 hours flat.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/10 font-mono text-[10px] text-[#E06D2D] font-bold uppercase tracking-wider">
              COVERAGE: 2 YEARS MIL-SPEC
            </div>
          </div>

          <div className="bg-white border-2 border-black rounded-3xl p-7 shadow-[6px_6px_0px_0px_#111111] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-100 border-2 border-black flex items-center justify-center text-cyan-600 mb-4">
                <Wrench size={24} />
              </div>
              <h3 className="font-bebas text-2xl text-black tracking-wide mb-2">
                VOYEURISTIC RIGHT TO REPAIR
              </h3>
              <p className="font-mono text-xs text-black/70 leading-relaxed">
                We love curious operatives who like to strip hardware naked and look inside. Opening the transparent polycarbonate or CNC exoskeleton will NEVER void your warranty. Full CAD schematics included.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/10 font-mono text-[10px] text-cyan-600 font-bold uppercase tracking-wider">
              ZERO VOID STICKERS GUARANTEE
            </div>
          </div>

          <div className="bg-white border-2 border-black rounded-3xl p-7 shadow-[6px_6px_0px_0px_#111111] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 border-2 border-black flex items-center justify-center text-emerald-600 mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-bebas text-2xl text-black tracking-wide mb-2">
                PUNE LAB EXPRESS DISPATCH
              </h3>
              <p className="font-mono text-xs text-black/70 leading-relaxed">
                No shipping across overseas continents or talking to robotic offshore support. Our cleanroom engineers in Hinjawadi, Pune inspect, rebuild, recalibrate, and express-dispatch back to your doorstep.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/10 font-mono text-[10px] text-emerald-600 font-bold uppercase tracking-wider">
              DOORSTEP PICKUP ACROSS INDIA
            </div>
          </div>

        </div>
      </div>

      {/* ─── INTERACTIVE RMA TICKET LAUNCHER ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-10">
        <div className="bg-[#F0EDE8] border-2 border-black rounded-[3rem] p-8 md:p-12 shadow-[8px_8px_0px_0px_#111111] max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] font-bold block mb-1">
              DIRECT LAB TELEMETRY
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-black">
              LAUNCH TACTICAL RMA TICKET
            </h2>
            <p className="font-mono text-xs text-black/60 mt-1">
              Tell our engineers what happened. Be honest—we&apos;ve heard it all.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="rma-form"
                onSubmit={handleSubmit}
                className="space-y-5"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div>
                  <label className="font-mono text-xs font-bold uppercase text-black block mb-1">
                    Serial Number / Batch Code
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. APX-2026-EAR-49102 or 'Ordered under my account'"
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    className="w-full bg-white border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none focus:border-[#E06D2D]"
                  />
                </div>

                <div>
                  <label className="font-mono text-xs font-bold uppercase text-black block mb-1">
                    Operating Stress / Abuse Classification
                  </label>
                  <select
                    value={abuseLevel}
                    onChange={(e) => setAbuseLevel(e.target.value)}
                    className="w-full bg-white border-2 border-black rounded-xl px-4 py-3 font-mono text-xs outline-none cursor-pointer"
                  >
                    <option>HIGH SPEED COMPETITIVE ABUSE (Smashing keys, 8000Hz rapid triggers)</option>
                    <option>UNTHROTTLED THERMAL OVERLOAD (Ran at 100% capacity for 72 straight hours)</option>
                    <option>ACCIDENTAL LIQUID SPILL (Coffee, energy drink, or late-night beverage)</option>
                    <option>VOYEURISTIC MODIFICATION GONE WRONG (Opened it up to admire internal PCB)</option>
                    <option>ACTUAL COMPONENT FATIGUE (Standard hardware glitch)</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-xs font-bold uppercase text-black block mb-1">
                    Confession / Incident Report
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe how your hardware failed. Don't spare the juicy details..."
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    className="w-full bg-white border-2 border-black rounded-xl p-4 font-mono text-xs outline-none focus:border-[#E06D2D] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  suppressHydrationWarning
                  className="w-full bg-[#E06D2D] hover:bg-[#c95c20] text-black font-bebas text-2xl tracking-wider py-4 rounded-2xl border-2 border-black neo-shadow btn-neo-hover cursor-pointer"
                >
                  DISPATCH RMA TICKET TO PUNE CLEANROOM
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="rma-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 bg-white border-2 border-black rounded-2xl p-6"
              >
                <CheckCircle size={48} className="text-[#22C55E] mx-auto mb-3" />
                <h3 className="font-bebas text-3xl text-black">TICKET SECURED // ENGINEERS NOTIFIED</h3>
                <p className="font-mono text-xs text-black/70 my-2">
                  Ticket ID: <span className="font-bold text-[#E06D2D] text-sm">{ticketId}</span>
                </p>
                <p className="font-mono text-xs text-black/60 max-w-md mx-auto">
                  Our Pune triage squad has logged your incident. A prepaid return slip and discreet secure packaging has been routed to your operative terminal.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-mono text-xs font-bold text-black underline uppercase"
                >
                  Submit Another Report
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
