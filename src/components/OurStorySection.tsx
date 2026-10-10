"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function OurStorySection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const stats = [
    { value: "2024", label: "Founded" },
    { value: "50K+", label: "Units Sold" },
    { value: "4.9★", label: "Avg Rating" },
    { value: "100%", label: "Satisfaction" },
  ];

  return (
    <section ref={ref} className="py-24 bg-[#F4F1ED] overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Image with parallax */}
          <motion.div
            style={{ y: imageY }}
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative h-[600px] rounded-2xl overflow-hidden border-4 border-black neo-shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop"
                alt="Our team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-[#E06D2D] border-2 border-black rounded-xl p-5 neo-shadow max-w-[200px]"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="font-bebas text-white text-4xl leading-none">100%</div>
              <div className="font-mono text-white/80 text-xs mt-1 leading-tight uppercase tracking-wider">
                Family Owned & Operated
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Story text */}
          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#E06D2D] mb-3">— Our Story</p>
              <h2 className="font-bebas text-6xl md:text-7xl text-black leading-none mb-6">
                WE GOT TIRED<br />
                OF BORING TECH
              </h2>
              <div className="space-y-4 font-mono text-sm text-gray-600 leading-relaxed">
                <p>
                  Apocalypse Tech was born out of frustration. We were done with overpriced, underperforming gadgets from companies that didn't care about the people using them.
                </p>
                <p>
                  So we built our own. Every product we carry is carefully selected, tested by real people, and shipped with the kind of care that big corporations have forgotten.
                </p>
                <p>
                  We're a small-batch, family-run operation. We know our customers by name. And we build every product like we're going to use it ourselves — because we are.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  className="bg-white border-2 border-black rounded-xl p-4 text-center neo-shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className="font-bebas text-3xl text-[#E06D2D]">{s.value}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-gray-500 mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>

            <Link
              href="/our-story"
              className="self-start inline-flex items-center gap-2 bg-[#111111] text-white font-mono font-bold uppercase tracking-widest px-8 py-4 border-2 border-black rounded-xl neo-shadow btn-neo-hover text-sm"
            >
              Read Our Story →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
