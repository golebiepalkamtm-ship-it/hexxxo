"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

interface LuxuryCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export const LuxuryCard = ({
  children,
  className,
  glow = true,
  ...props
}: LuxuryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "luxury-card",
        className
      )}
      {...props}
    >
      {/* Ambient Glow Leak for that premium feel */}
      {glow && <div className="luxury-card-glow opacity-10 group-hover:opacity-30 transition-opacity duration-700" />}

      <div className="relative z-10">
        {children}
      </div>

      <div className="holo-shine" />
    </motion.div>
  );
};
