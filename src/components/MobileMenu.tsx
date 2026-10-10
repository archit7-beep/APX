"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, User, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { id: "01", label: "HOME", href: "/" },
  { id: "02", label: "SHOP GEAR", href: "/shop" },
  { id: "03", label: "HARDWARE QUIZ", href: "/quiz" },
  { id: "04", label: "OUR STORY", href: "/our-story" },
  { id: "05", label: "LOCATIONS", href: "/labs" },
  { id: "06", label: "BLOG POSTS", href: "/blog" },
  { id: "07", label: "CONTACT", href: "/contact" },
];

export default function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-[9990] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Slide-over Orange Drawer */}
          <motion.div
            className="fixed top-0 left-0 h-full w-full max-w-[400px] sm:max-w-[430px] bg-[#E06D2D] z-[9995] flex flex-col justify-between overflow-y-auto p-6 md:p-8 select-none shadow-2xl"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
          >
            <div>
              {/* ─── TOP BAR: CLOSE + ACCOUNT ICONS ─── */}
              <div className="flex items-center justify-between mb-8">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  aria-label="Close menu"
                  className="w-12 h-12 bg-[#1a1a1a] text-white rounded-2xl flex items-center justify-center border-2 border-black neo-shadow-sm cursor-pointer hover:bg-black transition-colors"
                >
                  <X size={20} strokeWidth={2.5} />
                </button>

                {/* Profile Circle Icon Linking to /account */}
                <Link
                  href="/account"
                  onClick={onClose}
                  aria-label="User Account"
                  className="w-12 h-12 rounded-full border-2 border-black bg-[#F4F1ED] flex items-center justify-center text-black hover:bg-white transition-colors cursor-pointer shadow-[2px_2px_0px_#000]"
                >
                  <User size={22} strokeWidth={2} />
                </Link>
              </div>

              {/* ─── NUMBERED MENU NAVIGATION (01 - 07) ─── */}
              <nav className="space-y-1 mb-8">
                {menuItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      className={`group flex items-center justify-between px-4 py-2.5 rounded-2xl transition-all duration-200 ${
                        isActive
                          ? "bg-[#1a1a1a] text-[#E06D2D] shadow-[4px_4px_0px_0px_#111111]"
                          : "text-[#111111] hover:text-white hover:bg-black/15"
                      }`}
                    >
                      <span className={`font-bebas text-3xl sm:text-4xl tracking-wide leading-none ${
                        isActive ? "text-[#E06D2D]" : ""
                      }`}>
                        {item.label}
                      </span>
                      <span
                        className={`font-mono font-bold text-xs sm:text-sm tracking-wider ${
                          isActive ? "text-white/80" : "text-black/60 group-hover:text-white"
                        }`}
                      >
                        {item.id}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* ─── BOTTOM UTILITY SECTION ─── */}
            <div className="space-y-4 pt-2">
              {/* Order Pickup Card */}
              <Link
                href="/labs"
                onClick={onClose}
                className="bg-[#1a1a1a] rounded-2xl p-5 border-2 border-black text-white relative flex justify-between items-center shadow-[4px_4px_0px_0px_#111111] hover:scale-[1.02] transition-all cursor-pointer group block"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/50 font-bold uppercase block mb-1">
                    ORDER PICKUP &amp; LABS
                  </span>
                  <h4 className="font-bebas text-2xl text-[#E06D2D] tracking-wide leading-none mb-1.5 group-hover:text-white transition-colors">
                    SKIP THE LINE.
                  </h4>
                  <p className="font-dm-mono text-xs text-white/70 leading-snug max-w-[210px]">
                    Reserve hardware ahead and collect directly from the Pune lab bench.
                  </p>
                </div>

                {/* Arrow Button */}
                <div className="w-11 h-11 bg-[#E06D2D] text-black rounded-xl border-2 border-black flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
                  <ArrowUpRight size={22} strokeWidth={2.5} />
                </div>
              </Link>

              {/* View My Account Button */}
              <Link
                href="/account"
                onClick={onClose}
                className="w-full bg-transparent border-2 border-black rounded-2xl px-5 py-3.5 flex items-center justify-between text-black hover:bg-black/10 transition-colors cursor-pointer block"
              >
                <span className="font-bebas text-2xl tracking-wider leading-none">
                  VIEW MY ACCOUNT
                </span>
                <User size={20} strokeWidth={2.2} />
              </Link>

              {/* Visit & Reach Us Footer Links */}
              <div className="border-t border-black/20 pt-4 flex items-center justify-between px-1">
                <div>
                  <span className="font-mono text-[9.5px] text-black/60 font-bold uppercase tracking-widest block mb-0.5">
                    VISIT
                  </span>
                  <Link
                    href="/labs"
                    onClick={onClose}
                    className="font-mono text-xs font-bold text-black underline underline-offset-4 decoration-black/80 hover:text-white transition-colors"
                  >
                    Pune, MH, India
                  </Link>
                </div>

                <div className="text-right">
                  <span className="font-mono text-[9.5px] text-black/60 font-bold uppercase tracking-widest block mb-0.5">
                    REACH US
                  </span>
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="font-mono text-xs font-bold text-black underline underline-offset-4 decoration-black/80 hover:text-white transition-colors"
                  >
                    Give Us a Call
                  </Link>
                </div>
              </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
