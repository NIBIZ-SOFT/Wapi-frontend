"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { LandingLocale, LocalizedText } from "@/src/data/wajobabLandingData";

interface LandingLocaleContextValue {
  locale: LandingLocale;
  setLocale: (lang: LandingLocale) => void;
  isAutoDetecting: boolean;
  country: string | null;
  pick: (text: LocalizedText | string | undefined) => string;
}

const LandingLocaleContext = createContext<LandingLocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  isAutoDetecting: false,
  country: null,
  pick: (text) => (typeof text === "string" ? text : text?.en || ""),
});

const STORAGE_KEY = "wajobab_landing_lang";

export const LandingLocaleProvider = ({ children }: { children: React.ReactNode }) => {
  const [locale, setLocaleState] = useState<LandingLocale>("en");
  const [country, setCountry] = useState<string | null>(null);
  const [isAutoDetecting, setIsAutoDetecting] = useState(true);

  useEffect(() => {
    let active = true;

    const detectLocale = async () => {
      try {
        const saved = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
        if (saved === "bn" || saved === "en") {
          if (active) {
            setLocaleState(saved);
            setIsAutoDetecting(false);
          }
          return;
        }

        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        const navLang = (navigator.language || "").toLowerCase();
        const isDhakaTz = tz === "Asia/Dhaka" || tz === "Asia/Dacca";

        if (isDhakaTz || navLang.startsWith("bn")) {
          if (active) {
            setLocaleState("bn");
            setCountry("BD");
            setIsAutoDetecting(false);
          }
          return;
        }

        const res = await fetch("/api/geo", { cache: "no-store" });
        if (res.ok) {
          const geo = await res.json();
          if (active) {
            setCountry(geo.country || null);
            setLocaleState(geo.isBangladesh ? "bn" : "en");
          }
        }
      } catch {
        // Default to international English on fallback
      } finally {
        if (active) setIsAutoDetecting(false);
      }
    };

    void detectLocale();
    return () => {
      active = false;
    };
  }, []);

  const setLocale = (lang: LandingLocale) => {
    setLocaleState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  };

  const pick = (text: LocalizedText | string | undefined): string => {
    if (!text) return "";
    if (typeof text === "string") return text;
    return locale === "bn" ? text.bn : text.en;
  };

  return (
    <LandingLocaleContext.Provider value={{ locale, setLocale, isAutoDetecting, country, pick }}>
      {children}
    </LandingLocaleContext.Provider>
  );
};

export const useLandingLocale = () => useContext(LandingLocaleContext);
