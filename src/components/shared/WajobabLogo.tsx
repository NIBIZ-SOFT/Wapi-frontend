"use client";

import { motion, useReducedMotion } from "motion/react";
import React, { useId } from "react";

interface WajobabLogoProps {
  variant?: "dark" | "light" | "mark";
  animated?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 30, text: "text-lg" },
  md: { icon: 36, text: "text-[21px]" },
  lg: { icon: 42, text: "text-2xl" },
};

const WajobabLogo: React.FC<WajobabLogoProps> = ({
  variant = "dark",
  animated = true,
  size = "md",
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const gradId = `wajobab-grad-${uid}`;
  const rimId = `wajobab-rim-${uid}`;
  const { icon, text } = SIZE_MAP[size];

  const isDarkSurface = variant === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <motion.svg
        width={icon}
        height={icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        whileHover={prefersReducedMotion || !animated ? undefined : { scale: 1.06, rotate: -2 }}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        className="shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="8" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="48%" stopColor="#059669" />
            <stop offset="100%" stopColor="#065F46" />
          </linearGradient>
          <linearGradient id={rimId} x1="8" y1="6" x2="56" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        {/* WhatsApp + AI Reply Chat Bubble */}
        <path
          d="M11 24C11 13.5066 19.5066 5 30 5H37C47.4934 5 56 13.5066 56 24V32C56 42.4934 47.4934 51 37 51H23.2L12.6 58.2C10.9 59.35 8.7 57.85 9.15 55.85L11.4 45.8C11.14 43.3 11 40.7 11 38V24Z"
          fill={`url(#${gradId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.6"
        />

        {/* Animated AI Voice Equalizer Wave Bars */}
        <motion.rect
          x="20.5"
          y="24"
          width="4.4"
          height="11"
          rx="2.2"
          fill="#FFFFFF"
          opacity={0.92}
          animate={
            prefersReducedMotion || !animated
              ? undefined
              : { scaleY: [1, 1.28, 0.85, 1] }
          }
          style={{ transformOrigin: "22.7px 29.5px" }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="27.8"
          y="17.5"
          width="4.6"
          height="22"
          rx="2.3"
          fill="#FFFFFF"
          animate={
            prefersReducedMotion || !animated
              ? undefined
              : { scaleY: [1, 0.78, 1.15, 1] }
          }
          style={{ transformOrigin: "30.1px 28.5px" }}
          transition={{ duration: 2.2, delay: 0.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="35.3"
          y="21.5"
          width="4.4"
          height="15"
          rx="2.2"
          fill="#D1FAE5"
          animate={
            prefersReducedMotion || !animated
              ? undefined
              : { scaleY: [1, 1.22, 0.82, 1] }
          }
          style={{ transformOrigin: "37.5px 29px" }}
          transition={{ duration: 2.2, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="42.5"
          y="26.5"
          width="4.2"
          height="8"
          rx="2.1"
          fill="#A7F3D0"
          animate={
            prefersReducedMotion || !animated
              ? undefined
              : { scaleY: [1, 1.35, 0.9, 1] }
          }
          style={{ transformOrigin: "44.6px 30.5px" }}
          transition={{ duration: 2.2, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 4-Point AI Spark */}
        <path
          d="M46.5 11.5L47.7 14.5L50.7 15.7L47.7 16.9L46.5 19.9L45.3 16.9L42.3 15.7L45.3 14.5L46.5 11.5Z"
          fill="#ECFDF5"
        />
      </motion.svg>

      {variant !== "mark" && (
        <span
          className={`font-black tracking-tight leading-none ${text} ${
            isDarkSurface ? "text-white" : "text-(--landing-text-dark)"
          }`}
        >
          Wajobab
          <span className={isDarkSurface ? "text-emerald-400" : "text-primary"}>.chat</span>
        </span>
      )}
    </span>
  );
};

export default WajobabLogo;
