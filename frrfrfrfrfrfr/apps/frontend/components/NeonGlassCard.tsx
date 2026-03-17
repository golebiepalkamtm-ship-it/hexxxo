"use client";

import React, { ReactNode } from "react";

interface NeonGlassCardProps {
  children: ReactNode;
  className?: string;
}

export const NeonGlassCard: React.FC<NeonGlassCardProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`luxury-card group/glass ${className}`}>
      {/* Corner Glow Accents */}
      <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-hexxxo-cyan/50 rounded-tl-[2.5rem] opacity-0 group-hover/glass:opacity-100 transition-opacity duration-500 shadow-[0_0_15px_rgba(0,243,255,0.3)]" />
      <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-hexxxo-pink/50 rounded-br-[2.5rem] opacity-0 group-hover/glass:opacity-100 transition-opacity duration-500 shadow-[0_0_15px_rgba(255,45,117,0.3)]" />

      <span className="shine" />
      <span className="shine shine-bottom" />
      <span className="glow" />
      <span className="glow glow-bottom" />
      <div className="inner relative z-10 w-full h-full">{children}</div>
    </div>
  );
};

export default NeonGlassCard;
