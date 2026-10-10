"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Truck, PackageCheck, Zap, Shield, MapPin } from "lucide-react";

export default function ShippingPage() {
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
          LOGISTICS MATRIX // DISCREET TACTICAL DEPLOYMENT
        </span>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-8">
        {/* Title Header */}
        <div className="bg-[#111111] text-white rounded-[3rem] p-8 md:p-14 border-3 border-black shadow-[8px_8px_0px_0px_#E06D2D] mb-12">
          <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-3.5 py-1 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-4 border border-black">
            <Truck size={14} />
            <span>PUNE CLEANROOM ARMORED DISPATCH</span>
          </div>
          <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white leading-none mb-3">
            SHIPPING &amp; <span className="text-[#E06D2D]">DEPLOYMENT</span>
          </h1>
          <p className="font-mono text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            Fast, stealthy, and armored against EMP shockwaves and reckless courier handlers. All units ship directly from our Pune labs in plain discreet exterior boxes.
          </p>
        </div>

        {/* Content Clauses */}
        <div className="space-y-8 font-mono text-xs sm:text-sm text-black/80 leading-relaxed">
          
          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">01.</span> FREE DOMESTIC ARSENAL SHIPPING (₹1,999+)
            </h2>
            <p>
              Every order over ₹1,999 automatically qualifies for complimentary Express Armored Shipping across India (Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Kolkata, Pune, and all tier-2/tier-3 military hubs). Orders under ₹1,999 ship at a flat nominal rate of ₹99.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">02.</span> DISCREET UNMARKED PACKAGING
            </h2>
            <p>
              We know your hardware tastes are your own private business. Every shipment arrives in a heavy-duty, unbranded matte exterior carton with zero loud logos or product photos. Your roommates, parents, or nosy neighbors will have no idea what high-octane gear you just acquired.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">03.</span> 24-HOUR CLEANROOM DISPATCH WINDOW
            </h2>
            <p>
              All hardware orders placed before 3:00 PM IST are hand-tested, firmware-flashed, sealed in anti-static ESD pouches, and dispatched on the same business day from our Hinjawadi, Pune cleanroom. Standard transit takes 2-4 business days.
            </p>
          </div>

          <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000]">
            <h2 className="font-bebas text-2xl sm:text-3xl text-black mb-3 flex items-center gap-2">
              <span className="text-[#E06D2D]">04.</span> LIVE SATELLITE TELEMETRY TRACKING
            </h2>
            <p>
              As soon as your package exits our airlock, your{" "}
              <Link href="/account" className="text-[#E06D2D] font-bold underline">
                Operative Account
              </Link>{" "}
              receives a live telemetry tracking link with real-time waypoint checkpoints.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
