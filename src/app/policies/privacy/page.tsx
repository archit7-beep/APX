"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Shield, EyeOff, Terminal } from "lucide-react";

export default function PrivacyPage() {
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
          SECURITY PROTOCOL // ZERO TELEMETRY SANCTUARY
        </span>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-8">
        {/* Title Header */}
        <div className="bg-[#111111] text-white rounded-[3rem] p-8 md:p-14 border-3 border-black shadow-[8px_8px_0px_0px_#E06D2D] mb-12">
          <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-3.5 py-1 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-4 border border-black">
            <Lock size={14} />
            <span>CLANDESTINE ENCRYPTION STANDARD</span>
          </div>
          <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white leading-none mb-3">
            PRIVACY &amp; ZERO <span className="text-[#E06D2D]">TELEMETRY</span>
          </h1>
          <p className="font-mono text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            We build hardware, not surveillance dossiers. What you do with your mechanical keycaps at 3 AM in a dark room is strictly between you and your god.
          </p>
        </div>

        {/* Content Clauses */}
        <div className="space-y-8 font-mono text-xs sm:text-sm text-black/80 leading-relaxed">
          
          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">01.</span> ZERO BACKGROUND BEACONS OR KEYLOGGERS
            </h2>
            <p>
              Our firmware contains zero cloud pingers, zero behavioral analytics, and zero biometric telemetry. Your key actuation telemetry, DPI settings, and audio DSP presets are stored locally inside the physical on-board flash ROM of your device. You are completely untraceable.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">02.</span> ORDER &amp; ENCRYPTED IDENTITY HANDLING
            </h2>
            <p>
              When you purchase gear, we only collect what is strictly necessary to physically launch the armored parcel to your shipping coordinates in India. Passwords are encrypted with salted multi-round bcrypt algorithms, and payment tokens are processed via PCI-DSS compliant Razorpay rails. We never see or store your raw card numbers.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">03.</span> NO CORPORATE DATA ADULTERY
            </h2>
            <p>
              We have never sold, leased, or whored out user telemetry to third-party ad brokers or data conglomerates. We find corporate data collection distasteful and weak. Our business model is selling heavy military-grade tech, not selling your soul.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">04.</span> COMPLETE IDENTITY INCINERATION
            </h2>
            <p>
              Want your operative account scrubbed from our Pune server nodes? Send a single one-line message to our engineering console and we will purge your email, order logs, and encrypted hashes into oblivion.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
