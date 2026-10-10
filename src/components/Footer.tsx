"use client";

import React from "react";
import Link from "next/link";
import WavyDivider from "./WavyDivider";

export default function Footer() {
  return (
    <footer className="relative bg-[#F4F1ED] select-none">
      {/* ─── TOP WAVY SILHOUETTE EDGE ─── */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* ─── MAIN FOOTER CONTENT (CHALKBOARD DARK) ─── */}
      <div className="bg-[#111111] text-[#F4F1ED] pt-8 pb-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1550px] mx-auto">
          {/* 4-Column Grid matching Screenshot 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
            
            {/* Column 1: Brand & Manifesto */}
            <div className="flex flex-col items-start">
              <h3 className="font-bebas text-3xl md:text-4xl text-[#F4F1ED] tracking-wider leading-none">
                APOCALYPSE TECH
              </h3>
              <p className="font-marker text-[#E06D2D] text-sm md:text-base tracking-wide mt-2 mb-4 font-bold">
                EST. 2024 • PUNE, INDIA
              </p>
              <p className="font-mono text-xs md:text-sm text-white/60 leading-relaxed max-w-sm">
                Family-owned. Obsessively engineered. Mil-spec certified. The apocalypse isn&apos;t doom, it&apos;s the end of bad tech.
              </p>
            </div>

            {/* Column 2: SHOP Links */}
            <div>
              <h4 className="font-mono text-xs md:text-sm font-bold tracking-[0.25em] text-[#E06D2D] uppercase mb-4">
                SHOP
              </h4>
              <ul className="space-y-3 font-mono text-xs md:text-sm text-white/70">
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    All Tech
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=AUDIO" className="hover:text-white transition-colors">
                    Best Sellers
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Hardware Bundles
                  </Link>
                </li>
                <li>
                  <Link href="/quiz" className="hover:text-white transition-colors text-[#E06D2D] font-bold">
                    Hardware Diagnostic Matcher
                  </Link>
                </li>
                <li>
                  <Link href="/gift-cards" className="hover:text-white transition-colors">
                    Gift Cards
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=PERIPHERALS" className="hover:text-white transition-colors">
                    Accessories
                  </Link>
                </li>
                <li>
                  <Link href="/warranty" className="hover:text-white transition-colors">
                    Warranty &amp; Support
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: INFO Links */}
            <div>
              <h4 className="font-mono text-xs md:text-sm font-bold tracking-[0.25em] text-[#E06D2D] uppercase mb-4">
                INFO
              </h4>
              <ul className="space-y-3 font-mono text-xs md:text-sm text-white/70">
                <li>
                  <Link href="/account" className="hover:text-white transition-colors text-[#E06D2D] font-bold">
                    Operative Account &amp; Orders
                  </Link>
                </li>
                <li>
                  <Link href="/our-story" className="hover:text-white transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/labs" className="hover:text-white transition-colors">
                    Cleanrooms &amp; Labs
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    Telemetry Changelog &amp; Journal
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Engineers
                  </Link>
                </li>
                <li>
                  <Link href="/enterprise" className="hover:text-white transition-colors">
                    Enterprise Supply
                  </Link>
                </li>
                <li>
                  <Link href="/hardware-program" className="hover:text-white transition-colors">
                    Hardware Program
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: POLICIES Links */}
            <div>
              <h4 className="font-mono text-xs md:text-sm font-bold tracking-[0.25em] text-[#E06D2D] uppercase mb-4">
                POLICIES
              </h4>
              <ul className="space-y-3 font-mono text-xs md:text-sm text-white/70">
                <li>
                  <Link href="/policies/refund" className="hover:text-white transition-colors">
                    Refund &amp; Repair Policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies/terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/policies/shipping" className="hover:text-white transition-colors">
                    Global Shipping Policy
                  </Link>
                </li>
              </ul>
            </div>

          </div>

          {/* ─── BOTTOM COPYRIGHT & AUTHOR CREDITS BAR ─── */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="font-mono text-[11px] text-white/40 tracking-wider uppercase">
                © 2026 APOCALYPSE TECH LABS
              </span>
              <span className="font-mono text-xs text-white/60">
                Website by{" "}
                <a
                  href="https://www.linkedin.com/in/archit-sali/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E06D2D] hover:text-white font-bold tracking-wide transition-colors underline underline-offset-2 cursor-pointer"
                >
                  ARCHIT SALI
                </a>
              </span>
            </div>

            {/* Social Icons matching Screenshot 1 */}
            <div className="flex items-center gap-5 text-white/60">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-white transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-white transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="hover:text-white transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
