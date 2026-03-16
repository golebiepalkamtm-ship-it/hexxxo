"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const MOODS = [
  {
    id: "intimate",
    label: "Intimate",
    sub: "Close. Tender. Honest.",
    color: "#8B0F22",
    accent: "rgba(139,15,34,0.7)",
    gradient:
      "radial-gradient(ellipse at 40% 60%, rgba(139,15,34,0.6) 0%, rgba(5,5,5,0.95) 70%)",
    href: "/eskort?mood=intimate",
  },
  {
    id: "dominant",
    label: "Dominant",
    sub: "Commanding. Precise. Absolute.",
    color: "#1a1a1a",
    accent: "rgba(242,237,230,0.12)",
    gradient:
      "radial-gradient(ellipse at 60% 40%, rgba(30,20,20,0.8) 0%, rgba(5,5,5,0.98) 70%)",
    href: "/eskort?mood=dominant",
  },
  {
    id: "sensual",
    label: "Sensual",
    sub: "Slow. Warm. Dissolving.",
    color: "#C9A84C",
    accent: "rgba(201,168,76,0.5)",
    gradient:
      "radial-gradient(ellipse at 50% 70%, rgba(120,85,20,0.5) 0%, rgba(5,5,5,0.95) 70%)",
    href: "/eskort?mood=sensual",
  },
  {
    id: "voyeur",
    label: "Voyeur",
    sub: "Observed. Unseen. Electric.",
    color: "#2a1a2a",
    accent: "rgba(180,120,200,0.2)",
    gradient:
      "radial-gradient(ellipse at 30% 50%, rgba(60,20,80,0.5) 0%, rgba(5,5,5,0.97) 70%)",
    href: "/showup?mood=voyeur",
  },
  {
    id: "raw",
    label: "Raw",
    sub: "Unfiltered. Urgent. Real.",
    color: "#3d0a0a",
    accent: "rgba(196,18,48,0.6)",
    gradient:
      "radial-gradient(ellipse at 60% 30%, rgba(100,8,24,0.65) 0%, rgba(5,5,5,0.96) 70%)",
    href: "/showup?mood=raw",
  },
  {
    id: "clandestine",
    label: "Clandestine",
    sub: "Secret. Forbidden. Refined.",
    color: "#0d0d18",
    accent: "rgba(100,110,200,0.18)",
    gradient:
      "radial-gradient(ellipse at 45% 55%, rgba(20,20,50,0.7) 0%, rgba(5,5,5,0.97) 70%)",
    href: "/darkroom",
  },
];

export const MoodNavigator = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative">
      {/* Section header */}
      <div className="flex items-baseline gap-6 mb-8">
        <h2 className="font-(--font-serif) text-3xl italic text-[#F2EDE6]/60 tracking-wide">
          Choose your mood
        </h2>
        <div className="flex-1 gold-divider self-center" />
      </div>

      {/* Mood strip */}
      <div
        ref={containerRef}
        className="flex gap-3 overflow-x-auto no-scrollbar pb-2"
      >
        {MOODS.map((mood, i) => (
          <MoodCard
            key={mood.id}
            mood={mood}
            index={i}
            isHovered={hovered === mood.id}
            anyHovered={hovered !== null}
            onHover={() => setHovered(mood.id)}
            onLeave={() => setHovered(null)}
          />
        ))}
      </div>
    </section>
  );
};

const MoodCard = ({
  mood,
  index,
  isHovered,
  anyHovered,
  onHover,
  onLeave,
}: {
  mood: (typeof MOODS)[0];
  index: number;
  isHovered: boolean;
  anyHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) => {
  return (
    <Link href={mood.href} className="block shrink-0">
      <motion.div
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        data-cursor="DESIRE"
        animate={{
          width: isHovered ? 220 : 110,
          opacity: anyHovered && !isHovered ? 0.4 : 1,
        }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        className="relative h-35 rounded-sm overflow-hidden cursor-pointer bg-(image:--mood-gradient)"
        style={{ "--mood-gradient": mood.gradient } as React.CSSProperties}
      >
        {/* Silk texture overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(45deg,transparent,transparent_1px,rgba(255,245,240,0.1)_1px,rgba(255,245,240,0.1)_2px)]" />

        {/* Gold accent border at bottom */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px"
          animate={{
            background: isHovered
              ? `linear-gradient(90deg, transparent, ${mood.accent}, transparent)`
              : "rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.5 }}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <motion.h3
            className="font-(--font-serif) italic text-[#F2EDE6] leading-none"
            animate={{ fontSize: isHovered ? "22px" : "17px" }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          >
            {mood.label}
          </motion.h3>

          <motion.p
            className="text-[#F2EDE6]/40 mt-1 overflow-hidden tracking-[0.12em] uppercase font-(--font-mono)"
            animate={{
              fontSize: "10px",
              height: isHovered ? "auto" : 0,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          >
            {mood.sub}
          </motion.p>
        </div>

        {/* Index number — bottom right, faint */}
        <div className="absolute top-4 right-4 font-(--font-mono) text-[10px] text-[#F2EDE6]/15">
          {String(index + 1).padStart(2, "0")}
        </div>
      </motion.div>
    </Link>
  );
};
