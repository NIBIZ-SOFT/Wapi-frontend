/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ROUTES } from "@/src/constants";
import { PRODUCT_SHOWCASE_DATA, ProductSlug } from "@/src/data/productVisualData";
import { LANDING_COPY } from "@/src/data/wajobabLandingData";
import { Button } from "@/src/elements/ui/button";
import { useAppSelector } from "@/src/redux/hooks";
import { ArrowRight, CheckCircle2, ChevronDown, Layers, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useLandingLocale } from "../landing/LandingLocaleContext";
import Iphone3DMockup from "../shared/Iphone3DMockup";
import ProductLayout from "./ProductLayout";
import ProductVisualizer from "./ProductVisualizer";

const PHONE_BADGE_MAP: Record<ProductSlug, string> = {
  broadcast_bulk_messages: "Meta API",
  shared_team_inbox: "Inbox • 100",
  automation_builder: "AI Flow",
  ai_calling: "SIP / PBX",
  catalog: "Catalog",
  appointment_booking: "Booking",
  whatsapp_forms: "WA Forms",
  ctwa: "Meta Ads",
};

interface ModernProductShowcaseProps {
  slug: ProductSlug;
  wrapWithLayout?: boolean;
  pageData?: any;
}

const ALL_PRODUCT_LINKS: { slug: ProductSlug; labelEn: string; labelBn: string }[] = [
  { slug: "broadcast_bulk_messages", labelEn: "Bulk Broadcast", labelBn: "বাল্ক ব্রডকাস্ট" },
  { slug: "shared_team_inbox", labelEn: "Shared Team Inbox", labelBn: "শেয়ার্ড ইনবক্স" },
  { slug: "automation_builder", labelEn: "AI Chatbot Builder", labelBn: "চ্যাটবট বিল্ডার" },
  { slug: "ai_calling", labelEn: "AI Voice Calling", labelBn: "AI ভয়েস কলিং" },
  { slug: "catalog", labelEn: "WhatsApp Catalog", labelBn: "WhatsApp ক্যাটালগ" },
  { slug: "appointment_booking", labelEn: "Appointment Booking", labelBn: "অ্যাপয়েন্টমেন্ট" },
  { slug: "whatsapp_forms", labelEn: "WhatsApp Forms", labelBn: "WhatsApp ফর্ম" },
  { slug: "ctwa", labelEn: "Click-to-WhatsApp Ads", labelBn: "CTWA অ্যাডস" },
];

const ShowcaseInner: React.FC<{ slug: ProductSlug }> = ({ slug }) => {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { locale, pick } = useLandingLocale();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const spec = PRODUCT_SHOWCASE_DATA[slug];

  return (
    <div className="relative overflow-x-hidden bg-white text-(--landing-text-dark)">
      {/* HERO SECTION */}
      <section
        className="relative py-12 lg:py-20 overflow-hidden"
        style={{
          background:
            "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.12) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-5 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[11px] sm:text-xs font-extrabold tracking-wide text-primary uppercase">
                  {pick(spec.badge)}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black leading-[1.14] tracking-tight text-(--landing-text-dark)">
                {pick(spec.title)}
              </h1>

              <p className="text-base sm:text-[17px] text-slate-600 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                {pick(spec.subtitle)}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                {spec.bullets.map((b, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-emerald-100 text-xs font-bold text-slate-700 shadow-2xs"
                  >
                    <CheckCircle2 size={14} className="text-primary shrink-0" />
                    {pick(b)}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="w-full sm:w-auto"
                >
                  <Button
                    onClick={() => router.push(isAuthenticated ? ROUTES.Dashboard : ROUTES.Login)}
                    className="w-full sm:w-auto h-12 px-7 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-sm sm:text-base shadow-lg shadow-primary/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles size={16} />
                    <span>{pick(spec.primaryCta)}</span>
                    <ArrowRight size={16} />
                  </Button>
                </motion.div>

                <Button
                  variant="outline"
                  onClick={() => router.push(`${ROUTES.Landing}#pricing`)}
                  className="w-full sm:w-auto h-12 px-6 rounded-xl border-2 border-slate-200 hover:border-primary hover:text-primary bg-white text-slate-800 font-bold text-sm cursor-pointer"
                >
                  {locale === "bn" ? "প্রাইসিং ও প্যাকেজ দেখুন" : "View Pricing & Calculator"}
                </Button>
              </div>
            </motion.div>

            {/* Right Interactive Live 3D iPhone Visualizer */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <Iphone3DMockup badgeText={PHONE_BADGE_MAP[slug]}>
                <ProductVisualizer slug={slug} inPhone />
              </Iphone3DMockup>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-8 bg-white border-y border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {spec.stats.map((s, idx) => (
            <motion.div
              key={idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="rounded-2xl bg-emerald-50/50 border border-emerald-100 px-5 py-4 text-center"
            >
              <div className="text-2xl sm:text-3xl font-black text-primary">{s.value}</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                {pick(s.label)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CAPABILITIES GRID */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-(--landing-text-dark) mb-3">
              {pick(spec.capabilitiesTitle)}
            </h2>
            <p className="text-base text-slate-600">{pick(spec.capabilitiesSubtitle)}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {spec.capabilities.map((cap, idx) => (
              <motion.div
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="rounded-2xl p-6 bg-slate-50/70 border border-slate-200/80 hover:border-primary/40 hover:bg-white hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary font-black text-sm flex items-center justify-center shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-(--landing-text-dark) mb-2">
                      {pick(cap.title)}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pick(cap.description)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW STEPS */}
      <section className="py-16 lg:py-20 bg-slate-50/80 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-(--landing-text-dark)">
              {pick(spec.workflowTitle)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {spec.workflowSteps.map((st, idx) => (
              <motion.div
                key={st.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-emerald-400 text-white font-black text-sm flex items-center justify-center mb-4">
                  {st.step}
                </div>
                <h3 className="text-base font-black text-(--landing-text-dark) mb-2">{pick(st.title)}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pick(st.description)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSPARENT PRICING CALLOUT */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            style={{
              background:
                "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.12) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
            }}
            className="rounded-3xl border border-emerald-200/90 text-(--landing-text-dark) p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-lg shadow-emerald-950/5"
          >
            <div className="space-y-2 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                <Layers size={14} /> {LANDING_COPY.brand.name} • {pick(LANDING_COPY.brand.concernOf)}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-(--landing-text-dark)">
                {pick(spec.pricingTag)}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                {locale === "bn"
                  ? "৩-ধাপের স্বচ্ছ প্রাইসিং (Setup + Monthly + Usage) দেখতে অথবা কাস্টম হিসাব করতে প্রাইসিং ক্যালকুলেটরে যান।"
                  : "See our full 3-part transparent pricing breakdown (Setup + Monthly + AI Usage) and build your quote."}
              </p>
            </div>
            <Button
              onClick={() => router.push(`${ROUTES.Landing}#pricing`)}
              className="shrink-0 h-12 px-7 rounded-xl bg-primary hover:bg-(--primary-hover) text-white font-bold text-sm cursor-pointer flex items-center gap-2 shadow-md shadow-primary/20"
            >
              <span>{locale === "bn" ? "সম্পূর্ণ প্রাইসিং দেখুন" : "Open Pricing Calculator"}</span>
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-12 lg:py-16 bg-slate-50/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-center text-(--landing-text-dark) mb-8">
            {locale === "bn" ? "সাধারণ প্রশ্নোত্তর" : "Frequently Asked Questions"}
          </h2>
          <div className="space-y-3">
            {spec.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? "border-primary bg-white shadow-sm" : "border-slate-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className={`text-sm sm:text-base font-bold ${isOpen ? "text-primary" : "text-(--landing-text-dark)"}`}>
                      {pick(faq.question)}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform ${isOpen ? "rotate-180 text-primary" : "text-slate-400"}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                          {pick(faq.answer)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPLORE OTHER PRODUCTS STRIP */}
      <section className="py-10 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-5">
            {locale === "bn" ? "Wajobab.chat-এর অন্যান্য মডিউলসমূহ" : "Explore More Wajobab.chat Solutions"}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {ALL_PRODUCT_LINKS.map((item) => {
              const current = item.slug === slug;
              return (
                <Link
                  key={item.slug}
                  href={`/product/${item.slug}`}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                    current
                      ? "bg-primary text-white border-primary"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-primary hover:text-primary"
                  }`}
                >
                  {locale === "bn" ? item.labelBn : item.labelEn}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

const ModernProductShowcase: React.FC<ModernProductShowcaseProps> = ({
  slug,
  wrapWithLayout = false,
}) => {
  if (wrapWithLayout) {
    return (
      <ProductLayout>
        <ShowcaseInner slug={slug} />
      </ProductLayout>
    );
  }
  return <ShowcaseInner slug={slug} />;
};

export default ModernProductShowcase;
