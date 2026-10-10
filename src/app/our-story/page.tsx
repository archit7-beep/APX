"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import WavyDivider from "@/components/WavyDivider";

const timeline = [
  { year: "PRE-2020", title: "The Hackerspace Years", body: "Two hardware engineers, fed up with planned obsolescence and closed ecosystems, start debugging microcontrollers in a Pune maker lounge." },
  { year: "2020", title: "The Global Shortage", body: "Supply chains collapse. The team bets everything on Apocalypse Tech: mil-spec, fully repairable, small-batch hardware." },
  { year: "2021", title: "First SMT Production Run", body: "Lab 01 opens in Pune with a custom surface-mount line and audio acoustic tuning chamber. The first 500 mechanical keyboards and headsets sell out in 48 hours." },
  { year: "2023", title: "Hinjawadi Cleanroom", body: "Expanded to an ISO Class 6 cleanroom in Hinjawadi, Pune with 5-axis CNC unibody milling and an open community repair bench." },
  { year: "2024+", title: "Now & The Future", body: "Tens of thousands of transparent glyph peripherals deployed across India and globally. Built for those who refuse to settle." },
];

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-[#F4F1ED] select-none">
      {/* Top spacing */}
      <div className="h-20 bg-[#F4F1ED]" />

      {/* Hero Header */}
      <div className="relative h-[65vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1600&auto=format&fit=crop"
          alt="Cleanroom Engineering Team"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.p
            className="font-mono text-xs uppercase tracking-widest text-[#E06D2D] mb-3 font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            — EST. 2020 • PUNE, INDIA
          </motion.p>
          <motion.h1
            className="font-bebas text-7xl md:text-[9rem] text-white leading-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            OUR STORY
          </motion.h1>
          <motion.p
            className="font-mono text-white/70 text-xs sm:text-sm mt-4 max-w-xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Transparent engineering. Mil-spec durability. Zero planned obsolescence.
          </motion.p>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="bg-[#E06D2D] border-y-4 border-black py-14 px-6 md:px-12 text-center shadow-lg">
        <p className="font-bebas text-4xl sm:text-5xl md:text-6xl text-black max-w-5xl mx-auto leading-tight">
          &quot;WE ENGINEER HARDWARE LIKE WE&apos;RE GOING TO USE IT OURSELVES. BECAUSE WE ARE.&quot;
        </p>
      </div>

      {/* Timeline Journey */}
      <div className="max-w-[960px] mx-auto px-6 md:px-12 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] mb-3 font-bold">— The Blueprint</p>
        <h2 className="font-bebas text-6xl text-black mb-16 leading-none">HOW WE GOT HERE</h2>

        <div className="relative">
          <div className="absolute left-[80px] top-0 bottom-0 w-0.5 bg-black/20" />
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              className="flex gap-8 mb-14"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="shrink-0 w-[80px] text-right">
                <span className="font-bebas text-2xl text-[#E06D2D] block leading-none">{item.year}</span>
              </div>
              <div className="relative shrink-0">
                <div className="w-5 h-5 rounded-full bg-[#E06D2D] border-2 border-black mt-1 shadow-sm" />
              </div>
              <div className="flex-1 pb-4">
                <h3 className="font-bebas text-3xl text-black mb-2 leading-none">{item.title}</h3>
                <p className="font-dm-mono text-xs sm:text-sm text-gray-700 leading-relaxed">{item.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Top Wavy Edge for Bottom CTA */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* CTA */}
      <div className="bg-[#111111] py-24 px-6 md:px-12 text-center select-none">
        <h2 className="font-bebas text-5xl sm:text-7xl text-white mb-6 leading-none">
          READY TO JOIN THE<br />
          <span className="text-[#E06D2D]">APOCALYPSE?</span>
        </h2>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-[#E06D2D] text-black font-bebas text-2xl tracking-widest px-10 py-5 border-2 border-black rounded-2xl neo-shadow-white btn-neo-hover"
        >
          ACQUIRE ARSENAL →
        </Link>
      </div>
    </div>
  );
}
