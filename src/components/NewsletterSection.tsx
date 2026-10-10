"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-[#E06D2D] border-y-4 border-black overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-black/5" />
        <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full bg-black/5" />
        <div className="font-bebas text-[20rem] text-black/5 absolute -right-8 top-1/2 -translate-y-1/2 leading-none select-none">
          ⚡
        </div>
      </div>

      <div className="max-w-[800px] mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-black/60 mb-3">— Stay in the loop</p>
          <h2 className="font-bebas text-6xl md:text-8xl text-black leading-none mb-4">
            JOIN THE<br />RESISTANCE
          </h2>
          <p className="font-mono text-sm text-black/70 leading-relaxed mb-10 max-w-lg mx-auto">
            Sign up for early access to new drops, exclusive deals, and the occasional apocalyptic meme. No spam. Just the good stuff.
          </p>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-[480px] mx-auto"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  suppressHydrationWarning
                  className="flex-1 bg-white border-2 border-black rounded-xl px-5 py-4 font-mono text-sm outline-none placeholder:text-gray-400 neo-shadow"
                  required
                />
                <button
                  type="submit"
                  suppressHydrationWarning
                  className="flex-shrink-0 bg-black text-white font-mono font-bold uppercase tracking-widest px-6 py-4 border-2 border-black rounded-xl neo-shadow-sm btn-neo-hover flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  Join Now
                  <ArrowRight size={16} />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="flex items-center justify-center gap-3 text-black"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle size={28} className="text-black" />
                <span className="font-bebas text-3xl tracking-wide">YOU'RE IN! CHECK YOUR INBOX.</span>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="font-mono text-[10px] text-black/50 mt-4 uppercase tracking-wider">
            No spam. Unsubscribe anytime. We respect your inbox.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
