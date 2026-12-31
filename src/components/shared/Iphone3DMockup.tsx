"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import React, { useRef } from "react";

interface Iphone3DMockupProps {
  children: React.ReactNode;
  badgeText?: string;
  className?: string;
}

const Iphone3DMockup: React.FC<Iphone3DMockupProps> = ({
  children,
  badgeText = "LIVE",
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className={`relative flex items-center justify-center py-3 select-none ${className}`}
      style={{ perspective: "1300px" }}
    >
      {/* Soft emerald ambient shadow halo behind phone */}
      <div className="pointer-events-none absolute inset-x-10 bottom-2 top-8 rounded-full bg-primary/15 blur-3xl -z-10" />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -7, 0],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative w-full max-w-[390px] mx-auto"
      >
        {/* Left hardware volume/mute buttons */}
        <span className="hidden sm:block absolute -left-[4px] top-24 w-[4px] h-7 rounded-l bg-slate-300 border-l border-white/80" />
        <span className="hidden sm:block absolute -left-[4px] top-36 w-[4px] h-11 rounded-l bg-slate-300 border-l border-white/80" />
        <span className="hidden sm:block absolute -left-[4px] top-50 w-[4px] h-11 rounded-l bg-slate-300 border-l border-white/80" />
        {/* Right power button */}
        <span className="hidden sm:block absolute -right-[4px] top-36 w-[4px] h-14 rounded-r bg-slate-300 border-r border-white/80" />

        {/* Metallic Titanium 3D Bezel */}
        <div
          className="relative rounded-[46px] p-[9px] bg-gradient-to-br from-slate-200 via-white to-emerald-100 border border-emerald-200/90"
          style={{
            boxShadow:
              "0 30px 65px -15px rgba(5, 150, 105, 0.25), 0 18px 36px -12px rgba(10, 42, 32, 0.18), inset 0 1px 2px rgba(255,255,255,0.9)",
          }}
        >
          {/* Inner dark bezel frame */}
          <div className="relative rounded-[38px] bg-(--landing-theme-dark) p-[5px] shadow-inner">
            {/* Screen Surface */}
            <div
              className="relative rounded-[33px] overflow-hidden flex flex-col min-h-[470px]"
              style={{
                background:
                  "radial-gradient(80% 60% at 50% -10%, rgba(5, 150, 105, 0.15) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(170deg, rgb(236, 253, 245) 0%, rgb(255, 255, 255) 55%, rgb(248, 250, 252) 100%)",
              }}
            >
              {/* Status Bar + Dynamic Island */}
              <div className="relative flex items-center justify-between px-6 pt-3 pb-2 z-20">
                <span className="text-[11px] font-extrabold text-(--landing-text-dark) tracking-tight">
                  9:41
                </span>

                {/* Dynamic Island Pill */}
                <div className="h-[22px] px-3 rounded-full bg-(--landing-theme-dark) text-white flex items-center gap-1.5 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[9px] font-black tracking-wider text-emerald-200 uppercase">
                    {badgeText}
                  </span>
                </div>

                {/* Signal + Battery */}
                <div className="flex items-center gap-1">
                  <div className="flex items-end gap-[1.5px]">
                    <span className="w-[2px] h-1.5 bg-(--landing-text-dark) rounded-full" />
                    <span className="w-[2px] h-2 bg-(--landing-text-dark) rounded-full" />
                    <span className="w-[2px] h-2.5 bg-(--landing-text-dark) rounded-full" />
                    <span className="w-[2px] h-3 bg-(--landing-text-dark) rounded-full" />
                  </div>
                  <div className="w-4 h-2 rounded-[3px] border border-(--landing-text-dark) p-[1px] flex items-center">
                    <div className="w-full h-full bg-primary rounded-[1px]" />
                  </div>
                </div>
              </div>

              {/* Glass Reflection Sheen */}
              {!prefersReducedMotion && (
                <motion.div
                  animate={{ x: ["-140%", "180%"] }}
                  transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent z-30"
                />
              )}

              {/* App Screen Content */}
              <div className="relative z-10 flex-1 px-4 pb-3 pt-1 flex flex-col justify-center">
                {children}
              </div>

              {/* Home Indicator Pill */}
              <div className="pb-2 pt-1 flex justify-center relative z-20">
                <span className="w-24 h-1 rounded-full bg-(--landing-text-dark)/20" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Iphone3DMockup;
