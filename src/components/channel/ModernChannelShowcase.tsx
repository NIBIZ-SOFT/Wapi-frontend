/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ROUTES } from "@/src/constants";
import { CHANNEL_SHOWCASE_DATA, ChannelFeatureItem, ChannelSlug } from "@/src/data/channelShowcaseData";
import { Button } from "@/src/elements/ui/button";
import { useAppSelector } from "@/src/redux/hooks";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Inbox,
  Megaphone,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useLandingLocale } from "../landing/LandingLocaleContext";
import ProductLayout from "../product/ProductLayout";
import Iphone3DMockup from "../shared/Iphone3DMockup";
import ChannelVisualizer from "./ChannelVisualizer";

interface ModernChannelShowcaseProps {
  slug: ChannelSlug;
  wrapWithLayout?: boolean;
  pageData?: any;
}

const CHANNEL_LINKS: { slug: ChannelSlug; labelEn: string; labelBn: string }[] = [
  { slug: "whatsapp", labelEn: "WhatsApp (Cloud API)", labelBn: "হোয়াটসঅ্যাপ (Cloud API)" },
  { slug: "instagram", labelEn: "Instagram Automation", labelBn: "ইনস্টাগ্রাম অটোমেশন" },
  { slug: "telegram", labelEn: "Telegram Bot", labelBn: "টেলিগ্রাম বট" },
  { slug: "facebook", labelEn: "Facebook Messenger", labelBn: "ফেসবুক মেসেঞ্জার" },
];

const renderFeatureIcon = (icon: ChannelFeatureItem["icon"]) => {
  const props = { size: 22 };
  switch (icon) {
    case "bot":
      return <Bot {...props} />;
    case "zap":
      return <Zap {...props} />;
    case "inbox":
      return <Inbox {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    case "ads":
      return <Megaphone {...props} />;
    case "phone":
      return <PhoneCall {...props} />;
    case "users":
      return <Users {...props} />;
    default:
      return <Sparkles {...props} />;
  }
};

const ChannelShowcaseInner: React.FC<{ slug: ChannelSlug }> = ({ slug }) => {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { locale, pick } = useLandingLocale();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const spec = CHANNEL_SHOWCASE_DATA[slug];

  return (
    <div className="relative overflow-x-hidden bg-white text-(--landing-text-dark)">
      {/* HERO SECTION */}
      <section
        className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
        style={{
          background:
            "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.12) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
        }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">
          {/* Quick Channel Switcher Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {CHANNEL_LINKS.map((item) => {
              const isCurrent = item.slug === slug;
              return (
                <Link
                  key={item.slug}
                  href={`/channel/${item.slug}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                    isCurrent
                      ? "bg-primary text-white border-primary shadow-sm shadow-primary/25"
                      : "bg-white/90 text-slate-600 border-slate-200 hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  {locale === "bn" ? item.labelBn : item.labelEn}
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-primary bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
                <Sparkles size={13} />
                {pick(spec.badge)}
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-(--landing-text-dark) leading-[1.15] tracking-tight">
                {pick(spec.title)}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {pick(spec.subtitle)}
              </p>

              <ul className="space-y-2.5 pt-1">
                {spec.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm sm:text-[15px] font-semibold text-slate-700">
                      {pick(b)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  className="bg-primary hover:bg-primary/90 text-white px-7 py-3 h-12 rounded-xl font-bold text-base shadow-lg shadow-primary/25 inline-flex items-center gap-2 cursor-pointer"
                  onClick={() => router.push(isAuthenticated ? ROUTES.Dashboard : ROUTES.SignUp)}
                >
                  <span>{locale === "bn" ? "ফ্রি শুরু করুন" : "Connect Channel Now"}</span>
                  <ArrowRight size={17} />
                </Button>
                <Button
                  variant="outline"
                  className="px-6 py-3 h-12 rounded-xl font-bold text-base border-2 border-slate-200 hover:border-primary hover:text-primary bg-white text-slate-800 cursor-pointer"
                  onClick={() => router.push(`${ROUTES.Landing}#pricing`)}
                >
                  {locale === "bn" ? "প্রাইসিং ও প্যাকেজ দেখুন" : "View Pricing & Setup"}
                </Button>
              </div>
            </motion.div>

            {/* Right Interactive Live 3D iPhone Channel Visualizer */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <Iphone3DMockup badgeText={spec.phoneBadge}>
                <ChannelVisualizer slug={slug} inPhone />
              </Iphone3DMockup>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-8 bg-white border-y border-slate-100">
        <div
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
          style={{ perspective: "1000px" }}
        >
          {spec.stats.map((s, idx) => (
            <motion.div
              key={idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotateX: 3, rotateY: idx === 1 ? 0 : idx === 0 ? 3 : -3 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="rounded-2xl bg-emerald-50/50 border border-emerald-100 px-5 py-4 text-center shadow-2xs"
            >
              <div className="text-2xl sm:text-3xl font-black text-primary">{s.value}</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                {pick(s.label)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* KEY CAPABILITIES WITH 3D TILT */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-black text-(--landing-text-dark)">
              {pick(spec.featuresTitle)}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">{pick(spec.featuresSubtitle)}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" style={{ perspective: "1200px" }}>
            {spec.features.map((feat, idx) => (
              <motion.div
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -6, rotateX: 3, rotateY: idx % 2 === 0 ? 2 : -2 }
                }
                viewport={{ once: true }}
                transition={{ duration: 0.38, delay: idx * 0.07 }}
                className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/40 via-white to-white p-6 shadow-sm hover:shadow-xl hover:shadow-emerald-950/5 hover:border-primary/40 transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  {renderFeatureIcon(feat.icon)}
                </div>
                <h3 className="text-lg font-extrabold text-(--landing-text-dark) mb-2">
                  {pick(feat.title)}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pick(feat.description)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-STEP CONNECTION TIMELINE */}
      <section className="py-16 bg-emerald-50/35 border-y border-emerald-100/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-(--landing-text-dark)">
              {pick(spec.stepsTitle)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ perspective: "1200px" }}>
            {spec.steps.map((st, idx) => (
              <motion.div
                key={st.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -5, rotateX: 3 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="rounded-2xl bg-white border border-emerald-200/80 p-6 shadow-sm space-y-3"
              >
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary text-white text-xs font-black">
                  {locale === "bn" ? `ধাপ ${st.step}` : `STEP ${st.step}`}
                </span>
                <h3 className="text-base font-black text-(--landing-text-dark)">
                  {pick(st.title)}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pick(st.description)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-(--landing-text-dark)">
              {locale === "bn" ? "সাধারণ জিজ্ঞাসা" : "Frequently Asked Questions"}
            </h2>
          </div>

          <div className="space-y-3">
            {spec.faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm sm:text-base text-(--landing-text-dark) cursor-pointer"
                  >
                    <span>{pick(faq.q)}</span>
                    <ChevronDown
                      size={18}
                      className={`text-slate-400 shrink-0 transition-transform ${open ? "rotate-180 text-primary" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {pick(faq.a)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CONVERSION CTA */}
      <section className="py-14 bg-(--landing-theme-dark) text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-full">
            Wajobab.chat — A Concern of Nibiz Soft
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">
            {locale === "bn"
              ? "আপনার ব্যবসার সব চ্যানেল একসাথে অটোমেট করতে প্রস্তুত?"
              : "Ready to Automate All Customer Channels Under One CRM?"}
          </h2>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl mx-auto">
            {locale === "bn"
              ? "WhatsApp, Instagram, Telegram ও Facebook—এক অ্যাকাউন্ট থেকেই AI চ্যাট, ভয়েস কল ও CRM লিড ম্যানেজ করুন।"
              : "Unify WhatsApp Cloud API, Instagram DMs, Telegram Bots, Facebook Lead Ads, Email & AI Voice inside one team workspace."}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Button
              className="bg-primary hover:bg-primary/90 text-white px-7 py-3 h-12 rounded-xl font-bold cursor-pointer"
              onClick={() => router.push(isAuthenticated ? ROUTES.Dashboard : ROUTES.SignUp)}
            >
              {locale === "bn" ? "এখনই শুরু করুন" : "Start Free Setup"}
            </Button>
            <Button
              variant="outline"
              className="bg-white/10 hover:bg-white/20 text-white border-white/25 px-7 py-3 h-12 rounded-xl font-bold cursor-pointer"
              onClick={() => router.push(`${ROUTES.Landing}#pricing`)}
            >
              {locale === "bn" ? "প্যাকেজ ক্যালকুলেটর" : "View Pricing Calculator"}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ModernChannelShowcase: React.FC<ModernChannelShowcaseProps> = ({
  slug,
  wrapWithLayout = false,
}) => {
  if (wrapWithLayout) {
    return (
      <ProductLayout>
        <ChannelShowcaseInner slug={slug} />
      </ProductLayout>
    );
  }
  return <ChannelShowcaseInner slug={slug} />;
};

export default ModernChannelShowcase;
