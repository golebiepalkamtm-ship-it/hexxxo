"use client";

import { useEffect, useRef } from "react";

export const LiquidBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const xOffset = (e.clientX / window.innerWidth  - 0.5) * 30;
      const yOffset = (e.clientY / window.innerHeight - 0.5) * 30;
      containerRef.current.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-background pointer-events-none">
      <div
        ref={containerRef}
        className="absolute inset-[-8%] w-[116%] h-[116%] transition-transform duration-1200 ease-out"
      >
        {/* Deep Crimson orb — left, slow */}
        <div
          className="absolute top-[15%] left-[5%] w-[55vw] h-[55vw] rounded-full mix-blend-screen bg-[radial-gradient(circle,rgba(139,15,34,0.22)_0%,transparent_70%)] blur-[100px] animate-[ambient-breathe_18s_ease-in-out_infinite]"
        />
        {/* Liquid Gold orb — bottom right */}
        <div
          className="absolute bottom-[5%] right-[8%] w-[45vw] h-[45vw] rounded-full mix-blend-screen bg-[radial-gradient(circle,rgba(125,102,48,0.14)_0%,transparent_70%)] blur-[120px] animate-[ambient-breathe_22s_ease-in-out_infinite_6s]"
        />
        {/* Central obsidian haze */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[40vw] rounded-full bg-[radial-gradient(ellipse,rgba(20,10,10,0.6)_0%,transparent_65%)] blur-[80px]"
        />

        {/* Film grain texture */}
        <div
          className="absolute inset-0 opacity-[0.025] bg-[url('data:image/svg+xml,%3Csvg_viewBox=%220_0_200_200%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22n%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%220.65%22_numOctaves=%223%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23n)%22/%3E%3C/svg%3E')]"
        />
      </div>
    </div>
  );
};
