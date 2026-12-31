/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ROUTES } from "@/src/constants";
import { DEFAULT_BILLING_TABS, PRICE_SUFFIX } from "@/src/data/landing";
import { LANDING_COPY, SolutionLineItem } from "@/src/data/wajobabLandingData";
import { Button } from "@/src/elements/ui/button";
import { useAppSelector } from "@/src/redux/hooks";
import CurrencyValue from "@/src/shared/CurrencyValue";
import {
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Crown,
  Layers,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { PricingPlanProps } from "../../types/landingPage";
import { useLandingLocale } from "./LandingLocaleContext";

const formatBdt = (amount: number) => `৳${amount.toLocaleString("en-IN")}`;

const dispatchQuoteSelection = (subject: string, message: string) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("wajobab:select-package", { detail: { subject, message } })
    );
  }
  const el = document.getElementById("contact");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const PricingPlan: React.FC<PricingPlanProps> = ({ data }) => {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { locale, pick } = useLandingLocale();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { t } = useTranslation();

  const hasDbPlans = (data?.plans || []).length > 0;
  const [viewMode, setViewMode] = useState<"starter" | "calculator" | "saas">("starter");
  const [activeGroupId, setActiveGroupId] = useState<string>("crm");

  // Default selected calculator items (Base CRM + Initial Setup)
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({
    "crm-base": true,
    "setup-initial": true,
  });

  const toggleItem = (item: SolutionLineItem) => {
    if (item.selectable === false) return;
    setSelectedIds((prev) => ({
      ...prev,
      [item.id]: !prev[item.id],
    }));
  };

  // Live calculation across all modules
  const calcTotals = useMemo(() => {
    let monthly = 0;
    let onetime = 0;
    const pickedNames: string[] = [];

    LANDING_COPY.moduleGroups.forEach((group) => {
      group.items.forEach((item) => {
        if (selectedIds[item.id]) {
          if (item.chargeKind === "onetime") {
            onetime += item.priceBdt;
          } else {
            monthly += item.priceBdt;
          }
          pickedNames.push(pick(item.name));
        }
      });
    });

    return { monthly, onetime, pickedNames };
  }, [selectedIds, locale]);

  // Existing DB SaaS table helpers (kept intact when user picks "SaaS Plans")
  const billingTabs = useMemo(() => {
    if (data?.tabs && data.tabs.length > 0) {
      return data.tabs.map((tab: any) => ({
        id: tab.key,
        label: tab.value,
        badge: tab.badge || "",
      }));
    }
    return DEFAULT_BILLING_TABS;
  }, [data?.tabs]);

  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const billingTab = billingTabs[activeTabIndex]?.id || "monthly";

  const dbPlans = useMemo(() => {
    return (data?.plans || [])
      .filter((p) => (p._id?.billing_cycle || "monthly").toLowerCase() === billingTab.toLowerCase())
      .map((p, idx) => {
        const planDoc = p._id;
        if (!planDoc) return null;
        const formattedFeatures = Object.entries(planDoc.features || {})
          .filter(([key]) => !["_id", "id", "__v"].includes(key))
          .map(([key, value]) => ({
            key,
            label: t(`plan_features_${key}`, key.replace(/_/g, " ")),
            value,
          }));
        return {
          name: planDoc.name,
          price: planDoc.price || 0,
          currencyCode: planDoc.currency,
          features: formattedFeatures,
          enabledFeatures: planDoc.enabled_features || {},
          is_featured: planDoc.is_featured,
          originalIdx: idx,
        };
      })
      .filter(Boolean);
  }, [data?.plans, billingTab, t]);

  const activeGroup =
    LANDING_COPY.moduleGroups.find((g) => g.id === activeGroupId) ||
    LANDING_COPY.moduleGroups[0];

  const openWhatsAppQuote = (summaryText: string) => {
    const encoded = encodeURIComponent(summaryText);
    window.open(`https://wa.me/${LANDING_COPY.brand.rawPhone}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            <Layers size={13} />
            {pick(LANDING_COPY.pricingHeader.badge)}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-black text-(--landing-text-dark) mb-4 leading-tight">
            {pick(LANDING_COPY.pricingHeader.title)}
          </h2>
          <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed">
            {pick(LANDING_COPY.pricingHeader.description)}
          </p>
        </motion.div>

        {/* 3-Part Pricing Transparency Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LANDING_COPY.pricingHeader.threeParts.map((part, idx) => (
            <motion.div
              key={part.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="rounded-2xl p-6 bg-emerald-50/50 border border-emerald-100 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                {part.step}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-(--landing-text-dark) mb-1">
                  {pick(part.title)}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pick(part.desc)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mode Switcher */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center p-1.5 bg-slate-100 border border-slate-200 rounded-2xl gap-1">
            {[
              {
                id: "starter" as const,
                icon: <Sparkles size={15} />,
                label: locale === "bn" ? "স্টার্টার প্যাকেজসমূহ (A–E)" : "Starter Packages (A–E)",
              },
              {
                id: "calculator" as const,
                icon: <Calculator size={15} />,
                label:
                  locale === "bn"
                    ? "কাস্টম মডিউল ও ক্যালকুলেটর (১–৭)"
                    : "Modular Breakdown & Calculator (1–7)",
              },
              ...(hasDbPlans
                ? [
                    {
                      id: "saas" as const,
                      icon: <Crown size={15} />,
                      label: locale === "bn" ? "সাবস্ক্রিপশন প্ল্যান" : "SaaS Plans",
                    },
                  ]
                : []),
            ].map((tab) => {
              const isActive = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-slate-600 hover:text-(--landing-text-dark)"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pricing-view-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 400, damping: 30 }
                      }
                      className="absolute inset-0 rounded-xl bg-primary shadow-md shadow-primary/20 -z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.icon}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VIEW 1: STARTER PACKAGES (A - E) */}
        <AnimatePresence mode="wait">
          {viewMode === "starter" && (
            <motion.div
              key="starter"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5 items-stretch">
                {LANDING_COPY.starterPackages.map((pkg, idx) => (
                  <motion.div
                    id={pkg.id}
                    key={pkg.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    style={
                      pkg.popular
                        ? {
                            background:
                              "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.14) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
                          }
                        : undefined
                    }
                    className={`relative rounded-2xl p-6 flex flex-col justify-between border transition-all text-(--landing-text-dark) ${
                      pkg.popular
                        ? "border-2 border-primary shadow-xl shadow-primary/15"
                        : "bg-white border-slate-200 shadow-sm hover:border-primary/50 hover:shadow-lg"
                    }`}
                  >
                    {pkg.badge && (
                      <span
                        className={`absolute -top-3 right-5 text-[10px] font-black tracking-wider px-3 py-1 rounded-full uppercase shadow-sm ${
                          pkg.popular
                            ? "bg-primary text-white"
                            : "bg-amber-400 text-(--landing-text-dark)"
                        }`}
                      >
                        {pick(pkg.badge)}
                      </span>
                    )}

                    <div>
                      <div className="flex items-center gap-2.5 mb-3">
                        <span
                          className={`w-8 h-8 rounded-lg font-black text-sm flex items-center justify-center ${
                            pkg.popular
                              ? "bg-primary text-white shadow-sm shadow-primary/25"
                              : "bg-primary/10 text-primary"
                          }`}
                        >
                          {pkg.code}
                        </span>
                        <h3 className="text-lg font-black leading-tight">{pick(pkg.name)}</h3>
                      </div>

                      <p className="text-xs leading-relaxed mb-5 text-slate-600">
                        {pick(pkg.tagline)}
                      </p>

                      {/* Monthly Price */}
                      <div
                        className={`rounded-xl p-4 mb-3 border ${
                          pkg.popular
                            ? "bg-white/90 border-emerald-200 shadow-2xs"
                            : "bg-emerald-50/70 border-emerald-100"
                        }`}
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wide block mb-1 text-primary">
                          {pick(pkg.monthlyLabel)}
                        </span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-black text-(--landing-text-dark)">
                            {formatBdt(pkg.monthlyAmount)}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {locale === "bn" ? "/মাস" : "/mo"}
                          </span>
                        </div>
                        <p className="text-[11px] mt-1.5 leading-snug text-slate-600">
                          {pick(pkg.monthlyBreakdown)}
                        </p>
                      </div>

                      {/* One-Time Setup Box */}
                      <div
                        className={`rounded-xl p-3.5 mb-5 border ${
                          pkg.popular
                            ? "bg-emerald-50/60 border-emerald-200/80"
                            : "bg-slate-50 border-slate-200/80"
                        }`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wide block text-slate-500">
                          {pick(pkg.setupLabel)}
                        </span>
                        <div className="text-sm font-extrabold mt-0.5 text-(--landing-text-dark)">
                          {pick(pkg.setupAmountText)}
                        </div>
                        <p className="text-[11px] mt-1 leading-snug text-slate-500">
                          {pick(pkg.setupIncludes)}
                        </p>
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-2.5 mb-6">
                        {pkg.highlights.map((hl, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2
                              size={15}
                              className="mt-0.5 shrink-0 text-primary"
                            />
                            <span className="text-xs leading-snug text-slate-600">
                              {pick(hl)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      onClick={() =>
                        dispatchQuoteSelection(
                          `Inquiry: Package ${pkg.code} — ${pkg.name.en}`,
                          `I am interested in Package ${pkg.code} (${pkg.name.en}) — Monthly ${formatBdt(
                            pkg.monthlyAmount
                          )} + Setup ${pkg.setupAmountText.en}. Please share next steps.`
                        )
                      }
                      className={`w-full h-11 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        pkg.popular
                          ? "bg-primary hover:bg-(--primary-hover) text-white shadow-lg shadow-emerald-500/25"
                          : "bg-primary hover:bg-primary/90 text-white shadow-sm"
                      }`}
                    >
                      <span>{pick(pkg.ctaLabel)}</span>
                      <ArrowRight size={15} />
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setViewMode("calculator")}
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline cursor-pointer"
                >
                  <Calculator size={16} />
                  <span>
                    {locale === "bn"
                      ? "সব ফিচারের আলাদা দাম ও কাস্টম খরচ হিসাব দেখতে এখানে ক্লিক করুন →"
                      : "Want itemized BDT pricing & AI token rates? Open Modular Calculator →"}
                  </span>
                </button>
              </div>
            </motion.div>
          )}

          {/* VIEW 2: MODULAR RATE BREAKDOWN (1-6) + LIVE CALCULATOR + TOKEN USAGE (7) */}
          {viewMode === "calculator" && (
            <motion.div
              key="calculator"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left 8 Cols: Module Selector + Line Items */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Category Pills */}
                  <div className="flex flex-wrap gap-2">
                    {LANDING_COPY.moduleGroups.map((grp) => {
                      const active = grp.id === activeGroup.id;
                      return (
                        <button
                          key={grp.id}
                          type="button"
                          onClick={() => setActiveGroupId(grp.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                            active
                              ? "bg-primary text-white border-primary shadow-sm"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-primary/40"
                          }`}
                        >
                          {pick(grp.title)}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Group Items Table */}
                  <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-6 py-5 bg-slate-50 border-b border-slate-200">
                      <h3 className="text-lg font-black text-(--landing-text-dark)">
                        {pick(activeGroup.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        {pick(activeGroup.subtitle)}
                      </p>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {activeGroup.items.map((item) => {
                        const checked = !!selectedIds[item.id];
                        return (
                          <div
                            key={item.id}
                            onClick={() => toggleItem(item)}
                            className={`px-6 py-4 flex items-center justify-between gap-4 transition-colors ${
                              item.selectable !== false ? "cursor-pointer hover:bg-emerald-50/40" : ""
                            } ${checked ? "bg-emerald-50/50" : ""}`}
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <div
                                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                  item.selectable === false
                                    ? "bg-emerald-100 border-emerald-200 text-emerald-700"
                                    : checked
                                    ? "bg-primary border-primary text-white"
                                    : "border-slate-300 bg-white"
                                }`}
                              >
                                {(checked || item.selectable === false) && <Check size={13} />}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-(--landing-text-dark)">
                                  {pick(item.name)}
                                </p>
                                <span
                                  className={`inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                                    item.chargeKind === "onetime"
                                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                                      : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  }`}
                                >
                                  {pick(item.chargeType)}
                                </span>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <span className="text-sm sm:text-base font-black text-(--landing-text-dark)">
                                {item.priceNote ? pick(item.priceNote) : formatBdt(item.priceBdt)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="px-6 py-3.5 bg-emerald-50/60 border-t border-emerald-100 text-xs font-medium text-emerald-900">
                      {pick(activeGroup.summaryNote)}
                    </div>
                  </div>
                </div>

                {/* Right 4 Cols: Sticky Live Estimate Summary */}
                <div
                  style={{
                    background:
                      "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.14) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
                  }}
                  className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl text-(--landing-text-dark) p-6 shadow-xl border-2 border-primary/25 space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-emerald-200/80 pb-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                        {locale === "bn" ? "লাইভ কাস্টম হিসাব" : "LIVE ESTIMATE"}
                      </span>
                      <h4 className="text-lg font-black mt-0.5">
                        {locale === "bn" ? "আপনার নির্বাচিত সলিউশন" : "Your Custom Scope"}
                      </h4>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Calculator size={20} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white border border-emerald-200/80 p-3.5 shadow-2xs">
                      <span className="text-[11px] font-semibold text-slate-500 block">
                        {locale === "bn" ? "মাসিক মোট" : "Estimated Monthly"}
                      </span>
                      <span className="text-xl font-black text-primary">
                        {formatBdt(calcTotals.monthly)}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white border border-amber-200/80 p-3.5 shadow-2xs">
                      <span className="text-[11px] font-semibold text-slate-500 block">
                        {locale === "bn" ? "এককালীন সেটআপ" : "One-Time Setup"}
                      </span>
                      <span className="text-xl font-black text-amber-600">
                        {formatBdt(calcTotals.onetime)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 max-h-44 overflow-y-auto custom-scrollbar pr-1">
                    <p className="text-xs font-bold text-slate-500">
                      {locale === "bn"
                        ? `সিলেক্ট করা আইটেম (${calcTotals.pickedNames.length}):`
                        : `Selected Items (${calcTotals.pickedNames.length}):`}
                    </p>
                    {calcTotals.pickedNames.map((n, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <Check size={12} className="text-primary shrink-0" />
                        <span className="truncate">{n}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <Button
                      onClick={() =>
                        dispatchQuoteSelection(
                          "Custom Modular Quote Request",
                          `Selected Modules:\n- ${calcTotals.pickedNames.join(
                            "\n- "
                          )}\n\nEstimated Monthly: ${formatBdt(
                            calcTotals.monthly
                          )}\nOne-Time Setup: ${formatBdt(calcTotals.onetime)}`
                        )
                      }
                      className="w-full h-11 rounded-xl bg-primary hover:bg-(--primary-hover) text-white font-bold text-sm cursor-pointer shadow-md shadow-primary/20"
                    >
                      {locale === "bn" ? "কাস্টম কোটেশন পাঠান" : "Request Custom Quote"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        openWhatsAppQuote(
                          `Hello Nibiz Soft / Wajobab Team, I want a quote for:\nMonthly: ${formatBdt(
                            calcTotals.monthly
                          )}, One-Time Setup: ${formatBdt(
                            calcTotals.onetime
                          )}\nItems: ${calcTotals.pickedNames.join(", ")}`
                        )
                      }
                      className="w-full h-10 rounded-xl border-emerald-200 bg-white hover:bg-emerald-50 text-primary font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle size={15} className="text-primary" />
                      <span>
                        {locale === "bn" ? "WhatsApp-এ সরাসরি কথা বলুন" : "Chat on WhatsApp"}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Section 7: AI Model & Variable Usage Cost Table */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary mb-1">
                      <Cpu size={14} />
                      {locale === "bn" ? "ভেরিয়েবল ব্যবহার খরচ" : "PAY-AS-YOU-GO USAGE"}
                    </span>
                    <h3 className="text-xl font-black text-(--landing-text-dark)">
                      {pick(LANDING_COPY.aiUsageRates.title)}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {pick(LANDING_COPY.aiUsageRates.description)}
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-extrabold text-slate-600 uppercase">
                        <th className="px-5 py-3.5">
                          {locale === "bn" ? "AI সার্ভিস" : "AI Service"}
                        </th>
                        <th className="px-5 py-3.5">Input Rate</th>
                        <th className="px-5 py-3.5">Output Rate</th>
                        <th className="px-5 py-3.5">Unit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {LANDING_COPY.aiUsageRates.rows.map((r, i) => (
                        <tr key={i} className="hover:bg-slate-50/70">
                          <td className="px-5 py-3 font-bold text-slate-800">{pick(r.service)}</td>
                          <td className="px-5 py-3 font-mono font-bold text-emerald-700">{r.input}</td>
                          <td className="px-5 py-3 font-mono font-bold text-slate-700">{r.output}</td>
                          <td className="px-5 py-3 text-slate-500 font-medium">{r.unit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                  {pick(LANDING_COPY.aiUsageRates.footnote)}
                </p>
              </div>
            </motion.div>
          )}

          {/* VIEW 3: EXISTING DB SAAS PLANS TABLE (preserved for admin-created SaaS plans) */}
          {viewMode === "saas" && hasDbPlans && (
            <motion.div
              key="saas"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="flex justify-center">
                <div className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-xl gap-1">
                  {billingTabs.map((tab, idx) => (
                    <Button
                      variant="unstyled"
                      key={`${tab.id}-${idx}`}
                      type="button"
                      onClick={() => {
                        setActiveTabIndex(idx);
                        setIsExpanded(false);
                      }}
                      className={`relative px-5 py-2 rounded-lg text-sm font-bold cursor-pointer ${
                        activeTabIndex === idx
                          ? "bg-primary text-white shadow-sm"
                          : "text-slate-600 hover:text-(--landing-text-dark)"
                      }`}
                    >
                      {tab.label}
                    </Button>
                  ))}
                </div>
              </div>

              {dbPlans.length === 0 ? (
                <p className="text-center text-slate-400 py-10 font-semibold">
                  No SaaS plans available for this cycle.
                </p>
              ) : (
                <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-lg">
                  <table className="w-full border-collapse min-w-max text-left">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="p-5 bg-slate-50 font-black text-slate-800 text-sm">
                          Features
                        </th>
                        {dbPlans.map((plan: any, idx: number) => (
                          <th key={idx} className="p-6 text-center border-l border-slate-200">
                            <div className="font-black text-lg text-(--landing-text-dark) mb-2">
                              {plan.name}
                            </div>
                            <div className="inline-flex items-center gap-1 bg-primary text-white px-5 py-2 rounded-lg font-black">
                              <CurrencyValue
                                amount={plan.price}
                                fromCode={plan.currencyCode?.code}
                                className="text-white"
                                fallbackSymbol="$"
                              />
                              <span className="text-xs opacity-90">
                                {PRICE_SUFFIX[billingTab.toLowerCase()] || ""}
                              </span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from(
                        new Set(dbPlans.flatMap((p: any) => p.features.map((f: any) => f.label)))
                      )
                        .slice(0, isExpanded ? undefined : 10)
                        .map((label: any) => (
                          <tr key={label} className="border-b border-slate-100">
                            <td className="p-4 bg-slate-50 font-semibold text-sm text-slate-700 capitalize">
                              {label}
                            </td>
                            {dbPlans.map((plan: any, idx: number) => {
                              const found = plan.features.find((f: any) => f.label === label);
                              const val = found?.value;
                              return (
                                <td key={idx} className="p-4 text-center border-l border-slate-100">
                                  {typeof val === "boolean" ? (
                                    val ? (
                                      <Check size={16} className="mx-auto text-emerald-600" />
                                    ) : (
                                      <X size={16} className="mx-auto text-rose-500" />
                                    )
                                  ) : (
                                    <span className="font-bold text-sm text-slate-800">
                                      {val === 0 ? "Unlimited" : val ?? "—"}
                                    </span>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                  <div className="p-5 flex items-center justify-between bg-slate-50 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="text-xs font-bold text-primary cursor-pointer"
                    >
                      {isExpanded ? "Show Fewer Features" : "Show All Features"}
                    </button>
                    <Button
                      onClick={() =>
                        router.push(
                          isAuthenticated
                            ? user?.role === "agent"
                              ? ROUTES.WAChat
                              : ROUTES.BillingPlans
                            : ROUTES.Login
                        )
                      }
                      className="bg-primary text-white font-bold text-xs px-5 h-9 rounded-lg cursor-pointer"
                    >
                      {pick(LANDING_COPY.nav.signIn)}
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Section 10: 7-Point Discovery Checklist */}
        <div
          style={{
            background:
              "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.12) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
          }}
          className="rounded-3xl border border-emerald-200/90 text-(--landing-text-dark) p-6 sm:p-10 shadow-lg shadow-emerald-950/5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                <ClipboardCheck size={13} />
                {pick(LANDING_COPY.discoveryChecklist.badge)}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black leading-tight text-(--landing-text-dark)">
                {pick(LANDING_COPY.discoveryChecklist.title)}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {locale === "bn"
                  ? "Nibiz Soft টিম আপনার এই ৭টি তথ্য যাচাই করে নিখুঁত এককালীন সেটআপ ও মাসিক বাজেট প্রস্তাব প্রস্তুত করবে।"
                  : "Confirm these 7 details with our Nibiz Soft solutions team for an exact one-time & monthly proposal."}
              </p>
              <div className="pt-2">
                <Button
                  onClick={() =>
                    dispatchQuoteSelection(
                      "Discovery Call & Exact Proposal",
                      "Please contact me to confirm workspace count, channels, voice provider (Twilio/PBX/SIP), and knowledge base scope."
                    )
                  }
                  className="bg-primary hover:bg-(--primary-hover) text-white font-bold px-6 h-11 rounded-xl cursor-pointer inline-flex items-center gap-2 shadow-md shadow-primary/20"
                >
                  <span>{pick(LANDING_COPY.nav.bookDemo)}</span>
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LANDING_COPY.discoveryChecklist.items.map((q, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl bg-white/90 border border-emerald-200/80 p-3.5 shadow-2xs"
                >
                  <span className="w-6 h-6 rounded-lg bg-primary/10 text-primary font-black text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-[13px] text-slate-700 font-medium leading-snug">{pick(q)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlan;
