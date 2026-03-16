"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

interface LuxuryCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  glowColor?: "pink" | "cyan" | "purple" | "amber" | "emerald";
  variant?: "default" | "glass" | "solid";
}

const glowStyles = {
  pink: "shadow-[0_0_30px_rgba(155,12,243,0.15)] border-hexxxo-pink/20",
  cyan: "shadow-[0_0_30px_rgba(0,243,255,0.15)] border-hexxxo-cyan/20",
  purple: "shadow-[0_0_30px_rgba(155,12,243,0.15)] border-hexxxo-purple/20",
  amber: "shadow-[0_0_30px_rgba(245,158,11,0.15)] border-amber-500/20",
  emerald: "shadow-[0_0_30px_rgba(16,185,129,0.15)] border-emerald-500/20",
};

const variants = {
  default: "bg-white/5 border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-xl",
  glass: "bg-white/10 border-white/20 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)]",
  solid: "bg-[#121216] border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.2)]",
};

export const LuxuryCard = ({
  children,
  className,
  glow = false,
  glowColor = "pink",
  variant = "default",
  ...props
}: LuxuryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "relative rounded-[3rem] p-8 md:p-10 border transition-all duration-500 group overflow-hidden",
        variants[variant],
        glow && glowStyles[glowColor],
        className
      )}
      {...props}
    >
      {/* Ambient Inner Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-bl from-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};
