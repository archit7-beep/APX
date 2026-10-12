"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Package,
  Truck,
  ShieldCheck,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Printer,
  Sparkles,
  MapPin,
  Clock,
  ChevronRight,
  FileText,
} from "lucide-react";
import WavyDivider from "@/components/WavyDivider";

interface OrderDetail {
  id: string;
  userId: string;
  createdAt: string;
  status: string;
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
  dispatchLocation: string;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  wooCommerceOrderId?: number;
  items: Array<{
    id: number;
    name: string;
    price: number;
    quantity: number;
    variant: string;
    serialNumber: string;
    image?: string;
  }>;
  shippingAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
  };
  timeline: Array<{
    step: string;
    date: string;
    completed: boolean;
    description: string;
  }>;
}

function OrderConfirmedContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId");
  const paymentId = searchParams.get("paymentId");

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedTracking, setCopiedTracking] = useState(false);

  useEffect(() => {
    async function loadOrder() {
      if (!orderId) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`/api/orders/${orderId}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.order) {
            setOrder(data.order);
          }
        }
      } catch (err) {
        console.error("Failed to load order telemetry:", err);
      } finally {
        setLoading(false);
      }
    }
    loadOrder();
  }, [orderId]);

  const handleCopyOrderId = () => {
    const textToCopy = orderId || (order ? order.id : "");
    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  const handleCopyTracking = (tracking: string) => {
    navigator.clipboard.writeText(tracking);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F4F1ED] text-black pt-28 pb-20 px-4 sm:px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        
        {/* ─── SUCCESS HERO BANNER ─── */}
        <div className="bg-[#111111] text-white rounded-3xl border-2 border-black p-6 sm:p-10 neo-shadow mb-8 relative overflow-hidden">
          {/* Subtle Orange Glow in Corner */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#E06D2D]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#E06D2D] text-black flex items-center justify-center border-2 border-black shrink-0 neo-shadow-sm shadow-orange-500/20">
                <CheckCircle2 size={36} strokeWidth={2.5} />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono text-[11px] font-bold uppercase tracking-wider mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  PAYMENT VERIFIED • ESCROW CLEARED
                </div>
                <h1 className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-wide leading-none text-white">
                  ORDER CONFIRMED
                </h1>
                <p className="font-dm-mono text-xs sm:text-sm text-white/70 mt-1 max-w-xl">
                  Your payment has cleared through the encrypted Razorpay gateway. Hardware payload dispatched to our Pune SMT assembly bench.
                </p>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
              <button
                onClick={() => window.print()}
                className="flex-1 md:flex-initial bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold py-3 px-4 rounded-xl border border-white/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                title="Print Receipt"
              >
                <Printer size={16} />
                <span>PRINT RECEIPT</span>
              </button>
            </div>
          </div>

          {/* Reference Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/15">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] text-white/50 uppercase font-bold tracking-wider block">
                  ORDER IDENTIFIER
                </span>
                <span className="font-mono text-sm sm:text-base font-black text-[#E06D2D]">
                  {orderId || (order ? order.id : "APX-PENDING-IN")}
                </span>
              </div>
              <button
                onClick={handleCopyOrderId}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/20 cursor-pointer transition-colors"
                title="Copy Order ID"
              >
                {copiedId ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
              <span className="font-mono text-[10px] text-white/50 uppercase font-bold tracking-wider block">
                GATEWAY PAYMENT ID
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold text-white truncate block">
                {paymentId || (order?.paymentMethod?.includes("[") ? order.paymentMethod.split("[")[1]?.replace("]", "") : "pay_verified")}
              </span>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:col-span-2 md:col-span-1">
              <span className="font-mono text-[10px] text-white/50 uppercase font-bold tracking-wider block">
                DISPATCH BENCH
              </span>
              <span className="font-mono text-xs font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <MapPin size={13} className="shrink-0" />
                Hinjawadi Lab 01, Pune
              </span>
            </div>

            {order?.wooCommerceOrderId && (
              <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-3.5 sm:col-span-2 md:col-span-3 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] text-purple-300 uppercase font-bold tracking-wider block">
                    CENTRAL WOOCOMMERCE TRACKING TICKET
                  </span>
                  <span className="font-mono text-sm font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                    WooCommerce Order #{order.wooCommerceOrderId} (Synced &amp; Ready for Processing)
                  </span>
                </div>
                <span className="text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2.5 py-1 rounded-full uppercase font-bold">
                  WC SYNC ACTIVE
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ─── LOGISTICS & TIMELINE CARDS ─── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Tracking Card (1 Col) */}
          <div className="bg-white rounded-3xl border-2 border-black p-6 neo-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-black/60 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                <Truck size={16} className="text-[#E06D2D]" />
                <span>EXPRESS COURIER</span>
              </div>
              <h3 className="font-bebas text-2xl text-black leading-none mb-1">
                BLUEDART TACTICAL AIR
              </h3>
              <p className="font-dm-mono text-xs text-black/70 mb-4">
                Estimated Delivery: <strong className="text-black">2-3 Business Days</strong>
              </p>

              {order?.trackingNumber && (
                <div className="bg-[#F4F1ED] border border-black/20 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-black/50 font-bold uppercase block">WAYBILL TRACKING</span>
                    <span className="font-mono text-xs font-black text-black">{order.trackingNumber}</span>
                  </div>
                  <button
                    onClick={() => handleCopyTracking(order.trackingNumber)}
                    className="p-1.5 text-black/60 hover:text-black cursor-pointer"
                    title="Copy Tracking Number"
                  >
                    {copiedTracking ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-black/60">CARRIER STATUS</span>
              <span className="text-emerald-600 uppercase">MANIFEST CREATED</span>
            </div>
          </div>

          {/* Interactive Timeline (2 Cols) */}
          <div className="md:col-span-2 bg-white rounded-3xl border-2 border-black p-6 sm:p-8 neo-shadow">
            <h3 className="font-bebas text-2xl tracking-wide text-black mb-4 flex items-center justify-between">
              <span>DISPATCH TELEMETRY PIPELINE</span>
              <span className="font-mono text-xs text-emerald-600 font-bold">PHASE 1 / 3 COMPLETE</span>
            </h3>

            <div className="space-y-4">
              {/* Step 1: Cleared */}
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 border-2 border-black">
                  <Check size={16} strokeWidth={3} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-mono text-xs font-black text-black uppercase">
                      RAZORPAY PAYMENT VERIFIED &amp; ESCROW CLEARED
                    </h4>
                    <span className="text-[10px] font-mono text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-full">
                      COMPLETED
                    </span>
                  </div>
                  <p className="font-dm-mono text-xs text-black/60 mt-0.5">
                    Transaction authenticated. Anti-fraud telemetry passed. Hardware payload queued for assembly.
                  </p>
                </div>
              </div>

              {/* Step 2: SMT Assembly */}
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#E06D2D] text-black flex items-center justify-center shrink-0 border-2 border-black animate-pulse">
                  <span className="font-mono text-xs font-black">02</span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-mono text-xs font-black text-black uppercase">
                      SMT SURFACE MOUNT ASSEMBLY &amp; ZERO-LATENCY QA
                    </h4>
                    <span className="text-[10px] font-mono text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded-full">
                      IN QUEUE (LAB BENCH 01)
                    </span>
                  </div>
                  <p className="font-dm-mono text-xs text-black/60 mt-0.5">
                    Acoustic switch balancing, optical laser alignment, and mil-spec stress testing underway.
                  </p>
                </div>
              </div>

              {/* Step 3: Sealed & Handover */}
              <div className="flex items-start gap-3.5 opacity-50">
                <div className="w-8 h-8 rounded-full bg-black/10 text-black flex items-center justify-center shrink-0 border-2 border-black">
                  <span className="font-mono text-xs font-black">03</span>
                </div>
                <div className="min-w-0">
                  <h4 className="font-mono text-xs font-black text-black uppercase">
                    ESD ANTI-STATIC SEAL &amp; BLUEDART HANDOVER
                  </h4>
                  <p className="font-dm-mono text-xs text-black/60 mt-0.5">
                    Package sealed in ballistic vapor-shield packaging and handed to express air courier.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── HARDWARE ITEMS MANIFEST ─── */}
        {order && order.items && order.items.length > 0 && (
          <div className="bg-white rounded-3xl border-2 border-black p-6 sm:p-8 neo-shadow mb-8">
            <h3 className="font-bebas text-2xl tracking-wide text-black mb-4 flex items-center justify-between border-b border-black/10 pb-3">
              <span>ACQUIRED HARDWARE MANIFEST</span>
              <span className="font-mono text-xs text-black/60">{order.items.length} UNIT(S)</span>
            </h3>

            <div className="divide-y divide-black/10">
              {order.items.map((it, idx) => (
                <div key={idx} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 h-14 bg-[#111111] rounded-xl border border-black flex items-center justify-center shrink-0 overflow-hidden relative">
                      {it.image ? (
                        <Image
                          src={it.image}
                          alt={it.name}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package size={24} className="text-[#E06D2D]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bebas text-xl text-black truncate leading-tight">
                        {it.name}
                      </h4>
                      <p className="font-mono text-xs text-black/60">
                        Variant: <strong className="text-black">{it.variant}</strong> • Qty: {it.quantity}
                      </p>
                      {it.serialNumber && (
                        <p className="font-mono text-[10px] text-[#E06D2D] font-bold mt-0.5">
                          Assigned Serial: {it.serialNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-bebas text-2xl text-black leading-none block">
                      ₹{(it.price * it.quantity).toLocaleString("en-IN")}
                    </span>
                    <span className="font-mono text-[10px] text-black/50">
                      ₹{it.price.toLocaleString("en-IN")} each
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Financial Summary */}
            <div className="mt-6 pt-4 border-t border-black/10 space-y-1.5 max-w-xs ml-auto font-mono text-xs">
              <div className="flex items-center justify-between text-black/70">
                <span>Subtotal</span>
                <span>₹{order.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex items-center justify-between text-black/70">
                <span>Shipping</span>
                <span>{order.shippingFee === 0 ? "FREE" : `₹${order.shippingFee}`}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex items-center justify-between text-[#E06D2D] font-bold">
                  <span>Discount Applied</span>
                  <span>-₹{order.discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-black/15 font-black text-sm text-black">
                <span>Total Paid</span>
                <span className="font-bebas text-2xl text-[#E06D2D]">
                  ₹{order.total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ─── BOTTOM NAVIGATION HUBS ─── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/account"
            className="w-full sm:w-auto bg-[#111111] hover:bg-black text-white font-bebas text-xl tracking-wider py-4 px-8 rounded-2xl border-2 border-black neo-shadow btn-neo-hover flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck size={20} className="text-[#E06D2D]" />
            <span>TRACK ORDER IN OPERATIVE PORTAL</span>
            <ArrowRight size={18} />
          </Link>

          <Link
            href="/shop"
            className="w-full sm:w-auto bg-[#E06D2D] hover:bg-[#c95c20] text-black font-bebas text-xl tracking-wider py-4 px-8 rounded-2xl border-2 border-black neo-shadow btn-neo-hover flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>CONTINUE SHOPPING</span>
            <ChevronRight size={18} />
          </Link>
        </div>

      </div>
    </div>
  );
}

export default function OrderConfirmedPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F1ED] flex items-center justify-center font-mono text-sm">
          Loading order telemetry...
        </div>
      }
    >
      <OrderConfirmedContent />
    </Suspense>
  );
}
