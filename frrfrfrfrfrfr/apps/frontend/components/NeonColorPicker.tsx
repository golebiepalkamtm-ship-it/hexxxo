"use client";

import React, { useState, useEffect } from "react";
import { Palette } from "lucide-react";

const getInitialHue = (key: string, defaultVal: number): number => {
  if (typeof window === "undefined") return defaultVal;
  const saved = localStorage.getItem(key);
  return saved ? parseInt(saved) : defaultVal;
};

export const NeonColorPicker: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hue1, setHue1] = useState(() => getInitialHue("neon-glass-hue1", 255));
  const [hue2, setHue2] = useState(() => getInitialHue("neon-glass-hue2", 222));

  useEffect(() => {
    document.documentElement.style.setProperty("--hue1", String(hue1));
    document.documentElement.style.setProperty("--hue2", String(hue2));
    localStorage.setItem("neon-glass-hue1", String(hue1));
    localStorage.setItem("neon-glass-hue2", String(hue2));
  }, [hue1, hue2]);

  const presets = [
    { name: "Pink/Cyan", h1: 300, h2: 180 },
    { name: "Purple/Blue", h1: 270, h2: 220 },
    { name: "Orange/Pink", h1: 30, h2: 330 },
    { name: "Green/Cyan", h1: 120, h2: 180 },
    { name: "Gold/Purple", h1: 45, h2: 280 },
  ];

  return (
    <div className="fixed bottom-24 right-4 z-50 lg:bottom-8">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all shadow-lg"
        style={{
          background: `linear-gradient(135deg, hsl(${hue1} 70% 40% / 0.3), hsl(${hue2} 70% 40% / 0.3))`,
        }}
      >
        <Palette className="w-5 h-5" />
      </button>

      {isOpen && (
        <div className="absolute bottom-16 right-0 w-64 p-4 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 shadow-2xl space-y-4">
          <div className="text-[9px] font-black text-white/40 uppercase tracking-widest">
            Neon Colors
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-[8px] font-bold text-white/30 uppercase tracking-wider block mb-1">
                Hue 1: {hue1}°
              </label>
              <input
                type="range"
                min="0"
                max="360"
                value={hue1}
                onChange={(e) => setHue1(parseInt(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, 
                    hsl(0 80% 50%), hsl(60 80% 50%), hsl(120 80% 50%), 
                    hsl(180 80% 50%), hsl(240 80% 50%), hsl(300 80% 50%), hsl(360 80% 50%))`,
                }}
              />
            </div>

            <div>
              <label className="text-[8px] font-bold text-white/30 uppercase tracking-wider block mb-1">
                Hue 2: {hue2}°
              </label>
              <input
                type="range"
                min="0"
                max="360"
                value={hue2}
                onChange={(e) => setHue2(parseInt(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, 
                    hsl(0 80% 50%), hsl(60 80% 50%), hsl(120 80% 50%), 
                    hsl(180 80% 50%), hsl(240 80% 50%), hsl(300 80% 50%), hsl(360 80% 50%))`,
                }}
              />
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <div className="text-[8px] font-bold text-white/30 uppercase tracking-wider mb-2">
              Presets
            </div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.name}
                  onClick={() => {
                    setHue1(p.h1);
                    setHue2(p.h2);
                  }}
                  className="px-2 py-1 rounded-lg text-[8px] font-bold text-white/60 hover:text-white transition-all border border-white/10 hover:border-white/30"
                  style={{
                    background: `linear-gradient(135deg, hsl(${p.h1} 60% 30% / 0.5), hsl(${p.h2} 60% 30% / 0.5))`,
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NeonColorPicker;
