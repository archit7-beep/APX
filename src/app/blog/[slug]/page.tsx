"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { blogPosts, BlogPost } from "@/data/blogs";
import WavyDivider from "@/components/WavyDivider";
import TechRevolutionSection from "@/components/TechRevolutionSection";
import { ArrowLeft, Clock, Calendar, User, Share2, Tag, ChevronRight, Cpu } from "lucide-react";

export default function BlogPostReaderPage() {
  const params = useParams();
  const slugStr = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const post = blogPosts.find((p) => p.slug === slugStr);

  if (!post) {
    return notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#F4F1ED] overflow-x-hidden select-none">
      {/* Top Navbar Clearance */}
      <div className="h-20 bg-[#F4F1ED]" />

      {/* ─── BREADCRUMB & BACK NAVIGATION ─── */}
      <div className="max-w-4xl mx-auto px-6 pt-8 pb-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black/60 hover:text-black hover:-translate-x-1 transition-all"
        >
          <ArrowLeft size={16} />
          <span>BACK TO JOURNAL</span>
        </Link>
      </div>

      {/* ─── ARTICLE HEADER HERO ─── */}
      <div className="max-w-4xl mx-auto px-6 pb-12 space-y-6">
        {/* Category & Read Time Pills */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-[#111111] text-[#E06D2D] font-mono text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-black shadow-sm">
            {post.category}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-xs text-black/60 font-bold">
            <Clock size={14} />
            <span>{post.readTime}</span>
          </span>
          <span className="text-black/30">•</span>
          <span className="flex items-center gap-1.5 font-mono text-xs text-black/60 font-bold">
            <Calendar size={14} />
            <span>{post.date}</span>
          </span>
        </div>

        {/* Title */}
        <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-[#111111] leading-none tracking-tight">
          {post.title}
        </h1>

        {/* Author Metadata Box */}
        <div className="flex items-center justify-between border-y-2 border-black/10 py-4 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#E06D2D] text-black font-mono font-bold flex items-center justify-center border-2 border-black">
              <User size={20} />
            </div>
            <div>
              <div className="font-mono text-xs font-bold text-black uppercase tracking-wider">
                {post.author}
              </div>
              <div className="font-mono text-[11px] text-black/60">
                {post.authorRole}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: post.title, url: window.location.href });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied to clipboard!");
                }
              }}
              className="p-2.5 rounded-xl border border-black/20 bg-white hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center gap-2 font-mono text-xs font-bold"
            >
              <Share2 size={15} />
              <span>SHARE</span>
            </button>
          </div>
        </div>

        {/* Hero Cover Image */}
        <div className="relative h-[340px] sm:h-[460px] w-full rounded-3xl overflow-hidden border-2 border-black shadow-[8px_8px_0px_0px_#111111]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>
      </div>

      {/* ─── WAVY TRANSITION INTO DARK ARTICLE READING CANVAS ─── */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── ARTICLE BODY (DARK CHALKBOARD WITH CLEAN TECHNICAL TYPOGRAPHY) ─── */}
      <div className="bg-[#111111] text-[#F4F1ED] py-16 px-6 md:px-12 relative">
        <div className="max-w-3xl mx-auto relative z-10 space-y-8">
          {/* Excerpt Lead Box */}
          <div className="p-6 rounded-2xl bg-white/5 border border-[#E06D2D]/30 shadow-inner">
            <p className="font-mono text-sm sm:text-base text-white/90 leading-relaxed italic">
              &ldquo;{post.excerpt}&rdquo;
            </p>
          </div>

          {/* Formatted Article Body */}
          <div className="prose prose-invert max-w-none font-mono text-xs sm:text-sm text-white/80 space-y-6 leading-relaxed">
            {post.content.split("\n\n").map((block, idx) => {
              if (block.startsWith("### ")) {
                return (
                  <h3
                    key={idx}
                    className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mt-8 mb-3 pt-4 border-t border-white/10"
                  >
                    {block.replace("### ", "")}
                  </h3>
                );
              }
              if (block.startsWith("- ")) {
                const items = block.split("\n- ");
                return (
                  <ul key={idx} className="space-y-2.5 my-4 pl-4 border-l-2 border-[#E06D2D]">
                    {items.map((it, itemIdx) => (
                      <li key={itemIdx} className="text-white/90">
                        {it.replace("- ", "")}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.startsWith("1. ") || block.startsWith("2. ")) {
                return (
                  <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2 my-4">
                    <p className="text-white font-bold">{block}</p>
                  </div>
                );
              }
              if (block.trim() === "---") {
                return <hr key={idx} className="border-white/15 my-8" />;
              }
              return <p key={idx} className="leading-relaxed">{block}</p>;
            })}
          </div>

          {/* Tags */}
          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-white/50 font-bold uppercase tracking-wider mr-2 flex items-center gap-1.5">
              <Tag size={14} />
              TAGS:
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] font-bold px-3 py-1 bg-white/10 text-[#E06D2D] rounded-full border border-white/15"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Related Articles Box */}
          <div className="pt-12 border-t border-white/15 space-y-6">
            <h4 className="font-bebas text-3xl text-white tracking-wide">
              MORE FIELD BLUEPRINTS
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="p-4 rounded-2xl bg-black/40 border border-white/10 hover:border-[#E06D2D] transition-colors flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] font-bold text-[#E06D2D] uppercase tracking-wider">
                      {rel.category}
                    </span>
                    <h5 className="font-bebas text-xl text-white group-hover:text-[#E06D2D] transition-colors leading-tight">
                      {rel.title}
                    </h5>
                  </div>
                  <div className="font-mono text-[10px] font-bold text-white/50 pt-3 flex items-center justify-between">
                    <span>{rel.readTime}</span>
                    <ChevronRight size={14} />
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
