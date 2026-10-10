"use client";

import { marqueeItems } from "@/data/products";

interface MarqueeBannerProps {
  bg?: string;
  text?: string;
  reverse?: boolean;
  items?: string[];
}

export default function MarqueeBanner({
  bg = "#111111",
  text = "#F4F1ED",
  reverse = false,
  items = marqueeItems,
}: MarqueeBannerProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="w-full overflow-hidden border-y-2 border-black py-3 select-none"
      style={{ background: bg }}
    >
      <div className={`flex whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {repeated.map((item, i) => (
          <span
            key={i}
            className="flex-shrink-0 font-bebas tracking-widest text-xl px-6 flex items-center gap-6"
            style={{ color: text }}
          >
            {item}
            <span style={{ color: "#E06D2D" }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
