"use client";

import { ROUTES } from "@/src/constants";
import { LANDING_COPY } from "@/src/data/wajobabLandingData";
import { Button } from "@/src/elements/ui/button";
import { useAppSelector } from "@/src/redux/hooks";
import { ArrowRight, CheckCircle2, Headphones, MessageSquareText, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import Images from "../../shared/Image";
import { HomeProps } from "../../types/landingPage";
import { useLandingLocale } from "./LandingLocaleContext";

const Home: React.FC<HomeProps> = ({ data }) => {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { pick } = useLandingLocale();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const heroImageSrc =
    data?.hero_image && !data.hero_image.endsWith(".svg")
      ? data.hero_image
      : "/assets/images/landing/hero-command-center.png";

  const scrollToPricing = () => {
    const el = document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-20 flex flex-col"
      style={{
        background:
          "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.12) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
      }}
    >
      {/* Subtle Background Ambient Blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-36 -left-32 w-[560px] h-[560px] rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-teal-200/25 blur-3xl" />
      </div>

      {/* Main Hero */}
      <div className="relative flex-1 flex flex-col justify-center py-10 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary/10 border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="text-xs sm:text-sm font-extrabold tracking-wide text-primary">
                  {pick(LANDING_COPY.hero.badge)}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-(--landing-text-dark) leading-[1.15] mb-5 tracking-tight">
                {pick(LANDING_COPY.hero.title)}
              </h1>

              <p className="text-base sm:text-[17px] text-slate-600 font-medium mb-7 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {pick(LANDING_COPY.hero.description)}
              </p>

              {/* Trust Capabilities */}
              <div className="grid grid-cols-2 gap-2.5 max-w-xl mx-auto lg:mx-0 mb-8">
                {LANDING_COPY.hero.trustPills.map((pill, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-left bg-white/80 backdrop-blur-sm border border-emerald-100 rounded-xl px-3 py-2 shadow-2xs"
                  >
                    <CheckCircle2 size={15} className="text-primary shrink-0" />
                    <span className="text-xs sm:text-[13px] font-semibold text-slate-700">
                      {pick(pill)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Dual CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="w-full sm:w-auto"
                >
                  <Button
                    className="w-full sm:w-auto group bg-primary hover:bg-primary/90 text-white px-7 py-3 h-12 rounded-xl font-bold text-base shadow-lg shadow-primary/25 flex items-center justify-center gap-2 cursor-pointer"
                    onClick={() => {
                      if (isAuthenticated) {
                        router.push(ROUTES.Dashboard);
                      } else {
                        router.push(ROUTES.Login);
                      }
                    }}
                  >
                    <Sparkles size={17} />
                    <span>{pick(LANDING_COPY.hero.primaryCta)}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="w-full sm:w-auto"
                >
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto px-7 py-3 h-12 rounded-xl font-bold text-base border-2 border-slate-200 hover:border-primary hover:text-primary bg-white/90 text-slate-800 cursor-pointer"
                    onClick={scrollToPricing}
                  >
                    {pick(LANDING_COPY.hero.secondaryCta)}
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Visual Showcase Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ perspective: "1200px" }}
              className="lg:col-span-6 relative"
            >
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { rotateY: -3, rotateX: 2, y: -4 }}
                transition={{ type: "spring", stiffness: 250, damping: 22 }}
                className="relative rounded-2xl overflow-hidden border border-emerald-200/70 shadow-2xl shadow-emerald-950/10 bg-white p-2"
              >
                <Images
                  src={heroImageSrc}
                  fallbackSrc="/assets/images/landing/hero-command-center.png"
                  alt="Wajobab.chat Omnichannel CRM, WhatsApp & AI Voice Platform"
                  width={1200}
                  height={750}
                  className="w-full h-auto rounded-xl object-cover"
                  unoptimized
                />
              </motion.div>

              {/* Floating Live Voice Card */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-3 absolute -bottom-4 left-4 lg:-left-6 z-10 bg-white/95 backdrop-blur-md border border-emerald-200 rounded-2xl px-4 py-3 shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Headphones size={20} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-(--landing-text-dark)">
                    {pick(LANDING_COPY.hero.floatingVoice.title)}
                  </p>
                  <p className="text-[11px] font-medium text-emerald-600">
                    {pick(LANDING_COPY.hero.floatingVoice.status)}
                  </p>
                </div>
              </motion.div>

              {/* Floating WhatsApp + CRM Sync Card */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-3 absolute -top-4 right-4 lg:-right-4 z-10 bg-white/95 backdrop-blur-md text-(--landing-text-dark) border border-emerald-200 rounded-2xl px-4 py-2.5 shadow-xl"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MessageSquareText size={18} />
                </div>
                <div>
                  <p className="text-xs font-extrabold">{pick(LANDING_COPY.hero.floatingChat.title)}</p>
                  <p className="text-[11px] font-medium text-primary">
                    {pick(LANDING_COPY.hero.floatingChat.status)}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Trust & Metrics Strip */}
      <div className="border-t border-emerald-100/80 bg-white/80 backdrop-blur-sm py-7 mt-4">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-5">
            {pick(LANDING_COPY.hero.statsBarTitle)}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {LANDING_COPY.hero.stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-center rounded-xl bg-emerald-50/50 border border-emerald-100 px-4 py-3"
              >
                <div className="text-2xl sm:text-3xl font-black text-primary">{stat.value}</div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5">{pick(stat.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
