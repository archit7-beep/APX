"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

// Placeholder tech products
const products = [
  {
    id: 1,
    name: "CYBER MOUSE",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c90e7?q=80&w=400&auto=format&fit=crop", // Mouse
    badge: "THE ANTIDOTE",
    bgColor: "bg-[#27A1DD]" // Blue
  },
  {
    id: 2,
    name: "APOCALYPSE HEADSET",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=400&auto=format&fit=crop", // Headphones
    badge: "ARMAGEDDON",
    bgColor: "bg-[#252525]" // Dark
  },
  {
    id: 3,
    name: "MECHANICAL BOARD",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=400&auto=format&fit=crop", // Keyboard
    badge: "THE UPRISING",
    bgColor: "bg-[#DD2749]" // Red
  }
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(1); // Start with middle item focused

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto h-[500px] flex items-center justify-center">
      
      {/* Navigation Buttons */}
      <button 
        onClick={handlePrev}
        className="absolute left-0 z-20 w-10 h-10 flex items-center justify-center bg-[#E8E5E1] rounded-lg shadow-sm hover:bg-[#d8d5d1] transition-colors"
      >
        <ArrowLeft size={20} className="text-black" />
      </button>

      <button 
        onClick={handleNext}
        className="absolute right-0 z-20 w-10 h-10 flex items-center justify-center bg-[#E8E5E1] rounded-lg shadow-sm hover:bg-[#d8d5d1] transition-colors"
      >
        <ArrowRight size={20} className="text-black" />
      </button>

      {/* Product Display */}
      <div className="relative w-full h-full flex items-center justify-center">
        <AnimatePresence initial={false}>
          {products.map((product, i) => {
            // Calculate relative position based on currentIndex
            let position = "center";
            if (i === currentIndex) position = "center";
            else if (i === (currentIndex - 1 + products.length) % products.length) position = "left";
            else if (i === (currentIndex + 1) % products.length) position = "right";
            else return null; // Hide others if there are more than 3

            const isCenter = position === "center";

            return (
              <motion.div
                key={product.id}
                className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.8, x: position === "left" ? "-100%" : position === "right" ? "100%" : "0%" }}
                animate={{
                  opacity: isCenter ? 1 : 0.6,
                  scale: isCenter ? 1 : 0.85,
                  x: position === "left" ? "-70%" : position === "right" ? "70%" : "0%",
                  zIndex: isCenter ? 10 : 0,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                style={{
                  width: '280px',
                  height: '400px'
                }}
              >
                {/* Tech Product Card mimicking the coffee bag */}
                <div className="relative w-full h-full bg-[#111111] rounded-xl border-4 border-[#333] shadow-2xl overflow-hidden flex flex-col items-center justify-between p-4 group">
                  {/* Top Header */}
                  <div className="text-[#888] text-[10px] uppercase font-bold tracking-widest mt-2">
                    The last tech you'll ever need.
                  </div>
                  
                  {/* Main Branding */}
                  <div className="text-center mt-4">
                    <h3 className="font-bebas text-white text-4xl tracking-wide leading-none mb-2">APOCALYPSE</h3>
                    <p className="text-white font-inter text-xs tracking-widest font-bold">ELECTRONICS LAB</p>
                  </div>

                  {/* Badge Section */}
                  <div className={`mt-4 w-4/5 py-4 px-2 flex flex-col items-center border-2 border-white rounded-lg relative ${product.bgColor}`}>
                    <div className="font-bebas text-white text-2xl tracking-wider text-center">{product.badge}</div>
                    <div className="w-full h-px bg-white/50 my-2"></div>
                    <div className="font-dm-mono text-white text-[10px] text-center tracking-widest uppercase">
                      Premium Quality<br/>Smooth / Clean / Powerful<br/>High Performance
                    </div>
                  </div>

                  {/* Bottom Footer */}
                  <div className="text-white text-[8px] uppercase font-dm-mono text-center mt-4 opacity-70">
                    Craft Engineered 🔥 Small Batch<br/>
                    Family owned since 2024<br/>
                    - HIGH END -<br/>
                    Net Wt. 16oz (454g)
                  </div>
                  
                  {/* Product Image Overlay */}
                  <div className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                     <Image src={product.image} alt={product.name} fill className="object-cover mix-blend-screen" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </div>
  );
}
