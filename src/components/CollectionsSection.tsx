"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const collections = [
  {
    title: "HEADSETS &\nAUDIO",
    description: "Surround yourself with sound that matters.",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop",
    href: "/shop?category=Audio",
    accent: "#E06D2D",
    count: "12 Products",
  },
  {
    title: "PERIPHERALS\n& INPUT",
    description: "Control your world with precision instruments.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop",
    href: "/shop?category=Peripherals",
    accent: "#27A1DD",
    count: "18 Products",
  },
  {
    title: "DISPLAYS &\nMONITORS",
    description: "See the world in 4K clarity.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a573d5f5ea?q=80&w=800&auto=format&fit=crop",
    href: "/shop?category=Displays",
    accent: "#22C55E",
    count: "7 Products",
  },
];

export default function CollectionsSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smoothY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const y1 = useTransform(smoothY, [0, 1], [-40, 40]);
  const y2 = useTransform(smoothY, [0, 1], [40, -40]);
  const y3 = useTransform(smoothY, [0, 1], [-20, 20]);

  const yValues = [y1, y2, y3];

  return (
    <section ref={ref} className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
      {/* Section Header */}
      <motion.div
        className="mb-16 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[#E06D2D] mb-3">— Collections</p>
        <h2 className="font-bebas text-6xl md:text-8xl text-black leading-none">
          CHOOSE YOUR<br />
          <span className="text-[#E06D2D]">WEAPON</span>
        </h2>
      </motion.div>

      {/* Collection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((col, i) => (
          <motion.div
            key={i}
            style={{ y: yValues[i] }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
          >
            <Link href={col.href} className="group block relative h-[500px] rounded-2xl overflow-hidden border-2 border-black neo-shadow hover:shadow-[8px_8px_0px_0px_#111] transition-all duration-200">
              {/* Image */}
              <Image
                src={col.image}
                alt={col.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                {/* Top: count badge */}
                <div
                  className="self-start px-3 py-1 text-white text-[10px] font-mono font-bold uppercase tracking-widest rounded-full border border-white/30"
                  style={{ background: col.accent + "cc" }}
                >
                  {col.count}
                </div>

                {/* Bottom: text */}
                <div>
                  <h3
                    className="font-bebas text-5xl text-white leading-none whitespace-pre-line mb-3 group-hover:text-[var(--accent)] transition-colors"
                    style={{ "--accent": col.accent } as React.CSSProperties}
                  >
                    {col.title}
                  </h3>
                  <p className="font-mono text-white/70 text-sm mb-4 leading-relaxed">{col.description}</p>
                  <div
                    className="inline-flex items-center gap-2 text-white font-mono font-bold uppercase tracking-widest text-xs px-5 py-2.5 rounded-xl border-2 border-white/40 group-hover:border-white transition-colors"
                    style={{ background: col.accent }}
                  >
                    Shop Now →
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
