"use client";

import Logo3 from "@/public/assets/logos/logo3.png";
import { ROUTES } from "@/src/constants";
import { LANDING_COPY } from "@/src/data/wajobabLandingData";
import { Button } from "@/src/elements/ui/button";
import { useGetPublicPagesQuery } from "@/src/redux/api/pageApi";
import { useAppSelector } from "@/src/redux/hooks";
import Images from "@/src/shared/Image";
import { Facebook, Globe, Instagram, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { FooterProps } from "../../types/landingPage";
import { useLandingLocale } from "./LandingLocaleContext";

const Footer: React.FC<FooterProps> = ({ data }) => {
  const router = useRouter();
  const { locale, setLocale, pick } = useLandingLocale();
  const { data: publicPagesData } = useGetPublicPagesQuery();
  const allPublicPages = publicPagesData?.data?.pages || [];

  const legalSlugs = ["terms-and-conditions", "privacy-policy", "refund-policy"];
  const publicPages = allPublicPages.filter(
    (page) => !legalSlugs.includes(page.slug) && !page.system_reserved
  );
  const legalPages = allPublicPages.filter((page) => legalSlugs.includes(page.slug));

  const socialLinks = data?.social_links && data.social_links[0] ? data.social_links[0] : null;
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { app_name, logo_dark_url } = useAppSelector((state) => state.setting);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push(`${ROUTES.Landing}/#${id}`);
    }
  };

  const sectionLinks = [
    { id: "home", label: pick(LANDING_COPY.nav.home) },
    { id: "features", label: pick(LANDING_COPY.nav.features) },
    { id: "how-it-works", label: pick(LANDING_COPY.nav.howItWorks) },
    { id: "pricing", label: pick(LANDING_COPY.nav.pricing) },
    { id: "faqs", label: pick(LANDING_COPY.nav.faq) },
    { id: "contact", label: pick(LANDING_COPY.nav.contact) },
  ];

  const socialLinksArray = [
    { icon: <Facebook size={17} />, label: "Facebook", href: socialLinks?.facebook || "#" },
    { icon: <Linkedin size={17} />, label: "LinkedIn", href: socialLinks?.linkedin || "#" },
    { icon: <Instagram size={17} />, label: "Instagram", href: socialLinks?.instagram || "#" },
    { icon: <Twitter size={17} />, label: "Twitter", href: socialLinks?.twitter || "#" },
  ].filter((link) => link.href && link.href !== "#" && !link.href.includes("wapi"));

  return (
    <footer className="relative bg-(--landing-theme-dark) text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-(--landing-theme-dark) via-(--primary-dark) to-(--landing-card-dark) pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className={`${publicPages.length > 0 ? "lg:col-span-4" : "lg:col-span-6"} space-y-5`}>
            <div className="flex flex-wrap items-center gap-3">
              <Images
                src={logo_dark_url || Logo3}
                alt={`${app_name || LANDING_COPY.brand.name} logo`}
                className="h-8 object-contain"
                width={108}
                height={40}
                unoptimized
              />
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-bold text-emerald-300">
                {pick(LANDING_COPY.brand.concernOf)}
              </span>
            </div>

            <h3 className="text-xl lg:text-2xl font-black leading-tight">
              {pick(LANDING_COPY.footer.ctaTitle)}
            </h3>

            <p className="text-white/65 text-sm leading-relaxed">
              {pick(LANDING_COPY.footer.ctaDescription)}
            </p>

            {socialLinksArray.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {socialLinksArray.map(({ icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-primary transition-all"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <div
            className={`${
              publicPages.length > 0 ? "lg:col-span-5 grid-cols-2" : "lg:col-span-3 grid-cols-1"
            } grid gap-8`}
          >
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">
                {locale === "bn" ? "নেভিগেশন" : "Sections"}
              </h4>
              <div className="space-y-3">
                {sectionLinks.map((col) => (
                  <a
                    key={col.id}
                    onClick={() => scrollToSection(col.id)}
                    className="block text-sm text-white/70 hover:text-primary transition-colors cursor-pointer"
                  >
                    {col.label}
                  </a>
                ))}
              </div>
            </div>

            {publicPages.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">
                  {locale === "bn" ? "পেজসমূহ" : "Pages"}
                </h4>
                <div className="space-y-3">
                  {publicPages.map((page) => (
                    <Link
                      key={page._id}
                      href={`/page/${page.slug}`}
                      className="block text-sm text-white/70 hover:text-primary transition-colors"
                    >
                      {page.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* CTA + Language Toggle */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40">
              {locale === "bn" ? "শুরু করুন" : "Get Started"}
            </h4>
            <div className="flex flex-col gap-3">
              <Button
                className="h-11 bg-primary hover:bg-primary/90 text-white font-bold text-sm rounded-xl cursor-pointer"
                onClick={() => {
                  if (isAuthenticated) {
                    const targetLink = user?.role === "agent" ? ROUTES.WAChat : ROUTES.Dashboard;
                    router.push(targetLink);
                  } else {
                    router.push(ROUTES.Login);
                  }
                }}
              >
                {isAuthenticated ? pick(LANDING_COPY.nav.dashboard) : pick(LANDING_COPY.hero.primaryCta)}
              </Button>
              <Button
                className="h-11 bg-transparent border border-white/20 hover:bg-white/10 text-white font-bold text-sm rounded-xl cursor-pointer"
                onClick={() => scrollToSection("pricing")}
              >
                {pick(LANDING_COPY.nav.pricing)}
              </Button>

              <button
                type="button"
                onClick={() => setLocale(locale === "bn" ? "en" : "bn")}
                className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-emerald-300 hover:text-emerald-200 pt-1 cursor-pointer"
              >
                <Globe size={14} />
                <span>{locale === "bn" ? "Switch to English (International)" : "বাংলায় দেখুন (Bangladesh)"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/60">{pick(LANDING_COPY.footer.copyright)}</p>
          <div className="flex flex-wrap items-center gap-5">
            {legalPages.map((page, index) => (
              <React.Fragment key={page._id}>
                <Link
                  href={`/page/${page.slug}`}
                  className="text-sm text-white/50 hover:text-primary transition-colors"
                >
                  {page.title}
                </Link>
                {index < legalPages.length - 1 && <span className="text-white/20">|</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
