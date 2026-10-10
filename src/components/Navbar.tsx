"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import CartDrawer from "./CartDrawer";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const { itemCount, toggleCart } = useCartStore();
  const count = itemCount();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 15);

      if (currentScrollY <= 40) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY - lastScrollY.current > 5) {
        // Scrolling down: hide navbar
        setVisible(false);
      } else if (currentScrollY < lastScrollY.current && lastScrollY.current - currentScrollY > 5) {
        // Scrolling up: show navbar
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out select-none pointer-events-none ${
          visible ? "translate-y-0" : "-translate-y-full"
        } bg-transparent py-4 md:py-6`}
      >
        <div className="max-w-[1550px] mx-auto px-6 md:px-12 flex items-center justify-between relative pointer-events-none">
          {/* Left: 1. MENU Button (Independently Floating) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="pointer-events-auto flex items-center gap-2 bg-[#E06D2D] hover:bg-[#c95c20] text-black font-mono font-bold uppercase tracking-widest px-5 py-2.5 border-2 border-black rounded-xl neo-shadow btn-neo-hover text-xs cursor-pointer shadow-sm"
          >
            <Menu size={18} strokeWidth={3} />
            <span>MENU</span>
          </button>

          {/* Center: 2. LOGO Badge (Independently Floating) */}
          <Link
            href="/"
            aria-label="Apocalypse Tech Labs Home"
            className="pointer-events-auto absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <div className="relative w-15 h-15 md:w-20 md:h-20 rounded-full border-2 border-black bg-[#F4F1ED] p-0.5 overflow-hidden shadow-[2px_2px_0px_#000] md:shadow-[3px_3px_0px_#000] flex items-center justify-center">
              <Image
                src="/apocalypse-tech-badge.png"
                alt="Apocalypse Tech Labs 2024 Badge"
                width={160}
                height={160}
                className="w-full h-full object-cover rounded-full scale-[1.06] select-none pointer-events-none"
                priority
              />
            </div>
          </Link>

          {/* Right: 3. CART Button (Independently Floating) */}
          <div className="flex items-center pointer-events-none">
            <button
              type="button"
              onClick={toggleCart}
              aria-label="Shopping Cart"
              className="pointer-events-auto relative flex items-center justify-center w-12 h-12 bg-[#F4F1ED] border-2 border-black rounded-2xl neo-shadow btn-neo-hover cursor-pointer shadow-sm"
            >
              {/* Authentic Shopping Basket Icon */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-black"
              >
                {/* Trapezoid Basket Body */}
                <polygon points="4 9 20 9 17.5 20 6.5 20" />
                {/* Inward Angled Top Handles */}
                <line x1="8.5" y1="9" x2="10.5" y2="4.5" />
                <line x1="15.5" y1="9" x2="13.5" y2="4.5" />
              </svg>

              {/* Counter Badge */}
              {mounted && count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#E06D2D] text-white font-mono font-bold text-[10px] w-5 h-5 rounded-full border-2 border-black flex items-center justify-center shadow-sm">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
