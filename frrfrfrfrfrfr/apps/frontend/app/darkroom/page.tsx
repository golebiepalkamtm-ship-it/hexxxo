"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Unlock,
  Sparkles,
  Flame,
  Crown,
  Heart,
  ChevronRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Image from "next/image";
import DashboardLayout from "@/components/DashboardLayout";
// import { Magnetic } from "@/components/Magnetic";
import { PerspectiveCard } from "@/components/PerspectiveCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VIP_MODELS = [
  {
    id: 1,
    name: "Anastasia Noir",
    exclusive: "FULL_ACCESS",
    tags: ["CLASSY", "DOMINANT", "SILK"],
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
    description:
      "Tajemnica ukryta w cieniu aksamitu. Anastasia zaprasza do świata, gdzie granice istnieją tylko po to, by je przekraczać.",
  },
  {
    id: 2,
    name: "Elena Velvet",
    exclusive: "PRIVATE_ONLY",
    tags: ["SENSUAL", "SOFT", "LACE"],
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200",
    description:
      "Dotyk delikatniejszy niż szept. Eleny nie da się zapomnieć, jej obecność to obietnica spełnienia najbardziej skrytych pragnień.",
  },
  {
    id: 3,
    name: "Bella Diamond",
    exclusive: "DIAMOND_EXCLUSIVE",
    tags: ["LUXURY", "ELEGANCE", "POISON"],
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200",
    description:
      "Czysty luksus w najbardziej surowej formie. Bella to diament, który lśni najjaśniej w całkowitej ciemności.",
  },
  {
    id: 4,
    name: "Kasia Gold",
    exclusive: "GOLD_MEMBER",
    tags: ["EXOTIC", "WILD", "PASSION"],
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200",
    description:
      "Złoty blask zachodzącego słońca zamknięty w jednym spojrzeniu. Kasia to pasja, która nie zna kompromisów.",
  },
];

const LockScreen = ({ onUnlock }: { onUnlock: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [password, setPassword] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="fixed inset-0 z-100 flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Background Video or Image Placeholder with Distortion */}
      <div className="absolute inset-0 opacity-20 scale-110 grayscale brightness-50">
        <Image
          src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=1600"
          alt="Dark Background"
          fill
          className="object-cover blur-sm"
        />
      </div>

      <div className="absolute inset-0 bg-linear-to-b from-black via-transparent to-black" />

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: isHovered ? [0, -10, 10, 0] : 0,
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={onUnlock}
          className="w-32 h-32 rounded-full bg-linear-to-br from-hexxxo-pink to-hexxxo-purple flex items-center justify-center cursor-pointer shadow-[0_0_50px_rgba(155,12,243,0.4)] group"
        >
          {isHovered ? (
            <Unlock className="w-12 h-12 text-white" />
          ) : (
            <Lock className="w-12 h-12 text-white" />
          )}
        </motion.div>

        <h2 className="mt-10 text-4xl font-black italic uppercase tracking-[0.3em] text-white">
          DARK ROOM{" "}
          <span className="text-neon-pink drop-shadow-neon-pink">VIP</span>
        </h2>

        <p className="mt-4 text-[10px] font-black text-white/30 uppercase tracking-[0.5em] italic">
          STREFA PRYWATNA - WYMAGANA WERYFIKACJA WIEKU
        </p>

        <div className="mt-12 flex flex-col items-center gap-6">
          <input
            type="password"
            placeholder="KOD_DOSTĘPU"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-2xl py-4 px-10 text-center text-sm font-black tracking-widest text-white placeholder:text-white/10 focus:outline-none focus:border-neon-pink/50 transition-all"
          />
          <button
            onClick={onUnlock}
            className="px-12 py-4 rounded-full bg-white text-black text-[11px] font-black uppercase tracking-widest hover:scale-110 active:scale-95 transition-all shadow-2xl"
          >
            AUTORYZUJ_WEJŚCIE
          </button>
        </div>

        <div className="mt-20 flex gap-8 items-center opacity-20">
          <ShieldCheck className="w-5 h-5 text-white" />
          <div className="w-px h-10 bg-white/20" />
          <Zap className="w-5 h-5 text-white" />
          <div className="w-px h-10 bg-white/20" />
          <Crown className="w-5 h-5 text-white" />
        </div>
      </div>
    </motion.div>
  );
};

export default function DarkRoomPage() {
  const [isLocked, setIsLocked] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLocked && horizontalRef.current) {
      const container = horizontalRef.current;
      const sections = gsap.utils.toArray(".vip-card");

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + (container?.offsetWidth ?? 0),
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [isLocked]);

  return (
    <DashboardLayout>
      <AnimatePresence>
        {isLocked ? (
          <LockScreen onUnlock={() => setIsLocked(false)} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-black min-h-screen text-white relative"
          >
            {/* Dark Room Header Overlay */}
            <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-black text-hexxxo-pink uppercase tracking-[0.8em] italic mb-2">
                  EXCLUSIVE_ARCHIVE
                </span>
                <h1 className="text-8xl font-black italic uppercase tracking-tighter text-white/5 whitespace-nowrap">
                  DARK ROOM SESSION
                </h1>
              </div>
            </div>

            {/* GSAP Horizontal Section */}
            <div className="overflow-hidden" ref={containerRef}>
              <div
                ref={horizontalRef}
                className="flex flex-nowrap h-screen items-center"
              >
                {/* Intro Card */}
                <div className="vip-card min-w-screen h-full flex items-center justify-center p-20 shrink-0">
                  <div className="max-w-4xl text-center space-y-10">
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Crown className="w-20 h-20 text-amber-500 mx-auto mb-8 animate-pulse shadow-[0_0_50px_rgba(245,158,11,0.3)]" />
                      <h2 className="text-7xl font-black italic uppercase tracking-tighter leading-none mb-6 text-white">
                        LEGENDY <br />{" "}
                        <span className="text-neon-pink italic font-serif">
                          HE<span className="text-white">XXX</span>O
                        </span>
                      </h2>
                      <p className="text-2xl text-white/40 font-medium uppercase tracking-[0.2em] leading-relaxed max-w-2xl mx-auto italic">
                        Przed Tobą najbardziej pożądane materiały w historii
                        platformy. Wyselekcjonowane, surowe i absolutnie
                        prywatne.
                      </p>
                    </motion.div>

                    <div className="flex justify-center gap-12 pt-12">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-3xl font-black italic text-white leading-none">
                          42
                        </span>
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">
                          GALERII_VIP
                        </span>
                      </div>
                      <div className="w-px h-10 bg-white/10 self-center" />
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-3xl font-black italic text-white leading-none">
                          12.8k
                        </span>
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">
                          UNIKALNYCH_FOTO
                        </span>
                      </div>
                      <div className="w-px h-10 bg-white/10 self-center" />
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-3xl font-black italic text-white leading-none">
                          4K
                        </span>
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">
                          JAKOŚĆ_MASTER
                        </span>
                      </div>
                    </div>

                    <div className="pt-20 animate-bounce">
                      <ChevronRight className="w-8 h-8 text-white/20 rotate-90 mx-auto" />
                    </div>
                  </div>
                </div>

                {/* Model Cards */}
                {VIP_MODELS.map((model) => (
                  <div
                    key={model.id}
                    className="vip-card min-w-[80vw] lg:min-w-[60vw] h-full flex items-center justify-center p-12 shrink-0 group relative"
                  >
                    <PerspectiveCard className="w-full h-[70vh]">
                      <div className="relative w-full h-full rounded-[4rem] overflow-hidden border border-white/5 bg-white/2 shadow-[0_50px_100px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row items-center">
                        {/* Image Side */}
                        <div className="w-full lg:w-1/2 h-full relative overflow-hidden">
                          <Image
                            src={model.img}
                            alt={model.name}
                            fill
                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                            style={{ transform: "translateZ(100px)" }}
                          />
                          <div className="absolute inset-0 bg-linear-to-r from-black/60 to-transparent lg:hidden" />
                        </div>

                        {/* Info Side */}
                        <div
                          className="w-full lg:w-1/2 p-16 lg:p-24 space-y-10 relative z-10 flex flex-col justify-center"
                          style={{ transform: "translateZ(150px)" }}
                        >
                          <div>
                            <span className="px-4 py-2 rounded-xl bg-hexxxo-pink/20 border border-hexxxo-pink/40 text-[10px] font-black text-white uppercase tracking-[0.3em] mb-6 inline-block italic">
                              {model.exclusive}
                            </span>
                            <h3 className="text-6xl font-black italic uppercase tracking-tighter leading-none mb-6">
                              {model.name}
                            </h3>
                            <div className="flex gap-4 mb-10 overflow-hidden">
                              {model.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[9px] font-black italic text-white/30 border-b border-white/10 pb-1 uppercase tracking-widest"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <p className="text-xl text-white/60 leading-relaxed italic font-medium">
                            &ldquo;{model.description}&rdquo;
                          </p>

                          <div className="pt-10 flex flex-col sm:flex-row gap-6">
                            <button className="w-full lg:w-70 py-6 px-10 rounded-3xl bg-white text-black font-black uppercase italic text-xs tracking-widest hover:bg-neon-pink hover:text-white transition-all shadow-xl cursor-pointer">
                              WEJDŹ DO GALERII
                            </button>
                            <button aria-label="Polub" className="flex items-center justify-center w-16 h-16 rounded-3xl bg-white/5 border border-white/10 hover:border-neon-pink transition-all text-white hover:text-neon-pink group/btn cursor-pointer">
                              <Heart className="w-6 h-6 group-hover/btn:fill-current transition-all" />
                            </button>
                          </div>
                        </div>

                        {/* Floating Decorative Elements */}
                        <div className="absolute -top-10 -right-10 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                          <Flame className="w-60 h-60" />
                        </div>
                      </div>
                    </PerspectiveCard>
                  </div>
                ))}

                {/* Final CTA Card */}
                <div className="vip-card min-w-screen h-full flex items-center justify-center p-20 shrink-0">
                  <div className="glass-card rounded-[5rem] p-24 border-white/5 bg-linear-to-br from-hexxxo-pink/10 to-transparent text-center space-y-10 max-w-5xl">
                    <Sparkles className="w-20 h-20 text-hexxxo-cyan mx-auto mb-8 animate-pulse shadow-[0_0_50px_rgba(0,243,255,0.3)]" />
                    <h2 className="text-7xl font-black italic uppercase tracking-tighter">
                      ODKRYJ WSZYSTKO <br /> Z KONTEM{" "}
                      <span className="text-hexxxo-cyan">PLATINUM</span>
                    </h2>
                    <p className="text-xl text-white/30 uppercase tracking-[0.2em] font-medium italic">
                      Nieograniczony dostęp do wszystkich Mrocznych Pokoi
                      platformy oraz 420 nowych materiałów tygodniowo.
                    </p>
                    <button className="px-16 py-8 rounded-full bg-linear-to-r from-neon-pink via-neon-purple to-neon-blue text-white font-black italic uppercase text-sm tracking-[0.4em] shadow-neon-pink hover:scale-105 transition-all mt-12 cursor-pointer">
                      UPGRADE_TO_PLATINUM_NOW
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
