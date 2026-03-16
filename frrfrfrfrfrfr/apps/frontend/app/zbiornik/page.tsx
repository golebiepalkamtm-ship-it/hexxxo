"use client";

import React from "react";
import { motion } from "framer-motion";
import { Gift, Star, Package, Gem, Search, Settings } from "lucide-react";
import Image from "next/image";
import DashboardLayout from "@/components/DashboardLayout";

export default function ZbiornikPage() {
  const feeds = [
    {
      name: "Jasmina",
      action: "Wysłała Prezent",
      value: "Diamond Rose",
      time: "2 min temu",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Roksana",
      action: "Dołączyła do czatu",
      value: "VIP Room",
      time: "5 min temu",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Julia",
      action: "Została Top Match",
      value: "Global",
      time: "12 min temu",
      img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Elena",
      action: "Rozpoczęła Live",
      value: "ShowUp",
      time: "15 min temu",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-12 space-y-12 min-h-full flex flex-col">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-2 h-8 bg-neon-purple rounded-full shadow-neon-purple" />
            <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter">
              CZAT & PREZENTY
            </h1>
          </div>
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 group transition-all focus-within:bg-white/10 focus-within:border-neon-pink/50">
              <Search className="w-5 h-5 text-white/30 group-focus-within:text-neon-pink transition-colors" />
              <input
                type="text"
                placeholder="SZUKAJ_POKOJU..."
                className="bg-transparent border-none outline-none font-mono text-[11px] text-white/60 tracking-[0.2em] uppercase w-64 placeholder:text-white/10"
              />
            </div>
            <div className="w-12 h-12 rounded-xl luxury-card flex items-center justify-center hover:bg-white/5 transition-colors pointer cursor-pointer border border-white/5 shadow-[0_8px_32px_0_rgba(188,19,254,0.35)] bg-gradient-to-br from-[#2a1a4d]/30 via-[#3a1a6d]/10 to-[#0a0a0f]/0">
              <Settings className="w-5 h-5 text-white/40" />
            </div>
          </div>
        </div>

        <div className="grow grid grid-cols-12 gap-10">
          {/* Main Feed */}
          <div className="col-span-12 lg:col-span-8 space-y-8 h-full flex flex-col">
            <div className="grow luxury-card rounded-[3rem] p-12 overflow-y-auto no-scrollbar border-white/5 relative shadow-[0_8px_32px_0_rgba(188,19,254,0.35)] bg-gradient-to-br from-[#2a1a4d]/30 via-[#3a1a6d]/10 to-[#0a0a0f]/0">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Gift className="w-60 h-60" />
              </div>

              <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/5">
                <div className="w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
                <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">
                  LIVE_ACTIVITY_FEED
                </span>
              </div>

              <div className="space-y-4">
                {feeds.map((feed, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-6 p-6 rounded-4xl bg-white/5 hover:bg-white/8 transition-all cursor-pointer group border border-transparent hover:border-neon-purple/20 shadow-[0_8px_32px_0_rgba(188,19,254,0.35)] bg-gradient-to-br from-[#2a1a4d]/30 via-[#3a1a6d]/10 to-[#0a0a0f]/0"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-neon-purple transition-all relative z-10">
                        <Image
                          src={feed.img}
                          alt={feed.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="absolute -inset-2 bg-neon-purple/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity rounded-full z-0" />
                    </div>

                    <div className="grow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white text-lg font-black uppercase italic tracking-tighter group-hover:text-neon-purple transition-colors">
                          {feed.name}
                        </h4>
                        <span className="text-[9px] font-mono text-white/10 group-hover:text-white/30 transition-colors uppercase tracking-[0.2em]">
                          {feed.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="px-3 py-1 bg-neon-purple/20 rounded-lg">
                          <span className="text-[10px] font-black text-neon-purple uppercase tracking-widest leading-none">
                            {feed.action}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-white/60 group-hover:text-white transition-colors">
                          {feed.value}
                        </span>
                      </div>
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-neon-purple group-hover:bg-neon-purple/10 transition-all">
                      <Gift className="w-5 h-5 group-hover:animate-bounce" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <div className="grow relative">
                <input
                  type="text"
                  placeholder="NAPISZ_WIADOMOŚĆ_NA_CZACIE..."
                  className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-[11px] font-mono tracking-widest uppercase text-white outline-none focus:border-neon-pink transition-all focus:bg-white/10"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-3">
                  <div className="w-px h-6 bg-white/10" />
                  <Gem className="w-5 h-5 text-neon-purple cursor-pointer hover:scale-110 transition-transform" />
                </div>
              </div>
              <button className="px-10 rounded-3xl bg-neon-pink text-white font-black text-[11px] tracking-[0.4em] uppercase hover:scale-[1.05] transition-transform shadow-3xl">
                WYŚLIJ
              </button>
            </div>
          </div>

          {/* Quick Stats Sidebar */}
          <div className="col-span-12 lg:col-span-4 space-y-8">
            <section className="luxury-card rounded-[3rem] p-10 space-y-10 border-white/5 shadow-[0_8px_32px_0_rgba(188,19,254,0.35)] bg-gradient-to-br from-[#2a1a4d]/30 via-[#3a1a6d]/10 to-[#0a0a0f]/0">
              <div>
                <h3 className="text-white text-xs font-black uppercase italic tracking-widest mb-8 border-b border-white/10 pb-4">
                  Pokoje Czatowe
                </h3>
                <div className="space-y-4">
                  {[
                    { name: "Public Hub", viewers: 1240, active: true },
                    { name: "VIP Lounge", viewers: 84, active: false },
                    { name: "Girls Room", viewers: 312, active: true },
                    { name: "Gift Battle", viewers: 512, active: true },
                  ].map((room) => (
                    <div
                      key={room.name}
                      className="flex items-center justify-between p-5 rounded-2xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer group border border-transparent hover:border-white/5"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-2 h-2 rounded-full ${room.active ? "bg-green-500 animate-pulse" : "bg-white/10"}`}
                        />
                        <span className="text-white text-[11px] font-black uppercase italic">
                          {room.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
                        {room.viewers}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-white text-xs font-black uppercase italic tracking-widest mb-8 border-b border-white/10 pb-4">
                  Wirtualne Prezenty
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Gift, label: "Rose", cost: 10 },
                    { icon: Star, label: "Diamond", cost: 50 },
                    { icon: Package, label: "Mystery", cost: 100 },
                    { icon: Gem, label: "Super Lux", cost: 500 },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="luxury-card p-6 rounded-2xl flex flex-col items-center gap-3 border-white/5 cursor-pointer hover:border-neon-pink group transition-all"
                    >
                      <item.icon className="w-6 h-6 text-white/40 group-hover:text-neon-pink transition-colors" />
                      <span className="text-[10px] font-bold text-white uppercase tracking-widest">
                        {item.label}
                      </span>
                      <span className="text-[10px] font-mono text-neon-pink font-black tracking-widest uppercase">
                        {item.cost} Ż
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
