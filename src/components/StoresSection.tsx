"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, ArrowRight } from "lucide-react";
import Image from "next/image";

const stores = [
  {
    name: "Apocalypse Tech — Hinjawadi Cleanroom",
    address: "Plot 42, Hinjawadi Infotech Park, Phase 1, Pune, MH 411057",
    hours: "Mon–Sat 9AM–9PM · Sun 10AM–7PM IST",
    phone: "+91 (20) 6790-8324",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop",
    tag: "FLAGSHIP FOUNDRY",
  },
  {
    name: "Apocalypse Tech — Koregaon Park Hub",
    address: "Lane 6, Koregaon Park, North Main Road, Pune, MH 411001",
    hours: "Mon–Fri 8AM–8PM · Sat–Sun 10AM–6PM IST",
    phone: "+91 (20) 6790-8325",
    image: "https://images.unsplash.com/photo-1604754742629-3e5728249d73?q=80&w=800&auto=format&fit=crop",
    tag: "DESTINATION LAB",
  },
];

export default function StoresSection() {
  return (
    <section className="py-24 bg-[#111111] overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#E06D2D] mb-3">— IRL Experience</p>
          <h2 className="font-bebas text-6xl md:text-8xl text-white leading-none">
            VISIT OUR<br />
            <span className="text-[#E06D2D]">STORES</span>
          </h2>
        </motion.div>

        {/* Store Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stores.map((store, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group bg-[#1a1a1a] border-2 border-white/10 hover:border-[#E06D2D] rounded-2xl overflow-hidden transition-colors duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={store.image}
                  alt={store.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-70"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 bg-[#E06D2D] text-white font-mono font-bold uppercase tracking-widest text-[10px] px-3 py-1 rounded-full border border-white/20">
                  {store.tag}
                </div>
              </div>

              {/* Info */}
              <div className="p-6 space-y-4">
                <h3 className="font-bebas text-2xl text-white tracking-wide">{store.name}</h3>

                <div className="space-y-2">
                  <div className="flex items-start gap-3 text-white/60">
                    <MapPin size={14} className="text-[#E06D2D] flex-shrink-0 mt-0.5" />
                    <span className="font-mono text-xs leading-relaxed">{store.address}</span>
                  </div>
                  <div className="flex items-start gap-3 text-white/60">
                    <Clock size={14} className="text-[#E06D2D] flex-shrink-0 mt-0.5" />
                    <span className="font-mono text-xs leading-relaxed">{store.hours}</span>
                  </div>
                  <div className="flex items-start gap-3 text-white/60">
                    <Phone size={14} className="text-[#E06D2D] flex-shrink-0 mt-0.5" />
                    <span className="font-mono text-xs">{store.phone}</span>
                  </div>
                </div>

                <button className="flex items-center gap-2 text-[#E06D2D] font-mono font-bold uppercase tracking-widest text-xs hover:gap-3 transition-all group/btn">
                  Get Directions
                  <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
