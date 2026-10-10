"use client";

import React, { useState, useEffect } from "react";
import { motion, useSpring } from "framer-motion";

export default function FloatingElements() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 45;
      const y = (e.clientY / innerHeight - 0.5) * 45;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const smoothX = useSpring(mousePos.x, { stiffness: 70, damping: 22 });
  const smoothY = useSpring(mousePos.y, { stiffness: 70, damping: 22 });

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Mechanical Keyboard Switch (Top Left) - Moved down below Menu */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          top: "18%",
          left: "13%",
        }}
        className="absolute animate-float-1 shadow-duo-purple"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="w-14 h-14 bg-[#1a1b1f] border-2 border-black rounded-2xl p-2 flex flex-col items-center justify-between shadow-xl relative group">
          {/* Switch Stem (+) */}
          <div className="w-5 h-5 bg-[#E06D2D] rounded-sm border border-black flex items-center justify-center font-mono font-black text-white text-xs shadow-inner">
            +
          </div>
          {/* Housing clips */}
          <div className="w-full flex justify-between px-1">
            <div className="w-1 h-1.5 bg-gray-500 rounded-xs" />
            <div className="w-1 h-1.5 bg-gray-500 rounded-xs" />
          </div>
          {/* Bottom housing */}
          <div className="w-full h-2 bg-[#0f1012] border-t border-black rounded-b-md" />
        </div>
      </motion.div>

      {/* 2. Silicon CPU Microprocessor Chip (Top Center) - Moved down below Navbar Logo */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          top: "22%",
          left: "46%",
        }}
        className="absolute animate-float-2 shadow-duo-cyan hidden md:block z-0"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="w-13 h-13 bg-[#16171b] border-2 border-black rounded-xl p-1.5 flex flex-col items-center justify-center relative shadow-xl">
          {/* Pins on 4 sides */}
          <div className="absolute -top-1.5 flex gap-1">
            <div className="w-1 h-1.5 bg-[#06B6D4]" />
            <div className="w-1 h-1.5 bg-[#06B6D4]" />
            <div className="w-1 h-1.5 bg-[#06B6D4]" />
          </div>
          <div className="absolute -bottom-1.5 flex gap-1">
            <div className="w-1 h-1.5 bg-[#06B6D4]" />
            <div className="w-1 h-1.5 bg-[#06B6D4]" />
            <div className="w-1 h-1.5 bg-[#06B6D4]" />
          </div>
          <div className="absolute -left-1.5 flex flex-col gap-1">
            <div className="h-1 w-1.5 bg-[#06B6D4]" />
            <div className="h-1 w-1.5 bg-[#06B6D4]" />
          </div>
          <div className="absolute -right-1.5 flex flex-col gap-1">
            <div className="h-1 w-1.5 bg-[#06B6D4]" />
            <div className="h-1 w-1.5 bg-[#06B6D4]" />
          </div>

          {/* Die heat spreader */}
          <div className="w-8 h-8 bg-[#26272e] rounded-md border border-[#06B6D4]/40 flex flex-col items-center justify-center">
            <span className="font-mono text-[6.5px] text-[#06B6D4] font-black tracking-tighter">OCTA</span>
            <span className="font-mono text-[5.5px] text-gray-400">4.8GHz</span>
          </div>
        </div>
      </motion.div>

      {/* 3. High-End Audio Electrolytic Capacitor (Lower Left) - Positioned safely away from text flow */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          top: "76%",
          left: "3%",
        }}
        className="absolute animate-float-3 shadow-duo-orange opacity-90"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="w-12 h-15 bg-[#22242a] border-2 border-black rounded-2xl flex flex-col items-center justify-between p-1.5 relative shadow-xl">
          {/* Top gold terminal vent */}
          <div className="w-4 h-1.5 bg-[#E06D2D] rounded-t-sm border border-black/40" />
          {/* Body with spec label */}
          <div className="w-full flex-1 bg-[#15161a] rounded-lg border border-white/5 flex flex-col items-center justify-center my-0.5">
            <span className="font-mono text-[7px] text-[#E06D2D] font-bold">1000μF</span>
            <span className="font-mono text-[5.5px] text-gray-400">35V</span>
          </div>
          {/* Positive / negative solder legs */}
          <div className="flex gap-1.5 -mb-2">
            <div className="w-1 h-2.5 bg-gray-300 border border-black" />
            <div className="w-1 h-2 bg-gray-300 border border-black" />
          </div>
        </div>
      </motion.div>

      {/* 4. Dystopian PBT Keycap (Top Right) - Moved down below Cart Button */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          top: "14%",
          left: "85%",
        }}
        className="absolute animate-float-4 shadow-duo-green"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="w-14 h-14 bg-[#F4F1ED] border-2 border-black rounded-xl p-1.5 flex flex-col items-center justify-between shadow-xl">
          <div className="w-full flex justify-between text-[6.5px] font-mono text-gray-500 font-bold px-0.5">
            <span>ESC</span>
            <span>R4</span>
          </div>
          <span className="font-bebas text-xl text-[#E06D2D] leading-none">☢️</span>
          <div className="w-full h-1 bg-black/10 rounded-full" />
        </div>
      </motion.div>

      {/* 5. Quantum Core Inductor / Copper Coil (Mid Right) - Cyan/Green Shadow */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          top: "68%",
          left: "54%",
        }}
        className="absolute animate-float-5 shadow-duo-cyan hidden md:block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="w-12 h-12 bg-[#1b1c20] border-2 border-black rounded-full p-1 flex items-center justify-center relative shadow-xl">
          <div className="w-8 h-8 rounded-full border-2 border-dashed border-[#10B981] flex items-center justify-center">
            <div className="w-3.5 h-3.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
          </div>
        </div>
      </motion.div>

      {/* 6. Gold-Plated USB-C Header Connector (Far Right) - Pink Duo-tone Shadow */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          top: "58%",
          left: "90%",
        }}
        className="absolute animate-float-6 shadow-duo-pink"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="w-12 h-14 bg-[#1f2026] border-2 border-black rounded-xl p-1 flex flex-col items-center justify-between shadow-xl">
          <div className="w-7 h-2.5 bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 rounded-sm border border-black flex items-center justify-center">
            <div className="w-4 h-1 bg-black rounded-xs" />
          </div>
          <span className="font-mono text-[8px] text-[#EC4899] font-black">240W</span>
          <div className="w-full h-2 bg-[#121316] rounded-b-md border-t border-black flex justify-center gap-1">
            <div className="w-1 h-1 bg-amber-400 rounded-full" />
            <div className="w-1 h-1 bg-amber-400 rounded-full" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
