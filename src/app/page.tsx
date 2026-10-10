"use client";

import React from "react";
import HeroSection from "@/components/HeroSection";
import MarqueeBanner from "@/components/MarqueeBanner";
import WhySection from "@/components/WhySection";
import SpotlightBestSellers from "@/components/SpotlightBestSellers";
import FeaturedProducts from "@/components/FeaturedProducts";
import ConspiracyTimeline from "@/components/ConspiracyTimeline";
import TestimonialsSection from "@/components/TestimonialsSection";
import TechRevolutionSection from "@/components/TechRevolutionSection";
import NewsletterSection from "@/components/NewsletterSection";

export default function Home() {
  return (
    <>
      {/* 1. HERO SECTION (Screenshot 1: Distressed Typography, Duo-tone Floating Icons, 3D Pouch Carousel) */}
      <HeroSection />

      {/* 2. INFINITE MARQUEE TICKER (Dark) */}
      <MarqueeBanner
        bg="#111111"
        text="#F4F1ED"
        items={[
          "SMALL-BATCH ELECTRONICS",
          "CRAFTED FOR PERFORMANCE",
          "APOCALYPSE TECH",
          "BUILT TO OUTLAST",
          "NO COMPROMISE",
          "THE END OF BAD TECH",
          "FREE SHIPPING OVER ₹1,999",
          "★★★★★ 4.9 RATED",
        ]}
      />

      {/* 3. WHAT SETS US APART (Screenshot 3: 6 Neon Outline Cards) */}
      <WhySection />

      {/* 4. BEST SELLERS SPOTLIGHT (Screenshot 4: Blue Halftone Spotlight & Tilted Stickers) */}
      <SpotlightBestSellers />

      {/* 5. INFINITE MARQUEE TICKER (Orange Reversed) */}
      <MarqueeBanner
        bg="#E06D2D"
        text="#111111"
        reverse
        items={[
          "RAW SILICON",
          "ZERO PLANNED OBSOLESCENCE",
          "MIL-SPEC GRADE",
          "HOT-SWAP ARCHITECTURE",
          "CRAFTED IN PUNE, INDIA",
          "RIGHT TO REPAIR",
        ]}
      />

      {/* 6. FULL ARSENAL PRODUCT GRID */}
      <FeaturedProducts />

      {/* 7. CONSPIRACY ORIGIN STORY TIMELINE (Screenshot 5: Newspaper Clippings & Polaroid Cards) */}
      <ConspiracyTimeline />

      {/* 8. TESTED AND APPROVED REVIEWS (Screenshot 2: Wavy Transition & Orange Star Cards) */}
      <TestimonialsSection />

      {/* 9. READY FOR THE TECH REVOLUTION? (Physics Gravity Falling & Disturbing Matrix Chips) */}
      <TechRevolutionSection />

      {/* 10. NEWSLETTER CALLOUT */}
      <NewsletterSection />
    </>
  );
}
