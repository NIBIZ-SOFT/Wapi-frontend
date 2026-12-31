"use client";

import { LANDING_COPY } from "@/src/data/wajobabLandingData";
import { Button } from "@/src/elements/ui/button";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import React from "react";
import ProductVisualizer from "../product/ProductVisualizer";
import Iphone3DMockup from "../shared/Iphone3DMockup";
import Images from "../../shared/Image";
import { FeaturesProps } from "../../types/landingPage";
import { useLandingLocale } from "./LandingLocaleContext";

const Features: React.FC<FeaturesProps> = () => {
  const prefersReducedMotion = useReducedMotion();
  const { pick } = useLandingLocale();
  const features = LANDING_COPY.features;

  const scrollToPricing = () => {
    const el = document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="features" className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            <Sparkles size={13} />
            {pick(LANDING_COPY.featuresHeader.badge)}
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-(--landing-text-dark) mb-4 leading-tight">
            {pick(LANDING_COPY.featuresHeader.title)}
          </h2>

          <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed">
            {pick(LANDING_COPY.featuresHeader.description)}
          </p>
        </motion.div>

        {/* Feature Rows */}
        <div className="space-y-20 lg:space-y-28">
          {features.map((feature, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center"
              >
                {/* Copy Column */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, x: isEven ? -28 : 28 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={!isEven ? "lg:order-2" : ""}
                >
                  <span className="inline-block text-[11px] font-extrabold tracking-wider uppercase text-primary bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-4">
                    {pick(feature.badge)}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-black text-(--landing-text-dark) mb-4 leading-tight">
                    {pick(feature.title)}
                  </h3>

                  <p className="text-[16px] text-slate-600 leading-relaxed mb-6">
                    {pick(feature.description)}
                  </p>

                  <ul className="space-y-3">
                    {feature.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm sm:text-[15px] font-medium text-slate-700">
                          {pick(bullet)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Visual Showcase Column */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, x: isEven ? 28 : -28 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative w-full max-w-[560px] mx-auto ${!isEven ? "lg:order-1" : ""}`}
                >
                  {feature.image?.includes("feature-ai-voice") ? (
                    <Iphone3DMockup badgeText="SIP / PBX">
                      <ProductVisualizer slug="ai_calling" inPhone />
                    </Iphone3DMockup>
                  ) : (
                    <div style={{ perspective: "1200px" }}>
                      <motion.div
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : { y: -6, rotateY: isEven ? -4 : 4, rotateX: 2 }
                        }
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                        className="relative rounded-2xl overflow-hidden border border-emerald-200/80 shadow-xl shadow-emerald-950/10 bg-white p-2"
                      >
                        <Images
                          src={feature.image}
                          alt={pick(feature.title)}
                          width={800}
                          height={600}
                          className="w-full h-auto object-cover rounded-xl"
                          unoptimized
                        />
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Section Bottom CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-block"
          >
            <Button
              onClick={scrollToPricing}
              className="group bg-primary hover:bg-primary/90 text-white px-8 py-4 h-12 rounded-xl font-bold text-base shadow-lg shadow-primary/25 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{pick(LANDING_COPY.featuresHeader.cta)}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
