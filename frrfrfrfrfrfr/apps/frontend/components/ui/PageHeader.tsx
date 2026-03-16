"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeIcon: LucideIcon;
  actions?: React.ReactNode;
  className?: string;
}

export const PageHeader = ({
  title,
  subtitle,
  badge,
  badgeIcon: Icon,
  actions,
  className,
}: PageHeaderProps) => {
  return (
    <div className={cn("flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12", className)}>
      <div className="space-y-4">
        {badge && (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-white/5 border border-white/10 shadow-sm backdrop-blur-md">
            <Icon className="w-3.5 h-3.5 text-hexxxo-pink animate-pulse" />
            <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] font-mono">
              {badge}
            </span>
          </div>
        )}
        <div className="space-y-1">
          <h1 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">
            {title.split(" ").map((word, i) => (
              <span key={i} className={i % 2 !== 0 ? "text-hexxxo-pink" : ""}>
                {word}{" "}
              </span>
            ))}
          </h1>
          {subtitle && (
            <p className="text-white/20 text-[10px] md:text-xs font-black uppercase tracking-[0.5em] italic">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-4">{actions}</div>}
    </div>
  );
};
