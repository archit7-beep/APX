"use client";

import { motion } from "framer-motion";
import { Truck, RotateCcw, Shield, Headphones } from "lucide-react";

const perks = [
  {
    icon: Truck,
    title: "FREE SHIPPING",
    desc: "On all orders over ₹1,999 across India. Fast, tracked delivery right to your door.",
    color: "#27A1DD",
  },
  {
    icon: RotateCcw,
    title: "30-DAY RETURNS",
    desc: "Not feeling it? No problem. Free returns on everything, no questions asked.",
    color: "#22C55E",
  },
  {
    icon: Shield,
    title: "2-YEAR WARRANTY",
    desc: "Every product is backed by our comprehensive 2-year warranty guarantee.",
    color: "#9333EA",
  },
  {
    icon: Headphones,
    title: "REAL SUPPORT",
    desc: "Talk to a real human. Our team is available 7 days a week for any issue.",
    color: "#E06D2D",
  },
];

export default function PerksSection() {
  return (
    <section className="py-20 px-6 md:px-12 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {perks.map((perk, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white border-2 border-black rounded-2xl p-6 neo-shadow hover:shadow-[6px_6px_0px_0px_#111] transition-all duration-200 hover:-translate-y-1"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border-2 border-black transition-transform group-hover:scale-110 duration-200"
              style={{ background: perk.color }}
            >
              <perk.icon size={22} color="white" strokeWidth={2.5} />
            </div>
            <h3 className="font-bebas text-xl tracking-wider mb-2">{perk.title}</h3>
            <p className="font-mono text-xs text-gray-500 leading-relaxed">{perk.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
