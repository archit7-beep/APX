"use client";

import React, { useState } from "react";
import Link from "next/link";
import WavyDivider from "@/components/WavyDivider";
import { Check, Send, Sparkles, Cpu, Radio, ShieldCheck, Mail, Phone, MapPin, Clock, ShieldAlert, ArrowRight, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<"general" | "wholesale">("general");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    orderId: "",
    reason: "General Inquiry",
    message: "",
    subscribe: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          orderId: "",
          reason: activeTab === "general" ? "General Inquiry" : "Wholesale / B2B Fleet Order",
          message: "",
          subscribe: true,
        });
      }, 5000);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F4F1ED] overflow-x-hidden select-none">
      {/* Top Navbar Clearance */}
      <div className="h-20 bg-[#F4F1ED]" />

      {/* ─── HERO SECTION (CREAM WITH FLOATING TECH ELEMENTS) ─── */}
      <div className="relative pt-12 pb-16 px-6 md:px-12 overflow-hidden">
        {/* Diagonal Tape Graphic Accent */}
        <div className="absolute top-[-100px] left-1/2 -translate-x-[20%] w-16 sm:w-24 h-[650px] bg-[#E06D2D]/20 -rotate-[35deg] pointer-events-none blur-[1px] transform origin-top" />

        {/* Floating Cyber / Tech Accents */}
        <div className="absolute top-12 left-10 w-12 h-12 bg-white/80 rounded-xl border border-black/10 shadow-lg flex items-center justify-center -rotate-12 animate-bounce duration-[4000ms] pointer-events-none">
          <Cpu className="text-[#E06D2D] w-6 h-6" />
        </div>
        <div className="absolute top-28 left-1/4 w-9 h-9 bg-black text-[#06B6D4] rounded-lg border border-cyan-500/40 shadow-md flex items-center justify-center rotate-45 animate-pulse pointer-events-none">
          <div className="w-3 h-3 rounded-full bg-[#06B6D4]" />
        </div>
        <div className="absolute top-16 right-16 w-14 h-14 bg-white/90 rounded-2xl border border-black/10 shadow-xl flex items-center justify-center rotate-12 animate-bounce duration-[5000ms] pointer-events-none">
          <Radio className="text-[#EF4444] w-7 h-7" />
        </div>
        <div className="absolute bottom-6 right-1/4 w-10 h-10 bg-black/90 text-[#10B981] rounded-xl border border-emerald-500/30 shadow-lg flex items-center justify-center -rotate-6 pointer-events-none">
          <ShieldCheck className="w-5 h-5" />
        </div>

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#E06D2D] text-black px-3.5 py-1 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-1 border border-black">
            <MessageSquare size={14} />
            <span>DIRECT TELEMETRY &amp; CUSTOMER SUPPORT</span>
          </div>

          <h1 className="font-bebas text-7xl sm:text-8xl md:text-9xl text-[#111111] tracking-tight leading-none">
            CONTACT &amp; SUPPORT
          </h1>

          <p className="font-mono text-black/70 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Need assistance with an existing order, payment verification, custom hardware calibration, or enterprise deployments? Our Pune engineering team is available 6 days a week.
          </p>
        </div>
      </div>

      {/* ─── WAVY TRANSITION INTO DARK CHALKBOARD FORM SECTION ─── */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── MAIN CONTACT SECTION (DARK CHALKBOARD) ─── */}
      <div className="bg-[#111111] text-[#F4F1ED] py-16 px-6 md:px-12 relative overflow-hidden">
        {/* Subtle background tech grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
          
          {/* ─── LEFT COLUMN: VERIFIED BUSINESS TELEMETRY & ADDRESSES ─── */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E06D2D] block mb-1">
                MERCHANT TELEMETRY
              </span>
              <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide leading-none">
                REACH OUR LABS
              </h2>
            </div>

            {/* Merchant Identity Pill */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 font-mono text-xs text-white/80">
              <span className="text-white/40 uppercase tracking-widest text-[9px] block font-bold mb-1">
                LEGAL ENTITY NAME
              </span>
              <p className="font-bold text-white text-sm">APOCALYPSE TECH LABS</p>
              <p className="text-[11px] text-[#E06D2D] mt-0.5">Proprietor: Archit Sali • Pune, MH, India</p>
            </div>

            <div className="space-y-5 font-mono text-xs">
              {/* CUSTOMER SUPPORT EMAIL */}
              <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-[#E06D2D]/20 border border-[#E06D2D]/40 flex items-center justify-center text-[#E06D2D] shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-white/40 uppercase tracking-widest text-[9px] block font-bold mb-0.5">
                    CUSTOMER SUPPORT EMAIL
                  </span>
                  <a
                    href="mailto:support@apocalypse.tech"
                    className="text-white hover:text-[#E06D2D] transition-colors font-bold text-sm block"
                  >
                    support@apocalypse.tech
                  </a>
                  <a
                    href="mailto:contact@apocalypse-tech.io"
                    className="text-white/60 hover:text-white transition-colors text-xs block mt-0.5"
                  >
                    contact@apocalypse-tech.io
                  </a>
                </div>
              </div>

              {/* PHONE / HELPLINE */}
              <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-[#22C55E]/20 border border-[#22C55E]/40 flex items-center justify-center text-[#22C55E] shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-white/40 uppercase tracking-widest text-[9px] block font-bold mb-0.5">
                    HELPLINE &amp; WHATSAPP
                  </span>
                  <a
                    href="tel:+919890144820"
                    className="text-white hover:text-[#22C55E] transition-colors font-bold text-sm block"
                  >
                    +91 98901 44820
                  </a>
                  <a
                    href="tel:+912067908324"
                    className="text-white/60 hover:text-white transition-colors text-xs block mt-0.5"
                  >
                    Landline: +91 (20) 6790-8324
                  </a>
                </div>
              </div>

              {/* OPERATING HOURS */}
              <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <span className="text-white/40 uppercase tracking-widest text-[9px] block font-bold mb-0.5">
                    OPERATING HOURS &amp; SLA
                  </span>
                  <p className="text-white font-bold text-xs">
                    Monday – Saturday: 09:30 AM – 07:00 PM IST
                  </p>
                  <p className="text-white/60 text-[11px] mt-0.5">
                    Average Response Time: Under 2 business hours
                  </p>
                </div>
              </div>

              {/* PHYSICAL ADDRESS */}
              <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-white/40 uppercase tracking-widest text-[9px] block font-bold mb-0.5">
                    REGISTERED &amp; OPERATING FACILITY
                  </span>
                  <p className="text-white font-bold text-xs leading-snug">
                    Plot No. 42, Rajiv Gandhi Infotech Park, Phase 1, Hinjawadi
                  </p>
                  <p className="text-white/70 text-[11px] mt-0.5">
                    Pune, Maharashtra — 411057, India
                  </p>
                </div>
              </div>

              {/* STATUTORY GRIEVANCE REDRESSAL (RBI & E-COMMERCE COMPLIANCE) */}
              <div className="bg-[#1a1a1a] border-2 border-black rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-2 text-[#E06D2D] font-bold text-[11px] uppercase mb-1">
                  <ShieldAlert size={14} />
                  <span>GRIEVANCE REDRESSAL OFFICER</span>
                </div>
                <p className="text-white/90 text-xs">
                  <span className="font-bold">Officer:</span> Archit Sali
                </p>
                <p className="text-white/70 text-[11px]">
                  <span className="font-bold">Email:</span> grievance@apocalypse.tech
                </p>
                <p className="text-white/70 text-[11px]">
                  <span className="font-bold">Address:</span> Hinjawadi Phase 1, Pune, MH 411057
                </p>
              </div>
            </div>
          </div>

          {/* ─── RIGHT COLUMN: INTERACTIVE SUPPORT & INQUIRY FORM ─── */}
          <div className="lg:col-span-7">
            <div className="bg-[#F4F1ED] text-black rounded-3xl p-6 sm:p-8 md:p-10 border-2 border-black shadow-[8px_8px_0px_0px_#111111] relative">
              {/* Top Tabs (General Inquiry vs Wholesale Inquiry) */}
              <div className="grid grid-cols-2 gap-2 bg-black/10 p-1.5 rounded-2xl mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("general");
                    setFormData((prev) => ({ ...prev, reason: "General Inquiry" }));
                  }}
                  className={`py-3 px-4 rounded-xl font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    activeTab === "general"
                      ? "bg-[#111111] text-white shadow-md"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  SUPPORT &amp; ORDERS
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("wholesale");
                    setFormData((prev) => ({ ...prev, reason: "Wholesale / B2B Fleet Order" }));
                  }}
                  className={`py-3 px-4 rounded-xl font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    activeTab === "wholesale"
                      ? "bg-[#111111] text-white shadow-md"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  ENTERPRISE &amp; B2B
                </button>
              </div>

              {/* Submitted Confirmation State */}
              {submitted ? (
                <div className="py-12 px-6 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-[#22C55E] text-black flex items-center justify-center mx-auto shadow-lg">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h3 className="font-bebas text-4xl sm:text-5xl text-black">
                    TICKET REGISTERED &amp; QUEUED
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-black/70 max-w-md mx-auto">
                    Your transmission has been assigned to our Pune customer support queue. We will contact you via email/phone within 2 business hours.
                  </p>
                  <div className="font-mono text-xs font-bold text-[#E06D2D] bg-black/5 p-3 rounded-xl border border-black/10 inline-block">
                    TICKET #APX-SUPPORT-{Math.floor(100000 + Math.random() * 900000)}
                  </div>
                </div>
              ) : (
                /* Contact Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/60 mb-1">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Archit Sali"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-white border-2 border-black/20 rounded-xl px-4 py-3 font-mono text-xs sm:text-sm text-black outline-none focus:border-[#E06D2D]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/60 mb-1">
                        PHONE / WHATSAPP *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98901 44820"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-white border-2 border-black/20 rounded-xl px-4 py-3 font-mono text-xs sm:text-sm text-black outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  {/* Email & Order ID */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/60 mb-1">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="operative@domain.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-white border-2 border-black/20 rounded-xl px-4 py-3 font-mono text-xs sm:text-sm text-black outline-none focus:border-[#E06D2D]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/60 mb-1">
                        ORDER ID (OPTIONAL)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. APX-91482"
                        value={formData.orderId}
                        onChange={(e) =>
                          setFormData({ ...formData, orderId: e.target.value })
                        }
                        className="w-full bg-white border-2 border-black/20 rounded-xl px-4 py-3 font-mono text-xs sm:text-sm text-black outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  {/* Reason Dropdown */}
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/60 mb-1">
                      INQUIRY SUBJECT *
                    </label>
                    <select
                      value={formData.reason}
                      onChange={(e) =>
                        setFormData({ ...formData, reason: e.target.value })
                      }
                      className="w-full bg-white border-2 border-black/20 rounded-xl px-4 py-3 font-mono text-xs sm:text-sm text-black outline-none focus:border-[#E06D2D] cursor-pointer"
                    >
                      {activeTab === "general" ? (
                        <>
                          <option>Order Status &amp; Tracking Assistance</option>
                          <option>Payment &amp; Razorpay Checkout Verification</option>
                          <option>Warranty &amp; Replacement Claim</option>
                          <option>Technical Hardware Calibration</option>
                          <option>Returns &amp; Refund Assistance</option>
                          <option>General Customer Support</option>
                        </>
                      ) : (
                        <>
                          <option>Enterprise Fleet Order (10+ Units)</option>
                          <option>B2B Hardware Distribution in India</option>
                          <option>Custom Esports Squad Procurement</option>
                          <option>Institutional / Lab Bulk Purchase</option>
                        </>
                      )}
                    </select>
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/60 mb-1">
                      MESSAGE / DETAILS *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Please share your query or order details..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-white border-2 border-black/20 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-black outline-none focus:border-[#E06D2D] resize-none"
                    />
                  </div>

                  {/* Policy Compliance Badges */}
                  <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-[10px] text-black/60">
                    <Link href="/policies/terms" className="hover:text-black underline">Terms</Link>
                    <span>•</span>
                    <Link href="/policies/privacy" className="hover:text-black underline">Privacy</Link>
                    <span>•</span>
                    <Link href="/policies/refund" className="hover:text-black underline">Refund &amp; Cancellation</Link>
                    <span>•</span>
                    <Link href="/policies/shipping" className="hover:text-black underline">Shipping Policy</Link>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    suppressHydrationWarning
                    className="w-full py-4 px-6 rounded-2xl bg-[#E06D2D] hover:bg-[#c95c20] text-black font-bebas text-2xl tracking-wider transition-all shadow-[4px_4px_0px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 mt-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>TRANSMITTING...</span>
                      </>
                    ) : (
                      <>
                        <span>DISPATCH SUPPORT TRANSMISSION</span>
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* ─── BOTTOM WAVY TRANSITION BACK OUT TO CREAM ─── */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />

      <div className="h-12 bg-[#F4F1ED]" />
    </div>
  );
}
