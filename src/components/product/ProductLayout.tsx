/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Loading from "@/src/app/loading";
import { useTheme } from "next-themes";
import React, { useEffect } from "react";
import { useGetLandingPageQuery } from "../../redux/api/landingPageApi";
import { useAppSelector } from "../../redux/hooks";
import Footer from "../landing/Footer";
import Header from "../landing/Header";
import { LandingLocaleProvider } from "../landing/LandingLocaleContext";
import TapTop from "../landing/TapTop";

const ProductLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data: landingData, isLoading } = useGetLandingPageQuery();
  const { landing_page_enabled, isSettingsLoaded } = useAppSelector((state) => state.setting);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const previousTheme = theme;
    setTheme("light");
    return () => {
      if (previousTheme) {
        setTheme(previousTheme);
      }
    };
  }, [setTheme, theme]);

  if (isLoading || !isSettingsLoaded) return <Loading />;

  if (landing_page_enabled === false) return null;

  return (
    <LandingLocaleProvider>
      <div className="bg-[var(--soft-white)] text-(--landing-text-dark) relative min-h-screen flex flex-col">
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-emerald-500/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[15%] right-[-5%] w-[35%] h-[35%] bg-teal-500/5 rounded-full blur-[100px]" />
        </div>

        <Header isColor={true} />
        <main className="pt-16 flex-1">{children}</main>
        <Footer data={(landingData?.data?.footer_section as any) || {}} />
        <TapTop />
      </div>
    </LandingLocaleProvider>
  );
};

export default ProductLayout;
