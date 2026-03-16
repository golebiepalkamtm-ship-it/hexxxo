"use client";

import React, { useState } from "react";
import {
  Heart,
  X,
  Star,
  Activity,
  MapPin,
  Settings,
  MessageCircle,
} from "lucide-react";
import Image from "next/image";
import DashboardLayout from "@/components/DashboardLayout";
import { DatingSwipe } from "@/components/DatingSwipe";
import { PageHeader } from "@/components/ui/PageHeader";
import { LuxuryCard } from "@/components/ui/LuxuryCard";
import { MatchOverlay } from "@/components/MatchOverlay";
import { type SwipeCard } from "@/lib/api";

export default function ErodatePage() {
  const [match, setMatch] = useState<{ isOpen: boolean; card: SwipeCard | null }>({
    isOpen: false,
    card: null,
  });

  return (
    <DashboardLayout>
      <MatchOverlay
        isOpen={match.isOpen}
        onClose={() => setMatch({ ...match, isOpen: false })}
        matchName={match.card?.name || ""}
        matchImg={match.card?.img || ""}
        userName="Ty"
        userImg="https://i.pravatar.cc/150?u=myuser"
      />
      <div className="px-6 py-12 md:px-12 md:py-16 min-h-screen">
        <div className="max-w-450 mx-auto space-y-16">
          {/* HEADER SECTION */}
          <PageHeader
            title="ERO DATE"
            subtitle="ALGORITHM_MATRIX_SYNCHRONIZED"
            badge="Luxury_Dating_Module"
            badgeIcon={Activity}
            actions={
              <div className="flex items-center gap-6">
                <div className="flex-col items-end hidden md:flex font-mono">
                  <span className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-2 italic">
                    Live Connections
                  </span>
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-xl border-2 border-background overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer relative shadow-xl"
                      >
                        <Image
                          src={`https://images.unsplash.com/photo-${1534528741775 + i}-53994a69daeb?auto=format&fit=crop&q=80&w=200`}
                          alt="matcher"
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <button aria-label="Settings" className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white/40 hover:text-hexxxo-pink transition-all">
                  <Settings size={20} />
                </button>
              </div>
            }
          />

          {/* MAIN GRID */}
          <div className="grid grid-cols-12 gap-8">
            {/* SWIPE EXPERIENCE */}
            <LuxuryCard 
              className="col-span-12 xl:col-span-8 p-12 md:p-20 flex flex-col items-center justify-center min-h-175"
              glow
              glowColor="pink"
            >
              <div className="relative z-10 w-full max-w-md mx-auto">
                <DatingSwipe 
                  onMatch={(card) => {
                    // Symulujemy szansę na match przy przesunięciu w prawo
                    if (Math.random() > 0.7) {
                      setMatch({ isOpen: true, card });
                    }
                  }}
                />
              </div>

              {/* Visual Controls */}
              <div className="flex justify-center gap-8 mt-16 relative z-10 font-mono">
                <button aria-label="Pass" className="w-20 h-20 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/20 hover:text-white hover:bg-white/10 transition-all shadow-2xl">
                  <X size={32} />
                </button>
                <button aria-label="Like" className="w-24 h-24 rounded-full bg-linear-to-br from-hexxxo-pink to-hexxxo-purple flex items-center justify-center text-white shadow-[0_0_30px_rgba(255,45,117,0.4)] hover:scale-110 active:scale-95 transition-all">
                  <Heart size={44} className="fill-current" />
                </button>
                <button aria-label="Super Like" className="w-20 h-20 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/20 hover:text-hexxxo-cyan hover:bg-hexxxo-cyan/5 transition-all shadow-2xl">
                  <Star size={32} className="fill-current" />
                </button>
              </div>
            </LuxuryCard>

            {/* DISCOVERY SIDEBAR */}
            <div className="col-span-12 xl:col-span-4 space-y-8">
              <LuxuryCard className="p-10 space-y-10" variant="glass">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                  <Activity size={24} className="text-hexxxo-pink animate-pulse" />
                  <h2 className="text-2xl font-serif italic text-white uppercase tracking-tighter">
                    Syncs
                  </h2>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  <span className="text-[10px] font-black text-ivory/20 uppercase tracking-widest italic font-mono">
                    V_Algo 4.0
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                {[
                  {
                    name: "Kasia",
                    dist: "2km",
                    age: 24,
                    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
                  },
                  {
                    name: "Julia",
                    dist: "5km",
                    age: 22,
                    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200",
                  },
                  {
                    name: "Elena",
                    dist: "12km",
                    age: 25,
                    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-6 rounded-3xl bg-white/5 hover:bg-white/8 border border-transparent hover:border-white/5 group transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/5 relative">
                        <Image
                          src={item.img}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      <div>
                        <h4 className="text-ivory font-serif italic text-xl">
                          {item.name}, {item.age}
                        </h4>
                        <div className="flex items-center gap-2 text-ivory/30 text-[9px] font-black uppercase tracking-widest mt-1">
                          <MapPin size={10} /> {item.dist}
                        </div>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-ivory/20 group-hover:text-hexxxo-pink group-hover:border-hexxxo-pink/20 transition-all">
                      <MessageCircle size={18} />
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full py-5 rounded-2xl border border-white/5 bg-white/5 text-[9px] font-black uppercase tracking-[0.4em] text-ivory/20 hover:text-white transition-all">
                Identify More Subjects →
              </button>
              </LuxuryCard>
            </div>

            <div className="bento-card p-12 bg-linear-to-br from-hexxxo-purple/10 to-transparent">
              <h3 className="text-2xl font-serif italic text-ivory mb-6">
                Discovery <br />
                <span className="text-hexxxo-pink opacity-50">
                  Filter Matrix
                </span>
              </h3>
              <div className="space-y-6">
                <div className="h-px bg-white/5" />
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-ivory/40">
                  <span>Sync Range</span>
                  <span className="text-hexxxo-pink">25 KM</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-hexxxo-pink shadow-pink-glow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
