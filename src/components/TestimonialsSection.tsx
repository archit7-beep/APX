"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import WavyDivider from "./WavyDivider";

const reviewData = [
  {
    quote: "Replaced my entire audio setup with the Apocalypse Ear Ultra and DAC. The transparent industrial design looks like it fell out of 2049, and the 0.1ms latency is unbeatable.",
    author: "ADITYA K. // LEAD HARDWARE ENGINEER",
    verified: true,
  },
  {
    quote: "I visited their Pune makerspace in Hinjawadi and tested the Mech 65 HE in person. The magnetic rapid trigger completely changed my competitive tracking in FPS titles.",
    author: "KAVYA S. // ESPORTS PRO",
    verified: true,
  },
  {
    quote: "The Nothing-inspired exposed transparent aesthetics paired with rugged mil-spec armor build quality is something nobody else in the tech industry is doing right now.",
    author: "VIKRAM M. // CREATIVE DIRECTOR",
    verified: true,
  },
  {
    quote: "Small-batch precision assembled in Pune, India. No corporate bloatware, zero planned obsolescence, right-to-repair friendly. The end of bad tech.",
    author: "BHAVNA R. // SYSTEMS ARCHITECT",
    verified: true,
  },
  {
    quote: "The acoustic tuning and raw sensor accuracy blew away every corporate peripheral on the market. Real engineers, real quality.",
    author: "ROHAN D. // DSP AUDIO PRODUCER",
    verified: true,
  },
];

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      {/* Top Wavy Edge */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      <section className="bg-[#111111] text-white pt-16 pb-24 overflow-hidden select-none">
        <div className="max-w-[1550px] mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] font-bold mb-2">
              BENCHMARKS // REVIEWS
            </p>
            <h2 className="font-bebas text-6xl md:text-8xl text-white tracking-wide leading-none">
              TESTED AND APPROVED
            </h2>
          </div>

          {/* Scrollable Reviews Cards */}
          <div
            ref={containerRef}
            className="flex gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory"
            style={{ scrollbarWidth: "none" }}
          >
            {reviewData.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="shrink-0 w-[310px] sm:w-[360px] md:w-[410px] bg-[#F4F1ED] text-black rounded-[2rem] p-8 border-2 border-black neo-shadow-lg flex flex-col justify-between snap-start"
              >
                <div>
                  {/* 5 Solid Orange Stars */}
                  <div className="flex gap-1.5 mb-6">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={18}
                        fill="#E06D2D"
                        strokeWidth={0}
                        className="text-[#E06D2D]"
                      />
                    ))}
                  </div>

                  {/* Monospace Review Quote */}
                  <p className="font-dm-mono text-xs md:text-sm leading-relaxed text-black/85 mb-8">
                    &quot;{review.quote}&quot;
                  </p>
                </div>

                {/* Author */}
                <div className="font-mono text-xs font-bold tracking-widest uppercase border-t border-black/10 pt-4">
                  {review.author}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA with Hand-drawn Style Underline */}
          <div className="text-center mt-12 flex flex-col items-center">
            <div className="relative inline-block">
              <span className="font-mono font-bold text-sm md:text-base tracking-[0.18em] uppercase text-white/95">
                AND PLENTY OF OTHERS SAY THE SAME THING
              </span>
              {/* Hand-Drawn Orange Wave Underline */}
              <svg
                viewBox="0 0 350 20"
                className="w-full h-3.5 mt-1 text-[#E06D2D]"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 14 C60 4 120 18 180 8 C240 -2 300 16 347 10"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Wavy Edge */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />
    </div>
  );
}
