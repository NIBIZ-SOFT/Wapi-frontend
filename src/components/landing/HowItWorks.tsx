"use client";

import { LANDING_COPY } from "@/src/data/wajobabLandingData";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import React from "react";
import { PlatformProps } from "../../types/landingPage";
import { useLandingLocale } from "./LandingLocaleContext";

const HowItWorks: React.FC<PlatformProps> = () => {
  const prefersReducedMotion = useReducedMotion();
  const { pick } = useLandingLocale();

  const jumpToPackage = (pkgId: string) => {
    const el = document.getElementById(pkgId) || document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-slate-50/80 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: 4-Step Launch Workflow */}
        <div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
          >
            <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              {pick(LANDING_COPY.howItWorks.badge)}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-(--landing-text-dark) leading-tight">
              {pick(LANDING_COPY.howItWorks.title)}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LANDING_COPY.howItWorks.items.map((step, index) => (
              <motion.div
                key={step.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-emerald-400 text-white font-black text-lg shadow-md shadow-primary/25">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <span className="text-[11px] font-bold text-primary bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                      {pick(step.tagline)}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-(--landing-text-dark) mb-3 leading-snug">
                    {pick(step.title)}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {pick(step.description)}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                  {step.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-xs font-medium text-slate-600">{pick(bullet)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Section 9 — Which Business Should Start With Which Option */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg shadow-slate-200/40 p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 px-3.5 py-1 rounded-full mb-3">
                <Compass size={13} />
                {pick(LANDING_COPY.solutionMatcher.badge)}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-(--landing-text-dark)">
                {pick(LANDING_COPY.solutionMatcher.title)}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                {pick(LANDING_COPY.solutionMatcher.description)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {LANDING_COPY.solutionMatcher.rows.map((row, idx) => (
              <motion.button
                key={row.packageId}
                type="button"
                onClick={() => jumpToPackage(row.packageId)}
                whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.01 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="text-left group rounded-2xl p-5 border border-slate-200 hover:border-primary bg-slate-50/70 hover:bg-emerald-50/40 transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 block mb-1.5">
                    {pick(row.situation)}
                  </span>
                  <h4 className="text-base font-black text-(--landing-text-dark) group-hover:text-primary transition-colors mb-2">
                    {pick(row.recommended)}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {pick(row.reason)}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200/80">
                  <span className="text-xs font-extrabold text-primary">{row.monthlyBdt}</span>
                  <ArrowRight
                    size={15}
                    className="text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all"
                  />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
