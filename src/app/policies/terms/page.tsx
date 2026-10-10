"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldAlert, FileText, CheckCircle2, Flame } from "lucide-react";

export default function TermsPage() {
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
          LEGAL MATRIX // TERMS OF DOMINATION
        </span>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-8">
        {/* Title Header */}
        <div className="bg-[#111111] text-white rounded-[3rem] p-8 md:p-14 border-3 border-black shadow-[8px_8px_0px_0px_#E06D2D] mb-12">
          <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-3.5 py-1 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-4 border border-black">
            <Flame size={14} />
            <span>TERMS OF HARDWARE ENGAGEMENT</span>
          </div>
          <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white leading-none mb-3">
            TERMS OF <span className="text-[#E06D2D]">SERVICE</span>
          </h1>
          <p className="font-mono text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            Effective Date: Immediate // Jurisdiction: Pune Cleanroom Labs. By plugging in our hardware, you submit completely to our standard of uncompromised speed, transparent voyeurism, and zero corporate bloatware.
          </p>
        </div>

        {/* Content Clauses with Cheeky & Kinky Writing */}
        <div className="space-y-8 font-mono text-xs sm:text-sm text-black/80 leading-relaxed">
          
          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">01.</span> ABSOLUTE HARDWARE SUBMISSION
            </h2>
            <p>
              By accessing apocalypse-tech.com and acquiring our mil-spec armaments, you acknowledge that you are voluntarily stepping away from sterile, boring corporate electronics. You agree not to complain when our 8000Hz magnetic rapid triggers ruin all other keyboards for you forever. Once you taste sub-millimeter actuation, there is no safe word.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">02.</span> VOYEURISTIC TRANSPARENCY &amp; INTELLECTUAL SANCTITY
            </h2>
            <p>
              Our exposed polycarbonate shells and bare glyph matrix circuit boards are designed to be shamelessly ogled. You may stare at our custom solder joints for as long as you like. However, unauthorized industrial cloning of our Pune-engineered schematics will be met with immediate cybernetic retribution and public roasting on our changelog.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">03.</span> OVERCLOCKING &amp; HEAT PRODUCTION
            </h2>
            <p>
              Our hardware runs hot, fast, and unthrottled. If your desk starts radiating enough thermal energy to warm a cup of dark roast, consider it a feature, not a bug. Apocalypse Tech Labs is not liable for melted ice cream, sweaty competitive marathons, or neighbors complaining about your 240Hz QD-OLED blinding them from across the alleyway.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">04.</span> CORPORATE BLOATWARE BAN
            </h2>
            <p>
              Installing unnecessary background crypto-miners, invasive corporate telemetry spyware, or RGB software that consumes 4GB of RAM on our devices is strictly considered an act of desecration. Keep your firmware raw, clean, and dangerous.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">05.</span> GOVERNING LAW &amp; DISPUTE RESOLUTION
            </h2>
            <p>
              Any disputes arising from your hardware addiction shall be governed under the laws of the Republic of India and settled within the jurisdiction of Pune, Maharashtra. Informal arbitration can take place over an espresso at our Hinjawadi makerspace cleanroom.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
