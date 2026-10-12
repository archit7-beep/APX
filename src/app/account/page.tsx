"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import {
  Package,
  ShieldCheck,
  MapPin,
  LogOut,
  User,
  KeyRound,
  Mail,
  Phone,
  CheckCircle2,
  Clock,
  Truck,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Printer,
  ArrowRight,
  Cpu,
  RefreshCw,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import WavyDivider from "@/components/WavyDivider";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  variant: string;
  serialNumber: string;
}

interface OrderTimelineStep {
  step: string;
  date: string;
  completed: boolean;
  description: string;
}

interface Order {
  id: string;
  userId: string;
  createdAt: string;
  status: "PROCESSING" | "ASSEMBLY & SMT QA" | "DISPATCHED" | "IN TRANSIT" | "DELIVERED";
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
  dispatchLocation: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  shippingAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
  };
  paymentMethod: string;
  paymentStatus: "PAID" | "PENDING";
  timeline: OrderTimelineStep[];
  wooCommerceOrderId?: number;
}

function AccountPageContent() {
  const { user, isLoading, error, clearError, checkAuth, login, register, logout, updateProfile } = useAuthStore();
  const searchParams = useSearchParams();
  const confirmedOrderId = searchParams.get("confirmed");
  
  // Auth Form State
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [formMsg, setFormMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Authenticated State
  const [activeTab, setActiveTab] = useState<"orders" | "address" | "warranty">("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Address edit state
  const [editStreet, setEditStreet] = useState("");
  const [editCity, setEditCity] = useState("");
  const [editState, setEditState] = useState("");
  const [editPostalCode, setEditPostalCode] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [addressSaved, setAddressSaved] = useState(false);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (user) {
      setEditStreet(user.shippingAddress?.street || "");
      setEditCity(user.shippingAddress?.city || "");
      setEditState(user.shippingAddress?.state || "");
      setEditPostalCode(user.shippingAddress?.postalCode || "");
      setEditPhone(user.phone || "");
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch("/api/orders", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const loadedOrders: Order[] = data.orders || [];
        setOrders(loadedOrders);
        if (confirmedOrderId) {
          const matched = loadedOrders.find((o) => o.id === confirmedOrderId);
          if (matched) {
            setSelectedOrder(matched);
            setActiveTab("orders");
          }
        }
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormMsg(null);
    setIsSubmitting(true);

    const res = await login(email, password);
    setIsSubmitting(false);
    if (!res.success) {
      setFormMsg({ type: "error", text: res.error || "Authentication failed." });
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormMsg(null);
    setIsSubmitting(true);

    const res = await register(name, email, password, phone);
    setIsSubmitting(false);
    if (!res.success) {
      setFormMsg({ type: "error", text: res.error || "Registration failed." });
    }
  };

  const handleDemoLogin = async (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setFormMsg(null);
    setIsSubmitting(true);
    const res = await login(demoEmail, demoPass);
    setIsSubmitting(false);
    if (!res.success) {
      setFormMsg({ type: "error", text: res.error || "Demo login failed." });
    }
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddressSaved(false);
    const res = await updateProfile({
      phone: editPhone,
      shippingAddress: {
        street: editStreet,
        city: editCity,
        state: editState,
        postalCode: editPostalCode,
        country: "India",
      },
    });
    if (res.success) {
      setAddressSaved(true);
      setTimeout(() => setAddressSaved(false), 4000);
    }
  };

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "PROCESSING":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-100 text-amber-900 border border-amber-300">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            PROCESSING // SMT QUEUE
          </span>
        );
      case "ASSEMBLY & SMT QA":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-blue-100 text-blue-900 border border-blue-300">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            ASSEMBLY &amp; SMT QA
          </span>
        );
      case "DISPATCHED":
      case "IN TRANSIT":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-purple-100 text-purple-900 border border-purple-300">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
            IN TRANSIT // BLUEDART AIR
          </span>
        );
      case "DELIVERED":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-100 text-emerald-900 border border-emerald-300">
            <CheckCircle2 size={12} className="text-emerald-600" />
            DELIVERED &amp; OPERATIONAL
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-gray-100 text-gray-800 border border-gray-300">
            {status}
          </span>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F4F1ED] flex flex-col items-center justify-center select-none pt-20">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-black border-t-[#E06D2D] rounded-full animate-spin" />
          <span className="font-mono text-xs uppercase tracking-widest text-black/70 font-bold">
            CONNECTING TO APOCALYPSE TELEMETRY MATRIX...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F1ED] select-none">
      {/* Top Navbar Clearance */}
      <div className="h-20 bg-[#F4F1ED]" />

      {/* ─── PAGE HERO BANNER ─── */}
      <div className="bg-[#111111] text-[#F4F1ED] pt-12 pb-14 px-6 md:px-12 border-b-4 border-[#E06D2D]">
        <div className="max-w-[1550px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E06D2D] animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E06D2D] font-bold">
                OPERATIVE COMMAND CENTER // PUNE LABS
              </span>
            </div>
            <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl text-white leading-none">
              {user ? `WELCOME, ${user.name.toUpperCase()}` : "OPERATIVE ACCESS"}
            </h1>
            <p className="font-mono text-white/60 text-xs sm:text-sm mt-2 max-w-xl leading-relaxed">
              {user
                ? "Manage your tactical gear orders, SMT calibration telemetry, shipping coordinates, and mil-spec warranties."
                : "Enter your encrypted credentials to access your hardware arsenal and live dispatch tracking."}
            </p>
          </div>

          {user && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-[#1c1d22] border-2 border-white/20 px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-md">
                <div className="w-10 h-10 rounded-xl bg-[#E06D2D] text-black font-bebas text-2xl flex items-center justify-center font-bold">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-white font-bold tracking-wider">{user.loyaltyTier}</span>
                    <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                      ACTIVE
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#E06D2D] font-bold">
                    {user.points.toLocaleString("en-IN")} TELEMETRY PTS
                  </span>
                </div>
              </div>
              <button
                onClick={() => logout()}
                className="flex items-center gap-2 bg-[#dc2626] hover:bg-[#b91c1c] text-white font-mono text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-xl border-2 border-black neo-shadow-sm cursor-pointer transition-colors"
              >
                <LogOut size={14} />
                <span>SIGN OUT</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ─── MAIN CONTENT CONTAINER ─── */}
      <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-10">
        {!user ? (
          /* ─── UNAUTHENTICATED: LOGIN / REGISTER FORMS ─── */
          <div className="max-w-xl mx-auto">
            {/* Mode Switcher Tabs */}
            <div className="flex rounded-2xl border-2 border-black bg-white p-1.5 mb-8 neo-shadow">
              <button
                onClick={() => {
                  setAuthMode("login");
                  setFormMsg(null);
                  clearError();
                }}
                className={`flex-1 py-3 rounded-xl font-mono text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  authMode === "login"
                    ? "bg-[#111111] text-white shadow-md"
                    : "text-black/70 hover:text-black hover:bg-black/5"
                }`}
              >
                OPERATIVE SIGN IN
              </button>
              <button
                onClick={() => {
                  setAuthMode("register");
                  setFormMsg(null);
                  clearError();
                }}
                className={`flex-1 py-3 rounded-xl font-mono text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  authMode === "register"
                    ? "bg-[#E06D2D] text-black shadow-md"
                    : "text-black/70 hover:text-black hover:bg-black/5"
                }`}
              >
                REGISTER NEW OPERATIVE
              </button>
            </div>

            {/* Form Container Card */}
            <div className="bg-white border-3 border-black rounded-3xl p-8 sm:p-10 neo-shadow-lg relative overflow-hidden">
              {/* Decorative Corner Tag */}
              <div className="absolute top-0 right-0 bg-[#E06D2D] text-black font-mono text-[9px] font-black uppercase tracking-widest px-4 py-1 rounded-bl-xl border-l-2 border-b-2 border-black">
                {authMode === "login" ? "256-BIT ENCRYPTED" : "+250 BONUS PTS"}
              </div>

              {formMsg && (
                <div
                  className={`mb-6 p-4 rounded-xl border-2 flex items-center gap-3 font-mono text-xs font-bold ${
                    formMsg.type === "success"
                      ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                      : "bg-red-50 border-red-500 text-red-800"
                  }`}
                >
                  {formMsg.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                  <span>{formMsg.text}</span>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 rounded-xl border-2 border-red-500 bg-red-50 text-red-800 flex items-center gap-3 font-mono text-xs font-bold">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              {authMode === "login" ? (
                /* SIGN IN FORM */
                <form onSubmit={handleLoginSubmit} className="space-y-5">
                  <div>
                    <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                      OPERATIVE EMAIL
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={18} />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="operative@apocalypse.in"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3.5 pl-12 pr-4 font-mono text-sm text-black placeholder-black/30 focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                      SECURITY ENCRYPTION KEY (PASSWORD)
                    </label>
                    <div className="relative">
                      <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={18} />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3.5 pl-12 pr-4 font-mono text-sm text-black placeholder-black/30 focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full button-apocalypse bg-[#111111] hover:bg-black text-[#F4F1ED] font-mono text-sm font-bold uppercase tracking-widest py-4 rounded-xl border-2 border-black neo-shadow flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-[#E06D2D] rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>VERIFY &amp; ACCESS DASHBOARD</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* REGISTER FORM */
                <form onSubmit={handleRegisterSubmit} className="space-y-5">
                  <div>
                    <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                      FULL OPERATIVE NAME
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={18} />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Deshmukh"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3.5 pl-12 pr-4 font-mono text-sm text-black placeholder-black/30 focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                      OPERATIVE EMAIL ADDRESS
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={18} />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="aarav@apocalypse.in"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3.5 pl-12 pr-4 font-mono text-sm text-black placeholder-black/30 focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                      PHONE CONTACT (FOR DISPATCH SMS)
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={18} />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98234 11099"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3.5 pl-12 pr-4 font-mono text-sm text-black placeholder-black/30 focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                      SECURITY ENCRYPTION KEY (PASSWORD)
                    </label>
                    <div className="relative">
                      <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={18} />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3.5 pl-12 pr-4 font-mono text-sm text-black placeholder-black/30 focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full button-apocalypse bg-[#E06D2D] hover:bg-[#c95c20] text-black font-mono text-sm font-bold uppercase tracking-widest py-4 rounded-xl border-2 border-black neo-shadow flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-black border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>INITIALIZE OPERATIVE ACCOUNT (+250 PTS)</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* 1-CLICK DEMO LOGIN BUTTONS */}
              <div className="mt-8 pt-6 border-t-2 border-black/10">
                <p className="font-mono text-xs uppercase tracking-wider text-black/60 font-bold mb-3 text-center">
                  QUICK PREVIEW // DEMO OPERATIVE ACCOUNTS:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleDemoLogin("aarav@apocalypse.in", "apocalypse123")}
                    className="flex items-center justify-between p-3 rounded-xl border-2 border-black bg-[#F4F1ED] hover:bg-black hover:text-white transition-colors cursor-pointer group text-left"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold block">AARAV DESHMUKH</span>
                      <span className="font-mono text-[10px] text-black/60 group-hover:text-white/70 block">
                        2 Orders // Operative
                      </span>
                    </div>
                    <Sparkles size={16} className="text-[#E06D2D]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDemoLogin("archit@apocalypse.in", "archit2026")}
                    className="flex items-center justify-between p-3 rounded-xl border-2 border-black bg-[#F4F1ED] hover:bg-black hover:text-white transition-colors cursor-pointer group text-left"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold block">ARCHIT SALI</span>
                      <span className="font-mono text-[10px] text-black/60 group-hover:text-white/70 block">
                        Founder // Architect
                      </span>
                    </div>
                    <Sparkles size={16} className="text-[#E06D2D]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ─── AUTHENTICATED: OPERATIVE COMMAND CENTER ─── */
          <div>
            {/* Live Order Confirmation Banner if confirmed query param present */}
            {confirmedOrderId && (
              <div className="mb-8 p-6 sm:p-8 bg-[#111111] text-white rounded-3xl border-2 border-black neo-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 border-2 border-black neo-shadow-sm">
                    <CheckCircle2 size={30} strokeWidth={2.5} />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      RAZORPAY PAYMENT VERIFIED • ESCROW CLEARED
                    </div>
                    <h2 className="font-bebas text-3xl sm:text-4xl text-white leading-none mt-1">
                      ORDER #{confirmedOrderId} CONFIRMED &amp; IN QUEUE
                    </h2>
                    <p className="font-dm-mono text-xs text-white/70 mt-1">
                      Payload assigned to Pune SMT assembly line. Your order spec sheet and BlueDart waybill are displayed below.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-3 mb-8 border-b-2 border-black/15 pb-4">
              <button
                onClick={() => setActiveTab("orders")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider border-2 border-black transition-all cursor-pointer ${
                  activeTab === "orders"
                    ? "bg-[#111111] text-white neo-shadow-sm"
                    : "bg-white text-black hover:bg-black/5"
                }`}
              >
                <Package size={16} />
                <span>ORDER ARSENAL ({orders.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("address")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider border-2 border-black transition-all cursor-pointer ${
                  activeTab === "address"
                    ? "bg-[#111111] text-white neo-shadow-sm"
                    : "bg-white text-black hover:bg-black/5"
                }`}
              >
                <MapPin size={16} />
                <span>SHIPPING COORDINATES</span>
              </button>

              <button
                onClick={() => setActiveTab("warranty")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider border-2 border-black transition-all cursor-pointer ${
                  activeTab === "warranty"
                    ? "bg-[#111111] text-white neo-shadow-sm"
                    : "bg-white text-black hover:bg-black/5"
                }`}
              >
                <ShieldCheck size={16} />
                <span>HARDWARE WARRANTY &amp; TELEMETRY</span>
              </button>
            </div>

            {/* ─── TAB 1: ORDERS ARSENAL ─── */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-bebas text-3xl md:text-4xl text-black">
                      YOUR HARDWARE ORDERS &amp; DISPATCHES
                    </h2>
                    <p className="font-mono text-xs text-black/60">
                      Real-time SMT cleanroom telemetry &amp; courier tracking from Pune, India.
                    </p>
                  </div>
                  <button
                    onClick={fetchOrders}
                    className="flex items-center gap-2 font-mono text-xs text-black font-bold uppercase px-3 py-2 bg-white border-2 border-black rounded-xl hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    <RefreshCw size={14} className={loadingOrders ? "animate-spin" : ""} />
                    <span>REFRESH</span>
                  </button>
                </div>

                {loadingOrders ? (
                  <div className="p-12 text-center bg-white rounded-3xl border-2 border-black">
                    <div className="w-8 h-8 border-3 border-black border-t-[#E06D2D] rounded-full animate-spin mx-auto mb-3" />
                    <span className="font-mono text-xs font-bold text-black/70">SYNCING ORDER DATABASE...</span>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="p-16 text-center bg-white rounded-3xl border-3 border-black neo-shadow-lg">
                    <Package size={48} className="mx-auto text-black/30 mb-4" />
                    <h3 className="font-bebas text-3xl text-black mb-2">NO GEAR ACQUIRED YET</h3>
                    <p className="font-mono text-xs text-black/60 max-w-md mx-auto mb-6">
                      Your arsenal inventory is currently empty. Explore our small-batch electronics engineered in Pune.
                    </p>
                    <Link
                      href="/shop"
                      className="button-apocalypse inline-flex items-center gap-2 bg-[#E06D2D] text-black font-mono text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-xl border-2 border-black neo-shadow"
                    >
                      <span>ACQUIRE ARSENAL</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="bg-white border-3 border-black rounded-3xl p-6 sm:p-8 neo-shadow-lg transition-all"
                      >
                        {/* Order Card Header */}
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b-2 border-black/10">
                          <div>
                            <div className="flex flex-wrap items-center gap-3 mb-2">
                              <span className="font-bebas text-2xl md:text-3xl text-black tracking-wider">
                                {order.id}
                              </span>
                              {getStatusBadge(order.status)}
                              {order.wooCommerceOrderId && (
                                <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-300">
                                  WC #{order.wooCommerceOrderId}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-black/60">
                              <span>
                                PLACED:{" "}
                                <strong className="text-black">
                                  {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })}
                                </strong>
                              </span>
                              <span>
                                DISPATCH FROM: <strong className="text-black">{order.dispatchLocation}</strong>
                              </span>
                              <span>
                                TRACKING:{" "}
                                <strong className="text-[#E06D2D] underline font-bold">
                                  {order.trackingNumber}
                                </strong>
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <span className="font-mono text-[10px] text-black/50 uppercase block">TOTAL CHARGE</span>
                              <span className="font-bebas text-2xl md:text-3xl text-[#E06D2D] leading-none">
                                ₹{order.total.toLocaleString("en-IN")}
                              </span>
                            </div>
                            <button
                              onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                              className="px-4 py-2.5 rounded-xl border-2 border-black bg-[#F4F1ED] hover:bg-black hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                            >
                              {selectedOrder?.id === order.id ? "HIDE TELEMETRY" : "VIEW DETAILS"}
                            </button>
                          </div>
                        </div>

                        {/* Items Grid */}
                        <div className="py-6 space-y-4">
                          {order.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#F4F1ED] border border-black/10"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center font-mono text-xs font-black shrink-0">
                                  {idx + 1}x
                                </div>
                                <div>
                                  <h4 className="font-bebas text-xl text-black leading-tight">{item.name}</h4>
                                  <div className="flex flex-wrap gap-2 font-mono text-[11px] text-black/60">
                                    <span>VARIANT: <strong>{item.variant}</strong></span>
                                    <span>•</span>
                                    <span>SERIAL: <strong className="text-black font-mono">{item.serialNumber}</strong></span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right sm:shrink-0">
                                <span className="font-mono text-sm font-bold text-black">
                                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Expanded Order Telemetry & Step Tracking */}
                        {selectedOrder?.id === order.id && (
                          <div className="mt-4 pt-6 border-t-2 border-black/10 bg-[#111111] text-white rounded-2xl p-6 md:p-8 space-y-6">
                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                              <div className="flex items-center gap-2">
                                <Cpu size={18} className="text-[#E06D2D]" />
                                <h3 className="font-mono text-xs md:text-sm font-bold uppercase tracking-wider text-white">
                                  LIVE SMT &amp; DISPATCH TELEMETRY
                                </h3>
                              </div>
                              <span className="font-mono text-xs text-[#E06D2D] font-bold">
                                {order.carrier}
                              </span>
                            </div>

                            {/* Timeline Stepper */}
                            <div className="space-y-4">
                              {order.timeline.map((step, stepIdx) => (
                                <div key={stepIdx} className="flex items-start gap-4">
                                  <div className="pt-0.5">
                                    {step.completed ? (
                                      <div className="w-6 h-6 rounded-full bg-[#E06D2D] text-black flex items-center justify-center font-bold text-xs">
                                        ✓
                                      </div>
                                    ) : (
                                      <div className="w-6 h-6 rounded-full border-2 border-white/40 bg-white/5 flex items-center justify-center font-mono text-[10px] text-white/50">
                                        {stepIdx + 1}
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <span className={`font-mono text-xs font-bold ${step.completed ? "text-white" : "text-white/50"}`}>
                                        {step.step}
                                      </span>
                                      <span className="font-mono text-[11px] text-[#E06D2D]">{step.date}</span>
                                    </div>
                                    <p className="font-mono text-[11px] text-white/60 mt-0.5">{step.description}</p>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Shipping Coordinates & Payment Breakdown */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10 font-mono text-xs">
                              <div>
                                <span className="text-white/40 uppercase block mb-1 font-bold">DISPATCH ADDRESS</span>
                                <p className="text-white/90 leading-relaxed">
                                  {order.shippingAddress.name} ({order.shippingAddress.phone})<br />
                                  {order.shippingAddress.street}<br />
                                  {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.postalCode}
                                </p>
                              </div>
                              <div>
                                <span className="text-white/40 uppercase block mb-1 font-bold">PAYMENT &amp; LOGISTICS</span>
                                <p className="text-white/90 leading-relaxed">
                                  METHOD: {order.paymentMethod}<br />
                                  PAYMENT STATUS: <span className="text-emerald-400 font-bold">{order.paymentStatus}</span><br />
                                  ESTIMATED DELIVERY: <span className="text-amber-400 font-bold">{order.estimatedDelivery}</span>
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ─── TAB 2: SHIPPING COORDINATES ─── */}
            {activeTab === "address" && (
              <div className="max-w-2xl bg-white border-3 border-black rounded-3xl p-8 sm:p-10 neo-shadow-lg">
                <div className="mb-6">
                  <h2 className="font-bebas text-3xl md:text-4xl text-black">SHIPPING &amp; DISPATCH COORDINATES</h2>
                  <p className="font-mono text-xs text-black/60">
                    Saved coordinates used for rapid cleanroom hardware dispatches.
                  </p>
                </div>

                {addressSaved && (
                  <div className="mb-6 p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-800 flex items-center gap-3 font-mono text-xs font-bold">
                    <CheckCircle2 size={18} />
                    <span>Coordinates updated and synchronized with Apocalypse Logistics matrix!</span>
                  </div>
                )}

                <form onSubmit={handleSaveAddress} className="space-y-5">
                  <div>
                    <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                      DISPATCH STREET ADDRESS
                    </label>
                    <input
                      type="text"
                      required
                      value={editStreet}
                      onChange={(e) => setEditStreet(e.target.value)}
                      placeholder="Plot 42, Hinjawadi Phase 2, IT Park Road"
                      className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3 px-4 font-mono text-sm text-black focus:outline-none focus:border-[#E06D2D]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                        CITY
                      </label>
                      <input
                        type="text"
                        required
                        value={editCity}
                        onChange={(e) => setEditCity(e.target.value)}
                        placeholder="Pune"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3 px-4 font-mono text-sm text-black focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                        STATE
                      </label>
                      <input
                        type="text"
                        required
                        value={editState}
                        onChange={(e) => setEditState(e.target.value)}
                        placeholder="Maharashtra"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3 px-4 font-mono text-sm text-black focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                        POSTAL PIN CODE
                      </label>
                      <input
                        type="text"
                        required
                        value={editPostalCode}
                        onChange={(e) => setEditPostalCode(e.target.value)}
                        placeholder="411057"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3 px-4 font-mono text-sm text-black focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs uppercase font-bold text-black/80 mb-2">
                        CONTACT PHONE
                      </label>
                      <input
                        type="tel"
                        required
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        placeholder="+91 98234 11099"
                        className="w-full bg-[#F4F1ED] border-2 border-black rounded-xl py-3 px-4 font-mono text-sm text-black focus:outline-none focus:border-[#E06D2D]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full button-apocalypse bg-[#111111] hover:bg-black text-[#F4F1ED] font-mono text-xs font-bold uppercase tracking-widest py-4 rounded-xl border-2 border-black neo-shadow cursor-pointer mt-2"
                  >
                    SAVE DISPATCH COORDINATES
                  </button>
                </form>
              </div>
            )}

            {/* ─── TAB 3: WARRANTY & TELEMETRY ─── */}
            {activeTab === "warranty" && (
              <div className="space-y-6 max-w-4xl">
                <div className="bg-white border-3 border-black rounded-3xl p-8 neo-shadow-lg">
                  <h2 className="font-bebas text-3xl md:text-4xl text-black mb-2">MIL-SPEC 810H HARDWARE WARRANTY</h2>
                  <p className="font-mono text-xs text-black/60 mb-6">
                    All Apocalypse Tech devices are backed by a 2-Year Comprehensive Cleanroom Repair Warranty with Right-to-Repair open schematics.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-[#F4F1ED] border-2 border-black space-y-2">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="text-emerald-600" size={20} />
                        <span className="font-mono text-xs font-bold uppercase">ZERO QUESTIONS REPLACEMENT</span>
                      </div>
                      <p className="font-mono text-xs text-black/70 leading-relaxed">
                        If a switch, sensor, or DAC fails due to factory defect within 24 months, we ship an immediate replacement unit from our Pune lab.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#F4F1ED] border-2 border-black space-y-2">
                      <div className="flex items-center gap-2">
                        <Cpu className="text-[#E06D2D]" size={20} />
                        <span className="font-mono text-xs font-bold uppercase">RIGHT TO REPAIR SCHEMATICS</span>
                      </div>
                      <p className="font-mono text-xs text-black/70 leading-relaxed">
                        Order hot-swap PCB assemblies, replacement batteries, and custom switch plates directly through our support channel.
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t-2 border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="font-mono text-xs text-black/70">
                      Need cleanroom assistance? Connect directly with our Pune engineering team.
                    </span>
                    <Link
                      href="/contact"
                      className="button-apocalypse inline-flex items-center gap-2 bg-[#E06D2D] text-black font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl border-2 border-black neo-shadow"
                    >
                      <span>TRANSMIT INQUIRY</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F1ED] flex items-center justify-center font-mono text-sm">
          Loading operative portal...
        </div>
      }
    >
      <AccountPageContent />
    </Suspense>
  );
}
