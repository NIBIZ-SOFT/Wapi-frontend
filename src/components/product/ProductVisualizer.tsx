"use client";

import { ProductSlug } from "@/src/data/productVisualData";
import {
  ArrowRight,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Headphones,
  Megaphone,
  MessageSquare,
  Mic,
  PhoneCall,
  Send,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import React, { useEffect, useState } from "react";
import { useLandingLocale } from "../landing/LandingLocaleContext";

interface ProductVisualizerProps {
  slug: ProductSlug;
}

const ProductVisualizer: React.FC<ProductVisualizerProps> = ({ slug }) => {
  const prefersReducedMotion = useReducedMotion();
  const { locale } = useLandingLocale();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => (t + 1) % 4);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  if (slug === "broadcast_bulk_messages") {
    const counts = [2480, 4960, 7840, 10250];
    const currentSent = counts[tick];
    const segments = [
      { label: locale === "bn" ? "VIP ক্রেতা (৩,২০০)" : "VIP Buyers (3,200)", pct: "99.4%" },
      { label: locale === "bn" ? "অ্যাড লিডস (৪,৮৫০)" : "Meta Ad Leads (4,850)", pct: "98.1%" },
      { label: locale === "bn" ? "রিপিট অর্ডার (২,২০০)" : "Repeat Orders (2,200)", pct: "97.6%" },
    ];

    return (
      <div
        style={{
          background:
            "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.14) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
        }}
        className="relative rounded-3xl text-(--landing-text-dark) p-5 sm:p-6 border border-emerald-200/90 shadow-xl overflow-hidden"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold tracking-wide text-primary uppercase">
              {locale === "bn" ? "লাইভ ব্রডকাস্ট ইঞ্জিন" : "LIVE CAMPAIGN DISPATCH"}
            </span>
          </div>
          <span className="text-xs font-mono bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full font-bold">
            Official Meta API
          </span>
        </div>

        {/* Source Template Card */}
        <div className="rounded-2xl bg-white/95 border border-emerald-200/80 p-4 mb-5 shadow-2xs">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Megaphone size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-(--landing-text-dark)">
                {locale === "bn" ? "উইন্টার ক্লিয়ারেন্স অফার • ক্যারোসেল" : "Seasonal Flash Offer • Carousel"}
              </p>
              <p className="text-[11px] text-slate-500">
                {"Hi {{name}}, your exclusive {{discount}}% offer is live!"}
              </p>
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div className="mt-3 space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-600 font-medium">
                {locale === "bn" ? "ডেলিভারি হচ্ছে" : "Delivering Batch"}
              </span>
              <span className="font-mono font-bold text-primary">
                {currentSent.toLocaleString()} / 10,250
              </span>
            </div>
            <div className="h-2 rounded-full bg-emerald-100 overflow-hidden">
              <motion.div
                animate={{ width: `${((tick + 1) / 4) * 100}%` }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.6 }}
                className="h-full bg-gradient-to-r from-primary to-emerald-400 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Animated Packet Flow Dots */}
        <div className="flex items-center justify-center gap-3 my-3">
          {[0, 1, 2, 3, 4].map((dot) => (
            <motion.span
              key={dot}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, 5, 0], opacity: [0.4, 1, 0.4] }
              }
              transition={{ duration: 1.2, delay: dot * 0.15, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-primary"
            />
          ))}
        </div>

        {/* Target Audience Rows */}
        <div className="space-y-2.5">
          {segments.map((seg, idx) => (
            <motion.div
              key={idx}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      borderColor:
                        tick % 3 === idx ? "rgba(5,150,105,0.7)" : "rgba(167,243,208,0.8)",
                    }
              }
              className="flex items-center justify-between rounded-xl bg-white/90 border px-4 py-2.5 shadow-2xs"
            >
              <div className="flex items-center gap-2.5">
                <Send size={14} className="text-primary" />
                <span className="text-xs font-semibold text-(--landing-text-dark)">{seg.label}</span>
              </div>
              <span className="text-xs font-mono font-bold text-primary">{seg.pct}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "shared_team_inbox") {
    const activeChannel = tick % 3;
    const agents = ["Sara (Care)", "Tariq (Sales)", "AI Fallback"];
    return (
      <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-primary" />
            <span className="text-xs font-black text-(--landing-text-dark) uppercase">
              {locale === "bn" ? "ইউনিফাইড টিম ইনবক্স" : "SHARED TEAM INBOX"}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
            <PhoneCall size={12} /> SIP (100)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Left Queue */}
          <div className="sm:col-span-5 space-y-2">
            {[
              { name: "Rsm Monaem", tag: "WhatsApp", preview: "Casual blazer price?" },
              { name: "Nadia Karim", tag: "CTWA Ad", preview: "Pre-order details" },
              { name: "Imran Hossain", tag: "Instagram", preview: "Delivery to Dhaka?" },
            ].map((item, i) => (
              <motion.div
                key={i}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: activeChannel === i ? 1.02 : 1 }
                }
                className={`rounded-xl p-2.5 border transition-colors ${
                  activeChannel === i
                    ? "bg-emerald-50/80 border-primary/40"
                    : "bg-slate-50 border-slate-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-(--landing-text-dark)">{item.name}</span>
                  <span className="text-[10px] font-bold text-primary">{item.tag}</span>
                </div>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.preview}</p>
              </motion.div>
            ))}
          </div>

          {/* Right Active Conversation */}
          <div className="sm:col-span-7 rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                <UserCheck size={13} className="text-primary" />
                {agents[activeChannel]}
              </span>
              <span className="text-[10px] font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Clock size={10} /> SLA 02:15
              </span>
            </div>

            <div className="space-y-2">
              <div className="bg-white border border-slate-200 rounded-xl rounded-tl-none px-3 py-2 text-[11px] text-slate-700 max-w-[85%]">
                {locale === "bn"
                  ? "ভাই, এই ব্লেজারটা কি এম সাইজে হবে?"
                  : "Hi, is this blazer available in size M?"}
              </div>
              <motion.div
                key={activeChannel}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="ml-auto bg-primary text-white rounded-xl rounded-tr-none px-3 py-2 text-[11px] max-w-[90%]"
              >
                {locale === "bn"
                  ? "জি স্যার! স্টকে আছে — ছবি ও দাম পাঠিয়ে দিচ্ছি।"
                  : "Yes! In stock in M & L — sending product card & price now."}
              </motion.div>
            </div>

            <div className="flex items-center gap-1.5 pt-1 border-t border-slate-200/70 text-[10px] text-slate-500">
              <Sparkles size={11} className="text-primary" />
              <span>
                {locale === "bn" ? "টিম ব্যস্ত থাকলে অটো AI ফলব্যাক চালু" : "Auto AI fallback active if team busy"}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "automation_builder") {
    const nodes = [
      { id: 0, title: locale === "bn" ? "ট্রিগার: মেসেজ / অ্যাড" : "Trigger: Keyword / Ad", sub: "Price, Order, CTWA" },
      { id: 1, title: locale === "bn" ? "AI নলেজ ক্লাসিফায়ার" : "AI Intent Classifier", sub: "Gemini Product Lookup" },
      { id: 2, title: locale === "bn" ? "প্রোডাক্ট কার্ড ও ভেরিয়েশন" : "Send Product & Variations", sub: "Photo + ৳ Price + Link" },
      { id: 3, title: locale === "bn" ? "CRM সেভ / হিউম্যান ট্রান্সফার" : "Save Order / Human Handover", sub: "Pipeline + Live Agent" },
    ];
    return (
      <div
        style={{
          background:
            "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.14) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
        }}
        className="rounded-3xl text-(--landing-text-dark) p-5 sm:p-6 border border-emerald-200/90 shadow-xl space-y-3"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-primary flex items-center gap-1.5">
            <Bot size={15} /> {locale === "bn" ? "লাইভ অটোমেশন ফ্লো সিমুলেশন" : "LIVE VISUAL BOT FLOW"}
          </span>
          <span className="text-[11px] font-mono font-bold text-slate-500">Step {tick + 1}/4</span>
        </div>

        <div className="space-y-2.5">
          {nodes.map((node, idx) => {
            const isActive = tick === idx;
            return (
              <React.Fragment key={node.id}>
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scale: isActive ? 1.02 : 1,
                          borderColor: isActive ? "rgba(5,150,105,0.8)" : "rgba(167,243,208,0.7)",
                        }
                  }
                  className={`rounded-xl border px-4 py-3 flex items-center justify-between transition-colors shadow-2xs ${
                    isActive ? "bg-emerald-50/90" : "bg-white/95"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center ${
                        isActive ? "bg-primary text-white" : "bg-primary/10 text-primary"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-(--landing-text-dark)">{node.title}</p>
                      <p className="text-[11px] text-slate-500">{node.sub}</p>
                    </div>
                  </div>
                  {isActive && (
                    <span className="text-[10px] font-bold text-primary animate-pulse">
                      RUNNING
                    </span>
                  )}
                </motion.div>
                {idx < nodes.length - 1 && (
                  <div className="flex justify-center">
                    <div className="w-0.5 h-3 bg-primary/30" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  if (slug === "ai_calling") {
    const bars = [18, 34, 24, 42, 28, 38, 22, 40, 26, 32, 16, 28];
    const exts = [
      { ext: "Ext 100", role: "AI Voice" },
      { ext: "Ext 101", role: "Care" },
      { ext: "Ext 102", role: "MD Sir" },
      { ext: "Ext 103", role: "PM" },
    ];
    return (
      <div
        style={{
          background:
            "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.14) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
        }}
        className="rounded-3xl text-(--landing-text-dark) p-5 sm:p-6 border border-emerald-200/90 shadow-xl space-y-5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold text-primary">
              Gemini Live Audio • SIP / PBX
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold border border-red-200">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> REC
          </span>
        </div>

        {/* Equalizer Wave */}
        <div className="rounded-2xl bg-white/95 border border-emerald-200/80 p-4 flex flex-col items-center space-y-3 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-bold text-(--landing-text-dark) text-center">
            <Headphones size={16} className="text-primary shrink-0" />
            <span>
              {locale === "bn"
                ? '"জি স্যার, ভালোকিছু থেকে বলছি — WhatsApp চেক করুন"'
                : '"Live AI Answering + Pushing Product Card to WhatsApp"'}
            </span>
          </div>
          <div className="flex items-center justify-center gap-1.5 h-12">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { height: [10, h, 14, h * 0.7, 10] }
                }
                transition={{
                  duration: 1.1,
                  delay: i * 0.08,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-1.5 rounded-full bg-gradient-to-t from-primary to-emerald-400"
                style={{ height: h }}
              />
            ))}
          </div>
        </div>

        {/* Extension Router Strip */}
        <div>
          <p className="text-[11px] font-bold text-slate-500 uppercase mb-2">
            {locale === "bn" ? "লাইভ এক্সটেনশন রাউটিং" : "Live Extension Transfer"}
          </p>
          <div className="grid grid-cols-4 gap-2">
            {exts.map((e, i) => (
              <motion.div
                key={e.ext}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        borderColor:
                          tick === i ? "rgba(5,150,105,0.85)" : "rgba(167,243,208,0.7)",
                        backgroundColor:
                          tick === i ? "rgba(236,253,245,1)" : "rgba(255,255,255,0.9)",
                      }
                }
                className="rounded-xl border p-2.5 text-center shadow-2xs"
              >
                <Mic size={13} className="mx-auto text-primary mb-1" />
                <div className="text-[11px] font-black text-(--landing-text-dark)">{e.ext}</div>
                <div className="text-[10px] text-slate-500">{e.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "catalog") {
    const products = [
      { name: "Casual Classic Blazer", price: "৳2,850", sizes: ["M", "L", "XL"] },
      { name: "Premium Winter Hoodie", price: "৳1,490", sizes: ["S", "M", "L"] },
      { name: "Wireless ANC Headphones", price: "৳3,200", sizes: ["Black", "Silver"] },
    ];
    const activeProd = products[tick % products.length];
    return (
      <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-xs font-black text-(--landing-text-dark) flex items-center gap-2">
            <ShoppingBag size={16} className="text-primary" />
            {locale === "bn" ? "WhatsApp ক্যাটালগ প্রিভিউ" : "WHATSAPP STOREFRONT CARD"}
          </span>
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
            In Stock
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProd.name}
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl bg-emerald-50/60 border border-emerald-100 p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base font-black text-(--landing-text-dark)">{activeProd.name}</h4>
                <p className="text-lg font-black text-primary mt-0.5">{activeProd.price}</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-200 flex items-center justify-center text-primary shadow-sm">
                <ShoppingBag size={22} />
              </div>
            </div>

            <div className="flex items-center gap-2">
              {activeProd.sizes.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-emerald-200/60">
              <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
                <CheckCircle2 size={14} />
                {locale === "bn" ? "ভেরিয়েশন ও কোয়ান্টিটি যাচাইকৃত" : "Variation & Qty Verified"}
              </span>
              <span className="text-xs font-black text-white bg-primary px-3 py-1.5 rounded-lg">
                {locale === "bn" ? "অর্ডার করুন" : "Order Now"}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  if (slug === "appointment_booking") {
    const slots = ["10:30 AM", "12:00 PM", "03:00 PM", "05:30 PM"];
    return (
      <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-xs font-black text-(--landing-text-dark) flex items-center gap-2">
            <Calendar size={16} className="text-primary" />
            {locale === "bn" ? "স্মার্ট অ্যাপয়েন্টমেন্ট স্লট" : "LIVE CALENDAR BOOKING"}
          </span>
          <span className="text-[11px] font-mono text-slate-500">Asia/Dhaka (UTC+6)</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {slots.map((slot, i) => {
            const active = tick === i;
            return (
              <motion.div
                key={slot}
                animate={prefersReducedMotion ? undefined : { scale: active ? 1.03 : 1 }}
                className={`rounded-xl border p-3 text-center transition-colors ${
                  active
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <p className="text-xs font-black">{slot}</p>
                <p className={`text-[10px] mt-0.5 ${active ? "text-emerald-100" : "text-slate-400"}`}>
                  {active
                    ? locale === "bn"
                      ? "সিলেক্ট ও কনফার্মড ✓"
                      : "Confirmed & Synced ✓"
                    : locale === "bn"
                    ? "খালি আছে"
                    : "Available"}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 flex items-center justify-between text-xs font-bold text-emerald-900">
          <span className="flex items-center gap-1.5">
            <Check size={14} className="text-primary" />
            {locale === "bn" ? "WhatsApp + SMS রিমাইন্ডার সেট হয়েছে" : "WhatsApp + SMS Reminder Queued"}
          </span>
          <span>-2h</span>
        </div>
      </div>
    );
  }

  if (slug === "whatsapp_forms") {
    const steps = [
      { label: locale === "bn" ? "১. কাস্টমারের নাম ও মোবাইল" : "1. Contact Name & Phone", val: "Tanvir Ahmed • +88019..." },
      { label: locale === "bn" ? "২. প্রয়োজনীয় সলিউশন" : "2. Selected Interest", val: "CRM + AI Voice Calling" },
      { label: locale === "bn" ? "৩. CRM পাইপলাইনে সেভ" : "3. Synced to CRM Deal", val: "Lead #4092 • Qualified ✓" },
    ];
    return (
      <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-xs font-black text-(--landing-text-dark) flex items-center gap-2">
            <ClipboardList size={16} className="text-primary" />
            {locale === "bn" ? "ইন-চ্যাট WhatsApp ফর্ম" : "NATIVE WHATSAPP FORM FLOW"}
          </span>
          <span className="text-[11px] font-bold text-primary">
            {Math.min(((tick % 3) + 1) * 33, 100)}%
          </span>
        </div>

        <div className="space-y-2.5">
          {steps.map((st, idx) => {
            const active = tick % 3 >= idx;
            return (
              <motion.div
                key={idx}
                animate={prefersReducedMotion ? undefined : { opacity: active ? 1 : 0.45 }}
                className={`rounded-xl border p-3 ${
                  active ? "bg-emerald-50/70 border-emerald-200" : "bg-slate-50 border-slate-200"
                }`}
              >
                <p className="text-[11px] font-bold text-slate-500">{st.label}</p>
                <p className="text-xs font-black text-(--landing-text-dark) mt-0.5">{st.val}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  // ctwa (Click-to-WhatsApp Ads)
  return (
    <div
      style={{
        background:
          "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.14) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
      }}
      className="rounded-3xl text-(--landing-text-dark) p-5 sm:p-6 border border-emerald-200/90 shadow-xl space-y-4"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-primary flex items-center gap-1.5">
          <TrendingUp size={15} /> {locale === "bn" ? "অ্যাড থেকে সরাসরি চ্যাট কনভার্সন" : "AD TO WHATSAPP ATTRIBUTION"}
        </span>
        <span className="text-xs font-mono font-bold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full border border-primary/20">
          +148% ROAS
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
        <div className="sm:col-span-5 rounded-2xl bg-white border border-emerald-200/80 p-3.5 space-y-2 shadow-2xs">
          <span className="text-[10px] font-bold uppercase text-indigo-600">Sponsored Meta Ad</span>
          <p className="text-xs font-bold text-(--landing-text-dark)">Winter Comforter Pre-Order</p>
          <p className="text-[10px] text-slate-500">Ad ID #120254018812</p>
          <div className="bg-primary text-white text-center py-1.5 rounded-lg text-[11px] font-bold">
            Send WhatsApp Message
          </div>
        </div>

        <div className="sm:col-span-1 flex justify-center">
          <motion.div
            animate={prefersReducedMotion ? undefined : { x: [0, 4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            <ArrowRight size={18} className="text-primary" />
          </motion.div>
        </div>

        <div className="sm:col-span-5 rounded-2xl bg-emerald-50/90 border border-primary/35 p-3.5 space-y-2 shadow-2xs">
          <span className="text-[10px] font-bold uppercase text-primary flex items-center gap-1">
            <MessageSquare size={11} /> Instant AI Reply
          </span>
          <p className="text-xs font-semibold text-(--landing-text-dark)">
            {locale === "bn"
              ? "অ্যাডের ছবি + প্রোডাক্ট ডিটেইলস ইনবক্সে সেভ হয়েছে ✓"
              : "Ad photo cached + buyer greeted in <3s ✓"}
          </p>
          <span className="inline-block text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded">
            {locale === "bn" ? "লিড কোয়ালিফাইড" : "Lead Qualified"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductVisualizer;
