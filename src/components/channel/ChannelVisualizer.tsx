"use client";

import { ChannelSlug } from "@/src/data/channelShowcaseData";
import {
  ArrowDown,
  Bot,
  Check,
  CheckCircle2,
  Facebook,
  Heart,
  Instagram,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  Send,
  ShoppingBag,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import React, { useEffect, useState } from "react";
import { useLandingLocale } from "../landing/LandingLocaleContext";

interface ChannelVisualizerProps {
  slug: ChannelSlug;
  inPhone?: boolean;
}

const ChannelVisualizer: React.FC<ChannelVisualizerProps> = ({ slug, inPhone = true }) => {
  const prefersReducedMotion = useReducedMotion();
  const { locale } = useLandingLocale();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTick((t) => (t + 1) % 3), 2500);
    return () => clearInterval(timer);
  }, []);

  const surfaceClass = inPhone
    ? "relative text-(--landing-text-dark) py-1 space-y-3"
    : "relative rounded-3xl text-(--landing-text-dark) p-5 border border-emerald-200/90 shadow-xl space-y-3";

  if (slug === "whatsapp") {
    return (
      <div className={surfaceClass}>
        <div className="flex items-center justify-between border-b border-emerald-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
              <MessageCircle size={15} />
            </div>
            <div>
              <p className="text-[11px] font-black text-(--landing-text-dark)">
                Valokichu • Official WABA
              </p>
              <p className="text-[9px] font-bold text-primary flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {locale === "bn" ? "AI + SIP সক্রিয়" : "AI + SIP Voice Synced"}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9px] font-bold text-primary">
            <PhoneCall size={10} /> Ext 100
          </span>
        </div>

        {/* Chat Thread */}
        <div className="space-y-2">
          <div className="bg-white/95 border border-emerald-200/80 rounded-2xl rounded-tl-none px-3 py-2 text-[11px] text-slate-700 max-w-[85%] shadow-2xs">
            {locale === "bn"
              ? "ক্যাজুয়াল ব্লেজার হবে? একটু আগে কল দিয়েছিলাম।"
              : "Do you have casual blazers in M? I called earlier."}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tick}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="ml-auto rounded-2xl rounded-tr-none bg-primary text-white px-3 py-2.5 text-[11px] max-w-[92%] space-y-2 shadow-sm"
            >
              <p className="leading-snug">
                {locale === "bn"
                  ? "জি স্যার! আপনার আগের কলের তথ্য আমাদের কাছে আছে — ২টি ব্লেজার পাঠাচ্ছি:"
                  : "Yes! Synced from your earlier call — sending 2 options:"}
              </p>
              <div className="rounded-xl bg-white text-(--landing-text-dark) p-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-primary flex items-center justify-center shrink-0">
                    <ShoppingBag size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-black truncate">Casual Classic Blazer</p>
                    <p className="text-[10px] font-bold text-primary">৳2,850 • M / L</p>
                  </div>
                </div>
                <span className="text-[9px] font-extrabold bg-primary text-white px-2 py-1 rounded-md shrink-0">
                  {locale === "bn" ? "দেখুন" : "View"}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="rounded-xl bg-white/90 border border-emerald-200 px-3 py-2 flex items-center justify-between text-[10px] font-bold text-(--landing-text-dark)">
          <span className="flex items-center gap-1.5">
            <UserCheck size={12} className="text-primary" />
            {locale === "bn" ? "এজেন্ট ব্যস্ত থাকলে ৩ মিনিট পর AI উত্তর" : "Auto AI fallback ready (3m SLA)"}
          </span>
          <CheckCircle2 size={13} className="text-primary" />
        </div>
      </div>
    );
  }

  if (slug === "instagram") {
    const comments = [
      { user: "@nusrat_style", text: "Price please? 😍", dm: "Sent Casual Blazer Card + 10% OFF!" },
      { user: "@farhan_dhk", text: "Dam koto vai?", dm: "Sent Price ৳2,850 + Size Guide in DM!" },
      { user: "@sadia_look", text: "Order korbo", dm: "Collected Address & Saved in CRM ✓" },
    ];
    const current = comments[tick];

    return (
      <div className={surfaceClass}>
        <div className="flex items-center justify-between border-b border-emerald-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shrink-0">
              <Instagram size={14} />
            </div>
            <div>
              <p className="text-[11px] font-black text-(--landing-text-dark)">
                Instagram Reel + DM AI
              </p>
              <p className="text-[9px] font-bold text-primary">
                {locale === "bn" ? "অফিশিয়াল Graph API সক্রিয়" : "Official Meta API Active"}
              </p>
            </div>
          </div>
          <span className="text-[9px] font-mono font-bold bg-emerald-50 text-primary border border-emerald-200 px-2 py-0.5 rounded-full">
            AUTO DM
          </span>
        </div>

        {/* Simulated Reel Comment */}
        <div className="rounded-2xl bg-white/95 border border-emerald-200/80 p-3 space-y-2 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500">
              {locale === "bn" ? "রিল কমেন্ট ট্রিগার" : "Reel Comment Trigger"}
            </span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.25, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="text-rose-500 flex items-center gap-1 text-[10px] font-bold"
            >
              <Heart size={12} fill="currentColor" /> Liked
            </motion.span>
          </div>
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 px-3 py-2">
            <span className="text-[11px] font-black text-(--landing-text-dark)">{current.user} </span>
            <span className="text-[11px] text-slate-700">{current.text}</span>
          </div>
        </div>

        <div className="flex justify-center">
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.1, repeat: Infinity }}
          >
            <ArrowDown size={16} className="text-primary" />
          </motion.div>
        </div>

        {/* Instant Automated DM Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tick}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-2xl bg-primary text-white p-3 space-y-1.5 shadow-sm"
          >
            <div className="flex items-center justify-between text-[10px] font-bold text-emerald-100">
              <span className="flex items-center gap-1">
                <Sparkles size={11} /> Instant IG DM Sent
              </span>
              <span>&lt; 1.5s</span>
            </div>
            <p className="text-[11px] font-bold leading-snug">{current.dm}</p>
            <div className="inline-flex items-center gap-1 text-[9px] bg-white/15 px-2 py-0.5 rounded-full">
              <Check size={10} /> Synced to Wajobab CRM
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  if (slug === "telegram") {
    const actions = [
      { btn: locale === "bn" ? "🛍️ প্রোডাক্ট দেখুন" : "🛍️ Browse Catalog", reply: "Showing 12 featured products + prices" },
      { btn: locale === "bn" ? "📦 অর্ডার স্ট্যাটাস" : "📦 Order Status", reply: "Order #4108 is Out for Delivery in Dhaka ✓" },
      { btn: locale === "bn" ? "🎧 সাপোর্ট টিম" : "🎧 Live Support", reply: "Transferred to Ext 101 Care Specialist" },
    ];

    return (
      <div className={surfaceClass}>
        <div className="flex items-center justify-between border-b border-emerald-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0">
              <Send size={13} />
            </div>
            <div>
              <p className="text-[11px] font-black text-(--landing-text-dark)">
                @WajobabSupportBot
              </p>
              <p className="text-[9px] font-bold text-primary">
                {locale === "bn" ? "ইনলাইন মেনু + Gemini AI" : "Inline Menu + Gemini AI"}
              </p>
            </div>
          </div>
          <span className="text-[9px] font-mono font-bold bg-emerald-50 text-primary border border-emerald-200 px-2 py-0.5 rounded-full">
            /start
          </span>
        </div>

        {/* Bot Message + Inline Keyboard */}
        <div className="rounded-2xl bg-white/95 border border-emerald-200/80 p-3 space-y-2 shadow-2xs">
          <p className="text-[11px] font-semibold text-(--landing-text-dark)">
            {locale === "bn"
              ? "স্বাগতম! কীভাবে আপনাকে সাহায্য করতে পারি?"
              : "Welcome! Choose an action or type any question:"}
          </p>
          <div className="space-y-1.5">
            {actions.map((act, idx) => (
              <motion.div
                key={idx}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: tick === idx ? 1.02 : 1,
                        backgroundColor:
                          tick === idx ? "rgba(5, 150, 105, 1)" : "rgba(236, 253, 245, 0.9)",
                        color: tick === idx ? "#ffffff" : "#0a2a22",
                      }
                }
                className="rounded-xl border border-emerald-200 px-3 py-1.5 text-[11px] font-bold text-center"
              >
                {act.btn}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          key={tick}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-emerald-50/95 border border-primary/30 px-3 py-2 flex items-center gap-2 text-[10px] font-bold text-(--landing-text-dark)"
        >
          <Bot size={14} className="text-primary shrink-0" />
          <span className="truncate">{actions[tick].reply}</span>
        </motion.div>
      </div>
    );
  }

  // facebook (Facebook Messenger & Lead Ads)
  return (
    <div className={surfaceClass}>
      <div className="flex items-center justify-between border-b border-emerald-100 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
            <Facebook size={14} />
          </div>
          <div>
            <p className="text-[11px] font-black text-(--landing-text-dark)">
              Messenger + Lead Ads
            </p>
            <p className="text-[9px] font-bold text-primary">
              {locale === "bn" ? "রিয়েল-টাইম ওয়েবহুক সিঙ্ক" : "Real-Time Webhook Active"}
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono font-bold bg-emerald-50 text-primary border border-emerald-200 px-2 py-0.5 rounded-full">
          0s SYNC
        </span>
      </div>

      {/* Meta Lead Ad Card */}
      <div className="rounded-2xl bg-white/95 border border-emerald-200/80 p-3 space-y-1.5 shadow-2xs">
        <span className="text-[9px] font-extrabold uppercase text-blue-600">
          Facebook Instant Lead Form
        </span>
        <p className="text-xs font-black text-(--landing-text-dark)">
          Tanvir Ahmed • +880196840****
        </p>
        <p className="text-[10px] text-slate-500">
          {locale === "bn" ? "আগ্রহী: CRM + AI ভয়েস সলিউশন" : "Interest: CRM + AI Voice Solution"}
        </p>
      </div>

      <div className="flex justify-center">
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <ArrowDown size={16} className="text-primary" />
        </motion.div>
      </div>

      {/* Messenger AI Reply */}
      <div className="rounded-2xl bg-primary text-white p-3 space-y-2 shadow-sm">
        <div className="flex items-center justify-between text-[10px] font-bold text-emerald-100">
          <span className="flex items-center gap-1">
            <MessageSquare size={11} /> Messenger AI Follow-Up
          </span>
          <span>CRM #5120</span>
        </div>
        <p className="text-[11px] font-semibold leading-snug">
          {locale === "bn"
            ? '"আসসালামু আলাইকুম তানভীর স্যার! আপনার ফর্মটি পেয়েছি — প্রাইসিং ও লাইভ ডেমো শেয়ার করছি।"'
            : '"Hi Tanvir! Received your Lead Form — sharing packages & booking your live demo now."'}
        </p>
      </div>
    </div>
  );
};

export default ChannelVisualizer;
