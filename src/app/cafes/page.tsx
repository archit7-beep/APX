"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Clock, Phone, ArrowRight, Cpu, Wrench } from "lucide-react";
import WavyDivider from "@/components/WavyDivider";

const stores = [
  {
    name: "Pune Cleanroom & Foundry (Hinjawadi)",
    address: "Plot 42, Hinjawadi Rajiv Gandhi Infotech Park, Phase 1, Pune, MH 411057",
    hours: [
      "Mon – Fri: 8:00 AM – 8:00 PM IST",
      "Saturday: 10:00 AM – 8:00 PM IST",
      "Sunday: 11:00 AM – 6:00 PM IST",
    ],
    phone: "+91 (20) 6790-8324",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop",
    tag: "FLAGSHIP CLEANROOM & SMT FOUNDRY",
    mapUrl: "https://maps.google.com",
    features: ["ISO Class 6 Cleanroom", "SMT Testing Bench", "Free Hardware Diagnostics"],
  },
  {
    name: "Koregaon Park Maker Hub & Acoustic Lab",
    address: "Lane 6, Koregaon Park, North Main Road, Pune, MH 411001",
    hours: [
      "Mon – Fri: 8:00 AM – 8:00 PM IST",
      "Saturday: 10:00 AM – 8:00 PM IST",
      "Sunday: 10:00 AM – 6:00 PM IST",
    ],
    phone: "+91 (20) 6790-8325",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    tag: "ACOUSTIC LAB & MAKER BENCH",
    mapUrl: "https://maps.google.com",
    features: ["Open Solder Station", "Switch Lubing Lounge", "Right-to-Repair Parts Depot"],
  },
];

export default function CafesPage() {
  return (
    <div className="min-h-screen bg-[#F4F1ED] select-none">
      {/* Top spacing */}
      <div className="h-20 bg-[#F4F1ED]" />

      {/* Top Wavy Edge */}
      <WavyDivider position="top" colorDark="#111111" colorLight="#F4F1ED" />

      {/* Header */}
      <div className="bg-[#111111] py-16 px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <p className="font-mono text-xs uppercase tracking-widest text-[#E06D2D] mb-3 font-bold">— Visit The Labs</p>
          <h1 className="font-bebas text-7xl md:text-9xl text-white leading-none">
            LABS &amp;<br />
            <span className="text-[#E06D2D]">WORKSHOPS</span>
          </h1>
          <p className="font-mono text-white/60 text-xs sm:text-sm mt-4 max-w-xl leading-relaxed">
            Experience our hardware in person. Our locations are full testing destinations — equipped with live SMT rework benches, oscilloscope testing stations, and hands-on peripheral demos.
          </p>
        </div>
      </div>

      {/* Bottom Wavy Edge */}
      <WavyDivider position="bottom" colorDark="#111111" colorLight="#F4F1ED" flip />

      {/* Store listings */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-20 space-y-16">
        {stores.map((store, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
          >
            {/* Image */}
            <div className={`relative h-[420px] rounded-3xl overflow-hidden border-2 border-black neo-shadow-lg ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <Image
                src={store.image}
                alt={store.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute top-4 left-4 bg-[#E06D2D] text-black font-mono font-bold uppercase tracking-widest text-[10px] px-3.5 py-1.5 rounded-full border-2 border-black">
                {store.tag}
              </div>
            </div>

            {/* Info */}
            <div className={`flex flex-col gap-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E06D2D] mb-1 font-bold">Facility #{i + 1}</p>
                <h2 className="font-bebas text-5xl text-black leading-none">{store.name.toUpperCase()}</h2>
              </div>

              <div className="space-y-4 border-t border-b border-black/10 py-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#E06D2D] rounded-xl flex items-center justify-center shrink-0 border-2 border-black neo-shadow-sm">
                    <MapPin size={16} color="black" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="font-mono font-bold text-xs uppercase tracking-wide mb-1">Address</p>
                    <p className="font-mono text-sm text-gray-700">{store.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#111111] rounded-xl flex items-center justify-center shrink-0 border-2 border-black neo-shadow-sm">
                    <Clock size={16} color="white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="font-mono font-bold text-xs uppercase tracking-wide mb-1">Testing Hours</p>
                    {store.hours.map((h) => (
                      <p key={h} className="font-mono text-sm text-gray-700">{h}</p>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 border-2 border-black neo-shadow-sm">
                    <Phone size={16} strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="font-mono font-bold text-xs uppercase tracking-wide mb-1">Dispatch Line</p>
                    <p className="font-mono text-sm text-gray-700">{store.phone}</p>
                  </div>
                </div>
              </div>

              {/* Lab feature tags */}
              <div className="flex flex-wrap gap-2">
                {store.features.map((feat) => (
                  <span
                    key={feat}
                    className="font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-white border border-black/20 rounded-lg text-black/80"
                  >
                    {feat}
                  </span>
                ))}
              </div>

              <a
                href={store.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#E06D2D] text-black font-mono font-bold uppercase tracking-widest px-8 py-4 border-2 border-black rounded-xl neo-shadow btn-neo-hover self-start"
              >
                Get Directions
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
