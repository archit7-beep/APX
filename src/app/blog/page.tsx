"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, BlogPost } from "@/data/blogs";
import WavyDivider from "@/components/WavyDivider";
import TechRevolutionSection from "@/components/TechRevolutionSection";
import { Cpu, Radio, ShieldCheck, Clock, User } from "lucide-react";

export default function BlogListPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = [
    "ALL",
    "FIRMWARE TELEMETRY",
    "R&D PROTOTYPES",
    "HARDWARE ARCHITECTURE",
    "ACOUSTIC ENGINEERING",
  ];

  const filteredPosts =
    activeCategory === "ALL"
      ? blogPosts
      : blogPosts.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#F4F1ED] overflow-x-hidden select-none">
      {/* Top Navbar Clearance */}
      <div className="h-20 bg-[#F4F1ED]" />

      {/* ─── HERO HEADER (CREAM WITH FLOATING TECH ELEMENTS & DIAGONAL TAPE) ─── */}
      <div className="relative pt-12 pb-16 px-6 md:px-12 overflow-hidden">
        {/* Diagonal Copper Tape Accent (Matching Screenshot) */}
        <div className="absolute top-[-100px] left-1/2 -translate-x-[20%] w-16 sm:w-24 h-[650px] bg-[#E06D2D]/20 -rotate-[35deg] pointer-events-none blur-[1px] transform origin-top" />

        {/* Floating Tech Elements */}
        <div className="absolute top-10 left-12 w-11 h-11 bg-white/80 rounded-xl border border-black/10 shadow-lg flex items-center justify-center -rotate-12 pointer-events-none">
          <Cpu className="text-[#E06D2D] w-5 h-5" />
        </div>
        <div className="absolute top-24 left-1/4 w-8 h-8 bg-black text-[#06B6D4] rounded-lg border border-cyan-500/40 shadow-md flex items-center justify-center rotate-45 pointer-events-none">
          <div className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]" />
        </div>
        <div className="absolute top-14 right-16 w-12 h-12 bg-white/90 rounded-2xl border border-black/10 shadow-xl flex items-center justify-center rotate-12 pointer-events-none">
          <Radio className="text-[#EF4444] w-6 h-6" />
        </div>
        <div className="absolute bottom-6 right-1/4 w-9 h-9 bg-black/90 text-[#10B981] rounded-xl border border-emerald-500/30 shadow-lg flex items-center justify-center -rotate-6 pointer-events-none">
          <ShieldCheck className="w-4 h-4" />
        </div>

        {/* Header Text */}
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-3">
          <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#E06D2D] block">
            BLOG POSTS
          </span>

          <h1 className="font-bebas text-7xl sm:text-8xl md:text-9xl text-[#111111] tracking-tight leading-none">
            THE JOURNAL
          </h1>

          <p className="font-mono text-black/70 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Hardware blueprints, firmware telemetry, teardowns, and the engineering behind the apocalypse. Built in Pune, India.
          </p>
        </div>
      </div>

      {/* ─── WAVY TRANSITION INTO DARK CHALKBOARD ARTICLES ─── */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── MAIN BLOGS SECTION (DARK CHALKBOARD) ─── */}
      <div className="bg-[#111111] text-[#F4F1ED] py-14 px-6 md:px-12 relative overflow-hidden">
        {/* Subtle background tech grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-[1360px] mx-auto relative z-10 space-y-16">
          {/* ═══════════════════════════════════════════════════════════
              1. POPULAR ARTICLES (Matching Screenshot Proportions)
          ═══════════════════════════════════════════════════════════ */}
          <div className="space-y-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#E06D2D]">
              POPULAR ARTICLES
            </h2>

            {/* Compact 3-Card Grid Matching User Reference Screenshot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.slice(0, 3).map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group rounded-3xl bg-[#F4F1ED] text-black p-3.5 sm:p-4 border-2 border-black/15 shadow-xl flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1.5"
                >
                  <div className="space-y-3.5">
                    {/* Inner Rounded Image matching screenshot */}
                    <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden bg-black/10 border border-black/10">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>

                    {/* Featured Pill */}
                    <div className="inline-block px-3 py-0.5 rounded-full border border-black bg-white font-mono text-[9px] font-bold uppercase tracking-wider text-black">
                      FEATURED
                    </div>

                    {/* Title */}
                    <h3 className="font-bebas text-xl sm:text-2xl text-black leading-snug tracking-tight group-hover:text-[#E06D2D] transition-colors line-clamp-3">
                      {post.title}
                    </h3>

                    {/* Date & Author */}
                    <div className="font-mono text-[10px] text-black/50 font-bold uppercase tracking-widest">
                      {post.date} • BY {post.author}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════
              2. ALL POSTS (Matching Screenshot)
          ═══════════════════════════════════════════════════════════ */}
          <div className="space-y-6 pt-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#E06D2D]">
                ALL POSTS
              </h3>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg border transition-all cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[#E06D2D] text-black border-[#E06D2D]"
                        : "bg-white/5 text-white/70 border-white/15 hover:border-white/40"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* All Posts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group rounded-3xl bg-[#F4F1ED] text-black p-3.5 sm:p-4 border-2 border-black/15 shadow-xl flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1.5"
                >
                  <div className="space-y-3.5">
                    {/* Inner Rounded Image */}
                    <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden bg-black/10 border border-black/10">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>

                    {/* Category Pill */}
                    <div className="inline-block px-3 py-0.5 rounded-full border border-black bg-white font-mono text-[9px] font-bold uppercase tracking-wider text-black">
                      {post.category}
                    </div>

                    {/* Title */}
                    <h3 className="font-bebas text-xl sm:text-2xl text-black leading-snug tracking-tight group-hover:text-[#E06D2D] transition-colors line-clamp-3">
                      {post.title}
                    </h3>

                    {/* Date & Author */}
                    <div className="font-mono text-[10px] text-black/50 font-bold uppercase tracking-widest">
                      {post.date} • BY {post.author}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── BOTTOM WAVY TRANSITION ─── */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />

      {/* ─── INTERACTIVE FALLING PARTICLES SECTION (Before Footer) ─── */}
      <TechRevolutionSection />
    </div>
  );
}
