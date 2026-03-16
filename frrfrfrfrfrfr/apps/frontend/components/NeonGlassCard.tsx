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
    <div className={`neon-glass group/glass ${className}`}>
      <span className="shine" />
      <span className="shine shine-bottom" />
      <span className="glow" />
      <span className="glow glow-bottom" />
      <span className="glow glow-bright" />
      <span className="glow glow-bright glow-bottom" />
      <div className="inner relative z-10">{children}</div>
    </div>
  );
};

export default NeonGlassCard;
