"use client";

import { LANDING_COPY } from "@/src/data/wajobabLandingData";
import { Button } from "@/src/elements/ui/button";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import React, { useState } from "react";
import { FaqProps } from "../../types/landingPage";
import { useLandingLocale } from "./LandingLocaleContext";

const Faq: React.FC<FaqProps> = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const { pick } = useLandingLocale();

  const dbFaqs = (data?.faqs || []).map((f) => f._id).filter(Boolean);
  const faqs =
    dbFaqs.length > 0
      ? dbFaqs.map((f) => ({ title: f.title, description: f.description }))
      : LANDING_COPY.faqs.items.map((f) => ({
          title: pick(f.title),
          description: pick(f.description),
        }));

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-16 lg:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            {pick(LANDING_COPY.faqs.badge)}
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-(--landing-text-dark) mb-4 leading-tight">
            {pick(LANDING_COPY.faqs.title)}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {pick(LANDING_COPY.faqs.description)}
          </p>
        </motion.div>

        <div className="space-y-3.5">
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-250 ${
                  isOpen
                    ? "border-primary bg-emerald-50/40 shadow-sm"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <Button
                  variant="unstyled"
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                >
                  <span
                    className={`text-sm sm:text-base font-bold pr-4 ${
                      isOpen ? "text-primary" : "text-(--landing-text-dark)"
                    }`}
                  >
                    {item.title}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : "text-slate-400"
                    }`}
                  />
                </Button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5">
                        <p className="text-slate-600 leading-relaxed text-sm">{item.description}</p>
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
  );
};

export default Faq;
