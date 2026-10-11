"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { loadRazorpayScript } from "@/lib/loadRazorpay";
import {
  X,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Plus,
  Minus,
  Tag,
  Check,
  AlertCircle,
  ShieldCheck,
  Lock,
  User,
  LogIn,
  UserPlus,
  KeyRound,
  Mail,
  Phone
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

// Extend Window interface for Razorpay
declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart, total, itemCount } = useCartStore();
  const { user, login, register, checkAuth, isLoading: authLoading } = useAuthStore();
  const count = itemCount();
  const cartTotal = total();
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // Auth Gate Modal / Drawer State
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccessMsg, setAuthSuccessMsg] = useState<string | null>(null);

  // Promo Code State
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const isSixSeven = appliedPromo === "SIXSEVEN";
  const finalTotal = isSixSeven ? (items.length > 0 ? 3 : 0) : cartTotal;
  const promoDiscount = isSixSeven && items.length > 0 ? Math.max(0, cartTotal - 3) : 0;

  // Immediate Payment Status Notification State (Cancelled, Declined, Failed)
  const [paymentNotice, setPaymentNotice] = useState<{
    type: "cancelled" | "failed" | "error";
    title: string;
    message: string;
    timestamp?: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      checkAuth();
    }
  }, [isOpen, checkAuth]);

  const triggerPaymentFailure = (errorDesc?: string) => {
    setIsCheckingOut(false);
    setPaymentNotice({
      type: "failed",
      title: "PAYMENT NOT COMPLETED",
      message: errorDesc || "The payment transaction could not be completed. Please try again or switch payment method.",
      timestamp: new Date().toLocaleTimeString(),
    });
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = promoInput.trim().toUpperCase();
    if (!clean) return;

    if (clean === "SIXSEVEN") {
      setAppliedPromo("SIXSEVEN");
      setPromoMessage({
        type: "success",
        text: "KEY ACTIVATED: CART VALUE OVERRIDDEN TO ₹3",
      });
      setPromoInput("");
    } else {
      setPromoMessage({
        type: "error",
        text: "INVALID TELEMETRY PROMO KEY",
      });
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoMessage(null);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccessMsg(null);
    setAuthSubmitting(true);

    try {
      if (authMode === "login") {
        if (!authEmail.trim() || !authPassword.trim()) {
          setAuthError("Please provide both email and password.");
          setAuthSubmitting(false);
          return;
        }
        const res = await login(authEmail.trim(), authPassword);
        if (!res.success) {
          setAuthError(res.error || "Login failed. Please verify operative credentials.");
        } else {
          setAuthSuccessMsg("OPERATIVE IDENTIFIED. PROCEEDING TO PAYMENT...");
          setShowAuthGate(false);
        }
      } else {
        if (!authName.trim() || !authEmail.trim() || !authPassword.trim()) {
          setAuthError("Please provide Name, Email, and Password.");
          setAuthSubmitting(false);
          return;
        }
        const res = await register(
          authName.trim(),
          authEmail.trim(),
          authPassword,
          authPhone.trim() || undefined
        );
        if (!res.success) {
          setAuthError(res.error || "Registration failed. Email may already be registered.");
        } else {
          setAuthSuccessMsg("OPERATIVE PROFILE REGISTERED & LOGGED IN!");
          setShowAuthGate(false);
        }
      }
    } catch {
      setAuthError("Network failure communicating with auth subsystem.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleFillDemoOperative = async () => {
    setAuthMode("login");
    const demoEmail = "aarav@apocalypse.in";
    const demoPass = "apocalypse123";
    setAuthEmail(demoEmail);
    setAuthPassword(demoPass);
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await login(demoEmail, demoPass);
      if (!res.success) {
        setAuthError(res.error || "Demo login failed.");
      } else {
        setAuthSuccessMsg("DEMO OPERATIVE IDENTIFIED. CHECKOUT UNLOCKED!");
        setShowAuthGate(false);
      }
    } catch {
      setAuthError("Failed to authenticate demo operative.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;

    // Block unauthenticated guest users from launching Razorpay
    if (!user) {
      setShowAuthGate(true);
      setAuthError("OPERATIVE AUTH REQUIRED: Please log in or create an account before launching payment.");
      return;
    }

    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      // 1. Initialize Razorpay Order from backend
      const orderRes = await fetch("/api/payment/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((it) => ({
            id: it.id,
            name: it.name,
            price: it.price,
            quantity: it.quantity,
            variant: it.variant,
            image: it.image,
          })),
          promoCode: appliedPromo,
        }),
      });

      if (!orderRes.ok) {
        throw new Error("Gateway order initialization failure.");
      }

      const orderData = await orderRes.json();

      // 2. Load the official Razorpay Checkout JavaScript SDK
      const isLoaded = await loadRazorpayScript();

      if (!isLoaded || typeof window.Razorpay === "undefined") {
        // Direct fallback: verify order directly if client-side script is blocked
        const verifyRes = await fetch("/api/payment/razorpay/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: orderData.orderId,
            razorpay_payment_id: `pay_test_${Date.now()}`,
            razorpay_signature: "simulated_signature",
            items,
            promoCode: appliedPromo,
          }),
        });

        if (verifyRes.ok) {
          const verifyData = await verifyRes.json();
          clearCart();
          setAppliedPromo(null);
          setPaymentNotice(null);
          closeCart();
          router.push(`/order-confirmed?orderId=${verifyData.orderId || ""}&paymentId=pay_test_${Date.now()}`);
          return;
        } else {
          triggerPaymentFailure("Direct payment authorization could not be verified.");
          return;
        }
      }

      // 3. Configure and Launch Razorpay Checkout Modal (Direct Client Standard Mode)
      const options: any = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || orderData.key || "rzp_live_TmLgpHi0YyFwpE",
        amount: orderData.amount, // amount in paise (e.g. 300 for ₹3)
        currency: "INR",
        name: "APOCALYPSE TECH LABS",
        description: isSixSeven
          ? "Tactical Override Order (SIXSEVEN) — ₹3"
          : "Military-Grade Hardware Acquisition",
        handler: async function (response: {
          razorpay_payment_id: string;
          razorpay_order_id?: string;
          razorpay_signature?: string;
        }) {
          try {
            // 4. Send payment proof to backend for verification & order recording
            const verifyRes = await fetch("/api/payment/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id || `order_rcpt_${Date.now()}`,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature || "test_verified",
                items,
                promoCode: appliedPromo,
              }),
            });

            if (verifyRes.ok) {
              const verifyData = await verifyRes.json();
              clearCart();
              setAppliedPromo(null);
              setPromoMessage(null);
              setPaymentNotice(null);
              closeCart();
              router.push(`/order-confirmed?orderId=${verifyData.orderId || ""}&paymentId=${response.razorpay_payment_id}`);
            } else {
              const errData = await verifyRes.json().catch(() => ({}));
              triggerPaymentFailure(errData.error || "Payment signature authentication check failed.");
            }
          } catch (err) {
            console.error("Verification error:", err);
            triggerPaymentFailure("Network timeout verifying payment confirmation.");
          } finally {
            setIsCheckingOut(false);
          }
        },
        prefill: {
          ...(user?.name ? { name: user.name } : {}),
          ...(user?.email ? { email: user.email } : {}),
          ...(user?.phone ? { contact: user.phone } : {}),
        },
        notes: {
          merchant_order_id: orderData.orderId,
          dispatch_location: "Hinjawadi Cleanroom, Pune, India",
          brand: "Apocalypse Tech",
        },
        theme: {
          color: "#E06D2D",
          backdrop_color: "rgba(0, 0, 0, 0.85)",
        },
        modal: {
          ondismiss: function () {
            setIsCheckingOut(false);
            setPaymentNotice({
              type: "cancelled",
              title: "PAYMENT TRANSACTION CANCELLED",
              message: "You closed the Razorpay gateway window. No funds were debited. All hardware items in your cart remain reserved.",
              timestamp: new Date().toLocaleTimeString(),
            });
          },
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.on("payment.failed", function (response: any) {
        console.error("Payment failed on gateway:", response.error);
        setIsCheckingOut(false);
        const reason =
          response.error?.description ||
          response.error?.reason ||
          "Payment was declined by issuing bank or cancelled.";
        setPaymentNotice({
          type: "failed",
          title: "GATEWAY TRANSACTION DECLINED",
          message: `${reason} (Error Code: ${response.error?.code || "PAYMENT_FAILED"})`,
          timestamp: new Date().toLocaleTimeString(),
        });
      });

      razorpayInstance.open();
    } catch (err: any) {
      console.error("Checkout launch error:", err);
      triggerPaymentFailure(err?.message || "Checkout gateway failed to launch.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-[#F4F1ED] z-[70] flex flex-col border-l-2 border-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b-2 border-black">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} strokeWidth={2.5} />
                <h2 className="font-bebas text-2xl tracking-wider">YOUR CART ({count})</h2>
              </div>
              <button
                onClick={closeCart}
                className="w-8 h-8 flex items-center justify-center border-2 border-black rounded-lg neo-shadow-sm btn-neo-hover bg-white cursor-pointer"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
                  <ShoppingBag size={64} className="text-gray-300" />
                  <p className="font-bebas text-3xl tracking-wider text-gray-400">YOUR CART IS EMPTY</p>
                  <p className="font-mono text-sm text-gray-500">Add some apocalyptic tech to get started.</p>
                  <button
                    onClick={closeCart}
                    className="bg-[#E06D2D] text-white font-mono font-bold uppercase tracking-widest px-6 py-3 border-2 border-black rounded-lg neo-shadow btn-neo-hover text-sm cursor-pointer"
                  >
                    Shop Now
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="flex gap-4 bg-white border-2 border-black rounded-xl p-3 neo-shadow-sm"
                    >
                      {/* Image / Mini Tech Icon */}
                      <div className="w-16 h-16 relative rounded-xl overflow-hidden border-2 border-black flex-shrink-0 bg-[#141518] flex items-center justify-center p-1 shadow-sm">
                        <div className="text-center">
                          <span className="font-mono text-[9px] font-bold text-[#E06D2D] block leading-none">APX</span>
                          <span className="font-bebas text-xs text-white tracking-widest block leading-tight mt-0.5">GEAR</span>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-xs uppercase tracking-wider text-gray-500">{item.variant}</p>
                        <h4 className="font-bold text-sm leading-tight mt-0.5 truncate">{item.name}</h4>
                        <p className="font-mono text-[#E06D2D] font-bold text-sm mt-1">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>

                        {/* Qty Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center border border-black rounded bg-[#F4F1ED] hover:bg-[#E06D2D] hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus size={10} strokeWidth={3} />
                          </button>
                          <span className="font-mono text-sm font-bold w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center border border-black rounded bg-[#F4F1ED] hover:bg-[#E06D2D] hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus size={10} strokeWidth={3} />
                          </button>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t-2 border-black px-6 py-5 space-y-4">
                {/* ─── PROMO CODE SECTION ─── */}
                <div className="bg-white border-2 border-black rounded-xl p-3 neo-shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 text-black">
                      <Tag size={13} className="text-[#E06D2D]" />
                      PROMO CODE
                    </span>
                    {appliedPromo && (
                      <button
                        onClick={handleRemovePromo}
                        className="font-mono text-[10px] text-red-600 font-bold uppercase hover:underline cursor-pointer"
                      >
                        REMOVE [✕]
                      </button>
                    )}
                  </div>

                  {!appliedPromo ? (
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value.toUpperCase());
                          setPromoMessage(null);
                        }}
                        placeholder="ENTER CODE (e.g. SIXSEVEN)"
                        className="flex-1 bg-[#F4F1ED] border-2 border-black rounded-lg px-3 py-1.5 font-mono text-xs uppercase placeholder-black/40 text-black focus:outline-none focus:border-[#E06D2D]"
                      />
                      <button
                        type="submit"
                        className="bg-[#111111] hover:bg-black text-white font-mono text-xs font-bold uppercase px-3.5 py-1.5 rounded-lg border-2 border-black neo-shadow-sm cursor-pointer transition-colors"
                      >
                        APPLY
                      </button>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between bg-emerald-50 border border-emerald-500 rounded-lg px-3 py-1.5">
                      <span className="font-mono text-xs text-emerald-800 font-bold flex items-center gap-1.5">
                        <Check size={14} className="text-emerald-600" />
                        {appliedPromo} (OVERRIDE ₹3)
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-700">
                        -₹{promoDiscount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}

                  {promoMessage && (
                    <p
                      className={`font-mono text-[10px] font-bold flex items-center gap-1 ${
                        promoMessage.type === "success" ? "text-emerald-700" : "text-red-600"
                      }`}
                    >
                      {promoMessage.type === "success" ? <Check size={12} /> : <AlertCircle size={12} />}
                      {promoMessage.text}
                    </p>
                  )}
                </div>

                {/* Free shipping progress (only if not SIXSEVEN) */}
                {!isSixSeven && (
                  <>
                    {cartTotal < 1999 ? (
                      <div>
                        <p className="font-mono text-xs text-gray-600 mb-1">
                          Add <span className="font-bold text-[#E06D2D]">₹{(1999 - cartTotal).toLocaleString("en-IN")}</span> more for FREE shipping across India
                        </p>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden border border-black">
                          <div
                            className="h-full bg-[#E06D2D] transition-all duration-500"
                            style={{ width: `${Math.min((cartTotal / 1999) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <p className="font-mono text-xs text-green-600 font-bold">🎉 You qualify for FREE shipping across India!</p>
                    )}
                  </>
                )}

                {/* Subtotal & Discount Line Items */}
                <div className="space-y-1 pt-1 border-t border-black/10">
                  <div className="flex items-center justify-between font-mono text-xs text-black/70">
                    <span>Arsenal Subtotal</span>
                    <span className={isSixSeven ? "line-through text-black/40" : ""}>
                      ₹{cartTotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {isSixSeven && (
                    <div className="flex items-center justify-between font-mono text-xs text-[#E06D2D] font-bold">
                      <span>Promo (SIXSEVEN Override)</span>
                      <span>-₹{promoDiscount.toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-sm uppercase tracking-wide font-bold">Final Total</span>
                    <span className="font-bebas text-3xl text-[#E06D2D] leading-none">
                      ₹{finalTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* ─── OPERATIVE AUTHENTICATION STATUS / GATE ─── */}
                {!user ? (
                  <div className="bg-[#111111] text-white p-4 rounded-2xl border-2 border-black space-y-3 neo-shadow-sm">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex items-center gap-2">
                        <Lock size={16} className="text-[#E06D2D]" />
                        <span className="font-bebas text-lg tracking-wider text-[#E06D2D]">
                          OPERATIVE LOGIN REQUIRED
                        </span>
                      </div>
                      <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-lg">
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode("login");
                            setAuthError(null);
                          }}
                          className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                            authMode === "login" ? "bg-[#E06D2D] text-black" : "text-white/60 hover:text-white"
                          }`}
                        >
                          SIGN IN
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode("register");
                            setAuthError(null);
                          }}
                          className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                            authMode === "register" ? "bg-[#E06D2D] text-black" : "text-white/60 hover:text-white"
                          }`}
                        >
                          REGISTER
                        </button>
                      </div>
                    </div>

                    <p className="font-dm-mono text-[11px] text-white/70 leading-snug">
                      Sign in or create an operative profile to bind hardware serials, telemetry warranties, and activate Razorpay checkout.
                    </p>

                    <form onSubmit={handleAuthSubmit} className="space-y-2.5">
                      {authMode === "register" && (
                        <>
                          <div className="relative">
                            <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                            <input
                              type="text"
                              placeholder="Operative Full Name *"
                              value={authName}
                              onChange={(e) => setAuthName(e.target.value)}
                              className="w-full bg-white/5 border border-white/20 rounded-xl py-2 pl-9 pr-3 text-white placeholder:text-white/40 font-mono text-xs focus:outline-none focus:border-[#E06D2D]"
                              required
                            />
                          </div>
                          <div className="relative">
                            <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                            <input
                              type="tel"
                              placeholder="Phone Number (e.g. +91 91234 56789)"
                              value={authPhone}
                              onChange={(e) => setAuthPhone(e.target.value)}
                              className="w-full bg-white/5 border border-white/20 rounded-xl py-2 pl-9 pr-3 text-white placeholder:text-white/40 font-mono text-xs focus:outline-none focus:border-[#E06D2D]"
                            />
                          </div>
                        </>
                      )}

                      <div className="relative">
                        <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                        <input
                          type="email"
                          placeholder="Operative Email *"
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          className="w-full bg-white/5 border border-white/20 rounded-xl py-2 pl-9 pr-3 text-white placeholder:text-white/40 font-mono text-xs focus:outline-none focus:border-[#E06D2D]"
                          required
                        />
                      </div>

                      <div className="relative">
                        <KeyRound size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                        <input
                          type="password"
                          placeholder="Access Password *"
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          className="w-full bg-white/5 border border-white/20 rounded-xl py-2 pl-9 pr-3 text-white placeholder:text-white/40 font-mono text-xs focus:outline-none focus:border-[#E06D2D]"
                          required
                        />
                      </div>

                      {authError && (
                        <div className="p-2 bg-red-950/70 border border-red-500/50 rounded-lg text-red-300 font-mono text-[10.5px] flex items-center gap-1.5">
                          <AlertCircle size={13} className="shrink-0 text-red-400" />
                          <span>{authError}</span>
                        </div>
                      )}

                      {authSuccessMsg && (
                        <div className="p-2 bg-emerald-950/70 border border-emerald-500/50 rounded-lg text-emerald-300 font-mono text-[10.5px] flex items-center gap-1.5">
                          <Check size={13} className="shrink-0 text-emerald-400" />
                          <span>{authSuccessMsg}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="submit"
                          disabled={authSubmitting}
                          className="flex-1 bg-[#E06D2D] hover:bg-[#c95c20] text-black font-bebas text-lg tracking-wider py-2.5 px-4 rounded-xl border border-black transition-all cursor-pointer flex items-center justify-center gap-2 font-bold disabled:opacity-50"
                        >
                          {authSubmitting ? (
                            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          ) : authMode === "login" ? (
                            <>
                              <LogIn size={15} />
                              <span>SIGN IN &amp; UNLOCK CHECKOUT</span>
                            </>
                          ) : (
                            <>
                              <UserPlus size={15} />
                              <span>REGISTER &amp; UNLOCK CHECKOUT</span>
                            </>
                          )}
                        </button>

                        {authMode === "login" && (
                          <button
                            type="button"
                            onClick={handleFillDemoOperative}
                            className="px-3 py-2.5 bg-white/10 hover:bg-white/20 text-white/90 font-mono text-[10px] rounded-xl border border-white/20 transition-colors cursor-pointer shrink-0 font-bold"
                            title="Auto-fill demo test credentials"
                          >
                            ⚡ DEMO
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="p-3 bg-emerald-50 border-2 border-emerald-400 rounded-xl flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                        <ShieldCheck size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-800 font-bold uppercase tracking-wider">
                          <span>OPERATIVE AUTHENTICATED</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        </div>
                        <p className="font-mono text-xs text-black font-bold truncate">
                          {user.name} <span className="text-black/50 font-normal">({user.email})</span>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        closeCart();
                        router.push("/account");
                      }}
                      className="text-emerald-900 hover:text-black font-mono text-[11px] font-bold underline underline-offset-2 shrink-0 ml-2 cursor-pointer"
                    >
                      Portal →
                    </button>
                  </div>
                )}

                {/* ─── IMMEDIATE PAYMENT STATUS NOTICE (CANCELLED / FAILED / DECLINED) ─── */}
                {paymentNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3.5 rounded-2xl border-2 text-xs font-mono space-y-1 relative shadow-sm ${
                      paymentNotice.type === "cancelled"
                        ? "bg-amber-50 border-amber-400 text-amber-950"
                        : "bg-red-50 border-red-500 text-red-950"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <div className="flex items-center gap-1.5">
                        <AlertCircle
                          size={16}
                          className={paymentNotice.type === "cancelled" ? "text-[#E06D2D] shrink-0" : "text-red-600 shrink-0"}
                        />
                        <span className="uppercase tracking-wider">{paymentNotice.title}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPaymentNotice(null)}
                        className="w-5 h-5 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-black/70 hover:text-black cursor-pointer"
                        title="Dismiss notice"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <p className="text-[11px] leading-snug font-dm-mono text-black/80">
                      {paymentNotice.message}
                    </p>
                    {paymentNotice.timestamp && (
                      <p className="text-[9.5px] text-black/50 font-mono">
                        Gateway status updated at {paymentNotice.timestamp}
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Checkout Error Notice */}
                {checkoutError && !paymentNotice && (
                  <div className="p-3.5 bg-red-50 border-2 border-red-500 rounded-xl text-red-700 font-mono text-xs font-bold flex items-center gap-2.5 shadow-sm">
                    <AlertCircle size={16} className="shrink-0 text-red-600" />
                    <span>{checkoutError}</span>
                  </div>
                )}

                {/* Checkout Button */}
                {user ? (
                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="w-full bg-[#E06D2D] text-white font-bebas text-xl tracking-wider py-4 border-2 border-black rounded-xl neo-shadow btn-neo-hover flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isCheckingOut ? (
                      <div className="w-6 h-6 border-2 border-white border-t-black rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>PAY VIA RAZORPAY (₹{finalTotal.toLocaleString("en-IN")})</span>
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError("Please fill in your credentials above to proceed with payment.");
                    }}
                    className="w-full bg-[#1a1a1a] text-[#E06D2D] font-bebas text-xl tracking-wider py-4 border-2 border-black rounded-xl neo-shadow flex items-center justify-center gap-2 cursor-pointer hover:bg-black transition-colors"
                  >
                    <Lock size={18} />
                    <span>SIGN IN ABOVE TO PAY (₹{finalTotal.toLocaleString("en-IN")})</span>
                  </button>
                )}

                {/* Test Mode Domestic Instrument Tip */}
                <div className="p-2.5 bg-black/5 rounded-xl border border-black/10 font-mono text-[10px] text-black/70 space-y-1">
                  <div className="flex items-center justify-between font-bold text-black">
                    <span>⚡ RAZORPAY TEST MODE GUIDE:</span>
                    <span className="text-[#E06D2D]">INDIA DOMESTIC</span>
                  </div>
                  <p>• <strong>UPI (Instant)</strong>: Select UPI → enter <code className="bg-white px-1 py-0.5 rounded border border-black/20 text-[#E06D2D]">success@razorpay</code></p>
                  <p>• <strong>Domestic Card</strong>: <code className="bg-white px-1 py-0.5 rounded border border-black/20 text-black">4012 0000 3333 0026</code> (CVV: 123)</p>
                </div>

                {/* Razorpay Encrypted Badge */}
                <div className="flex items-center justify-center gap-2 text-black/50 font-mono text-[10px] uppercase tracking-wider">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span>256-BIT ENCRYPTED RAZORPAY GATEWAY</span>
                </div>

                <button
                  onClick={closeCart}
                  className="w-full text-center font-mono text-xs uppercase tracking-widest text-gray-500 hover:text-black transition-colors py-2 cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
