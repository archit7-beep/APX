"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, ShieldCheck, HeartCrack, Flame } from "lucide-react";

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-[#F4F1ED] select-none pt-28 pb-20">
      {/* ─── TOP BREADCRUMB ─── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black/70 hover:text-[#E06D2D] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Return to Command Center</span>
        </Link>
        <span className="font-mono text-xs text-black/40 uppercase tracking-widest">
          GUARANTEE MATRIX // NO-MERCY REFUND &amp; REPAIR
        </span>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-8">
        {/* Title Header */}
        <div className="bg-[#111111] text-white rounded-[3rem] p-8 md:p-14 border-3 border-black shadow-[8px_8px_0px_0px_#E06D2D] mb-12">
          <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-3.5 py-1 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-4 border border-black">
            <RotateCcw size={14} />
            <span>30-DAY PLEASURE OR PAIN PROMISE</span>
          </div>
          <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white leading-none mb-3">
            REFUND &amp; REPAIR <span className="text-[#E06D2D]">POLICY</span>
          </h1>
          <p className="font-mono text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            If our hardware doesn&apos;t make your heart beat faster and your desk feel dangerously seductive, we don&apos;t want your money. Zero interrogation, 100% unconditional 30-day turnaround.
          </p>
        </div>

        {/* Content Clauses */}
        <div className="space-y-8 font-mono text-xs sm:text-sm text-black/80 leading-relaxed">
          
          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">01.</span> 30-DAY TOTAL DISSATISFACTION REVERSAL
            </h2>
            <p>
              Test our gear in your actual battle conditions. Drop it onto your desk, run 48-hour marathons, calibrate the audio drivers, and listen to the tactile mechanical switches. If within 30 days you don&apos;t feel completely possessed by the hardware, send it back to our Pune cleanroom for an instant full refund.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">02.</span> ACCEPTABLE WEAR &amp; PASSION MARKS
            </h2>
            <p>
              We know gear gets used. Fingerprints on transparent shells, slight keycap polish from aggressive gaming, or accidental desk scuffs are 100% accepted. What we don&apos;t accept: running over the GaN charger with a 10-ton bulldozer or dropping it into an active volcano. Keep it earthly.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">03.</span> INSTANT RAZORPAY / UPI REVERSAL
            </h2>
            <p>
              Once your returned package touches down in our Pune facility, our triage technicians inspect the serial chip within 4 hours. Your refund is fired directly back to your original payment method (UPI, Domestic Card, Netbanking) with zero deduction fees.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">04.</span> NEED A REPAIR INSTEAD?
            </h2>
            <p>
              Don&apos;t want to part with your unit? File a rapid ticket via our{" "}
              <Link href="/warranty" className="text-[#E06D2D] font-bold underline">
                Tactical Warranty Protocol
              </Link>
              . We replace damaged switches, repair OLED ribbons, and hot-swap controllers in under 48 hours.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
